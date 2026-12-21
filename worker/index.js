const tracker="(() => {\n'use strict';\nconst script=document.currentScript,endpoint=script?.dataset.collector;\nif(!endpoint||!/^https:\\/\\//.test(endpoint))return;\nlet started=false,session=crypto.randomUUID(),lastPath='';\nfunction send(){if(!started)return;const path=location.pathname;if(path===lastPath)return;lastPath=path;let ref='';try{if(document.referrer)ref=new URL(document.referrer).hostname;}catch{}const data=JSON.stringify({session,ref});\nfetch(endpoint,{method:'POST',body:data,headers:{'Content-Type':'text/plain;charset=UTF-8'},keepalive:true,credentials:'omit',mode:'cors'}).catch(()=>{});\n}\nfunction start(){if(started)return;started=true;try{session=sessionStorage.getItem('nwsc_session')||session;sessionStorage.setItem('nwsc_session',session)}catch{}send();window.addEventListener('popstate',send)}\nwindow.NWAnalytics={start,stop(){started=false;lastPath='';window.removeEventListener('popstate',send)},pageview(){if(started){lastPath='';send()}}};\n})();";
const headers={'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'};
const dateKey=(t=Date.now())=>new Date(t+9*3600000).toISOString().slice(0,10);
const json=(data,status=200,extra={})=>new Response(JSON.stringify(data),{status,headers:{...headers,...extra}});
function cors(origin){return origin?{'Access-Control-Allow-Origin':origin,'Vary':'Origin','Access-Control-Allow-Methods':'GET, PUT, POST, OPTIONS','Access-Control-Allow-Headers':'Authorization, Content-Type'}:{}}
function validSite(url){try{const u=new URL(url);let h=u.hostname;if(u.protocol!=='https:'||u.username||u.password||u.port||!h.includes('.')||/^\d+(\.\d+){3}$/.test(h)||/(\.local|\.localhost|\.internal|\.home|\.test|\.invalid|\.example)$/.test(h)||!h.split('.').every(v=>/^[a-z0-9-]+$/i.test(v)))return null;return{hostname:h,origin:u.origin}}catch{return null}}
async function body(req,max){const raw=await req.text();if(raw.length>max)throw new Error('요청 크기 초과');return JSON.parse(raw)}
function source(ref,host){ref=String(ref||'').toLowerCase();if(!ref||ref===host)return '직접 / 내부';if(/(^|\.)(chatgpt\.com|perplexity\.ai|claude\.ai|gemini\.google\.com|copilot\.microsoft\.com)$/.test(ref))return 'AI 검색';if(/(^|\.)(google\.[a-z.]+|bing\.com|naver\.com|daum\.net|yahoo\.com)$/.test(ref))return '검색 엔진';if(/(^|\.)(instagram\.com|facebook\.com|linkedin\.com|x\.com|twitter\.com|youtube\.com|tiktok\.com)$/.test(ref))return '소셜 미디어';return '외부 사이트'}

