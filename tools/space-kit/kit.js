/* Space kit (16 Nov 2026; redrawn 30 Nov 2026): the Sun, the Earth, the Moon, stars and galaxies for the space animations.
   (The other planets are drawn by the planet kit, tools/planet-kit/kit.js.)
   Master copy: tools/space-kit/kit.js. Never edit the copy inside a page: edit this file, then run
     python3 tools/space-kit.py                  (refreshes every page that has the block)
     python3 tools/space-kit.py new-page.html    (adds the block to a new page in animations/)
   See tools/ANIMATION-STYLE.md, "The space kit".
   Every function returns SVG markup (a string) in the caller's own units, so a page can put it in any group.
   Colours are fixed, not theme tokens: space stays dark in both themes, like the dark window of star-life-cycle.html.
   Directions are given in picture terms: [right, down, towards the viewer]. */
var SK=(function(){
  'use strict';
  var uid=0, D2R=Math.PI/180, TAU=Math.PI*2;
  function f(n){ return String(Math.round(n*10)/10); }
  function nid(p){ return 'sk-'+p+(uid++); }
  function dot(a,b){ return a[0]*b[0]+a[1]*b[1]+a[2]*b[2]; }
  function cross(a,b){ return [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]]; }
  function norm(a){ var l=Math.sqrt(dot(a,a))||1; return [a[0]/l,a[1]/l,a[2]/l]; }
  function hash(n){ var x=Math.sin(n*127.1+311.7)*43758.5453; return x-Math.floor(x); }
  function poly(pts){ return 'M'+pts.map(function(p){ return f(p[0])+' '+f(p[1]); }).join(' L')+' Z'; }
  function circle(x,y,r,rest){ return '<circle cx="'+f(x)+'" cy="'+f(y)+'" r="'+f(r)+'" '+rest+'/>'; }

  // ---------- a dark window with fixed stars ----------
  // o.rx corner radius, o.seed, o.n number of stars (default about one per 2600 square units).
  // The first thing in the markup is always the dark <rect>, so a page can take it off (zoom-out.html does).
  var STARCOL=['#ffffff','#ffffff','#ffffff','#ffffff','#ffffff','#ffffff','#ffffff','#ffe9c4','#ffd3ad','#cfe0ff'];
  function sky(x,y,w,h,o){
    o=o||{};
    var rx=(o.rx==null?10:o.rx), sd=o.seed||1, g=nid('sky');
    var box=' x="'+f(x)+'" y="'+f(y)+'" width="'+f(w)+'" height="'+f(h)+'" rx="'+rx+'"';
    var s='<rect'+box+' fill="#070b16"/>';
    // a faint blue glow across part of the window, so space is not flat black
    s+='<defs><radialGradient id="'+g+'" gradientUnits="userSpaceOnUse" cx="'+f(x+w*(0.2+0.6*hash(sd+71)))+'" cy="'+f(y+h*(0.15+0.7*hash(sd+72)))+'" r="'+f(Math.max(w,h)*0.62)+'">'
      +'<stop offset="0" stop-color="#1b2c5c" stop-opacity=".42"/><stop offset=".55" stop-color="#15224a" stop-opacity=".16"/><stop offset="1" stop-color="#15224a" stop-opacity="0"/></radialGradient></defs><rect'+box+' fill="url(#'+g+')"/>';
    var n=o.n==null?Math.round(w*h/2600):o.n;
    for(var i=0;i<n;i++){
      var a=hash(i*3+sd), b=hash(i*3+sd+1), c=hash(i*3+sd+2), col=STARCOL[Math.floor(hash(i*3+sd+0.5)*10)%10];
      var sx=x+4+a*(w-8), sy=y+4+b*(h-8), sr=0.5+c*1.1;
      if(c>0.9) s+='<path d="M'+f(sx-sr*2.8)+' '+f(sy)+' H'+f(sx+sr*2.8)+' M'+f(sx)+' '+f(sy-sr*2.8)+' V'+f(sy+sr*2.8)+'" stroke="'+col+'" stroke-width=".6" stroke-linecap="round" opacity=".3"/>';      // the brightest few twinkle
      s+=circle(sx,sy,sr,'fill="'+col+'" opacity="'+(0.25+0.6*c).toFixed(2)+'"');
    }
    return s;
  }

  // ---------- text on a dark window: light with a dark edge ----------
  // o.a anchor (start|middle|end), o.fs size (default 13), o.w weight, o.col colour
  function txt(x,y,s,o){
    o=o||{};
    return '<text x="'+f(x)+'" y="'+f(y)+'" text-anchor="'+(o.a||'start')+'" font-size="'+(o.fs||13)+'"'+(o.w?' font-weight="'+o.w+'"':'')
      +' fill="'+(o.col||'#e8edf7')+'" paint-order="stroke" stroke="#070b16" stroke-width="3.5" stroke-linejoin="round" style="font-family:var(--font-mono,ui-monospace,monospace)">'+s+'</text>';
  }

  // ---------- the Sun ----------
  // o.glow glow radius as a multiple of r (default 2.1), o.clip id of a clipPath to keep the glow in a window.
  // A glowing ball: a white-hot middle going to orange at the edge, a mottled surface and a few sunspots (from r 14),
  // faint streamers in the glow (from r 9, when the glow is wide enough to hold them).
  function sun(x,y,r,o){
    o=o||{};
    var g=nid('sun'), k=o.glow==null?2.1:o.glow, i, a, s;
    s='<defs><radialGradient id="'+g+'a"><stop offset="0" stop-color="#fff3c4" stop-opacity=".9"/><stop offset="'+(0.9/k).toFixed(3)+'" stop-color="#ffd76a" stop-opacity=".62"/><stop offset="'+Math.min(0.98,1.25/k).toFixed(3)+'" stop-color="#ffb347" stop-opacity=".24"/><stop offset="1" stop-color="#ff8a1f" stop-opacity="0"/></radialGradient>'
      +'<radialGradient id="'+g+'b"><stop offset="0" stop-color="#fffdf0"/><stop offset=".42" stop-color="#ffe98a"/><stop offset=".78" stop-color="#ffc233"/><stop offset=".95" stop-color="#f79a12"/><stop offset="1" stop-color="#ee8208"/></radialGradient>'
      +'<clipPath id="'+g+'c"><circle cx="'+f(x)+'" cy="'+f(y)+'" r="'+f(r)+'"/></clipPath></defs>';
    s+='<g'+(o.clip?' clip-path="url(#'+o.clip+')"':'')+'>'+circle(x,y,r*k,'fill="url(#'+g+'a)"');
    if(r>=9 && k>=1.4){
      var st='', n=26;
      for(i=0;i<n;i++){
        a=TAU*i/n+0.5*hash(i+11); var len=r*(1.1+(k-1.1)*(0.25+0.6*hash(i+31))), w=0.035+0.04*hash(i+51);
        st+='M'+f(x+r*0.9*Math.cos(a-w))+' '+f(y+r*0.9*Math.sin(a-w))+' L'+f(x+len*Math.cos(a))+' '+f(y+len*Math.sin(a))+' L'+f(x+r*0.9*Math.cos(a+w))+' '+f(y+r*0.9*Math.sin(a+w))+' Z';
      }
      s+='<path d="'+st+'" fill="#ffe2a0" opacity=".14"/>';
    }
    s+=circle(x,y,r,'fill="url(#'+g+'b)"');
    if(r>=14){
      var lt='', dk='', m=r>=40?34:16;
      for(i=0;i<m;i++){
        var rho=r*0.92*Math.sqrt(hash(i*2+201)); a=TAU*hash(i*2+202);
        var q=circle(x+rho*Math.cos(a), y+rho*Math.sin(a), r*(0.05+0.09*hash(i+260)), '');
        if(i%2) lt+=q; else dk+=q;
      }
      s+='<g clip-path="url(#'+g+'c)"><g fill="#fffbe0" opacity=".22">'+lt+'</g><g fill="#f08a10" opacity=".14">'+dk+'</g>';
      if(r>=24) [[-0.34,-0.22,0.03],[-0.25,-0.17,0.018],[0.4,0.3,0.024]].forEach(function(p){
        s+=circle(x+r*p[0], y+r*p[1], r*p[2]*1.8, 'fill="#d9841a" opacity=".5"')+circle(x+r*p[0], y+r*p[1], r*p[2], 'fill="#8a4a0c" opacity=".75"');
      });
      s+='</g>';
    }
    return s+'</g>';
  }

  // ---------- sunlight: parallel arrows ----------
  // from (x,y), travelling at angle ang (degrees, 0 = to the right, 90 = down), n arrows gap apart, each len long
  function rays(x,y,ang,len,n,gap,o){
    o=o||{};
    var a=ang*Math.PI/180, ux=Math.cos(a), uy=Math.sin(a), px=-uy, py=ux, s='', col=o.col||'#ffd84a';
    for(var i=0;i<n;i++){
      var k=(i-(n-1)/2)*gap, x0=x+px*k, y0=y+py*k, x1=x0+ux*len, y1=y0+uy*len;
      s+='<line x1="'+f(x0)+'" y1="'+f(y0)+'" x2="'+f(x1)+'" y2="'+f(y1)+'" stroke="'+col+'" stroke-width="'+(o.w||2)+'" stroke-linecap="round" opacity="'+(o.op||0.85)+'"/>'
        +'<path d="M'+f(x1+ux*7)+' '+f(y1+uy*7)+' L'+f(x1-px*4)+' '+f(y1-py*4)+' L'+f(x1+px*4)+' '+f(y1+py*4)+' Z" fill="'+col+'" opacity="'+(o.op||0.85)+'"/>';
    }
    return s;
  }

  // ---------- day and night on any sphere ----------
  // S: direction to the Sun, [right, down, towards the viewer]. Returns the outline of the dark part, or null when it is all lit.
  function nightPts(x,y,r,S,N,ro){
    S=norm(S); N=N||48; ro=ro||r;
    var sd=Math.sqrt(S[0]*S[0]+S[1]*S[1]), pts=[], i, t;
    if(sd<1e-6){
      if(S[2]>0) return null;
      for(i=0;i<2*N;i++){ t=Math.PI*i/N; pts.push([x+ro*Math.cos(t), y+ro*Math.sin(t)]); }
      return pts;
    }
    var d=[S[0]/sd,S[1]/sd], e=[-d[1],d[0]], k=S[2];
    for(i=0;i<=N;i++){ t=Math.PI*i/N; pts.push([x+r*(Math.cos(t)*e[0]-Math.sin(t)*k*d[0]), y+r*(Math.cos(t)*e[1]-Math.sin(t)*k*d[1])]); }   // the terminator
    for(i=(ro>r?0:1);i<=(ro>r?N:N-1);i++){ t=Math.PI*i/N; pts.push([x+ro*(-Math.cos(t)*e[0]-Math.sin(t)*d[0]), y+ro*(-Math.cos(t)*e[1]-Math.sin(t)*d[1])]); }   // the dark edge
    return pts;
  }
  // o.fill, o.op; o.soft: blur the line between day and night by this fraction of r (draw it inside a clip to the disc)
  function shade(x,y,r,S,o){
    o=o||{};
    var soft=o.soft&&r>=10?o.soft:0, pts=nightPts(x,y,r,S,48,soft?r*1.35:r), defs='', fl='';
    if(!pts) return '';
    if(soft){ var id=nid('blur'); fl=' filter="url(#'+id+')"'; defs='<defs><filter id="'+id+'" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="'+f(r*soft)+'"/></filter></defs>'; }
    return defs+'<path d="'+poly(pts)+'" fill="'+(o.fill||'#04060c')+'" opacity="'+(o.op==null?0.8:o.op)+'"'+fl+'/>';
  }
  // a smooth closed curve through points (Catmull-Rom)
  function smooth(P){
    var n=P.length, d='M'+f(P[0][0])+' '+f(P[0][1]);
    for(var i=0;i<n;i++){
      var p0=P[(i-1+n)%n], p1=P[i], p2=P[(i+1)%n], p3=P[(i+2)%n];
      d+=' C'+f(p1[0]+(p2[0]-p0[0])/6)+' '+f(p1[1]+(p2[1]-p0[1])/6)+' '+f(p2[0]-(p3[0]-p1[0])/6)+' '+f(p2[1]-(p3[1]-p1[1])/6)+' '+f(p2[0])+' '+f(p2[1]);
    }
    return d+' Z';
  }
  // a gradient centre moved towards the Sun, so the bright side of a ball faces the light
  function litCentre(S,dflt){
    if(!S) return dflt;
    var n=norm(S), k=0.3*(1-Math.max(0,n[2])*0.5);
    return [0.5+k*n[0], 0.5+k*n[1]];
  }

  // ---------- the Moon ----------
  // S: direction to the Sun from the Moon, in picture terms. o.night darkness of the unlit part (default .93),
  // o.rim draw a faint edge so a new moon can still be found (default true).
  // The face is the near side seen from the Earth (north up): the dark seas (maria) where they really are, craters
  // drawn on the ball (squashed near the edge) and shadowed on the side the light comes from, Tycho's bright rays
  // at full moon, a soft line between day and night.
  // Maria: [longitude, latitude, angular radius, seed] in degrees (east = right).
  var MARIA=[[-16,34,16,1],[-4,24,9,2],[17,27,10,3],[28,12,10,4],[38,4,9,5],[59,17,7,6],[52,-5,8,7],[34,-15,6,8],[-16,-20,10,9],[-38,-24,6,10],
    [-56,22,13,11],[-48,4,13,12],[-62,38,9,13],[-34,12,10,14],[-28,-6,8,15],[-62,-6,9,16],[-12,56,5,17],[8,57,5,18],[-30,52,6,19],[4,6,5,20]];
  // Craters: [longitude, latitude, angular radius, bright], bright = a young crater with a light floor (Tycho, Copernicus, Aristarchus, Kepler)
  var MCRAT=[[-11,-43,3.3,1],[-20,10,3.2,1],[-47,24,1.5,1],[-38,8,1.6,1],[-2,-60,5,0],[20,-50,4.5,0],[40,-30,3.5,0],[-5,-30,3,0],[60,-40,4,0],
    [-60,-10,3.5,0],[10,-20,3,0],[45,40,3.5,0],[-10,50,3.2,0],[70,5,4,0],[-75,-30,4,0],[25,-65,4,0],[-35,-50,3.5,0],[8,72,4,0],[-50,60,3.5,0],[65,-55,3.5,0]];
  function mPt(lon,lat){ var l=lon*Math.PI/180, p=lat*Math.PI/180; return [Math.cos(p)*Math.sin(l), -Math.sin(p), Math.cos(p)*Math.cos(l)]; }
  // a point a great-circle angle rho from the centre C, in direction t (east, then north)
  function mOff(lon,lat,rho,t){
    var l=lon*Math.PI/180, p=lat*Math.PI/180, C=mPt(lon,lat), E=[Math.cos(l),0,-Math.sin(l)], N=[-Math.sin(p)*Math.sin(l),-Math.cos(p),-Math.sin(p)*Math.cos(l)];
    var cr=Math.cos(rho), sr=Math.sin(rho), ct=Math.cos(t), st=Math.sin(t);
    return [C[0]*cr+(E[0]*ct+N[0]*st)*sr, C[1]*cr+(E[1]*ct+N[1]*st)*sr, C[2]*cr+(E[2]*ct+N[2]*st)*sr];
  }
  function moon(x,y,r,S,o){
    o=o||{};
    var g=nid('moon'), Sn=norm(S), lc=litCentre(S,[.42,.4]);
    var s='<defs><radialGradient id="'+g+'g" cx="'+lc[0].toFixed(3)+'" cy="'+lc[1].toFixed(3)+'" r=".75"><stop offset="0" stop-color="#f4f1e8"/><stop offset=".55" stop-color="#dcd7cb"/><stop offset="1" stop-color="#aaa598"/></radialGradient>'
      +'<radialGradient id="'+g+'l" cx=".5" cy=".5" r=".5"><stop offset=".7" stop-color="#5e5a52" stop-opacity="0"/><stop offset="1" stop-color="#5e5a52" stop-opacity=".28"/></radialGradient>'
      +'<clipPath id="'+g+'c"><circle cx="'+f(x)+'" cy="'+f(y)+'" r="'+f(r)+'"/></clipPath></defs>';
    s+='<circle cx="'+f(x)+'" cy="'+f(y)+'" r="'+f(r)+'" fill="url(#'+g+'g)"/><g clip-path="url(#'+g+'c)">';
    if(r>=4){
      // the seas: soft dark patches with wobbly edges, foreshortened towards the edge
      var sea='';
      MARIA.forEach(function(m){
        var pts=[], n=r>=20?18:10;
        for(var i=0;i<n;i++){
          var t=2*Math.PI*i/n, w=1+0.13*Math.sin(t*3+m[3])+0.07*(hash(m[3]*17+i)-0.5)*2, P=mOff(m[0],m[1],m[2]*w*Math.PI/180,t);
          if(P[2]<0){ var L=Math.sqrt(P[0]*P[0]+P[1]*P[1])||1; P=[P[0]/L,P[1]/L,0]; }
          pts.push([x+r*P[0], y+r*P[1]]);
        }
        sea+='<path d="'+smooth(pts)+'"/>';
      });
      var sb='';
      if(r>=20){ sb=nid('sea'); s+='<defs><filter id="'+sb+'" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="'+f(r*0.012)+'"/></filter></defs>'; }
      s+='<g fill="#8d8b86" opacity=".55"'+(sb?' filter="url(#'+sb+')"':'')+'>'+sea+'</g>';
    }
    if(r>=8){
      // craters: a darker bowl, the lit far wall, a light rim; the shadow falls on the side towards the Sun
      var sx=Sn[0], sy=Sn[1], small=r<30;
      MCRAT.forEach(function(c,i){
        if(small && !c[3] && i%2) return;
        var C=mPt(c[0],c[1]); if(C[2]<0.08) return;
        var q=[x+r*C[0], y+r*C[1]], R=r*Math.sin(c[2]*Math.PI/180)*(small?1.5:1), rot=Math.atan2(C[1],C[0])*180/Math.PI;
        if(R<0.8) return;
        var ry=R*C[2], tf=' transform="rotate('+f(rot)+' '+f(q[0])+' '+f(q[1])+')"';
        var ox=-sx*R*0.28, oy=-sy*R*0.28;   // the lit inner wall is on the side away from the Sun
        s+='<ellipse cx="'+f(q[0])+'" cy="'+f(q[1])+'" rx="'+f(ry)+'" ry="'+f(R)+'" fill="'+(c[3]?'#b9b4a8':'#a7a296')+'" stroke="#f3f0e7" stroke-width="'+f(Math.max(0.5,R*0.14))+'" stroke-opacity=".7"'+tf+'/>';
        s+='<ellipse cx="'+f(q[0]+ox)+'" cy="'+f(q[1]+oy)+'" rx="'+f(ry*0.72)+'" ry="'+f(R*0.72)+'" fill="'+(c[3]?'#f1eee5':'#c9c4b8')+'"'+tf.replace(f(q[0])+' '+f(q[1]),f(q[0]+ox)+' '+f(q[1]+oy))+'/>';
      });
      // Tycho's rays, which stand out at full moon
      var full=Math.max(0,Sn[2]);
      if(full>0.6 && r>=20){
        var T=mPt(-11,-43), tq=[x+r*T[0], y+r*T[1]], ray='';
        for(var k=0;k<9;k++){
          var ang=2*Math.PI*k/9+hash(k+40), len=r*(0.18+0.3*hash(k+60));
          ray+='<line x1="'+f(tq[0])+'" y1="'+f(tq[1])+'" x2="'+f(tq[0]+Math.cos(ang)*len)+'" y2="'+f(tq[1]+Math.sin(ang)*len*0.8)+'"/>';
        }
        s+='<g stroke="#fbfaf5" stroke-width="'+f(r*0.03)+'" stroke-linecap="round" opacity="'+(0.3*(full-0.6)/0.4).toFixed(2)+'">'+ray+'</g>';
      }
    }
    s+='<circle cx="'+f(x)+'" cy="'+f(y)+'" r="'+f(r)+'" fill="url(#'+g+'l)"/>';
    s+=shade(x,y,r,S,{fill:'#0b0e16',op:o.night==null?0.93:o.night,soft:0.035});
    s+='</g>';
    if(o.rim!==false) s+='<circle cx="'+f(x)+'" cy="'+f(y)+'" r="'+f(r)+'" fill="none" stroke="#5b6478" stroke-width="'+f(Math.max(0.8,r*0.02))+'" opacity=".7"/>';
    return s;
  }

  // ---------- the Earth: a globe with land, seen from any direction (redrawn 30 Nov 2026) ----------
  // Coastlines as flat lists, latitude then longitude in degrees (north and east positive), one list per piece of land.
  // geo() turns each into points on a unit ball (x to 0° on the equator, y to 90° E, z north), cuts long edges into short
  // steps and makes every outline go anticlockwise seen from outside, which the clipping at the edge of the globe needs.
  function geo(a){
    var V=[], n=a.length/2, i, k;
    for(i=0;i<n;i++){ var p=a[2*i]*D2R, l=a[2*i+1]*D2R; V.push([Math.cos(p)*Math.cos(l), Math.cos(p)*Math.sin(l), Math.sin(p)]); }
    var c=norm(V.reduce(function(s,v){ return [s[0]+v[0],s[1]+v[1],s[2]+v[2]]; },[0,0,0]));
    var e1=norm(cross(Math.abs(c[2])>0.9?[1,0,0]:[0,0,1],c)), e2=cross(c,e1), A=0, far=1;
    for(i=0;i<n;i++){ var u=V[i], w=V[(i+1)%n]; A+=dot(u,e1)*dot(w,e2)-dot(w,e1)*dot(u,e2); far=Math.min(far,dot(u,c)); }
    if(A<0) V.reverse();
    var out=[];
    for(i=0;i<n;i++){
      var p0=V[i], p1=V[(i+1)%n], m=Math.max(1,Math.ceil(Math.acos(Math.max(-1,Math.min(1,dot(p0,p1))))/(4*D2R)));
      for(k=0;k<m;k++){ var t=k/m; out.push(norm([p0[0]+(p1[0]-p0[0])*t, p0[1]+(p1[1]-p0[1])*t, p0[2]+(p1[2]-p0[2])*t])); }
    }
    out.size=Math.acos(Math.max(-1,far));       // how far its edge is from its middle, in radians
    return out;
  }
  function geos(list){ return list.map(geo); }
  var LAND=geos([
    // North and Central America, from Alaska round the Arctic coast, Hudson Bay, the east coast, the Gulf, Panama and up the west coast
    [65.6,-168,66.5,-163,68.3,-166.5,71.3,-156.6,70.3,-148,69,-136,70.4,-128,68,-115,68,-108,69,-98,71.8,-94.5,69.3,-91,69.6,-82,66.2,-85.5,63.6,-91,
     58.8,-94.2,57,-92.4,55.2,-82.6,51.5,-80.2,54.6,-79.4,56.2,-76.8,58.6,-78.2,62.4,-77.8,62.2,-73.5,58.6,-68.2,60.4,-64.8,57,-61.6,54,-58,52,-55.8,
     50.2,-60,50.2,-66.4,48.6,-69,49.1,-64.6,47,-65,45.8,-61.2,43.6,-65.8,45,-67,44,-69.2,42,-70.2,40.7,-74,39,-74.8,37,-76,35.2,-75.6,34,-78,32,-81,
     30.3,-81.4,27,-80.1,25.2,-80.5,26,-81.8,28,-82.8,30,-84,30.3,-87.5,29.2,-89.4,29.7,-93.5,28.8,-95.6,26,-97.2,22.3,-97.8,19.2,-96.1,18.4,-94.5,
     18.6,-91.6,19.8,-90.6,21.2,-90,21.5,-87,20,-87.5,18.2,-87.9,16,-88.9,15.8,-87.5,16,-86,15,-83.3,12.5,-83.6,11,-83.8,10,-83,9.2,-82,8.9,-80.6,
     9.6,-79.5,9.2,-78,8.6,-77.4,7.9,-78.3,8.9,-79.6,7.4,-80.2,7.3,-81.6,8.2,-83,9.7,-85.3,11,-85.8,12.8,-87.6,13.4,-89.8,14,-91.6,15.6,-93.6,
     16.2,-95,15.7,-96.5,16.6,-99.6,18,-102.5,19.3,-105,20.6,-105.5,21.6,-105.4,23.2,-106.5,25.6,-109.2,27,-110.2,28.9,-112.1,31.3,-113.2,31.6,-114.7,
     30,-114.6,28,-112.8,26,-111.3,24.2,-110.3,23,-109.5,24.5,-112,26.7,-113.6,27.8,-115,29.5,-115.6,32.5,-117.1,34,-118.6,34.5,-120.5,37.8,-122.5,
     40.4,-124.4,43,-124.4,46.2,-124,48.4,-124.7,49,-123.2,50.6,-127.6,52,-128.2,54.5,-130.6,56,-133,58.2,-136.2,59.5,-139.8,60,-144,60.8,-148,
     59.2,-151.5,60.8,-151.8,59,-154,57,-157.2,55.2,-162,54.7,-164.5,56,-161,57.5,-157.6,58.7,-157.2,58.8,-162,60,-164.6,62.5,-165.5,63.5,-161,
     64.5,-161.2,64.5,-166.2],
    // South America
    [8.6,-77.4,9.5,-76,11,-74.8,11.3,-73,12.4,-71.7,11.5,-70,10.5,-68,10.6,-66,10.7,-63,10,-62,8.6,-60,6.8,-58,5.9,-55,5,-52,4.2,-51.5,1.8,-50,
     0,-50,-0.7,-48,-1,-46,-2.5,-44,-2.9,-40,-5.1,-35.4,-7.2,-34.8,-10,-36,-13,-38.5,-16,-39,-18,-39.6,-20.3,-40.2,-22,-41,-23,-42,-23,-44,-24,-46.5,
     -25.5,-48.5,-28.5,-48.7,-30,-50.2,-32.2,-52.2,-34,-53.5,-35,-55,-34.4,-57.5,-34.6,-58.4,-36.3,-57,-38,-57.5,-39,-62,-41,-63,-42.5,-63.8,
     -43.3,-65,-45,-66.6,-47.7,-65.8,-50,-68.6,-52.3,-68.4,-54.8,-65.2,-55.5,-68,-54,-71,-52.5,-74.5,-50,-75.2,-47,-75.5,-46,-73.8,-42,-73.8,
     -40,-73.7,-37,-73.5,-33,-71.6,-30,-71.5,-27,-71,-23.5,-70.5,-18.4,-70.3,-17,-72,-15.5,-75,-14,-76.3,-12,-77.2,-9,-78.7,-6,-81.1,-4.5,-81.3,
     -3.4,-80.3,-2.2,-80.9,-1,-80.8,0.8,-80,1.6,-79,2.5,-78.3,4,-77.4,6.5,-77.4,7.2,-77.9],
    // Europe and Asia, from Gibraltar north round Scandinavia, the Arctic coast, the Pacific coast, India, Arabia and back through the Mediterranean
    [36.1,-5.4,36.8,-6.3,37,-9,38.7,-9.5,41,-8.8,43,-9.3,43.7,-7.8,43.4,-3,43.4,-1.7,45.5,-1.2,47.2,-2.3,48.4,-4.8,48.7,-1.8,49.7,-1.6,49.3,0.1,
     51,1.8,51.4,3.5,53,4.7,53.5,7,53.9,8.8,55.5,8.2,57.7,10.6,56,10.5,55,9.8,54.4,10.2,54,10.9,54.4,12,54.6,13.6,54,14.3,54.8,18.3,54.4,19.8,
     55.8,21,57,21.3,57.7,22.6,57,24,58.4,24.3,59.3,23.5,59.5,25,60,29.5,60.5,27.5,60.1,25,60.3,22,61.5,21.4,63,21.2,65,25.3,65.8,24.2,65.6,22,
     63.7,20.5,62,17.5,60.6,17.3,59.3,18.5,58.5,17,56.2,16,56.1,15.5,55.4,14.2,55.6,13,57.7,11.8,59.2,10.7,59,9.7,58,7.8,59,5.6,60.4,5,62,5.2,
     63.7,8.7,65,11.5,67.3,14,68.2,14.5,69.7,19,71.1,25.8,70.4,31,69.3,33.5,69,36,68,40,67,41,66.3,40,66.5,33,64.5,35,64.5,40.5,66,42,68.6,43.3,
     67,45,68,46.5,68.5,54,68.9,60,68.8,66.5,70,67,72.8,69,73,72,71,72.8,68.5,73.5,66.5,72,69,74,71.5,74,72.5,75,71.8,82.5,73.5,86,75.5,93,
     76.2,98,77.7,104.3,76,112,73.5,107,73.8,113,73.5,124,72.5,129,71,130.5,71.5,135,72.4,140,72,146,71,152,69.8,160,69.6,168,70,170.5,69.8,176,
     68.5,182,67,188.5,66,190.2,64.5,187.5,64.8,177.5,62.5,179,60.2,170.5,60,165,58.5,163,56.2,163,54.5,160.5,53,159.8,51,156.7,53,156,56,155.6,
     58,158,60,161.5,61.8,160.5,61.5,156.5,59.5,153,59.3,149,59.3,143.2,57,138.5,54.8,135.3,53.5,141,49,140.4,46,138,43.3,134,42.6,130.8,40,128,
     39.3,127.5,38,128.6,36,129.5,35.1,129.1,34.4,126.5,37,126.6,37.8,125,39,125.3,39.8,124.2,38.9,121.6,40.8,121.8,39.2,118,38,118.8,37.6,121.2,
     37.4,122.5,36,120.3,34.5,119.6,32,121.5,31,121.9,30,122,28,121.5,25.5,119.6,24.4,118.1,23,116.7,22.3,114.2,21.6,111.8,20.3,110.2,21.5,109.5,
     21.5,108,20.5,106.6,18.7,105.8,16,108.2,13.5,109.3,11.5,109,10.4,107.2,9.3,106.2,8.6,104.8,10,104.9,10.6,103.5,12.2,102.3,13.5,100.8,12.5,100,
     10.5,99.2,9,99.9,7,100.5,6.2,102.2,4.2,103.4,1.4,104.2,2.5,101.8,4,100.7,6.5,100.2,8,98.3,9.8,98.5,12.5,98.6,14,98,16.5,97.5,15.8,95,16,94.2,
     18.5,94.2,20.2,92.8,22.5,91.7,21.8,89.5,21.6,87.5,19.8,86,17.7,83.4,16,81.2,15.5,80.2,13.1,80.3,10.3,79.8,9.3,79.2,8.1,77.5,10,76.2,
     12.9,74.8,15.5,73.8,19,72.8,21,72.6,20.8,70.8,22.3,69,23.5,68.5,24.8,67,25.3,62,25.5,58,27.1,56.5,26.6,54,27.8,51.5,30,50,30,48.5,29,48.2,
     27,49.7,26.2,51.2,24.2,51.7,24.3,54.3,26.1,56.3,24.5,56.6,23.6,58.6,22.5,59.8,20.5,58.5,18,56.5,17,54.5,15.5,52,14,48.5,12.8,45,12.7,43.5,
     15,42.8,17.5,42,20,40.2,21.5,39.1,24,37.8,26.2,36.5,28,34.8,29.5,35,27.8,34.2,29.9,32.6,31.2,32.3,31.5,34.4,33.9,35.5,36,35.9,36.8,36.2,
     36.3,34,36.2,32.5,36.8,30.7,36.6,28.5,37.5,27.3,38.5,26.5,39.5,26.2,40.6,26.1,40.8,25.9,40.6,22.9,39.2,23,38,24,36.5,23,37,21.6,38.2,21.3,
     39.5,20.2,41,19.5,42.3,18.7,43.5,16.2,45.3,14.4,45.7,13.7,45.4,12.3,44.2,12.4,43.6,13.5,42,15,41.9,16.1,41,17,40,18.5,40.5,17,39,17.1,38,16,
     37.9,15.7,38.9,16.2,40.8,14.2,41.8,12.3,42.5,11.2,43.5,10.3,44.4,8.9,43.7,7.2,43.3,5.3,43.5,4,42.5,3.1,41.3,2.1,40.5,0.5,39.4,-0.3,38.7,0.2,
     37.6,-0.8,36.8,-2.4,36.7,-4.4],
    // Africa
    [35.8,-5.9,35.9,-5.3,35.2,-2.9,35.8,-0.6,36.8,3,37.1,7,37.3,9.8,37,11,35.5,11,33.9,10.1,33.2,11.2,32.9,13.2,32.4,15.2,30.3,19,32.1,20,
     32.9,22,32,24,31.3,27,31.2,29.9,31.5,31,31.3,32.3,29.9,32.5,28,33.5,25,35,22,36.9,19.5,37.3,18,38.5,15.6,39.5,13,42.5,11.5,43.2,10.5,44,
     11.2,47.5,11.8,51.2,10.4,51.3,8,50,5,48.5,2,45.3,-1,42,-4,39.7,-6.8,39.3,-10.3,40.4,-14.5,40.8,-17,39,-20,34.8,-24,35.5,-25.9,32.9,-28.8,32.3,
     -31,30,-33.8,26,-34.4,22,-34.8,20,-34.2,18.4,-32.5,18.2,-28.6,16.4,-23,14.4,-18,11.8,-15,12.1,-12.3,13.6,-8.8,13.2,-6,12.3,-4.5,11.7,-1,8.8,
     0.5,9.4,3.9,9.6,4.4,8.3,4.3,6,6.3,4.5,6.4,3.4,6.1,1.2,5,-2,5.2,-4,4.4,-7.5,6.3,-10.8,8.5,-13.2,10.5,-14.8,12.3,-16.6,14.7,-17.5,16.5,-16.5,
     19.4,-16.5,20.8,-17,23.7,-16,26.1,-14.5,28,-12.9,30.4,-9.7,32.5,-9.3,33.6,-7.6,35.2,-6.2],
    // Greenland
    [83.5,-33,82,-21,80,-17,76,-19,72,-22,70,-22.5,68.5,-26,66,-36,65,-40,61,-42.7,60,-44,61,-48.5,64,-52,67,-54,69.5,-51,72,-55.5,75,-58.5,
     76.2,-68,77.5,-71,78.5,-72.5,80,-66,81.5,-61,82.5,-50,83.3,-40],
    // Australia
    [-10.7,142.5,-14.5,143.8,-16.5,145.7,-19.2,146.8,-21,149.2,-22.5,150.8,-25,153.2,-28,153.6,-32,152.6,-34,151.2,-37.5,150,-37.8,148,-39,146.3,
     -38.3,144.7,-38.4,142.5,-37.8,140.3,-36,139.6,-35.6,138.1,-34.7,138.4,-33,137.8,-34.9,136,-33.2,134.3,-32,133.5,-31.5,131,-31.7,128.8,-33,124,
     -33.9,122,-35,118,-34.3,115.1,-32,115.7,-28.8,114.6,-26,113.3,-22.5,113.7,-21.7,115,-20.3,118.6,-19.8,121,-18,122.2,-16.5,123,-15,125,
     -13.8,126.8,-14.8,128.5,-14.8,129.5,-12.4,130.8,-11.3,131.8,-12.2,133,-11.9,135.8,-12.3,136.9,-14.8,135.5,-15.9,137.5,-17.6,140,-17.5,141,
     -14.5,141.6,-12.6,141.8],
    // the Arctic islands of Canada: Baffin, Victoria, Ellesmere, Banks
    [73.7,-80,72,-74,70,-68,67,-62,65,-63.5,63,-65,62.5,-70,64.2,-76.5,66,-73.5,68.5,-76,70,-79,70.5,-87,73,-89,73.7,-84],
    [73,-115,71.5,-118,69.2,-116,68.6,-113,69,-106,69.5,-101.5,72,-104,73.5,-108],
    [83,-70,82.5,-62,80,-68,78,-75,76.3,-80,76.5,-89,79,-87,80.5,-92,81.5,-90,82.8,-80],
    [74.3,-124,72,-125.5,71.2,-123,72.5,-119,74.2,-117.5],
    [76,-117,75,-110,75.5,-105,76.6,-108,76.8,-114],
    // Newfoundland, Iceland, Cuba, Hispaniola
    [51.6,-55.6,49.5,-53.5,47.6,-52.7,46.7,-53.5,47.6,-59.3,49,-58.5,50.5,-57.2],
    [66.4,-22.5,66.5,-16,65,-13.6,63.8,-16.5,63.4,-19,63.8,-22.7,65.5,-24.3],
    [21.8,-84.9,23,-83,23.2,-81,22.2,-78,21.2,-76,20.2,-74.2,19.9,-77.5,20.7,-78,21.6,-80,22,-82],
    [19.9,-73,19.7,-70,18.6,-68.4,18.2,-71,18.3,-74.3],
    // Great Britain, Ireland
    [50.1,-5.7,50.3,-3.6,50.7,-1.9,51.1,1.4,51.5,0.8,52.9,1.5,53,0.2,53.6,0,54.5,-0.8,55.6,-1.7,56,-3,56.4,-2.7,57.2,-2,57.7,-2,57.6,-4,58.6,-3,
     58.6,-5,57.8,-5.7,56.7,-6.2,55.8,-5,55,-5,54.8,-3.5,54,-3,53.4,-3,53.3,-4.5,52.8,-4.2,52,-4.8,51.7,-5.2,51.6,-3.5,51.3,-3,51.2,-4.2,50.6,-5],
    [55.3,-7.3,55.2,-6,54.4,-5.5,53.3,-6.1,52.2,-6.4,51.5,-9.5,52.2,-10.3,53.3,-9.8,54.2,-10,54.3,-8.6,55.1,-8.3],
    // Sicily, Sardinia, Corsica, Crete, Cyprus
    [38.2,12.7,38.2,15.6,36.7,15.1,37.2,13.2],[41.2,9.3,40.5,9.8,39.2,9.5,39,8.4,40.8,8.3],[43,9.4,41.4,9.2,42,8.6,42.7,8.9],
    [35.5,23.6,35.3,26.2,35,25,35.2,23.6],[35.6,34.5,35,34,34.6,33,35.1,32.3,35.3,33.5],
    // Novaya Zemlya, Svalbard, Sakhalin
    [70.7,55,72,52.5,74,54.5,76,60,77,67,76,68.5,73.5,57.5,71,57.5],[76.6,16,78.2,13,79.7,11,80.3,20,79,25,77.5,21],
    [54.3,142.5,52,143.2,49,144,46.2,143.5,46,142,49,142,52,141.5],
    // Japan: Hokkaido, and Honshu with Shikoku and Kyushu
    [45.5,141.8,44.3,145.3,43.3,145.6,42,143.2,42.5,141,41.5,140.2,43.2,140.4],
    [41.4,141.4,39.5,142,38,141,36,140.7,35,140,34.6,138.8,34.6,137,33.5,135.8,34.3,135,33.2,134.2,32.8,132.7,31.2,131,31.2,130.2,32.7,129.8,
     33.9,130.9,34.4,131.3,35.5,133,35.6,135.8,37.2,136.8,37.5,138.5,38.5,139.6,40,139.9,41.2,140.3],
    // Taiwan, Hainan, Luzon, Mindanao, Sri Lanka
    [25.2,121.6,22,120.8,23,120.1,25,121],[20,110.5,18.4,109.5,19.3,108.7],
    [18.6,121,18.3,122.2,16,122,14,122,13,124,12.6,123.9,13.8,121,14.5,120.6,16.2,120.3,18.2,120.6],[9.7,125.5,7,126.5,5.6,125.3,7,122,8.5,123.5],
    [9.8,80.2,8.5,81.3,6.4,81.7,6,80.2,8,79.7],
    // Borneo, Sumatra, Java, Sulawesi, the smaller Sunda islands, New Guinea
    [7,116.8,5.2,119.2,2,117.8,0.5,117.6,-2.2,116.5,-4,116,-3.4,114.5,-3,111.5,-1,109.3,1.5,109.2,2,111.2,3,113,4.8,114.8,5.8,116],
    [5.6,95.3,5.2,97.5,3.5,98.8,1.5,102,0,103.8,-2.5,106,-5.9,105.8,-5.5,104.3,-3.8,102.2,-1,100.3,1.7,98.7,3.5,96.8],
    [-6,105.9,-6.1,107,-6.9,110.5,-6.9,112.7,-7.8,114.4,-8.7,114.4,-8.3,111.5,-7.7,108.5,-7.4,106.4],
    [1.6,125,0.4,123.5,0.6,120.8,-1,119.5,-3.5,119,-5.6,119.5,-5.5,120.4,-3,121,-4.5,122.5,-3,122.3,-1,121.5,-1,123.2,0.4,124.6],
    [-8.2,115.5,-8.2,119,-8.3,123,-8.4,127,-10,124,-9,119.5,-8.8,116],
    [-0.5,131,-0.7,134,-2.5,135,-1.8,137.5,-2.6,141,-3.5,144.5,-5.5,146,-6.7,147.8,-8,148,-10.3,150.3,-10.1,147.5,-8,145,-9,143,-8,139,-7,138.5,
     -5.5,138,-4.5,136,-4,133,-2.9,132,-1.5,130.8],
    // Madagascar, Tasmania, New Zealand
    [-12,49.3,-15.3,50.5,-18,49.5,-22,48,-25,47,-25.5,45.2,-23.5,43.6,-20,44.4,-17,44,-15.8,46.3,-13.5,48],
    [-40.8,144.7,-40.9,148.2,-43.5,147,-43.4,146,-42,145.2],
    [-34.4,172.7,-35.3,174.4,-36.8,175.8,-37.6,178.5,-39.3,177.8,-41.6,175.3,-40.5,175.2,-39.3,173.8,-38,174.7,-36.9,174.5],
    [-40.5,172.7,-41.3,174.1,-43.6,172.8,-45.9,170.6,-46.6,168.8,-46,166.5,-44,168.3,-42.5,171]
  ]);
  // Inland seas and big lakes, filled with the sea's own colour on top of the land.
  var LAKES=geos([
    [41.1,29.2,41.2,31.5,42,33.3,42,35,41.3,36.5,41,38.5,41.1,40.5,41.6,41.6,42.7,41.4,43.5,39.8,44.5,38,45,37,44.8,35.5,44.4,34,44.6,33.5,45.3,32.6,
     46,33,46.6,31.5,45.8,30,45,29.6,43.8,28.6,42.5,27.6,41.6,28.2],
    [45.4,36.6,46.1,37.9,47.1,39.2,47,37.6,46.7,35.8,46,35,45.4,35.5],
    [47,49.5,46.5,53,45,53.2,44.5,50.3,43,51.5,41.8,52.5,41,53.8,40,53,39.2,53.8,37.3,54,36.7,52,37.4,50,38.4,48.9,40.3,49.6,41.8,48.6,43,47.5,
     44.5,46.8,46,48],
    [46.7,-92,48.8,-88.5,47.9,-85,46.5,-84.6,46.5,-87.5],
    [45.9,-85.5,46,-84,45.9,-82,44.8,-80.5,43.2,-82,44,-83.3,45.6,-84.5,45,-85.6,43,-86.3,41.7,-87.3,42.5,-87.8,44.5,-87.5,45.8,-86.5],
    [41.5,-83.2,42.9,-79,43.3,-79.6,43.9,-76.4,43.3,-77,42.2,-80.5,41.4,-82.5],
    [0.3,32,-0.5,34.2,-2.5,33.3,-2,31.8],
    [51.6,104,53.5,108,55.7,109.8,55,109,53,106.5]
  ]);
  // Ice: the Greenland ice sheet (inside its coast) and Antarctica (a ring round the South Pole).
  var ICE=geos([
    [82.5,-36,81,-24,77,-23,73,-26,70,-27,67,-37,64,-42.5,62,-45,63,-48,66,-50,69,-49,72,-53,75,-56,77,-65,79.5,-66,81.5,-56,82.3,-45],
    [-78,-180,-78,-165,-77,-158,-75.5,-145,-74.5,-135,-74,-125,-73.5,-115,-74.8,-105,-72.5,-98,-73,-88,-73,-78,-70.5,-71,-69,-68,-66,-65.5,
     -63.3,-57.5,-65,-60,-68,-63.5,-72,-61,-75,-62,-77,-50,-78,-37,-76,-28,-73.5,-20,-71.5,-12,-70.2,-2,-70,8,-70,18,-69,28,-68.5,36,-67,46,
     -66,53,-67.5,60,-67.5,68,-69,75,-66.5,85,-66,95,-66,105,-66.5,115,-66.5,125,-66.2,135,-67.5,145,-69,155,-70.5,163,-71.5,170,-75,164,
     -77.5,166,-78,172]
  ]);
  // the sea ice round the North Pole
  var SEAICE=geos([(function(){ var a=[], l; for(l=-180;l<180;l+=8) a.push(80.5+1.8*Math.sin(3*l*D2R+1)+1.3*Math.sin(7*l*D2R)+(l>-80&&l<-20?2.5:0), l); return a; })()]);
  // What grows on the land, drawn over the green and kept inside the coast (so these outlines can be rough):
  // [colour, opacity, outlines]. Dry grassland, desert, rainforest, the northern forest, tundra, high mountains.
  var BIOME=[
    ['#a4ab5c',.75,geos([[38,-10,40,14,37,38,42,46,52,46,55,62,54,78,51,92,50,108,47,120,41,118,37,106,30,100,26,84,23,70,14,58,9,46,13,30,13,14,13,-2,14,-18,22,-20,30,-14],
      [51,-114,51,-102,45,-97,37,-96,29,-98,23,-103,27,-110,33,-113,41,-122,47,-120],[-15,118,-14,132,-15,144,-21,148,-28,150,-35,146,-37,140,-34,118,-27,114],
      [-11,13,-12,24,-13,33,-19,35,-25,33,-31,29,-35,22,-34,17,-25,14,-17,11],[-27,-65,-33,-60,-39,-62,-46,-66,-52,-68,-52,-73,-44,-72,-36,-71,-30,-70],[9,36,13,40,11,50,4,48,0,42,3,37]])],
    ['#dcc489',.95,geos([[32,-10,34,0,33,9,31,14,30,20,31,27,30,33,32,38,33,44,30,48,27,52,25,57,21,59,17,55,14,49,13,44,16,39,19,36,17,30,15,22,16,12,16,2,17,-8,18,-16,22,-17,27,-13],
      [39,53,43,54,46,60,46,68,44,78,45,88,44,98,44,108,41,110,38,104,38,94,37,86,38,78,34,72,29,71,25,69,25,62,28,57,33,54],[-19,120,-19,127,-19,134,-22,139,-26,141,-30,139,-31,133,-31,127,-29,119,-25,114,-21,115],
      [40,-119,40,-113,37,-108,32,-104,27,-102,24,-104,25,-110,29,-114,33,-116,36,-118],[-17,11.5,-19,17,-21,23,-25,25,-28,22,-31,19,-28,15.5,-22,14],[-5,-81.5,-10,-78,-16,-72,-22,-69,-27,-69.5,-27,-71.5,-18,-71,-13,-77.5],[11,42.5,11.5,51.5,7,50,3,47,5,42]])],
    ['#2c7a3d',.9,geos([[9,-77,8,-70,6,-61,4,-53,0,-50,-4,-47,-9,-49,-13,-54,-15,-60,-13,-68,-9,-74,-3,-79,3,-78],[6,8,6,16,4,24,2,29,-3,29,-6,24,-6,14,-3,10,2,9],[9,-14,8,-8,5,-4,4,-8,5,-11],
      [26,91,24,97,23,104,19,107,13,109,8,116,6,126,0,132,-4,141,-8,148,-11,152,-11,140,-10,125,-9,112,-7,104,0,98,6,94,16,93,22,90],[19,-92,18,-88,14,-83,9,-78,8,-83,12,-88,15,-93],[-13,49,-17,50,-24,48,-24,46,-16,47]])],
    ['#3d7c54',.85,geos([[69,10,68,30,68,50,68,70,69,90,69,110,68,130,67,150,66,170,60,166,56,160,53,140,51,120,52,100,54,80,55,60,56,40,57,24,58,10,63,8],
      [67,-162,67,-140,66,-120,62,-105,58,-95,57,-80,56,-64,51,-56,47,-55,46,-66,45,-76,48,-88,50,-98,53,-112,54,-125,58,-138,60,-152]])],
    ['#a3a888',.9,geos([[79,50,79,80,79,110,76,140,74,180,65,192,66.5,170,68,150,69.5,120,69.5,90,69.5,60,68.5,28,72,26],[72,-170,78,-130,84,-95,84,-58,72,-60,60,-62,57,-80,58,-95,62,-105,66,-120,67,-140,67,-162]])],
    ['#978e72',.7,geos([[37,73,39,80,40,88,38,96,36,102,31,103,29,98,28,91,29,84,31,78],[61,-141,56,-130,51,-118,45,-112,40,-106,37,-106,37,-109,44,-116,50,-123,57,-134],[-9,-77.5,-14,-72,-19,-67,-27,-67,-33,-69,-33,-71,-24,-69.5,-18,-70.5,-13,-76.5],[46,6,47,11,47,15,46,14,45,7],[43,42,42,46,41,48,42,44]])]
  ];
  // Clouds: round puffs on the surface (so they turn with the Earth) in the patterns seen from space: comma-shaped storms along
  // the two belts of westerly winds, a broken line of thunderclouds near the equator, small puffs in the trade winds.
  // Each puff: [point on the unit ball, angular radius in degrees, big (drawn on a small globe too)].
  var PUFFS=(function(){
    var out=[], i, m;
    function add(lat,lon,size,big){ var p=lat*D2R, l=lon*D2R; out.push([[Math.cos(p)*Math.cos(l), Math.cos(p)*Math.sin(l), Math.sin(p)], size, big]); }
    [1,-1].forEach(function(sg,hh){
      for(var k=0;k<7;k++){
        var h0=k*31+hh*500, lon0=k*360/7+40*hash(h0+1), lat0=sg*(42+10*hash(h0+8)), j, u;
        for(j=0;j<9;j++){ var th=j*1.05, sp=1-j*0.075; add(lat0+sg*5.2*Math.cos(th)*sp+1.2*(hash(h0+j+20)-0.5), lon0+8.5*Math.sin(th)*sp+1.5*(hash(h0+j+40)-0.5), 2+1.8*hash(h0+j+60), j%2===0); }   // the curl round the low
        for(j=0;j<17;j++){ u=(j+hash(h0+j+100))/17; var wd=3.2*(1-0.6*u);        // the band trailing away towards the equator, thinner at its end
          add(lat0-sg*(3+20*u*u)+wd*(hash(h0+j+140)-0.5), lon0-5-31*u+wd*1.4*(hash(h0+j+180)-0.5), 1.3+2.1*(1-0.5*u)*hash(h0+j+220), j%3===0); }
      }
    });
    for(i=0;i<30;i++){ var la=6+8*(hash(i+400)-0.5), lo=360*hash(i+430), nn=2+Math.floor(3*hash(i+445)); for(m=0;m<nn;m++) add(la+3.2*(hash(i*7+m+460)-0.5), lo+6*(hash(i*7+m+480)-0.5), 1.1+1.5*hash(i*7+m+500), m===0&&i%3===0); }
    for(i=0;i<46;i++) add((i%2?1:-1)*(13+19*hash(i+600)), 360*hash(i+650), 0.8+0.9*hash(i+700), false);
    for(i=0;i<12;i++){ var pl=(i%2?1:-1)*(62+14*hash(i+800)), po=360*hash(i+830); for(m=0;m<2;m++) add(pl+3*(hash(i*5+m+840)-0.5), po+9*(hash(i*5+m+850)-0.5), 1.4+1.4*hash(i*5+m+860), m===0&&i%4===0); }
    return out;
  })();
  // City lights on the night side, [latitude, longitude] of some of the world's biggest cities.
  var CITY=[51.5,-0.1,48.9,2.3,40.4,-3.7,41.9,12.5,52.5,13.4,55.8,37.6,41,29,30,31.2,6.5,3.4,-26.2,28,-1.3,36.8,28.6,77.2,19.1,72.9,22.6,88.4,23.8,90.4,
    13.8,100.5,1.3,103.8,-6.2,106.8,39.9,116.4,31.2,121.5,22.3,114.2,37.6,127,35.7,139.7,34.7,135.5,-33.9,151.2,-37.8,145,40.7,-74,41.9,-87.6,34,-118.2,
    29.8,-95.4,43.7,-79.4,19.4,-99.1,4.7,-74.1,-12,-77,-23.5,-46.6,-22.9,-43.2,-34.6,-58.4,-33.4,-70.7,35.7,51.4,24.9,67,24.7,46.7,14.6,121,4.9,114.9,
    25.8,-80.2,47.6,-122.3,14.7,-17.5,-4.3,15.3,-32,115.9,-36.8,174.8,59.9,10.8,-33.9,18.4,33.6,-7.6,45.5,-73.6,49.3,-123.1,21.3,-157.9];
  // The frame of a globe. o.N: the direction of the North Pole, o.ref: the direction of longitude 0 before spinning
  // (default: towards the viewer), o.spin: how far it has turned, in degrees (the land moves east as spin grows).
  function frame(o){
    var n=norm(o.N||[0,-1,0]), ref=o.ref||[0,0,1];
    var m=[ref[0]-n[0]*dot(ref,n), ref[1]-n[1]*dot(ref,n), ref[2]-n[2]*dot(ref,n)];
    if(dot(m,m)<1e-6){ ref=[1,0,0]; m=[ref[0]-n[0]*dot(ref,n), ref[1]-n[1]*dot(ref,n), ref[2]-n[2]*dot(ref,n)]; }
    m=norm(m);
    // [right, down, towards the viewer] is a mirror-image frame, so east is a x n here (not n x a): this keeps the land the right way round.
    var s=(o.spin||0)*Math.PI/180, mn=cross(m,n);
    var a=[m[0]*Math.cos(s)+mn[0]*Math.sin(s), m[1]*Math.cos(s)+mn[1]*Math.sin(s), m[2]*Math.cos(s)+mn[2]*Math.sin(s)];
    return {n:n, a:a, b:cross(a,n)};
  }
  // a point on the surface (unit vector, picture terms) at a latitude and longitude
  function surf(F,lat,lon){
    var p=lat*Math.PI/180, l=lon*Math.PI/180, c=Math.cos(p);
    return [c*Math.cos(l)*F.a[0]+c*Math.sin(l)*F.b[0]+Math.sin(p)*F.n[0],
            c*Math.cos(l)*F.a[1]+c*Math.sin(l)*F.b[1]+Math.sin(p)*F.n[1],
            c*Math.cos(l)*F.a[2]+c*Math.sin(l)*F.b[2]+Math.sin(p)*F.n[2]];
  }
  // a point of the unit ball (as geo() gives it) in picture terms
  function turn(F,v){ return [v[0]*F.a[0]+v[1]*F.b[0]+v[2]*F.n[0], v[0]*F.a[1]+v[1]*F.b[1]+v[2]*F.n[1], v[0]*F.a[2]+v[1]*F.b[2]+v[2]*F.n[2]]; }
  // where a point of the globe is drawn; a point round the back is pushed out to the edge
  function proj(x,y,r,P,edge){
    if(edge && P[2]<0){ var l=Math.sqrt(P[0]*P[0]+P[1]*P[1])||1; return [x+r*P[0]/l, y+r*P[1]/l]; }
    return [x+r*P[0], y+r*P[1]];
  }
  // The part of an outline on the near side of the globe, as path data. Where the outline goes round the back, the path follows
  // the edge of the globe instead (anticlockwise, as the outline itself goes), so land is cut off cleanly at the edge.
  function capPath(V,F,x,y,r){
    var n=V.length, P=new Array(n), i, vis=0, d='';
    for(i=0;i<n;i++){ P[i]=turn(F,V[i]); if(P[i][2]>0) vis++; }
    if(!vis) return '';
    function pt(q){ return f(x+r*q[0])+' '+f(y+r*q[1]); }
    if(vis===n){ for(i=0;i<n;i++) d+=(i?'L':'M')+pt(P[i]); return d+'Z'; }
    function edge(A,B){ var t=A[2]/(A[2]-B[2]), ex=A[0]+(B[0]-A[0])*t, ey=A[1]+(B[1]-A[1])*t, l=Math.sqrt(ex*ex+ey*ey)||1; return [ex/l,ey/l]; }
    var s0=0, runs=[], run=null, e;
    while(P[s0][2]>0) s0++;
    for(i=1;i<=n;i++){
      var A=P[(s0+i-1)%n], B=P[(s0+i)%n];
      if(B[2]>0){ if(A[2]<=0){ e=edge(A,B); run={p:[e], a0:Math.atan2(e[1],e[0]), used:false}; } run.p.push(B); }
      else if(A[2]>0 && run){ e=edge(A,B); run.p.push(e); run.a1=Math.atan2(e[1],e[0]); runs.push(run); run=null; }
    }
    var left=runs.length;
    while(left>0){
      var st=null, cur; for(i=0;i<runs.length;i++) if(!runs[i].used){ st=runs[i]; break; }
      cur=st; d+='M'+pt(st.p[0]);
      do{
        for(i=1;i<cur.p.length;i++) d+='L'+pt(cur.p[i]);
        cur.used=true; left--;
        var best=st, bd=9;
        for(i=0;i<runs.length;i++){ var c=runs[i]; if(c.used && c!==st) continue; var dl=cur.a1-c.a0; dl-=TAU*Math.floor(dl/TAU); if(dl<bd){ bd=dl; best=c; } }
        d+=(bd>0.003?'A'+f(r)+' '+f(r)+' 0 '+(bd>Math.PI?1:0)+' 0 ':'L')+pt(best.p[0]);
        cur=best;
      }while(cur!==st);
      d+='Z';
    }
    return d;
  }
  function capPaths(list,F,x,y,r,min){ var d=''; list.forEach(function(V){ if(min && V.size*r<min) return; d+=capPath(V,F,x,y,r); }); return d; }
  // A line of latitude: the front part only. With S given, its day part and night part are told apart.
  function latLine(x,y,r,F,lat,o){
    o=o||{};
    var s='', run=[], runLit=null, N=120, S=o.S?norm(o.S):null;
    function flush(){
      if(run.length>1){
        var col=runLit===null?(o.col||'#ffffff'):(runLit?(o.day||'#ffd84a'):(o.night||'#1d2a4a'));
        s+='<polyline points="'+run.map(function(p){ return f(p[0])+','+f(p[1]); }).join(' ')+'" fill="none" stroke="'+col+'" stroke-width="'+(o.w||1.2)+'"'
          +(o.dash&&runLit!==false?' stroke-dasharray="'+o.dash+'"':'')+' stroke-linecap="round" opacity="'+(o.op==null?1:o.op)+'"/>';
      }
      run=[];
    }
    for(var i=0;i<=N;i++){
      var P=surf(F,lat,360*i/N), vis=P[2]>=0, lit=S?dot(P,S)>0:null;
      if(!vis){ flush(); runLit=null; continue; }
      if(S && run.length && lit!==runLit){ var last=run[run.length-1]; flush(); run.push(last); }
      runLit=lit; run.push(proj(x,y,r,P));
    }
    flush();
    return s;
  }
  // o: N, ref, spin (see frame); S direction to the Sun (no S: no night side); o.night darkness (default .62);
  // o.axis draw the axis through the poles (o.axisCol, o.axisLen as a multiple of r, o.poles to write N and S);
  // o.lats [{lat, col, day, night, w, dash, op}] lines of latitude (with day and night colours when o.S is given);
  // o.equator a faint equator; o.pins [{lat, lon, col}] places marked on the surface;
  // o.clouds false for no clouds, o.lights false for no city lights on the night side.
  // What is drawn depends on the size: coasts and ice always; deserts, forests and the air from r 10; clouds from r 14;
  // lakes from r 24; the glint of the Sun on the sea and city lights from r 40.
  function earth(x,y,r,o){
    o=o||{};
    var F=frame(o), g=nid('earth'), s='', lc=litCentre(o.S,[.42,.38]), w=f(Math.max(0.4,r*0.007)), X=f(x), Y=f(y), i;
    var bl='', Sn=o.S?norm(o.S):null, disc='cx="'+X+'" cy="'+Y+'" r="'+f(r)+'"';
    var land=capPaths(LAND,F,x,y,r,1.1);
    s+='<defs><radialGradient id="'+g+'o" gradientUnits="userSpaceOnUse" cx="'+f(x+(lc[0]-0.5)*2*r)+'" cy="'+f(y+(lc[1]-0.5)*2*r)+'" r="'+f(r*1.5)+'"><stop offset="0" stop-color="#4fa0ea"/><stop offset=".5" stop-color="#2468c2"/><stop offset="1" stop-color="#123c84"/></radialGradient>'
      +'<radialGradient id="'+g+'h"><stop offset=".76" stop-color="#bfe3ff" stop-opacity="0"/><stop offset="1" stop-color="#bfe3ff" stop-opacity=".36"/></radialGradient>'
      +'<radialGradient id="'+g+'a"><stop offset=".9" stop-color="#8fd0ff" stop-opacity="0"/><stop offset=".955" stop-color="#8fd0ff" stop-opacity=".5"/><stop offset="1" stop-color="#8fd0ff" stop-opacity="0"/></radialGradient>'
      +'<radialGradient id="'+g+'d" gradientUnits="userSpaceOnUse" cx="'+f(x+(lc[0]-0.5)*2*r)+'" cy="'+f(y+(lc[1]-0.5)*2*r)+'" r="'+f(r*1.5)+'"><stop offset=".35" stop-color="#04102c" stop-opacity="0"/><stop offset="1" stop-color="#04102c" stop-opacity=".45"/></radialGradient>'
      +'<clipPath id="'+g+'c"><circle '+disc+'/></clipPath><path id="'+g+'p" d="'+land+'"/><clipPath id="'+g+'l"><use href="#'+g+'p"/></clipPath></defs>';
    if(r>=10) s+=circle(x,y,r*1.048,'fill="url(#'+g+'a)"');   // the thin blue air
    s+='<circle '+disc+' fill="url(#'+g+'o)"/><g clip-path="url(#'+g+'c)">';
    if(r>=40 && Sn && Sn[2]>-0.3){      // the Sun glinting on the sea
      var Hn=norm([Sn[0],Sn[1],Sn[2]+1]), gl=nid('gl');
      s+='<defs><radialGradient id="'+gl+'"><stop offset="0" stop-color="#fff" stop-opacity=".34"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>'+circle(x+r*Hn[0]*0.92,y+r*Hn[1]*0.92,r*0.42,'fill="url(#'+gl+')"');
    }
    s+='<use href="#'+g+'p" fill="#6aa24f" stroke="#3f7f3a" stroke-width="'+w+'" stroke-linejoin="round"/>';
    if(r>=10){
      // what grows where, blurred a little so one kind of land runs into the next
      bl=r>=40?nid('bio'):'';
      if(bl) s+='<defs><filter id="'+bl+'" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="'+f(r*0.022)+'"/></filter></defs>';
      s+='<g clip-path="url(#'+g+'l)"><g'+(bl?' filter="url(#'+bl+')"':'')+'>';
      BIOME.forEach(function(b,bi){ if(r<24 && bi!==1 && bi!==2 && bi!==4) return; var d=capPaths(b[2],F,x,y,r); if(d) s+='<path d="'+d+'" fill="'+b[0]+'" opacity="'+b[1]+'"/>'; });
      s+='</g></g>';
    }
    var ice=capPaths(ICE,F,x,y,r);
    if(ice) s+='<path d="'+ice+'" fill="#f3f7fa" stroke="#cbd9e2" stroke-width="'+w+'" stroke-linejoin="round"/>';
    if(r>=24){ var lk=capPaths(LAKES,F,x,y,r,1.1); if(lk) s+='<path d="'+lk+'" fill="url(#'+g+'o)"/>'; }
    if(r>=10){ var si=capPaths(SEAICE,F,x,y,r); if(si) s+='<path d="'+si+'" fill="#f4f8fb" stroke="#f4f8fb" stroke-width="'+f(r*0.04)+'" stroke-linejoin="round" opacity=".93"/>'; }
    if(r>=14 && o.clouds!==false){
      // clouds: round puffs, squashed towards the edge, all in one path, which is far quicker to draw than hundreds of
      // shapes or a blur filter, so a big globe can turn smoothly
      var all=r>=40, grow=all?1:1.5, cp='';
      for(i=0;i<PUFFS.length;i++){
        var c=PUFFS[i]; if(!all && !c[2]) continue;
        var P=turn(F,c[0]); if(P[2]<0.06) continue;
        var pl=Math.sqrt(P[0]*P[0]+P[1]*P[1])||1, qx=x+r*P[0], qy=y+r*P[1], R=r*Math.sin(c[1]*grow*D2R), rx=R*(0.25+0.75*P[2]), ux=P[0]/pl*rx, uy=P[1]/pl*rx, A=' A'+f(rx)+' '+f(R)+' '+f(Math.atan2(P[1],P[0])/D2R)+' 1 0 ';
        cp+='M'+f(qx-ux)+' '+f(qy-uy)+A+f(qx+ux)+' '+f(qy+uy)+A+f(qx-ux)+' '+f(qy-uy)+'Z';
      }
      if(cp) s+='<path d="'+cp+'" fill="#ffffff" opacity="'+(all?'.8':'.6')+'"/>';
    }
    if(o.equator) s+=latLine(x,y,r,F,0,{col:'#ffffff',w:1,dash:'3 4',op:.55});
    (o.lats||[]).forEach(function(L){ s+=latLine(x,y,r,F,L.lat,{S:L.split===false?null:o.S,col:L.col,day:L.day,night:L.night,w:L.w,dash:L.dash,op:L.op}); });
    if(r>=10) s+='<circle '+disc+' fill="url(#'+g+'d)"/>';   // the ball gets darker away from the light
    s+='<circle '+disc+' fill="url(#'+g+'h)"/>';             // haze at the edge
    if(o.S) s+=softShade(x,y,r,o.S,{op:o.night==null?0.62:o.night});
    if(r>=40 && Sn && o.lights!==false){
      var li='';
      for(i=0;i<CITY.length;i+=2){ var Q=surf(F,CITY[i],CITY[i+1]); if(Q[2]>0.12 && dot(Q,Sn)<-0.14) li+=circle(x+r*Q[0],y+r*Q[1],Math.max(0.8,r*0.008),''); }
      if(li) s+='<g fill="#ffdca3" opacity=".85">'+li+'</g>';
    }
    s+='</g><circle '+disc+' fill="none" stroke="#9fd0ff" stroke-width="'+f(Math.max(1,r*0.02))+'" opacity=".45"/>';
    (o.pins||[]).forEach(function(p){
      var P=surf(F,p.lat,p.lon); if(P[2]<-0.02) return;
      var q=proj(x,y,r,P), pr=Math.max(3,r*0.06);
      s+='<circle cx="'+f(q[0])+'" cy="'+f(q[1])+'" r="'+f(pr+1.6)+'" fill="#fff"/><circle cx="'+f(q[0])+'" cy="'+f(q[1])+'" r="'+f(pr)+'" fill="'+(p.col||'#ff4d4d')+'"/>';
    });
    if(o.axis){
      var L=o.axisLen||1.4, col=o.axisCol||'#e8edf7';
      [1,-1].forEach(function(sg){
        var n=[F.n[0]*sg,F.n[1]*sg,F.n[2]*sg], t0=1;
        if(n[2]<0){                       // this pole is round the back: the stick shows only outside the disc
          var pl=Math.sqrt(n[0]*n[0]+n[1]*n[1]); if(pl*L<=1) return; t0=1/pl;
        }
        var a=[x+r*n[0]*t0, y+r*n[1]*t0], b=[x+r*n[0]*L, y+r*n[1]*L];
        s+='<line x1="'+f(a[0])+'" y1="'+f(a[1])+'" x2="'+f(b[0])+'" y2="'+f(b[1])+'" stroke="'+col+'" stroke-width="'+f(Math.max(1.4,r*0.035))+'" stroke-linecap="round"/>';
        if(o.poles){
          var q=[x+r*n[0]*(L+0.18)+0, y+r*n[1]*(L+0.18)];
          s+=txt(q[0], q[1]+4, sg>0?'N':'S', {a:'middle', fs:o.poleFs||12, w:600});
        }
      });
    }
    return s;
  }
  // The night side with a soft edge and no blur filter (quick enough to redraw every frame): a few dark caps one inside the
  // other, each a ring round the point facing away from the Sun, cut off at the edge of the globe like the land.
  var FLAT={a:[1,0,0],b:[0,1,0],n:[0,0,1]};
  function softShade(x,y,r,S,o){
    o=o||{};
    var A=norm([-S[0],-S[1],-S[2]]), e1=norm(cross(Math.abs(A[2])>0.9?[1,0,0]:[0,0,1],A)), e2=cross(A,e1), n=r>=10?(r>=100?12:r>=50?8:4):1, wd=(o.soft==null?5:o.soft)*D2R;
    var op=o.op==null?0.62:o.op, a1=1-Math.pow(1-op,1/n), d='', out='', fill=o.fill||'#030612';
    if(Math.abs(A[2])<0.02 && r>=10){
      // the Sun is side on, so the edge of the night is a straight line: one shape with a gradient across it does the whole job
      var id=nid('ng'), k=r*Math.sin(wd);
      return '<defs><linearGradient id="'+id+'" gradientUnits="userSpaceOnUse" x1="'+f(x-A[0]*k)+'" y1="'+f(y-A[1]*k)+'" x2="'+f(x+A[0]*k)+'" y2="'+f(y+A[1]*k)+'"><stop offset="0" stop-color="'+fill+'" stop-opacity="0"/><stop offset="1" stop-color="'+fill+'" stop-opacity="'+op+'"/></linearGradient></defs>'
        +'<circle cx="'+f(x)+'" cy="'+f(y)+'" r="'+f(r)+'" fill="url(#'+id+')"/>';
    }
    for(var j=0;j<n;j++){
      var rho=Math.PI/2+(n>1?wd*(1-2*j/(n-1)):0), V=[], cr=Math.cos(rho), sr=Math.sin(rho);
      for(var i=0;i<60;i++){ var t=-TAU*i/60, ct=Math.cos(t), st=Math.sin(t); V.push([cr*A[0]+sr*(ct*e1[0]+st*e2[0]), cr*A[1]+sr*(ct*e1[1]+st*e2[1]), cr*A[2]+sr*(ct*e1[2]+st*e2[2])]); }
      d=capPath(V,FLAT,x,y,r);
      if(d) out+='<path d="'+d+'"/>';
    }
    return out?'<g fill="'+fill+'" fill-opacity="'+a1.toFixed(3)+'">'+out+'</g>':'';
  }
  // where a place is drawn on a globe drawn with the same o (and whether it can be seen)
  function place(x,y,r,o,lat,lon){ var P=surf(frame(o),lat,lon); var q=proj(x,y,r,P); return {x:q[0], y:q[1], z:P[2]}; }

  // ---------- a star: a bright point with a glow and four spikes (30 Nov 2026) ----------
  // star(x, y, r, col, o): r the radius of the bright middle; o.glow the glow's radius as a multiple of r (default 4.5),
  // o.spikes false for none (they are drawn from r 2), o.op opacity.
  function star(x,y,r,col,o){
    o=o||{}; col=col||'#ffffff';
    var g=nid('st'), k=o.glow==null?4.5:o.glow, s='<defs><radialGradient id="'+g+'"><stop offset="0" stop-color="'+col+'" stop-opacity=".75"/><stop offset=".3" stop-color="'+col+'" stop-opacity=".3"/><stop offset="1" stop-color="'+col+'" stop-opacity="0"/></radialGradient></defs>';
    s+='<g'+(o.op!=null?' opacity="'+(+o.op).toFixed(2)+'"':'')+'>'+circle(x,y,r*k,'fill="url(#'+g+')"');
    if(r>=2 && o.spikes!==false){
      var L=r*k*1.15, w=r*0.42;
      s+='<path d="M'+f(x-L)+' '+f(y)+' L'+f(x)+' '+f(y-w)+' L'+f(x+L)+' '+f(y)+' L'+f(x)+' '+f(y+w)+' Z M'+f(x)+' '+f(y-L)+' L'+f(x+w)+' '+f(y)+' L'+f(x)+' '+f(y+L)+' L'+f(x-w)+' '+f(y)+' Z" fill="'+col+'" opacity=".5"/>';
    }
    return s+circle(x,y,r,'fill="'+col+'"')+circle(x,y,r*0.55,'fill="#ffffff" opacity=".85"')+'</g>';
  }

  // ---------- a galaxy (30 Nov 2026) ----------
  // galaxy(x, y, R, o): R its radius. o.rot turned by this many degrees, o.tilt how round it looks (1 face on, .3 nearly
  // edge on; default .7), o.op opacity, o.kind 'spiral' (default), 'bar' (a barred spiral like the Milky Way) or 'oval'
  // (an elliptical galaxy: no arms), o.arms 2 or 4, o.seed.
  // A soft warm middle, blue-white arms (two strokes each, a wide faint one under a thin bright one) with pink and blue
  // star-forming knots along them from R 26. Under R 5 it is a glow with a bright middle.
  function galaxy(x,y,R,o){
    o=o||{};
    var g=nid('gx'), rot=(o.rot||0)*D2R, tilt=o.tilt==null?0.7:o.tilt, kind=o.kind||'spiral', cr=Math.cos(rot), sr=Math.sin(rot), sd=o.seed||1, i, k;
    function P(u,v){ var a=u*R, b=v*R*tilt; return [x+a*cr-b*sr, y+a*sr+b*cr]; }
    var tf=' transform="rotate('+f(rot/D2R)+' '+f(x)+' '+f(y)+')"';
    var s='<defs><radialGradient id="'+g+'"><stop offset="0" stop-color="#fff4d6" stop-opacity=".95"/><stop offset=".22" stop-color="#ffe9c0" stop-opacity=".6"/><stop offset=".55" stop-color="#c9d8ff" stop-opacity=".28"/><stop offset="1" stop-color="#c9d8ff" stop-opacity="0"/></radialGradient></defs>';
    s+='<g'+(o.op!=null?' opacity="'+(+o.op).toFixed(2)+'"':'')+'>';
    s+='<ellipse cx="'+f(x)+'" cy="'+f(y)+'" rx="'+f(R*(kind==='oval'?1:1.12))+'" ry="'+f(R*tilt*(kind==='oval'?1:1.12))+'" fill="url(#'+g+')"'+tf+'/>';
    if(kind!=='oval' && R>=5){
      var arms=o.arms||2, B=0.3, r0=kind==='bar'?0.2:0.1, tmax=Math.log(0.98/r0)/B, wide='', thin='', knots='';
      for(k=0;k<arms;k++){
        var d='';
        for(i=0;i<=28;i++){ var t=tmax*i/28, rr=r0*Math.exp(B*t), a=t+k*TAU/arms, q=P(rr*Math.cos(a), rr*Math.sin(a)); d+=(i?'L':'M')+f(q[0])+' '+f(q[1]); }
        wide+=d; thin+=d;
        if(R>=26) for(i=0;i<14;i++){ var t2=tmax*(0.25+0.75*hash(sd*31+k*40+i)), r2=r0*Math.exp(B*t2)*(1+0.08*(hash(sd*7+k*50+i)-0.5)), a2=t2+k*TAU/arms, q2=P(r2*Math.cos(a2), r2*Math.sin(a2));
          knots+=circle(q2[0],q2[1],Math.max(0.7,R*0.014*(0.6+hash(i+k*9+sd))),'fill="'+(i%3?'#bfd4ff':'#ff9fb8')+'" opacity=".85"'); }
      }
      s+='<path d="'+wide+'" fill="none" stroke="#9db8ff" stroke-width="'+f(Math.max(2.2,R*0.26))+'" stroke-linecap="round" stroke-linejoin="round" opacity=".16"/>'
        +'<path d="'+wide+'" fill="none" stroke="#b9cdff" stroke-width="'+f(Math.max(1.5,R*0.13))+'" stroke-linecap="round" stroke-linejoin="round" opacity=".3"/>'
        +'<path d="'+thin+'" fill="none" stroke="#eef3ff" stroke-width="'+f(Math.max(0.8,R*0.04))+'" stroke-linecap="round" stroke-linejoin="round" opacity=".8"/>'+knots;
      if(kind==='bar'){ var b0=P(-0.22,0), b1=P(0.22,0); s+='<line x1="'+f(b0[0])+'" y1="'+f(b0[1])+'" x2="'+f(b1[0])+'" y2="'+f(b1[1])+'" stroke="#ffe9c0" stroke-width="'+f(Math.max(1.2,R*0.09))+'" stroke-linecap="round" opacity=".8"/>'; }
    }
    s+='<ellipse cx="'+f(x)+'" cy="'+f(y)+'" rx="'+f(Math.max(0.8,R*(kind==='oval'?0.2:0.12)))+'" ry="'+f(Math.max(0.7,R*(kind==='oval'?0.2:0.12)*Math.max(tilt,0.6)))+'" fill="#fff6d8"'+tf+'/>';
    return s+'</g>';
  }

  return {sky:sky, txt:txt, sun:sun, rays:rays, shade:shade, nightPts:nightPts, moon:moon, earth:earth, place:place, frame:frame, surf:surf, f:f, hash:hash,
    star:star, galaxy:galaxy};
})();
