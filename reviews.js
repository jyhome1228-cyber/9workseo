const reviewRoot='https://raw.githubusercontent.com/jyhome1228-cyber/9workseo/main/ux/'
async function loadReviews(){
 for(const base of [reviewRoot,'ux/']){
  try{
   const r=await fetch(base+'history.json',{cache:'no-store'})
   if(r.ok)return {base,rows:await r.json()}
  }catch{}
 }
 return {rows:{},unavailable:true}
}
const tips={
 overflow:['가로 넘침','고정 폭과 좌우 여백을 점검하고 콘텐츠 폭을 화면 안으로 제한하세요.'],
 viewport:['모바일 화면 설정','viewport에 width=device-width를 지정하세요.'],
 broken:['이미지 로딩 실패','이미지 경로와 원본 파일 응답을 확인하세요.'],
 clip:['텍스트 잘림 의심','말줄임 의도와 줄바꿈, 컨테이너 너비를 확인하세요.'],
 ratio:['이미지 비율 변형','원본 비율을 유지하거나 object-fit을 적용하세요.'],
 touch:['작은 조작 영역','가로와 세로가 모두 24px 이상이 되도록 패딩을 검토하세요.'],
 name:['버튼·링크 이름 누락 의심','아이콘에 기능을 설명하는 접근성 이름을 추가하세요.'],
 font:['작은 글자','13px 미만 텍스트가 읽기 쉬운지 확인하세요.'],
 leading:['좁은 행간','여러 줄 본문은 글자 크기의 1.3배 이상 행간을 검토하세요.']
}
function reviewPage({sites,selected,mode,prior,uxData,heading,panel,esc,tag,empty}){
 const {rows,base}=uxData
 const date=r=>new Date(r.stamp).toLocaleString('ko-KR',{timeZone:'Asia/Seoul',dateStyle:'medium',timeStyle:'short'})
 const shared=id=>nwRegistry.some(([,url])=>new URL(url).hostname===id)
 const count=r=>Object.keys(r.issues).length
 const status=(id,m)=>{
  const r=rows[id+'-'+m]?.[0]
  return (globalThis.nwRestrictedDomains||[]).includes(id)?'자동 제외':!shared(id)?'로컬 전용':!r?'기록 없음':r.error?'검사 실패':count(r)?count(r)+'개 유형':'이상 미감지'
 }
 const button=(id,m,title)=>'<button class="btn '+(id===selected&&mode===m?'primary':'secondary')+'" data-review="'+esc(id)+'" data-mode="'+m+'">'+title+'</button>'
 const list=sites.map(s=>'<div class="uxrow"><strong>'+esc(s.name)+'</strong>'+['pc','mobile'].map(m=>button(s.id,m,status(s.id,m))).join('')+'</div>').join('')
 const site=sites.find(s=>s.id===selected)
 let out=heading('디자인 · UI/UX','매주 월요일 08:17 KST 예정 · 대표 페이지 · 최근 8회','<a class="btn secondary" target="_blank" rel="noopener" href="https://github.com/jyhome1228-cyber/9workseo/actions/workflows/ui.yml">검사 실행 기록</a>')
 if(!site)return out+empty('등록 사이트 없음','사이트를 먼저 등록하세요.')
 const history=rows[selected+'-'+mode]||[],current=history[0],before=history[prior]
 const tabs=button(selected,'pc','PC')+button(selected,'mobile','모바일')
 let body=''
 if((globalThis.nwRestrictedDomains||[]).includes(selected))body=empty('공개 캡처 제외','운영 전용 또는 noindex 사이트입니다. 승인된 운영 검수로 별도 관리합니다.')
 else if(!shared(selected))body=empty('브라우저에만 등록된 사이트','자동 검사에 포함하려면 저장소 registry.js에 공개 주소를 추가하세요.')
 else if(!current)body=empty(uxData.unavailable?'진단 기록을 불러올 수 없습니다.':'첫 검사 대기','실행 기록을 확인한 뒤 새로고침하세요.')
 else{
  const picture=(r,label)=>'<div><p>'+label+' · '+esc(date(r))+'</p>'+(r.error?tag('검사 실패 · '+r.error,'warn'):'<a target="_blank" rel="noopener" href="'+base+esc(r.pic)+'"><img alt="'+label+' 화면 확대" src="'+base+esc(r.pic)+'"></a>')+'</div>'
  const select=history.length<2?'다음 검사부터 전후 비교가 가능합니다.':'비교 기준 <select id="previous">'+history.slice(1).map((r,i)=>'<option value="'+(i+1)+'" '+(prior===i+1?'selected':'')+'>'+esc(date(r))+(r.error?' (실패)':'')+'</option>').join('')+'</select>'
  body='<div class="uxselect">'+select+'</div><div class="uxpics '+mode+'">'+(before?picture(before,'이전'):'')+picture(current,'최근')+'</div>'
  if(!current.error){
   let checks=''
   for(const [key,[label,tip]] of Object.entries(tips)){
    const a=before?.issues?.[key], b=current.issues[key]
    if(!a&&!b)continue
    const state=!before?.issues?'현재':!b?'해결 후보':!a?'신규':a.count>b.count?'감소':a.count<b.count?'증가':'유지'
    checks+='<div class="uxcheck">'+tag(state,!b?'ok':!a||state==='증가'?'warn':'')+' <strong>'+label+' · '+(before?.issues?(a?.count||0)+' → ':'')+(b?.count||0)+'건</strong><p>'+(b?tip:'이번 검사에서 감지되지 않았습니다.')+'</p><code>'+esc((b||a).samples.join(' · '))+'</code></div>'
   }
   body+=checks||empty('감지된 항목 없음','자동 검사 범위 내 결과입니다.')
  }
 }
 return out+panel(site.name,body,'<div class="uxtabs">'+tabs+'</div>','첫 화면 캡처 · 클릭하면 원본 확대 · 개선 항목은 유형별 감지 건수로 비교하며 직접 확인이 필요합니다.')+
 panel('전체 사이트','<div class="uxrow"><b>프로젝트</b><b>PC</b><b>모바일</b></div>'+list)
}
