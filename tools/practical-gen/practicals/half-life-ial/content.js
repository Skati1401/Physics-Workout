/* IAL: determine the half-life and decay constant of a radioactive sample (spec points 137, 141, 142). Not a numbered core
   practical: it is the experiment behind 142, "determine the half-lives of radioactive isotopes graphically" (TODO.md 5w, part 2).
   Built on the CP15 model (gamma-absorption). The page works with count rate only (Alex, 20 Nov 2026): C is the corrected
   count rate, C = C₀e^(−λt), ln C against t, λ from the gradient and t½ = ln 2 / λ. No A = λN, so no fraction detected is needed.
   No Do the Experiment tab (Alex, 9 Dec 2026: taking and plotting the readings is not required at this level; students play with the animation in Watch Experiment instead). The animation keeps its measure mode (?show=measure), no longer framed here. Question kinds modelled on the parts listed in tools/handoffs/5w-half-life.md; no past-paper data. 
   Mark scheme wording check (TODO 5ad, 21 Nov 2026, school account): Accuracy, safety and Exam (c), (f) against WPH16 Jan 2022 Q3
   (safety: long tongs, lead-lined box, maintain a distance, as short a time as possible, no PPE; background is subtracted because
   it adds a constant amount, a systematic error; ln C = ln C₀ − λt in the form y = mx + c, gradient −λ). */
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
const g3=v=>String(+(+v).toPrecision(3)), g4=v=>String(+(+v).toPrecision(4));
// The half-life animation, framed at IAL level (frameAct cannot add &level).
function hlFrame(panel,show,title){
  const q='level=ial'+(show?'&show='+show:''),w=mk('div','anim-wrap');
  w.innerHTML='<iframe class="anim-frame" src="animations/random-decay.html?embed&'+q+'" title="'+title+'"></iframe><p class="anim-open"><a href="animations/random-decay.html?'+q+'">Open the half-life animation full screen &rarr;</a></p>';
  $('#panel-'+panel+' .acts').appendChild(w);
}

/* ================= 1. OVERVIEW ================= */
{
  const body=act('overview','Fill in the blanks','The practical in one passage','Drag a word into each gap, or tap a word and then tap a gap. Some words are not needed.');
  const parts=[
    'A radioactive sample with a short half-life is fixed in front of a ',['b1','GM tube'],' connected to a counter. The counter counts for 10 s at regular times as the sample decays. The ',['b2','background'],
    ' count rate, measured with the sample shut in its lead box, is taken off every reading to give the corrected count rate, C. Nobody can say which nucleus will decay next, because decay is ',['b3','random'],
    ', but each nucleus has the same chance of decaying each second, so with a very large number of nuclei C falls ',['b4','exponentially'],': C = C₀e<sup>−λt</sup>, where λ is the ',['b5','decay constant'],
    '. Taking natural logs gives ln C = ln C₀ − λt, so a graph of ',['b6','ln C'],' against t is a straight line with a gradient of ',['b7','−λ'],'. The ',['b8','half-life'],
    ' is the time for C to halve, and it equals ln 2 divided by ',['b9','λ'],'.'
  ];
  const cloze=mk('div','cloze'),slots=[],chips=[];
  parts.forEach(p=>{
    if(typeof p==='string')cloze.appendChild(mk('span','',p));
    else{const s=mk('span','blank');cloze.appendChild(s);slots.push({id:p[0],el:s,answer:p[1]});chips.push({id:'c-'+p[0],text:p[1]});}
  });
  ['linearly','C','activity','ln 2'].forEach((t,i)=>chips.push({id:'d'+i,text:t}));
  body.appendChild(cloze);
  body.appendChild(mk('div','pool-label','Word bank'));
  const pool=mk('div','chip-pool');body.appendChild(pool);
  const g={};
  const b=bar(body,[{label:'Check answers',primary:true,fn:()=>g.check()},{label:'Shuffle again',fn:()=>g.reset()}]);
  const score=mk('span','score');b.el.insertBefore(score,b.msg);
  Object.assign(g,createBlankGame({fill:true,slots,pool,chips,msg:b,score,isCorrect:(c,s)=>c.text===s.answer}));
}

