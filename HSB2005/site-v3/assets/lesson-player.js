/* Tổng quan CNTT (HSB2005) v3 — Trình phát bài 12 loại màn + nạp động rigs/<ch>.js */
(function(){
'use strict';
var STORAGE_KEY='hsb2005.v3.progress',THEME_KEY='hsb2005.v3.theme',ASSET_V='3',DEFAULT_ID='ch1/01-may-tinh-va-ipo';
var DAY_MS=86400000,INTERVALS=[1,3,7],BIT_W=[128,64,32,16,8,4,2,1];
var st={cat:null,lesson:null,nextId:null,qByStt:{},idx:0,data:{},saved:false};

function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function shuffle(a){var r=a.slice();for(var i=r.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=r[i];r[i]=r[j];r[j]=t;}return r;}
function withV(u){return u+(u.indexOf('?')===-1?'?v=':'&v=')+ASSET_V;}
function getId(){try{var id=(new URLSearchParams(location.search).get('id')||'').trim();return(id&&/^[a-z0-9/_-]+$/i.test(id)&&id.indexOf('..')===-1)?id:DEFAULT_ID;}catch(e){return DEFAULT_ID;}}
function chFromId(id){var m=/^([a-z0-9]+)\//i.exec(id||'');return m?m[1].toLowerCase():'ch1';}
function getRig(id){return(id&&window.HSB_RIGS&&typeof window.HSB_RIGS[id]==='function')?window.HSB_RIGS[id]:null;}
function loadRigPack(chKey){
  return new Promise(function(res){
    var s=document.createElement('script');s.src=withV('assets/rigs/'+chKey+'.js');
    s.onload=res;s.onerror=res;document.head.appendChild(s);
  });
}

function getTheme(){return document.documentElement.getAttribute('data-theme')==='light'?'light':'dark';}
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

function loadP(){try{var p=JSON.parse(localStorage.getItem(STORAGE_KEY)||'{}');return{v:3,lessons:p&&p.lessons&&typeof p.lessons==='object'?p.lessons:{},answered:p&&p.answered&&typeof p.answered==='object'?p.answered:{},reviewQueue:p&&p.reviewQueue&&typeof p.reviewQueue==='object'?p.reviewQueue:{}};}catch(e){return{v:3,lessons:{},answered:{},reviewQueue:{}};}}
function saveP(d){try{localStorage.setItem(STORAGE_KEY,JSON.stringify(d));}catch(e){}}
function recordQuiz(stt,ok){
  if(!st.lesson)return;var pr=loadP(),k=String(stt),prev=pr.reviewQueue[k];
  pr.answered[k]={ok:ok,at:new Date().toISOString()};
  if(!ok){pr.reviewQueue[k]={stt:Number(stt),lessonId:st.lesson.id,chapter:st.lesson.chapter||chFromId(st.lesson.id),stage:0,intervalDays:1,dueAt:new Date(Date.now()+DAY_MS).toISOString(),lastWrongAt:new Date().toISOString(),wrongCount:prev?(Number(prev.wrongCount)||0)+1:1};}
  else if(prev){var ns=(Number(prev.stage)||0)+1;if(ns>=INTERVALS.length)delete pr.reviewQueue[k];else pr.reviewQueue[k]=Object.assign({},prev,{stage:ns,intervalDays:INTERVALS[ns],dueAt:new Date(Date.now()+INTERVALS[ns]*DAY_MS).toISOString()});}
  saveP(pr);
}
function saveDone(stats){
  if(!st.lesson)return;var pr=loadP();
  pr.lessons[st.lesson.id]={completed:true,completedAt:new Date().toISOString(),quizCorrect:stats.ok,quizTotal:stats.tot,quizPercent:stats.pct,coveredStts:st.lesson.coveredStts||[]};
  saveP(pr);st.saved=true;
}

function findNextLesson(cat,curId){
  if(!cat||!cat.chapters)return null;
  var flat=[];
  cat.chapters.forEach(function(ch){(ch.lessons||[]).forEach(function(l){flat.push(l.id);});});
  var i=flat.indexOf(curId);
  return(i>=0&&i<flat.length-1)?flat[i+1]:null;
}

function getD(scr){
  if(st.data[scr.id])return st.data[scr.id];
  var d={};
  if(scr.type==='naive-fail')d={fixed:false};
  else if(scr.type==='predict')d={sel:null,chk:false};
  else if(scr.type==='sort-columns')d={sel:null,placed:{},fb:null};
  else if(scr.type==='flip-cards')d={fl:{},sn:{}};
  else if(scr.type==='stepper')d={si:0,vis:{0:true}};
  else if(scr.type==='bit-toggle')d={bits:(scr.initialBits&&scr.initialBits.length===8)?scr.initialBits.slice():[0,1,0,0,0,0,0,0],done:{},hints:{}};
  else if(scr.type==='base-converter'){
    var first=(scr.challenges&&scr.challenges[0])||{fromBase:10};
    d={base:Number(first.fromBase)||10,raw:'0',touched:false,done:{},hints:{}};
  }else if(scr.type==='quiz'){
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

function mountRig(hostId,scr,solved,onSolved){
  var fn=getRig(scr.rigId||scr.interactiveModel),host=document.getElementById(hostId);
  if(fn&&host)fn(host,{screen:scr,solved:Boolean(solved),onSolved:onSolved,ISO:window.ISO});
}

function renderIntro(el,scr){
  var d=getD(scr),hasRig=Boolean(getRig(scr.rigId));
  el.innerHTML='<article class="screen-card">'+(scr.badge?'<span class="screen-badge">'+esc(scr.badge)+'</span>':'')+
    '<h1 class="screen-title">'+esc(scr.title)+'</h1>'+
    (hasRig?'<div id="rig-host"></div>':'')+
    '<p class="screen-body">'+esc(scr.body)+'</p>'+
    (scr.callout?'<div class="callout-box">'+esc(scr.callout)+'</div>':'')+'</article>';
  if(hasRig)mountRig('rig-host',scr,d.mSolved,function(){d.mSolved=true;});
}

function renderConcept(el,scr){
  var d=getD(scr),hasRig=Boolean(getRig(scr.rigId||scr.interactiveModel)),tr=scr.termReveal,dd=scr.optionalDeepDive;
  el.innerHTML='<article class="screen-card">'+(scr.badge?'<span class="screen-badge">'+esc(scr.badge)+'</span>':'')+
    '<h1 class="screen-title">'+esc(scr.title)+'</h1>'+
    (hasRig?'<div id="rig-host"></div><div id="rig-solved">'+(d.mSolved?'<span class="im-solved-tag">✓ Đã trải nghiệm</span>':'')+'</div>':'')+
    '<p class="screen-body">'+esc(scr.body)+'</p>'+
    (tr?'<div class="term-reveal">'+(tr.label?'<span class="term-reveal-label">'+esc(tr.label)+'</span>':'')+'<p class="term-reveal-word">'+esc(tr.term)+'</p>'+(tr.note?'<p class="term-reveal-note">'+esc(tr.note)+'</p>':'')+'</div>':'')+
    (dd?'<details class="deep-dive"><summary>'+esc(dd.title||'Đào sâu thêm (không bắt buộc)')+'</summary><div class="deep-dive-body">'+esc(dd.body)+'</div></details>':'')+'</article>';
  if(hasRig)mountRig('rig-host',scr,d.mSolved,function(){if(d.mSolved)return;d.mSolved=true;var sl=document.getElementById('rig-solved');if(sl)sl.innerHTML='<span class="im-solved-tag">✓ Đã trải nghiệm</span>';});
}

function renderNaiveFail(el,scr){
  var d=getD(scr),hasRig=Boolean(getRig(scr.rigId||scr.interactiveModel));
  var bodyTxt=scr.body||scr.naiveText||'';
  var fixHtml='<div class="fix-box" role="region" aria-live="polite"><span class="term-reveal-label" style="color:var(--accent)">'+esc(scr.fixLabel||'Cách sửa')+'</span><p class="screen-body" style="font-size:.94rem">'+esc(scr.fixText)+'</p>'+(scr.termName?'<span class="fix-term">✓ '+esc(scr.termName)+'</span>':'')+'</div>';
  if(hasRig){
    el.innerHTML='<article class="screen-card">'+(scr.badge?'<span class="screen-badge">'+esc(scr.badge)+'</span>':'')+
      '<h1 class="screen-title">'+esc(scr.title)+'</h1>'+(bodyTxt?'<p class="screen-body" style="font-size:.94rem">'+esc(bodyTxt)+'</p>':'')+
      '<div id="rig-host"></div><div id="naive-fix-slot">'+(d.fixed?fixHtml:'<button type="button" class="im-skip-btn" id="btn-skip-rig">Bỏ qua tương tác, xem cách sửa</button>')+'</div></article>';
    var rev=function(){if(d.fixed)return;d.fixed=true;var sl=document.getElementById('naive-fix-slot');if(sl)sl.innerHTML=fixHtml;syncChrome();};
    var sk=document.getElementById('btn-skip-rig');if(sk)sk.addEventListener('click',rev);
    mountRig('rig-host',scr,d.fixed,rev);
    return;
  }
  el.innerHTML='<article class="screen-card">'+(scr.badge?'<span class="screen-badge">'+esc(scr.badge)+'</span>':'')+
    '<h1 class="screen-title">'+esc(scr.title)+'</h1>'+
    '<div class="fail-box"><p class="screen-body" style="font-size:.94rem">'+esc(bodyTxt)+'</p>'+(scr.failStat?'<span class="fail-stat">✕ '+esc(scr.failStat)+'</span>':'')+'</div>'+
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

function renderSortColumns(el,scr){
  var d=getD(scr),cols=scr.columns||[],items=scr.items||[];
  var rem=items.filter(function(it){return!d.placed[it.id];}),dn=items.length-rem.length;
  el.innerHTML='<article class="screen-card">'+(scr.badge?'<span class="screen-badge">'+esc(scr.badge)+'</span>':'')+
    '<h1 class="screen-title">'+esc(scr.title)+'</h1><div class="hotspot-status"><span>'+esc(scr.instruction||'Chạm thẻ rồi chạm đúng cột phân loại.')+'</span><strong>'+dn+'/'+items.length+'</strong></div>'+
    (rem.length?'<div><p class="im-ctrl-label" style="margin-bottom:6px">1. Chọn thẻ cần phân loại</p><div class="im-pills">'+rem.map(function(it){
      var act=d.sel===it.id;
      return '<button type="button" class="im-pill'+(act?' is-active':'')+'" data-si="'+esc(it.id)+'">'+esc(it.label)+'</button>';
    }).join('')+'</div></div>':'')+
    '<div><p class="im-ctrl-label" style="margin-bottom:6px">'+(rem.length?'2. Chạm cột phù hợp':'Kết quả phân loại')+'</p><div class="sort-cols">'+cols.map(function(c){
      var inside=items.filter(function(it){return d.placed[it.id]===c.id;});
      return '<button type="button" class="sort-col-btn'+(d.sel?' is-ready':'')+'" data-sc="'+esc(c.id)+'"><span class="sort-col-title">'+esc(c.label)+'</span>'+
        (inside.length?inside.map(function(x){return '<span class="sort-chip-done">✓ '+esc(x.label)+'</span>';}).join(''):'<span class="muted-text" style="font-size:.76rem">Chạm để thả vào đây</span>')+'</button>';
    }).join('')+'</div></div>'+
    (d.fb?'<div class="feedback-box '+(d.fb.ok?'is-correct':'is-wrong')+'" role="status"><span class="feedback-heading">'+esc(d.fb.tx)+'</span></div>':'')+'</article>';
  el.querySelectorAll('[data-si]').forEach(function(b){b.addEventListener('click',function(){var id=b.getAttribute('data-si');d.sel=d.sel===id?null:id;render();});});
  el.querySelectorAll('[data-sc]').forEach(function(b){b.addEventListener('click',function(){
    if(!d.sel){if(rem.length){d.fb={ok:false,tx:'Chạm chọn 1 thẻ ở hàng trên trước rồi chạm cột.'};render();}return;}
    var cid=b.getAttribute('data-sc'),it=items.find(function(x){return x.id===d.sel;});if(!it)return;
    if((it.colId||it.columnId)===cid){d.placed[it.id]=cid;d.sel=null;d.fb={ok:true,tx:'✓ '+it.label+': '+(it.feedback||'Đúng nhóm.')};}
    else{d.fb={ok:false,tx:'✕ Chưa đúng nhóm. '+(it.feedback||'Thử xem lại cột kia.')};}
    render();
  });});
}

function renderStepper(el,scr){
  var d=getD(scr),steps=scr.steps||[];if(!steps.length)return;
  var step=steps[d.si]||steps[0],vc=Object.keys(d.vis).length,hasRig=Boolean(getRig(scr.rigId));
  var diagHtml=hasRig?'<div id="rig-host"></div>':(function(){
    var a=step.activeNode||'',P=window.ISO&&window.ISO.proj({scale:1,origin:[180,108]});
    if(!P)return '';
    var ramOn=a==='ram-to-cu'||a==='alu-to-ram',cuOn=a==='ram-to-cu'||a==='cu',aluOn=a==='alu'||a==='alu-to-ram';
    var svg=window.ISO.sortPaint([
      {d:P.depth(-55,0,0),svg:window.ISO.box(P,-74,-22,0,34,44,24,{tone:ramOn?'blue':'mid',screws:true,topLabel:'RAM'})},
      {d:P.depth(15,-18,0),svg:window.ISO.box(P,-12,-34,0,46,32,20,{tone:cuOn?'ok':'mid',bevel:3,topLabel:'CU'})},
      {d:P.depth(15,24,0),svg:window.ISO.box(P,-12,8,0,46,32,20,{tone:aluOn?'ok':'mid',bevel:3,topLabel:'ALU'})}
    ])+
    window.ISO.wire(P,[[-40,-10,20],[-12,-18,18]],{tone:a==='ram-to-cu'?'ok':'lo',flow:a==='ram-to-cu'})+
    window.ISO.wire(P,[[12,-2,20],[12,8,20]],{tone:a==='cu'?'ok':'lo',flow:a==='cu'})+
    window.ISO.wire(P,[[-12,24,14],[-40,14,14]],{tone:a==='alu-to-ram'?'ok':'lo',flow:a==='alu-to-ram'});
    return window.ISO.plate({fig:'Fig 0'+step.num,title:'Chu kỳ máy · '+step.code,hint:'Bấm từng bước 1–4',readout:step.packet||'',viewBox:'0 0 360 176',svg:svg});
  })();
  el.innerHTML='<article class="screen-card">'+(scr.badge?'<span class="screen-badge">'+esc(scr.badge)+'</span>':'')+
    '<h1 class="screen-title">'+esc(scr.title)+'</h1>'+(scr.problemBanner?'<div class="problem-banner">'+esc(scr.problemBanner)+'</div>':'')+
    '<div class="stepper-dots" role="tablist" aria-label="Các bước">'+steps.map(function(s,i){
      var isC=i===d.si,isV=Boolean(d.vis[i]);
      return '<button type="button" class="step-dot'+(isV?' is-visited':'')+(isC?' is-current':'')+'" data-st="'+i+'" aria-selected="'+(isC?'true':'false')+'"><span>'+s.num+'</span><span>'+esc(s.code||('B'+s.num))+'</span></button>';
    }).join('')+'</div>'+diagHtml+
    '<div class="hotspot-detail" role="region" aria-live="polite"><div class="hotspot-status"><h2 class="hotspot-detail-title">Bước '+step.num+': '+esc(step.title)+'</h2><strong>'+vc+'/'+steps.length+'</strong></div><p class="hotspot-detail-text">'+esc(step.summary)+'</p></div>'+
    (step.ramState?'<div class="stepper-states"><div class="state-chip'+(step.activeNode==='ram-to-cu'||step.activeNode==='alu-to-ram'?' is-hot':'')+'"><span class="state-chip-lbl">RAM</span><span class="state-chip-val">'+esc(step.ramState)+'</span></div><div class="state-chip'+(step.activeNode==='cu'||step.activeNode==='ram-to-cu'?' is-hot':'')+'"><span class="state-chip-lbl">Control Unit</span><span class="state-chip-val">'+esc(step.cuState)+'</span></div><div class="state-chip'+(step.activeNode==='alu'||step.activeNode==='alu-to-ram'?' is-hot':'')+'"><span class="state-chip-lbl">ALU</span><span class="state-chip-val">'+esc(step.aluState)+'</span></div></div>':'')+'</article>';
  if(hasRig)mountRig('rig-host',scr,vc===steps.length,function(){});
  el.querySelectorAll('[data-st]').forEach(function(b){b.addEventListener('click',function(){var i=Number(b.getAttribute('data-st'));d.si=i;d.vis[i]=true;render();});});
}

function renderBitToggle(el,scr){
  var d=getD(scr),dec=0,ps=[];
  d.bits.forEach(function(b,i){if(b){dec+=BIT_W[i];ps.push(BIT_W[i]);}});
  var bin=d.bits.join(''),sum=ps.length?ps.join(' + ')+' = '+dec:'0';
  var ch='—',cl='Ngoài in';
  if(dec===32){ch='␣';cl='Khoảng trắng';}else if(dec>32&&dec<=126){ch=String.fromCharCode(dec);cl='Ký tự ASCII';}else if(dec<32){ch='CTL';cl='Điều khiển';}else{ch='EXT';cl='Mở rộng';}
  var chs=scr.challenges||[];chs.forEach(function(c,i){var cid=c.id||('c'+i);if(dec===Number(c.targetDecimal))d.done[cid]=true;});
  var dn=chs.filter(function(c,i){return Boolean(d.done[c.id||('c'+i)]);}).length;
  el.innerHTML='<article class="screen-card">'+(scr.badge?'<span class="screen-badge">'+esc(scr.badge)+'</span>':'')+
    '<h1 class="screen-title">'+esc(scr.title)+'</h1><div class="hotspot-status"><span>'+esc(scr.instruction||'Chạm từng công tắc 0 ↔ 1.')+'</span><strong>'+dn+'/'+chs.length+' xong</strong></div>'+
    '<div class="bit-readout" role="status" aria-live="polite"><div><div class="bit-binary">'+bin.slice(0,4)+' '+bin.slice(4)+'</div><div class="bit-sum">Tổng: '+esc(sum)+'</div></div><div class="bit-char-box"><span class="bit-char-val">'+esc(ch)+'</span><span class="bit-char-lbl">'+esc(cl)+'</span></div></div>'+
    '<div class="bit-grid" role="group" aria-label="8 công tắc bit">'+d.bits.map(function(b,i){
      return '<button type="button" class="bit-switch'+(b?' is-on':'')+'" data-bit="'+i+'" aria-pressed="'+(b?'true':'false')+'" aria-label="Cột '+BIT_W[i]+', đang '+(b?'1':'0')+'"><span class="bit-weight">'+BIT_W[i]+'</span><span class="bit-val">'+b+'</span></button>';
    }).join('')+'</div><div class="challenge-list">'+chs.map(function(c,i){
      var cid=c.id||('c'+i),ok=Boolean(d.done[cid]),ho=Boolean(d.hints[cid]);
      return '<div class="challenge-item'+(ok?' is-done':'')+'"><div class="challenge-head"><span>'+esc(c.prompt)+'</span>'+(ok?'<span class="tag tag-done">✓ Đạt</span>':'')+'</div>'+(!ok&&c.hint?(ho?'<p class="muted-text">'+esc(c.hint)+'</p>':'<button type="button" class="hint-btn" data-h="'+esc(cid)+'">Xem gợi ý</button>'):'')+'</div>';
    }).join('')+'</div></article>';
  el.querySelectorAll('[data-bit]').forEach(function(b){b.addEventListener('click',function(){var i=Number(b.getAttribute('data-bit'));d.bits[i]=d.bits[i]?0:1;render();});});
  el.querySelectorAll('[data-h]').forEach(function(b){b.addEventListener('click',function(){d.hints[b.getAttribute('data-h')]=true;render();});});
}

function renderBaseConverter(el,scr){
  var d=getD(scr),val=parseInt(d.raw||'0',d.base);if(isNaN(val)||val<0)val=0;if(val>65535)val=65535;
  var chs=scr.challenges||[];
  chs.forEach(function(c,i){
    var cid=c.id||('bc'+i),tb=Number(c.toBase)||10,tgt=String(c.target||'').trim().toUpperCase().replace(/\s+/g,'');
    var curInTo=val.toString(tb).toUpperCase();
    if(d.touched&&(curInTo===tgt||val===parseInt(tgt,tb)))d.done[cid]=true;
  });
  var dn=chs.filter(function(c,i){return Boolean(d.done[c.id||('bc'+i)]);}).length;
  var activeCh=chs.find(function(c,i){return!d.done[c.id||('bc'+i)];})||chs[0];
  var bases=[{b:10,l:'DEC (10)',v:val.toString(10)},{b:2,l:'BIN (2)',v:val.toString(2)},{b:8,l:'OCT (8)',v:val.toString(8)},{b:16,l:'HEX (16)',v:val.toString(16).toUpperCase()}];
  var digits=['0','1','2','3','4','5','6','7','8','9','A','B','C','D','E','F'];
  el.innerHTML='<article class="screen-card">'+(scr.badge?'<span class="screen-badge">'+esc(scr.badge)+'</span>':'')+
    '<h1 class="screen-title">'+esc(scr.title)+'</h1><div class="hotspot-status"><span>'+esc(scr.instruction||'Chọn hệ nhập rồi bấm phím để đổi đồng thời 4 cơ số.')+'</span>'+(chs.length?'<strong>'+dn+'/'+chs.length+' xong</strong>':'')+'</div>'+
    '<div class="base-grid" role="status" aria-live="polite">'+bases.map(function(x){
      var isIn=d.base===x.b,isTgt=activeCh&&Number(activeCh.toBase)===x.b&&!isIn;
      return '<div class="base-cell'+(isIn?' is-input':(isTgt?' is-target':''))+'"><span class="base-lbl">'+x.l+(isIn?' · Đang nhập':'')+'</span><span class="base-val">'+esc(x.v)+'</span></div>';
    }).join('')+'</div>'+
    '<div class="im-pills" role="group" aria-label="Chọn hệ cơ số nhập">'+bases.map(function(x){
      return '<button type="button" class="im-pill'+(d.base===x.b?' is-active':'')+'" data-bs="'+x.b+'">'+x.l+'</button>';
    }).join('')+'</div>'+
    '<div class="keypad-grid" role="group" aria-label="Bàn phím số 0 đến F">'+digits.map(function(dig,idx){
      return '<button type="button" class="key-btn" data-dg="'+dig+'"'+(idx>=d.base?' disabled':'')+'>'+dig+'</button>';
    }).join('')+
    '<button type="button" class="key-btn is-fn" style="grid-column:span 2" data-kfn="bk">⌫ Xóa 1 ký tự</button>'+
    '<button type="button" class="key-btn is-fn" style="grid-column:span 2" data-kfn="cl">C Xóa về 0</button></div>'+
    (chs.length?'<div class="challenge-list">'+chs.map(function(c,i){
      var cid=c.id||('bc'+i),ok=Boolean(d.done[cid]),ho=Boolean(d.hints[cid]);
      return '<div class="challenge-item'+(ok?' is-done':'')+'"><div class="challenge-head"><span>'+esc(c.prompt)+'</span>'+(ok?'<span class="tag tag-done">✓ Đạt</span>':'')+'</div>'+(!ok&&c.hint?(ho?'<p class="muted-text">'+esc(c.hint)+'</p>':'<button type="button" class="hint-btn" data-h="'+esc(cid)+'">Xem gợi ý</button>'):'')+'</div>';
    }).join('')+'</div>':'')+'</article>';
  el.querySelectorAll('[data-bs]').forEach(function(b){b.addEventListener('click',function(){var nb=Number(b.getAttribute('data-bs'));d.base=nb;d.raw=val.toString(nb).toUpperCase();d.touched=true;render();});});
  el.querySelectorAll('[data-dg]').forEach(function(b){b.addEventListener('click',function(){var dig=b.getAttribute('data-dg'),nxt=(d.raw==='0'?'':d.raw)+dig;var nv=parseInt(nxt,d.base);if(!isNaN(nv)&&nv<=65535){d.raw=nxt;d.touched=true;render();}});});
  el.querySelector('[data-kfn="bk"]').addEventListener('click',function(){d.raw=d.raw.length>1?d.raw.slice(0,-1):'0';d.touched=true;render();});
  el.querySelector('[data-kfn="cl"]').addEventListener('click',function(){d.raw='0';d.touched=true;render();});
  el.querySelectorAll('[data-h]').forEach(function(b){b.addEventListener('click',function(){d.hints[b.getAttribute('data-h')]=true;render();});});
}

function renderFlips(el,scr){
  var d=getD(scr),cs=scr.cards||[],sn=cs.filter(function(c){return Boolean(d.sn[c.id]);}).length;
  el.innerHTML='<article class="screen-card">'+(scr.badge?'<span class="screen-badge">'+esc(scr.badge)+'</span>':'')+
    '<h1 class="screen-title">'+esc(scr.title)+'</h1><div class="hotspot-status"><span>'+esc(scr.instruction||'Chạm từng thẻ để lật.')+'</span><strong>'+sn+'/'+cs.length+' thẻ</strong></div>'+
    '<div class="flip-grid">'+cs.map(function(c){
      var fl=Boolean(d.fl[c.id]),s=Boolean(d.sn[c.id]);
      return '<button type="button" class="flip-card'+(fl?' is-flipped':'')+(s?' is-seen':'')+'" data-c="'+esc(c.id)+'" aria-pressed="'+(fl?'true':'false')+'"><span class="flip-card-inner"><span class="flip-label"><span>'+(fl?'Giải thích':'Khái niệm')+'</span><span>'+(fl?'Chạm úp':(s?'✓ Đã xem':'Chạm lật'))+'</span></span><span class="flip-content">'+esc(fl?c.back:c.front)+'</span></span></button>';
    }).join('')+'</div></article>';
  el.querySelectorAll('[data-c]').forEach(function(b){b.addEventListener('click',function(){var id=b.getAttribute('data-c');d.fl[id]=!d.fl[id];d.sn[id]=true;render();});});
}

function renderTakeaway(el,scr){
  var stts=(st.lesson&&st.lesson.coveredStts)||[];
  el.innerHTML='<article class="screen-card">'+(scr.badge?'<span class="screen-badge">'+esc(scr.badge)+'</span>':'')+
    '<h1 class="screen-title">'+esc(scr.title)+'</h1>'+
    (scr.keyIdea?'<div class="key-idea-box"><span class="key-idea-tag">Ý cốt lõi</span><p class="key-idea-text">'+esc(scr.keyIdea)+'</p></div>':'')+
    (scr.mantra?'<div class="mantra-pill">'+esc(scr.mantra)+'</div>':'')+
    '<ul class="takeaway-list">'+(scr.points||[]).map(function(p){return '<li><span class="takeaway-bullet" aria-hidden="true">✓</span><span>'+esc(p)+'</span></li>';}).join('')+'</ul>'+
    (stts.length?'<div class="stt-box"><strong>Ngân hàng 416 câu:</strong> Bài này phủ <strong>'+stts.length+' câu</strong> (STT: '+esc(stts.join(', '))+').</div>':'')+'</article>';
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
    (it.chk?'<div class="feedback-box '+(ok?'is-correct':'is-wrong')+'" role="status"><span class="feedback-heading">'+(ok?'✓ Chính xác.':'✕ Chưa đúng — Đáp án: '+esc(ro?ro.text:''))+'</span>'+(why?'<span>'+esc(why)+'</span>':'')+(dis?'<span class="feedback-distractors"><strong>Phương án khác:</strong> '+esc(dis)+'</span>':'')+(!ok?'<span style="font-size:.79rem;color:var(--text-muted)">Đã thêm STT '+it.stt+' vào lịch ôn 1–3–7 ngày.</span>':'')+'</div>':'')+'</article>';
  if(!it.chk)el.querySelectorAll('[data-q]').forEach(function(b){b.addEventListener('click',function(){it.pick=Number(b.getAttribute('data-q'));render();});});
}

function renderMatch(el,scr){
  var d=getD(scr),ps=scr.pairs||[],by={};ps.forEach(function(p){by[p.id]=p;});var mc=Object.keys(d.mat).length;
  el.innerHTML='<article class="screen-card">'+(scr.badge?'<span class="screen-badge">'+esc(scr.badge)+'</span>':'')+
    '<h1 class="screen-title">'+esc(scr.title)+'</h1><div class="hotspot-status"><span>'+esc(scr.instruction||'Chạm thuật ngữ rồi chạm nghĩa khớp.')+'</span><strong>'+mc+'/'+ps.length+' cặp</strong></div>'+
    '<div><p class="match-group-label" style="margin-bottom:6px">1. Thuật ngữ</p><div class="match-list">'+d.tOrd.map(function(id){var p=by[id],m=Boolean(d.mat[id]),s=d.sT===id,w=d.wr&&d.wr.t===id;return '<button type="button" class="match-btn'+(m?' is-matched':'')+(s?' is-selected':'')+(w?' is-shake':'')+'" data-t="'+esc(id)+'"'+(m?' disabled':'')+'><span>'+esc(p.term)+'</span><span aria-hidden="true">'+(m?'✓':(s?'●':''))+'</span></button>';}).join('')+'</div></div>'+
    '<div><p class="match-group-label" style="margin-bottom:6px">2. Nghĩa tương ứng</p><div class="match-list">'+d.mOrd.map(function(id){var p=by[id],m=Boolean(d.mat[id]),s=d.sM===id,w=d.wr&&d.wr.m===id;return '<button type="button" class="match-btn'+(m?' is-matched':'')+(s?' is-selected':'')+(w?' is-shake':'')+'" data-m="'+esc(id)+'"'+(m?' disabled':'')+'><span>'+esc(p.meaning)+'</span><span aria-hidden="true">'+(m?'✓':(s?'●':''))+'</span></button>';}).join('')+'</div></div>'+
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

function renderFallback(el,scr){el.innerHTML='<article class="screen-card"><h1 class="screen-title">'+esc(scr.title||'Hoạt động')+'</h1><p class="muted-text">Loại màn "'+esc(scr.type)+'" đang sẵn sàng.</p></article>';}
var REND={intro:renderIntro,story:renderIntro,concept:renderConcept,'naive-fail':renderNaiveFail,predict:renderPredict,'sort-columns':renderSortColumns,stepper:renderStepper,'bit-toggle':renderBitToggle,'base-converter':renderBaseConverter,'flip-cards':renderFlips,takeaway:renderTakeaway,quiz:renderQuiz,'match-pairs':renderMatch};

function calcStats(){
  var ok=0,tot=0,miss=[];
  (st.lesson.screens||[]).forEach(function(s){if(s.type!=='quiz')return;var d=st.data[s.id];if(!d||!d.items)return;d.items.forEach(function(it){tot++;if(it.chk&&it.pick!==null&&it.opts[it.pick].ok)ok++;else miss.push(it.stt);});});
  return{ok:ok,tot:tot,pct:tot?Math.round((ok/tot)*100):100,miss:miss};
}

function renderDone(el){
  var s=calcStats();if(!st.saved)saveDone(s);
  var stts=st.lesson.coveredStts||[],nid=st.lesson.nextLessonId||st.nextId;
  el.innerHTML='<article class="screen-card"><span class="screen-badge">Hoàn thành bài học</span><h1 class="screen-title">'+esc(st.lesson.title)+'</h1>'+
    '<div class="complete-stat"><div class="stat-tile"><span class="stat-value">'+s.pct+'%</span><span class="stat-label">Trắc nghiệm ('+s.ok+'/'+s.tot+')</span></div><div class="stat-tile"><span class="stat-value">'+stts.length+'</span><span class="stat-label">Câu đã phủ</span></div></div>'+
    (s.miss.length?'<div class="feedback-box is-neutral"><span>Đã lên lịch ôn <strong>1–3–7 ngày</strong> cho '+s.miss.length+' câu nhầm (STT: '+esc(s.miss.join(', '))+').</span></div>':'<div class="feedback-box is-correct"><span>✓ Không có câu nhầm cần hẹn ôn.</span></div>')+
    (stts.length?'<div class="stt-box"><strong>STT đã phủ:</strong> '+esc(stts.join(', '))+'</div>':'')+
    '<div class="complete-actions">'+(nid?'<a href="lesson.html?id='+encodeURIComponent(nid)+'" class="btn btn-primary">Học bài tiếp theo →</a>':'')+
    '<a href="index.html" class="btn '+(nid?'btn-secondary':'btn-primary')+'">Về danh sách 12 chương</a>'+
    '<a href="practice.html" class="btn btn-secondary">Luyện thi 416 câu</a>'+
    '<button type="button" class="btn btn-secondary" id="btn-restart">Học lại bài này</button></div></article>';
  document.getElementById('btn-restart').addEventListener('click',function(){st.idx=0;st.data={};st.saved=false;render();scrollTo(0,0);});
}

function nextMeta(scr){
  var last=st.idx===st.lesson.screens.length-1,d=getD(scr);
  if(scr.type==='naive-fail')return d.fixed?{on:true,lb:'Tiếp tục'}:{on:false,lb:getRig(scr.rigId||scr.interactiveModel)?'Thử sửa mô hình trên':'Xem cách sửa'};
  if(scr.type==='predict'){if(!d.sel)return{on:false,lb:'Chọn 1 phương án'};if(!d.chk)return{on:true,lb:'Kiểm tra',act:'chk-p'};return{on:true,lb:'Tiếp tục'};}
  if(scr.type==='sort-columns'){var sn=(scr.items||[]).length,sc=Object.keys(d.placed).length;return sc<sn?{on:false,lb:'Phân loại đủ '+sn+' thẻ ('+sc+'/'+sn+')'}:{on:true,lb:'Tiếp tục'};}
  if(scr.type==='flip-cards'){var fn=(scr.cards||[]).length,fc=(scr.cards||[]).filter(function(x){return Boolean(d.sn[x.id]);}).length;return fc<fn?{on:false,lb:'Lật đủ '+fn+' thẻ ('+fc+'/'+fn+')'}:{on:true,lb:'Tiếp tục'};}
  if(scr.type==='stepper'){var stn=(scr.steps||[]).length,stc=Object.keys(d.vis).length;if(d.si<stn-1)return{on:true,lb:'Bước tiếp ('+(d.si+2)+'/'+stn+')',act:'st-n'};if(stc<stn)return{on:false,lb:'Xem đủ '+stn+' bước ('+stc+'/'+stn+')'};return{on:true,lb:'Tiếp tục'};}
  if(scr.type==='bit-toggle'){var bn=(scr.challenges||[]).length,bc=(scr.challenges||[]).filter(function(x,i){return Boolean(d.done[x.id||('c'+i)]);}).length;return bc<bn?{on:false,lb:'Đạt thử thách ('+bc+'/'+bn+')'}:{on:true,lb:'Tiếp tục'};}
  if(scr.type==='base-converter'){var bcn=(scr.challenges||[]).length,bcc=(scr.challenges||[]).filter(function(x,i){return Boolean(d.done[x.id||('bc'+i)]);}).length;return bcc<bcn?{on:false,lb:'Đạt thử thách ('+bcc+'/'+bcn+')'}:{on:true,lb:'Tiếp tục'};}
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
  var id=getId(),ch=chFromId(id);
  Promise.all([
    fetch(withV('content/catalog.json'),{cache:'no-cache'}).then(function(r){return r.ok?r.json():null;}).catch(function(){return null;}),
    fetch(withV('content/'+id+'.json'),{cache:'no-cache'}).then(function(r){if(!r.ok)throw new Error('Không tìm thấy tệp bài học ('+id+').');return r.json();}),
    loadRigPack(ch)
  ]).then(function(res){
    st.cat=res[0];st.lesson=res[1];st.nextId=findNextLesson(st.cat,id);
    document.title=st.lesson.title+' — Tổng quan CNTT (HSB2005)';
    var qSrc=st.lesson.questionsSource||('content/questions-'+ch+'.json');
    return fetch(withV(qSrc),{cache:'no-cache'}).then(function(r){return r.ok?r.json():fetch(withV('content/questions.json'),{cache:'no-cache'}).then(function(r2){return r2.json();});});
  }).then(function(bank){
    ((bank&&bank.questions)||[]).forEach(function(q){st.qByStt[String(q.stt)]=q;});
    render();
  }).catch(function(e){
    var n=document.getElementById('bottom-nav'),s=document.getElementById('lesson-stage');if(n)n.hidden=true;
    if(s)s.innerHTML='<article class="screen-card"><h1 class="screen-title">Chưa tải được bài học</h1><p class="muted-text">'+esc(e&&e.message?e.message:'Vui lòng mở lại từ trang chủ.')+'</p><a href="index.html" class="btn btn-primary">Về trang chủ</a></article>';
  });
});
})();
