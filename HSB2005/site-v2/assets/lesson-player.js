/* Tổng quan CNTT (HSB2005) v2 — Trình phát bài tương tác Swiss Editorial × Tactile Hardware */
(function(){
'use strict';
var STORAGE_KEY='hsb2005.v2.progress',THEME_KEY='hsb2005.v2.theme',ASSET_V='2',DEFAULT_ID='ch2/01-ben-trong-thung-may';
var DAY_MS=86400000,INTERVALS=[1,3,7],BIT_W=[128,64,32,16,8,4,2,1];
var st={lesson:null,qByStt:{},svgCache:{},idx:0,data:{},saved:false};

function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function shuffle(a){var r=a.slice();for(var i=r.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=r[i];r[i]=r[j];r[j]=t;}return r;}
function withV(u){return u+(u.indexOf('?')===-1?'?v=':'&v=')+ASSET_V;}
function getId(){try{var id=(new URLSearchParams(location.search).get('id')||'').trim();return(id&&/^[a-z0-9/_-]+$/i.test(id)&&id.indexOf('..')===-1)?id:DEFAULT_ID;}catch(e){return DEFAULT_ID;}}
function getIllu(id){var it=window.HSB_ILLU_ITEMS,svg=(id&&it&&typeof it[id]==='function')?it[id]():'';return svg?'<div class="illu-stage">'+svg+'</div>':'';}
function getModel(id){return(id&&window.HSB_MODELS&&typeof window.HSB_MODELS[id]==='function')?window.HSB_MODELS[id]:null;}
function loadPack(lessonId){
  var m=/^([a-z0-9]+)\/(\d+)/i.exec(lessonId||'');if(!m)return Promise.resolve();
  return new Promise(function(res){var s=document.createElement('script');s.src=withV('assets/pack-'+m[1].toLowerCase()+'-'+m[2]+'.js');s.onload=res;s.onerror=res;document.head.appendChild(s);});
}

function getTheme(){var t=document.documentElement.getAttribute('data-theme');if(t==='dark'||t==='light')return t;return window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}
function syncTheme(){
  var btn=document.getElementById('theme-toggle'),ic=document.getElementById('theme-icon');if(!btn||!ic)return;
  var dark=getTheme()==='dark';
  ic.innerHTML=dark
    ?'<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>'
    :'<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  btn.setAttribute('aria-label',dark?'Chuyển sang giao diện sáng':'Chuyển sang giao diện tối');
}
function initTheme(){
  syncTheme();var b=document.getElementById('theme-toggle');
  if(b)b.addEventListener('click',function(){var n=getTheme()==='dark'?'light':'dark';document.documentElement.setAttribute('data-theme',n);try{localStorage.setItem(THEME_KEY,n);}catch(e){}syncTheme();});
}

function loadP(){try{var p=JSON.parse(localStorage.getItem(STORAGE_KEY)||'{}');return{v:2,lessons:p&&p.lessons&&typeof p.lessons==='object'?p.lessons:{},reviewQueue:p&&p.reviewQueue&&typeof p.reviewQueue==='object'?p.reviewQueue:{}};}catch(e){return{v:2,lessons:{},reviewQueue:{}};}}
function saveP(d){try{localStorage.setItem(STORAGE_KEY,JSON.stringify(d));}catch(e){}}
function recordQuiz(stt,ok){
  if(!st.lesson)return;var pr=loadP(),k=String(stt),prev=pr.reviewQueue[k];
  if(!ok){pr.reviewQueue[k]={stt:Number(stt),lessonId:st.lesson.id,chapter:st.lesson.chapter||'ch2',stage:0,intervalDays:1,dueAt:new Date(Date.now()+DAY_MS).toISOString(),lastWrongAt:new Date().toISOString(),wrongCount:prev?(Number(prev.wrongCount)||0)+1:1};saveP(pr);}
  else if(prev){var ns=(Number(prev.stage)||0)+1;if(ns>=INTERVALS.length)delete pr.reviewQueue[k];else pr.reviewQueue[k]=Object.assign({},prev,{stage:ns,intervalDays:INTERVALS[ns],dueAt:new Date(Date.now()+INTERVALS[ns]*DAY_MS).toISOString()});saveP(pr);}
}
function saveDone(stats){
  if(!st.lesson)return;var pr=loadP();
  pr.lessons[st.lesson.id]={completed:true,completedAt:new Date().toISOString(),quizCorrect:stats.ok,quizTotal:stats.tot,quizPercent:stats.pct,coveredStts:st.lesson.coveredStts||[]};
  saveP(pr);st.saved=true;
}

function getD(scr){
  if(st.data[scr.id])return st.data[scr.id];
  var d={};
  if(scr.type==='naive-fail')d={fixed:false};
  else if(scr.type==='predict')d={sel:null,chk:false};
  else if(scr.type==='hotspot-svg')d={act:null,disc:{}};
  else if(scr.type==='flip-cards')d={fl:{},sn:{}};
  else if(scr.type==='stepper')d={si:0,vis:{0:true}};
  else if(scr.type==='bit-toggle')d={bits:(scr.initialBits&&scr.initialBits.length===8)?scr.initialBits.slice():[0,1,0,0,0,0,0,0],done:{},hints:{}};
  else if(scr.type==='quiz'){
    var ex=scr.customExplanations||{};
    d={si:0,items:(scr.questionStts||[]).map(function(stt){
      var q=st.qByStt[String(stt)];if(!q)return null;
      return{stt:Number(stt),q:q,opts:shuffle([{text:q.correctAnswer,ok:true}].concat((q.wrongAnswers||[]).map(function(w){return{text:w,ok:false};}))),pick:null,chk:false,exp:ex[String(stt)]||q.pinpoint||''};
    }).filter(Boolean)};
  }else if(scr.type==='match-pairs'){
    var ids=(scr.pairs||[]).map(function(p){return p.id;}),mIds=shuffle(ids);
    if(mIds.length>1&&mIds.every(function(x,i){return x===ids[i];}))mIds.push(mIds.shift());
    d={tOrd:ids,mOrd:mIds,sT:null,sM:null,mat:{},fb:null,wr:null};
  }
  st.data[scr.id]=d;return d;
}

function renderStory(el,scr){
  el.innerHTML='<article class="screen-card">'+(scr.badge?'<span class="screen-badge">'+esc(scr.badge)+'</span>':'')+
    '<h1 class="screen-title">'+esc(scr.title)+'</h1>'+getIllu(scr.illustration)+
    '<p class="screen-body">'+esc(scr.body)+'</p>'+(scr.callout?'<div class="callout-box">'+esc(scr.callout)+'</div>':'')+'</article>';
}

function renderConcept(el,scr){
  var d=getD(scr),fn=getModel(scr.interactiveModel),tr=scr.termReveal,cmp=scr.compare||[],dd=scr.optionalDeepDive,cmpHtml='';
  if(cmp.length){
    var hasR=cmp.some(function(c){return c.rightTitle||c.rightText;});
    cmpHtml=hasR?'<div class="compare-list">'+cmp.map(function(c){return '<div class="compare-row"><div class="compare-cell"><strong>'+esc(c.leftTitle)+'</strong><span>'+esc(c.leftText)+'</span></div><div class="compare-cell"><strong>'+esc(c.rightTitle)+'</strong><span>'+esc(c.rightText)+'</span></div></div>';}).join('')+'</div>'
      :'<div class="compare-row">'+cmp.map(function(c){return '<div class="compare-cell"><strong>'+esc(c.leftTitle)+'</strong><span>'+esc(c.leftText)+'</span></div>';}).join('')+'</div>';
  }
  el.innerHTML='<article class="screen-card">'+(scr.badge?'<span class="screen-badge">'+esc(scr.badge)+'</span>':'')+
    '<h1 class="screen-title">'+esc(scr.title)+'</h1>'+
    (fn?'<div id="im-host"></div><div id="im-solved-slot">'+(d.mSolved?'<span class="im-solved-tag">✓ Đã trải nghiệm</span>':'')+'</div>':getIllu(scr.illustration))+
    '<p class="screen-body">'+esc(scr.body)+'</p>'+
    (tr?'<div class="term-reveal">'+(tr.label?'<span class="term-reveal-label">'+esc(tr.label)+'</span>':'')+'<p class="term-reveal-word">'+esc(tr.term)+'</p>'+(tr.note?'<p class="term-reveal-note">'+esc(tr.note)+'</p>':'')+'</div>':'')+
    cmpHtml+
    (dd?'<details class="deep-dive"><summary>'+esc(dd.title||'Đào sâu thêm (không bắt buộc)')+'</summary><div class="deep-dive-body">'+esc(dd.body)+'</div></details>':'')+'</article>';
  if(fn){
    var host=document.getElementById('im-host');
    if(host)fn(host,{screen:scr,solved:Boolean(d.mSolved),onSolved:function(){if(d.mSolved)return;d.mSolved=true;var sl=document.getElementById('im-solved-slot');if(sl)sl.innerHTML='<span class="im-solved-tag">✓ Đã trải nghiệm</span>';}});
  }
}

function renderNaiveFail(el,scr){
  var d=getD(scr),fn=getModel(scr.interactiveModel);
  var fixHtml='<div class="fix-box" role="region" aria-live="polite"><span class="term-reveal-label" style="color:var(--accent)">'+esc(scr.fixLabel||'Cách sửa')+'</span><p class="screen-body" style="font-size:.94rem">'+esc(scr.fixText)+'</p>'+(scr.termName?'<span class="fix-term">✓ '+esc(scr.termName)+'</span>':'')+'</div>';
  if(fn){
    el.innerHTML='<article class="screen-card">'+(scr.badge?'<span class="screen-badge">'+esc(scr.badge)+'</span>':'')+
      '<h1 class="screen-title">'+esc(scr.title)+'</h1><p class="screen-body" style="font-size:.95rem">'+esc(scr.naiveText)+'</p><div id="im-host"></div>'+
      '<div id="naive-fix-slot">'+(d.fixed?fixHtml:'<button type="button" class="im-skip-btn" id="btn-skip-model">Bỏ qua tương tác, xem cách sửa</button>')+'</div></article>';
    var rev=function(){if(d.fixed)return;d.fixed=true;var sl=document.getElementById('naive-fix-slot');if(sl)sl.innerHTML=fixHtml;syncChrome();};
    var sk=document.getElementById('btn-skip-model');if(sk)sk.addEventListener('click',rev);
    var host=document.getElementById('im-host');if(host)fn(host,{screen:scr,solved:Boolean(d.fixed),onSolved:rev});
    return;
  }
  el.innerHTML='<article class="screen-card">'+(scr.badge?'<span class="screen-badge">'+esc(scr.badge)+'</span>':'')+
    '<h1 class="screen-title">'+esc(scr.title)+'</h1>'+getIllu(scr.illustration)+
    '<div class="fail-box"><span class="fail-label">'+esc(scr.naiveLabel||'Cách ngây thơ')+'</span><p class="screen-body" style="font-size:.94rem">'+esc(scr.naiveText)+'</p>'+(scr.failStat?'<span class="fail-stat">✕ '+esc(scr.failStat)+'</span>':'')+'</div>'+
    (!d.fixed?'<button type="button" class="btn btn-secondary" id="btn-rev-fix" style="width:100%;border-color:var(--accent);color:var(--accent)">'+esc(scr.fixButton||'Xem cách sửa')+'</button>':fixHtml)+'</article>';
  var b=document.getElementById('btn-rev-fix');if(b)b.addEventListener('click',function(){d.fixed=true;render();});
}

function renderPredict(el,scr){
  var d=getD(scr),ls=['A','B','C','D'],ch=(scr.options||[]).find(function(o){return o.id===d.sel;});
  el.innerHTML='<article class="screen-card">'+(scr.badge?'<span class="screen-badge">'+esc(scr.badge)+'</span>':'')+
    '<h1 class="screen-title">'+esc(scr.title)+'</h1><p class="screen-body">'+esc(scr.prompt)+'</p><div class="option-list">'+
    (scr.options||[]).map(function(o,i){
      var cls='option-btn',k=ls[i]||String(i+1);
      if(d.chk){if(o.id===scr.correctOptionId){cls+=' is-correct';k='✓';}else if(o.id===d.sel)cls+=' is-selected';}
      else if(o.id===d.sel)cls+=' is-selected';
      return '<button type="button" class="'+cls+'" data-opt="'+esc(o.id)+'"><span class="option-key" aria-hidden="true">'+k+'</span><span class="option-text">'+esc(o.label)+'</span></button>';
    }).join('')+'</div>'+
    (d.chk&&ch?'<div class="feedback-box '+(ch.id===scr.correctOptionId?'is-correct':'is-neutral')+'" role="status"><span class="feedback-heading">'+(ch.id===scr.correctOptionId?'✓ Đúng hướng.':'Ghi chú (không tính điểm):')+'</span><span>'+esc(ch.feedback||'')+'</span></div>':'')+'</article>';
  el.querySelectorAll('[data-opt]').forEach(function(b){b.addEventListener('click',function(){d.sel=b.getAttribute('data-opt');render();});});
}

function renderHotspot(el,scr){
  var d=getD(scr),hs=scr.hotspots||[],dn=hs.filter(function(h){return Boolean(d.disc[h.id]);}).length,act=hs.find(function(h){return h.id===d.act;});
  el.innerHTML='<article class="screen-card">'+(scr.badge?'<span class="screen-badge">'+esc(scr.badge)+'</span>':'')+
    '<h1 class="screen-title">'+esc(scr.title)+'</h1><div class="hotspot-status"><span>'+esc(scr.instruction||'Chạm từng phần trên sơ đồ hoặc nút bên dưới.')+'</span><strong>'+dn+'/'+hs.length+'</strong></div>'+
    '<div class="svg-stage" id="svg-stage"><p class="muted-text" style="text-align:center;padding:24px 0">Đang tải sơ đồ…</p></div>'+
    '<div class="hotspot-pills" role="group" aria-label="Chọn bộ phận">'+hs.map(function(h){
      var isD=Boolean(d.disc[h.id]),isA=d.act===h.id,sn=(h.label||h.shortTag||h.id).split(' (')[0];
      return '<button type="button" class="hotspot-pill'+(isD?' is-discovered':'')+(isA?' is-active':'')+'" data-p="'+esc(h.id)+'" aria-pressed="'+(isA?'true':'false')+'">'+(isD?'<span aria-hidden="true">✓</span>':'')+'<span>'+esc(sn)+'</span></button>';
    }).join('')+'</div>'+
    (act?'<div class="hotspot-detail" role="region" aria-live="polite"><div class="hotspot-status"><h2 class="hotspot-detail-title">'+esc(act.label)+'</h2>'+(act.shortTag?'<span class="tag tag-open">'+esc(act.shortTag)+'</span>':'')+'</div><p class="hotspot-detail-text">'+esc(act.summary)+'</p></div>'
      :'<p class="muted-text">Chạm một bộ phận trên sơ đồ hoặc nút phía trên để mở giải thích.</p>')+'</article>';
  function pick(id){d.act=id;d.disc[id]=true;render();}
  el.querySelectorAll('[data-p]').forEach(function(b){b.addEventListener('click',function(){pick(b.getAttribute('data-p'));});});
  var host=document.getElementById('svg-stage'),url=scr.svgFile||'assets/svg/motherboard.svg';
  function mount(txt){
    if(!host)return;host.innerHTML=txt;var ok={};hs.forEach(function(h){ok[h.id]=true;});
    host.querySelectorAll('[data-hotspot]').forEach(function(nd){
      var id=nd.getAttribute('data-hotspot');if(!ok[id]){nd.removeAttribute('role');nd.removeAttribute('tabindex');return;}
      nd.classList.add('is-interactive');if(d.act===id)nd.classList.add('is-active');if(d.disc[id])nd.classList.add('is-discovered');
      nd.addEventListener('click',function(e){e.stopPropagation();pick(id);});
      nd.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();pick(id);}});
    });
  }
  if(st.svgCache[url])mount(st.svgCache[url]);
  else fetch(withV(url),{cache:'no-cache'}).then(function(r){if(!r.ok)throw 0;return r.text();}).then(function(t){st.svgCache[url]=t;mount(t);}).catch(function(){if(host)host.innerHTML='<p class="muted-text" style="text-align:center;padding:16px">Chạm các nút bên dưới để xem từng bộ phận.</p>';});
}