/* ================= 2. METHOD ================= */
{
  const body=act('method','Order','Carry out the practical','Put the steps in the order you would do them. Drag the ≡ handle, or use the ▲▼ buttons.');
  createReorder({host:body,steps:[
    {id:'a',text:'With the sample shut in its lead box, count for 5 minutes and work out the background count rate per second.'},
    {id:'b',text:'Using tongs, fix the sample in its holder close to the window of the GM tube, and start the stopwatch.'},
    {id:'c',text:'Count for 10 s straight away, and record the count against the time the count started.'},
    {id:'d',text:'Without moving the sample or the tube, take another 10 s count every 30 s until the count is close to background.'},
    {id:'e',text:'Divide each count by 10 s and take away the background count rate to get C, then work out ln C.'},
    {id:'f',text:'Plot ln C against t and draw a line of best fit.'},
    {id:'g',text:'Find λ from the gradient of the line, then the half-life from ln 2 divided by λ.'}
  ],constraints:[['a','e'],['b','c'],['c','d'],['d','e'],['e','f'],['f','g']],
  why:'The background can be measured before the sample goes in or after it is put away, as long as it is before you correct the counts. The first count starts as soon as the sample is in place, the sample and tube then stay where they are, and the graph comes once every count is corrected.'});
}
{
  const body=act('method','Match','What each piece of equipment is for','Pair each piece of equipment with its job. Drag one card onto the other, or tap one card and then the other.');
  createMatchGame({host:body,leftTitle:'Equipment',rightTitle:'Its job',pairs:[
    {id:'g',l:'Geiger–Müller tube',r:'Detects the radiation that reaches its window'},
    {id:'c',l:'Counter (scaler)',r:'Counts the pulses from the tube in a set time'},
    {id:'s',l:'Stopwatch',r:'Shows the time since the sample was put in place'},
    {id:'b',l:'Lead box',r:'Shields the sample while the background is counted'},
    {id:'h',l:'Fixed holders',r:'Keep the sample and tube the same distance apart'},
    {id:'t',l:'Tongs',r:'Hold the sample well away from your hand'}
  ]});
}

/* ================= WATCH: the readings taken for you ================= */
{
  act('experiment','Your turn','Watch the readings','Here the picture shows the nuclei themselves, so the graph is of the number left, N, and there is no background to take off. Press Experiment, then Play: N and ln N are plotted as the sample decays. When the run ends, the note gives λ from the gradient of the ln N line, and the half-life. Run it again: why are they a little different each time? Then try 100 nuclei and 1600 nuclei: which gives the better straight line, and why?');
}
hlFrame('experiment','','Random decay animation: a grid of nuclei decaying at random, with graphs of N and ln N against time');

