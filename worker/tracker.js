(() => {
'use strict';
const script=document.currentScript,endpoint=script?.dataset.collector;
if(!endpoint||!/^https:\/\//.test(endpoint))return;
let started=false,session=crypto.randomUUID(),lastPath='';
function send(){if(!started)return;const path=location.pathname;if(path===lastPath)return;lastPath=path;let ref='';try{if(document.referrer)ref=new URL(document.referrer).hostname;}catch{}const data=JSON.stringify({session,ref});
fetch(endpoint,{method:'POST',body:data,headers:{'Content-Type':'text/plain;charset=UTF-8'},keepalive:true,credentials:'omit',mode:'cors'}).catch(()=>{});
}
function start(){if(started)return;started=true;try{session=sessionStorage.getItem('nwsc_session')||session;sessionStorage.setItem('nwsc_session',session)}catch{}send();window.addEventListener('popstate',send)}
window.NWAnalytics={start,stop(){started=false;lastPath='';window.removeEventListener('popstate',send)},pageview(){if(started){lastPath='';send()}}};
})();