function renderFlips(el,scr){
  var d=getD(scr),cs=scr.cards||[],sn=cs.filter(function(c){return Boolean(d.sn[c.id]);}).length;
  el.innerHTML='<article class="screen-card">'+(scr.badge?'<span class="screen-badge">'+esc(scr.badge)+'</span>':'')+
    '<h1 class="screen-title">'+esc(scr.title)+'</h1><div class="hotspot-status"><span>'+esc(scr.instruction||'Chạm từng thẻ để lật.')+'</span><strong>'+sn+'/'+cs.length+' thẻ</strong></div>'+
    '<div class="flip-grid">'+cs.map(function(c){
      var fl=Boolean(d.fl[c.id]),s=Boolean(d.sn[c.id]);
      return '<button type="button" class="flip-card'+(fl?' is-flipped':'')+(s?' is-seen':'')+'" data-c="'+esc(c.id)+'" aria-pressed="'+(fl?'true':'false')+'"><span class="flip-card-inner"><span class="flip-label"><span>'+(fl?'Giải thích':'Hay nhầm')+'</span><span>'+(fl?'Chạm úp':(s?'✓ Đã xem':'Chạm lật'))+'</span></span><span class="flip-content">'+esc(fl?c.back:c.front)+'</span></span></button>';
    }).join('')+'</div></article>';
  el.querySelectorAll('[data-c]').forEach(function(b){b.addEventListener('click',function(){var id=b.getAttribute('data-c');d.fl[id]=!d.fl[id];d.sn[id]=true;render();});});
}

