/* IAL spec points 53 and 54 (Unit 2, Waves and Particle Nature of Light): electron diffraction, ring diameter D against 1/√V,
   the spacing d of the graphite atoms from the gradient. Not a numbered core practical. The IB E.2 page is
   electron-diffraction-practical.html (source practicals/electron-diffraction/); this copy uses IAL equations and wording.
   Model as in animations/electron-diffraction.html, in IAL terms: W = QV so eV = ½mv², p = mv, λ = h/p, nλ = d sin θ with
   n = 1 (spec 51), sin θ ≈ tan θ for small angles and D = 2L tan θ, so D = (2Lh / d√(2me)) × 1/√V. L = 13.5 cm.
   Constants: h = 6.63 × 10⁻³⁴ J s, mₑ = 9.11 × 10⁻³¹ kg, e = 1.60 × 10⁻¹⁹ C.
   No Do the Experiment tab (Alex, 9 Dec 2026: taking and plotting the readings is not required at this level; students play with the animation in Watch Experiment instead). The animation keeps its measure mode (?show=measure), no longer framed here.
   Question kinds and wording (22 Nov 2026, TODO 5v) from the IAL Past Paper Index and its mark schemes: WPH13 June 2019
   Q3 (measuring the first ring on a curved screen: calipers, diameter halved, several orientations, middle of the ring;
   interference as a wave property; λ against sin θ with gradient d), WPH13 June 2023 Q3(a) (vernier calipers: smaller
   resolution, no parallax, tips fit the curved screen; reserved), WPH12 Oct 2022 Q11 and Oct 2023 Q15 (diffraction and
   interference, maxima from constructive interference, regular structure, λ similar to the gaps between atoms; W = QV,
   ½mv², more momentum → shorter λ → smaller rings; reserved), WPH12 June 2025 Q15(b)(i) and WPH14 Jan 2024 Q15 (λ from an
   accelerating p.d. and the p.d. for a given λ; reserved, wording only). No question copies a paper's scenario or numbers. */
