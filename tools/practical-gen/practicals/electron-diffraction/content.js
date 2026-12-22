/* IB E.2 (HL) Electron diffraction: ring diameter D against 1/√V, the spacing d of the graphite atoms from the gradient.
   Built on the CP15 model (gamma-absorption) and laid out like photoelectric-practical.html. IB 2025 has no prescribed
   practicals: this is the experiment behind the E.2 understandings "diffraction of particles as evidence of the wave nature
   of matter" and "λ = h/p", and the guidance "a description of a scattering experiment including the location of minimum
   intensity for the diffracted particles based on their de Broglie wavelength" (the Analysis tab's second card).
   Model as in animations/electron-diffraction.html: E_k = eV (V = W/q), E_k = p²/2m, λ = h/p, θ ≈ λ/d, D = 2L tan θ ≈ 2Lθ,
   so D = (2Lh / d√(2me)) × 1/√V, a straight line through the origin. L = 13.5 cm (the animation does not show it).
   Constants (IB data booklet): h = 6.63 × 10⁻³⁴ J s, mₑ = 9.11 × 10⁻³¹ kg, e = 1.60 × 10⁻¹⁹ C, c = 3.00 × 10⁸ m s⁻¹.
   No Do the Experiment tab (Alex, 9 Dec 2026: taking and plotting the readings is not required at this level; students play with the animation in Watch Experiment instead). The animation keeps its measure mode (?show=measure), no longer framed here.
   Question kinds and wording (21 Nov 2026, TODO 5v) from the IB Physics Question Index (P2 HL Nov 2007 A4(a)(b): the rings,
   and why faster electrons change them; Nov 2008 B3 Pt2 (c)(d)(g); Nov 2010 B1 Pt2 (b): λ of electrons accelerated through
   a p.d.; P1 HL λ ∝ 1/√V items; P2 HL May 2022 TZ2 Q9 and May 2019 TZ1 Q2: first minimum of electrons scattered by nuclei,
   reserved, wording only) and the IAL Past Paper Index with its mark schemes (WPH13 June 2019 Q3(a)(b): measuring the
   ring on a curved screen, interference as a wave property; WPH13 June 2023 Q3(a): vernier calipers, reserved; WPH12
   Oct 2022 Q11, Oct 2023 Q15(a)(b)(iii): diffraction and interference, regular structure, λ similar to the atomic spacing,
   higher p.d. → more momentum → shorter λ → smaller rings, reserved), and the IB mark schemes P2 HL Nov 2007 A4 (concentric rings with a central bright spot; v up, p up, λ down) and May 2022 TZ2 Q9 (wave properties; sin θ = λ/D, reserved), and on 22 Nov 2026 Nov 2008 B3 Pt2 (a probability wave with every particle, λ = h/p; atoms regularly arranged with a small separation; the measured λ the same as de Broglie's), Nov 2009 B4 Pt2 (maxima and minima, interfering like waves; combine E = p²/2m and p = h/λ), Nov 2010 B1 Pt2 and May 2015 TZ1 Q7 Pt2 (bright and dark rings, constructive and destructive, interference characteristic of waves). No question copies a paper's scenario or numbers.
   18t (22 Dec 2026): the 6-mark "describe how" part (an IAL kind) is now three short IB parts, marked on the page: (g) why the mean of several
   readings (P3 HL Nov 2020 Q2(c)(i), May 2019 TZ2 Q3(b)), (h) percentage uncertainty in a wavelength (P3 HL May 2019 TZ2 Q3(a)) and (i) a zero
   error (P3 HL May 2016 Q2(b)(i), Nov 2020 Q2(c)(ii); P1B HL Nov 2025 TZ1 Q1(a)(i), reserved, kind only). The old (h) is (j). */