async function lookup(env,id){return env.DB.prepare('SELECT id,name,url FROM sites WHERE id=? AND active=1').bind(id).first()}
async function overview(env,days){
let start=dateKey(Date.now()-(days-1)*86400000);
const queries=[
env.DB.prepare('SELECT COUNT(*) AS views, COUNT(DISTINCT site_id||":"||session_id) AS sessions FROM events WHERE date>=? AND site_id IN (SELECT id FROM sites WHERE active=1)').bind(start),
env.DB.prepare('SELECT s.id,s.name,s.url,COUNT(e.id) AS views,COUNT(DISTINCT e.session_id) AS sessions,(SELECT MAX(created_at) FROM events WHERE site_id=s.id) AS lastSeen FROM sites s LEFT JOIN events e ON e.site_id=s.id AND e.date>=? WHERE s.active=1 GROUP BY s.id,s.name,s.url ORDER BY s.name').bind(start),
env.DB.prepare('SELECT date,COUNT(*) AS views FROM events WHERE date>=? AND site_id IN (SELECT id FROM sites WHERE active=1) GROUP BY date ORDER BY date').bind(start),
env.DB.prepare('SELECT source,COUNT(*) AS views FROM events WHERE date>=? AND site_id IN (SELECT id FROM sites WHERE active=1) GROUP BY source ORDER BY views DESC').bind(start)];
const [t,s,d,r]=await env.DB.batch(queries);const daily=Array.from({length:days},(_,i)=>{const date=dateKey(Date.now()-(days-1-i)*86400000);return{date,views:d.results.find(v=>v.date===date)?.views||0}});
return{total:t.results[0],sites:s.results,daily,sources:r.results,updatedAt:new Date().toISOString()}
}
async function getPublic(url){
try{const response=await fetch(url,{redirect:'manual',headers:{'User-Agent':'NINEWORKS-SearchConsole/1.0','Accept':'text/html,application/xml,text/plain,*/*'},signal:AbortSignal.timeout(10000)});const reader=response.body?.getReader();let raw='',bytes=0;const decoder=new TextDecoder();if(reader)try{while(bytes<400000){const {done,value}=await reader.read();if(done)break;bytes+=value.byteLength;raw+=decoder.decode(value,{stream:true});}}finally{await reader.cancel().catch(()=>{})}return{status:response.status,text:raw,ok:response.ok,location:response.headers.get('Location')||''}}catch{return{status:0,text:'',ok:false,location:''}}
}
async function auditSite(site){
const base=site.url, urls=[base+'/',base+'/robots.txt',base+'/sitemap.xml',base+'/llms.txt'];
const [home,robots,sitemap,llms]=await Promise.all(urls.map(getPublic));
const ok=(v,d)=>({status:v?'pass':'fail',detail:d});
const page=home.text;
const title=page.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1]?.trim();
const hasDescription=/<meta\b(?=[^>]*\bname\s*=\s*["']description["'])(?=[^>]*\bcontent\s*=\s*["'][^"']+["'])[^>]*>/i.test(page);
const hasCanonical=/<link\b(?=[^>]*\brel\s*=\s*["']canonical["'])(?=[^>]*\bhref\s*=\s*["'][^"']+["'])[^>]*>/i.test(page);
const baseDetail=home.status>=300&&home.status<400?'홈페이지 리디렉션: '+home.location+' · 최종 HTTPS 도메인을 등록하세요.':'홈페이지 HTTP '+(home.status||'연결 실패');
const fileOk=(r,pattern)=>r.ok&&pattern.test(r.text);
let result={title:ok(home.ok&&!!title,title?'제목: '+title.slice(0,160):baseDetail+' · title 확인 필요'),description:ok(home.ok&&hasDescription,hasDescription?'정적 HTML meta description 발견':baseDetail+' · meta description 확인 필요'),canonical:ok(home.ok&&hasCanonical,hasCanonical?'정적 HTML canonical 발견':baseDetail+' · canonical 확인 필요'),schema:ok(home.ok&&/application\/ld\+json/i.test(page),/application\/ld\+json/i.test(page)?'JSON-LD 존재 확인 · 데이터의 정확성은 별도 검토':'정적 HTML JSON-LD 미확인'),robots:ok(fileOk(robots,/^\s*(User-agent|Sitemap):/im),'robots.txt HTTP '+(robots.status||'연결 실패')+' · 정책 내용 검토 필요'),sitemap:ok(fileOk(sitemap,/<(?:urlset|sitemapindex)\b/i),'sitemap.xml HTTP '+(sitemap.status||'연결 실패')),llms:ok(fileOk(llms,/^#\s+\S/m),'llms.txt HTTP '+(llms.status||'연결 실패')+' · 선택적 참고 파일')};
return result
}
export default {async fetch(req,env){
const url=new URL(req.url),origin=req.headers.get('Origin')||'',adminOrigin=env.ADMIN_ORIGIN||'';
const adminCors=cors(origin===adminOrigin?origin:'');
try{
if(url.pathname==='/tracker.js'&&req.method==='GET')return new Response(tracker,{headers:{'Content-Type':'application/javascript; charset=utf-8','Cache-Control':'public,max-age=300','X-Content-Type-Options':'nosniff'}});
if(url.pathname==='/collect'){
const siteOrigin=validSite(origin);if(!siteOrigin)return json({error:'Invalid origin'},403);
const site=await lookup(env,siteOrigin.hostname);if(!site||site.url!==origin)return json({error:'Unregistered origin'},403);
const c=cors(origin);if(req.method==='OPTIONS')return new Response(null,{status:204,headers:c});if(req.method!=='POST')return json({error:'Method not allowed'},405,c);
if(Number(req.headers.get('Content-Length')||0)>4096)return json({error:'Payload too large'},413,c);
const d=await body(req,4096);if(!/^[a-f0-9-]{36}$/i.test(String(d.session||'')))return json({error:'Invalid session'},400,c);
await env.DB.prepare('INSERT INTO events(site_id,session_id,date,path,source,created_at) VALUES(?,?,?,?,?,?)').bind(site.id,d.session,dateKey(),'/',
source(d.ref,site.id),Date.now()).run();
return new Response(null,{status:204,headers:{...c,'Cache-Control':'no-store'}})
}
if(!url.pathname.startsWith('/api/'))return json({name:'NINEWORKS Search Console API'});
if(origin&&origin!==adminOrigin)return json({error:'Admin origin not allowed'},403);
if(req.method==='OPTIONS')return new Response(null,{status:204,headers:adminCors});
if(!env.ADMIN_TOKEN||req.headers.get('Authorization')!=='Bearer '+env.ADMIN_TOKEN)return json({error:'관리자 인증 실패'},401,adminCors);
if(url.pathname==='/api/overview'&&req.method==='GET'){const raw=Number(url.searchParams.get('days')||7),days=[1,7,30,90].includes(raw)?raw:7;return json(await overview(env,days),200,adminCors)}
if(url.pathname==='/api/sites'&&req.method==='PUT'){const d=await body(req,65536);if(!Array.isArray(d.sites)||d.sites.length>200)return json({error:'등록 사이트 형식 오류'},400,adminCors);
const list=[];for(const s of d.sites){const v=validSite(s.url);if(!v||s.id!==v.hostname||typeof s.name!=='string'||!s.name.trim()||s.name.length>65||list.some(x=>x.id===s.id))return json({error:'등록 사이트 데이터 오류'},400,adminCors);list.push({id:v.hostname,url:v.origin,name:s.name.trim()})}
const cmds=[env.DB.prepare('UPDATE sites SET active=0')];for(const s of list)cmds.push(env.DB.prepare('INSERT INTO sites(id,name,url,active) VALUES(?,?,?,1) ON CONFLICT(id) DO UPDATE SET name=excluded.name,url=excluded.url,active=1').bind(s.id,s.name,s.url));await env.DB.batch(cmds);return json({count:list.length},200,adminCors)}
if(url.pathname==='/api/audit'&&req.method==='POST'){const d=await body(req,4096),site=await lookup(env,d.id);if(!site)return json({error:'먼저 사이트 등록 목록을 서버에 동기화하세요.'},404,adminCors);return json({checks:await auditSite(site)},200,adminCors)}
return json({error:'Not found'},404,adminCors)
}catch(e){return json({error:'요청 처리 실패: '+(e.message==='요청 크기 초과'?e.message:'서버 또는 데이터 형식을 확인하세요.')},400,adminCors)}
},async scheduled(event,env){await env.DB.prepare('DELETE FROM events WHERE created_at < ?').bind(Date.now()-90*86400000).run();}};