function examPart(body,head,q,bullets){
  body.appendChild(mk('p','sub',head));
  body.appendChild(mk('p','',FR(q)));
  const d=mk('details','');
  d.innerHTML='<summary>Check your answer</summary><div><ul>'+bullets.map(b=>'<li>'+FR(b)+'</li>').join('')+'</ul></div>';
  body.appendChild(d);
}
function resTable(head,rows){
  const t=mk('div','table-scroll');
  t.innerHTML='<table class="units res-tbl"><thead><tr>'+head.map(h=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody>'+
    rows.map(r=>'<tr>'+r.map(c=>'<td>'+(c==null?'<b>?</b>':c)+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
  return t;
}
const retry=g=>rnd=>{for(let i=0;i<80;i++){const r=g(rnd);if(r)return r;}return g(rnd);};
const SUP={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
const sf=(v,p)=>{const s=(+v).toExponential((p||3)-1).split('e');return s[0]+' × 10'+String(+s[1]).replace(/./g,c=>SUP[c]||c);};
const CONSTS='Use h = 6.63 × 10⁻³⁴ J s, mₑ = 9.11 × 10⁻³¹ kg and e = 1.60 × 10⁻¹⁹ C. Type powers of ten as 2.1e-10 or 2.1×10^-10.';
const XS='<tspan dy="-6" font-size="75%">−½</tspan><tspan dy="6"></tspan>';   // V^−½ in an SVG axis label
const H=6.63e-34,ME=9.11e-31,EC=1.60e-19,C=3.00e8,RT=Math.sqrt(2*ME*EC);   // √(2me) = 5.399 × 10⁻²⁵
// The electron diffraction animation, framed at IAL level (frameAct cannot add &level).
function edFrame(panel,show,title){
  const w=mk('div','anim-wrap');
  w.innerHTML='<iframe class="anim-frame" src="animations/electron-diffraction.html?embed&level=ial'+(show?'&show='+show:'')+'" title="'+title+'"></iframe><p class="anim-open"><a href="animations/electron-diffraction.html?level=ial">Open the electron diffraction animation full screen &rarr;</a></p>';
  $('#panel-'+panel+' .acts').appendChild(w);
}

/* ================= 1. OVERVIEW ================= */
{
  const body=act('overview','Fill in the blanks','The practical in one passage','Drag a word into each gap, or tap a word and then tap a gap. Some words are not needed.');
  const parts=[
    'Electrons are released from a hot cathode and accelerated through a ',['b1','potential difference'],', V, in an evacuated tube, so each gains kinetic energy eV. They pass through a thin film of ',['b2','graphite'],
    ', whose atoms are arranged in regular layers. The graphite acts as a diffraction grating: the electrons are ',['b3','diffracted'],' and form bright ',['b4','rings'],' on the screen, where the diffracted electrons interfere constructively. Diffraction and interference are wave properties. This is evidence of the wave nature of matter. Each electron has a de Broglie wavelength λ = [[h|p]], and diffraction is clear because λ is similar to the ',['b5','spacing'],
    ' of the atoms. Raising V gives the electrons more ',['b6','momentum'],', so λ is shorter and the rings get ',['b7','smaller'],'. Measure the diameter D of each ring at each voltage.'
  ];
  const cloze=mk('div','cloze'),slots=[],chips=[];
  parts.forEach(p=>{
    if(typeof p==='string')cloze.insertAdjacentHTML('beforeend',FR(p));
    else{const s=mk('span','blank');cloze.appendChild(s);slots.push({id:p[0],el:s,answer:p[1]});if(!chips.some(c=>c.text===p[1]))chips.push({id:'c-'+p[0],text:p[1]});}
  });
  ['larger','refracted','current','V²'].forEach((t,i)=>chips.push({id:'d'+i,text:t}));
  body.appendChild(cloze);
  body.appendChild(mk('div','pool-label','Word bank'));
  const pool=mk('div','chip-pool');body.appendChild(pool);
  const g={};
  const b=bar(body,[{label:'Check answers',primary:true,fn:()=>g.check()},{label:'Shuffle again',fn:()=>g.reset()}]);
  const score=mk('span','score');b.el.insertBefore(score,b.msg);
  Object.assign(g,createBlankGame({fill:true,palette:true,slots,pool,chips,msg:b,score,isCorrect:(c,s)=>c.text===s.answer}));
}

/* ================= 2. METHOD ================= */
{
  const body=act('method','Order','Carry out the practical','Put the steps in the order you would do them. Drag the ≡ handle, or use the ▲▼ buttons.');
  createReorder({host:body,steps:[
    {id:'a',text:'With the supplies switched off, connect the heater supply and the high-voltage supply to the electron diffraction tube (anode positive, cathode negative).'},
    {id:'b',text:'Darken the room, switch on the heater and let the cathode warm up.'},
    {id:'c',text:'Set the accelerating voltage to 2.0 kV and read it on the supply.'},
    {id:'d',text:'Measure the diameter of the inner ring and of the outer ring, to the middle of each bright line, in several directions, and take the mean.'},
    {id:'e',text:'Raise the voltage in steps of 0.5 kV up to 5.0 kV, measuring both rings at each voltage.'}
  ],constraints:[['a','b'],['b','c'],['c','d'],['d','e']],
  why:'The circuit is joined up with the supplies off, and the tube must be warm before any reading. Each ring is measured at one voltage before the voltage is raised.'});
}
{
  const body=act('method','Match','What each piece of equipment is for','Pair each piece of equipment with its job. Drag one card onto the other, or tap one card and then the other.');
  createMatchGame({host:body,leftTitle:'Equipment',rightTitle:'Its job',pairs:[
    {id:'t',l:'Evacuated glass tube',r:'Holds no air, so the electrons are not stopped or scattered by gas molecules'},
    {id:'c',l:'Heated cathode',r:'Releases electrons when it is hot (thermionic emission)'},
    {id:'s',l:'High-voltage supply, 2 to 5 kV',r:'Accelerates the electrons, giving each one kinetic energy eV'},
    {id:'g',l:'Thin graphite film',r:'Its regularly spaced layers of atoms diffract the electrons'},
    {id:'f',l:'Fluorescent screen',r:'Glows where electrons land, so the rings can be seen'},
    {id:'v',l:'Vernier calipers',r:'Measure a ring’s diameter across the curved screen with a small resolution'}
  ]});
}

/* ================= SHOW: the readings taken for you ================= */
{
  act('experiment','Your turn','Change the voltage','Press Switch on and watch the rings form. Press Keep these rings, then drag the voltage up or down: do the rings get bigger or smaller? Try 2.0 kV and 5.0 kV. Explain the change using the momentum of the electrons and their de Broglie wavelength.');
}
edFrame('experiment','','Electron diffraction animation: an electron gun, a graphite film and a screen in a glass tube, the high-voltage supply, the rings on the screen and a graph');

/* ================= 5. ANALYSIS ================= */
// λ against sin θ for one ring: a line through the origin whose gradient is d (nλ = d sin θ, n = 1).
const GL={xMin:0,xMax:0.25,yMin:0,yMax:3,xTicks:[0,0.05,0.1,0.15,0.2,0.25],yTicks:[0,0.5,1,1.5,2,2.5,3],xLabel:'sin θ',yLabel:'λ (×10⁻¹¹ m)',W:560,H:340};
{
  const body=act('graphs','Calculate','λ against sin θ','Hao works out the de Broglie wavelength λ of the electrons at each voltage and measures the angle θ of one ring. He plots λ against sin θ and draws the line of best fit. '+CONSTS);
  const split=mk('div','graph-split');body.appendChild(split);
  const g0=lineGraph(Object.assign({points:[[0,0]]},GL));
  const cross=(x,y)=>{const X=g0.gx(x),Y=g0.gy(y);return '<path d="M'+(X-5)+' '+(Y-5)+'l10 10M'+(X+5)+' '+(Y-5)+'l-10 10" stroke="var(--ink)" stroke-width="2"/>';};
  const pts=[[0.098,1.24],[0.112,1.38],[0.128,1.62],[0.145,1.80],[0.160,2.01],[0.181,2.25],[0.196,2.47]];
  split.appendChild(mk('div','graph-box',lineGraph(Object.assign({label:'Wavelength against sine of the angle: seven crosses close to a straight line through the origin and (0.20, 2.5)',
    segments:[{pts:[[0,0],[0.24,3.0]]}],extra:pts.map(p=>cross(p[0],p[1])).join('')},GL)).svg));
  const side=mk('div','graph-side');split.appendChild(side);
  createCalc({host:side,questions:[
    {q:'Use the gradient of the line to find the spacing d of the atoms that give this ring.',unit:'m',answer:1.25e-10,working:'first point = (0, 0)<br>second point = (0.20, 2.5 × 10⁻¹¹ m)<br>d = ?||nλ = d sin θ, with n = 1<br>λ = d × sin θ<br>y = m × x, so d = gradient<br>gradient = [[2.5 × 10⁻¹¹ − 0|0.20 − 0]]<br>d = 1.25 × 10⁻¹⁰ m',
     hints:['Compare λ = d sin θ with y = mx.','Read two points far apart on the line.']},
    {q:'Read λ when sin θ = 0.16, then find the accelerating p.d. that gives it.',unit:'V',answer:3770,working:'λ = 2.0 × 10⁻¹¹ m (read off the line)<br>V = ?||λ = [[h|p]]<br>p = [[6.63 × 10⁻³⁴|2.0 × 10⁻¹¹]]<br>p = 3.315 × 10⁻²³ kg m s⁻¹<br>p = m<sub>e</sub>v<br>v = [[3.315 × 10⁻²³|9.11 × 10⁻³¹]]<br>v = 3.639 × 10⁷ m s⁻¹<br>eV = ½m<sub>e</sub>v²<br>1.60 × 10⁻¹⁹ × V = ½ × 9.11 × 10⁻³¹ × (3.639 × 10⁷)²<br>1.60 × 10⁻¹⁹ × V = 6.032 × 10⁻¹⁶<br>V = [[6.032 × 10⁻¹⁶|1.60 × 10⁻¹⁹]]<br>V = 3770 V',
     hints:['At sin θ = 0.16 the line is at λ = 2.0 × 10⁻¹¹ m.','p = [[h|λ]], then v = [[p|m<sub>e</sub>]].','eV = ½m<sub>e</sub>v².']}
  ]});
}

/* ================= 6. CALCULATE ================= */
{
  const lamV=V=>H/Math.sqrt(2*ME*EC*V);
  const WHO=['Kenji','Arif','Mateo','Rohan','Leon','Minh','Hiroshi','Kabir'];
  const chainV=V=>{const W=EC*V,v=Math.sqrt(2*W/ME),p=ME*v,l=H/p;return {W,v,p,l};};
// One question per card, with hints (Alex, 10 Dec 2026); New problem gives another version
calcCards('calculate',[
  {title:'Accelerating p.d. for a wavelength',intro:'Use W = QV, E<sub>k</sub> = ½mv², p = mv, λ = [[h|p]] and nλ = d sin θ. '+CONSTS,q:{q:'Kenji wants electrons with a de Broglie wavelength of 2.50 × 10⁻¹¹ m. Through what potential difference must he accelerate them from rest?',unit:'V',answer:2410,
     working:'λ = 2.50 × 10⁻¹¹ m<br>V = ?||λ = [[h|p]]<br>2.50 × 10⁻¹¹ = [[6.63 × 10⁻³⁴|p]]<br>p = [[6.63 × 10⁻³⁴|2.50 × 10⁻¹¹]]<br>p = 2.652 × 10⁻²³ kg m s⁻¹<br>p = m<sub>e</sub>v<br>v = [[2.652 × 10⁻²³|9.11 × 10⁻³¹]]<br>v = 2.911 × 10⁷ m s⁻¹<br>eV = ½m<sub>e</sub>v²<br>1.60 × 10⁻¹⁹ × V = ½ × 9.11 × 10⁻³¹ × (2.911 × 10⁷)²<br>1.60 × 10⁻¹⁹ × V = 3.860 × 10⁻¹⁶<br>V = [[3.860 × 10⁻¹⁶|1.60 × 10⁻¹⁹]]<br>V = 2410 V',
     hints:['p = [[h|λ]].','v = [[p|m<sub>e</sub>]].','eV = ½m<sub>e</sub>v².'],
     make:rnd=>{const who=calcPick(rnd,WHO),l=calcPick(rnd,[1.50,1.80,2.00,2.20,2.50,3.00,3.50]),p=H/(l*1e-11),v=p/ME,Ek=0.5*ME*v*v,V=Ek/EC;
       return {q:`${who} wants electrons with a de Broglie wavelength of ${l.toFixed(2)} × 10⁻¹¹ m. Through what potential difference must he accelerate them from rest?`,unit:'V',answer:+V.toPrecision(3),
         hints:['p = [[h|λ]].','v = [[p|m<sub>e</sub>]].','eV = ½m<sub>e</sub>v².'],
         working:`λ = ${l.toFixed(2)} × 10⁻¹¹ m<br>V = ?||λ = [[h|p]]<br>${l.toFixed(2)} × 10⁻¹¹ = [[6.63 × 10⁻³⁴|p]]<br>p = [[6.63 × 10⁻³⁴|${l.toFixed(2)} × 10⁻¹¹]]<br>p = ${sf(p,4)} kg m s⁻¹<br>p = m<sub>e</sub>v<br>v = [[${sf(p,4)}|9.11 × 10⁻³¹]]<br>v = ${sf(v,4)} m s⁻¹<br>eV = ½m<sub>e</sub>v²<br>1.60 × 10⁻¹⁹ × V = ½ × 9.11 × 10⁻³¹ × (${sf(v,4)})²<br>1.60 × 10⁻¹⁹ × V = ${sf(Ek,4)}<br>V = [[${sf(Ek,4)}|1.60 × 10⁻¹⁹]]<br>V = ${calcNum(+V.toPrecision(3))} V`};}}},
  {title:'Wavelength after acceleration',intro:'Use W = QV, E<sub>k</sub> = ½mv², p = mv, λ = [[h|p]] and nλ = d sin θ. '+CONSTS,q:{q:'A spaceship’s electron microscope accelerates electrons from rest through 4.5 kV. What is their de Broglie wavelength?',unit:'m',answer:1.83e-11,
     working:'V = 4.5 kV = 4500 V<br>λ = ?||W = QV<br>W = 1.60 × 10⁻¹⁹ × 4500<br>W = 7.200 × 10⁻¹⁶ J<br>½m<sub>e</sub>v² = 7.200 × 10⁻¹⁶<br>v = √([[2 × 7.200 × 10⁻¹⁶|9.11 × 10⁻³¹]])<br>v = 3.976 × 10⁷ m s⁻¹<br>p = m<sub>e</sub>v<br>p = 9.11 × 10⁻³¹ × 3.976 × 10⁷<br>p = 3.622 × 10⁻²³ kg m s⁻¹<br>λ = [[h|p]]<br>λ = [[6.63 × 10⁻³⁴|3.622 × 10⁻²³]]<br>λ = 1.83 × 10⁻¹¹ m',
     hints:['W = QV, with V in volts.','½m<sub>e</sub>v² = W gives v.','p = m<sub>e</sub>v, then λ = [[h|p]].'],
     make:rnd=>{const kv=calcPick(rnd,[1.5,2.5,3.5,4.5,6.0,8.0,10]),ctx=calcPick(rnd,['A spaceship’s electron microscope accelerates','A Mars rover’s electron gun accelerates','An electron diffraction tube accelerates','A space probe’s electron beam instrument accelerates']),V=kv*1000,c=chainV(V);
       return {q:`${ctx} electrons from rest through ${kv} kV. What is their de Broglie wavelength?`,unit:'m',answer:+c.l.toPrecision(3),
         hints:['W = QV, with V in volts.','½m<sub>e</sub>v² = W gives v.','p = m<sub>e</sub>v, then λ = [[h|p]].'],
         working:`V = ${kv} kV = ${calcNum(V)} V<br>λ = ?||W = QV<br>W = 1.60 × 10⁻¹⁹ × ${calcNum(V)}<br>W = ${sf(c.W,4)} J<br>½m<sub>e</sub>v² = ${sf(c.W,4)}<br>v = √([[2 × ${sf(c.W,4)}|9.11 × 10⁻³¹]])<br>v = ${sf(c.v,4)} m s⁻¹<br>p = m<sub>e</sub>v<br>p = 9.11 × 10⁻³¹ × ${sf(c.v,4)}<br>p = ${sf(c.p,4)} kg m s⁻¹<br>λ = [[h|p]]<br>λ = [[6.63 × 10⁻³⁴|${sf(c.p,4)}]]<br>λ = ${sf(c.l)} m`};}}},
  {title:'Diameter of a ring',intro:'Use W = QV, E<sub>k</sub> = ½mv², p = mv, λ = [[h|p]] and nλ = d sin θ. '+CONSTS,q:{q:'Electrons accelerated through 3.0 kV pass through graphite with atom spacing d = 2.13 × 10⁻¹⁰ m. The screen is 14.0 cm from the graphite. Use nλ = d sin θ with n = 1 to find the diameter of the ring.',unit:'cm',answer:2.96,
     working:'V = 3000 V<br>d = 2.13 × 10⁻¹⁰ m<br>L = 0.140 m<br>D = ?||λ = [[h|√(2m<sub>e</sub>eV)]]<br>λ = [[6.63 × 10⁻³⁴|√(2 × 9.11 × 10⁻³¹ × 1.60 × 10⁻¹⁹ × 3000)]]<br>λ = 2.242 × 10⁻¹¹ m<br>λ = d sin θ<br>sin θ = [[2.242 × 10⁻¹¹|2.13 × 10⁻¹⁰]]<br>sin θ = 0.1053<br>θ = 6.04°<br>D = 2L tan θ<br>D = 2 × 0.140 × tan 6.04°<br>D = 0.0296 m = 2.96 cm',
     hints:['Find λ from eV = ½m<sub>e</sub>v², p = m<sub>e</sub>v and λ = [[h|p]].','sin θ = [[λ|d]].','The ring’s radius is L tan θ, so D = 2L tan θ.'],
     make:rnd=>{const kv=calcPick(rnd,[2.0,2.5,3.0,4.0,5.0]),dd=calcPick(rnd,[1.23,2.13]),Lc=calcPick(rnd,[12.0,13.5,14.0,15.0]),l=lamV(kv*1000),sn=l/(dd*1e-10),th=Math.asin(sn),D=2*Lc*Math.tan(th),deg=th*180/Math.PI;
       return {q:`Electrons accelerated through ${kv.toFixed(1)} kV pass through graphite with atom spacing d = ${dd.toFixed(2)} × 10⁻¹⁰ m. The screen is ${Lc.toFixed(1)} cm from the graphite. Use nλ = d sin θ with n = 1 to find the diameter of the ring.`,unit:'cm',answer:+D.toPrecision(3),
         hints:['Find λ from eV = ½m<sub>e</sub>v², p = m<sub>e</sub>v and λ = [[h|p]].','sin θ = [[λ|d]].','The ring’s radius is L tan θ, so D = 2L tan θ.'],
         working:`V = ${calcNum(kv*1000)} V<br>d = ${dd.toFixed(2)} × 10⁻¹⁰ m<br>L = ${(Lc/100).toFixed(3)} m<br>D = ?||λ = [[h|√(2m<sub>e</sub>eV)]]<br>λ = [[6.63 × 10⁻³⁴|√(2 × 9.11 × 10⁻³¹ × 1.60 × 10⁻¹⁹ × ${calcNum(kv*1000)})]]<br>λ = ${sf(l,4)} m<br>λ = d sin θ<br>sin θ = [[${sf(l,4)}|${dd.toFixed(2)} × 10⁻¹⁰]]<br>sin θ = ${sn.toFixed(4)}<br>θ = ${deg.toFixed(2)}°<br>D = 2L tan θ<br>D = 2 × ${(Lc/100).toFixed(3)} × tan ${deg.toFixed(2)}°<br>D = ${(D/100).toPrecision(3)} m = ${D.toPrecision(3)} cm`};}}},
  {title:'Wavelength from a speed',intro:'Use W = QV, E<sub>k</sub> = ½mv², p = mv, λ = [[h|p]] and nλ = d sin θ. '+CONSTS,hints:['p = mv, with mₑ = 9.11 × 10⁻³¹ kg.','λ = [[h|p]].'],q:{q:'A deep-sea research robot’s electron gun fires electrons at 2.5 × 10⁷ m s⁻¹. What is their de Broglie wavelength?',unit:'m',answer:2.91e-11,
     working:'v = 2.5 × 10⁷ m s⁻¹<br>λ = ?||p = m<sub>e</sub>v<br>p = 9.11 × 10⁻³¹ × 2.5 × 10⁷<br>p = 2.278 × 10⁻²³ kg m s⁻¹<br>λ = [[h|p]]<br>λ = [[6.63 × 10⁻³⁴|2.278 × 10⁻²³]]<br>λ = 2.91 × 10⁻¹¹ m',
     make:rnd=>{const v=calcPick(rnd,[1.5,2.0,2.5,3.2,4.0,4.8,6.0]),ctx=calcPick(rnd,['A deep-sea research robot’s electron gun fires','A Mars rover’s electron microscope fires','A drone’s electron beam sensor fires','A space probe’s electron gun fires']),p=ME*v*1e7,l=H/p;
       return {q:`${ctx} electrons at ${v.toFixed(1)} × 10⁷ m s⁻¹. What is their de Broglie wavelength?`,unit:'m',answer:+l.toPrecision(3),
         working:`v = ${v.toFixed(1)} × 10⁷ m s⁻¹<br>λ = ?||p = m<sub>e</sub>v<br>p = 9.11 × 10⁻³¹ × ${v.toFixed(1)} × 10⁷<br>p = ${sf(p,4)} kg m s⁻¹<br>λ = [[h|p]]<br>λ = [[6.63 × 10⁻³⁴|${sf(p,4)}]]<br>λ = ${sf(l)} m`};}}}
]);
}

/* ================= 7. ACCURACY AND SAFETY ================= */
{
  const body=act('accuracy','Sort','Better results or safer?','Sort each card into the right bin, then press Check.');
  createSortGame({host:body,cats:[
    {id:'a',label:'Better results',hint:'More accurate or more reliable readings',color:'--c1',soft:'--c1-soft'},
    {id:'s',label:'Keeps people safe',hint:'Protects from high voltage, glass or heat',color:'--c3',soft:'--c3-soft'}
  ],items:[
    {id:'1',text:'Measure the diameter, not the radius, as the centre of the ring is hard to find',cat:'a'},
    {id:'2',text:'Use vernier calipers, which have a smaller resolution and fit the curved screen',cat:'a'},
    {id:'3',text:'Measure each ring in several directions and take the mean',cat:'a'},
    {id:'4',text:'Measure to the middle of the bright line, and darken the room so it shows clearly',cat:'a'},
    {id:'5',text:'Switch off the high-voltage supply before changing any connection',cat:'s'},
    {id:'6',text:'Use shrouded leads and never touch the terminals while the supply is on',cat:'s'},
    {id:'7',text:'Handle the evacuated glass tube with care, as it could implode if cracked',cat:'s'},
    {id:'8',text:'Let the tube cool before moving it, as the heater makes it hot',cat:'s'}
  ]});
}

/* ================= EXAM PRACTICE ================= */
// Original question in Edexcel IAL command words. Kenji's tube: L = 14.0 cm, d = 2.13 × 10⁻¹⁰ m, D = 2Lλ/d.
{
  const body=act('exam','Exam style','Electron diffraction','Kenji accelerates electrons through a potential difference V and fires them at a thin graphite film in an evacuated tube. He measures the diameter D of one ring on a screen 14.0 cm from the graphite. One reading is missing. '+CONSTS);
  body.appendChild(resTable(['V (kV)','1.5','2.0','3.0','4.0','6.0'],[['D (cm)','4.2','3.6','2.9',null,'2.1']]));
  examPart(body,'(a) 4 marks','Explain what the rings on the screen show about the electrons and about the structure of graphite.',[
    'Electrons can show wave behaviour.',
    'The electrons diffract as they pass through the graphite (the graphite acts as a diffraction grating), and the diffracted electrons interfere (superpose): bright rings are where they interfere constructively.',
    'The structure of graphite must be ordered (regular, layered).',
    'The (de Broglie) wavelength of the electrons is similar to the spacing of the gaps between the atoms.'
  ]);
  body.appendChild(mk('p','sub','(b) 3 marks'));
  createCalc({host:body,questions:[
    {q:'Show that the de Broglie wavelength of the electrons at 3.6 kV is about 2 × 10⁻¹¹ m. Give your value to 3 significant figures.',unit:'m',answer:2.05e-11,working:'V = 3600 V<br>λ = ?||W = QV = 1.60 × 10⁻¹⁹ × 3600<br>W = 5.760 × 10⁻¹⁶ J<br>½m<sub>e</sub>v² = 5.760 × 10⁻¹⁶<br>v = √([[2 × 5.760 × 10⁻¹⁶|9.11 × 10⁻³¹]])<br>v = 3.556 × 10⁷ m s⁻¹<br>p = m<sub>e</sub>v = 9.11 × 10⁻³¹ × 3.556 × 10⁷<br>p = 3.240 × 10⁻²³ kg m s⁻¹<br>λ = [[h|p]]<br>λ = [[6.63 × 10⁻³⁴|3.240 × 10⁻²³]]<br>λ = 2.05 × 10⁻¹¹ m'}
  ]});
  body.appendChild(mk('p','sub','(c) 2 marks'));
  createCalc({host:body,questions:[
    {q:'Predict the missing diameter at 4.0 kV.',unit:'cm',answer:2.55,working:'D ∝ λ ∝ [[1|√V]]<br>D at 2.0 kV = 3.6 cm<br>D = ?||[[D|3.6]] = [[√2.0|√4.0]]<br>D = 3.6 × [[√2.0|√4.0]]<br>D = 3.6 × 0.7071<br>D = 2.55 cm'}
  ]});
  examPart(body,'(d) 3 marks','State and explain what happens to the rings when the accelerating potential difference is increased.',[
    'The electrons gain more kinetic energy, so their (maximum) momentum (and velocity) increases.',
    'λ = [[h|p]], so the de Broglie wavelength of the electrons decreases.',
    'So the diffraction angle is smaller and the diameter of the rings decreases (the rings get closer together).'
  ]);
  examPart(body,'(e) 6 marks','Describe how Kenji could measure the diameter of a ring accurately at each voltage. Include one safety precaution.',[
    'Set V on the supply and read it; darken the room so the rings show clearly.',
    'Use vernier calipers (or dividers transferred to a ruler, or a flexible tape): the screen is curved, so the tips are easier to line up with the ring than a ruler; they also have a smaller resolution and no parallax error.',
    'Measure the diameter of the ring (and divide by 2 for the radius), rather than measuring from the centre.',
    'Measure to the middle (brightest part) of the ring, in several orientations, and take the mean.',
    'Repeat for at least five values of V across the range (e.g. 2 to 5 kV).',
    'Safety: switch off the high-voltage supply before changing connections / do not touch the terminals while it is on.'
  ]);
  examPart(body,'(f) 2 marks','State why the distance from the graphite to the screen must stay the same for every reading, and why the tube must be evacuated.',[
    'D = 2L tan θ, so D depends on L as well as on λ; L must be fixed for D to change only because of V.',
    'Without a vacuum the electrons would collide with gas molecules and be scattered or stopped, so no clear pattern would form.'
  ]);
}
