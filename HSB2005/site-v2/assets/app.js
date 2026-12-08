/* Tổng quan CNTT (HSB2005) v2 — Trang chủ, tiến độ & ôn tập 1-3-7 ngày */
(function(){
'use strict';
var STORAGE_KEY='hsb2005.v2.progress',THEME_KEY='hsb2005.v2.theme',DAY_MS=86400000,INTERVALS=[1,3,7];
var CH2_LESSONS=[
  {id:'ch2/01-ben-trong-thung-may',num:1,title:'Bên trong thùng máy',sub:'System unit, motherboard, chip, bus, port · 5–7 phút',ready:true},
  {id:'ch2/02-cpu-lam-viec',num:2,title:'CPU làm việc',sub:'Control unit, ALU, chu kỳ máy, xung nhịp · 5–7 phút',ready:true},
  {id:'ch2/03-bit-byte-ascii',num:3,title:'Máy tính đếm bằng 0 và 1',sub:'Bit, byte, hệ nhị phân, ASCII & Unicode · 5–7 phút',ready:true},
  {id:'ch2/04-bo-nho',num:4,title:'Bộ nhớ máy tính',sub:'RAM, ROM, cache, flash, dung lượng & tốc độ',ready:false}
];
var CHAPTERS=[
  {k:'ch1',n:'Chương 1',t:'Giới thiệu máy tính, data và information',q:31,open:false},
  {k:'ch2',n:'Chương 2 — System Unit',t:'Thùng máy, CPU, biểu diễn 0–1 và bộ nhớ',q:36,open:true},
  {k:'ch3',n:'Chương 3',t:'Input và Output',q:31,open:false},
  {k:'ch4',n:'Chương 4',t:'Phần mềm ứng dụng',q:27,open:false},
  {k:'ch5',n:'Chương 5',t:'Truyền thông và Mạng (LAN, TCP/IP)',q:39,open:false},
  {k:'ch6',n:'Chương 6',t:'Hệ điều hành',q:37,open:false},
  {k:'ch7',n:'Chương 7',t:'Lưu trữ (HDD, SSD, cloud)',q:27,open:false},
  {k:'ch8',n:'Chương 8',t:'Bảo mật (virus, antivirus, truy cập trái phép)',q:49,open:false},
  {k:'ch9',n:'Chương 9',t:'Cơ sở dữ liệu',q:31,open:false},
  {k:'ch10',n:'Chương 10',t:'Enterprise computing, ảo hóa, cloud',q:38,open:false},
  {k:'ch11',n:'Chương 11',t:'Đổi cơ số (2, 8, 10, 16)',q:31,open:false},
  {k:'hot',n:'Hot Topics',t:'Green IT, Industry 4.0, APT, Zero Trust, AI, IoT',q:39,open:false}
];

function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function shuffle(a){var r=a.slice();for(var i=r.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=r[i];r[i]=r[j];r[j]=t;}return r;}
function loadP(){
  try{var p=JSON.parse(localStorage.getItem(STORAGE_KEY)||'{}');return{v:2,lessons:p&&p.lessons&&typeof p.lessons==='object'?p.lessons:{},reviewQueue:p&&p.reviewQueue&&typeof p.reviewQueue==='object'?p.reviewQueue:{}};}
  catch(e){return{v:2,lessons:{},reviewQueue:{}};}
}
function saveP(d){try{localStorage.setItem(STORAGE_KEY,JSON.stringify(d));}catch(e){}}
function getTheme(){var t=document.documentElement.getAttribute('data-theme');if(t==='dark'||t==='light')return t;return window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}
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

function renderSummary(pr){
  var tot=CH2_LESSONS.length,dn=0,ok=0,qt=0;
  CH2_LESSONS.forEach(function(l){
    var r=pr.lessons[l.id];
    if(r&&r.completed)dn++;
    if(r&&r.quizTotal>0){ok+=Number(r.quizCorrect)||0;qt+=Number(r.quizTotal)||0;}
  });
  var pct=Math.round((dn/tot)*100);
  var le=document.getElementById('progress-lessons-text'),ae=document.getElementById('progress-accuracy-text'),bar=document.getElementById('progress-bar'),fl=document.getElementById('progress-fill');
  if(le)le.innerHTML='Chương 2: <strong>'+dn+'/'+tot+' bài</strong>';
  if(ae)ae.innerHTML=qt>0?'Trắc nghiệm: <strong>'+Math.round((ok/qt)*100)+'% đúng</strong>':'Trắc nghiệm: <strong>Chưa làm</strong>';
  if(bar)bar.setAttribute('aria-valuenow',String(pct));
  if(fl)fl.style.width=pct+'%';
}

function renderActiveCh2(pr){
  var el=document.getElementById('ch2-active');
  if(!el)return;
  var items=CH2_LESSONS.map(function(l){
    var rec=pr.lessons[l.id];
    if(!l.ready){
      return '<div class="lesson-item is-disabled" aria-disabled="true"><div class="lesson-item-info"><span class="lesson-num" aria-hidden="true">'+l.num+'</span><div><p class="lesson-item-title">'+esc(l.title)+'</p><p class="lesson-item-meta">'+esc(l.sub)+'</p></div></div><span class="lesson-cta">Sắp ra mắt</span></div>';
    }
    var dn=Boolean(rec&&rec.completed);
    var meta=dn?(rec.quizTotal>0?'Đã xong · Đúng '+Math.round((rec.quizCorrect/rec.quizTotal)*100)+'% ('+rec.quizCorrect+'/'+rec.quizTotal+')':'Đã hoàn thành'):l.sub;
    return '<a class="lesson-item is-ready'+(dn?' is-completed':'')+'" href="lesson.html?id='+encodeURIComponent(l.id)+'"><div class="lesson-item-info"><span class="lesson-num" aria-hidden="true">'+(dn?'✓':l.num)+'</span><div><p class="lesson-item-title">'+esc(l.title)+'</p><p class="lesson-item-meta">'+esc(meta)+'</p></div></div><span class="lesson-cta">'+(dn?'Ôn lại →':'Vào học →')+'</span></a>';
  }).join('');
  el.innerHTML='<div class="ch-open-block"><div class="ch-row"><div><h2 class="ch-name" id="ch2-heading">Chương 2 · System Unit</h2><p class="ch-topic">36 câu ngân hàng · Đang mở Bài 1–3</p></div><span class="tag tag-open">Đang mở</span></div><div class="lesson-list">'+items+'</div></div>';
}

function renderRoadmap(){
  var el=document.getElementById('chapter-list');
  if(!el)return;
  el.innerHTML=CHAPTERS.map(function(ch){
    return '<div class="roadmap-row'+(ch.open?' is-current':'')+'"><div><p class="roadmap-name">'+esc(ch.n)+'</p><p class="roadmap-sub">'+esc(ch.t)+' · '+ch.q+' câu</p></div><span class="tag '+(ch.open?'tag-open':'tag-locked')+'">'+(ch.open?'Đang mở':'Chưa mở')+'</span></div>';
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
  fetch('content/questions-ch2.json?v=2',{cache:'no-cache'})
    .then(function(r){return r.ok?r.json():fetch('content/questions.json?v=2',{cache:'no-cache'}).then(function(r2){return r2.json();});})
    .then(function(bank){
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
  renderSummary(pr);
  renderActiveCh2(pr);
  renderReview(pr);
  renderRoadmap();
});
})();