function stepperSvg(step){
  var a=step.activeNode||'',ramOn=a==='ram-to-cu'||a==='alu-to-ram',cuOn=a==='ram-to-cu'||a==='cu',aluOn=a==='alu'||a==='alu-to-ram';
  var C={k:'var(--illu-ink)',m:'var(--illu-muted)',g:'var(--accent)',gs:'var(--accent-soft)',b:'var(--blue)',bs:'var(--blue-soft)',cd:'var(--illu-card)',bg:'var(--illu-bg)'};
  var pins='';for(var i=0;i<6;i++){var px=148+i*32;pins+='<line x1="'+px+'" y1="7" x2="'+px+'" y2="14" stroke="'+C.g+'" stroke-width="2" stroke-linecap="round"/><line x1="'+px+'" y1="158" x2="'+px+'" y2="165" stroke="'+C.g+'" stroke-width="2" stroke-linecap="round"/>';}
  return '<div class="illu-stage"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 172" role="img" aria-label="Sơ đồ chu kỳ máy gồm RAM, Control Unit và ALU">'+
    '<style>.st{font:700 10.5px system-ui,sans-serif;fill:'+C.k+'}.sm{font:700 10px ui-monospace,monospace;fill:'+C.k+'}</style>'+pins+
    '<rect x="130" y="15" width="218" height="144" rx="14" fill="rgba(0,0,0,.22)"/><rect x="128" y="13" width="218" height="144" rx="14" fill="'+C.cd+'" stroke="'+C.g+'" stroke-width="1.8"/>'+
    '<text class="sm" x="237" y="29" text-anchor="middle" fill="'+C.g+'">CHIP CPU</text>'+
    '<rect x="12" y="33" width="84" height="104" rx="9" fill="rgba(0,0,0,.22)"/><rect x="10" y="31" width="84" height="104" rx="9" fill="'+(ramOn?C.bs:C.cd)+'" stroke="'+(ramOn?C.b:C.m)+'" stroke-width="'+(ramOn?2.4:1.6)+'"/>'+
    '<circle cx="10" cy="83" r="4" fill="'+C.bg+'"/><circle cx="94" cy="83" r="4" fill="'+C.bg+'"/>'+
    '<rect x="20" y="42" width="26" height="14" rx="2" fill="'+C.bg+'" stroke="'+(ramOn?C.b:C.m)+'" stroke-width="1.2"/><rect x="52" y="42" width="26" height="14" rx="2" fill="'+C.bg+'" stroke="'+(ramOn?C.b:C.m)+'" stroke-width="1.2"/>'+
    '<rect x="20" y="61" width="26" height="14" rx="2" fill="'+C.bg+'" stroke="'+(ramOn?C.b:C.m)+'" stroke-width="1.2"/><rect x="52" y="61" width="26" height="14" rx="2" fill="'+C.bg+'" stroke="'+(ramOn?C.b:C.m)+'" stroke-width="1.2"/>'+
    '<text class="st" x="52" y="98" text-anchor="middle">Bộ nhớ</text><text class="sm" x="52" y="113" text-anchor="middle" fill="'+(ramOn?C.b:C.k)+'">RAM</text><line x1="20" y1="128" x2="84" y2="128" stroke="'+(ramOn?C.b:C.m)+'" stroke-width="3" stroke-dasharray="5 3"/>'+
    '<rect x="142" y="38" width="86" height="60" rx="10" fill="'+(cuOn?C.gs:C.bg)+'" stroke="'+(cuOn?C.g:C.m)+'" stroke-width="'+(cuOn?2.4:1.5)+'"/>'+
    '<circle cx="185" cy="54" r="6" fill="none" stroke="'+(cuOn?C.g:C.m)+'" stroke-width="1.8" stroke-dasharray="3 2"/><circle cx="185" cy="54" r="2.2" fill="'+(cuOn?C.g:C.m)+'"/>'+
    '<text class="st" x="185" y="75" text-anchor="middle">Control Unit</text><text class="sm" x="185" y="89" text-anchor="middle" fill="'+C.m+'">Điều phối</text>'+
    '<rect x="248" y="38" width="84" height="60" rx="10" fill="'+(aluOn?C.gs:C.bg)+'" stroke="'+(aluOn?C.g:C.m)+'" stroke-width="'+(aluOn?2.4:1.5)+'"/>'+
    '<text class="sm" x="290" y="57" text-anchor="middle" fill="'+(aluOn?C.g:C.m)+'">+ − × &gt;</text><text class="st" x="290" y="75" text-anchor="middle">ALU</text><text class="sm" x="290" y="89" text-anchor="middle" fill="'+C.m+'">Tính toán</text>'+
    '<path d="M96 64H138M132 59l7 5-7 5" fill="none" stroke="'+(a==='ram-to-cu'?C.g:C.m)+'" stroke-width="'+(a==='ram-to-cu'?3:1.6)+'" stroke-linecap="round" stroke-linejoin="round"/>'+
    '<path d="M230 68H244M239 63l6 5-6 5" fill="none" stroke="'+(a==='cu'?C.g:C.m)+'" stroke-width="'+(a==='cu'?3:1.6)+'" stroke-linecap="round" stroke-linejoin="round"/>'+
    '<path d="M290 100v42H52v-5M47 141l5-6 5 6" fill="none" stroke="'+(a==='alu-to-ram'?C.g:C.m)+'" stroke-width="'+(a==='alu-to-ram'?3:1.6)+'" stroke-linecap="round" stroke-linejoin="round"/>'+
    '<rect x="144" y="109" width="186" height="25" rx="12.5" fill="'+C.gs+'" stroke="'+C.g+'" stroke-width="1.6"/>'+
    '<text class="sm" x="237" y="125" text-anchor="middle" fill="'+C.g+'">▶ '+esc(step.packet||'')+'</text></svg></div>';
}