/* ================= 5. ANALYSIS ================= */
function lab(g0,t,x,y){return '<circle cx="'+g0.gx(x)+'" cy="'+g0.gy(y)+'" r="13" fill="var(--panel)" stroke="var(--ink)" stroke-width="2"/><text x="'+g0.gx(x)+'" y="'+(g0.gy(y)+5)+'" text-anchor="middle" font-size="14" fill="var(--ink)">'+t+'</text>';}
const GI={xMin:0,xMax:250,yMin:0,yMax:80,xTicks:[0,50,100,150,200,250],yTicks:[0,10,20,30,40,50,60,70,80],xLabel:'t (s)',yLabel:'C (s⁻¹)',W:560,H:340};
{
  const body=act('graphs','Calculate','A graph of C against t','The graph shows the corrected count rate, C, from a sample. Read your answers off the graph.');
  const split=mk('div','graph-split');body.appendChild(split);
  const pts=[];for(let i=0;i<=100;i++){const x=i*2.5;pts.push([x,80*Math.pow(0.5,x/50)]);}
  split.appendChild(mk('div','graph-box',lineGraph(Object.assign({label:'Corrected count rate against time, a curve falling from 80 per second',segments:[{pts:pts}]},GI)).svg));
  const side=mk('div','graph-side');split.appendChild(side);
  createCalc({host:side,questions:[
    {q:'How long does C take to fall from 80 s⁻¹ to 40 s⁻¹?',unit:'s',answer:50,working:'Read across from 40 to the curve, then down.<br>C = 80 s⁻¹ at t = 0<br>C = 40 s⁻¹ at t = 50 s<br>time = 50 s'},
    {q:'How long does C take to fall from 40 s⁻¹ to 20 s⁻¹?',unit:'s',answer:50,working:'C = 40 s⁻¹ at t = 50 s<br>C = 20 s⁻¹ at t = 100 s<br>time = 100 − 50<br>time = 50 s<br>The two times are equal: the half-life is constant, so the decay is exponential.'},
    {q:'Use the half-life to find λ.',unit:'s⁻¹',answer:0.0139,working:'t<sub>½</sub> = 50 s<br>λ = ?||λ = [[ln 2|t<sub>½</sub>]]<br>λ = [[0.6931|50]]<br>λ = 0.0139 s⁻¹'}
  ]});
}
const GL={xMin:0,xMax:200,yMin:1,yMax:5.5,xTicks:[0,50,100,150,200],yTicks:[1,1.5,2,2.5,3,3.5,4,4.5,5,5.5],xLabel:'t (s)',yLabel:'ln (C / s⁻¹)',W:560,H:340};
{
  const body=act('graphs','Calculate','Two isotopes','The graph shows ln C against t for samples of two isotopes, P and Q, in front of the same GM tube. Use two points on each line.');
  const split=mk('div','graph-split');body.appendChild(split);
  const g0=lineGraph(Object.assign({points:[[0,1]]},GL));
  split.appendChild(mk('div','graph-box',lineGraph(Object.assign({label:'ln C against time for two isotopes: line P falls steeply, line Q falls gently, both from 5.0',segments:[{pts:[[0,5.0],[200,2.0]]},{pts:[[0,5.0],[200,4.0]],cls:'g-line-b'}],
    extra:lab(g0,'P',170,2.45-0.4)+lab(g0,'Q',170,4.15+0.4)},GL)).svg));
  const side=mk('div','graph-side');split.appendChild(side);
  createCalc({host:side,questions:[
    {q:'Line P: what is λ?',unit:'s⁻¹',answer:0.015,working:'first point = (0, 5.0)<br>second point = (200, 2.0)<br>λ = ?||gradient = [[change in ln C|change in t]]<br>gradient = [[2.0 − 5.0|200 − 0]]<br>gradient = −0.0150 s⁻¹<br>gradient = −λ<br>λ = 0.0150 s⁻¹'},
    {q:'Line Q: what is λ?',unit:'s⁻¹',answer:0.005,working:'first point = (0, 5.0)<br>second point = (200, 4.0)<br>λ = ?||gradient = [[change in ln C|change in t]]<br>gradient = [[4.0 − 5.0|200 − 0]]<br>gradient = −0.00500 s⁻¹<br>gradient = −λ<br>λ = 0.00500 s⁻¹'},
    {q:'What is the half-life of P?',unit:'s',answer:46.2,working:'λ = 0.0150 s⁻¹<br>t<sub>½</sub> = ?||λ = [[ln 2|t<sub>½</sub>]]<br>0.0150 = [[0.6931|t<sub>½</sub>]]<br>t<sub>½</sub> = [[0.6931|0.0150]]<br>t<sub>½</sub> = 46.2 s'}
  ]});
}
{
  const body=act('graphs','Multiple choice','Reading the lines','A quick question about the same graph.');
  createPredict({host:body,q:'A third sample, R, starts with the same count rate as P but has a shorter half-life. How does its line compare with P’s?',options:[
    {text:'Steeper, from the same intercept',correct:true},
    {text:'Less steep, from the same intercept',why:'A shorter half-life means a larger λ, because λ = [[ln 2|t<sub>½</sub>]]. The gradient is −λ, so the line is steeper.'},
    {text:'Parallel, from a lower intercept',why:'The intercept is ln C<sub>0</sub>, and the count rate at the start is the same. It is the gradient, −λ, that changes.'},
    {text:'Parallel, from a higher intercept',why:'The intercept is ln C<sub>0</sub>, and the count rate at the start is the same. It is the gradient, −λ, that changes.'}
  ],explain:'λ = [[ln 2|t<sub>½</sub>]], so a shorter half-life means a larger decay constant. The gradient of ln C against t is −λ, so R’s line falls more steeply. Both lines start at ln C<sub>0</sub>, which is the same.'});
}