function examPart(body,head,q,bullets){
  body.appendChild(mk('p','sub',head));
  body.appendChild(mk('p','',FR(q)));
  const d=mk('details','');
  d.innerHTML='<summary>Check your answer</summary><div><ul>'+bullets.map(b=>'<li>'+FR(b)+'</li>').join('')+'</ul></div>';
  body.appendChild(d);
}
// one short multiple-choice exam part, marked on the page (18t: no free writing)
function examPick(body,head,o){body.appendChild(mk('p','sub',head));createPredict(Object.assign({host:body},o));}
function resTable(head,rows){
  const t=mk('div','table-scroll');
  t.innerHTML='<table class="units res-tbl"><thead><tr>'+head.map(h=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody>'+
    rows.map(r=>'<tr>'+r.map(c=>'<td>'+(c==null?'<b>?</b>':c)+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
  return t;
}
const retry=g=>rnd=>{for(let i=0;i<80;i++){const r=g(rnd);if(r)return r;}return g(rnd);};
const SUP={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
const sf=(v,p)=>{const s=(+v).toExponential((p||3)-1).split('e');return s[0]+' × 10'+String(+s[1]).replace(/./g,c=>SUP[c]||c);};
const CONSTS='Use h = 6.63 × 10⁻³⁴ J s, mₑ = 9.11 × 10⁻³¹ kg and e = 1.60 × 10⁻¹⁹ C. Where an answer has a × 10 box, type the power of ten in it.';
const XS='<tspan dy="-6" font-size="75%">−½</tspan><tspan dy="6"></tspan>';   // V^−½ in an SVG axis label
const H=6.63e-34,ME=9.11e-31,EC=1.60e-19,C=3.00e8,RT=Math.sqrt(2*ME*EC);   // √(2me) = 5.399 × 10⁻²⁵
// The electron diffraction animation, framed at IB level (frameAct cannot add &level).
function edFrame(panel,show,title){
  const w=mk('div','anim-wrap');
  w.innerHTML='<iframe class="anim-frame" src="animations/electron-diffraction.html?embed&level=ib'+(show?'&show='+show:'')+'" title="'+title+'"></iframe><p class="anim-open"><a href="animations/electron-diffraction.html?level=ib">Open the electron diffraction animation full screen &rarr;</a></p>';
  $('#panel-'+panel+' .acts').appendChild(w);
}

/* ================= 1. OVERVIEW ================= */
{
  const body=act('overview','Fill in the blanks','The practical in one passage','Drag a word into each gap, or tap a word and then tap a gap. Some words are not needed.');
  const parts=[
    'Electrons are released from a hot cathode and accelerated through a ',['b1','potential difference'],', V, in an evacuated tube, so each gains kinetic energy eV. They pass through a thin film of ',['b2','graphite'],
    ', whose atoms are arranged in regular layers. The electrons are ',['b3','diffracted'],' and form bright ',['b4','rings'],' on the screen: bright rings where the diffracted electrons interfere constructively, dark rings where they interfere destructively. Interference is characteristic of waves. This is evidence of the wave nature of matter. Each electron has a de Broglie wavelength λ = [[h|p]], and diffraction is clear because λ is similar to the ',['b5','spacing'],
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
  act('experiment','Your turn','Watch the rings change','Press Switch on: the supply steps from 2.0 kV up to 5.0 kV, and the diameter D of each ring is measured and plotted. Do the rings get bigger or smaller as the voltage rises? Explain the change using the momentum of the electrons and their de Broglie wavelength. The graph is of D against 1/√V: what does its shape show? Then drag the voltage to see any pair of rings again.');
}
edFrame('experiment','exp','Electron diffraction animation: an electron gun, a graphite film and a screen in a glass tube, the high-voltage supply, the rings on the screen and a graph');

/* ================= 5. ANALYSIS ================= */
// Electrons scattered by nuclei: a first minimum at 32°. Intensity on a log scale, as the papers draw it.
const GS={xMin:0,xMax:64,yMin:-3,yMax:2,xTicks:[0,8,16,24,32,40,48,56,64],yTicks:[],xLabel:'Scattering angle θ (°)',yLabel:'Relative intensity',W:560,H:340};
{
  const body=act('graphs','Calculate','The first minimum','Electrons of energy 420 MeV are fired at a thin carbon-12 foil. A detector measures how many are scattered at each angle θ. At this energy the de Broglie wavelength of the electrons is λ = 2.96 × 10⁻¹⁵ m. D is the diameter of a nucleus.');
  const split=mk('div','graph-split');body.appendChild(split);
  const sinc2=t=>{const u=Math.PI*t/32;return t===0?1:Math.pow(Math.sin(u)/u,2);};
  const pts=[];for(let t=0;t<=64;t+=0.5)pts.push([t,Math.log10(100*Math.exp(-t/10)*(sinc2(t)+0.004))]);
  const g0=lineGraph(Object.assign({points:[[0,0]]},GS));
  let ex='';[-3,-2,-1,0,1,2].forEach(p=>{const y=g0.gy(p);ex+='<line class="g-grid" x1="58" x2="'+(560-18)+'" y1="'+y+'" y2="'+y+'"/><text class="g-tick" x="50" y="'+(y+5)+'" text-anchor="end">'+(p<0?'10⁻'+[0,'¹','²','³'][-p]:p===0?'1':p===1?'10':'100')+'</text>';});
  split.appendChild(mk('div','graph-box',lineGraph(Object.assign({label:'Relative intensity on a log scale against scattering angle: it falls from 100 at 0 degrees to a sharp minimum at 32 degrees, rises to a small maximum near 46 degrees, then falls again',
    segments:[{pts:pts}],extra:ex},GS)).svg));
  const side=mk('div','graph-side');split.appendChild(side);
  createCalc({host:side,questions:[
    {q:'Read the angle of the first minimum.',unit:'°',answer:32,working:'graph of intensity against θ<br>θ = ?||The first minimum is the first dip in the intensity after the central maximum.<br>θ = 32°'},
    {q:'Estimate the diameter D of a carbon-12 nucleus.',eq:'sin θ ≈ [[λ|D]] for the first minimum',unit:'m',answer:5.59e-15,working:'λ = 2.96 × 10⁻¹⁵ m<br>θ = 32°<br>D = ?||sin θ ≈ [[λ|D]]<br>sin 32° = [[2.96 × 10⁻¹⁵|D]]<br>D = [[2.96 × 10⁻¹⁵|sin 32°]]<br>D = [[2.96 × 10⁻¹⁵|0.5299]]<br>D = 5.59 × 10⁻¹⁵ m'},
    {q:'Find R<sub>0</sub>.',eq:'R = R<sub>0</sub>A<sup>⅓</sup>',unit:'m',answer:1.22e-15,working:'D = 5.59 × 10⁻¹⁵ m<br>A = 12<br>R<sub>0</sub> = ?||R = [[D|2]] = 2.793 × 10⁻¹⁵ m<br>R = R<sub>0</sub>A<sup>⅓</sup><br>2.793 × 10⁻¹⁵ = R<sub>0</sub> × 12<sup>⅓</sup><br>2.793 × 10⁻¹⁵ = R<sub>0</sub> × 2.289<br>R<sub>0</sub> = [[2.793 × 10⁻¹⁵|2.289]]<br>R<sub>0</sub> = 1.22 × 10⁻¹⁵ m',
     hints:['The radius is half the diameter.','12<sup>⅓</sup> = 2.289.']}
  ]});
}

/* ================= 6. CALCULATE ================= */
{
  const lamV=V=>H/Math.sqrt(2*ME*EC*V);
  const WHO=['Kenji','Arif','Mateo','Rohan','Leon','Minh','Hiroshi','Kabir'];
// One question per card, with hints (Alex, 10 Dec 2026); New problem gives another version
calcCards('calculate',[
  {title:'Wavelength after acceleration',eq:'E<sub>k</sub> = eV, E<sub>k</sub> = [[p²|2m]], p = mv and λ = [[h|p]]',intro:''+CONSTS,q:{q:'A spaceship’s electron microscope accelerates electrons from rest through 4.5 kV. What is their de Broglie wavelength?',unit:'m',answer:1.83e-11,
     working:'V = 4.5 kV = 4500 V<br>λ = ?||E<sub>k</sub> = eV<br>E<sub>k</sub> = 1.60 × 10⁻¹⁹ × 4500<br>E<sub>k</sub> = 7.200 × 10⁻¹⁶ J<br>E<sub>k</sub> = [[p²|2m<sub>e</sub>]]<br>p = √(2 × 9.11 × 10⁻³¹ × 7.200 × 10⁻¹⁶)<br>p = 3.622 × 10⁻²³ kg m s⁻¹<br>λ = [[h|p]]<br>λ = [[6.63 × 10⁻³⁴|3.622 × 10⁻²³]]<br>λ = 1.83 × 10⁻¹¹ m',
     hints:['Find E<sub>k</sub> first, with V in volts.','p = √(2m<sub>e</sub>E<sub>k</sub>).','λ = [[h|p]].'],
     make:rnd=>{const kv=calcPick(rnd,[1.5,2.5,3.5,4.5,6.0,8.0,10]),ctx=calcPick(rnd,['A spaceship’s electron microscope accelerates','A Mars rover’s electron gun accelerates','An electron diffraction tube accelerates','A space probe’s electron beam instrument accelerates']),V=kv*1000,Ek=EC*V,p=Math.sqrt(2*ME*Ek),l=H/p;
       return {q:`${ctx} electrons from rest through ${kv} kV. What is their de Broglie wavelength?`,unit:'m',answer:+l.toPrecision(3),
         hints:['Find E<sub>k</sub> first, with V in volts.','p = √(2m<sub>e</sub>E<sub>k</sub>).','λ = [[h|p]].'],
         working:`V = ${kv} kV = ${calcNum(V)} V<br>λ = ?||E<sub>k</sub> = eV<br>E<sub>k</sub> = 1.60 × 10⁻¹⁹ × ${calcNum(V)}<br>E<sub>k</sub> = ${sf(Ek,4)} J<br>E<sub>k</sub> = [[p²|2m<sub>e</sub>]]<br>p = √(2 × 9.11 × 10⁻³¹ × ${sf(Ek,4)})<br>p = ${sf(p,4)} kg m s⁻¹<br>λ = [[h|p]]<br>λ = [[6.63 × 10⁻³⁴|${sf(p,4)}]]<br>λ = ${sf(l)} m`};}}},
  {title:'Accelerating p.d. for a wavelength',eq:'E<sub>k</sub> = eV, E<sub>k</sub> = [[p²|2m]], p = mv and λ = [[h|p]]',intro:''+CONSTS,q:{q:'Kenji wants electrons with a de Broglie wavelength of 2.50 × 10⁻¹¹ m. Through what potential difference must he accelerate them from rest?',unit:'V',answer:2410,
     working:'λ = 2.50 × 10⁻¹¹ m<br>V = ?||λ = [[h|p]]<br>2.50 × 10⁻¹¹ = [[6.63 × 10⁻³⁴|p]]<br>p = [[6.63 × 10⁻³⁴|2.50 × 10⁻¹¹]]<br>p = 2.652 × 10⁻²³ kg m s⁻¹<br>E<sub>k</sub> = [[p²|2m<sub>e</sub>]]<br>E<sub>k</sub> = [[(2.652 × 10⁻²³)²|2 × 9.11 × 10⁻³¹]]<br>E<sub>k</sub> = 3.860 × 10⁻¹⁶ J<br>E<sub>k</sub> = eV<br>3.860 × 10⁻¹⁶ = 1.60 × 10⁻¹⁹ × V<br>V = [[3.860 × 10⁻¹⁶|1.60 × 10⁻¹⁹]]<br>V = 2410 V',
     hints:['p = [[h|λ]].','E<sub>k</sub> = [[p²|2m<sub>e</sub>]].','V = [[E<sub>k</sub>|e]].'],
     make:rnd=>{const who=calcPick(rnd,WHO),l=calcPick(rnd,[1.50,1.80,2.00,2.20,2.50,3.00,3.50]),p=H/(l*1e-11),Ek=p*p/(2*ME),V=Ek/EC;
       return {q:`${who} wants electrons with a de Broglie wavelength of ${l.toFixed(2)} × 10⁻¹¹ m. Through what potential difference must he accelerate them from rest?`,unit:'V',answer:+V.toPrecision(3),
         hints:['p = [[h|λ]].','E<sub>k</sub> = [[p²|2m<sub>e</sub>]].','V = [[E<sub>k</sub>|e]].'],
         working:`λ = ${l.toFixed(2)} × 10⁻¹¹ m<br>V = ?||λ = [[h|p]]<br>${l.toFixed(2)} × 10⁻¹¹ = [[6.63 × 10⁻³⁴|p]]<br>p = [[6.63 × 10⁻³⁴|${l.toFixed(2)} × 10⁻¹¹]]<br>p = ${sf(p,4)} kg m s⁻¹<br>E<sub>k</sub> = [[p²|2m<sub>e</sub>]]<br>E<sub>k</sub> = [[(${sf(p,4)})²|2 × 9.11 × 10⁻³¹]]<br>E<sub>k</sub> = ${sf(Ek,4)} J<br>E<sub>k</sub> = eV<br>${sf(Ek,4)} = 1.60 × 10⁻¹⁹ × V<br>V = [[${sf(Ek,4)}|1.60 × 10⁻¹⁹]]<br>V = ${calcNum(+V.toPrecision(3))} V`};}}},
  {title:'Diameter of a ring',eq:'E<sub>k</sub> = eV, E<sub>k</sub> = [[p²|2m]], p = mv and λ = [[h|p]]',intro:''+CONSTS,q:{q:FR('Electrons accelerated through 3.0 kV pass through graphite with atom spacing d = 2.13 × 10⁻¹⁰ m. The screen is 14.0 cm from the graphite. Use θ ≈ [[λ|d]] to find the diameter of the ring.'),unit:'cm',answer:2.96,
     working:'V = 3000 V<br>d = 2.13 × 10⁻¹⁰ m<br>L = 0.140 m<br>D = ?||λ = [[h|√(2m<sub>e</sub>eV)]]<br>λ = [[6.63 × 10⁻³⁴|√(2 × 9.11 × 10⁻³¹ × 1.60 × 10⁻¹⁹ × 3000)]]<br>λ = 2.242 × 10⁻¹¹ m<br>θ ≈ [[λ|d]]<br>θ = [[2.242 × 10⁻¹¹|2.13 × 10⁻¹⁰]]<br>θ = 0.1053 rad<br>D = 2L tan θ<br>D = 2 × 0.140 × tan 0.1053<br>D = 0.0296 m = 2.96 cm',
     hints:['First find λ from the accelerating voltage.','θ ≈ [[λ|d]] gives θ in radians.','The ring’s radius is L tan θ, so D = 2L tan θ.'],
     make:rnd=>{const kv=calcPick(rnd,[2.0,2.5,3.0,4.0,5.0]),dd=calcPick(rnd,[1.23,2.13]),Lc=calcPick(rnd,[12.0,13.5,14.0,15.0]),l=lamV(kv*1000),th=l/(dd*1e-10),D=2*Lc*Math.tan(th);
       return {q:`Electrons accelerated through ${kv.toFixed(1)} kV pass through graphite with atom spacing d = ${dd.toFixed(2)} × 10⁻¹⁰ m. The screen is ${Lc.toFixed(1)} cm from the graphite. Use θ ≈ [[λ|d]] to find the diameter of the ring.`,unit:'cm',answer:+D.toPrecision(3),
         hints:['First find λ from the accelerating voltage.','θ ≈ [[λ|d]] gives θ in radians.','The ring’s radius is L tan θ, so D = 2L tan θ.'],
         working:`V = ${calcNum(kv*1000)} V<br>d = ${dd.toFixed(2)} × 10⁻¹⁰ m<br>L = ${(Lc/100).toFixed(3)} m<br>D = ?||λ = [[h|√(2m<sub>e</sub>eV)]]<br>λ = [[6.63 × 10⁻³⁴|√(2 × 9.11 × 10⁻³¹ × 1.60 × 10⁻¹⁹ × ${calcNum(kv*1000)})]]<br>λ = ${sf(l,4)} m<br>θ ≈ [[λ|d]]<br>θ = [[${sf(l,4)}|${dd.toFixed(2)} × 10⁻¹⁰]]<br>θ = ${th.toFixed(4)} rad<br>D = 2L tan θ<br>D = 2 × ${(Lc/100).toFixed(3)} × tan ${th.toFixed(4)}<br>D = ${(D/100).toPrecision(3)} m = ${D.toPrecision(3)} cm`};}}},
  {title:'Angle of the first minimum',intro:''+CONSTS,q:{q:'A beam of electrons moving at 4.0 × 10⁶ m s⁻¹ passes through a gap of width 6.0 × 10⁻¹⁰ m. Find the angle of the first minimum, in degrees.',unit:'°',answer:17.4,
     working:'v = 4.0 × 10⁶ m s⁻¹<br>b = 6.0 × 10⁻¹⁰ m<br>θ = ?||p = m<sub>e</sub>v<br>p = 9.11 × 10⁻³¹ × 4.0 × 10⁶<br>p = 3.644 × 10⁻²⁴ kg m s⁻¹<br>λ = [[h|p]]<br>λ = [[6.63 × 10⁻³⁴|3.644 × 10⁻²⁴]]<br>λ = 1.819 × 10⁻¹⁰ m<br>θ = [[λ|b]]<br>θ = [[1.819 × 10⁻¹⁰|6.0 × 10⁻¹⁰]]<br>θ = 0.3032 rad<br>θ = 17.4°',
     hints:['Find p, then λ.','θ = [[λ|b]] is in radians: multiply by [[180|π]].'],
     make:retry(rnd=>{const v=calcPick(rnd,[2.0,2.5,3.0,4.0,5.0,6.0]),b=calcPick(rnd,[4.0,5.0,6.0,8.0,10]),p=ME*v*1e6,l=H/p,th=l/(b*1e-10);
       if(th>0.45||th<0.08)return null;const deg=th*180/Math.PI;
       return {q:`A beam of electrons moving at ${v.toFixed(1)} × 10⁶ m s⁻¹ passes through a gap of width ${b.toFixed(1)} × 10⁻¹⁰ m. Find the angle of the first minimum, in degrees.`,unit:'°',answer:+deg.toPrecision(3),
         hints:['Find p, then λ.','θ = [[λ|b]] is in radians: multiply by [[180|π]].'],
         working:`v = ${v.toFixed(1)} × 10⁶ m s⁻¹<br>b = ${b.toFixed(1)} × 10⁻¹⁰ m<br>θ = ?||p = m<sub>e</sub>v<br>p = 9.11 × 10⁻³¹ × ${v.toFixed(1)} × 10⁶<br>p = ${sf(p,4)} kg m s⁻¹<br>λ = [[h|p]]<br>λ = [[6.63 × 10⁻³⁴|${sf(p,4)}]]<br>λ = ${sf(l,4)} m<br>θ = [[λ|b]]<br>θ = [[${sf(l,4)}|${b.toFixed(1)} × 10⁻¹⁰]]<br>θ = ${th.toFixed(4)} rad<br>θ = ${deg.toPrecision(3)}°`};})}}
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
// Original question in the IB guide's terms and command terms. Kenji's tube: L = 14.0 cm, d = 2.13 × 10⁻¹⁰ m, D = 2Lλ/d.
{
  const body=act('exam','Exam style','Electron diffraction','Kenji accelerates electrons through a potential difference V and fires them at a thin graphite film in an evacuated tube. He measures the diameter D of one ring on a screen 14.0 cm from the graphite. One reading is missing. '+CONSTS);
  body.appendChild(resTable(['V (kV)','1.5','2.0','3.0','4.0','6.0'],[['D (cm)','4.2','3.6','2.9',null,'2.1']]));
  examPart(body,'(a) 3 marks','Describe the pattern on the screen and explain how it shows that electrons have wave properties.',[
    '(Alternate light and dark) concentric rings (circular fringes) with a central bright spot.',
    'Bright rings are maxima, where the electrons interfere constructively; dark rings are minima, where they interfere destructively (superposition).',
    'Interference is characteristic of waves, so the electrons behave as waves.'
  ]);
  examPart(body,'(b) 2 marks','State the de Broglie hypothesis.',[
    'There is a (probability) wave associated with all particles (all particles behave as waves).',
    'Its wavelength is the Planck constant divided by the particle’s momentum, λ = [[h|p]].'
  ]);
  examPart(body,'(c) 2 marks','State two properties of the graphite that let the electrons be diffracted.',[
    'The atoms are regularly arranged (in layers).',
    'The separation between them is small, similar to the de Broglie wavelength of the electrons.'
  ]);
  body.appendChild(mk('p','sub','(d) 3 marks'));
  createCalc({host:body,questions:[
    {q:'Show that the de Broglie wavelength of the electrons at 3.6 kV is about 2 × 10⁻¹¹ m. Give your value to 3 significant figures.',unit:'m',answer:2.05e-11,working:'V = 3600 V<br>λ = ?||E<sub>k</sub> = eV = 1.60 × 10⁻¹⁹ × 3600<br>E<sub>k</sub> = 5.760 × 10⁻¹⁶ J<br>E<sub>k</sub> = [[p²|2m<sub>e</sub>]]<br>p = √(2 × 9.11 × 10⁻³¹ × 5.760 × 10⁻¹⁶)<br>p = 3.240 × 10⁻²³ kg m s⁻¹<br>λ = [[h|p]]<br>λ = [[6.63 × 10⁻³⁴|3.240 × 10⁻²³]]<br>λ = 2.05 × 10⁻¹¹ m'}
  ]});
  body.appendChild(mk('p','sub','(e) 2 marks'));
  createCalc({host:body,questions:[
    {q:'Predict the missing diameter at 4.0 kV.',unit:'cm',answer:2.55,working:'D ∝ λ ∝ [[1|√V]]<br>D at 2.0 kV = 3.6 cm<br>D = ?||[[D|3.6]] = [[√2.0|√4.0]]<br>D = 3.6 × [[√2.0|√4.0]]<br>D = 3.6 × 0.7071<br>D = 2.55 cm'}
  ]});
  examPart(body,'(f) 3 marks','State and explain what happens to the rings when the accelerating potential difference is increased.',[
    'The electrons gain more kinetic energy, so their (maximum) momentum (and velocity) increases.',
    'λ = [[h|p]], so the de Broglie wavelength of the electrons decreases.',
    'So the diffraction angle is smaller and the diameter of the rings decreases (the rings get closer together).'
  ]);
  examPick(body,'(g) 1 mark',{q:'Kenji measures the diameter of the ring in four different directions and takes the mean. Why?',options:[
    {text:'To reduce the effect of random errors in his measurements',correct:true},
    {text:'To remove any zero error of the calipers',why:'A zero error is systematic: it makes every reading wrong by the same amount, so the mean is wrong by that amount too.'},
    {text:'To allow for the distance from the graphite to the screen',why:'That distance is the same in every direction. It is allowed for in the equation, not by repeating the reading.'},
    {text:'To give the calipers a smaller resolution',why:'The resolution is the smallest change the calipers can show. It does not depend on how many readings are taken.'}
  ],explain:'Each reading is a little too large or a little too small, because the bright line has some width. Averaging several readings reduces the effect of these random errors, and it also shows whether the ring is circular.'});
  body.appendChild(mk('p','sub','(h) 2 marks'));
  createCalc({host:body,questions:[
    {q:FR('At 2.0 kV the diameter is D = 3.6 ± 0.1 cm, and the distance to the screen is L = 14.0 ± 0.2 cm. Kenji finds the wavelength from λ = [[dD|2L]], where d is known exactly. Calculate the percentage uncertainty in λ, to 2 significant figures.'),unit:'%',answer:4.2,working:'D = 3.6 ± 0.1 cm<br>L = 14.0 ± 0.2 cm<br>percentage uncertainty in λ = ?||percentage uncertainty in D = [[0.1|3.6]] × 100 = 2.78 %<br>percentage uncertainty in L = [[0.2|14.0]] × 100 = 1.43 %<br>percentage uncertainty in λ = 2.78 + 1.43<br>percentage uncertainty in λ = 4.2 %',
     hints:['Find the percentage uncertainties in D and in L.','For a product or a quotient, add the percentage uncertainties. The 2 and d have none.']}
  ]});
  examPick(body,'(i) 1 mark',{q:'With their jaws closed, the calipers read 0.1 cm, and Kenji does not correct for this. Which statement about this error is correct?',options:[
    {text:'It is a systematic error, and repeating the readings does not reduce it',correct:true},
    {text:'It is a systematic error, and repeating the readings reduces it',why:'It is systematic, but every repeat is too large by the same 0.1 cm, so the mean is too.'},
    {text:'It is a random error, and repeating the readings reduces it',why:'A random error makes some readings too large and some too small. This one makes every reading too large by the same amount.'},
    {text:'It is a random error, and repeating the readings does not reduce it',why:'Repeating does not reduce it, but because it is systematic: every reading is too large by the same amount.'}
  ],explain:'This is a zero error, which is a systematic error: every reading is too large by 0.1 cm, so averaging does not reduce it. Kenji should subtract 0.1 cm from each reading.'});
  examPart(body,'(j) 2 marks','State why the distance from the graphite to the screen must stay the same for every reading, and why the tube must be evacuated.',[
    'D = 2L tan θ, so D depends on L as well as on λ; L must be fixed for D to change only because of V.',
    'Without a vacuum the electrons would collide with gas molecules and be scattered or stopped, so no clear pattern would form.'
  ]);
}
