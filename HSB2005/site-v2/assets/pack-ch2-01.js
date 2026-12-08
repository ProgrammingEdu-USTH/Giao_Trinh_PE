/* Tổng quan CNTT (HSB2005) v2 — Bài 1 Ch2: minh họa mở đầu + 5 mô hình tương tác */
(function(){
'use strict';
var M=window.HSB_ILLU_ITEMS=window.HSB_ILLU_ITEMS||{},MD=window.HSB_MODELS=window.HSB_MODELS||{};
var K='var(--illu-ink,#F3F5F7)',MU='var(--illu-muted,#939CA6)',G='var(--accent,#38C97E)',GS='var(--accent-soft,#10241A)',GI='var(--accent-ink,#061A0F)',
E='var(--error,#F06A6A)',ES='var(--error-soft,#281315)',B='var(--blue,#58A6FF)',BS='var(--blue-soft,#101E30)',
BG='var(--illu-bg,#131619)',CD='var(--illu-card,#1C2127)',BD='var(--border,rgba(255,255,255,.1))',SH='rgba(0,0,0,.26)';

function R(x,y,w,h,rx,fl,st,sw,ex){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'"'+(rx?' rx="'+rx+'"':'')+' fill="'+(fl||'none')+'"'+(st?' stroke="'+st+'" stroke-width="'+(sw||1.6)+'"':'')+(ex||'')+'/>';}
function RS(x,y,w,h,rx,fl,st,sw){return R(x+2.5,y+2.5,w,h,rx,SH)+R(x,y,w,h,rx,fl,st,sw);}
function L(x1,y1,x2,y2,st,sw,ex){return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+(st||K)+'" stroke-width="'+(sw||1.7)+'" stroke-linecap="round"'+(ex||'')+'/>';}
function P(d,st,sw,fl,ex){return '<path d="'+d+'" fill="'+(fl||'none')+'" stroke="'+(st||K)+'" stroke-width="'+(sw||1.7)+'" stroke-linecap="round" stroke-linejoin="round"'+(ex||'')+'/>';}
function C(x,y,r,fl,st,sw){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+(fl||'none')+'"'+(st?' stroke="'+st+'" stroke-width="'+(sw||1.7)+'"':'')+'/>';}
function T(x,y,t,c,s,a,cl){return '<text class="'+(c||'it')+'" x="'+x+'" y="'+y+'" font-size="'+(s||10.5)+'"'+(a?' text-anchor="'+a+'"':'')+(cl?' fill="'+cl+'"':'')+'>'+t+'</text>';}
function wrap(lbl,body,h,id){
  var hh=h||192,pid=id||'v2p1';
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 '+hh+'" role="img" aria-label="'+lbl+'"><defs><pattern id="'+pid+'" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".85" fill="'+MU+'" opacity=".22"/></pattern></defs><style>.it{font:700 10.5px system-ui,sans-serif;fill:'+K+'}.is{font:600 9.2px system-ui,sans-serif;fill:'+MU+'}.im{font:700 10px ui-monospace,monospace;fill:'+K+'}</style><rect width="360" height="'+hh+'" rx="12" fill="url(#'+pid+')"/>'+body+'</svg>';
}
function icoMonitor(x,y,ac){return '<g transform="translate('+x+','+y+')">'+RS(0,0,60,40,6,CD,K,1.7)+R(5,5,50,28,3,BG,BD,1)+R(9,10,17,4,1.5,ac||B)+R(9,17,28,3,1,MU)+R(9,23,20,3,1,MU)+R(41,11,9,15,2,GS,G,1.1)+R(25,40,10,7,1,CD,K,1.4)+P('M16 47H44',K,2.2)+'</g>';}
function icoKeyboard(x,y){var ks='';for(var r=0;r<2;r++)for(var c=0;c<7;c++)ks+=R(6+c*7.4,6+r*5.8,5.2,3.8,1,MU);return '<g transform="translate('+x+','+y+')">'+RS(0,0,62,26,5,CD,K,1.7)+ks+R(15,18,32,3.8,1.2,G)+'</g>';}
function icoPrinter(x,y){return '<g transform="translate('+x+','+y+')">'+P('M14 19V3l4 3 4-3 4 3 4-3 4 3 4-3 4 3 4-3v16z',K,1.4,BG)+L(19,9,35,9,MU,1.2)+L(19,13,40,13,MU,1.2)+L(19,17,31,17,G,1.4)+RS(2,18,54,27,6,CD,K,1.7)+R(10,22,38,4,2,BG,BD,1)+C(47,33,2.5,G)+R(10,32,22,6,2,BG,BD,1)+'</g>';}
function icoMouse(x,y){return '<g transform="translate('+x+','+y+')">'+R(2.5,2.5,27,38,13.5,SH)+R(0,0,27,38,13.5,CD,K,1.7)+L(0,16,27,16,K,1.3)+L(13.5,0,13.5,16,K,1.3)+R(11.5,5.5,4,6.5,2,G)+'</g>';}
function icoChip(x,y,s){var sz=s||26,pins='';for(var i=0;i<3;i++){var o=5+i*((sz-10)/2);pins+=L(o,-4,o,0,G,1.5)+L(o,sz,o,sz+4,G,1.5)+L(-4,o,0,o,G,1.5)+L(sz,o,sz+4,o,G,1.5);}return '<g transform="translate('+x+','+y+')">'+pins+R(0,0,sz,sz,4,BG,G,1.7)+R(5,5,sz-10,sz-10,2,GS,G,1.1)+'</g>';}
function minh(x,y){return '<g transform="translate('+x+','+y+')">'+L(0,20,0,55,K,2.4)+L(0,55,-12,82,K,2.4)+L(0,55,12,82,K,2.4)+P('M0 30L-15 41l6 12',K,2.2)+P('M0 30l18 10 14-10',K,2.2)+P('M-6 21Q0 26 6 21',G,1.7)+P('M-10 27h20l3 31h-26z',K,1.5,G)+R(-6,42,12,8,2,'none',GI,1.2)+C(0,4,15,BG,K,2.1)+P('M-8-3Q-4-6-2-3M2-4Q5-7 9-3',K,1.3)+C(-4.5,2,1.6,K)+C(5,2,1.6,K)+C(1,9.5,2.2,'none',K,1.5)+P('M-15-2C-15-18 15-18 15-2z',K,1.5,G)+L(-6,-14,-7,-5,GI,1)+L(0,-16,0,-5,GI,1)+L(6,-14,7,-5,GI,1)+R(-16,-5,32,5.5,2.8,G,K,1.4)+C(0,-18,3.4,G,K,1.3)+'</g>';}

/* 0. Minh mở thùng máy (màn Story) */
M['minh-shop-case']=function(){
  return wrap('Minh tại quầy cà phê cầm dây USB máy in hóa đơn nhìn vào thùng máy mở nắp',
    R(10,152,340,9,4,CD,MU,1.4)+minh(54,68)+T(54,180,'Minh · Quán Cà Phê Sách','is',9.5,'middle')+
    RS(98,126,20,25,4,CD,K,1.6)+P('M118 132h5a4 4 0 0 1 0 10h-5',K,1.6)+P('M104 120q3-5 0-9m7 9q3-5 0-9',G,1.4)+
    '<g transform="translate(124,107) scale(.86)">'+icoPrinter(0,0)+'</g>'+P('M124 133C108 133 94 113 88 99',B,2.1)+R(82,91,11,8,2,BG,B,1.5)+
    RS(96,46,76,28,12,BS,B,1.5)+P('M104 74l-8 10 18-10',B,1.4,BS)+T(134,64,'Cắm đâu?','it',11,'middle',B)+
    RS(214,28,102,123,10,CD,K,1.9)+P('M316 32l28 12v96l-28 6z',MU,1.4,BG,' stroke-dasharray="4 3"')+R(224,40,78,98,7,GS,G,1.7)+
    C(252,68,15,BG,G,1.7)+C(252,68,4,G)+P('M252 55q8 6 4 13m9 0q-6 8-13 4m0 9q-8-6-4-13m-9 0q6-8 13-4',G,1.4)+
    R(276,50,6,36,1.5,BG,B,1.2)+R(286,50,6,36,1.5,BG,B,1.2)+R(234,102,52,7,2,CD,K,1.2)+R(234,115,42,7,2,CD,MU,1.2)+T(265,20,'Thùng máy thu ngân','it',10.2,'middle'),192,'v2s1');
};

/* 1. SYSUNIT-XRAY: Desktop vs Laptop + Soi X-ray vỏ máy */
MD['sysunit-xray']=function(box,ctx){
  var st={form:'desktop',xray:Boolean(ctx.solved),didXray:Boolean(ctx.solved),didLap:Boolean(ctx.solved),ok:Boolean(ctx.solved)};
  function svg(){
    if(st.form==='desktop'){
      var inner=st.xray
        ? R(142,40,76,98,8,GS,G,1.7)+icoChip(153,54,24)+R(190,48,7,35,1.5,BG,G,1.3)+R(201,48,7,35,1.5,BG,G,1.3)+P('M165 82V95h42',B,2)+R(150,106,48,7,2,CD,K,1.1)+R(150,118,38,7,2,CD,MU,1.1)+T(180,152,'Bo mạch · CPU · RAM','im',8.3,'middle',G)
        : R(144,44,72,88,7,BG,BD,1.2)+L(152,60,208,60,MU,1.4)+L(152,70,208,70,MU,1.4)+L(152,80,192,80,MU,1.4)+T(180,110,'Vỏ máy đóng kín','is',9,'middle');
      return wrap('Máy để bàn Desktop và các thiết bị ngoại vi xung quanh',
        P('M78 48C106 48 112 64 132 64M80 140C104 140 112 124 132 124M278 50C252 50 248 66 228 66M286 136C258 136 250 124 228 124',B,1.9,'none',' stroke-dasharray="5 3"')+
        RS(132,16,96,144,12,CD,st.xray?G:K,2.1)+C(214,28,4.2,GS,G,1.5)+L(214,24.5,214,27.5,G,1.4)+L(144,26,172,26,MU,1.5)+inner+
        T(180,174,st.xray?'System Unit (Đang soi bên trong)':'System Unit (Vỏ bảo vệ)','it',10.5,'middle',st.xray?G:K)+
        icoMonitor(16,22,B)+T(46,84,'Màn hình','it',9.5,'middle')+icoKeyboard(16,124)+T(47,164,'Bàn phím','it',9.5,'middle')+
        icoPrinter(282,22)+T(310,82,'Máy in bill','it',9.5,'middle')+icoMouse(296,112)+T(310,164,'Chuột','it',9.5,'middle')+
        T(46,182,'Ngoại vi','is',8.8,'middle')+T(310,182,'Ngoại vi','is',8.8,'middle'),192,'v2x1');
    }
    var lapBase=st.xray
      ? R(78,108,204,48,8,GS,G,1.8)+icoChip(112,120,24)+R(152,118,52,9,2,BG,G,1.3)+R(152,132,52,9,2,BG,G,1.3)+P('M136 132h14m56 0h34',B,2)+R(234,116,36,28,5,CD,MU,1.3)+T(252,134,'Pin','is',8.5,'middle')+T(180,170,'System Unit nằm gọn ngay dưới bàn phím','it',10,'middle',G)
      : R(78,108,204,48,8,CD,K,1.7)+R(92,116,176,20,3,BG,BD,1)+R(152,141,56,10,3,BG,MU,1.2)+T(180,170,'Laptop: màn hình & phím gắn liền vỏ','is',9.8,'middle');
    return wrap('Laptop với System Unit nằm gọn dưới bàn phím',
      RS(96,16,168,86,10,CD,K,1.9)+R(105,24,150,70,5,BG,BD,1.1)+R(116,36,48,6,2,B)+R(116,48,86,4,1.5,MU)+R(116,58,64,4,1.5,MU)+R(212,38,32,42,4,GS,G,1.3)+
      T(180,12,'Màn hình gắn liền','is',8.8,'middle')+
      P('M62 156h236',K,2.4)+lapBase,186,'v2x2');
  }
  function draw(){
    if(st.didXray&&st.didLap&&!st.ok){st.ok=true;ctx.onSolved();}
    box.innerHTML='<div class="im-wrap"><div class="im-stage">'+svg()+'</div><div class="im-controls">'+
      '<div class="im-pills">'+
        '<button type="button" class="im-pill'+(st.form==='desktop'?' is-active':'')+'" data-f="desktop">Desktop</button>'+
        '<button type="button" class="im-pill'+(st.form==='laptop'?' is-active':'')+'" data-f="laptop">Laptop</button>'+
        '<button type="button" class="im-pill'+(st.xray?' is-good':'')+'" data-x="1">'+(st.xray?'Đang soi bên trong':'Soi bên trong vỏ')+'</button>'+
      '</div></div>'+
      '<div class="im-checklist">'+
        '<div class="im-step'+(st.didXray?' is-done':'')+'"><span>'+(st.didXray?'✓':'1.')+'</span><span>Bấm "Soi bên trong vỏ" để thấy System unit chứa bo mạch, CPU và RAM.</span></div>'+
        '<div class="im-step'+(st.didLap?' is-done':'')+'"><span>'+(st.didLap?'✓':'2.')+'</span><span>Đổi sang Laptop xem System unit nằm gọn ở đâu.</span></div>'+
      '</div></div>';
    box.querySelectorAll('[data-f]').forEach(function(b){b.addEventListener('click',function(){st.form=b.getAttribute('data-f');if(st.form==='laptop')st.didLap=true;draw();});});
    box.querySelector('[data-x]').addEventListener('click',function(){st.xray=!st.xray;if(st.xray)st.didXray=true;draw();});
  }
  draw();
};

/* 2. WIRES-FIX: 4..7 linh kiện dây rối → Bo mạch chủ 1 trục Bus */
MD['wires-fix']=function(box,ctx){
  var PARTS=[
    ['CPU',function(x,y){return icoChip(x-10,y-10,20);}],
    ['RAM',function(x,y){return R(x-13,y-6,26,12,2,GS,G,1.5)+R(x-9,y-3,5,6,1,CD)+R(x-2,y-3,5,6,1,CD)+R(x+5,y-3,5,6,1,CD);}],
    ['Ổ cứng',function(x,y){return R(x-11,y-11,22,22,4,CD,K,1.4)+C(x,y,7,BG,MU,1.4)+C(x,y,2,G);}],
    ['Cổng',function(x,y){return R(x-11,y-7,22,14,3,BG,B,1.5)+R(x-7,y-2,14,4,1,B);}],
    ['Wi-Fi',function(x,y){return R(x-11,y-6,22,12,2,GS,G,1.4)+L(x-11,y-9,x-11,y+9,K,2)+P('M'+(x+2)+' '+(y-9)+'q4-4 8 0',B,1.4);}],
    ['Máy in',function(x,y){return R(x-9,y-10,18,8,1.5,BG,K,1.3)+R(x-12,y-3,24,12,3,CD,K,1.4)+C(x+7,y+3,2,G);}],
    ['Loa',function(x,y){return R(x-9,y-11,18,22,4,CD,K,1.4)+C(x,y+3,5,BG,MU,1.4)+C(x,y-5,2.5,G);}]
  ];
  var st={n:5,mode:ctx.solved?'board':'wires',s1:Boolean(ctx.solved),s2:Boolean(ctx.solved),ok:Boolean(ctx.solved)};
  function svg(){
    var n=st.n,w=(n*(n-1))/2;
    if(st.mode==='wires'){
      var pts=[],ls='',ns='';
      for(var i=0;i<n;i++){var a=-Math.PI/2+(i*2*Math.PI)/n;pts.push([Math.round(180+Math.cos(a)*122),Math.round(102+Math.sin(a)*64)]);}
      for(var x=0;x<n;x++)for(var y=x+1;y<n;y++){var mx=(pts[x][0]+pts[y][0])/2+((x+y)%2?7:-7),my=(pts[x][1]+pts[y][1])/2+(x%2?-5:5);ls+=P('M'+pts[x][0]+' '+pts[x][1]+'Q'+mx+' '+my+' '+pts[y][0]+' '+pts[y][1],E,1.45,'none',' opacity=".82"');}
      pts.forEach(function(p,k){ns+=R(p[0]-20,p[1]-17,40,33,8,CD,K,1.4)+PARTS[k][1](p[0],p[1]-1)+T(p[0],p[1]+25,PARTS[k][0],'it',9,'middle');});
      return wrap('Nối dây rời '+n+' linh kiện tạo '+w+' sợi dây',ls+ns+RS(108,86,144,28,14,ES,E,1.9)+T(180,104,'✕ '+n+' món = '+w+' dây rối','im',10.3,'middle',E),196,'v2w1');
    }
    var tN=Math.ceil(n/2),bN=n-tN,it='',tr='';
    for(var k=0;k<tN;k++){var tx=Math.round(58+(k+.5)*(244/tN));tr+=L(tx,75,tx,94,B,2.1)+C(tx,94,2.8,BG,B,1.6);it+=R(tx-20,41,40,34,7,CD,G,1.4)+PARTS[k][1](tx,57)+T(tx,36,PARTS[k][0],'it',9,'middle');}
    for(var j=0;j<bN;j++){var bx=Math.round(58+(j+.5)*(244/bN));tr+=L(bx,110,bx,126,B,2.1)+C(bx,110,2.8,BG,B,1.6);it+=R(bx-20,126,40,34,7,CD,G,1.4)+PARTS[tN+j][1](bx,142)+T(bx,173,PARTS[tN+j][0],'it',9,'middle');}
    return wrap('Bo mạch chủ nối gọn '+n+' linh kiện vào một trục bus chung',RS(22,18,316,164,14,GS,G,2)+R(44,95,272,14,7,BS,B,1.5)+T(180,105.2,'TRỤC BUS CHUNG TRÊN BO MẠCH CHỦ','im',8.3,'middle',B)+tr+it+R(74,179,212,15,7,BG,G,1.2)+T(180,190,'✓ 1 bo mạch chung cho cả '+n+' linh kiện','it',9.2,'middle',G),196,'v2w2');
  }
  function draw(){
    var w=(st.n*(st.n-1))/2;
    if(st.s1&&st.s2&&!st.ok){st.ok=true;ctx.onSolved();}
    box.innerHTML='<div class="im-wrap"><div class="im-stage">'+svg()+'</div><div class="im-controls">'+
      '<div class="im-pills"><button type="button" class="im-pill" data-a="dec"'+(st.n<=4?' disabled':'')+'>− Bớt</button>'+
      '<span class="im-pill mono" style="cursor:default;pointer-events:none;box-shadow:none">'+st.n+' món · '+(st.mode==='wires'?w+' dây':'1 bo mạch')+'</span>'+
      '<button type="button" class="im-pill is-active" data-a="inc"'+(st.n>=7?' disabled':'')+'>+ Thêm linh kiện</button></div>'+
      '<div class="im-pills"><button type="button" class="im-pill'+(st.mode==='wires'?' is-danger':'')+'" data-m="wires">Nối dây rời</button>'+
      '<button type="button" class="im-pill'+(st.mode==='board'?' is-good':'')+'" data-m="board">Sửa: Đặt lên Bo mạch chủ</button></div></div>'+
      '<div class="im-checklist"><div class="im-step'+(st.s1?' is-done':'')+'"><span>'+(st.s1?'✓':'1.')+'</span><span>Bấm "+ Thêm linh kiện" xem số dây tăng từ 10 lên 15, 21.</span></div>'+
      '<div class="im-step'+(st.s2?' is-done':'')+'"><span>'+(st.s2?'✓':'2.')+'</span><span>Bấm "Đặt lên Bo mạch chủ" để gom gọn toàn bộ.</span></div></div></div>';
    box.querySelector('[data-a="dec"]').addEventListener('click',function(){if(st.n>4){st.n--;draw();}});
    box.querySelector('[data-a="inc"]').addEventListener('click',function(){if(st.n<7){st.n++;st.s1=true;draw();}});
    box.querySelectorAll('[data-m]').forEach(function(b){b.addEventListener('click',function(){st.mode=b.getAttribute('data-m');if(st.mode==='board')st.s2=true;draw();});});
  }
  draw();
};

/* 3. CHIP-ZOOM: Phóng đại 3 mức 1x -> 100x -> 10.000x Transistor */
MD['chip-zoom']=function(box,ctx){
  var st={z:1,gate:1,vis:{1:true},ok:Boolean(ctx.solved)};
  if(ctx.solved){st.vis={1:true,100:true,10000:true};}
  function svg(){
    if(st.z===1){
      return wrap('Con chip silicon nhỏ trên đầu ngón tay ở mức phóng 1x',
        P('M46 146C62 114 96 96 126 96c15 0 19 14 5 22l-26 12',K,2,CD)+P('M46 170c26-12 52-26 84-39 12-5 15-18 1-18',K,2,CD)+
        icoChip(128,70,32)+R(194,54,136,68,12,CD,BD,1.4)+T(262,76,'1× · Kích thước thật','im',10,'middle',G)+
        T(262,95,'Mảnh silicon nhỏ','it',10,'middle')+T(262,110,'bằng đầu ngón tay','is',9.5,'middle'),186,'v2z1');
    }
    if(st.z===100){
      return wrap('Mức phóng 100x nhìn thấy mạch tích hợp trên tấm silicon',
        C(182,92,76,SH)+C(180,90,76,GS,K,2.6)+C(180,90,69,BG,G,1.8)+R(138,52,84,76,8,GS,G,1.5)+
        P('M148 68h22l10 10h32M148 90h16l10 10h38M148 112h36l10-10M180 60v18M164 112V90M196 60v26',G,2)+
        C(148,68,3.2,G)+C(212,78,3.2,B)+C(212,100,3.2,G)+C(148,112,3.2,B)+C(180,60,3.2,G)+C(196,86,3.2,G)+
        P('M132 58a58 58 0 0 1 34-26',K,2,'none',' opacity=".3"')+
        R(22,18,92,24,12,GS,G,1.4)+T(68,34,'100× · Mạch IC','im',9.5,'middle',G)+
        T(180,178,'Hàng triệu đường dẫn khắc sẵn trên silicon','is',9.5,'middle'),186,'v2z2');
    }
    var on=st.gate===1;
    return wrap('Mức phóng 10000x hiển thị transistor đóng mở dòng điện 0 và 1',
      '<g data-gate="1" style="cursor:pointer">'+
      R(22,16,136,24,12,on?GS:CD,on?G:MU,1.4)+T(90,32,'10.000× · Transistor','im',9.5,'middle',on?G:MU)+
      RS(36,68,72,48,10,CD,on?G:MU,1.8)+T(72,90,'Nguồn vào','it',9.5,'middle')+T(72,104,'(Source)','is',8.5,'middle')+
      RS(252,68,72,48,10,on?GS:CD,on?G:MU,1.8)+T(288,90,on?'Dòng ra: 1':'Ngắt: 0','im',10,'middle',on?G:MU)+T(288,104,'(Drain)','is',8.5,'middle')+
      // Cổng Gate điều khiển ở giữa
      L(108,92,150,92,on?G:MU,3.5)+L(210,92,252,92,on?G:MU,3.5)+
      (on?L(150,92,210,92,G,4)+P('M174 86l8 6-8 6',G,2.2):L(150,92,202,68,E,3.2))+
      C(150,92,4.5,BG,on?G:MU,2)+C(210,92,4.5,BG,on?G:MU,2)+
      RS(142,126,76,34,10,on?GS:ES,on?G:E,1.7)+T(180,147,on?'Cổng: BẬT (1)':'Cổng: TẮT (0)','im',9.5,'middle',on?G:E)+
      L(180,112,180,126,on?G:E,1.6,' stroke-dasharray="3 3"')+
      T(180,178,'Chạm cổng để bật/tắt công tắc bán dẫn','is',9.2,'middle')+'</g>',186,'v2z3');
  }
  function draw(){
    var cnt=Object.keys(st.vis).length;
    if(cnt>=3&&!st.ok){st.ok=true;ctx.onSolved();}
    box.innerHTML='<div class="im-wrap"><div class="im-stage">'+svg()+'</div><div class="im-controls">'+
      '<p class="im-ctrl-label">Chọn mức phóng kính lúp ('+cnt+'/3 mức)</p><div class="im-pills">'+
      '<button type="button" class="im-pill'+(st.z===1?' is-active':(st.vis[1]?' is-good':''))+'" data-z="1">1× Trên tay</button>'+
      '<button type="button" class="im-pill'+(st.z===100?' is-active':(st.vis[100]?' is-good':''))+'" data-z="100">100× Mạch IC</button>'+
      '<button type="button" class="im-pill'+(st.z===10000?' is-active':(st.vis[10000]?' is-good':''))+'" data-z="10000">10.000× Transistor</button></div>'+
      (st.z===10000?'<button type="button" class="im-btn'+(st.gate?' is-primary':'')+'" data-tg="1">Đảo công tắc transistor ('+(st.gate?'1 → 0':'0 → 1')+')</button>':'')+
      '</div></div>';
    box.querySelectorAll('[data-z]').forEach(function(b){b.addEventListener('click',function(){st.z=Number(b.getAttribute('data-z'));st.vis[st.z]=true;draw();});});
    box.querySelectorAll('[data-tg],[data-gate]').forEach(function(b){b.addEventListener('click',function(){st.gate=st.gate?0:1;draw();});});
  }
  draw();
};

/* 4. BUS-RACE: Bus 32-bit vs 64-bit, Data vs Address */
MD['bus-race']=function(box,ctx){
  var st={w:32,bt:'data',tr:0,t32:Boolean(ctx.solved),t64:Boolean(ctx.solved),ok:Boolean(ctx.solved),fb:''};
  function svg(){
    var is64=st.w===64,tot=is64?2:4,sent=Math.min(128,st.tr*st.w),rem=128-sent,rH=is64?74:42,rY=is64?54:70,ln=is64?4:2,ll='',pk='';
    var lbl=st.bt==='data'?['0100','0001','1011','0110']:['#04A','#04B','#04C','#04D'],px=st.tr===0?116:(st.tr>=tot?210:162);
    for(var i=1;i<ln;i++){var ly=rY+Math.round((rH/ln)*i);ll+=L(104,ly,256,ly,is64?G:MU,1.1,' stroke-dasharray="6 5" opacity=".7"');}
    for(var r=0;r<ln;r++){var py=rY+Math.round((rH/ln)*r+(rH/ln-13)/2),pc=st.bt==='data'?(is64?G:B):B;pk+=R(px+(r%2)*8,py,34,13,4,pc)+T(px+(r%2)*8+17,py+10,lbl[r],'im',8.5,'middle',GI);}
    return wrap('Gửi 128 bit qua Bus '+st.w+'-bit giữa RAM và CPU',
      T(180,22,'Chuyển 128 bit · '+(st.bt==='data'?'Data bus (dữ liệu)':'Address bus (địa chỉ)'),'it',10,'middle',is64?G:B)+
      RS(14,40,78,102,10,BS,B,1.9)+R(24,52,24,14,2,BG,B,1.2)+R(56,52,24,14,2,BG,B,1.2)+T(53,92,'RAM','im',12,'middle',B)+T(53,110,'Còn '+rem+' bit','is',9,'middle')+L(22,130,84,130,B,2.4,' stroke-dasharray="4 3"')+
      RS(100,rY,160,rH,9,is64?GS:CD,is64?G:MU,is64?2:1.5)+ll+pk+
      RS(268,40,78,102,10,GS,G,1.9)+icoChip(294,54,26)+T(307,100,'CPU','im',12,'middle',G)+T(307,118,'Nhận '+sent+'/128','is',9,'middle')+
      R(54,154,252,22,11,is64?GS:CD,is64?G:MU,1.4)+T(180,168.5,'Bus '+st.w+'-bit: '+st.tr+'/'+tot+' chuyến ('+st.w+' bit/lần)','im',9.2,'middle',is64?G:K),184,'v2b1');
  }
  function draw(){
    var tot=st.w===64?2:4;
    if(st.t32&&st.t64&&!st.ok){st.ok=true;ctx.onSolved();}
    box.innerHTML='<div class="im-wrap"><div class="im-stage">'+svg()+'</div><div class="im-controls">'+
      '<div class="im-pills"><button type="button" class="im-pill'+(st.w===32?' is-active':'')+'" data-w="32">Bus 32-bit (2 làn)</button><button type="button" class="im-pill'+(st.w===64?' is-good':'')+'" data-w="64">Bus 64-bit (4 làn)</button></div>'+
      '<div class="im-pills"><button type="button" class="im-pill'+(st.bt==='data'?' is-active':'')+'" data-bt="data">Data bus</button><button type="button" class="im-pill'+(st.bt==='address'?' is-active':'')+'" data-bt="address">Address bus</button></div>'+
      '<button type="button" class="im-btn is-primary" data-run="1">▶ Gửi 128 bit ('+tot+' chuyến)</button></div>'+
      (st.fb?'<div class="im-feedback '+(st.w===64?'is-ok':'is-info')+'">'+st.fb+'</div>':'')+
      '<div class="im-checklist"><div class="im-step'+(st.t32?' is-done':'')+'"><span>'+(st.t32?'✓':'1.')+'</span><span>Thử gửi 128 bit bằng Bus 32-bit (4 chuyến).</span></div>'+
      '<div class="im-step'+(st.t64?' is-done':'')+'"><span>'+(st.t64?'✓':'2.')+'</span><span>Đổi sang Bus 64-bit rồi gửi lại (2 chuyến).</span></div></div></div>';
    box.querySelectorAll('[data-w]').forEach(function(b){b.addEventListener('click',function(){st.w=Number(b.getAttribute('data-w'));st.tr=0;st.fb='';draw();});});
    box.querySelectorAll('[data-bt]').forEach(function(b){b.addEventListener('click',function(){st.bt=b.getAttribute('data-bt');draw();});});
    box.querySelector('[data-run]').addEventListener('click',function(){
      st.tr=tot;
      if(st.w===32){st.t32=true;st.fb='32-bit cần 4 chuyến (4 × 32 bit = 128 bit). Thử đổi sang 64-bit.';}
      else{st.t64=true;st.fb='✓ 64-bit chỉ cần 2 chuyến (2 × 64 bit = 128 bit) — nhanh gấp đôi.';}
      draw();
    });
  }
  draw();
};

/* 5. PORT-VS-SLOT: Cắm 3 món của Minh bằng 2 chạm */
MD['port-vs-slot']=function(box,ctx){
  var DEVS=[
    {id:'printer',lb:'Máy in bill',tg:'port',ok:'✓ Máy in cắm vào Cổng USB ngoài — Plug and Play tự nhận.',er:'Máy in là thiết bị ngoại vi, phải cắm vào Cổng (Port) ở mép ngoài.'},
    {id:'wifi',lb:'Card Wi-Fi',tg:'slot',ok:'✓ Card Wi-Fi gắn vào Khe mở rộng trong bo mạch — Plug and Play.',er:'Card mở rộng (adapter card) phải lắp vào Khe mở rộng trên bo mạch chủ.'},
    {id:'monitor',lb:'Màn hình',tg:'port',ok:'✓ Màn hình cắm dây vào Cổng HDMI mặt sau — Plug and Play.',er:'Màn hình ở ngoài thùng máy, cắm dây vào Cổng (Port) phía sau.'}
  ];
  var st={sel:null,pl:ctx.solved?{printer:true,wifi:true,monitor:true}:{},fb:ctx.solved?{ok:true,tx:'✓ Đã cắm đúng cả 3 thiết bị.'}:null,ok:Boolean(ctx.solved)};
  function put(z){
    if(!st.sel){st.fb={ok:false,tx:'Chạm chọn 1 thiết bị ở hàng trên trước, rồi chạm vị trí cắm.'};draw();return;}
    var dev=DEVS.find(function(d){return d.id===st.sel;});
    if(dev.tg===z){st.pl[dev.id]=true;st.sel=null;st.fb={ok:true,tx:dev.ok};}else{st.fb={ok:false,tx:dev.er};}
    draw();
  }
  function svg(){
    var p=Boolean(st.pl.printer),m=Boolean(st.pl.monitor),w=Boolean(st.pl.wifi);
    return wrap('Hai vị trí cắm: Cổng ngoài ở mặt sau vỏ máy và Khe mở rộng trên bo mạch chủ',
      '<g data-zone="port" style="cursor:pointer">'+RS(12,14,158,156,12,CD,(p&&m)?G:B,1.9)+T(91,31,'Mặt sau vỏ máy','is',9,'middle')+T(91,45,'Cổng ngoài (Port)','it',10.6,'middle',(p&&m)?G:B)+
      R(26,60,42,18,3,BG,p?G:K,1.6)+R(31,65,32,5,1,p?G:MU)+T(47,90,'USB','im',8.5,'middle',p?G:MU)+
      (p?L(68,69,100,69,G,2.2)+'<g transform="translate(100,46) scale(.65)">'+icoPrinter(0,0)+'</g>'+T(120,90,'✓ Máy in','it',8.5,'middle',G):R(98,58,58,22,6,BG,BD,1.2,' stroke-dasharray="4 3"')+T(127,72,'Trống','is',8.8,'middle'))+
      '<polygon points="26,110 68,110 68,120 62,126 32,126 26,120" fill="'+BG+'" stroke="'+(m?G:K)+'" stroke-width="1.6"/>'+L(34,118,60,118,m?G:MU,2)+T(47,140,'HDMI','im',8.5,'middle',m?G:MU)+
      (m?L(68,118,98,118,G,2.2)+'<g transform="translate(98,98) scale(.65)">'+icoMonitor(0,0,G)+'</g>'+T(118,144,'✓ Màn hình','it',8.5,'middle',G):R(98,108,58,22,6,BG,BD,1.2,' stroke-dasharray="4 3"')+T(127,122,'Trống','is',8.8,'middle'))+'</g>'+
      '<g data-zone="slot" style="cursor:pointer">'+RS(188,14,160,156,12,GS,w?G:MU,1.9)+T(268,31,'Bên trong bo mạch','is',9,'middle')+T(268,45,'Khe mở rộng (Slot)','it',10.6,'middle',G)+
      R(206,112,124,13,3,BG,w?G:K,1.6)+L(246,112,246,125,K,2)+
      (w?RS(216,64,98,46,6,CD,G,1.9)+icoChip(246,74,22)+L(314,64,314,114,K,2.3)+P('M324 70q6-6 12 0M327 75q4-4 7 0',G,1.7)+T(268,146,'✓ Card Wi-Fi · Plug & Play','it',9,'middle',G):R(218,66,100,38,8,BG,BD,1.3,' stroke-dasharray="4 3"')+T(268,89,'Khe đang trống','is',9,'middle'))+'</g>',182,'v2p2');
  }
  function draw(){
    var dn=DEVS.filter(function(d){return Boolean(st.pl[d.id]);}).length;
    if(dn===DEVS.length&&!st.ok){st.ok=true;ctx.onSolved();}
    box.innerHTML='<div class="im-wrap"><div class="im-stage">'+svg()+'</div><div class="im-controls">'+
      '<p class="im-ctrl-label">1. Chọn món ('+dn+'/3 đã cắm)</p><div class="im-pills">'+
      DEVS.map(function(d){var k=Boolean(st.pl[d.id]),a=st.sel===d.id;return '<button type="button" class="im-pill'+(k?' is-good':(a?' is-active':''))+'" data-dev="'+d.id+'"'+(k?' disabled':'')+'>'+(k?'✓ ':'')+d.lb+'</button>';}).join('')+'</div>'+
      '<p class="im-ctrl-label">2. Chạm nơi cắm</p><div class="im-pills">'+
      '<button type="button" class="im-btn" style="flex:1" data-put="port">Cổng ngoài (Port)</button>'+
      '<button type="button" class="im-btn" style="flex:1" data-put="slot">Khe trong (Slot)</button></div></div>'+
      (st.fb?'<div class="im-feedback '+(st.fb.ok?'is-ok':'is-err')+'">'+st.fb.tx+'</div>':'')+'</div>';
    box.querySelectorAll('[data-dev]').forEach(function(b){b.addEventListener('click',function(){var id=b.getAttribute('data-dev');st.sel=st.sel===id?null:id;draw();});});
    box.querySelectorAll('[data-put],[data-zone]').forEach(function(b){b.addEventListener('click',function(){put(b.getAttribute('data-put')||b.getAttribute('data-zone'));});});
  }
  draw();
};
})();