function renderStepper(el,scr){
  var d=getD(scr),steps=scr.steps||[];if(!steps.length)return;
  var step=steps[d.si]||steps[0],vc=Object.keys(d.vis).length;
  el.innerHTML='<article class="screen-card">'+(scr.badge?'<span class="screen-badge">'+esc(scr.badge)+'</span>':'')+
    '<h1 class="screen-title">'+esc(scr.title)+'</h1>'+(scr.problemBanner?'<div class="problem-banner">'+esc(scr.problemBanner)+'</div>':'')+
    '<div class="stepper-dots" role="tablist" aria-label="4 bước chu kỳ máy">'+steps.map(function(s,i){
      var isC=i===d.si,isV=Boolean(d.vis[i]);
      return '<button type="button" class="step-dot'+(isV?' is-visited':'')+(isC?' is-current':'')+'" data-st="'+i+'" aria-selected="'+(isC?'true':'false')+'"><span>'+s.num+'</span><span>'+esc(s.code)+'</span></button>';
    }).join('')+'</div>'+stepperSvg(step)+
    '<div class="hotspot-detail" role="region" aria-live="polite"><div class="hotspot-status"><h2 class="hotspot-detail-title">Bước '+step.num+': '+esc(step.title)+' ('+esc(step.code)+')</h2><strong>'+vc+'/'+steps.length+'</strong></div><p class="hotspot-detail-text">'+esc(step.summary)+'</p></div>'+
    '<div class="stepper-states"><div class="state-chip'+(step.activeNode==='ram-to-cu'||step.activeNode==='alu-to-ram'?' is-hot':'')+'"><span class="state-chip-lbl">RAM</span><span class="state-chip-val">'+esc(step.ramState)+'</span></div>'+
    '<div class="state-chip'+(step.activeNode==='cu'||step.activeNode==='ram-to-cu'?' is-hot':'')+'"><span class="state-chip-lbl">Control Unit</span><span class="state-chip-val">'+esc(step.cuState)+'</span></div>'+
    '<div class="state-chip'+(step.activeNode==='alu'||step.activeNode==='alu-to-ram'?' is-hot':'')+'"><span class="state-chip-lbl">ALU</span><span class="state-chip-val">'+esc(step.aluState)+'</span></div></div></article>';
  el.querySelectorAll('[data-st]').forEach(function(b){b.addEventListener('click',function(){var i=Number(b.getAttribute('data-st'));d.si=i;d.vis[i]=true;render();});});
}

