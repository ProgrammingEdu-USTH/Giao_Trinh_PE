/* Tổng quan CNTT (HSB2005) — Bài 1 Ch2: 3 minh họa tĩnh + 3 mô hình tương tác */
(function(){
'use strict';
var M=window.HSB_ILLU_ITEMS=window.HSB_ILLU_ITEMS||{},MD=window.HSB_MODELS=window.HSB_MODELS||{};
var K='var(--illu-ink,#F2F2F2)',MU='var(--illu-muted,#A3A8AE)',G='var(--accent,#5CB85C)',GS='var(--accent-soft,#1A2B1D)',GI='var(--accent-ink,#0D1A0F)',
E='var(--error,#E57373)',ES='var(--error-soft,#2E1B1D)',B='var(--blue,#60A5FA)',BS='var(--blue-soft,#142238)',
BG='var(--illu-bg,#191A1D)',CD='var(--illu-card,#24272B)',BD='var(--border,#34383F)',SH='rgba(0,0,0,0.3)';
function R(x,y,w,h,rx,fl,st,sw,ex){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'"'+(rx?' rx="'+rx+'"':'')+' fill="'+(fl||'none')+'"'+(st?' stroke="'+st+'" stroke-width="'+(sw||1.7)+'"':'')+(ex||'')+'/>';}
function RS(x,y,w,h,rx,fl,st,sw){return R(x+3,y+3,w,h,rx,SH)+R(x,y,w,h,rx,fl,st,sw);}
function L(x1,y1,x2,y2,st,sw,ex){return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+(st||K)+'" stroke-width="'+(sw||1.8)+'" stroke-linecap="round"'+(ex||'')+'/>';}
function P(d,st,sw,fl,ex){return '<path d="'+d+'" fill="'+(fl||'none')+'" stroke="'+(st||K)+'" stroke-width="'+(sw||1.8)+'" stroke-linecap="round" stroke-linejoin="round"'+(ex||'')+'/>';}
function C(x,y,r,fl,st,sw){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+(fl||'none')+'"'+(st?' stroke="'+st+'" stroke-width="'+(sw||1.8)+'"':'')+'/>';}
function T(x,y,t,c,s,a,cl){return '<text class="'+(c||'it')+'" x="'+x+'" y="'+y+'" font-size="'+(s||11)+'"'+(a?' text-anchor="'+a+'"':'')+(cl?' fill="'+cl+'"':'')+'>'+t+'</text>';}
function wrap(lbl,body,h,id){
  var hh=h||196,pid=id||'dg1';
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 '+hh+'" role="img" aria-label="'+lbl+'"><defs><pattern id="'+pid+'" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".9" fill="'+BD+'" opacity=".6"/></pattern></defs><style>.it{font:700 10.5px system-ui,sans-serif;fill:'+K+'}.is{font:600 9.2px system-ui,sans-serif;fill:'+MU+'}.im{font:700 10px ui-monospace,monospace;fill:'+K+'}</style><rect width="360" height="'+hh+'" rx="12" fill="url(#'+pid+')"/>'+body+'</svg>';
}
function icoMonitor(x,y,ac){return '<g transform="translate('+x+','+y+')">'+RS(0,0,62,42,6,CD,K,1.8)+R(5,5,52,30,3,BG,BD,1)+R(9,10,18,4,1.5,ac||B)+R(9,17,30,3,1,MU)+R(9,23,22,3,1,MU)+R(42,12,10,16,2,GS,G,1.1)+R(26,42,10,8,1,CD,K,1.5)+P('M17 50H45',K,2.4)+'</g>';}
function icoKeyboard(x,y){var ks='';for(var r=0;r<2;r++)for(var c=0;c<7;c++)ks+=R(6+c*7.5,6+r*6,5.5,4,1,MU);return '<g transform="translate('+x+','+y+')">'+RS(0,0,64,27,5,CD,K,1.8)+ks+R(16,18.5,32,4,1.2,G)+'</g>';}
function icoPrinter(x,y){return '<g transform="translate('+x+','+y+')">'+P('M14 20V3l4 3 4-3 4 3 4-3 4 3 4-3 4 3 4-3v17z',K,1.5,BG)+L(19,10,35,10,MU,1.3)+L(19,14,41,14,MU,1.3)+L(19,18,31,18,G,1.5)+RS(2,19,56,28,6,CD,K,1.8)+R(10,23,40,4,2,BG,BD,1)+C(49,34,2.6,G)+R(10,33,24,6,2,BG,BD,1)+'</g>';}
function icoMouse(x,y){return '<g transform="translate('+x+','+y+')">'+R(3,3,28,40,14,SH)+R(0,0,28,40,14,CD,K,1.8)+L(0,17,28,17,K,1.4)+L(14,0,14,17,K,1.4)+R(12,6,4,7,2,G)+'</g>';}
function icoChip(x,y,s){var sz=s||26,pins='';for(var i=0;i<3;i++){var o=5+i*((sz-10)/2);pins+=L(o,-4,o,0,G,1.5)+L(o,sz,o,sz+4,G,1.5)+L(-4,o,0,o,G,1.5)+L(sz,o,sz+4,o,G,1.5);}return '<g transform="translate('+x+','+y+')">'+pins+R(0,0,sz,sz,4,BG,G,1.7)+R(5,5,sz-10,sz-10,2,GS,G,1.1)+'</g>';}
function minh(x,y){return '<g transform="translate('+x+','+y+')">'+L(0,20,0,56,K,2.5)+L(0,56,-12,84,K,2.5)+L(0,56,12,84,K,2.5)+P('M0 30L-16 42l7 12',K,2.3)+P('M0 30l18 10 14-10',K,2.3)+P('M-6 21Q0 26 6 21',G,1.8)+P('M-10 28h20l3 32h-26z',K,1.5,G)+R(-6,43,12,8,2,'none',GI,1.3)+C(0,4,15,BG,K,2.2)+P('M-8-3Q-4-6-2-3M2-4Q5-7 9-3',K,1.4)+C(-4.5,2,1.7,K)+C(5,2,1.7,K)+C(1,9.5,2.3,'none',K,1.6)+P('M-15-2C-15-18 15-18 15-2z',K,1.6,G)+L(-6,-14,-7,-5,GI,1.1)+L(0,-16,0,-5,GI,1.1)+L(6,-14,7,-5,GI,1.1)+R(-16,-5,32,5.5,2.8,G,K,1.5)+C(0,-18,3.5,G,K,1.4)+'</g>';}

M['system-unit-vs-peripherals']=function(){
  return wrap('Thùng máy System Unit ở giữa nối với màn hình, bàn phím, máy in bill và chuột',
    P('M80 50C108 50 112 66 132 66M82 142C106 142 112 126 132 126M278 52C252 52 248 68 228 68M286 138C258 138 250 126 228 126',B,2,'none',' stroke-dasharray="5 3"')+
    RS(132,18,96,134,12,CD,G,2.4)+C(214,30,4.5,GS,G,1.6)+L(214,26.5,214,29.5,G,1.5)+L(144,28,172,28,MU,1.6)+L(144,33,166,33,MU,1.6)+
    R(142,42,76,98,8,GS,G,1.6)+icoChip(153,56,26)+R(190,50,7,36,1.5,BG,G,1.3)+R(201,50,7,36,1.5,BG,G,1.3)+P('M166 86V98h40',B,2)+
    R(150,108,48,7,2,CD,K,1.2)+R(150,120,38,7,2,CD,MU,1.2)+T(180,170,'System Unit','it',12,'middle',G)+T(180,185,'Xử lý bên trong','is',9.5,'middle')+
    icoMonitor(16,22,B)+T(47,86,'Màn hình','it',10,'middle')+icoKeyboard(16,126)+T(48,168,'Bàn phím','it',10,'middle')+
    icoPrinter(280,22)+T(310,84,'Máy in bill','it',10,'middle')+icoMouse(296,114)+T(310,168,'Chuột','it',10,'middle')+
    T(48,185,'Ngoại vi','is',9,'middle')+T(310,185,'Ngoại vi','is',9,'middle'),196,'dg1a');
};
M['minh-shop-case']=function(){
  return wrap('Minh tại quầy cà phê cầm dây USB máy in nhìn vào thùng máy mở nắp',
    R(10,154,340,10,4,CD,MU,1.6)+minh(54,70)+T(54,182,'Minh · Quán Cà Phê Sách','is',9.5,'middle')+
    RS(98,127,20,26,4,CD,K,1.7)+P('M118 133h5a4 4 0 0 1 0 10h-5',K,1.7)+P('M104 121q3-5 0-9m7 9q3-5 0-9',G,1.5)+
    '<g transform="translate(124,108) scale(.86)">'+icoPrinter(0,0)+'</g>'+P('M124 134C108 134 94 114 88 100',B,2.2)+R(82,92,11,8,2,BG,B,1.6)+
    RS(96,48,76,28,12,BS,B,1.6)+P('M104 76l-8 10 18-10',B,1.5,BS)+T(134,66,'Cắm đâu?','it',11,'middle',B)+
    RS(214,30,102,123,10,CD,K,2)+P('M316 34l28 12v96l-28 6z',MU,1.5,BG,' stroke-dasharray="4 3"')+R(224,42,78,98,7,GS,G,1.8)+
    C(252,70,15,BG,G,1.8)+C(252,70,4,G)+P('M252 57q8 6 4 13m9 0q-6 8-13 4m0 9q-8-6-4-13m-9 0q6-8 13-4',G,1.5)+
    R(276,52,6,36,1.5,BG,B,1.3)+R(286,52,6,36,1.5,BG,B,1.3)+R(234,104,52,7,2,CD,K,1.2)+R(234,117,42,7,2,CD,MU,1.2)+T(265,22,'Thùng máy mở nắp','it',10.5,'middle'),196,'dg1b');
};
M['chip-silicon']=function(){
  return wrap('Ngón tay cầm chip nhỏ soi dưới kính lúp lộ mạch tích hợp silicon',
    P('M16 142C24 114 48 96 70 96c12 0 16 12 4 19l-22 11',K,2,CD)+P('M16 164c20-10 42-24 68-36 10-4 12-16 0-16',K,2,CD)+icoChip(70,74,26)+
    T(62,178,'Nhỏ bằng đầu ngón tay','is',9.5,'middle')+L(98,76,184,26,G,1.5,' stroke-dasharray="4 4"')+L(98,98,184,148,G,1.5,' stroke-dasharray="4 4"')+
    P('M286 130l32 32',SH,11)+P('M284 128l32 32',K,9)+P('M284 128l32 32',CD,5)+C(241,89,64,SH)+C(238,86,64,GS,K,3)+C(238,86,58,BG,G,2)+
    R(202,54,72,64,8,GS,G,1.6)+P('M212 68h18l8 8h26M212 86h14l8 8h30M212 104h32l8-8M238 62v14M226 104V86M250 62v22',G,2)+
    C(212,68,3,G)+C(264,76,3,B)+C(264,94,3,G)+C(212,104,3,B)+C(238,62,3,G)+C(250,84,3,G)+P('M196 58a50 50 0 0 1 28-22',K,2.2,'none',' opacity=".35"')+
    T(238,178,'Mảnh silicon · Mạch tích hợp','it',10.5,'middle',G),196,'dg1c');
};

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
      for(var i=0;i<n;i++){var a=-Math.PI/2+(i*2*Math.PI)/n;pts.push([Math.round(180+Math.cos(a)*124),Math.round(104+Math.sin(a)*66)]);}
      for(var x=0;x<n;x++)for(var y=x+1;y<n;y++){var mx=(pts[x][0]+pts[y][0])/2+((x+y)%2?7:-7),my=(pts[x][1]+pts[y][1])/2+(x%2?-5:5);ls+=P('M'+pts[x][0]+' '+pts[x][1]+'Q'+mx+' '+my+' '+pts[y][0]+' '+pts[y][1],E,1.5,'none',' opacity=".82"');}
      pts.forEach(function(p,k){ns+=R(p[0]-20,p[1]-18,40,34,8,CD,K,1.5)+PARTS[k][1](p[0],p[1]-2)+T(p[0],p[1]+25,PARTS[k][0],'it',9,'middle');});
      return wrap('Mô hình nối dây rời giữa '+n+' linh kiện tạo '+w+' sợi dây',ls+ns+RS(110,88,140,28,14,ES,E,2)+T(180,106,'✕ '+n+' món = '+w+' dây rối','im',10.5,'middle',E),198,'dgw1');
    }
    var tN=Math.ceil(n/2),bN=n-tN,it='',tr='';
    for(var k=0;k<tN;k++){var tx=Math.round(58+(k+.5)*(244/tN));tr+=L(tx,76,tx,94,B,2.2)+C(tx,94,2.8,BG,B,1.7);it+=R(tx-20,42,40,34,7,CD,G,1.5)+PARTS[k][1](tx,58)+T(tx,37,PARTS[k][0],'it',9,'middle');}
    for(var j=0;j<bN;j++){var bx=Math.round(58+(j+.5)*(244/bN));tr+=L(bx,110,bx,126,B,2.2)+C(bx,110,2.8,BG,B,1.7);it+=R(bx-20,126,40,34,7,CD,G,1.5)+PARTS[tN+j][1](bx,142)+T(bx,173,PARTS[tN+j][0],'it',9,'middle');}
    return wrap('Bo mạch chủ kết nối gọn '+n+' linh kiện qua một trục bus chung',RS(22,18,316,166,14,GS,G,2.2)+R(44,95,272,14,7,BS,B,1.6)+T(180,105.2,'TRỤC BUS CHUNG TRÊN BO MẠCH CHỦ','im',8.3,'middle',B)+tr+it+R(74,180,212,15,7,BG,G,1.2)+T(180,191,'✓ Chỉ 1 bo mạch chung cho cả '+n+' linh kiện','it',9.2,'middle',G),198,'dgw2');
  }
  function draw(){
    var w=(st.n*(st.n-1))/2;
    if(st.s1&&st.s2&&!st.ok){st.ok=true;ctx.onSolved();}
    box.innerHTML='<div class="im-wrap"><div class="im-stage">'+svg()+'</div><div class="im-controls">'+
      '<p class="im-ctrl-label">Bước 1 · Đổi số linh kiện (4–7 món)</p><div class="im-pills">'+
      '<button type="button" class="im-pill" data-a="dec"'+(st.n<=4?' disabled':'')+'>− Bớt</button>'+
      '<span class="im-pill" style="cursor:default;pointer-events:none">'+st.n+' món · '+(st.mode==='wires'?w+' dây':'1 bảng mạch')+'</span>'+
      '<button type="button" class="im-pill is-active" data-a="inc"'+(st.n>=7?' disabled':'')+'>+ Thêm linh kiện</button></div>'+
      '<p class="im-ctrl-label">Bước 2 · Chọn cách kết nối</p><div class="im-pills">'+
      '<button type="button" class="im-pill'+(st.mode==='wires'?' is-danger':'')+'" data-m="wires">Nối dây rời</button>'+
      '<button type="button" class="im-pill'+(st.mode==='board'?' is-good':'')+'" data-m="board">Sửa: Đặt lên Bo mạch chủ</button></div></div>'+
      '<div class="im-checklist"><div class="im-step'+(st.s1?' is-done':'')+'"><span>'+(st.s1?'✓':'1.')+'</span><span>Bấm "+ Thêm linh kiện" để thấy số dây tăng vọt (10 → 15 → 21 dây).</span></div>'+
      '<div class="im-step'+(st.s2?' is-done':'')+'"><span>'+(st.s2?'✓':'2.')+'</span><span>Bấm "Đặt lên Bo mạch chủ" để gom gọn toàn bộ vào 1 bảng mạch.</span></div></div></div>';
    box.querySelector('[data-a="dec"]').addEventListener('click',function(){if(st.n>4){st.n--;draw();}});
    box.querySelector('[data-a="inc"]').addEventListener('click',function(){if(st.n<7){st.n++;st.s1=true;draw();}});
    box.querySelectorAll('[data-m]').forEach(function(b){b.addEventListener('click',function(){st.mode=b.getAttribute('data-m');if(st.mode==='board')st.s2=true;draw();});});
  }
  draw();
};