/* ================= 6. CALCULATE ================= */
// One question per card, with hints (Alex, 10 Dec 2026); New problem gives another version
calcCards('calculate',[
  {title:'λ from the half-life',intro:'Use C = C<sub>0</sub>e<sup>−λt</sup> and λ = [[ln 2|t<sub>½</sub>]]. C is the corrected count rate, unless the question says otherwise.',hints:['λ = [[ln 2|t<sub>½</sub>]].','ln 2 = 0.693, and λ is in s⁻¹.'],q:{q:'An isotope has a half-life of 52 s. What is its decay constant?',unit:'s⁻¹',answer:0.0133,working:'t<sub>½</sub> = 52 s<br>λ = ?||λ = [[ln 2|t<sub>½</sub>]]<br>λ = [[0.6931|52]]<br>λ = 0.0133 s⁻¹',
     make:rnd=>{const h=calcPick(rnd,[26,38,45,52,56,64,75,88]),lam=Math.LN2/h;
       return {q:`An isotope has a half-life of ${h} s. What is its decay constant?`,unit:'s⁻¹',answer:+lam.toPrecision(3),
         working:`t<sub>½</sub> = ${h} s<br>λ = ?||λ = [[ln 2|t<sub>½</sub>]]<br>λ = [[0.6931|${h}]]<br>λ = ${g3(lam)} s⁻¹`};}}},
  {title:'Count rate after a time',intro:'Use C = C<sub>0</sub>e<sup>−λt</sup> and λ = [[ln 2|t<sub>½</sub>]]. C is the corrected count rate, unless the question says otherwise.',hints:['Work out λt first.','C = C<sub>0</sub>e<sup>−λt</sup>: use the eˣ key with −λt.'],q:{q:'C₀ = 85 s⁻¹ and λ = 0.012 s⁻¹. What is C after 90 s?',unit:'s⁻¹',answer:28.9,working:'C<sub>0</sub> = 85 s⁻¹<br>λ = 0.012 s⁻¹<br>t = 90 s<br>C = ?||C = C<sub>0</sub>e<sup>−λt</sup><br>C = 85 × e<sup>−0.012 × 90</sup><br>C = 85 × e<sup>−1.08</sup><br>C = 85 × 0.3396<br>C = 28.9 s⁻¹',
     make:rnd=>{const C0=calcPick(rnd,[60,75,85,96,110,125]),lam=calcPick(rnd,[0.008,0.01,0.012,0.015,0.02]),t=calcPick(rnd,[40,60,90,120,150]),p=g4(lam*t),f=Math.exp(-lam*t),C=C0*f;
       return {q:`C₀ = ${C0} s⁻¹ and λ = ${lam} s⁻¹. What is C after ${t} s?`,unit:'s⁻¹',answer:+C.toPrecision(3),
         working:`C<sub>0</sub> = ${C0} s⁻¹<br>λ = ${lam} s⁻¹<br>t = ${t} s<br>C = ?||C = C<sub>0</sub>e<sup>−λt</sup><br>C = ${C0} × e<sup>−${lam} × ${t}</sup><br>C = ${C0} × e<sup>−${p}</sup><br>C = ${C0} × ${g4(f)}<br>C = ${g3(C)} s⁻¹`};}}},
  {title:'λ from two count rates',intro:'Use C = C<sub>0</sub>e<sup>−λt</sup> and λ = [[ln 2|t<sub>½</sub>]]. C is the corrected count rate, unless the question says otherwise.',hints:['Divide by C<sub>0</sub>: [[C|C<sub>0</sub>]] = e<sup>−λt</sup>.','Take ln of both sides: ln([[C|C<sub>0</sub>]]) = −λt.','Divide by −t to find λ.'],q:{q:'C falls from 96 s⁻¹ to 24 s⁻¹ in 150 s. What is λ?',unit:'s⁻¹',answer:0.00924,working:'C<sub>0</sub> = 96 s⁻¹<br>C = 24 s⁻¹<br>t = 150 s<br>λ = ?||C = C<sub>0</sub>e<sup>−λt</sup><br>24 = 96 × e<sup>−150λ</sup><br>[[24|96]] = e<sup>−150λ</sup><br>ln 0.25 = −150λ<br>−1.386 = −150λ<br>λ = [[1.386|150]]<br>λ = 0.00924 s⁻¹',
     make:rnd=>{const C0=calcPick(rnd,[60,120,180,240,300]),r=calcPick(rnd,[3,4,5,6]),t=calcPick(rnd,[60,90,120,150,200]),C=C0/r,ln=Math.log(r),lam=ln/t;
       return {q:`C falls from ${C0} s⁻¹ to ${C} s⁻¹ in ${t} s. What is λ?`,unit:'s⁻¹',answer:+lam.toPrecision(3),
         working:`C<sub>0</sub> = ${C0} s⁻¹<br>C = ${C} s⁻¹<br>t = ${t} s<br>λ = ?||C = C<sub>0</sub>e<sup>−λt</sup><br>${C} = ${C0} × e<sup>−${t}λ</sup><br>[[${C}|${C0}]] = e<sup>−${t}λ</sup><br>ln ${g4(1/r)} = −${t}λ<br>−${g4(ln)} = −${t}λ<br>λ = [[${g4(ln)}|${t}]]<br>λ = ${g3(lam)} s⁻¹`};}}},
  {title:'Background correction',intro:'Use C = C<sub>0</sub>e<sup>−λt</sup> and λ = [[ln 2|t<sub>½</sub>]]. C is the corrected count rate, unless the question says otherwise.',hints:['Count rate = [[count|time]], in s⁻¹, for the sample and for the background.','Take the background count rate away.'],q:{q:'Priya counts 412 in 10 s from a sample. The background was 96 counts in 240 s. What is the corrected count rate?',unit:'s⁻¹',answer:40.8,working:'count = 412 in 10 s<br>background = 96 counts in 240 s<br>C = ?||count rate = [[412|10]]<br>count rate = 41.2 s⁻¹<br>background count rate = [[96|240]]<br>background count rate = 0.4 s⁻¹<br>C = 41.2 − 0.4<br>C = 40.8 s⁻¹',
     make:rnd=>{const who=calcPick(rnd,['Priya','Hugo','Clara','Mateo','Sofia','Finn','Meera','Luca']),raw=calcPick(rnd,[186,238,294,357,412,468,523]),b=calcPick(rnd,[0.3,0.4,0.5,0.6]),T=calcPick(rnd,[120,180,240,300]),bc=Math.round(b*T),C=raw/10-b;
       return {q:`${who} counts ${raw} in 10 s from a sample. The background was ${bc} counts in ${T} s. What is the corrected count rate?`,unit:'s⁻¹',answer:+C.toFixed(1),
         working:`count = ${raw} in 10 s<br>background = ${bc} counts in ${T} s<br>C = ?||count rate = [[${raw}|10]]<br>count rate = ${raw/10} s⁻¹<br>background count rate = [[${bc}|${T}]]<br>background count rate = ${b} s⁻¹<br>C = ${raw/10} − ${b}<br>C = ${C.toFixed(1)} s⁻¹`};}}}
]);