function renderBitToggle(el,scr){
  var d=getD(scr),dec=0,ps=[];
  d.bits.forEach(function(b,i){if(b){dec+=BIT_W[i];ps.push(BIT_W[i]);}});
  var bin=d.bits.join(''),sum=ps.length?ps.join(' + ')+' = '+dec:'0';
  var ch='—',cl='Ngoài in';
  if(dec===32){ch='␣';cl='Khoảng trắng';}else if(dec>32&&dec<=126){ch=String.fromCharCode(dec);cl='Ký tự ASCII';}else if(dec<32){ch='CTL';cl='Điều khiển';}else{ch='EXT';cl='Mở rộng';}
  var chs=scr.challenges||[];chs.forEach(function(c){if(dec===Number(c.targetDecimal))d.done[c.id]=true;});
  var dn=chs.filter(function(c){return Boolean(d.done[c.id]);}).length;
  el.innerHTML='<article class="screen-card">'+(scr.badge?'<span class="screen-badge">'+esc(scr.badge)+'</span>':'')+
    '<h1 class="screen-title">'+esc(scr.title)+'</h1><div class="hotspot-status"><span>'+esc(scr.instruction||'Chạm từng công tắc 0 ↔ 1.')+'</span><strong>'+dn+'/'+chs.length+' xong</strong></div>'+
    '<div class="bit-readout" role="status" aria-live="polite"><div><div class="bit-binary">'+bin.slice(0,4)+' '+bin.slice(4)+'</div><div class="bit-sum">Tổng: '+esc(sum)+'</div></div><div class="bit-char-box"><span class="bit-char-val">'+esc(ch)+'</span><span class="bit-char-lbl">'+esc(cl)+'</span></div></div>'+
    '<div class="bit-grid" role="group" aria-label="8 công tắc bit">'+d.bits.map(function(b,i){
      return '<button type="button" class="bit-switch'+(b?' is-on':'')+'" data-bit="'+i+'" aria-pressed="'+(b?'true':'false')+'" aria-label="Cột '+BIT_W[i]+', đang '+(b?'1':'0')+'"><span class="bit-weight">'+BIT_W[i]+'</span><span class="bit-val">'+b+'</span></button>';
    }).join('')+'</div><div class="challenge-list">'+chs.map(function(c){
      var ok=Boolean(d.done[c.id]),ho=Boolean(d.hints[c.id]);
      return '<div class="challenge-item'+(ok?' is-done':'')+'"><div class="challenge-head"><span>'+esc(c.prompt)+'</span>'+(ok?'<span class="tag tag-done">✓ Đạt</span>':'')+'</div>'+(!ok&&c.hint?(ho?'<p class="muted-text">'+esc(c.hint)+'</p>':'<button type="button" class="hint-btn" data-h="'+esc(c.id)+'">Xem gợi ý</button>'):'')+'</div>';
    }).join('')+'</div></article>';
  el.querySelectorAll('[data-bit]').forEach(function(b){b.addEventListener('click',function(){var i=Number(b.getAttribute('data-bit'));d.bits[i]=d.bits[i]?0:1;render();});});
  el.querySelectorAll('[data-h]').forEach(function(b){b.addEventListener('click',function(){d.hints[b.getAttribute('data-h')]=true;render();});});
}