MD['bus-race']=function(box,ctx){
  var st={w:32,bt:'data',tr:0,t32:Boolean(ctx.solved),t64:Boolean(ctx.solved),ok:Boolean(ctx.solved),fb:''};
  function svg(){
    var is64=st.w===64,tot=is64?2:4,sent=Math.min(128,st.tr*st.w),rem=128-sent,rH=is64?76:42,rY=is64?54:71,ln=is64?4:2,ll='',pk='';
    var lbl=st.bt==='data'?['0100','0001','1011','0110']:['#04A','#04B','#04C','#04D'],px=st.tr===0?116:(st.tr>=tot?210:162);
    for(var i=1;i<ln;i++){var ly=rY+Math.round((rH/ln)*i);ll+=L(104,ly,256,ly,is64?G:MU,1.1,' stroke-dasharray="6 5" opacity=".7"');}
    for(var r=0;r<ln;r++){var py=rY+Math.round((rH/ln)*r+(rH/ln-13)/2),pc=st.bt==='data'?(is64?G:B):B;pk+=R(px+(r%2)*8,py,34,13,4,pc)+T(px+(r%2)*8+17,py+10,lbl[r],'im',8.5,'middle',GI);}
    return wrap('Mô phỏng gửi 128 bit qua Bus '+st.w+'-bit giữa RAM và CPU',
      T(180,22,'Mục tiêu: chuyển 128 bit ('+(st.bt==='data'?'Data bus · Dữ liệu':'Address bus · Địa chỉ')+')','it',10,'middle',is64?G:B)+
      RS(14,42,78,102,10,BS,B,2)+R(24,54,24,14,2,BG,B,1.2)+R(56,54,24,14,2,BG,B,1.2)+T(53,94,'RAM','im',12,'middle',B)+T(53,112,'Còn '+rem+' bit','is',9,'middle')+L(22,132,84,132,B,2.5,' stroke-dasharray="4 3"')+
      RS(100,rY,160,rH,9,is64?GS:CD,is64?G:MU,is64?2.2:1.6)+ll+pk+
      RS(268,42,78,102,10,GS,G,2)+icoChip(294,56,26)+T(307,102,'CPU','im',12,'middle',G)+T(307,120,'Nhận '+sent+'/128','is',9,'middle')+
      R(56,156,248,22,11,is64?GS:CD,is64?G:MU,1.4)+T(180,170.5,'Bus '+st.w+'-bit: '+st.tr+'/'+tot+' chuyến ('+st.w+' bit/lần)','im',9.2,'middle',is64?G:K),186,'dgb1');
  }
  function draw(){
    var tot=st.w===64?2:4;
    if(st.t32&&st.t64&&!st.ok){st.ok=true;ctx.onSolved();}
    box.innerHTML='<div class="im-wrap"><div class="im-stage">'+svg()+'</div><div class="im-controls">'+
      '<p class="im-ctrl-label">1. Chọn độ rộng Bus</p><div class="im-pills">'+
      '<button type="button" class="im-pill'+(st.w===32?' is-active':'')+'" data-w="32">Bus 32-bit (2 làn)</button>'+
      '<button type="button" class="im-pill'+(st.w===64?' is-good':'')+'" data-w="64">Bus 64-bit (4 làn)</button></div>'+
      '<p class="im-ctrl-label">2. Chọn loại tuyến</p><div class="im-pills">'+
      '<button type="button" class="im-pill'+(st.bt==='data'?' is-active':'')+'" data-bt="data">Data bus (Dữ liệu)</button>'+
      '<button type="button" class="im-pill'+(st.bt==='address'?' is-active':'')+'" data-bt="address">Address bus (Địa chỉ)</button></div>'+
      '<button type="button" class="im-btn is-primary" data-run="1">▶ Gửi 128 bit ('+tot+' chuyến)</button></div>'+
      (st.fb?'<div class="im-feedback '+(st.w===64?'is-ok':'is-info')+'">'+st.fb+'</div>':'')+
      '<div class="im-checklist"><div class="im-step'+(st.t32?' is-done':'')+'"><span>'+(st.t32?'✓':'1.')+'</span><span>Thử gửi 128 bit ở Bus 32-bit (cần 4 chuyến).</span></div>'+
      '<div class="im-step'+(st.t64?' is-done':'')+'"><span>'+(st.t64?'✓':'2.')+'</span><span>Chuyển sang Bus 64-bit rồi gửi lại (chỉ 2 chuyến).</span></div></div></div>';
    box.querySelectorAll('[data-w]').forEach(function(b){b.addEventListener('click',function(){st.w=Number(b.getAttribute('data-w'));st.tr=0;st.fb='';draw();});});
    box.querySelectorAll('[data-bt]').forEach(function(b){b.addEventListener('click',function(){st.bt=b.getAttribute('data-bt');draw();});});
    box.querySelector('[data-run]').addEventListener('click',function(){
      st.tr=tot;
      if(st.w===32){st.t32=true;st.fb='Bus 32-bit cần 4 chuyến (4 × 32 bit = 128 bit). Chuyển sang 64-bit để so sánh.';}
      else{st.t64=true;st.fb='✓ Bus 64-bit chỉ cần 2 chuyến (2 × 64 bit = 128 bit) — nhanh gấp đôi 32-bit.';}
      draw();
    });
  }
  draw();
};