/* ================= WHICH ISOTOPE? (TODO 9f) =================
   The Which Isotope? game, framed from animations/isotope-choice.html at this level, opening on its Questions: pick the
   isotope for a job, watch it work or go wrong, choose the reasons that score, and a calculation with A = A0 e^(-lambda t). */
{
  const body=act('uses','Explore','Which isotope?','Read the job, pick the isotope from the cards (what it emits and its half-life) and press Check to watch it do the job, or go wrong. Then choose the reasons that would score marks, and on some rounds calculate the activity left or the time.');
  body.innerHTML='<iframe class="anim-frame" src="animations/isotope-choice.html?embed&level=ial&show=predict" title="Which Isotope? game: pick the radioactive isotope for a job, watch it work, give the reasons and calculate" loading="lazy"></iframe><p class="anim-open"><a href="animations/isotope-choice.html?level=ial">Open the Which Isotope? animation full screen &rarr;</a></p>';
}

/* ================= 7. ACCURACY AND SAFETY ================= */
{
  const body=act('accuracy','Sort','Better results or safer?','Sort each card into the right bin, then press Check.');
  createSortGame({host:body,cats:[
    {id:'a',label:'Better results',hint:'More accurate or more reliable readings',color:'--c1',soft:'--c1-soft'},
    {id:'s',label:'Keeps people safe',hint:'Cuts the dose people receive',color:'--c3',soft:'--c3-soft'}
  ],items:[
    {id:'1',text:'Count the background for a long time, such as 5 minutes',cat:'a'},
    {id:'2',text:'Subtract the background count rate from every measured count rate: background adds a constant amount (a systematic error)',cat:'a'},
    {id:'3',text:'Fix the sample and the tube in holders so the distance cannot change',cat:'a'},
    {id:'4',text:'Put the sample close to the tube, so each count is large compared with background',cat:'a'},
    {id:'5',text:'Find λ from the gradient of a line of best fit, not from two readings',cat:'a'},
    {id:'6',text:'Start each count at exactly the planned time on the stopwatch',cat:'a'},
    {id:'7',text:'Handle the sample using long tongs',cat:'s'},
    {id:'8',text:'Keep the sample in its lead box when it is not being counted',cat:'s'},
    {id:'9',text:'Never point the sample at anyone',cat:'s'},
    {id:'10',text:'Maintain a distance from the sample when it is in use',cat:'s'},
    {id:'11',text:'Use the sample for as short a time as possible',cat:'s'}
  ]});
}

