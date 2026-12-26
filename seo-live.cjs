const fs=require('node:fs');require('./seo-rollout.js');
const records=Object.values(nwSeoRollout.records), checkedAt=new Date().toISOString(), rows={};
const decode=s=>String(s||'').replace(/&amp;/g,'&').replace(/&quot;|&#34;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/\s+/g,' ').trim();
function getAttr(t,n){const m=t?.match(new RegExp('\\b'+n+'\\s*=\\s*([\"\'])([\\s\\S]*?)\\1','i'));return m?decode(m[2]):''}
function metadata(body){const head=body.match(/<head\b[^>]*>[\s\S]*?<\/head\s*>/i)?.[0]||'';const metas=[...head.matchAll(/<meta\b[^>]*>/gi)].map(x=>x[0]);const meta=n=>getAttr(metas.find(t=>getAttr(t,'name').toLowerCase()===n),'content');const canonical=getAttr([...head.matchAll(/<link\b[^>]*>/gi)].map(x=>x[0]).find(t=>getAttr(t,'rel').toLowerCase()==='canonical'),'href');const schemas=[...head.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)].filter(x=>{try{JSON.parse(x[1]);return true}catch{return false}});return {title:decode(head.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1]),canonical,description:!!meta('description'),schema:schemas.length,robotsMeta:meta('robots'),verification:Object.fromEntries(['naver-site-verification','google-site-verification','msvalidate.01'].map(n=>[n,!!meta(n)]))}}
async function get(url){let u=new URL(url),origin=u.origin;u.searchParams.set('nwseo-check',Date.now().toString());try{for(let i=0;i<4;i++){const res=await fetch(u,{redirect:'manual',signal:AbortSignal.timeout(18000),headers:{'User-Agent':'NINEWORKS-SEO-Monitor/1.0','Cache-Control':'no-cache'}});if(res.status>=300&&res.status<400){let target=new URL(res.headers.get('location'),u);if(target.origin!==origin)return {status:res.status,body:'',error:'cross-origin redirect'};u=target;continue}if(!res.ok)return {status:res.status,body:''};const content=await res.text();if(content.length>12000000)return {status:res.status,body:'',error:'response exceeds limit'};return {status:res.status,body:content}}return {status:null,body:'',error:'redirect limit'}}catch(e){return {status:null,body:'',error:e.name||'fetch error'}}}
async function check(c){
 const home=await get(c.home),m=metadata(home.body);
 let result={homeStatus:home.status,...m,restricted:c.restricted,error:home.error||null};
 if(c.restricted){result.excluded=home.status===200&&/\bnoindex\b/i.test(m.robotsMeta);result.liveVerified=result.excluded;return result}
 const origin=new URL(c.home).origin;
 const [robots,sitemap,llms]=await Promise.all(['robots.txt','sitemap.xml','llms.txt'].map(p=>get(origin+'/'+p)));
 const robotsOK=robots.status===200&&/^\s*User-agent\s*:/im.test(robots.body);
 const sitemapCount=(sitemap.body.match(/<loc>/gi)||[]).length;
 const sitemapOK=sitemap.status===200&&/<(?:urlset|sitemapindex)\b/i.test(sitemap.body)&&sitemapCount>0;
 const llmsOK=llms.status===200&&/^#\s+/m.test(llms.body)&&!/<(?:!doctype html|html)\b/i.test(llms.body.slice(0,500));
 const rolloutMarker=llmsOK&&llms.body.includes('Multilingual discovery summary');
 Object.assign(result,{robotsFile:robots.status,robotsOK,sitemapFile:sitemap.status,sitemapOK,sitemapCount,llmsFile:llms.status,llmsOK,rolloutMarker,
 liveVerified:home.status===200&&!!m.title&&m.canonical===c.expectedCanonical&&m.description&&!/\bnoindex\b/i.test(m.robotsMeta)&&m.schema>=c.expectedSchema&&robotsOK&&sitemapOK&&rolloutMarker});
 return result
}
(async()=>{let pending=[...records];await Promise.all(Array.from({length:6},async()=>{while(pending.length){let c=pending.shift();try{rows[c.domain]=await check(c)}catch(e){rows[c.domain]={restricted:c.restricted,liveVerified:false,error:String(e.message||e).slice(0,120)}}console.log(c.domain,rows[c.domain].liveVerified?'verified':'pending')}}));fs.writeFileSync('seo-live.json',JSON.stringify({checkedAt,rows},null,2)+'\n');})();
