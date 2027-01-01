'use strict';

function createDailyReports({esc, heading, panel, render, navigate, siteBy, isDaily}) {
  const domains = {s2h:'s2hcorp.com', terracle:'terracle.im', aminter:'aminternational.co.kr'};
  const sites = Object.keys(domains);
  const domestic = id => id === 's2h' || id === 'aminter';
  const langs = {ko:'한국어', en:'영어', zh:'중국어'};
  const priority = ['q1','q2'];
  const consoles = [
    ['구글 서치 콘솔','URL 검사','https://search.google.com/search-console/'],
    ['네이버 서치어드바이저','사이트 진단·URL 검사','https://searchadvisor.naver.com/'],
    ['빙 웹마스터 도구','URL 검사','https://www.bing.com/webmasters/']
  ];
  const start = '2026-12';
  const today = () => new Intl.DateTimeFormat('sv-SE', {timeZone:'Asia/Seoul'}).format(new Date());
  const previous = date => new Date(Date.parse(date+'T00:00:00Z')-86400000).toISOString().slice(0,10);
  let catalog, rows = {}, errors = [], busy = true, sequence = 0;
  let archive = '', selected = '', active = 's2h', language = 'all';
  const monthNow = () => today().slice(0,7);
  const month = () => archive || monthNow();
  const dates = () => Object.keys(rows).sort().reverse();
  const current = () => dates().find(d=>d.startsWith(month())) || '';
  const within = () => dates().filter(d=>d.startsWith(month()));
  const lastDate = id => dates().find(d=>rows[d][id] && d <= today());

  async function json(file) {
    const response = await fetch('daily/'+file+'.json',{cache:'no-store'});
    if (!response.ok) throw Error(file);
    const value = await response.json();
    if (!value || typeof value !== 'object' || Array.isArray(value)) throw Error(file);
    return value;
  }

  async function load() {
    const seq = ++sequence;
    const wasLatest = !archive && (!selected || selected===current());
    const atStart = selected;
    busy = true;
    const months = new Set();
    for (const m of [monthNow(), month()]) {
      months.add(m);
      const before = previous(m+'-01').slice(0,7);
      if (before>=start) months.add(before);
    }
    const files = ['queries', ...months];
    const responses = await Promise.allSettled(files.map(json));
    if (seq!==sequence) return;
    errors = [];
    responses.forEach((r,i)=>{
      const file=files[i];
      if (r.status!=='fulfilled') { errors.push(file); return; }
      if (i===0) {
        if (sites.every(id=>r.value[id]?.domain===domains[id] && r.value[id].keywords)) catalog = r.value;
        else errors.push(file);
        return;
      }
      for (const [d,row] of Object.entries(r.value)) {
        if (/^\d{4}-\d{2}-\d{2}$/.test(d) && d.startsWith(file+'-') && d<=today() && row && sites.some(id=>row[id]?.results)) rows[d]=row;
      }
    });
    busy=false;
    if (!selected || !rows[selected] || (wasLatest && selected===atStart)) selected=current();
    if (selected && !rows[selected][active]) active=sites.find(id=>rows[selected][id]);
    if (isDaily() || document.querySelector('.dr-preview')) render();
  }

  function official(id, raw) {
    if (typeof raw!=='string') return '';
    try {
      const u=new URL(raw);
      if (u.protocol==='https:' && [domains[id],'www.'+domains[id]].includes(u.hostname) &&
        !u.port && !u.username && !u.password && !/^\/(admin|backend|login|logout)\b/i.test(u.pathname)) return u.href;
    } catch {}
    return '';
  }
  function queries(id,d) {
    const values=rows[d]?.[id]?.results;
    if (!values || !catalog) return [];
    const entries=Object.entries(catalog[id].keywords)
      .filter(([key,k])=>(!domestic(id) || k.lang==='ko') && (!k.control || Object.hasOwn(values,key)));
    return entries.map(([key,k])=>{
      const r=values[key] || {};
      const n=Number.isInteger(r.n) && r.n>0 && r.n<=10 ? r.n : 0;
      const url=n ? official(id,r.url) : '';
      const hit=url ? true : (n===10 && r.url===null ? false : null);
      const cited=official(id,r.citation) || (r.citation===false ? false : null);
      const legacy=Array.isArray(r.legacy) ? r.legacy.filter(x=>['kr.terracle.im','cn.terracle.im','en.terracle.im'].includes(x)) : [];
      return {key,...k,n,url,hit,cited,legacy};
    });
  }
  function stats(id,d) {
    const list=queries(id,d).filter(q=>!q.control);
    const valid=list.filter(q=>q.hit!==null);
    const hits=valid.filter(q=>q.hit).length;
    const prior=new Map(queries(id,previous(d)).map(q=>[q.key,q]));
    const same=valid.filter(q=>q.n===10 && prior.get(q.key)?.n===10 && prior.get(q.key).hit!==null);
    const common=same.length;
    const delta=same.reduce((sum,q)=>sum+Number(q.hit)-Number(prior.get(q.key).hit),0);
    const change=common ? '전일 공통 '+common+'개 · '+(delta ? (delta>0?'+':'')+delta+'개' : '변동 없음') : '전일 비교 자료 없음';
    return {list,hits,valid:valid.length,change,prior,percent:valid.length?Math.round(100*hits/valid.length):null};
  }
  // The original Dec 31 summary counted two retired, non-Korean searches.
  function noteFor(id,d) {
    const record=rows[d][id];
    if (id==='s2h' && d==='2026-12-31') {
      const s=stats(id,d);
      return '국내 검색어 '+s.list.length+'개 중 '+s.valid+'개를 판정했습니다. 결과가 10건 미만인 '+(s.list.length-s.valid)+'개는 비교에서 제외했습니다.';
    }
    return record.note;
  }
  const rate = s => s.valid ? s.hits+' / '+s.valid : '미측정';
  const show = (v, suffix='') => v==null?'미확인':esc(v)+suffix;
  const status = q => q.hit===true?'발견':q.hit===false?'미발견':q.n>0?'표본 부족':'미측정';
  const citation = q => q.cited===null?'미측정':q.cited?'인용':'미인용';
  const link = (url,label) => '<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+'</a>';
  const select = (key,label,options,value) => '<label>'+label+'<select data-dr-select="'+key+'">'+options.map(([v,t])=>'<option value="'+esc(v)+'" '+(v===value?'selected':'')+'>'+esc(t)+'</option>').join('')+'</select></label>';
  const empty = () => busy?'검색 기록 불러오는 중…':'기록을 불러오지 못했습니다. 새로고침으로 다시 확인하세요.';

  function preview(domain) {
    const ids=sites.filter(id=>!domain || domains[id]===domain);
    if (!ids.length) return '';
    const buttons=ids.map(id=>{
      const d=lastDate(id);
      if (!catalog || !d) return '';
      const s=stats(id,d);
      return '<button class="dr-quick" data-dr-open="'+id+'"><strong>'+esc(catalog[id].name)+'</strong><span>'+esc(d)+(d!==today()?' · 최근 기록':'')+'</span><b>'+rate(s)+'</b></button>';
    }).join('');
    return '<section class="panel dr-preview"><div><button class="text-btn" data-view="daily">일일 검색 리포트</button><small>회사명·브랜드명 없이 공식 주소를 찾은 검색어</small></div>'+(buttons||'<span>'+(catalog&&!busy&&!errors.length?'아직 기록이 없습니다.':empty())+'</span>')+'</section>';
  }

  function card(id,d) {
    const record=rows[d][id], name=esc(catalog[id].name);
    const open=active===id;
    if (!record) return '<div class="dr-card dr-missing"><b>'+name+'</b><p>이날은 기록이 없습니다.</p></div>';
    const s=stats(id,d);
    const counts=Object.entries(langs).filter(([code])=>s.list.some(q=>q.lang===code)).map(([code,label])=>{
      const checked=s.list.filter(q=>q.lang===code && q.hit!==null);
      return '<span>'+label+' <b>'+(checked.length?checked.filter(q=>q.hit).length+'/'+checked.length:'—')+'</b></span>';
    });
    const unknown=s.list.length-s.valid;
    return '<button class="dr-card" data-dr-id="'+id+'" aria-pressed="'+open+'">'+
      '<span class="dr-row"><strong>'+name+'</strong><small>'+esc(d)+' · '+esc(record.time)+' KST</small></span>'+
      '<span class="dr-count"><b>'+rate(s)+'</b> '+(s.percent==null?'':'<span>'+s.percent+'%</span>')+'<small>검색 표본 내 공식 주소 발견</small></span>'+
      '<span class="dr-meter"><i style="width:'+(s.percent||0)+'%"></i></span>'+
      '<span class="dr-row"><span class="dr-langs">'+counts.join('')+'</span><small>'+(unknown?'판정 보류 '+unknown+'개 · ':'')+s.change+'</small></span></button>';
  }

  function details(id,d) {
    const spec=catalog[id], record=rows[d][id], s=stats(id,d);
    if (!record) return '';
    const filtered=queries(id,d).filter(q=>domestic(id) || language==='all' || q.lang===language);
    const controls=domestic(id)?'':select('language','언어',[['all','전체'],...Object.entries(langs)],language);
    const issue=s.list.filter(q=>q.legacy.length).length;
    const check='<div class="dr-tech"><span>홈 HTTP <b>'+show(record.home)+'</b></span><span>robots.txt HTTP <b>'+show(record.robots)+'</b></span><span>사이트맵 <b>'+show(record.sitemap,'개 URL')+'</b></span>'+(issue?'<span>이전 도메인 발견 <b>'+issue+'개 검색어</b></span>':'')+'</div>';
    const body='<p class="dr-note">'+esc(noteFor(id,d))+'</p>'+check+
      '<div class="dr-list"><div class="dr-line dr-label"><span>검색어</span><span>표본</span><span>공식 주소 및 전일 변화</span><span>AI 인용</span></div>'+
      filtered.map(q=>{
        const prior=s.prior.get(q.key);
        const diff=prior?.n===10 && q.n===10 && prior.hit!==null && q.hit!==null && prior.hit!==q.hit;
        const target=official(id,q.target);
        const focus=domestic(id) && priority.includes(q.key);
        return '<div class="dr-line'+(focus?' dr-focus':'')+'"><div class="dr-query"><small>'+esc(q.control?(q.key==='brand'?'회사명 포함':'브랜드 포함'):focus?'핵심':langs[q.lang])+'</small><span>'+esc(q.q)+(target?' '+link(target,'목표 페이지'):'')+'</span></div>'+
          '<span class="dr-size">'+(q.n?q.n+'건':'—')+'</span><div class="dr-result"><b class="'+(q.hit?'dr-hit':q.hit===false?'dr-miss':'')+'">'+status(q)+'</b>'+
          (diff?'<em>'+(q.hit?'신규':'이탈')+'</em>':'')+
          (q.url?link(q.url,q.url.replace(/^https?:\/\/[^/]+/,'')):'')+
          (q.legacy.length?'<small>구주소 '+esc(q.legacy.join(', '))+'</small>':'')+'</div>'+
          '<div class="dr-ai">'+(q.cited?link(q.cited,'인용'):citation(q))+'</div></div>';
      }).join('')+'</div>';
    const project=siteBy(spec.domain)?'<button class="text-btn" data-work="'+spec.domain+'">프로젝트 보기</button>':'';
    return panel(spec.name+' 검색어별 결과',body,'<div class="dr-tools">'+controls+project+'</div>');
  }

  function indexTools(id) {
    const {name,domain,keywords}=catalog[id];
    const root='https://'+domain+'/';
    const pages=[{q:'홈페이지',target:root},...priority.map(key=>keywords[key])];
    if (id==='aminter') pages.push(keywords.q4);
    const files=[{q:'사이트맵',target:root+'sitemap.xml'},{q:'네이버 RSS',target:root+'rss.xml'}];
    const seen=new Set();
    const links=consoles.map(([name,tool,url])=>'<a href="'+url+'" target="_blank" rel="noopener noreferrer"><strong>'+name+'</strong><small>로그인 후 '+tool+'</small></a>').join('');
    const addresses=list=>list.map(q=>{
      const url=official(id,q?.target);
      if (!url || seen.has(url)) return '';
      seen.add(url);
      return '<div><strong>'+esc(q.q)+'</strong>'+link(url,url)+'<button type="button" class="text-btn" data-dr-copy="'+esc(url)+'" aria-label="'+esc(q.q)+' 주소 복사">주소 복사</button></div>';
    }).join('');
    return panel(name+' 검색엔진별 색인 확인',
      '<p class="dr-note">아래 도구에 로그인해 '+esc(domain)+' 사이트를 선택하고 검사할 주소를 입력하세요. 각 도구의 색인 결과는 이 공개 화면에 저장하지 않습니다.</p>'+
      '<div class="dr-engines">'+links+'</div>'+
      '<h3 class="dr-tool-label">검사할 페이지</h3><div class="dr-addresses dr-targets">'+addresses(pages)+'</div>'+
      '<h3 class="dr-tool-label">제출용 주소</h3><p class="dr-file-note">관리자 도구에서 주소를 직접 제출하세요. 복사만으로는 제출되지 않습니다.</p>'+
      '<div class="dr-addresses dr-submissions">'+addresses(files)+'</div><span role="status" class="dr-copy-status"></span>',
      '<p>관리자 도구 미연동 · 실제 색인 미확인</p>');
  }

  function history(days) {
    const lines=days.map(d=>'<button class="dr-day" data-dr-day="'+esc(d)+'" aria-pressed="'+(d===selected)+'"><span>'+esc(d)+'</span>'+
      sites.map(id=>{
        if (!rows[d][id]) return '<span>기록 없음</span>';
        const s=stats(id,d);
        return '<span><b>'+rate(s)+'</b><i class="dr-meter"><i style="width:'+(s.percent||0)+'%"></i></i></span>';
      }).join('')+'</button>').join('');
    const labels=sites.map(id=>id==='aminter'?'<span>AM<span class="dr-expanded">&nbsp;INTERNATIONAL</span></span>':'<span>'+esc(catalog[id].name)+'</span>').join('');
    return panel('날짜별 기록','<div class="dr-day dr-label"><span>점검일</span>'+labels+'</div>'+lines, '<p>날짜를 선택하면 해당 일자의 결과가 열립니다.</p>');
  }
  function page() {
    const days=within(), options=[];
    for (let m=monthNow();m>=start;m=previous(m+'-01').slice(0,7)) options.push([m,m.slice(0,4)+'년 '+Number(m.slice(-2))+'월']);
    const filter=select('month','기록 월',options,month())+
      (days.length?select('date','점검일',days.map(d=>[d,d.slice(5).replace('-','.')]),selected):'')+
      '<button class="btn secondary" data-dr-open="latest">최신 기록</button>'+
      '<button class="btn primary" data-dr-csv '+(!catalog||!days.length?'disabled':'')+'>월별 CSV</button>';
    let out='<div class="dr">'+heading('일일 검색 리포트','회사명과 브랜드명을 뺀 검색어마다 웹 검색 결과를 최대 10건씩 확인합니다.','<div class="dr-tools">'+filter+'</div>');
    if (busy) out+='<p class="note">기록을 불러오는 중입니다.</p>';
    if (errors.length) out+='<p class="note">'+esc(errors.join(', '))+' 자료를 읽지 못했습니다. 이전에 불러온 기록만 표시될 수 있습니다.</p>';
    if (month()===monthNow() && !busy && !sites.every(id=>rows[today()]?.[id])) {
      out+='<p class="note">오늘 수집되지 않은 기록이 있습니다. 마지막 점검일을 확인하세요.</p>';
    }
    if (!catalog || !days.length || !rows[selected] || !selected.startsWith(month())) {
      return out+(busy?'':'<p class="note">이달의 점검 기록이 없습니다. 기록 월을 변경해 보세요.</p>')+'</div>';
    }
    out+='<div class="dr-cards">'+sites.map(id=>card(id,selected)).join('')+'</div>'+
      '<p class="dr-help">'+(domestic(active)?'선택한 사이트는 한국어 검색어만 집계합니다. ':'')+'0%는 확인한 검색 결과에 공식 주소가 없었다는 뜻입니다. 색인 여부는 각 검색엔진의 관리 도구에서 확인할 수 있습니다.</p>'+
      details(active,selected)+(domestic(active)?indexTools(active):'')+history(days)+
      '<div class="dr-method"><b>집계 기준</b><p>웹 검색 결과를 검색어별로 최대 10건씩 확인합니다. 공식 도메인과 www 주소만 집계하며 회사명이나 브랜드명이 들어간 대조 검색은 제외합니다. 10건을 채우지 못하고 공식 주소도 찾지 못한 경우는 판정을 보류합니다. 전일 변화는 두 날짜 모두 10건을 확인한 검색어만 비교합니다.</p>'+
      '<p>검색 순위, 검색엔진별 노출 수, 색인 수, 실제 방문자 수는 별도 지표입니다. AI 인용은 독립적으로 생성된 답변의 출처를 확인했을 때만 기록합니다. 표시 시간은 한국 시간입니다.</p></div>';
    return out+'</div>';
  }

  function csv() {
    const data=[['점검일','한국 시각','사이트','언어','회사명·브랜드명 포함','검색어','검색 결과 수','공식 주소 발견','발견 주소','이전 도메인','AI 인용','AI 인용 주소','목표 페이지','홈 HTTP','robots HTTP','사이트맵 URL 수','점검 요약']];
    for (const d of within()) for (const id of sites) {
      const r=rows[d][id];
      if (!r) continue;
      for (const q of queries(id,d)) data.push([d,r.time,catalog[id].name,langs[q.lang],q.control?'예':'아니요',q.q,q.n||'',status(q),q.url,q.legacy.join(' '),citation(q),q.cited||'',official(id,q.target),r.home,r.robots,r.sitemap,noteFor(id,d)]);
    }
    const cell=v=>'"'+String(v??'').replace(/^\s*[=+@\-\t\r]/,m=>"'"+m).replace(/"/g,'""')+'"';
    const file=new Blob(['\ufeff'+data.map(r=>r.map(cell).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'});
    const a=document.createElement('a');
    a.href=URL.createObjectURL(file);
    a.download='search-daily-'+month()+'.csv';
    a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),1000);
  }

  function choose(d) {
    selected=d;
    if (rows[d] && !rows[d][active]) active=sites.find(id=>rows[d][id]);
    render();
    window.scrollTo({top:0});
  }
  document.addEventListener('change',e=>{
    const key=e.target.dataset.drSelect, value=e.target.value;
    if (key==='language') { language=value; render(); }
    if (key==='date') choose(value);
    if (key==='month') {
      archive=value===monthNow()?'':value;
      selected=current();
      load();
      choose(selected);
    }
  });
  document.addEventListener('click',async e=>{
    const b=e.target.closest('button');
    if (!b) return;
    const d=b.dataset;
    if (d.drCopy) {
      const url=official(active,d.drCopy);
      if (!url) return;
      const feedback=document.querySelector('.dr-copy-status');
      try {
        await navigator.clipboard.writeText(url);
        feedback.textContent='주소를 복사했습니다. '+url;
      } catch {
        const range=document.createRange();
        range.selectNodeContents(b.previousElementSibling);
        window.getSelection().removeAllRanges();
        window.getSelection().addRange(range);
        feedback.textContent='선택된 주소를 직접 복사하세요.';
      }
      return;
    }
    if (d.drOpen) {
      active=sites.includes(d.drOpen)?d.drOpen:active;
      language='all';
      selected=(d.drOpen==='latest'?dates()[0]:lastDate(active)) || current();
      archive=selected && selected.slice(0,7)!==monthNow()?selected.slice(0,7):'';
      if (rows[selected] && !rows[selected][active]) active=sites.find(id=>rows[selected][id]);
      load();
      navigate('daily');
    }
    if (d.drId) { active=d.drId; render(); }
    if (d.drDay) choose(d.drDay);
    if ('drCsv' in d) csv();
  });
  return {page,preview,load};
}