MD['port-vs-slot']=function(box,ctx){
  var DEVS=[
    {id:'printer',lb:'Máy in bill',tg:'port',ok:'✓ Máy in cắm vào Cổng USB phía sau thùng máy — Plug and Play tự nhận.',er:'Chưa khớp. Máy in là thiết bị ngoại vi, không thể lắp vào khe bên trong bo mạch.'},
    {id:'wifi',lb:'Card Wi-Fi',tg:'slot',ok:'✓ Card Wi-Fi gắn vào Khe mở rộng (Expansion slot) trên bo mạch chủ — Plug and Play.',er:'Chưa khớp. Card mở rộng (adapter card) phải gắn vào khe bên trong bo mạch chủ.'},
    {id:'monitor',lb:'Màn hình',tg:'port',ok:'✓ Màn hình cắm dây vào Cổng HDMI ở mặt sau thùng máy — Plug and Play tự nhận.',er:'Chưa khớp. Màn hình nằm ngoài thùng máy, cắm dây vào Cổng (Port) mặt sau.'}
  ];
  var st={sel:null,pl:ctx.solved?{printer:true,wifi:true,monitor:true}:{},fb:ctx.solved?{ok:true,tx:'✓ Đã cắm đúng cả 3 thiết bị — Plug and Play sẵn sàng.'}:null,ok:Boolean(ctx.solved)};
  function put(z){
    if(!st.sel){st.fb={ok:false,tx:'Hãy chạm chọn 1 món đồ ở hàng trên trước, rồi chạm vị trí cắm.'};draw();return;}
    var dev=DEVS.find(function(d){return d.id===st.sel;});
    if(dev.tg===z){st.pl[dev.id]=true;st.sel=null;st.fb={ok:true,tx:dev.ok};}else{st.fb={ok:false,tx:dev.er};}
    draw();
  }
  function svg(){
    var p=Boolean(st.pl.printer),m=Boolean(st.pl.monitor),w=Boolean(st.pl.wifi);
    return wrap('Hai vùng cắm: Cổng ngoài ở mặt sau thùng máy và Khe mở rộng trên bo mạch chủ',
      '<g data-zone="port" style="cursor:pointer">'+RS(12,14,158,158,12,CD,(p&&m)?G:B,2)+T(91,32,'Mặt sau vỏ máy','is',9.2,'middle')+T(91,46,'Cổng ngoài (Port)','it',10.8,'middle',(p&&m)?G:B)+
      R(26,62,42,18,3,BG,p?G:K,1.7)+R(31,67,32,5,1,p?G:MU)+T(47,92,'USB','im',8.5,'middle',p?G:MU)+
      (p?L(68,71,100,71,G,2.4)+'<g transform="translate(100,48) scale(.65)">'+icoPrinter(0,0)+'</g>'+T(120,92,'✓ Máy in','it',8.5,'middle',G):R(98,60,58,22,6,BG,BD,1.2,' stroke-dasharray="4 3"')+T(127,74,'Trống','is',8.8,'middle'))+
      '<polygon points="26,112 68,112 68,122 62,128 32,128 26,122" fill="'+BG+'" stroke="'+(m?G:K)+'" stroke-width="1.7"/>'+L(34,120,60,120,m?G:MU,2)+T(47,142,'HDMI','im',8.5,'middle',m?G:MU)+
      (m?L(68,120,98,120,G,2.4)+'<g transform="translate(98,100) scale(.65)">'+icoMonitor(0,0,G)+'</g>'+T(118,146,'✓ Màn hình','it',8.5,'middle',G):R(98,110,58,22,6,BG,BD,1.2,' stroke-dasharray="4 3"')+T(127,124,'Trống','is',8.8,'middle'))+'</g>'+
      '<g data-zone="slot" style="cursor:pointer">'+RS(188,14,160,158,12,GS,w?G:MU,2)+T(268,32,'Bên trong bo mạch','is',9.2,'middle')+T(268,46,'Khe mở rộng (Slot)','it',10.8,'middle',G)+
      R(206,114,124,13,3,BG,w?G:K,1.7)+L(246,114,246,127,K,2)+
      (w?RS(216,66,98,46,6,CD,G,2)+icoChip(246,76,22)+L(314,66,314,116,K,2.4)+P('M324 72q6-6 12 0M327 77q4-4 7 0',G,1.8)+T(268,148,'✓ Card Wi-Fi · Plug & Play','it',9,'middle',G):R(218,68,100,38,8,BG,BD,1.3,' stroke-dasharray="4 3"')+T(268,91,'Khe cắm đang trống','is',9,'middle'))+'</g>',184,'dgp1');
  }
  function draw(){
    var dn=DEVS.filter(function(d){return Boolean(st.pl[d.id]);}).length;
    if(dn===DEVS.length&&!st.ok){st.ok=true;ctx.onSolved();}
    box.innerHTML='<div class="im-wrap"><div class="im-stage">'+svg()+'</div><div class="im-controls">'+
      '<p class="im-ctrl-label">1. Chọn thiết bị của Minh ('+dn+'/3 đã cắm)</p><div class="im-pills">'+
      DEVS.map(function(d){var k=Boolean(st.pl[d.id]),a=st.sel===d.id;return '<button type="button" class="im-pill'+(k?' is-good':(a?' is-active':''))+'" data-dev="'+d.id+'"'+(k?' disabled':'')+'>'+(k?'✓ ':'')+d.lb+'</button>';}).join('')+'</div>'+
      '<p class="im-ctrl-label">2. Chạm nơi cắm phù hợp</p><div class="im-pills">'+
      '<button type="button" class="im-btn" style="flex:1" data-put="port">Cổng ngoài (Port)</button>'+
      '<button type="button" class="im-btn" style="flex:1" data-put="slot">Khe trong (Slot)</button></div></div>'+
      (st.fb?'<div class="im-feedback '+(st.fb.ok?'is-ok':'is-err')+'">'+st.fb.tx+'</div>':'')+'</div>';
    box.querySelectorAll('[data-dev]').forEach(function(b){b.addEventListener('click',function(){var id=b.getAttribute('data-dev');st.sel=st.sel===id?null:id;draw();});});
    box.querySelectorAll('[data-put],[data-zone]').forEach(function(b){b.addEventListener('click',function(){put(b.getAttribute('data-put')||b.getAttribute('data-zone'));});});
  }
  draw();
};
})();