function renderTakeaway(el,scr){
  var stts=(st.lesson&&st.lesson.coveredStts)||[];
  el.innerHTML='<article class="screen-card">'+(scr.badge?'<span class="screen-badge">'+esc(scr.badge)+'</span>':'')+
    '<h1 class="screen-title">'+esc(scr.title)+'</h1>'+
    (scr.keyIdea?'<div class="key-idea-box"><span class="key-idea-tag">Ý cốt lõi</span><p class="key-idea-text">'+esc(scr.keyIdea)+'</p></div>':'')+
    (scr.mantra?'<div class="mantra-pill">'+esc(scr.mantra)+'</div>':'')+
    '<ul class="takeaway-list">'+(scr.points||[]).map(function(p){return '<li><span class="takeaway-bullet" aria-hidden="true">✓</span><span>'+esc(p)+'</span></li>';}).join('')+'</ul>'+
    (stts.length?'<div class="stt-box"><strong>Ngân hàng Chương 2:</strong> Bài này phủ <strong>'+stts.length+' câu</strong> (STT: '+esc(stts.join(', '))+').</div>':'')+
    (scr.bridge?'<div class="bridge-box">'+esc(scr.bridge)+'</div>':'')+'</article>';
}

function renderQuiz(el,scr){
  var d=getD(scr),its=d.items||[];if(!its.length){el.innerHTML='<article class="screen-card"><h1 class="screen-title">'+esc(scr.title)+'</h1><p class="muted-text">Chưa có câu hỏi.</p></article>';return;}
  var it=its[d.si],q=it.q,ls=['A','B','C','D'],ok=it.chk&&it.pick!==null&&it.opts[it.pick].ok,ro=it.opts.find(function(o){return o.ok;});
  var why=(it.exp&&typeof it.exp==='object')?it.exp.whyRight:it.exp,dis=(it.exp&&typeof it.exp==='object')?it.exp.distractors:'';
  el.innerHTML='<article class="screen-card"><div class="quiz-meta"><span class="screen-badge">Kiểm tra '+(d.si+1)+'/'+its.length+' · STT '+it.stt+'</span>'+(q.difficulty?'<span>'+esc(q.difficulty)+'</span>':'')+'</div>'+
    '<h1 class="quiz-question">'+esc(q.question)+'</h1><div class="option-list">'+it.opts.map(function(o,i){
      var cls='option-btn',k=ls[i]||String(i+1);
      if(it.chk){if(o.ok){cls+=' is-correct';k='✓';}else if(i===it.pick){cls+=' is-wrong';k='✕';}}else if(i===it.pick)cls+=' is-selected';
      return '<button type="button" class="'+cls+'" data-q="'+i+'"'+(it.chk?' disabled':'')+'><span class="option-key" aria-hidden="true">'+k+'</span><span class="option-text">'+esc(o.text)+'</span></button>';
    }).join('')+'</div>'+
    (it.chk?'<div class="feedback-box '+(ok?'is-correct':'is-wrong')+'" role="status"><span class="feedback-heading">'+(ok?'✓ Chính xác.':'✕ Chưa đúng — Đáp án: '+esc(ro?ro.text:''))+'</span>'+(why?'<span>'+esc(why)+'</span>':'')+(dis?'<span class="feedback-distractors"><strong>Các phương án khác:</strong> '+esc(dis)+'</span>':'')+(!ok?'<span style="font-size:.79rem;color:var(--text-muted)">Đã thêm STT '+it.stt+' vào lịch ôn 1–3–7 ngày.</span>':'')+'</div>':'')+'</article>';
  if(!it.chk)el.querySelectorAll('[data-q]').forEach(function(b){b.addEventListener('click',function(){it.pick=Number(b.getAttribute('data-q'));render();});});
}

function renderMatch(el,scr){
  var d=getD(scr),ps=scr.pairs||[],by={};ps.forEach(function(p){by[p.id]=p;});var mc=Object.keys(d.mat).length;
  el.innerHTML='<article class="screen-card">'+(scr.badge?'<span class="screen-badge">'+esc(scr.badge)+'</span>':'')+
    '<h1 class="screen-title">'+esc(scr.title)+'</h1><div class="hotspot-status"><span>'+esc(scr.instruction||'Chạm thuật ngữ rồi chạm nghĩa khớp.')+'</span><strong>'+mc+'/'+ps.length+' cặp</strong></div>'+
    '<div><p class="match-group-label">1. Thuật ngữ</p><div class="match-list">'+d.tOrd.map(function(id){var p=by[id],m=Boolean(d.mat[id]),s=d.sT===id,w=d.wr&&d.wr.t===id;return '<button type="button" class="match-btn'+(m?' is-matched':'')+(s?' is-selected':'')+(w?' is-shake':'')+'" data-t="'+esc(id)+'"'+(m?' disabled':'')+'><span>'+esc(p.term)+'</span><span aria-hidden="true">'+(m?'✓':(s?'●':''))+'</span></button>';}).join('')+'</div></div>'+
    '<div><p class="match-group-label">2. Nghĩa tương ứng</p><div class="match-list">'+d.mOrd.map(function(id){var p=by[id],m=Boolean(d.mat[id]),s=d.sM===id,w=d.wr&&d.wr.m===id;return '<button type="button" class="match-btn'+(m?' is-matched':'')+(s?' is-selected':'')+(w?' is-shake':'')+'" data-m="'+esc(id)+'"'+(m?' disabled':'')+'><span>'+esc(p.meaning)+'</span><span aria-hidden="true">'+(m?'✓':(s?'●':''))+'</span></button>';}).join('')+'</div></div>'+
    (d.fb?'<div class="feedback-box '+(d.fb.ok?'is-correct':'is-wrong')+'" role="status"><span class="feedback-heading">'+esc(d.fb.tx)+'</span></div>':'')+'</article>';
  function check(){
    if(!d.sT||!d.sM){render();return;}
    if(d.sT===d.sM){d.mat[d.sT]=true;var n=Object.keys(d.mat).length;d.sT=d.sM=d.wr=null;d.fb={ok:true,tx:n===ps.length?'✓ Khớp đủ '+ps.length+' cặp.':'✓ Khớp. Còn '+(ps.length-n)+' cặp.'};}
    else{d.wr={t:d.sT,m:d.sM};d.sT=d.sM=null;d.fb={ok:false,tx:'✕ Chưa khớp — thử lại.'};}
    render();
  }
  el.querySelectorAll('[data-t]').forEach(function(b){b.addEventListener('click',function(){d.wr=null;var id=b.getAttribute('data-t');d.sT=d.sT===id?null:id;check();});});
  el.querySelectorAll('[data-m]').forEach(function(b){b.addEventListener('click',function(){d.wr=null;var id=b.getAttribute('data-m');d.sM=d.sM===id?null:id;check();});});
}

