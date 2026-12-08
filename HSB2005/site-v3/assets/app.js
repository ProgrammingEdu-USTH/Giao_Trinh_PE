/* Tổng quan CNTT (HSB2005) v3 — Trang chủ 12 nhóm chương, tiến độ & ôn câu sai 1-3-7 ngày */
(function(){
'use strict';
var STORAGE_KEY='hsb2005.v3.progress',THEME_KEY='hsb2005.v3.theme',ASSET_V='3',DAY_MS=86400000,INTERVALS=[1,3,7];

function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function shuffle(a){var r=a.slice();for(var i=r.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=r[i];r[i]=r[j];r[j]=t;}return r;}
function loadP(){
  try{
    var p=JSON.parse(localStorage.getItem(STORAGE_KEY)||'{}');
    return{v:3,lessons:p&&p.lessons&&typeof p.lessons==='object'?p.lessons:{},answered:p&&p.answered&&typeof p.answered==='object'?p.answered:{},reviewQueue:p&&p.reviewQueue&&typeof p.reviewQueue==='object'?p.reviewQueue:{}};
  }catch(e){return{v:3,lessons:{},answered:{},reviewQueue:{}};}
}
function saveP(d){try{localStorage.setItem(STORAGE_KEY,JSON.stringify(d));}catch(e){}}
function getTheme(){return document.documentElement.getAttribute('data-theme')==='light'?'light':'dark';}
function syncTheme(){
  var btn=document.getElementById('theme-toggle'),ic=document.getElementById('theme-icon'),lb=document.getElementById('theme-label');
  if(!btn||!ic)return;
  var dark=getTheme()==='dark';
  ic.innerHTML=dark
    ?'<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>'
    :'<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  if(lb)lb.textContent=dark?'Sáng':'Tối';
  btn.setAttribute('aria-label',dark?'Chuyển sang giao diện sáng':'Chuyển sang giao diện tối');
}
function initTheme(){
  syncTheme();
  var b=document.getElementById('theme-toggle');
  if(b)b.addEventListener('click',function(){var n=getTheme()==='dark'?'light':'dark';document.documentElement.setAttribute('data-theme',n);try{localStorage.setItem(THEME_KEY,n);}catch(e){}syncTheme();});
}

function renderSummary(cat,pr){
  var chs=(cat&&cat.chapters)||[],totL=0,doneL=0;
  chs.forEach(function(ch){
    (ch.lessons||[]).forEach(function(l){
      totL++;
      if(pr.lessons[l.id]&&pr.lessons[l.id].completed)doneL++;
    });
  });
  var ansKeys=Object.keys(pr.answered||{}),ansOk=0;
  ansKeys.forEach(function(k){if(pr.answered[k]&&pr.answered[k].ok)ansOk++;});
  var pct=totL?Math.round((doneL/totL)*100):0;
  var le=document.getElementById('progress-lessons-text'),ae=document.getElementById('progress-accuracy-text'),bar=document.getElementById('progress-bar'),fl=document.getElementById('progress-fill'),cs=document.getElementById('catalog-summary');
  if(le)le.innerHTML='Tiến độ: <strong>'+doneL+'/'+totL+' bài</strong>';
  if(ae)ae.innerHTML=ansKeys.length?'Ngân hàng 416 câu: <strong>'+Math.round((ansOk/ansKeys.length)*100)+'% đúng ('+ansOk+'/'+ansKeys.length+')</strong>':'Ngân hàng 416 câu: <strong>Chưa làm</strong>';
  if(bar)bar.setAttribute('aria-valuenow',String(pct));
  if(fl)fl.style.width=pct+'%';
  if(cs)cs.textContent=totL+' bài · '+((cat.meta&&cat.meta.totalQuestions)||416)+' câu';
}

function renderChapters(cat,pr){
  var el=document.getElementById('chapter-list');if(!el)return;
  var chs=(cat&&cat.chapters)||[];
  el.innerHTML=chs.map(function(ch,idx){
    var ls=ch.lessons||[],dn=ls.filter(function(l){return pr.lessons[l.id]&&pr.lessons[l.id].completed;}).length;
    var badge=ch.key==='hot'?'HOT':('C'+ch.num);
    var items=ls.map(function(l){
      var rec=pr.lessons[l.id],isD=Boolean(rec&&rec.completed);
      var meta=isD?(rec.quizTotal>0?'Đã xong · Đúng '+Math.round((rec.quizCorrect/rec.quizTotal)*100)+'% ('+rec.quizCorrect+'/'+rec.quizTotal+')':'Đã hoàn thành'):(l.subtitle+' · ~'+(l.minutes||5)+' phút');
      return '<a class="lesson-item'+(isD?' is-completed':'')+'" href="lesson.html?id='+encodeURIComponent(l.id)+'">'+
        '<div class="lesson-item-info"><span class="lesson-num" aria-hidden="true">'+(isD?'✓':l.num)+'</span>'+
        '<div><p class="lesson-item-title">'+esc(l.title)+'</p><p class="lesson-item-meta">'+esc(meta)+'</p></div></div>'+
        '<span class="lesson-cta">'+(isD?'Ôn lại →':'Học →')+'</span></a>';
    }).join('');
    return '<details class="ch-acc"'+(idx===0||idx===1?' open':'')+'>'+
      '<summary><div class="ch-acc-left"><span class="ch-badge">'+esc(badge)+'</span><div><p class="ch-title">'+esc(ch.title)+'</p><p class="ch-sub">'+esc(ch.subtitle)+'</p></div></div>'+
      '<div class="ch-meta-r"><span class="tag '+(dn===ls.length&&ls.length?'tag-done':'tag-locked')+'">'+dn+'/'+ls.length+'</span><span class="ch-chev" aria-hidden="true">▾</span></div></summary>'+
      '<div class="ch-body">'+items+'</div></details>';
  }).join('');
}

function renderReview(pr){
  var sec=document.getElementById('review-section'),bg=document.getElementById('review-badge'),msg=document.getElementById('review-message'),act=document.getElementById('review-actions'),pan=document.getElementById('review-panel');
  if(!sec||!bg||!msg||!act||!pan)return;
  var now=Date.now(),due=[],sched=[];
  Object.keys(pr.reviewQueue||{}).forEach(function(k){
    var it=pr.reviewQueue[k];if(!it||!it.stt)return;
    var ts=Date.parse(it.dueAt||'');if(isNaN(ts)||ts<=now)due.push(it);else sched.push(it);
  });
  due.sort(function(a,b){return Number(a.stt)-Number(b.stt);});
  if(due.length){
    sec.classList.add('has-due');bg.className='tag tag-error';bg.textContent=due.length+' câu đến hạn';
    msg.textContent='Có '+due.length+' câu làm nhầm đến lịch ôn (1–3–7 ngày). Chạm để ôn ngay.';
    act.innerHTML='<button type="button" class="btn btn-primary btn-sm" id="btn-start-review">Ôn ngay ('+due.length+' câu)</button>';
    document.getElementById('btn-start-review').addEventListener('click',function(){startReview(due);});
  }else if(sched.length){
    sec.classList.remove('has-due');bg.className='tag tag-done';bg.textContent='0 đến hạn';
    msg.textContent='Hôm nay chưa có câu đến hạn. Đang hẹn ôn '+sched.length+' câu theo lịch 1–3–7 ngày.';
    act.innerHTML='';pan.hidden=true;pan.innerHTML='';
  }else{
    sec.classList.remove('has-due');bg.className='tag tag-locked';bg.textContent='0 câu';
    msg.textContent='Chưa có câu sai đến hạn. Các câu làm nhầm sẽ tự lên lịch ôn sau 1, 3 và 7 ngày.';
    act.innerHTML='';pan.hidden=true;pan.innerHTML='';
  }
}

function startReview(dueItems){
  var pan=document.getElementById('review-panel');if(!pan)return;
  pan.hidden=false;pan.innerHTML='<p class="muted-text">Đang tải câu ôn…</p>';
  fetch('content/questions.json?v='+ASSET_V,{cache:'no-cache'}).then(function(r){if(!r.ok)throw 0;return r.json();}).then(function(bank){
    var qs=(bank&&bank.questions)||[],list=dueItems.map(function(d){return qs.find(function(q){return Number(q.stt)===Number(d.stt);});}).filter(Boolean);
    if(!list.length){pan.innerHTML='<p class="muted-text">Không tìm thấy câu ôn.</p>';return;}
    var idx=0;
    function show(){
      var q=list[idx],opts=shuffle([{text:q.correctAnswer,ok:true}].concat((q.wrongAnswers||[]).map(function(w){return{text:w,ok:false};}))),ls=['A','B','C','D'];
      pan.innerHTML='<div class="quiz-meta"><span>Ôn '+(idx+1)+'/'+list.length+' · STT '+q.stt+'</span><span>'+esc(q.difficulty||'')+'</span></div>'+
        '<p class="quiz-question">'+esc(q.question)+'</p>'+
        '<div class="option-list">'+opts.map(function(o,i){return '<button type="button" class="option-btn" data-i="'+i+'"><span class="option-key">'+(ls[i]||i+1)+'</span><span class="option-text">'+esc(o.text)+'</span></button>';}).join('')+'</div><div id="rev-fb"></div>';
      var bs=pan.querySelectorAll('.option-btn');
      bs.forEach(function(b){b.addEventListener('click',function(){
        var ci=Number(b.getAttribute('data-i')),ok=opts[ci].ok;
        bs.forEach(function(x,i){x.disabled=true;if(opts[i].ok)x.classList.add('is-correct');else if(i===ci)x.classList.add('is-wrong');});
        var pr=loadP(),k=String(q.stt),prev=pr.reviewQueue[k]||{stt:q.stt,stage:0,wrongCount:0};
        pr.answered[k]={ok:ok,at:new Date().toISOString()};
        if(ok){var ns=(Number(prev.stage)||0)+1;if(ns>=INTERVALS.length)delete pr.reviewQueue[k];else pr.reviewQueue[k]=Object.assign({},prev,{stage:ns,intervalDays:INTERVALS[ns],dueAt:new Date(Date.now()+INTERVALS[ns]*DAY_MS).toISOString()});}
        else{pr.reviewQueue[k]=Object.assign({},prev,{stage:0,intervalDays:1,dueAt:new Date(Date.now()+DAY_MS).toISOString(),lastWrongAt:new Date().toISOString(),wrongCount:(Number(prev.wrongCount)||0)+1});}
        saveP(pr);
        var last=idx===list.length-1,fb=document.getElementById('rev-fb');
        fb.innerHTML='<div class="feedback-box '+(ok?'is-correct':'is-wrong')+'"><span class="feedback-heading">'+(ok?'✓ Chính xác. Đã cập nhật lịch ôn.':'✕ Chưa đúng. Đã hẹn ôn lại sau 1 ngày.')+'</span>'+(q.pinpoint?'<span>'+esc(q.pinpoint)+'</span>':'')+'</div>'+
          '<button type="button" class="btn btn-secondary btn-sm" id="rev-next" style="margin-top:8px;width:100%">'+(last?'Hoàn tất ôn tập':'Câu tiếp theo →')+'</button>';
        document.getElementById('rev-next').addEventListener('click',function(){if(last)renderReview(loadP());else{idx++;show();}});
      });});
    }
    show();
  }).catch(function(){pan.innerHTML='<p class="muted-text">Không tải được ngân hàng câu hỏi.</p>';});
}

document.addEventListener('DOMContentLoaded',function(){
  initTheme();
  var pr=loadP();
  renderReview(pr);
  fetch('content/catalog.json?v='+ASSET_V,{cache:'no-cache'})
    .then(function(r){if(!r.ok)throw 0;return r.json();})
    .then(function(cat){renderSummary(cat,pr);renderChapters(cat,pr);})
    .catch(function(){var el=document.getElementById('chapter-list');if(el)el.innerHTML='<p class="muted-text">Chưa tải được danh mục 12 chương.</p>';});
});
})();
