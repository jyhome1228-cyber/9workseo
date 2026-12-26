const fs=require('node:fs'), {chromium,devices}=require('playwright')
require('./registry.js')
function inspect(){
 const found={}
 function add(key,el,value){
   const path=[el.parentElement?.parentElement,el.parentElement,el].filter(Boolean).map(x=>x.localName+"."+Array.from(x.classList).slice(0,2).join(".")).join(">")
   const detail=key+" "+path+" "+value+" · "+(el.closest("section,nav,footer,header")?.className||"").toString().slice(0,65)
   const row=found[key]??={count:0,samples:[]}
   row.count++
   row.locations??=[];if(!row.locations.includes(detail)&&row.locations.length<40)row.locations.push(detail)
   if(row.samples.length<3) row.samples.push([el.localName,...Array.from(el.classList).slice(0,2)].join('.').slice(0,70)+' '+value)
 }
 const root=document.documentElement
 if(root.scrollWidth>innerWidth+2)add('overflow',root,root.scrollWidth+'px')
 if(!document.querySelector('meta[name=viewport]') && screen.width<600)add('viewport',root,'')
 for(const el of document.querySelectorAll('p,li,h1,h2,h3,a,button,input,select,textarea,img,[role=button]')){
   const r=el.getBoundingClientRect(), s=getComputedStyle(el)
   if(!r.width||!r.height||r.right<=0||r.left>=innerWidth||!el.checkVisibility({opacityProperty:true,visibilityProperty:true}))continue
   if(el.matches('img')){
     if(el.complete&&!el.naturalWidth&&el.currentSrc)add('broken',el,'')
     if(el.naturalWidth && s.objectFit==='fill' && Math.abs(Math.log((r.width/r.height)/(el.naturalWidth/el.naturalHeight)))>.15)add('ratio',el,Math.round(r.width)+'×'+Math.round(r.height))
     continue
   }
   if(el.matches('button,[role=button],a[href],input,select,textarea') && s.display!=='inline' && Math.min(r.width,r.height)<24)add('touch',el,Math.round(r.width)+'×'+Math.round(r.height))
   if(el.matches('button,a[href],[role=button]')&&!el.innerText.trim()&&!el.title&&!el.ariaLabel&&!el.hasAttribute('aria-labelledby')&&!el.querySelector('img[alt]:not([alt=""]),svg title'))add('name',el,'')
   if(!el.innerText?.trim())continue
   const size=parseFloat(s.fontSize)
   if(size<13)add('font',el,s.fontSize)
   if(el.matches('p,li')&&r.height>size*2&&parseFloat(s.lineHeight)<size*1.3)add('leading',el,s.lineHeight)
   if(el.scrollWidth>el.clientWidth+3&&el.clientWidth&&s.overflowX==='hidden')add('clip',el,el.scrollWidth+'px')
 }
 return found
}
async function run(){
 const browser=await chromium.launch({})
 const file='ux/history.json', history=fs.existsSync(file)?JSON.parse(fs.readFileSync(file)):{}
 const stamp=new Date().toISOString(), jobs=nwRegistry.filter(([,url])=>!nwRestrictedDomains.includes(new URL(url).hostname)).flatMap(([,url])=>['pc','mobile'].map(mode=>({mode,url})))
 async function worker(){
  while(jobs.length){
   const {mode,url}=jobs.shift(), key=new URL(url).hostname+'-'+mode
   const ctx=await browser.newContext({...(mode==='mobile'?devices['Pixel 5']:{viewport:{width:1440,height:900}}),serviceWorkers:'block',locale:'ko-KR',timezoneId:'Asia/Seoul',ignoreHTTPSErrors:!!process.env.LOCAL,deviceScaleFactor:1})
   // Keep automated visits read-only and avoid analytics or database traffic.
   await ctx.route('**/*',route=>{
    const req=route.request(), host=new URL(req.url()).hostname
    if(!['GET','HEAD'].includes(req.method())||/(^|\.)(firestore\.googleapis\.com|firebaseio\.com|google-analytics\.com|googletagmanager\.com)$/.test(host))return route.abort()
    return route.continue()
   })
   await ctx.routeWebSocket('**/*',ws=>ws.close())
   const page=await ctx.newPage(), row={stamp}
   try{
    const res=await page.goto(url,{waitUntil:'domcontentloaded',timeout:35000})
    if(!res?.ok())throw Error('HTTP '+res?.status())
    await page.waitForTimeout(5000)
    if(/Just a moment|Access denied|Attention Required/i.test(await page.title())||!await page.locator('body').evaluate(b=>!!(b.innerText.trim()||b.querySelector('canvas,img,video'))))throw Error('화면 확인 불가')
    const issues=await page.evaluate(inspect)
    row.homeStyle=await page.evaluate(()=>[...document.querySelectorAll('style')].some(s=>s.id==='home-usability'||s.textContent.includes('bramer-roller-controls')&&s.textContent.includes('bramer-help-link-button')))
    row.focusChecks=await page.evaluate(()=>{
     const checks={}
     for(const selector of ['.home-feature-grid:not(.compact-categories)','.relim-index button','.home-feature-grid.compact-categories','.site-header .brand','.ptg-site-header__menu','.orv-quick-action']){
      const el=document.querySelector(selector)
      if(el){
       const s=getComputedStyle(el)
       checks[selector]=[el.offsetWidth,el.offsetHeight,s.fontSize,s.gridTemplateColumns]
      }
     }
     return checks
    })
    row.width=await page.evaluate(()=>[innerWidth,document.documentElement.scrollWidth])
    const pic=key+'-'+Date.now()+'.jpg'
    await page.screenshot({path:'ux/'+pic,quality:72,animations:'disabled',timeout:12000})
    Object.assign(row,{issues,pic,host:new URL(page.url()).hostname})
   }catch(e){row.error=/^HTTP |^화면/.test(e.message)?e.message:e.message.match(/ERR_\w+/)?.[0]||'접속 또는 렌더링 실패'}
   finally{await ctx.close()}
   const rows=history[key]??=[]
   rows.unshift(row)
   for(const old of rows.splice(8))if(old.pic&&/^[\w.-]+\.jpg$/.test(old.pic))fs.rmSync('ux/'+old.pic,{force:true})
   console.log(key,row.error||Object.keys(row.issues).length)
  }
 }
 try{await Promise.all(Array.from({length:6},worker));fs.writeFileSync(file,JSON.stringify(history,null,2))
  if(process.env.GITHUB_STEP_SUMMARY){
   const total=r=>!r||r.error?'—':Object.values(r.issues).reduce((sum,item)=>sum+item.count,0)
   const lines=['## 홈페이지 UI 진단','', '기기별 감지 건수 합계입니다. 동일 요소가 여러 항목에 포함될 수 있습니다.','','| 도메인 및 기기 | 직전 | 현재 | 가로 넘침 |','|---|---:|---:|---:|']
   for(const key of Object.keys(history).sort()){
    const [r,prev]=history[key]
    if(r.stamp!==stamp)continue
    lines.push('| '+key+' | '+total(prev)+' | '+(r.error?'검사 실패':total(r))+' | '+(r.width?Math.max(0,r.width[1]-r.width[0])+'px':'—')+' |')
   }
   fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY,lines.join('\n')+'\n')
  }}finally{await browser.close()}
}
run()