/* ================= EXAM PRACTICE ================= */
{
  const body=act('exam','Exam style','The half-life of a radioactive sample','Arjun measures the background as 135 counts in 5 minutes. He then fixes a radioactive sample in front of a GM tube and counts for 10 s, starting a count every 60 s. One reading is missing.');
  body.appendChild(resTable(['t (s)','0','60','120','180','240'],[['Count in 10 s','525','326',null,'128','81']]));
  body.appendChild(mk('p','sub','(a) 1 mark'));
  createCalc({host:body,questions:[
    {q:'Calculate the background count rate, in counts per second.',unit:'s⁻¹',answer:0.45,working:'background = 135 counts in 5 min<br>5 min = 300 s<br>background count rate = ?||background count rate = [[135|300]]<br>background count rate = 0.45 s⁻¹'}
  ]});
  body.appendChild(mk('p','sub','(b) 3 marks'));
  createCalc({host:body,questions:[
    {q:'Predict the missing count at 120 s.',unit:'counts',answer:203,working:'background count rate = 0.45 s⁻¹<br>count at 0 s = 525<br>count at 60 s = 326<br>count at 120 s = ?||C (0 s) = [[525|10]] − 0.45<br>C (0 s) = 52.05 s⁻¹<br>C (60 s) = [[326|10]] − 0.45<br>C (60 s) = 32.15 s⁻¹<br>factor per 60 s = [[32.15|52.05]]<br>factor per 60 s = 0.6177<br>C (120 s) = 32.15 × 0.6177<br>C (120 s) = 19.86 s⁻¹<br>count = (19.86 + 0.45) × 10<br>count = 203'}
  ]});
  examPart(body,'(c) 3 marks','The corrected count rate is given by C = C<sub>0</sub>e<sup>−λt</sup>. Explain why Arjun should plot ln C against t, and how he can find λ from his graph.',[
    'Taking natural logs gives ln C = ln C<sub>0</sub> − λt.',
    'This has the form y = mx + c, so ln C against t is a straight line (if the decay is exponential).',
    'The gradient = −λ, so λ = −gradient (and the intercept is ln C<sub>0</sub>).'
  ]);
  body.appendChild(mk('p','sub','(d) 3 marks'));
  createCalc({host:body,questions:[
    {q:'Use the readings at 0 and 240 s to calculate λ.',unit:'s⁻¹',answer:0.00799,working:'background count rate = 0.45 s⁻¹<br>count at 0 s = 525<br>count at 240 s = 81<br>λ = ?||C (0 s) = 52.05 s⁻¹<br>ln C (0 s) = 3.952<br>C (240 s) = [[81|10]] − 0.45<br>C (240 s) = 7.65 s⁻¹<br>ln C (240 s) = 2.035<br>gradient = [[2.035 − 3.952|240 − 0]]<br>gradient = −0.00799 s⁻¹<br>gradient = −λ<br>λ = 0.00799 s⁻¹'}
  ]});
  body.appendChild(mk('p','sub','(e) 2 marks'));
  createCalc({host:body,questions:[
    {q:'Calculate the half-life of the sample.',unit:'s',answer:86.7,working:'λ = 0.00799 s⁻¹<br>t<sub>½</sub> = ?||λ = [[ln 2|t<sub>½</sub>]]<br>0.00799 = [[0.6931|t<sub>½</sub>]]<br>t<sub>½</sub> = [[0.6931|0.00799]]<br>t<sub>½</sub> = 86.7 s'}
  ]});
  examPart(body,'(f) 6 marks','Describe how Arjun should carry out this investigation to obtain an accurate value for the half-life. Include how he should use his results and one safety precaution.',[
    'Measure the background count with the sample shielded (or far away) for several minutes, and find the background count rate.',
    'Fix the sample and the GM tube in holders, close together, and keep the distance the same throughout.',
    'Count for a fixed short time (e.g. 10 s) at regular intervals, recording the time each count starts.',
    'Carry on for at least two or three half-lives, or until the count is close to background.',
    'Subtract the background count rate from each measured count rate to get C (background adds a constant amount, a systematic error).',
    'Plot ln C against t and draw a line of best fit; λ = −gradient.',
    'Half-life t<sub>½</sub> = [[ln 2|λ]] (or plot C against t and find the mean time for C to halve, from several places on the curve).',
    'Safety: handle the source using long tongs, keep it in a lead-lined box when not in use, maintain a distance from it when in use, and use it for as short a time as possible.'
  ]);
  examPart(body,'(g) 2 marks','Radioactive decay is random. Explain why a value for λ can still be found from Arjun’s readings.',[
    'Each nucleus has a fixed probability of decaying in each second (this probability is λ), although nobody can say which nucleus will decay next, or when.',
    'The sample contains a very large number of nuclei, so the fraction that decays each second is (very nearly) constant: the count rate follows a predictable exponential curve, with only small random fluctuations about it.'
  ]);
  examPart(body,'(h) 2 marks','Arjun suggests counting for 60 s each time instead of 10 s. Give one advantage and one disadvantage of this change.',[
    'Advantage: each count is larger, so the random variation is a smaller percentage of the count (and the background matters less).',
    'Disadvantage: the count rate falls a lot during 60 s (the half-life is only about 87 s), so each reading is an average over the count and not the count rate at one time. Fewer readings also fit into the experiment.'
  ]);
}
