/* Planet kit: the planets as lit, shaded balls with their own markings (see tools/ANIMATION-STYLE.md, "The planet kit").
   Master copy: tools/planet-kit/kit.js. Copied into pages by tools/planet-kit.py; never edit the copy in a page.
   Every function returns SVG markup as a string, in the caller's own units. Directions are [right, down, towards the viewer], as in the space kit. */
var PK=(function(){
  var uid=0;
  function f(n){ return String(Math.round(n*100)/100); }
  function nid(){ return 'pk'+(uid++); }
  function hash(n){ var x=Math.sin(n*127.1+311.7)*43758.5453; return x-Math.floor(x); }
  // c: light, middle, dark. bands: [top, bottom, colour, opacity] with y in radii (-1 the north pole, 1 the south pole). flat: polar radius / equatorial radius.
  var LOOK={
    Mercury:{c:['#e2dcd2','#aaa399','#56514b']},
    Venus:{c:['#fdf4d6','#ecd7a0','#a8813f']},
    Mars:{c:['#f4b488','#d7744a','#7c3319']},
    Jupiter:{c:['#f7ead3','#e6d0ae','#8e6a4b'],flat:.935,bands:[[-1,-.74,'#9a8672',.75],[-.63,-.55,'#b58a66',.7],[-.47,-.42,'#c9a37e',.45],[-.35,-.13,'#a65f38',.92],[-.13,.11,'#f6ebd2',.75],[.11,.35,'#b06d47',.85],[.5,.58,'#b89270',.65],[.66,.7,'#c2a183',.45],[.76,1,'#94806f',.75]]},
    Saturn:{c:['#fbf0c9','#ead7a2','#9c8452'],flat:.9,bands:[[-1,-.8,'#a89466',.7],[-.66,-.56,'#cdb57e',.6],[-.36,-.24,'#d6bd86',.6],[-.08,.08,'#fbf2cf',.65],[.24,.38,'#cfb47c',.6],[.58,.7,'#c2a976',.6],[.82,1,'#9f8e68',.7]]},
    Uranus:{c:['#e6fafa','#b5e4e8','#5fa3b0'],bands:[[-1,-.72,'#dff7f7',.5],[.1,.3,'#a5d9df',.35]]},
    Neptune:{c:['#a9c2ff','#4d73da','#1b2f7c'],bands:[[-1,-.78,'#3b5bc2',.6],[-.3,-.16,'#6c8ee8',.4],[.14,.34,'#3a5ac0',.5],[.74,1,'#2f4cae',.6]]},
    Io:{c:['#fbf3a8','#e4cf5c','#8a7424']}, Europa:{c:['#ffffff','#e3ddd0','#8d8474']}, Ganymede:{c:['#e3dccf','#a79a88','#544b40']}, Callisto:{c:['#b3a898','#7a6f61','#3a342d']}
  };
  function sunDir(S){
    S=S||[-.62,-.38,.69]; var l=Math.sqrt(S[0]*S[0]+S[1]*S[1]+S[2]*S[2])||1, p=Math.sqrt(S[0]*S[0]+S[1]*S[1])||1e-6;
    return {u:S[0]/p, v:S[1]/p, p:p/l, z:Math.max(.06,Math.min(1,S[2]/l))};
  }
  // the lit ball: colours c, lit from o.S; `inside` is drawn over the colour and under the shading, clipped to the ball
  function ball(x,y,r,c,o,inside){
    o=o||{}; var d=sunDir(o.S), id=nid(), s='', nt=o.night===undefined?.74:o.night;
    var D=r*(1-d.z*d.z)/(2*d.z), rho=D+r*d.z, soft=r*(o.soft===undefined?.22:o.soft), G=rho+soft;
    s+='<defs><radialGradient id="'+id+'a" cx="'+f(.5+d.u*d.p*.32)+'" cy="'+f(.5+d.v*d.p*.32)+'" r=".8"><stop offset="0" stop-color="'+c[0]+'"/><stop offset=".5" stop-color="'+c[1]+'"/><stop offset="1" stop-color="'+c[2]+'"/></radialGradient>';
    if(r>=3) s+='<radialGradient id="'+id+'n" gradientUnits="userSpaceOnUse" cx="'+f(x+d.u*D)+'" cy="'+f(y+d.v*D)+'" r="'+f(G)+'"><stop offset="'+f(Math.max(0,(rho-soft)/G))+'" stop-color="#03050c" stop-opacity="0"/><stop offset="1" stop-color="#03050c" stop-opacity="'+nt+'"/></radialGradient>'
      +'<radialGradient id="'+id+'l"><stop offset=".72" stop-color="#03050c" stop-opacity="0"/><stop offset="1" stop-color="#03050c" stop-opacity=".42"/></radialGradient>';
    if(inside) s+='<clipPath id="'+id+'c"><circle cx="'+f(x)+'" cy="'+f(y)+'" r="'+f(r)+'"/></clipPath>';
    s+='</defs><circle cx="'+f(x)+'" cy="'+f(y)+'" r="'+f(r)+'" fill="url(#'+id+'a)"/>';
    if(inside) s+='<g clip-path="url(#'+id+'c)">'+inside+'</g>';
    if(r>=3) s+='<circle cx="'+f(x)+'" cy="'+f(y)+'" r="'+f(r)+'" fill="url(#'+id+'l)"/><circle cx="'+f(x)+'" cy="'+f(y)+'" r="'+f(r+.2)+'" fill="url(#'+id+'n)"/>';
    return s;
  }
  // a belt with wavy edges, so the cloud tops look turbulent
  function belt(x,y,r,b,seed,wave){
    var n=wave?18:1, top=[], bot=[], i, X;
    for(i=0;i<=n;i++){ X=x-r+2*r*i/n;
      top.push(f(X)+' '+f(y+b[0]*r+(wave?(hash(seed+i*1.7)-.5)*wave:0)));
      bot.unshift(f(X)+' '+f(y+b[1]*r+(wave?(hash(seed+9+i*2.3)-.5)*wave:0))); }
    return '<path d="M'+top.concat(bot).join(' L')+' Z" fill="'+b[2]+'" opacity="'+b[3]+'"/>';
  }
  // a marking at a longitude and latitude on a ball turned by `spin` degrees; returns null on the far side
  function at(x,y,r,lon,yy,spin){
    var a=(lon+(spin||0))*Math.PI/180, w=Math.sqrt(Math.max(0,1-yy*yy)), c=Math.cos(a);
    return c<=.08?null:{x:x+r*w*Math.sin(a), y:y+r*yy, k:c};
  }
  function marks(name,x,y,r,o){
    var s='', L=LOOK[name], sp=o.spin||0, q, i, id;
    if(o.pole){      // seen from above a pole: the belts are rings round it
      (L.bands||[]).forEach(function(b){ if(b[1]>0 || b[0]<=-1) return; var r1=r*Math.sqrt(1-b[0]*b[0]), r2=r*Math.sqrt(1-b[1]*b[1]);
        s+='<circle cx="'+f(x)+'" cy="'+f(y)+'" r="'+f((r1+r2)/2)+'" fill="none" stroke="'+b[2]+'" stroke-width="'+f(Math.max(.6,r2-r1))+'" opacity="'+b[3]+'"/>'; });
      if(L.bands) s+='<circle cx="'+f(x)+'" cy="'+f(y)+'" r="'+f(r*.3)+'" fill="'+L.bands[0][2]+'" opacity="'+L.bands[0][3]+'"/>';
      return s;
    }
    if(L.bands && r>=5){
      var blur=r>=26 && !o.fast; if(blur){ id=nid(); s+='<defs><filter id="'+id+'" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="'+f(r*.011)+'"/></filter></defs><g filter="url(#'+id+')">'; }
      L.bands.forEach(function(b,j){ if(r<12 && b[1]-b[0]<.12) return; s+=belt(x,y,r,b,j*31+7,(name==='Jupiter' && r>=26)?r*.035:0); });
      if(blur) s+='</g>';
    }
    if(name==='Jupiter' && r>=9){
      q=at(x,y,r,25,.4,sp);
      if(q){ s+='<ellipse cx="'+f(q.x)+'" cy="'+f(q.y)+'" rx="'+f(r*.2*q.k)+'" ry="'+f(r*.115)+'" fill="#f1e2c6" opacity=".9"/>'
        +'<ellipse cx="'+f(q.x)+'" cy="'+f(q.y)+'" rx="'+f(r*.155*q.k)+'" ry="'+f(r*.085)+'" fill="#bf5536"/>';
        if(r>=26) s+='<ellipse cx="'+f(q.x-r*.02)+'" cy="'+f(q.y-r*.012)+'" rx="'+f(r*.09*q.k)+'" ry="'+f(r*.045)+'" fill="#d9795a" opacity=".85"/>'; }
      if(r>=26){
        [[-70,.62],[-38,.63],[-8,.62],[62,.63]].forEach(function(m){ q=at(x,y,r,m[0],m[1],sp); if(q) s+='<ellipse cx="'+f(q.x)+'" cy="'+f(q.y)+'" rx="'+f(r*.035*q.k)+'" ry="'+f(r*.024)+'" fill="#fbf4e2" opacity=".9"/>'; });
        [-60,-30,5,40,70].forEach(function(lon,j){ q=at(x,y,r,lon,-.12,sp); if(q) s+='<path d="M'+f(q.x)+' '+f(q.y)+' q'+f(r*.06*q.k)+' '+f(r*.07)+' '+f(r*.2*q.k)+' '+f(r*.085)+'" fill="none" stroke="#7d8798" stroke-width="'+f(r*.014)+'" stroke-linecap="round" opacity=".45"/>'; });
        [[-50,-.25],[10,-.22],[55,.22],[-20,.25]].forEach(function(m){ q=at(x,y,r,m[0],m[1],sp); if(q) s+='<ellipse cx="'+f(q.x)+'" cy="'+f(q.y)+'" rx="'+f(r*.1*q.k)+'" ry="'+f(r*.018)+'" fill="#6e3a22" opacity=".5"/>'; });
      }
    }
    if(name==='Saturn' && r>=26){ q=at(x,y,r,-20,-.3,sp); if(q) s+='<ellipse cx="'+f(q.x)+'" cy="'+f(q.y)+'" rx="'+f(r*.07*q.k)+'" ry="'+f(r*.022)+'" fill="#fff8e0" opacity=".7"/>'; }
    if(name==='Neptune' && r>=9){
      q=at(x,y,r,-22,.24,sp); if(q) s+='<ellipse cx="'+f(q.x)+'" cy="'+f(q.y)+'" rx="'+f(r*.2*q.k)+'" ry="'+f(r*.11)+'" fill="#22367f" opacity=".85"/>';
      if(r>=14) [[-30,.07,.2],[30,-.42,.26],[45,.5,.16]].forEach(function(m){ q=at(x,y,r,m[0],m[1],sp); if(q) s+='<path d="M'+f(q.x-r*m[2]*q.k/2)+' '+f(q.y)+' q'+f(r*m[2]*q.k/2)+' '+f(-r*.035)+' '+f(r*m[2]*q.k)+' 0" fill="none" stroke="#f4f8ff" stroke-width="'+f(r*.035)+'" stroke-linecap="round" opacity=".8"/>'; });
    }
    if(name==='Uranus' && r>=14) s+='<ellipse cx="'+f(x-r*.5)+'" cy="'+f(y-r*.1)+'" rx="'+f(r*.5)+'" ry="'+f(r*.75)+'" fill="#f1fdfd" opacity=".13"/>';
    if(name==='Venus' && r>=8){
      [[-.55,.3],[-.1,.5],[.35,.36]].forEach(function(m,j){ s+='<path d="M'+f(x-r)+' '+f(y+m[0]*r-r*.2)+' Q'+f(x+r*m[1])+' '+f(y+m[0]*r+r*.05)+' '+f(x+r)+' '+f(y+m[0]*r-r*.28)+'" fill="none" stroke="'+(j%2?'#fffbe8':'#c9a660')+'" stroke-width="'+f(r*(j%2?.1:.14))+'" opacity=".45"/>'; });
    }
    if(name==='Mars'){
      if(r>=4) s+='<ellipse cx="'+f(x)+'" cy="'+f(y-r*.97)+'" rx="'+f(r*.42)+'" ry="'+f(r*.16)+'" fill="#fdfaf5"/>';
      if(r>=7){
        s+='<ellipse cx="'+f(x)+'" cy="'+f(y+r*.99)+'" rx="'+f(r*.3)+'" ry="'+f(r*.09)+'" fill="#fdfaf5" opacity=".9"/>';
        [[-15,-.05,.16,.3,-18],[20,.3,.34,.12,8],[-55,.35,.2,.1,-10],[60,-.35,.22,.11,14],[130,.1,.3,.14,0],[-140,-.2,.24,.16,20],[-100,.45,.26,.1,-6]].forEach(function(m){
          q=at(x,y,r,m[0],m[1],sp); if(q) s+='<ellipse cx="'+f(q.x)+'" cy="'+f(q.y)+'" rx="'+f(r*m[2]*q.k)+'" ry="'+f(r*m[3])+'" transform="rotate('+m[4]+' '+f(q.x)+' '+f(q.y)+')" fill="#6f3a26" opacity=".5"/>'; });
        q=at(x,y,r,75,.1,sp); if(q && r>=12) s+='<ellipse cx="'+f(q.x)+'" cy="'+f(q.y)+'" rx="'+f(r*.3*q.k)+'" ry="'+f(r*.04)+'" fill="#5a2a1c" opacity=".55"/>';
      }
    }
    if(name==='Mercury' && r>=7){
      for(i=0;i<(r>=14?16:8);i++){ var a=hash(i*3.1)*6.283, d=Math.sqrt(hash(i*5.3))*.86, cr=r*(.04+.09*hash(i*7.7)), k=Math.sqrt(1-d*d*.8), cx=x+r*d*Math.cos(a), cy=y+r*d*Math.sin(a);
        s+='<ellipse cx="'+f(cx)+'" cy="'+f(cy)+'" rx="'+f(cr*k)+'" ry="'+f(cr)+'" transform="rotate('+f(a*57.3)+' '+f(cx)+' '+f(cy)+')" fill="#6a645d" opacity=".5"/>'
          +'<ellipse cx="'+f(cx+cr*.18)+'" cy="'+f(cy+cr*.18)+'" rx="'+f(cr*k*.72)+'" ry="'+f(cr*.72)+'" transform="rotate('+f(a*57.3)+' '+f(cx)+' '+f(cy)+')" fill="#cfc9bf" opacity=".4"/>'; }
      if(r>=14) for(i=0;i<5;i++) s+='<line x1="'+f(x+r*.3)+'" y1="'+f(y+r*.45)+'" x2="'+f(x+r*.3+r*.5*Math.cos(i*1.26+.4))+'" y2="'+f(y+r*.45+r*.5*Math.sin(i*1.26+.4))+'" stroke="#e9e4da" stroke-width="'+f(r*.02)+'" opacity=".35"/>';
    }
    return s;
  }
  // Saturn's rings, in units of the planet's radius: the faint C ring, the bright B ring, the Cassini division, the A ring
  var RINGS=[[1.24,1.53,'#8f8164',.42],[1.53,1.95,'#e9d8a8',.96],[2.03,2.27,'#cfbd8e',.9]];
  function halfRing(x,y,R1,R2,k,front){
    var a=front?0:1;
    return 'M'+f(x-R2)+' '+f(y)+' A'+f(R2)+' '+f(R2*k)+' 0 0 '+a+' '+f(x+R2)+' '+f(y)+' L'+f(x+R1)+' '+f(y)+' A'+f(R1)+' '+f(R1*k)+' 0 0 '+(1-a)+' '+f(x-R1)+' '+f(y)+' Z';
  }
  function rings(x,y,r,o,front){
    o=o||{}; var k=o.open===undefined?.2:o.open, s='', d=sunDir(o.S), id=nid(), all='';
    RINGS.forEach(function(g){ if(r<8 && g[3]<.7) return; var p=halfRing(x,y,g[0]*r,g[1]*r,k,front); all+=p+' '; s+='<path d="'+p+'" fill="'+g[2]+'" opacity="'+g[3]+'"/>'; });
    if(r>=18){
      [[1.62,'#c9b683',.7],[1.72,'#f6e9c0',.7],[1.83,'#d2bf8c',.7],[1.9,'#f3e4b6',.6],[2.12,'#b9a87c',.6]].forEach(function(g){
        s+='<path d="M'+f(x-g[0]*r)+' '+f(y)+' A'+f(g[0]*r)+' '+f(g[0]*r*k)+' 0 0 '+(front?0:1)+' '+f(x+g[0]*r)+' '+f(y)+'" fill="none" stroke="'+g[1]+'" stroke-width="'+f(r*.022)+'" opacity="'+g[2]+'"/>'; });
      s+='<path d="M'+f(x-2.21*r)+' '+f(y)+' A'+f(2.21*r)+' '+f(2.21*r*k)+' 0 0 '+(front?0:1)+' '+f(x+2.21*r)+' '+f(y)+'" fill="none" stroke="#4d4633" stroke-width="'+f(r*.008)+'" opacity=".7"/>';
      // the planet's shadow across the rings, on the side away from the Sun
      var sd=d.u<=0?1:-1, x0=sd>0?x:x-2.4*r;
      s+='<defs><clipPath id="'+id+'"><path d="'+all+'"/></clipPath></defs><rect x="'+f(x0)+'" y="'+f(y-r*k*.98)+'" width="'+f(2.4*r)+'" height="'+f(2*r*k*.98)+'" fill="#05070d" opacity="'+f(.62*d.p)+'" clip-path="url(#'+id+')"/>';
    }
    return s;
  }
  // PK.planet(name, x, y, r, {S, spin, night, tilt, open, fast, rings, pole})
  function planet(name,x,y,r,o){
    o=o||{}; var L=LOOK[name]; if(!L) return '';
    var k=(L.flat && r>=14 && !o.pole)?L.flat:1, s='', body, ring=name==='Saturn' && o.rings!==false && r>=3;
    body=ball(x,y,r,L.c,o,r>=4?marks(name,x,y,r,o):'');
    if(ring && r>=18){ var id=nid();      // the rings' shadow on the cloud tops
      body+='<defs><clipPath id="'+id+'"><circle cx="'+f(x)+'" cy="'+f(y)+'" r="'+f(r)+'"/></clipPath></defs><path d="M'+f(x-1.75*r)+' '+f(y+r*.07)+' A'+f(1.75*r)+' '+f(1.75*r*(o.open===undefined?.2:o.open)/k)+' 0 0 0 '+f(x+1.75*r)+' '+f(y+r*.07)+'" fill="none" stroke="#2a2213" stroke-width="'+f(r*.1)+'" opacity=".3" clip-path="url(#'+id+')"/>'; }
    if(k<1) body='<g transform="translate('+f(x)+' '+f(y)+') scale(1 '+k+') translate('+f(-x)+' '+f(-y)+')">'+body+'</g>';
    s=(ring?rings(x,y,r,o,false):'')+body+(ring?rings(x,y,r,o,true):'');
    if(o.tilt) s='<g transform="rotate('+f(o.tilt)+' '+f(x)+' '+f(y)+')">'+s+'</g>';
    return s;
  }
  return {planet:planet, ball:ball, rings:rings, look:LOOK, hash:hash};
})();