function renderFallback(el,scr){el.innerHTML='<article class="screen-card"><h1 class="screen-title">'+esc(scr.title||'Hoạt động')+'</h1><p class="muted-text">Loại màn "'+esc(scr.type)+'" sẵn sàng mở rộng.</p></article>';}
var REND={story:renderStory,concept:renderConcept,'naive-fail':renderNaiveFail,predict:renderPredict,'hotspot-svg':renderHotspot,'flip-cards':renderFlips,stepper:renderStepper,'bit-toggle':renderBitToggle,takeaway:renderTakeaway,quiz:renderQuiz,'match-pairs':renderMatch,'sort-columns':renderFallback,slider:renderFallback};

function calcStats(){
  var ok=0,tot=0,miss=[];
  (st.lesson.screens||[]).forEach(function(s){if(s.type!=='quiz')return;var d=st.data[s.id];if(!d||!d.items)return;d.items.forEach(function(it){tot++;if(it.chk&&it.pick!==null&&it.opts[it.pick].ok)ok++;else miss.push(it.stt);});});
  return{ok:ok,tot:tot,pct:tot?Math.round((ok/tot)*100):100,miss:miss};
}

function renderDone(el){
  var s=calcStats();if(!st.saved)saveDone(s);
  var stts=st.lesson.coveredStts||[],num=st.lesson.lessonNumber||1,nid=st.lesson.nextLessonId;
  var tk=(st.lesson.screens||[]).find(function(x){return x.type==='takeaway';});
  el.innerHTML='<article class="screen-card"><span class="screen-badge">Bài '+num+'/4 xong</span><h1 class="screen-title">'+esc(st.lesson.title)+'</h1>'+
    '<div class="complete-stat"><div class="stat-tile"><span class="stat-value">'+s.pct+'%</span><span class="stat-label">Trắc nghiệm ('+s.ok+'/'+s.tot+')</span></div><div class="stat-tile"><span class="stat-value">'+stts.length+'</span><span class="stat-label">Câu Ch2 đã phủ</span></div></div>'+
    (s.miss.length?'<div class="feedback-box is-neutral"><span>Đã lên lịch ôn <strong>1–3–7 ngày</strong> cho '+s.miss.length+' câu nhầm (STT: '+esc(s.miss.join(', '))+').</span></div>':'<div class="feedback-box is-correct"><span>✓ Không có câu nhầm cần hẹn ôn.</span></div>')+
    (tk&&tk.bridge?'<div class="bridge-box">'+esc(tk.bridge)+'</div>':'')+
    (stts.length?'<div class="stt-box"><strong>STT đã phủ:</strong> '+esc(stts.join(', '))+'</div>':'')+
    '<div class="complete-actions">'+(nid?'<a href="lesson.html?id='+encodeURIComponent(nid)+'" class="btn btn-primary">Học bài tiếp theo →</a>':'')+
    '<a href="index.html" class="btn '+(nid?'btn-secondary':'btn-primary')+'">Về danh sách bài</a>'+
    '<button type="button" class="btn btn-secondary" id="btn-restart">Học lại bài này</button></div></article>';
  document.getElementById('btn-restart').addEventListener('click',function(){st.idx=0;st.data={};st.saved=false;render();scrollTo(0,0);});
}

