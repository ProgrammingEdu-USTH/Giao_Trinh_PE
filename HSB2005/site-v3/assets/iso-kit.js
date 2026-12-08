/* Tổng quan CNTT (HSB2005) v3 — Browser Isometric CAD Kit (adapted from wheresryan22/anatomy) */
(function(){
'use strict';
var RAD=Math.PI/180,UNIT=Math.sqrt(1.6);

function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function f1(v){var t=(Math.round(v*10)/10).toFixed(1).replace(/\.0$/,'');return t==='-0'?'0':t;}
function f3(v){return Math.round(v*1000)/1000;}
function pathOf(pts,closed){if(!pts||!pts.length)return '';return pts.map(function(p,i){return(i?'L':'M')+f1(p[0])+' '+f1(p[1]);}).join('')+(closed?'Z':'');}

function proj(opts){
  opts=opts||{};
  var az=(opts.azimuth!=null?opts.azimuth:45)*RAD;
  var el=(opts.elevation!=null?opts.elevation:30)*RAD;
  var ox=opts.origin?opts.origin[0]:(opts.ox!=null?opts.ox:180);
  var oy=opts.origin?opts.origin[1]:(opts.oy!=null?opts.oy:115);
  var sc=opts.scale!=null?opts.scale:1;
  var sinA=Math.sin(az),cosA=Math.cos(az),sinE=Math.sin(el),cosE=Math.cos(el),k=sc*UNIT;
  var P={
    azimuth:az/RAD,elevation:el/RAD,origin:[ox,oy],scale:sc,sinA:sinA,cosA:cosA,sinE:sinE,cosE:cosE,k:k,
    pt:function(x,y,z){
      if(Array.isArray(x)){z=x[2];y=x[1];x=x[0];}
      z=z||0;
      return[ox+(x*sinA-y*cosA)*k,oy+((x*cosA+y*sinA)*sinE-z*cosE)*k];
    },
    depth:function(x,y,z){
      if(Array.isArray(x)){z=x[2];y=x[1];x=x[0];}
      z=z||0;
      return(x*cosA+y*sinA)*cosE+z*sinE;
    },
    fit:function(pts3d,w,h,pad){
      pad=pad!=null?pad:20;
      var u=proj({azimuth:P.azimuth,elevation:P.elevation,origin:[0,0],scale:1});
      var xs=[],ys=[];
      pts3d.forEach(function(p){var q=u.pt(p[0],p[1],p[2]||0);xs.push(q[0]);ys.push(q[1]);});
      var l=Math.min.apply(null,xs),r=Math.max.apply(null,xs),t=Math.min.apply(null,ys),b=Math.max.apply(null,ys);
      var spanX=Math.max(1e-3,r-l),spanY=Math.max(1e-3,b-t);
      var s=Math.min((w-pad*2)/spanX,(h-pad*2)/spanY);
      return proj({azimuth:P.azimuth,elevation:P.elevation,origin:[w/2-((l+r)/2)*s,h/2-((t+b)/2)*s],scale:s});
    },
    topMatrix:function(x,y,z,along){
      var o=P.pt(x,y,z),px=P.pt(x+1,y,z),py=P.pt(x,y+1,z);
      var ux=px[0]-o[0],uy=px[1]-o[1],vx=py[0]-o[0],vy=py[1]-o[1];
      return along==='y'?'matrix('+f3(-vx)+' '+f3(-vy)+' '+f3(ux)+' '+f3(uy)+' '+f3(o[0])+' '+f3(o[1])+')'
        :'matrix('+f3(ux)+' '+f3(uy)+' '+f3(vx)+' '+f3(vy)+' '+f3(o[0])+' '+f3(o[1])+')';
    }
  };
  return P;
}

function toneAttr(tone){
  if(tone==='ok'||tone==='green')return 'ok';
  if(tone==='err'||tone==='red')return 'err';
  if(tone==='blue'||tone==='active')return 'blue';
  if(tone==='lit'||tone==='hi'||tone==='mid'||tone==='lo'||tone==='faint')return tone;
  return 'mid';
}
function extraAttr(o){
  if(!o)return '';
  var out='';
  if(o.id)out+=' id="'+esc(o.id)+'"';
  if(o.cls)out+=' class="'+esc(o.cls)+'"';
  if(o.data){Object.keys(o.data).forEach(function(k){out+=' data-'+esc(k)+'="'+esc(o.data[k])+'"';});}
  if(o.cursor)out+=' style="cursor:pointer"';
  return out;
}

function screw(P,x,y,z,r){
  r=r||1.6;
  var c=P.pt(x,y,z),rx=Math.max(1.2,r*P.k*0.62),ry=rx*Math.max(0.45,P.sinE);
  return '<g class="iso-screw"><ellipse cx="'+f1(c[0])+'" cy="'+f1(c[1])+'" rx="'+f1(rx)+'" ry="'+f1(ry)+'" class="iso-screw-ring"/>'+
    '<line x1="'+f1(c[0]-rx*0.55)+'" y1="'+f1(c[1])+'" x2="'+f1(c[0]+rx*0.55)+'" y2="'+f1(c[1])+'" class="iso-screw-slot"/></g>';
}

function faceText(P,x,y,z,txt,opts){
  opts=opts||{};
  var p=P.pt(x,y,z),tn=toneAttr(opts.tone||'hi'),sz=opts.size||9.5,anc=opts.anchor||'middle';
  if(opts.skew){
    return '<text class="iso-face-text" data-tone="'+tn+'" transform="'+P.topMatrix(x,y,z,opts.along)+'" font-size="'+sz+'" text-anchor="'+anc+'">'+esc(txt)+'</text>';
  }
  return '<text class="iso-label" data-tone="'+tn+'" x="'+f1(p[0])+'" y="'+f1(p[1])+'" font-size="'+sz+'" text-anchor="'+anc+'">'+esc(txt)+'</text>';
}

/* Isometric Box with 4-tone face shading, optional bevel, groove, screws, topLabel */
function box(P,x,y,z,w,d,h,opts){
  opts=opts||{};
  var tn=toneAttr(opts.tone||'mid');
  var t0=P.pt(x,y,z+h),t1=P.pt(x+w,y,z+h),t2=P.pt(x+w,y+d,z+h),t3=P.pt(x,y+d,z+h);
  var b1=P.pt(x+w,y,z),b2=P.pt(x+w,y+d,z),b3=P.pt(x,y+d,z);
  var topD=pathOf([t0,t1,t2,t3],true);
  var leftD=h>0?pathOf([t3,t2,b2,b3],true):'';
  var rightD=h>0?pathOf([t1,t2,b2,b1],true):'';
  var outD=h>0?pathOf([t0,t1,b1,b2,b3,t3],true):topD;
  var creaseD=h>0?pathOf([t3,t2,t1])+pathOf([t2,b2]):'';
  var parts=[];
  if(opts.halo){parts.push('<path class="iso-halo" d="'+outD+'"/>');}
  if(h>0){
    parts.push('<path class="iso-face-l" d="'+leftD+'"/>');
    parts.push('<path class="iso-face-r" d="'+rightD+'"/>');
  }
  parts.push('<path class="iso-face-t" d="'+topD+'"/>');
  if(opts.bevel&&w>4&&d>4){
    var bv=typeof opts.bevel==='number'?opts.bevel:Math.min(w,d)*0.1;
    var i0=P.pt(x+bv,y+bv,z+h),i1=P.pt(x+w-bv,y+bv,z+h),i2=P.pt(x+w-bv,y+d-bv,z+h),i3=P.pt(x+bv,y+d-bv,z+h);
    parts.push('<path class="iso-line iso-bevel" data-tone="faint" d="'+pathOf([i0,i1,i2,i3],true)+'"/>');
  }
  if(opts.groove&&h>2){
    var gz=z+(typeof opts.groove==='number'?opts.groove:h*0.5);
    var g1=P.pt(x+w,y,gz),g2=P.pt(x+w,y+d,gz),g3=P.pt(x,y+d,gz);
    parts.push('<path class="iso-line" data-tone="lo" d="'+pathOf([g3,g2,g1])+'"/>');
  }
  if(creaseD&&opts.crease!==false)parts.push('<path class="iso-line iso-crease" data-tone="lo" d="'+creaseD+'"/>');
  parts.push('<path class="iso-line iso-edge" data-tone="'+tn+'" d="'+outD+'"/>');
  if(opts.screws&&w>=8&&d>=8){
    var ins=Math.min(3.5,Math.min(w,d)*0.16);
    parts.push(screw(P,x+ins,y+ins,z+h)+screw(P,x+w-ins,y+ins,z+h)+screw(P,x+ins,y+d-ins,z+h)+screw(P,x+w-ins,y+d-ins,z+h));
  }
  if(opts.topLabel){
    parts.push(faceText(P,x+w/2,y+d/2,z+h,opts.topLabel,{size:opts.labelSize||8.8,tone:opts.labelTone||(tn==='ok'||tn==='err'||tn==='blue'?tn:'hi')}));
  }
  return '<g class="iso-solid iso-tone-'+tn+(opts.cls?' '+esc(opts.cls):'')+'"'+extraAttr({id:opts.id,data:opts.data,cursor:opts.cursor})+'>'+parts.join('')+'</g>';
}

/* Isometric Cylinder / Drum / Knob with 4-shade cylindrical facets + optional rings/knurl */
function cyl(P,cx,cy,z,r,h,opts){
  opts=opts||{};
  var tn=toneAttr(opts.tone||'mid'),steps=opts.steps||24;
  var topPts=[],botPts=[];
  for(var i=0;i<steps;i++){
    var a=(i/steps)*Math.PI*2;
    topPts.push(P.pt(cx+r*Math.cos(a),cy+r*Math.sin(a),z+h));
    botPts.push(P.pt(cx+r*Math.cos(a),cy+r*Math.sin(a),z));
  }
  var vx=P.cosA,vy=P.sinA,lx=-P.sinA,ly=P.cosA;
  var sideFacets=[],visIdx=[];
  if(h>0){
    for(var j=0;j<steps;j++){
      var aMid=((j+0.5)/steps)*Math.PI*2,nx=Math.cos(aMid),ny=Math.sin(aMid);
      if(nx*vx+ny*vy<=1e-6)continue;
      visIdx.push(j);
      var lit=(nx*lx+ny*ly+1)/2,sh=Math.min(3,Math.max(0,Math.floor(lit*4)));
      var nxt=(j+1)%steps;
      sideFacets.push('<path class="iso-cshade-'+sh+'" d="'+pathOf([topPts[j],topPts[nxt],botPts[nxt],botPts[j]],true)+'"/>');
    }
  }
  var parts=[];
  if(sideFacets.length)parts.push(sideFacets.join(''));
  if(opts.knurl&&h>0){
    var kn=typeof opts.knurl==='number'?opts.knurl:14;
    for(var k=0;k<kn;k++){
      var ka=(k/kn)*Math.PI*2,knx=Math.cos(ka),kny=Math.sin(ka);
      if(knx*vx+kny*vy<0.15)continue;
      parts.push('<path class="iso-line" data-tone="lo" d="'+pathOf([P.pt(cx+r*knx,cy+r*kny,z+h*0.12),P.pt(cx+r*knx,cy+r*kny,z+h*0.88)])+'"/>');
    }
  }
  parts.push('<path class="iso-face-t" d="'+pathOf(topPts,true)+'"/>');
  if(opts.rings){
    var rc=typeof opts.rings==='number'?opts.rings:2;
    for(var ri=1;ri<=rc;ri++){
      var rr=r*(ri/(rc+1)),rp=[];
      for(var s=0;s<steps;s++){var ra=(s/steps)*Math.PI*2;rp.push(P.pt(cx+rr*Math.cos(ra),cy+rr*Math.sin(ra),z+h));}
      parts.push('<path class="iso-line" data-tone="lo" d="'+pathOf(rp,true)+'"/>');
    }
  }
  parts.push('<path class="iso-line iso-edge" data-tone="'+tn+'" d="'+pathOf(topPts,true)+'"/>');
  if(h>0&&visIdx.length){
    var sAt=0;
    for(var p=1;p<visIdx.length;p++){if(visIdx[p]!==visIdx[p-1]+1){sAt=p;break;}}
    var first=visIdx[sAt],last=(first+visIdx.length)%steps,arc=[];
    for(var m=0;m<=visIdx.length;m++)arc.push(botPts[(first+m)%steps]);
    parts.push('<path class="iso-line iso-edge" data-tone="'+tn+'" d="'+pathOf(arc)+pathOf([topPts[first],botPts[first]])+pathOf([topPts[last],botPts[last]])+'"/>');
  }
  if(opts.topLabel)parts.push(faceText(P,cx,cy,z+h,opts.topLabel,{size:opts.labelSize||8.5,tone:tn==='ok'||tn==='err'||tn==='blue'?tn:'hi'}));
  return '<g class="iso-solid iso-tone-'+tn+(opts.cls?' '+esc(opts.cls):'')+'"'+extraAttr({id:opts.id,data:opts.data,cursor:opts.cursor})+'>'+parts.join('')+'</g>';
}

function flat(P,pts3d,opts){
  opts=opts||{};
  var d=pathOf(pts3d.map(function(p){return P.pt(p[0],p[1],p[2]||0);}),true);
  var tn=toneAttr(opts.tone||'lo');
  var op=opts.opacity!=null?' fill-opacity="'+opts.opacity+'"':'';
  return '<path class="iso-flat iso-tone-'+tn+(opts.cls?' '+esc(opts.cls):'')+'" data-tone="'+tn+'" d="'+d+'"'+op+extraAttr({id:opts.id,data:opts.data,cursor:opts.cursor})+'/>';
}

function line(P,a3,b3,opts){
  opts=opts||{};
  var d=pathOf([P.pt(a3[0],a3[1],a3[2]||0),P.pt(b3[0],b3[1],b3[2]||0)]);
  var tn=toneAttr(opts.tone||'mid');
  return '<path class="iso-line'+(opts.cls?' '+esc(opts.cls):'')+'" data-tone="'+tn+'"'+(opts.dashed?' data-dashed=""':'')+(opts.dotted?' data-dotted=""':'')+(opts.flow?' data-flow=""':'')+(opts.width?' style="stroke-width:'+opts.width+'"':'')+' d="'+d+'"/>';
}

/* Wire with mandatory terminal dots (lines resolve rule) */
function wire(P,pts3d,opts){
  opts=opts||{};
  if(!pts3d||pts3d.length<2)return '';
  var flatPts=pts3d.map(function(p){return P.pt(p[0],p[1],p[2]||0);});
  var tn=toneAttr(opts.tone||'mid'),r=opts.dotR||2.1,ends=opts.ends||'both';
  var a=flatPts[0],b=flatPts[flatPts.length-1];
  return '<g class="iso-wire" data-tone="'+tn+'">'+
    '<path class="iso-line" data-tone="'+tn+'"'+(opts.dashed?' data-dashed=""':'')+(opts.flow?' data-flow=""':'')+(opts.width?' style="stroke-width:'+opts.width+'"':'')+' d="'+pathOf(flatPts)+'"/>'+
    (ends==='both'||ends==='from'?'<circle class="iso-wire-end" cx="'+f1(a[0])+'" cy="'+f1(a[1])+'" r="'+r+'"/>':'')+
    (ends==='both'||ends==='to'?'<circle class="iso-wire-end" cx="'+f1(b[0])+'" cy="'+f1(b[1])+'" r="'+r+'"/>':'')+
  '</g>';
}

function ticks(P,x,y,z,len,n,opts){
  opts=opts||{};
  var axis=opts.axis||'x',size=opts.size||2.8,every=opts.every||5,tn=toneAttr(opts.tone||'mid');
  var minD=[],majD=[];
  for(var i=0;i<=n;i++){
    var t=(i/n)*len,big=(i%every===0),tl=big?size*1.65:size;
    var a=axis==='x'?P.pt(x+t,y,z):P.pt(x,y+t,z);
    var b=axis==='x'?P.pt(x+t,y+tl,z):P.pt(x+tl,y+t,z);
    (big?majD:minD).push(pathOf([a,b]));
  }
  return '<g class="iso-ticks"><path class="iso-line" data-tone="lo" d="'+minD.join('')+'"/><path class="iso-line" data-tone="'+tn+'" d="'+majD.join('')+'"/></g>';
}

function dial(P,cx,cy,z,r,val01,opts){
  opts=opts||{};
  var v=Math.max(0,Math.min(1,val01==null?0.5:val01)),tn=toneAttr(opts.tone||'ok'),n=opts.ticks||12;
  var rim=[],tks=[];
  for(var i=0;i<24;i++){var a=(i/24)*Math.PI*2;rim.push(P.pt(cx+r*Math.cos(a),cy+r*Math.sin(a),z));}
  for(var j=0;j<=n;j++){
    var ta=(-135+(j/n)*270)*RAD,inR=(j%3===0)?r*0.68:r*0.8;
    tks.push(pathOf([P.pt(cx+Math.sin(ta)*inR,cy-Math.cos(ta)*inR,z),P.pt(cx+Math.sin(ta)*r*0.95,cy-Math.cos(ta)*r*0.95,z)]));
  }
  var na=(-135+v*270)*RAD,c=P.pt(cx,cy,z),tip=P.pt(cx+Math.sin(na)*r*0.72,cy-Math.cos(na)*r*0.72,z);
  return '<g class="iso-dial"><path class="iso-face-t" d="'+pathOf(rim,true)+'"/><path class="iso-line" data-tone="mid" d="'+pathOf(rim,true)+'"/>'+
    '<path class="iso-line" data-tone="lo" d="'+tks.join('')+'"/>'+
    '<path class="iso-line" data-tone="'+tn+'" style="stroke-width:1.8" d="'+pathOf([c,tip])+'"/>'+
    '<circle cx="'+f1(c[0])+'" cy="'+f1(c[1])+'" r="2.1" class="iso-wire-end" data-tone="'+tn+'"/>'+
    (opts.label?faceText(P,cx,cy+r*0.45,z,opts.label,{size:7.6,tone:'mid'}):'')+'</g>';
}

function sortPaint(items){
  return(items||[]).slice().sort(function(a,b){return(a.d||0)-(b.d||0);}).map(function(x){return x.svg||'';}).join('');
}

function plate(o){
  o=o||{};
  var vb=o.viewBox||'0 0 360 212',aria=esc(o.ariaLabel||o.title||'Mô hình tương tác');
  return '<div class="im-wrap"><div class="ana-plate">'+
    '<div class="ana-head"><span class="ana-fig">'+esc(o.fig||'Fig 01')+'</span><span class="ana-title">'+esc(o.title||'')+'</span></div>'+
    '<div class="ana-stage"><svg xmlns="http://www.w3.org/2000/svg" class="iso-svg" viewBox="'+esc(vb)+'" role="img" aria-label="'+aria+'">'+(o.svg||'')+'</svg></div>'+
    '<div class="ana-foot"><span class="ana-hint">'+esc(o.hint||'')+'</span><span class="ana-readout" data-readout>'+(o.readout!=null?esc(o.readout):'')+'</span></div>'+
  '</div>'+(o.controlsHtml||'')+(o.feedbackHtml||'')+(o.checklistHtml||'')+'</div>';
}

window.ISO={proj:proj,box:box,cyl:cyl,flat:flat,line:line,wire:wire,ticks:ticks,dial:dial,screw:screw,faceText:faceText,sortPaint:sortPaint,plate:plate,esc:esc,pathOf:pathOf};
})();
