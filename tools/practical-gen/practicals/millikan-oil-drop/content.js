/* IB D.2 Millikan's oil drop experiment: "Millikan's experiment as evidence for quantization of electric charge", with
   E = F/q and E = V/d (uniform field between parallel plates). Built on the CP15 model (gamma-absorption), 11 Dec 2026, TODO 5s.
   IB 2025 has no prescribed practicals, so there is no Do Experiment tab (CLAUDE.md, "Spec level, no stretch"): students
   play with the animation's Experiment in Watch Experiment and use sample results in Analysis.
   Constants as in the IB data booklet: g = 9.8 N kg⁻¹ (m s⁻²), e = 1.60 × 10⁻¹⁹ C. Spelling "quantized", as in the guide.
   Question kinds and wording from the IB Physics Question Index and the IAL Past Paper Index (read 11 Dec 2026):
   IB P1 HL May 2016 Q27, P1 HL November 2019 Q15 (SL Q17), P1 HL May 2024 TZ2 Q15, P1 HL May 2022 TZ1 Q32,
   P1A HL May 2025 TZ3 Q29 and TZ1 Q30, P2 HL May 2013 TZ1 B2 Part 2(b) (plate polarity);
   WPH14 January 2021 Q19 and 9PH0/03 June 2023 Q9 (charge on a stationary drop; whole-number multiple of e; the bar chart
   of charges, with the mark schemes' "maxima at integer multiples", "small spread" and "experimental error");
   WPH14 January 2025 Q16. Reserved papers (IB from 2022, IAL from 2020): their kinds and wording only, none of their numbers.
   The Exam question is original (Arjun's three drops, plates 5.0 mm apart). */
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
// a generator that rejects a pick (returns null) is asked again
const retry=g=>rnd=>{for(let i=0;i<80;i++){const r=g(rnd);if(r)return r;}return g(rnd);};
// a number in standard form for the working, e.g. 4.80 × 10⁻¹⁹
const SUP={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
const sf=(v,p)=>{const s=(+v).toExponential((p||3)-1).split('e');return s[0]+' × 10'+String(+s[1]).replace(/./g,c=>SUP[c]||c);};
const p3=v=>+(+v).toPrecision(3);
const CONSTS='Use g = 9.8 N kg⁻¹ and e = 1.60 × 10⁻¹⁹ C. Where an answer has a × 10 box, type the power of ten in it.';
const GV=9.8,QE=1.60e-19;
// The Millikan animation, framed at IB level (frameAct cannot add &level).
function mkFrame(panel,show,title){
  const w=mk('div','anim-wrap');
  w.innerHTML='<iframe class="anim-frame" src="animations/millikan-oil-drop.html?embed&level=ib'+(show?'&show='+show:'')+'" title="'+title+'"></iframe><p class="anim-open"><a href="animations/millikan-oil-drop.html?level=ib">Open the Millikan oil drop animation full screen &rarr;</a></p>';
  $('#panel-'+panel+' .acts').appendChild(w);
}

/* ================= 1. OVERVIEW ================= */
{
  const body=act('overview','Fill in the blanks','The experiment in one passage','Drag a word into each gap, or tap a word and then tap a gap. Some words are not needed.');
  const parts=[
    'An atomiser sprays tiny drops of oil, which are charged by ',['b1','friction'],' as they leave the nozzle. A drop falls through a hole into the ',['b2','uniform'],
    ' electric field between two horizontal metal plates. The field strength is E = [[V|d]], where V is the potential difference across the plates and d is their ',['b3','separation'],
    '. The potential difference is adjusted until the drop is held at ',['b4','rest'],': the upward electric force then equals the ',['b5','weight'],
    ' of the drop, so qE = mg. The mass of the drop is found by timing its fall, at ',['b6','terminal'],
    ' velocity, with the plates uncharged. Millikan found that the charge on every drop was a ',['b7','whole-number'],
    ' multiple of 1.60 × 10⁻¹⁹ C, never a fraction of it. Charge is ',['b8','quantized'],': the smallest amount is the charge of one electron.'
  ];
  const cloze=mk('div','cloze'),slots=[],chips=[];
  parts.forEach((p,i)=>{
    if(typeof p==='string')cloze.insertAdjacentHTML('beforeend',FR(p));
    else{const s=mk('span','blank');cloze.appendChild(s);slots.push({id:p[0],el:s,answer:p[1]});if(!chips.some(c=>c.text===p[1]))chips.push({id:'c-'+p[0],text:p[1]});}
  });
  ['radial','continuous','mass','conserved'].forEach((t,i)=>chips.push({id:'d'+i,text:t}));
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
  const body=act('method','Order','Carry out the experiment','Put the steps in the order you would do them. Drag the ≡ handle, or use the ▲▼ buttons.');
  createReorder({host:body,steps:[
    {id:'a',text:'Set the two metal plates horizontal and join them to a variable d.c. supply, with a voltmeter across them.'},
    {id:'b',text:'With the supply switched off, squeeze the atomiser to spray oil drops above the hole in the top plate.'},
    {id:'c',text:'Focus the microscope on one drop falling between the plates.'},
    {id:'d',text:'Time the drop as it falls a known distance on the scale at its terminal velocity, to find its mass.'},
    {id:'e',text:'Switch the supply on and adjust the potential difference until the drop is held at rest.'},
    {id:'f',text:'Record the potential difference, V, and the separation of the plates, d.'},
    {id:'g',text:'Calculate the charge from qE = mg, with E = [[V|d]], then repeat for many drops.'}
  ],constraints:[['a','b'],['b','c'],['c','d'],['d','e'],['e','f'],['f','g']],
  why:'The drop is timed with the plates uncharged before the field is switched on, because once it is held at rest it cannot be timed. The charge is calculated last, from its mass and the potential difference that holds it.'});
}
{
  const body=act('method','Match','What each piece of equipment is for','Pair each piece of equipment with its job. Drag one card onto the other, or tap one card and then the other.');
  createMatchGame({host:body,leftTitle:'Equipment',rightTitle:'Its job',pairs:[
    {id:'a',l:'Atomiser',r:'Makes a fine mist of oil drops, charged by friction as they leave the nozzle'},
    {id:'p',l:'Parallel metal plates',r:'Give a uniform electric field in the gap between them'},
    {id:'s',l:'Variable d.c. supply',r:'Changes the field strength until the electric force balances the weight'},
    {id:'v',l:'Voltmeter',r:'Measures the potential difference across the plates when the drop is at rest'},
    {id:'m',l:'Microscope with a scale',r:'Shows a single tiny drop, and how far it moves in a measured time'},
    {id:'t',l:'Stopwatch',r:'Times the fall with the plates uncharged, which gives the mass of the drop'}
  ]});
}

/* ================= SHOW: the experiment, done on the animation ================= */
{
  act('experiment','Your turn','Hold a drop still','Press New drop and leave the plates uncharged while the stopwatch times the drop between the dashed lines. Then press Switch on and change the potential difference until the drop stays still, and press Record p.d.: its charge goes on the bar chart. Do this for a few drops, press Change charge to give a drop a different charge, then press +10 class results. Where are the bars? Why are there none half-way between them?');
}
mkFrame('experiment','exp','Millikan oil drop animation: a power supply joined to two metal plates under a spray chamber, a microscope view of a drop between the plates, and a bar chart of the charges found');

/* ================= ANALYSIS: the bar chart of charges ================= */
// 60 drops: [charge in 10⁻¹⁹ C, number of drops]
const BARS=[[1.4,1],[1.6,8],[1.8,1],[3.0,1],[3.2,13],[3.4,2],[4.6,1],[4.8,12],[5.0,2],[6.2,1],[6.4,9],[6.6,1],[8.0,6],[8.2,1],[9.6,1]];
function barChart(){
  const W=560,H=340,x0=56,x1=540,y0=292,y1=20,X=q=>x0+q/10*(x1-x0),Y=n=>y0-n/14*(y0-y1);
  let s='<svg class="mk-bar" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Bar chart of the number of drops against charge. The bars are grouped at 1.6, 3.2, 4.8, 6.4, 8.0 and 9.6 times ten to the minus 19 coulombs, with the tallest bar, 13 drops, at 3.2." style="width:100%;height:auto;display:block">';
  for(let n=0;n<=14;n+=2)s+='<line x1="'+x0+'" x2="'+x1+'" y1="'+Y(n)+'" y2="'+Y(n)+'" stroke="var(--panel-border)" stroke-width="1"/><text x="'+(x0-8)+'" y="'+(Y(n)+4.5)+'" text-anchor="end" font-size="13" fill="var(--ink-soft)">'+n+'</text>';
  for(let i=0;i<=50;i++){const q=i/5,big=i%5===0;s+='<line x1="'+X(q)+'" x2="'+X(q)+'" y1="'+y0+'" y2="'+(y0+(big?7:4))+'" stroke="var(--ink-soft)" stroke-width="'+(big?1.4:0.8)+'"/>';
    if(big)s+='<text x="'+X(q)+'" y="'+(y0+22)+'" text-anchor="middle" font-size="13" fill="var(--ink-soft)">'+q+'</text>';}
  BARS.forEach(b=>{s+='<rect x="'+(X(b[0]-0.1)+0.6)+'" y="'+Y(b[1])+'" width="'+(X(0.2)-X(0)-1.2)+'" height="'+(y0-Y(b[1]))+'" fill="var(--accent)"/>';});
  s+='<line x1="'+x0+'" x2="'+x1+'" y1="'+y0+'" y2="'+y0+'" stroke="var(--ink)" stroke-width="1.6"/><line x1="'+x0+'" x2="'+x0+'" y1="'+y0+'" y2="'+y1+'" stroke="var(--ink)" stroke-width="1.6"/>';
  s+='<text x="'+((x0+x1)/2)+'" y="'+(H-8)+'" text-anchor="middle" font-size="13.5" fill="var(--ink)">charge (×10⁻¹⁹ C)</text><text transform="translate(16 '+((y0+y1)/2)+') rotate(-90)" text-anchor="middle" font-size="13.5" fill="var(--ink)">number of drops</text></svg>';
  return s;
}
{
  const body=act('graphs','Calculate','The charges on 60 drops','A class measured the charge on 60 oil drops. The bar chart shows how many drops had each charge. Read your answers off the chart. Where an answer has a × 10 box, type the power of ten in it.');
  const split=mk('div','graph-split');body.appendChild(split);
  split.appendChild(mk('div','graph-box',barChart()));
  const side=mk('div','graph-side');split.appendChild(side);
  createCalc({host:side,questions:[
    {q:'What is the charge at the first peak (the smallest charge that many drops carry)?',unit:'C',answer:1.6e-19,working:'The first tall bar is at 1.6 on the charge axis.<br>q = 1.6 × 10⁻¹⁹ C'},
    {q:'What is the difference in charge between one peak and the next?',unit:'C',answer:1.6e-19,working:'The peaks are at 1.6, 3.2, 4.8, 6.4 and 8.0.<br>difference = 3.2 × 10⁻¹⁹ − 1.6 × 10⁻¹⁹<br>difference = 1.6 × 10⁻¹⁹ C<br>This is the elementary charge, e.'},
    {q:'How many electron charges do the drops in the tallest bar carry?',unit:'',answer:2,working:'The tallest bar is at 3.2 × 10⁻¹⁹ C.<br>e = 1.60 × 10⁻¹⁹ C<br>n = ?||n = [[q|e]]<br>n = [[3.2 × 10⁻¹⁹|1.60 × 10⁻¹⁹]]<br>n = 2'}
  ]});
}
{
  const body=act('graphs','Multiple choice','What the gaps show','A quick question about the same bar chart.');
  createPredict({host:body,q:'There are no drops with charges half-way between the peaks. What does this show?',options:[
    {text:'Charge comes only in whole-number multiples of e',correct:true},
    {text:'Bigger drops always carry more charge than small ones',why:'The chart shows the charge on each drop, not its size: a small drop can carry several extra electrons, and a large drop only one.'},
    {text:'The plates were too far apart to measure small charges',why:'The separation is the same for every drop, so it cannot make gaps between the charges. The smallest charge, 1.6 × 10⁻¹⁹ C, was measured for several drops.'}
  ],explain:'A drop gains or loses whole electrons, so its charge is e, 2e, 3e and so on, never a fraction of e. Charge is quantized, and the difference between one peak and the next, 1.6 × 10⁻¹⁹ C, is the elementary charge.'});
}
{
  const body=act('graphs','Multiple choice','The spread about each peak','Another quick question about the bar chart.');
  createPredict({host:body,q:'A few drops are just beside a peak, for example at 3.4 instead of 3.2. What is the best explanation?',options:[
    {text:'Those drops carry an extra part of one electron',why:'No charge smaller than e has been found on a drop. A charge of 3.4 × 10⁻¹⁹ C would need an extra one-eighth of an electron.'},
    {text:'Experimental error in the measurements',correct:true},
    {text:'The field between the plates was not uniform',why:'The field between parallel plates is uniform (except at the edges), and it is the same for every drop, so it does not move some drops off a peak.'}
  ],explain:'The maxima are at whole-number multiples of 1.6 × 10⁻¹⁹ C and the spread about each maximum is small. It could be due to experimental error, for example in timing the fall or in judging when the drop is at rest, so the results still support quantized charge.'});
}

/* ================= CALCULATE ================= */
{
// One question per card, with hints (Alex, 10 Dec 2026); New problem gives another version
const WHO=['Arjun','Sofia','Kenji','Linh','Mateo','Priya','Hugo','Mei'];
calcCards('calculate',[
  {title:'Field between the plates',eq:'E = [[V|d]], E = [[F|q]] and F = mg',intro:CONSTS,hints:['Change the separation to metres first.'],
   q:{q:'The plates are 5.0 mm apart and the potential difference across them is 600 V. What is the electric field strength between the plates?',unit:'V m⁻¹',answer:1.2e5,working:'V = 600 V<br>d = 5.0 mm = 5.0 × 10⁻³ m<br>E = ?||E = [[V|d]]<br>E = [[600|5.0 × 10⁻³]]<br>E = 1.20 × 10⁵ V m⁻¹',
     make:rnd=>{const d=calcPick(rnd,[4.0,5.0,6.0,8.0,10.0]),V=calcPick(rnd,[240,300,360,450,480,600,750,900,1200]),E=V/(d*1e-3);
       return {q:`The plates are ${d.toFixed(1)} mm apart and the potential difference across them is ${V} V. What is the electric field strength between the plates?`,unit:'V m⁻¹',answer:p3(E),
         working:`V = ${V} V<br>d = ${d.toFixed(1)} mm = ${sf(d*1e-3,2)} m<br>E = ?||E = [[V|d]]<br>E = [[${V}|${sf(d*1e-3,2)}]]<br>E = ${sf(E)} V m⁻¹`};}}},
  {title:'Force on a charged drop',eq:'E = [[V|d]], E = [[F|q]] and F = mg',intro:CONSTS,hints:['Find the charge first: each extra electron adds 1.60 × 10⁻¹⁹ C.','Then use E = [[F|q]].'],
   q:{q:'An oil drop carries 3 extra electrons. It is in a uniform field of strength 1.5 × 10⁵ N C⁻¹. What is the size of the electric force on the drop?',unit:'N',answer:7.2e-14,working:'n = 3 electrons<br>E = 1.5 × 10⁵ N C⁻¹<br>F = ?||q = 3 × 1.60 × 10⁻¹⁹<br>q = 4.80 × 10⁻¹⁹ C<br>E = [[F|q]]<br>1.5 × 10⁵ = [[F|4.80 × 10⁻¹⁹]]<br>F = 1.5 × 10⁵ × 4.80 × 10⁻¹⁹<br>F = 7.20 × 10⁻¹⁴ N',
     make:rnd=>{const n=calcPick(rnd,[2,3,4,5,6]),E=calcPick(rnd,[0.80,1.2,1.5,2.0,2.5,3.0]),q=n*QE,F=q*E*1e5;
       return {q:`An oil drop carries ${n} extra electrons. It is in a uniform field of strength ${sf(E*1e5,2)} N C⁻¹. What is the size of the electric force on the drop?`,unit:'N',answer:p3(F),
         working:`n = ${n} electrons<br>E = ${sf(E*1e5,2)} N C⁻¹<br>F = ?||q = ${n} × 1.60 × 10⁻¹⁹<br>q = ${sf(q)} C<br>E = [[F|q]]<br>${sf(E*1e5,2)} = [[F|${sf(q)}]]<br>F = ${sf(E*1e5,2)} × ${sf(q)}<br>F = ${sf(F)} N`};}}},
  {title:'Charge on a drop held at rest',eq:'E = [[V|d]], E = [[F|q]] and F = mg',intro:CONSTS,hints:['Find the field strength from E = [[V|d]], with d in metres.','The drop is at rest, so the electric force equals its weight: qE = mg.'],
   q:{q:'A drop of mass 3.9 × 10⁻¹⁵ kg is held at rest between plates 6.0 mm apart when the potential difference is 478 V. What is the size of the charge on the drop?',unit:'C',answer:4.8e-19,working:'m = 3.9 × 10⁻¹⁵ kg<br>d = 6.0 mm = 6.0 × 10⁻³ m<br>V = 478 V<br>q = ?||E = [[V|d]]<br>E = [[478|6.0 × 10⁻³]]<br>E = 7.97 × 10⁴ V m⁻¹<br>qE = mg<br>q × 7.97 × 10⁴ = 3.9 × 10⁻¹⁵ × 9.8<br>q × 7.97 × 10⁴ = 3.82 × 10⁻¹⁴<br>q = [[3.82 × 10⁻¹⁴|7.97 × 10⁴]]<br>q = 4.79 × 10⁻¹⁹ C',
     make:retry(rnd=>{const who=calcPick(rnd,WHO),m=calcPick(rnd,[2.4,2.9,3.3,3.9,4.6,5.2,6.1,7.4]),n=calcPick(rnd,[1,2,3,4,5]),d=calcPick(rnd,[5.0,6.0,8.0]),V=Math.round(m*1e-15*GV*d*1e-3/(n*QE));
       if(V<150||V>1900)return null;const E=p3(V/(d*1e-3)),w=p3(m*1e-15*GV),q=w/E;
       return {q:`${who} holds a drop of mass ${m.toFixed(1)} × 10⁻¹⁵ kg at rest between plates ${d.toFixed(1)} mm apart with a potential difference of ${V} V. What is the size of the charge on the drop?`,unit:'C',answer:p3(q),
         working:`m = ${m.toFixed(1)} × 10⁻¹⁵ kg<br>d = ${d.toFixed(1)} mm = ${sf(d*1e-3,2)} m<br>V = ${V} V<br>q = ?||E = [[V|d]]<br>E = [[${V}|${sf(d*1e-3,2)}]]<br>E = ${sf(E)} V m⁻¹<br>qE = mg<br>q × ${sf(E)} = ${m.toFixed(1)} × 10⁻¹⁵ × 9.8<br>q × ${sf(E)} = ${sf(w)}<br>q = [[${sf(w)}|${sf(E)}]]<br>q = ${sf(q)} C`};})}},
  {title:'Potential difference to hold a drop',eq:'E = [[V|d]], E = [[F|q]] and F = mg',intro:CONSTS,hints:['Find the charge from the number of electrons.','At rest qE = mg: find E, then use E = [[V|d]].'],
   q:{q:'A drop of mass 5.2 × 10⁻¹⁵ kg carries 2 extra electrons. The plates are 5.0 mm apart. What potential difference holds the drop at rest?',unit:'V',answer:795,working:'m = 5.2 × 10⁻¹⁵ kg<br>n = 2 electrons<br>d = 5.0 mm = 5.0 × 10⁻³ m<br>V = ?||q = 2 × 1.60 × 10⁻¹⁹<br>q = 3.20 × 10⁻¹⁹ C<br>qE = mg<br>3.20 × 10⁻¹⁹ × E = 5.2 × 10⁻¹⁵ × 9.8<br>3.20 × 10⁻¹⁹ × E = 5.10 × 10⁻¹⁴<br>E = [[5.10 × 10⁻¹⁴|3.20 × 10⁻¹⁹]]<br>E = 1.59 × 10⁵ V m⁻¹<br>E = [[V|d]]<br>1.59 × 10⁵ = [[V|5.0 × 10⁻³]]<br>V = 1.59 × 10⁵ × 5.0 × 10⁻³<br>V = 795 V',
     make:retry(rnd=>{const m=calcPick(rnd,[2.4,2.9,3.3,3.9,4.6,5.2,6.1,7.4]),n=calcPick(rnd,[1,2,3,4,5]),d=calcPick(rnd,[4.0,5.0,6.0,8.0]),q=n*QE,w=p3(m*1e-15*GV),E=p3(w/q),V=E*d*1e-3;
       if(V<150||V>1900)return null;
       return {q:`A drop of mass ${m.toFixed(1)} × 10⁻¹⁵ kg carries ${n} extra electron${n>1?'s':''}. The plates are ${d.toFixed(1)} mm apart. What potential difference holds the drop at rest?`,unit:'V',answer:p3(V),
         working:`m = ${m.toFixed(1)} × 10⁻¹⁵ kg<br>n = ${n} electron${n>1?'s':''}<br>d = ${d.toFixed(1)} mm = ${sf(d*1e-3,2)} m<br>V = ?||q = ${n} × 1.60 × 10⁻¹⁹<br>q = ${sf(q)} C<br>qE = mg<br>${sf(q)} × E = ${m.toFixed(1)} × 10⁻¹⁵ × 9.8<br>${sf(q)} × E = ${sf(w)}<br>E = [[${sf(w)}|${sf(q)}]]<br>E = ${sf(E)} V m⁻¹<br>E = [[V|d]]<br>${sf(E)} = [[V|${sf(d*1e-3,2)}]]<br>V = ${sf(E)} × ${sf(d*1e-3,2)}<br>V = ${p3(V)} V`};})}}
]);
}

/* ================= ACCURACY AND SAFETY ================= */
{
  const body=act('accuracy','Sort','Better results or safer?','Sort each card into the right bin, then press Check.');
  createSortGame({host:body,cats:[
    {id:'a',label:'Better results',hint:'More accurate or more reliable readings',color:'--c1',soft:'--c1-soft'},
    {id:'s',label:'Keeps people safe',hint:'Stops shocks, burns and slips',color:'--c3',soft:'--c3-soft'}
  ],items:[
    {id:'1',text:'Wait until the drop has reached terminal velocity before timing it',cat:'a'},
    {id:'2',text:'Time the drop over a longer distance on the scale',cat:'a'},
    {id:'3',text:'Change the potential difference in small steps when the drop is nearly at rest',cat:'a'},
    {id:'4',text:'Measure many drops, not just one or two',cat:'a'},
    {id:'5',text:'Switch the supply off before touching the plates or the leads',cat:'s'},
    {id:'6',text:'Use insulated leads, with no bare metal at the terminals',cat:'s'},
    {id:'7',text:'Let the lamp cool down before moving it',cat:'s'},
    {id:'8',text:'Wipe up any spilled oil from the bench and the floor',cat:'s'}
  ]});
}

/* ================= EXAM PRACTICE ================= */
// Original question in the IB guide's terms and command terms (state, calculate, show that, determine, explain, describe, suggest).
// Arjun's plates are 5.0 mm apart. Drop A: 3e (400 V, 3.92 × 10⁻¹⁵ kg); drop B: 5e (300 V, 4.90 × 10⁻¹⁵ kg); drop C: 2e (3.27 × 10⁻¹⁵ kg, 500 V to 3 s.f. of the working).
{
  const body=act('exam','Exam style','Millikan’s oil drop experiment','Arjun sprays negatively charged oil drops between two horizontal metal plates that are 5.0 mm apart. For each drop he finds its mass, then adjusts the potential difference across the plates until the drop is held at rest. One reading is missing. '+CONSTS);
  body.appendChild(resTable(['Drop','A','B','C'],[['mass (×10⁻¹⁵ kg)','3.92','4.90','3.27'],['potential difference to hold it at rest (V)','400','300',null]]));
  examPart(body,'(a) 1 mark','State what is meant by saying that electric charge is quantized.',[
    'Charge exists only in whole-number (integer) multiples of a smallest amount, the elementary charge e (1.60 × 10⁻¹⁹ C).'
  ]);
  examPart(body,'(b) 2 marks','State and explain which plate is positive when drop A is held at rest.',[
    'The top plate is positive.',
    'The weight acts downwards, so the electric force on the drop must act upwards; a negative charge is attracted to the positive plate (and repelled by the negative plate).'
  ]);
  body.appendChild(mk('p','sub','(c) 1 mark'));
  createCalc({host:body,questions:[
    {q:'Calculate the electric field strength between the plates when drop A is held at rest.',unit:'V m⁻¹',answer:8.0e4,working:'V = 400 V<br>d = 5.0 mm = 5.0 × 10⁻³ m<br>E = ?||E = [[V|d]]<br>E = [[400|5.0 × 10⁻³]]<br>E = 8.00 × 10⁴ V m⁻¹'}
  ]});
  body.appendChild(mk('p','sub','(d) 2 marks'));
  createCalc({host:body,questions:[
    {q:'Show that the charge on drop A is about 5 × 10⁻¹⁹ C. Give your value to 3 significant figures.',unit:'C',answer:4.80e-19,working:'m = 3.92 × 10⁻¹⁵ kg<br>E = 8.00 × 10⁴ V m⁻¹<br>q = ?||qE = mg<br>q × 8.00 × 10⁴ = 3.92 × 10⁻¹⁵ × 9.8<br>q × 8.00 × 10⁴ = 3.84 × 10⁻¹⁴<br>q = [[3.84 × 10⁻¹⁴|8.00 × 10⁴]]<br>q = 4.80 × 10⁻¹⁹ C'}
  ]});
  body.appendChild(mk('p','sub','(e) 3 marks'));
  createCalc({host:body,questions:[
    {q:'Drop C carries 2 extra electrons. Determine the missing potential difference.',unit:'V',answer:500,working:'m = 3.27 × 10⁻¹⁵ kg<br>d = 5.0 × 10⁻³ m<br>V = ?||q = 2 × 1.60 × 10⁻¹⁹<br>q = 3.20 × 10⁻¹⁹ C<br>qE = mg<br>3.20 × 10⁻¹⁹ × E = 3.27 × 10⁻¹⁵ × 9.8<br>3.20 × 10⁻¹⁹ × E = 3.20 × 10⁻¹⁴<br>E = [[3.20 × 10⁻¹⁴|3.20 × 10⁻¹⁹]]<br>E = 1.00 × 10⁵ V m⁻¹<br>E = [[V|d]]<br>1.00 × 10⁵ = [[V|5.0 × 10⁻³]]<br>V = 1.00 × 10⁵ × 5.0 × 10⁻³<br>V = 500 V'}
  ]});
  body.appendChild(mk('p','sub','(f) 2 marks'));
  createCalc({host:body,questions:[
    {q:'X-rays are shone on drop A. It is now held at rest by a potential difference of 600 V. Determine how many electron charges drop A now carries.',unit:'',answer:2,working:'m = 3.92 × 10⁻¹⁵ kg<br>V = 600 V<br>d = 5.0 × 10⁻³ m<br>n = ?||E = [[V|d]]<br>E = [[600|5.0 × 10⁻³]]<br>E = 1.20 × 10⁵ V m⁻¹<br>qE = mg<br>q × 1.20 × 10⁵ = 3.92 × 10⁻¹⁵ × 9.8<br>q = [[3.84 × 10⁻¹⁴|1.20 × 10⁵]]<br>q = 3.20 × 10⁻¹⁹ C<br>n = [[q|e]]<br>n = [[3.20 × 10⁻¹⁹|1.60 × 10⁻¹⁹]]<br>n = 2<br>Drop A carried 3 electron charges, so it has lost one electron.'}
  ]});
  examPart(body,'(g) 3 marks','Arjun measures the charge on 60 drops. Explain how his results can provide evidence that charge is quantized.',[
    'Every charge is (close to) a whole-number multiple of 1.60 × 10⁻¹⁹ C: on a bar chart the maxima are at e, 2e, 3e and so on.',
    'No drop has a charge smaller than 1.60 × 10⁻¹⁹ C, or a charge between two multiples; the difference between one maximum and the next is e.',
    'The spread about each maximum is small and can be explained by experimental error, so the results support quantized charge.'
  ]);
  examPart(body,'(h) 2 marks','Drop A is at rest with 400 V across the plates. The potential difference is then increased. Describe and explain what happens to the drop.',[
    'E = [[V|d]], so the field strength increases and the electric force on the drop (qE) becomes larger than its weight.',
    'There is a resultant force upwards, so the drop accelerates upwards (towards the positive plate).'
  ]);
  examPart(body,'(i) 6 marks','Describe how Arjun could use the apparatus to determine the charge on one oil drop. Include one safety precaution.',[
    'Spray oil drops from the atomiser above the hole in the top plate, with the plates uncharged, and view one drop through the microscope.',
    'Time the drop falling a measured distance at its terminal velocity, and use this to find the mass of the drop.',
    'Switch on the supply and adjust the potential difference until the drop is held at rest.',
    'Record the potential difference V (with a voltmeter) and measure the separation d of the plates.',
    'Calculate the field strength from E = [[V|d]].',
    'The drop is at rest, so qE = mg and q = [[mgd|V]].',
    'Safety: switch off the high-voltage supply before touching the plates or leads / use insulated leads.'
  ]);
  examPart(body,'(j) 2 marks','Before the field is switched on, Arjun lets each drop fall a short distance before he starts timing it. Suggest why.',[
    'The drop accelerates at first; it must reach terminal velocity before it is timed.',
    'At terminal velocity the weight is balanced by the drag (resistive force) of the air, so the speed is constant: speed = [[distance|time]]. Timing too early would give a speed less than the terminal velocity.'
  ]);
}