function nextMeta(scr){
  var last=st.idx===st.lesson.screens.length-1,d=getD(scr);
  if(scr.type==='naive-fail')return d.fixed?{on:true,lb:'Tiếp tục'}:{on:false,lb:getModel(scr.interactiveModel)?'Thử sửa mô hình trên':'Xem cách sửa'};
  if(scr.type==='predict'){if(!d.sel)return{on:false,lb:'Chọn 1 phương án'};if(!d.chk)return{on:true,lb:'Kiểm tra',act:'chk-p'};return{on:true,lb:'Tiếp tục'};}
  if(scr.type==='hotspot-svg'){var n=(scr.hotspots||[]).length,c=(scr.hotspots||[]).filter(function(h){return Boolean(d.disc[h.id]);}).length;return c<n?{on:false,lb:'Xem đủ '+n+' điểm ('+c+'/'+n+')'}:{on:true,lb:'Tiếp tục'};}
  if(scr.type==='flip-cards'){var fn=(scr.cards||[]).length,fc=(scr.cards||[]).filter(function(x){return Boolean(d.sn[x.id]);}).length;return fc<fn?{on:false,lb:'Lật đủ '+fn+' thẻ ('+fc+'/'+fn+')'}:{on:true,lb:'Tiếp tục'};}
  if(scr.type==='stepper'){var sn=(scr.steps||[]).length,sc=Object.keys(d.vis).length;if(d.si<sn-1)return{on:true,lb:'Bước tiếp ('+(d.si+2)+'/'+sn+')',act:'st-n'};if(sc<sn)return{on:false,lb:'Xem đủ '+sn+' bước ('+sc+'/'+sn+')'};return{on:true,lb:'Tiếp tục'};}
  if(scr.type==='bit-toggle'){var bn=(scr.challenges||[]).length,bc=(scr.challenges||[]).filter(function(x){return Boolean(d.done[x.id]);}).length;return bc<bn?{on:false,lb:'Đạt thử thách ('+bc+'/'+bn+')'}:{on:true,lb:'Tiếp tục'};}
  if(scr.type==='quiz'){var its=d.items||[];if(!its.length)return{on:true,lb:'Tiếp tục'};var cur=its[d.si];if(cur.pick===null)return{on:false,lb:'Chọn 1 đáp án'};if(!cur.chk)return{on:true,lb:'Kiểm tra',act:'chk-q'};if(d.si<its.length-1)return{on:true,lb:'Câu tiếp theo',act:'q-n'};return{on:true,lb:last?'Hoàn thành':'Tiếp tục'};}
  if(scr.type==='match-pairs'){var pn=(scr.pairs||[]).length,pc=Object.keys(d.mat).length;return pc<pn?{on:false,lb:'Ghép đủ '+pn+' cặp ('+pc+'/'+pn+')'}:{on:true,lb:last?'Hoàn thành':'Tiếp tục'};}
  return{on:true,lb:last?'Hoàn thành':'Tiếp tục'};
}

function syncChrome(){
  var tot=st.lesson.screens.length,dn=st.idx>=tot,tEl=document.getElementById('lesson-title'),sEl=document.getElementById('lesson-step-label'),bar=document.getElementById('lesson-progress-bar'),fl=document.getElementById('lesson-progress-fill'),nav=document.getElementById('bottom-nav'),prv=document.getElementById('btn-prev'),nxt=document.getElementById('btn-next');
  if(tEl)tEl.textContent=st.lesson.title;
  if(dn){if(sEl)sEl.textContent='Xong';if(bar)bar.setAttribute('aria-valuenow','100');if(fl)fl.style.width='100%';if(nav)nav.hidden=true;return;}
  var scr=st.lesson.screens[st.idx],pct=Math.round(((st.idx+1)/tot)*100);
  if(sEl)sEl.textContent=(st.idx+1)+'/'+tot;if(bar)bar.setAttribute('aria-valuenow',String(pct));if(fl)fl.style.width=pct+'%';if(nav)nav.hidden=false;
  if(prv){var d=getD(scr);prv.disabled=st.idx===0&&!(scr.type==='quiz'&&d.si>0)&&!(scr.type==='stepper'&&d.si>0);}
  if(nxt){var m=nextMeta(scr);nxt.disabled=!m.on;nxt.textContent=m.lb;}
}

function render(){
  var stage=document.getElementById('lesson-stage');if(!stage||!st.lesson)return;
  if(st.idx>=st.lesson.screens.length){renderDone(stage);syncChrome();return;}
  var scr=st.lesson.screens[st.idx];(REND[scr.type]||renderFallback)(stage,scr);syncChrome();
}

function onPrev(){
  if(!st.lesson)return;
  if(st.idx>=st.lesson.screens.length){st.idx=st.lesson.screens.length-1;render();return;}
  var scr=st.lesson.screens[st.idx],d=getD(scr);
  if(scr.type==='quiz'&&d.si>0){d.si--;render();scrollTo(0,0);return;}
  if(scr.type==='stepper'&&d.si>0){d.si--;render();scrollTo(0,0);return;}
  if(st.idx>0){st.idx--;render();scrollTo(0,0);}
}
function onNext(){
  if(!st.lesson)return;var scr=st.lesson.screens[st.idx];if(!scr)return;var m=nextMeta(scr);if(!m.on)return;var d=getD(scr);
  if(m.act==='chk-p'){d.chk=true;render();return;}
  if(m.act==='st-n'){d.si++;d.vis[d.si]=true;render();return;}
  if(m.act==='chk-q'){var cur=d.items[d.si];cur.chk=true;recordQuiz(cur.stt,Boolean(cur.opts[cur.pick]&&cur.opts[cur.pick].ok));render();return;}
  if(m.act==='q-n'){d.si++;render();scrollTo(0,0);return;}
  st.idx++;render();scrollTo(0,0);
}

document.addEventListener('DOMContentLoaded',function(){
  initTheme();
  document.getElementById('btn-prev').addEventListener('click',onPrev);
  document.getElementById('btn-next').addEventListener('click',onNext);
  var id=getId(),packReady=loadPack(id);
  fetch(withV('content/'+id+'.json'),{cache:'no-cache'})
    .then(function(r){if(!r.ok)throw new Error('Không tìm thấy dữ liệu bài ('+id+').');return r.json();})
    .then(function(lesson){
      st.lesson=lesson;document.title=lesson.title+' — Tổng quan CNTT (HSB2005)';
      var src=lesson.questionsSource||'content/questions-ch2.json';
      return Promise.all([packReady,fetch(withV(src),{cache:'no-cache'}).then(function(r){return r.ok?r.json():fetch(withV('content/questions.json'),{cache:'no-cache'}).then(function(r2){return r2.json();});})]);
    })
    .then(function(res){((res[1]&&res[1].questions)||[]).forEach(function(q){st.qByStt[String(q.stt)]=q;});render();})
    .catch(function(e){var n=document.getElementById('bottom-nav'),s=document.getElementById('lesson-stage');if(n)n.hidden=true;if(s)s.innerHTML='<article class="screen-card"><h1 class="screen-title">Chưa tải được bài học</h1><p class="muted-text">'+esc(e&&e.message?e.message:'Vui lòng mở lại từ trang chủ.')+'</p><a href="index.html" class="btn btn-primary">Về trang chủ</a></article>';});
});
})();
