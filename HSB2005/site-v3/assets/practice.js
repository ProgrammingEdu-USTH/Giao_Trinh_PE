/* Tổng quan CNTT (HSB2005) v3 — Trang Luyện thi & Thi thử 416 câu */
(function(){
'use strict';
var STORAGE_KEY='hsb2005.v3.progress',THEME_KEY='hsb2005.v3.theme',ASSET_V='3',DAY_MS=86400000,INTERVALS=[1,3,7];
var st={all:[],cat:null,fCh:'all',fDiff:'all',fStat:'all',mode:null,pool:[],idx:0,answers:[]};

function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function shuffle(a){var r=a.slice();for(var i=r.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=r[i];r[i]=r[j];r[j]=t;}return r;}
function loadP(){try{var p=JSON.parse(localStorage.getItem(STORAGE_KEY)||'{}');return{v:3,lessons:p&&p.lessons&&typeof p.lessons==='object'?p.lessons:{},answered:p&&p.answered&&typeof p.answered==='object'?p.answered:{},reviewQueue:p&&p.reviewQueue&&typeof p.reviewQueue==='object'?p.reviewQueue:{}};}catch(e){return{v:3,lessons:{},answered:{},reviewQueue:{}};}}
function saveP(d){try{localStorage.setItem(STORAGE_KEY,JSON.stringify(d));}catch(e){}}
function recordAns(q,ok){
  var pr=loadP(),k=String(q.stt),prev=pr.reviewQueue[k];
  pr.answered[k]={ok:ok,at:new Date().toISOString()};
  if(!ok){pr.reviewQueue[k]={stt:Number(q.stt),lessonId:'practice',chapter:q.chapterKey||'ch1',stage:0,intervalDays:1,dueAt:new Date(Date.now()+DAY_MS).toISOString(),lastWrongAt:new Date().toISOString(),wrongCount:prev?(Number(prev.wrongCount)||0)+1:1};}
  else if(prev){var ns=(Number(prev.stage)||0)+1;if(ns>=INTERVALS.length)delete pr.reviewQueue[k];else pr.reviewQueue[k]=Object.assign({},prev,{stage:ns,intervalDays:INTERVALS[ns],dueAt:new Date(Date.now()+INTERVALS[ns]*DAY_MS).toISOString()});}
  saveP(pr);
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

function filteredPool(){
  var pr=loadP();
  return st.all.filter(function(q){
    if(st.fCh!=='all'&&q.chapterKey!==st.fCh)return false;
    if(st.fDiff!=='all'&&q.difficulty!==st.fDiff)return false;
    var k=String(q.stt),rec=pr.answered[k],inQ=Boolean(pr.reviewQueue[k]);
    if(st.fStat==='unseen'&&rec)return false;
    if(st.fStat==='wrong'&&!(inQ||(rec&&!rec.ok)))return false;
    return true;
  });
}

function syncBar(title,step,pct,showNav,nextLbl,nextOn){
  var t=document.getElementById('prac-title'),s=document.getElementById('prac-step'),b=document.getElementById('prac-bar'),f=document.getElementById('prac-fill'),n=document.getElementById('prac-nav'),nb=document.getElementById('prac-next');
  if(t)t.textContent=title;if(s)s.textContent=step;
  if(b)b.setAttribute('aria-valuenow',String(pct));if(f)f.style.width=pct+'%';
  if(n)n.hidden=!showNav;
  if(nb&&showNav){nb.textContent=nextLbl;nb.disabled=!nextOn;}
}

function renderSetup(){
  var stage=document.getElementById('prac-stage'),pool=filteredPool(),pr=loadP();
  var ansN=Object.keys(pr.answered||{}).length,okN=Object.keys(pr.answered||{}).filter(function(k){return pr.answered[k].ok;}).length;
  var chOpts='<option value="all">Tất cả 12 nhóm ('+st.all.length+' câu)</option>'+
    ((st.cat&&st.cat.chapters)||[]).map(function(c){
      return '<option value="'+esc(c.key)+'"'+(st.fCh===c.key?' selected':'')+'>'+esc(c.title)+' ('+c.questionCount+' câu)</option>';
    }).join('');
  var diffs=['all','Dễ','Trung bình','Khó'],diffLb={all:'Tất cả','Dễ':'Dễ','Trung bình':'Trung bình','Khó':'Khó'};
  var stats=[{k:'all',l:'Tất cả'},{k:'unseen',l:'Chưa làm'},{k:'wrong',l:'Hay sai / Cần ôn'}];

  syncBar('Luyện thi 416 câu',ansN+'/'+st.all.length,Math.round((ansN/Math.max(1,st.all.length))*100),false,'',false);
  stage.innerHTML='<article class="screen-card">'+
    '<span class="screen-badge">Ngân hàng 416 câu HSB2005</span>'+
    '<h1 class="screen-title">Chọn bộ lọc luyện tập</h1>'+
    '<div class="complete-stat">'+
      '<div class="stat-tile"><span class="stat-value">'+ansN+'/'+st.all.length+'</span><span class="stat-label">Đã luyện</span></div>'+
      '<div class="stat-tile"><span class="stat-value">'+(ansN?Math.round((okN/ansN)*100)+'%':'—')+'</span><span class="stat-label">Tỉ lệ đúng</span></div>'+
    '</div>'+
    '<div class="filter-box">'+
      '<div><label class="im-ctrl-label" for="sel-ch" style="display:block;margin-bottom:6px">1. Nhóm chương</label><select id="sel-ch" class="filter-select">'+chOpts+'</select></div>'+
      '<div><p class="im-ctrl-label" style="margin-bottom:6px">2. Độ khó</p><div class="im-pills">'+diffs.map(function(df){
        return '<button type="button" class="im-pill'+(st.fDiff===df?' is-active':'')+'" data-df="'+esc(df)+'">'+esc(diffLb[df])+'</button>';
      }).join('')+'</div></div>'+
      '<div><p class="im-ctrl-label" style="margin-bottom:6px">3. Trạng thái</p><div class="im-pills">'+stats.map(function(sf){
        return '<button type="button" class="im-pill'+(st.fStat===sf.k?' is-active':'')+'" data-sf="'+esc(sf.k)+'">'+esc(sf.l)+'</button>';
      }).join('')+'</div></div>'+
    '</div>'+
    '<p class="muted-text" style="text-align:center">Phù hợp bộ lọc: <strong style="color:var(--text)">'+pool.length+' câu hỏi</strong></p>'+
    '<div class="complete-actions">'+
      '<button type="button" class="btn btn-primary" id="btn-free"'+(pool.length?'':' disabled')+'>Luyện tự do ('+pool.length+' câu)</button>'+
      '<button type="button" class="btn btn-secondary" id="btn-exam"'+(pool.length?'':' disabled')+'>Thi thử '+Math.min(20,pool.length)+' câu (chấm cuối lượt)</button>'+
    '</div></article>';

  document.getElementById('sel-ch').addEventListener('change',function(e){st.fCh=e.target.value;renderSetup();});
  stage.querySelectorAll('[data-df]').forEach(function(b){b.addEventListener('click',function(){st.fDiff=b.getAttribute('data-df');renderSetup();});});
  stage.querySelectorAll('[data-sf]').forEach(function(b){b.addEventListener('click',function(){st.fStat=b.getAttribute('data-sf');renderSetup();});});
  document.getElementById('btn-free').addEventListener('click',function(){startSession('free',pool);});
  document.getElementById('btn-exam').addEventListener('click',function(){startSession('exam',pool);});
}

function startSession(mode,list){
  st.mode=mode;
  st.pool=shuffle(list).slice(0,mode==='exam'?20:list.length).map(function(q){
    return{q:q,opts:shuffle([{text:q.correctAnswer,ok:true}].concat((q.wrongAnswers||[]).map(function(w){return{text:w,ok:false};}))),pick:null,chk:false};
  });
  st.idx=0;
  renderQuestion();
  scrollTo(0,0);
}

function renderQuestion(){
  var stage=document.getElementById('prac-stage'),tot=st.pool.length;
  if(st.idx>=tot){renderSummary();return;}
  var it=st.pool[st.idx],q=it.q,ls=['A','B','C','D'],isFree=st.mode==='free';
  var ok=it.chk&&it.pick!==null&&it.opts[it.pick].ok,ro=it.opts.find(function(o){return o.ok;});
  var pct=Math.round(((st.idx+1)/tot)*100);
  var nextLbl=isFree?(it.chk?(st.idx===tot-1?'Xem kết quả':'Câu tiếp theo'):'Kiểm tra'):(st.idx===tot-1?'Nộp bài thi':'Câu tiếp theo');
  var nextOn=it.pick!==null;
  syncBar(isFree?'Luyện tự do':'Thi thử '+tot+' câu',(st.idx+1)+'/'+tot,pct,true,nextLbl,nextOn);

  stage.innerHTML='<article class="screen-card"><div class="quiz-meta"><span class="screen-badge">STT '+q.stt+' · '+esc(q.chapter||'')+'</span><span>'+esc(q.difficulty||'')+'</span></div>'+
    '<h1 class="quiz-question">'+esc(q.question)+'</h1><div class="option-list">'+it.opts.map(function(o,i){
      var cls='option-btn',k=ls[i]||String(i+1);
      if(isFree&&it.chk){if(o.ok){cls+=' is-correct';k='✓';}else if(i===it.pick){cls+=' is-wrong';k='✕';}}
      else if(i===it.pick)cls+=' is-selected';
      return '<button type="button" class="'+cls+'" data-po="'+i+'"'+(isFree&&it.chk?' disabled':'')+'><span class="option-key" aria-hidden="true">'+k+'</span><span class="option-text">'+esc(o.text)+'</span></button>';
    }).join('')+'</div>'+
    (isFree&&it.chk?'<div class="feedback-box '+(ok?'is-correct':'is-wrong')+'" role="status"><span class="feedback-heading">'+(ok?'✓ Chính xác.':'✕ Chưa đúng — Đáp án: '+esc(ro?ro.text:''))+'</span>'+(q.pinpoint?'<span>'+esc(q.pinpoint)+'</span>':'')+'</div>':'')+'</article>';

  if(!(isFree&&it.chk)){
    stage.querySelectorAll('[data-po]').forEach(function(b){b.addEventListener('click',function(){it.pick=Number(b.getAttribute('data-po'));renderQuestion();});});
  }
}

function renderSummary(){
  var stage=document.getElementById('prac-stage'),tot=st.pool.length,ok=0,wrongs=[];
  st.pool.forEach(function(it){
    var isOk=it.pick!==null&&it.opts[it.pick]&&it.opts[it.pick].ok;
    if(st.mode==='exam'&&!it.chk){it.chk=true;recordAns(it.q,isOk);}
    if(isOk)ok++;else wrongs.push(it);
  });
  var pct=tot?Math.round((ok/tot)*100):0;
  syncBar('Kết quả',ok+'/'+tot,100,false,'',false);
  stage.innerHTML='<article class="screen-card"><span class="screen-badge">Hoàn tất lượt luyện</span>'+
    '<h1 class="screen-title">Đúng '+ok+'/'+tot+' câu ('+pct+'%)</h1>'+
    '<div class="complete-stat"><div class="stat-tile"><span class="stat-value">'+pct+'%</span><span class="stat-label">Tỉ lệ đúng</span></div><div class="stat-tile"><span class="stat-value">'+wrongs.length+'</span><span class="stat-label">Câu cần xem lại</span></div></div>'+
    (wrongs.length?'<p class="im-ctrl-label">Danh sách câu sai (đã tự thêm vào lịch ôn 1–3–7 ngày)</p>'+wrongs.map(function(w){
      var picked=(w.pick!==null&&w.opts[w.pick])?w.opts[w.pick].text:'Chưa chọn';
      return '<div class="exam-review-item is-wrong"><strong>STT '+w.q.stt+': '+esc(w.q.question)+'</strong><span>Bạn chọn: '+esc(picked)+'</span><span style="color:var(--accent)">Đáp án đúng: '+esc(w.q.correctAnswer)+'</span>'+(w.q.pinpoint?'<span class="muted-text">'+esc(w.q.pinpoint)+'</span>':'')+'</div>';
    }).join(''):'<div class="feedback-box is-correct"><span>✓ Tuyệt đối — không có câu sai trong lượt này.</span></div>')+
    '<div class="complete-actions"><button type="button" class="btn btn-primary" id="btn-again">Luyện lượt mới</button><a href="index.html" class="btn btn-secondary">Về trang chủ</a></div></article>';
  document.getElementById('btn-again').addEventListener('click',function(){st.mode=null;renderSetup();scrollTo(0,0);});
}

function onNext(){
  var it=st.pool[st.idx];if(!it||it.pick===null)return;
  if(st.mode==='free'&&!it.chk){it.chk=true;recordAns(it.q,Boolean(it.opts[it.pick]&&it.opts[it.pick].ok));renderQuestion();return;}
  st.idx++;renderQuestion();scrollTo(0,0);
}

document.addEventListener('DOMContentLoaded',function(){
  initTheme();
  document.getElementById('prac-next').addEventListener('click',onNext);
  document.getElementById('prac-exit').addEventListener('click',function(){st.mode=null;renderSetup();scrollTo(0,0);});
  Promise.all([
    fetch('content/questions.json?v='+ASSET_V,{cache:'no-cache'}).then(function(r){if(!r.ok)throw 0;return r.json();}),
    fetch('content/catalog.json?v='+ASSET_V,{cache:'no-cache'}).then(function(r){return r.ok?r.json():null;}).catch(function(){return null;})
  ]).then(function(res){
    st.all=(res[0]&&res[0].questions)||[];st.cat=res[1];renderSetup();
  }).catch(function(){
    var s=document.getElementById('prac-stage');
    if(s)s.innerHTML='<article class="screen-card"><h1 class="screen-title">Chưa tải được ngân hàng 416 câu</h1><a href="index.html" class="btn btn-primary">Về trang chủ</a></article>';
  });
});
})();
