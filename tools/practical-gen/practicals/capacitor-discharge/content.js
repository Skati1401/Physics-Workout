/* IAL CP11 Use a data logger to display and analyse the p.d. across a capacitor as it charges and discharges through a resistor
   (spec points 102, 103, 104; 100 only as Q = CV). Built 20 Dec 2026 (TODO 5p, Opus half) on the CP15 model.
   The Do the Experiment tab frames animations/capacitor-discharge.html?show=measure, whose fixed readings MEAS_V must match CD_V.
   Question kinds and wording from the IAL index and mark schemes (none of their scenarios or numbers used):
   WPH16 Jan 2021 Q2(b)-(d) (6-mark ammeter-and-stopwatch method, ln I against t or t½ = RC ln 2 or the 37% time; data logger: simultaneous readings, many readings in a short time);
   WPH16 Oct 2025 Q3(a)-(c) (safety: working p.d., polarity, discharge before handling; ln I = ln I0 − t/RC compared with y = mx + c, gradient −1/RC; ln to 3 d.p.; large triangle; data logger: simultaneous readings, high sampling rate);
   WPH16 Jun 2024 Q1(a), Jun 2025 Q1(a)(i) (safety); 9PH0/03 Jun 2023 Q8(a)(b) (C from a discharge graph against a ±20% tolerance; data logger instead of a voltmeter and stopwatch);
   WPH14 Oct 2023 Q18(a) (V0/e for the time constant; tolerance); WPH14 Oct 2025A Q15(c) (C from ln I against t; RC too short for an ammeter);
   WPH14 Jun 2023 Q18(a) (gradient = −1/CR); WPH14 Jun 2026 Q16(a) (time constant: time to fall to 1/e); WPH14 Jan 2025 Q20, Oct 2024 Q14 (charging); 9PH0/01 specimen Q19 (37%, t½ = RC ln 2). */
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

/* ================= 1. OVERVIEW ================= */
{
  const body=act('overview','Fill in the blanks','The practical in one passage','Drag a word into each gap, or tap a word and then tap a gap. Some words are not needed.');
  const parts=[
    'With a two-way switch at A, a capacitor is charged from a d.c. supply. Moving the switch to B connects it across a ',['b1','resistor'],' of known resistance, R, so it discharges. A ',['b2','data logger'],
    ' across the capacitor records its p.d., V, at set times; it takes many readings in a short time, and reads the p.d. and the time at the same moment. As charge flows from one plate to the other through the resistor, the charge on the capacitor falls, so the p.d. falls and the current falls: the capacitor discharges more and more slowly. The p.d. falls ',['b3','exponentially'],
    '. In one ',['b4','time constant'],', RC, it falls to ',['b5','37%'],' of its starting value, and it halves in a time RC ',['b6','ln 2'],'. Taking natural logs turns the curve into a straight line: a graph of ',['b7','ln V'],
    ' against t. Its gradient is minus one over ',['b8','RC'],', so with R known it gives the capacitance, C.'
  ];
  const cloze=mk('div','cloze'),slots=[],chips=[];
  parts.forEach(p=>{
    if(typeof p==='string')cloze.appendChild(document.createTextNode(p));
    else{const s=mk('span','blank');cloze.appendChild(s);slots.push({id:p[0],el:s,answer:p[1]});chips.push({id:'c-'+p[0],text:p[1]});}
  });
  ['linearly','63%','stopwatch','R'].forEach((t,i)=>chips.push({id:'d'+i,text:t}));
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
    {id:'a',text:'Choose a resistor that, with the capacitor, gives a time constant of tens of seconds, so the discharge can be recorded (470 kΩ and 100 μF give about 47 s).'},
    {id:'b',text:'Measure the resistance of the resistor with a multimeter.'},
    {id:'c',text:'Set up the circuit: the supply, a two-way switch, the resistor and the capacitor (+ to the positive side), with the data logger across the capacitor.'},
    {id:'d',text:'Put the switch at A to charge the capacitor to the supply p.d., V₀.'},
    {id:'e',text:'Start the data logger at the same time as moving the switch to B, so the capacitor discharges through the resistor.'},
    {id:'f',text:'Record V every 10 s, over several time constants.'},
    {id:'g',text:'Work out ln V, plot ln V against t and draw a line of best fit. Gradient = −1/RC, so find RC and then C.'}
  ],constraints:[['a','c'],['b','g'],['c','d'],['d','e'],['e','f'],['f','g']],
  why:'The resistor can be measured at any time before you work out C. The capacitor must be charged before the switch moves to B, and the logger starts as the discharge starts, so the readings begin at t = 0.'});
}
{
  const body=act('method','Match','What each piece of equipment is for','Pair each piece of equipment with its job. Drag one card onto the other, or tap one card and then the other.');
  createMatchGame({host:body,leftTitle:'Equipment',rightTitle:'Its job',pairs:[
    {id:'s',l:'D.c. power supply',r:'Charges the capacitor to a known p.d., V₀'},
    {id:'w',l:'Two-way switch',r:'Changes from charging (A) to discharging through the resistor (B)'},
    {id:'r',l:'Resistor, 470 kΩ',r:'Sets the time constant with the capacitor, so the discharge is slow enough to record'},
    {id:'l',l:'Data logger',r:'Records the p.d. across the capacitor at set times, many readings in a short time'},
    {id:'m',l:'Multimeter',r:'Measures the resistance of the resistor'},
    {id:'c',l:'Electrolytic capacitor',r:'Stores the charge; it must be connected the right way round'}
  ]});
}


/* ================= DO THE EXPERIMENT ================= */
// The student reads the data logger in the animation's measure mode (?show=measure), fills in the table and plots ln V.
// CD_V must match MEAS_V in animations/capacitor-discharge.html (470 kΩ, 100 μF marked, 6.0 V; the capacitor is really 105 μF).
const CD_T=[0,10,20,30,40,50,60,70,80], CD_V=[6.00,4.91,3.99,3.27,2.68,2.17,1.79,1.45,1.18];
const CD_LN=CD_V.map(v=>Math.log(v));
let cdTable=null,cdPlotRows=()=>{};
{
  act('do','Your turn','Take your own readings','1. Press Start discharge: the data logger records V every 10 s. 2. Choose each time in turn and write V in the table to 0.01 V. 3. Work out ln (V / V) to 3 decimal places.');
}
frameAct('do','animations/capacitor-discharge.html','measure','Capacitor discharge experiment: read the data logger','capacitor discharge',false);
{
  const body=act('do','Calculate','Your results table','Write each p.d. exactly as the data logger shows it, to 0.01 V. Give ln V to 3 decimal places. Press Check.');
  const wrap=mk('div','table-scroll');body.appendChild(wrap);
  const cell=(c,k,lab)=>'<td><input class="calc-num-input" data-c="'+c+'" data-k="'+k+'" inputmode="decimal" autocomplete="off" aria-label="'+lab+'"></td>';
  wrap.innerHTML='<table class="units res-tbl ga-tbl"><thead><tr><th>t (s)</th><th>V (V)</th><th>ln (V / V)</th></tr></thead><tbody>'+
    CD_T.map((t,k)=>'<tr><td class="given">'+t+'</td>'+cell('v',k,'P.d. at '+t+' s')+cell('l',k,'ln V at '+t+' s')+'</tr>').join('')+'</tbody></table>';
  const inp=(c,k)=>$('input[data-c="'+c+'"][data-k="'+k+'"]',wrap), all=()=>$$('input',wrap);
  const val=e=>{const t=e.value.trim().replace(/[−–]/g,'-').replace(',','.');return t===''||!/^-?(\d+\.?\d*|\.\d+)$/.test(t)?NaN:parseFloat(t);};
  // every cell is right to the accuracy asked for: V to 0.01 V, ln V to 0.005
  const want=(c,k)=>c==='v'?[CD_V[k],0.005]:[CD_LN[k],0.005];
  const show=(c,k)=>c==='v'?CD_V[k].toFixed(2):CD_LN[k].toFixed(3);
  const b=bar(body,[{label:'Check table',primary:true,fn:check},{label:'Clear',fn:reset}]);
  const ans=answerBtn(b,()=>{
    all().forEach(e=>{if(e.disabled)return;e.value=show(e.dataset.c,+e.dataset.k);e.disabled=true;e.classList.add('is-shown');e.classList.remove('is-wrong');});
    b.say('Answers shown (dashed). Now plot ln V below.','');cdPlotRows();
  });
  function check(){
    let ok=0,bad=0,blank=0;
    all().forEach(e=>{
      if(e.disabled){ok++;return;}
      if(e.value.trim()===''){blank++;return;}
      const v=val(e),w=want(e.dataset.c,+e.dataset.k);
      if(isFinite(v)&&Math.abs(v-w[0])<=w[1]+1e-9){e.disabled=true;e.classList.remove('is-wrong');e.classList.add('pop');ok++;}
      else{bad++;e.classList.add('is-wrong');}
    });
    const n=all().length;
    if(ok===n){b.say('All correct. Now plot ln V against t.','good');celebrate(b.msg);ans.off();}
    else{b.say(ok+' of '+n+' correct'+(blank?', '+blank+' left blank':'')+'.'+(bad?' Choose each time on the data logger and copy the p.d. it shows. ln V is the natural log (the ln key), not log.':''),bad?'bad':'');ans.on();}
    cdPlotRows();
  }
  // Show answer is always there for this table, so students can skip it and go on to the plot
  function reset(){all().forEach(e=>{e.value='';e.disabled=false;e.classList.remove('is-wrong','is-shown','pop');});ans.on();b.say('','');cdPlotRows();}
  all().forEach(e=>e.addEventListener('input',()=>e.classList.remove('is-wrong')));
  ans.on();
  cdTable={ln:k=>{const e=inp('l',k);return e.value.trim()===''||!e.disabled?null:e.value.trim();}};
  track(body,{reset:reset,
    getState:()=>({v:all().map(e=>e.value),ok:all().map(e=>e.disabled),sh:all().map(e=>e.classList.contains('is-shown'))}),
    setState:s=>{reset();all().forEach((e,i)=>{if(!s||!s.v||typeof s.v[i]!=='string')return;e.value=s.v[i];if(s.ok&&s.ok[i]){e.disabled=true;if(s.sh&&s.sh[i])e.classList.add('is-shown');}});if(all().every(e=>e.disabled)){b.say('All correct. Now plot ln V against t.','good');ans.off();}cdPlotRows();},
    isDone:()=>all().every(e=>e.disabled)});
}
{
  // the same steps as the animation's "Why plot ln V against t?"
  const body=act('do','Explain','Why plot ln V?','V = V<sub>0</sub>e<sup>−t/RC</sup> is a curve. Take ln of each side:');
  body.insertAdjacentHTML('beforeend',
    '<div class="ln-steps"><span>ln V</span><span>=</span><span>ln (V<sub>0</sub>e<sup>−t/RC</sup>)</span>'+
    '<span>ln V</span><span>=</span><span>ln V<sub>0</sub> + ln (e<sup>−t/RC</sup>)</span>'+
    '<span>ln V</span><span>=</span><span>ln V<sub>0</sub> − '+FR('[[t|RC]]')+'</span></div>'+
    '<p class="act-intro">In the order of y = mx + c:</p>'+
    '<div class="ln-match"><span>ln V</span><span>=</span><span>−'+FR('[[1|RC]]')+'</span><span>t</span><span>+</span><span>ln V<sub>0</sub></span>'+
    '<span>y</span><span>=</span><span>m</span><span>x</span><span>+</span><span>c</span></div>'+
    '<p class="act-intro">So ln V against t is a straight line: gradient = −'+FR('[[1|RC]]')+' (a constant), intercept = ln V<sub>0</sub>. A straight line shows the fall is exponential.</p>');
}
{
  const body=act('do','Plot','Plot your results','Plot ln V against t from your table as small crosses. Click the graph paper, or click it and then use the arrow keys and Enter. Click a cross to take it off.');
  // tol: half a small square (0.04), as an exam marks a plot; ln 6.00 = 1.792 cannot be moved away from half a snap step, as the supply is 6.0 V
  createPlot({host:body,next:' Now find RC and C from the line of best fit below.',
    points:CD_T.map((t,k)=>({x:t,y:+CD_LN[k].toFixed(3)})),
    rowText:p=>{const k=CD_T.indexOf(p.x),e=cdTable&&cdTable.ln(k);return p.x+' s, '+(e?'ln V = '+e:'your ln V');},
    graph:{xMin:0,xMax:80,yMin:0,yMax:2.0,xTicks:[0,10,20,30,40,50,60,70,80],yTicks:[0,0.2,0.4,0.6,0.8,1.0,1.2,1.4,1.6,1.8,2.0],minor:[2,0.04],snap:[1,0.02],tol:[0.5,0.02],xLabel:'t (s)',yLabel:'ln (V / V)',W:560,H:340}});
  // the animation and the results table side by side; the Your turn card sits above the animation in the left column
  {const fr=$('#panel-do .anim-wrap'),tb=$('#panel-do .ga-tbl').closest('.act'),yt=$('#panel-do .act[data-title="Take your own readings"]');
   if(fr&&tb){const sp=mk('div','hk-split'),left=mk('div','ga-left');fr.parentNode.insertBefore(sp,fr);sp.appendChild(left);if(yt)left.appendChild(yt);left.appendChild(fr);sp.appendChild(tb);}}
  cdPlotRows=()=>{$$('.plot-row',body).forEach((li,k)=>{const e=cdTable&&cdTable.ln(k),s=li.firstElementChild;if(s)s.textContent=CD_T[k]+' s, '+(e?'ln V = '+e:'your ln V');});};
  cdPlotRows();
}
{
  const body=act('do','Calculate','RC and C from your line','A good line of best fit through your points passes through (0, 1.79) and (70.0, 0.37). The resistance is 470 kΩ and the capacitor is marked 100 μF ± 10%.');
  createCalc({host:body,questions:[
    {q:'What is the gradient of the line?',unit:'s⁻¹',answer:-0.0203,working:'first point = (0, 1.79)<br>second point = (70.0, 0.37)<br>gradient = ?||gradient = [[change in ln V|change in t]]<br>gradient = [[0.37 − 1.79|70.0 − 0]]<br>gradient = [[−1.42|70.0]]<br>gradient = −0.0203 s⁻¹'},
    {q:'What is the time constant, RC?',unit:'s',answer:49.3,working:'gradient = −0.0203 s⁻¹<br>RC = ?||gradient = −[[1|RC]]<br>−0.02029 = −[[1|RC]]<br>RC = [[1|0.02029]]<br>RC = 49.3 s'},
    {q:'What is the capacitance, C, in μF?',unit:'μF',answer:105,working:'RC = 49.3 s<br>R = 470 kΩ<br>C = ?||RC = 49.3<br>(470 × 10³)C = 49.3<br>C = [[49.3|470 × 10³]]<br>C = 1.05 × 10⁻⁴ F<br>C = 105 μF'},
    {q:'By what percentage is C above its marked value of 100 μF?',unit:'%',answer:5,working:'C = 105 μF<br>marked value = 100 μF<br>percentage difference = ?||percentage difference = [[105 − 100|100]] × 100<br>percentage difference = 5%<br>5% is less than 10%, so the capacitor is within its tolerance.'}
  ]});
}

/* ================= WATCH: the readings taken for you ================= */
{
  act('experiment','Your turn','Watch the readings','Press Start discharge: the data logger takes nine readings of one discharge, and the table and graph fill in by themselves. Switch between the V and ln V graphs: which is a straight line, and what value of C does it give? Then change R or C and log another discharge: how does the time constant change?');
}
frameAct('experiment','animations/capacitor-discharge.html','exp','Capacitor discharge animation: a supply, a two-way switch, a resistor and a capacitor with a data logger and graph','capacitor discharge',false);

/* ================= 5. ANALYSIS ================= */
function lab(g0,t,x,y){return '<circle cx="'+g0.gx(x)+'" cy="'+g0.gy(y)+'" r="13" fill="var(--panel)" stroke="var(--ink)" stroke-width="2"/><text x="'+g0.gx(x)+'" y="'+(g0.gy(y)+5)+'" text-anchor="middle" font-size="14" fill="var(--ink)">'+t+'</text>';}
const GV={xMin:0,xMax:120,yMin:0,yMax:10,xTicks:[0,10,20,30,40,50,60,70,80,90,100,110,120],yTicks:[0,1,2,3,4,5,6,7,8,9,10],xLabel:'t (s)',yLabel:'V (V)',W:560,H:340};
{
  const body=act('graphs','Calculate','A discharge curve','The graph shows the p.d. across a capacitor as it discharges through a 150 kΩ resistor. Read your answers off the graph.');
  const split=mk('div','graph-split');body.appendChild(split);
  const pts=[];for(let i=0;i<=120;i++)pts.push([i,9.0*Math.exp(-i/30)]);
  split.appendChild(mk('div','graph-box',lineGraph(Object.assign({label:'P.d. across a capacitor against time, a curve falling from 9.0 V',segments:[{pts:pts}]},GV)).svg));
  const side=mk('div','graph-side');split.appendChild(side);
  createCalc({host:side,questions:[
    {q:'Read the time constant from the graph: the time for V to fall to 37% of V₀.',unit:'s',answer:30,working:'V<sub>0</sub> = 9.0 V<br>37% of 9.0 V = 3.3 V<br>Read across from 3.3 V to the curve, then down.<br>RC = 30 s'},
    {q:'What is the capacitance, C, in μF?',unit:'μF',answer:200,working:'RC = 30 s<br>R = 150 kΩ<br>C = ?||RC = 30<br>(150 × 10³)C = 30<br>C = [[30|150 × 10³]]<br>C = 2.00 × 10⁻⁴ F<br>C = 200 μF'},
    {q:'Read the time for V to halve, then use t½ = RC ln 2 to find RC again.',unit:'s',answer:30,working:'Half of 9.0 V is 4.5 V.<br>Read across from 4.5 V to the curve, then down: t<sub>½</sub> = 21 s<br>RC = ?||t<sub>½</sub> = RC ln 2<br>21 = RC × 0.6931<br>RC = [[21|0.6931]]<br>RC = 30 s'}
  ]});
}
const GL={xMin:0,xMax:60,yMin:0,yMax:2.5,xTicks:[0,10,20,30,40,50,60],yTicks:[0,0.5,1.0,1.5,2.0,2.5],xLabel:'t (s)',yLabel:'ln (V / V)',W:560,H:340};
{
  const body=act('graphs','Calculate','Two resistors','The same capacitor is charged to the same p.d., then discharged through a 100 kΩ resistor (line P) and through a 220 kΩ resistor (line Q). Use two points on each line.');
  const split=mk('div','graph-split');body.appendChild(split);
  const g0=lineGraph(Object.assign({points:[[0,0]]},GL));
  split.appendChild(mk('div','graph-box',lineGraph(Object.assign({label:'ln V against time for the capacitor discharging through 100 kΩ, line P, and through 220 kΩ, line Q',segments:[{pts:[[0,2.30],[60,0.30]]},{pts:[[0,2.30],[60,1.39]],cls:'g-line-b'}],
    extra:lab(g0,'P',50,0.633-0.3)+lab(g0,'Q',50,1.542+0.3)},GL)).svg));
  const side=mk('div','graph-side');split.appendChild(side);
  createCalc({host:side,questions:[
    {q:'Line P: what is the time constant?',unit:'s',answer:30,working:'first point = (0, 2.30)<br>second point = (60, 0.30)<br>RC = ?||gradient = [[change in ln V|change in t]]<br>gradient = [[0.30 − 2.30|60 − 0]]<br>gradient = −0.0333 s⁻¹<br>gradient = −[[1|RC]]<br>−0.0333 = −[[1|RC]]<br>RC = [[1|0.0333]]<br>RC = 30 s'},
    {q:'Line Q: what is the time constant?',unit:'s',answer:65.9,working:'first point = (0, 2.30)<br>second point = (60, 1.39)<br>RC = ?||gradient = [[change in ln V|change in t]]<br>gradient = [[1.39 − 2.30|60 − 0]]<br>gradient = −0.01517 s⁻¹<br>gradient = −[[1|RC]]<br>−0.01517 = −[[1|RC]]<br>RC = [[1|0.01517]]<br>RC = 65.9 s'},
    {q:'Use line P to find the capacitance, in μF.',unit:'μF',answer:300,working:'RC = 30 s<br>R = 100 kΩ<br>C = ?||RC = 30<br>(100 × 10³)C = 30<br>C = [[30|100 × 10³]]<br>C = 3.00 × 10⁻⁴ F<br>C = 300 μF'}
  ]});
}

/* ================= 6. CALCULATE ================= */
// 3 s.f. keeping trailing zeros (33.0 s, 1.20 V), never in e-notation
const g3=v=>{const t=(+v).toPrecision(3);return t.indexOf('e')>=0?String(+t):t;}, g4=v=>String(+(+v).toPrecision(4));
// standard form to n significant figures, e.g. sf(1.04e5,4) = '1.040 × 10⁵'
const SUP={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
const sf=(x,n)=>{const [m,e]=x.toExponential(n-1).split('e');return m+' × 10'+String(+e).split('').map(c=>SUP[c]).join('');};
const CD_EQ='V = V<sub>0</sub>e<sup>−t/RC</sup>, ln V = ln V<sub>0</sub> − [[t|RC]] and t<sub>½</sub> = RC ln 2';
// One question per card, with hints; New problem gives another version
calcCards('calculate',[
  {title:'Time constant',eq:'time constant = RC',hints:['Change kΩ to Ω (× 10³) and μF to F (× 10⁻⁶).','Multiply R by C.'],q:{q:'A 220 μF capacitor discharges through a 68 kΩ resistor. What is the time constant?',unit:'s',answer:15.0,working:'R = 68 kΩ<br>C = 220 μF<br>RC = ?||RC = 68 × 10³ × 220 × 10⁻⁶<br>RC = 15.0 s',
     make:rnd=>{const R=calcPick(rnd,[22,33,47,68,82,100,150,220]),C=calcPick(rnd,[47,100,220,330,470]),t=R*1e3*C*1e-6;
       return {q:`A ${C} μF capacitor discharges through a ${R} kΩ resistor. What is the time constant?`,unit:'s',answer:+t.toPrecision(3),
         working:`R = ${R} kΩ<br>C = ${C} μF<br>RC = ?||RC = ${R} × 10³ × ${C} × 10⁻⁶<br>RC = ${g3(t)} s`};}}},
  {title:'P.d. after a time',eq:CD_EQ,hints:['Work out RC first.','Then use V = V<sub>0</sub>e<sup>−t/RC</sup> with the eˣ key.'],q:{q:'A 470 μF capacitor is charged to 12.0 V, then discharged through a 33 kΩ resistor. What is the p.d. across it after 20 s?',unit:'V',answer:3.30,working:'C = 470 μF<br>R = 33 kΩ<br>V<sub>0</sub> = 12.0 V<br>t = 20 s<br>V = ?||RC = 33 × 10³ × 470 × 10⁻⁶<br>RC = 15.51 s<br>V = V<sub>0</sub>e<sup>−t/RC</sup><br>V = 12.0 × e<sup>−20/15.51</sup><br>V = 12.0 × 0.2754<br>V = 3.30 V',
     make:rnd=>{const C=calcPick(rnd,[100,220,330,470]),R=calcPick(rnd,[33,47,68,100,150]),V0=calcPick(rnd,[6.0,9.0,12.0]),rc=R*C*1e-3,t=Math.max(5,Math.round(calcPick(rnd,[0.5,1,1.5,2])*rc/5)*5),f=Math.exp(-t/rc),V=V0*f;
       return {q:`A ${C} μF capacitor is charged to ${V0.toFixed(1)} V, then discharged through a ${R} kΩ resistor. What is the p.d. across it after ${t} s?`,unit:'V',answer:+V.toPrecision(3),
         working:`C = ${C} μF<br>R = ${R} kΩ<br>V<sub>0</sub> = ${V0.toFixed(1)} V<br>t = ${t} s<br>V = ?||RC = ${R} × 10³ × ${C} × 10⁻⁶<br>RC = ${g4(rc)} s<br>V = V<sub>0</sub>e<sup>−t/RC</sup><br>V = ${V0.toFixed(1)} × e<sup>−${t}/${g4(rc)}</sup><br>V = ${V0.toFixed(1)} × ${g4(f)}<br>V = ${g3(V)} V`};}}},
  {title:'Time for the p.d. to fall',eq:CD_EQ,hints:['Substitute into V = V<sub>0</sub>e<sup>−t/RC</sup>, then divide by V<sub>0</sub>.','Take ln of both sides: ln([[V|V<sub>0</sub>]]) = −[[t|RC]].','Multiply by −RC to find t.'],q:{q:'A capacitor discharges through a resistor with a time constant of 25 s. How long does its p.d. take to fall from 9.0 V to 2.0 V?',unit:'s',answer:37.6,working:'RC = 25 s<br>V<sub>0</sub> = 9.0 V<br>V = 2.0 V<br>t = ?||V = V<sub>0</sub>e<sup>−t/RC</sup><br>2.0 = 9.0 × e<sup>−t/25</sup><br>[[2.0|9.0]] = e<sup>−t/25</sup><br>ln 0.2222 = −[[t|25]]<br>−1.504 = −[[t|25]]<br>t = 1.504 × 25<br>t = 37.6 s',
     make:rnd=>{const rc=calcPick(rnd,[12,15,20,25,30,40,50]),V0=calcPick(rnd,[6.0,9.0,12.0]),fr=calcPick(rnd,[0.5,0.4,0.3,0.25,0.2,0.1]),V=+(V0*fr).toFixed(1),r=V/V0,ln=Math.log(r),t=-rc*ln;
       return {q:`A capacitor discharges through a resistor with a time constant of ${rc} s. How long does its p.d. take to fall from ${V0.toFixed(1)} V to ${V.toFixed(1)} V?`,unit:'s',answer:+t.toPrecision(3),
         working:`RC = ${rc} s<br>V<sub>0</sub> = ${V0.toFixed(1)} V<br>V = ${V.toFixed(1)} V<br>t = ?||V = V<sub>0</sub>e<sup>−t/RC</sup><br>${V.toFixed(1)} = ${V0.toFixed(1)} × e<sup>−t/${rc}</sup><br>[[${V.toFixed(1)}|${V0.toFixed(1)}]] = e<sup>−t/${rc}</sup><br>ln ${g4(r)} = −[[t|${rc}]]<br>−${g4(-ln)} = −[[t|${rc}]]<br>t = ${g4(-ln)} × ${rc}<br>t = ${g3(t)} s`};}}},
  {title:'Capacitance from the half-life',eq:CD_EQ,hints:['t<sub>½</sub> = RC ln 2, and ln 2 = 0.693.','Change kΩ to Ω, then rearrange for C.'],q:{q:'The p.d. across a capacitor halves in 23 s as it discharges through a 150 kΩ resistor. What is its capacitance, in μF?',unit:'μF',answer:221,working:'t<sub>½</sub> = 23 s<br>R = 150 kΩ<br>C = ?||t<sub>½</sub> = RC ln 2<br>23 = 0.6931 × (150 × 10³)C<br>23 = (1.040 × 10⁵)C<br>C = [[23|1.040 × 10⁵]]<br>C = 2.21 × 10⁻⁴ F<br>C = 221 μF',
     make:rnd=>{const th=calcPick(rnd,[12,15,18,23,28,35,42]),R=calcPick(rnd,[47,68,100,150,220]),k=R*1e3*Math.LN2,C=th/k*1e6;
       return {q:`The p.d. across a capacitor halves in ${th} s as it discharges through a ${R} kΩ resistor. What is its capacitance, in μF?`,unit:'μF',answer:+C.toPrecision(3),
         working:`t<sub>½</sub> = ${th} s<br>R = ${R} kΩ<br>C = ?||t<sub>½</sub> = RC ln 2<br>${th} = 0.6931 × (${R} × 10³)C<br>${th} = (${sf(k,4)})C<br>C = [[${th}|${sf(k,4)}]]<br>C = ${sf(C*1e-6,3)} F<br>C = ${g3(C)} μF`};}}}
]);

/* ================= 7. ACCURACY AND SAFETY ================= */
{
  const body=act('accuracy','Sort','Better results or safer?','Sort each card into the right bin, then press Check.');
  createSortGame({host:body,cats:[
    {id:'a',label:'Better results',hint:'More accurate or more reliable readings',color:'--c1',soft:'--c1-soft'},
    {id:'s',label:'Keeps people safe',hint:'Protects people and the capacitor',color:'--c3',soft:'--c3-soft'}
  ],items:[
    {id:'1',text:'Use a data logger, so the p.d. and the time are read at the same moment',cat:'a'},
    {id:'2',text:'Use a data logger with a high sampling rate, so many readings are taken in a short time',cat:'a'},
    {id:'3',text:'Choose R and C so the time constant is tens of seconds, long enough to record the discharge',cat:'a'},
    {id:'4',text:'Measure the resistance of the resistor with a multimeter, rather than trusting its label',cat:'a'},
    {id:'5',text:'Record readings over several time constants, then plot ln V against t',cat:'a'},
    {id:'6',text:'Charge to the same p.d. each time, repeat the discharge and take a mean',cat:'a'},
    {id:'7',text:'Use a data logger or voltmeter with a very high resistance, so almost no charge leaks through it',cat:'a'},
    {id:'8',text:'Do not exceed the working p.d. of the capacitor',cat:'s'},
    {id:'9',text:'Connect the electrolytic capacitor with the correct polarity',cat:'s'},
    {id:'10',text:'Discharge the capacitor fully before handling it',cat:'s'}
  ]});
}

/* ================= EXAM PRACTICE ================= */
{
  const body=act('exam','Exam style','Discharging a capacitor','Mei charges a capacitor marked 220 μF ± 20% to 9.0 V. She then discharges it through a 150 kΩ resistor and reads the current on an ammeter every 10 s, timing with a stopwatch. One reading is missing.');
  body.appendChild(resTable(['t (s)','0','10','20','30','40','50'],[['I (μA)','60.0','45.4','34.4',null,'19.8','15.0']]));
  body.appendChild(mk('p','sub','(a) 2 marks'));
  createCalc({host:body,questions:[
    {q:'Show that the current at t = 0 should be 60 μA.',unit:'μA',answer:60,working:'V<sub>0</sub> = 9.0 V<br>R = 150 kΩ<br>I<sub>0</sub> = ?||V = IR<br>9.0 = (150 × 10³)I<sub>0</sub><br>I<sub>0</sub> = [[9.0|150 × 10³]]<br>I<sub>0</sub> = 6.0 × 10⁻⁵ A<br>I<sub>0</sub> = 60 μA'}
  ]});
  body.appendChild(mk('p','sub','(b) 2 marks'));
  createCalc({host:body,questions:[
    {q:'Predict the missing current at 30 s.',unit:'μA',answer:26.0,working:'I (0 s) = 60.0 μA<br>I (10 s) = 45.4 μA<br>I (20 s) = 34.4 μA<br>I (30 s) = ?||factor per 10 s = [[45.4|60.0]]<br>factor per 10 s = 0.7567<br>I (30 s) = 34.4 × 0.7567<br>I (30 s) = 26.0 μA'}
  ]});
  examPart(body,'(c) 2 marks','The current is given by I = I<sub>0</sub>e<sup>−t/RC</sup>. Explain why Mei should plot a graph of ln I against t.',[
    'ln I = ln I<sub>0</sub> − [[t|RC]]',
    'Compares to y = mx + c, so ln I against t is a straight line with gradient −[[1|RC]] (which is constant).'
  ]);
  body.appendChild(mk('p','sub','(d) 4 marks'));
  createCalc({host:body,questions:[
    {q:'Use the readings at 0 and 50 s to calculate the capacitance, in μF.',unit:'μF',answer:241,working:'I (0 s) = 60.0 μA<br>I (50 s) = 15.0 μA<br>R = 150 kΩ<br>C = ?||ln 60.0 = 4.094<br>ln 15.0 = 2.708<br>gradient = [[2.708 − 4.094|50 − 0]]<br>gradient = −0.02772 s⁻¹<br>gradient = −[[1|RC]]<br>−0.02772 = −[[1|RC]]<br>RC = [[1|0.02772]]<br>RC = 36.08 s<br>(150 × 10³)C = 36.08<br>C = [[36.08|150 × 10³]]<br>C = 2.41 × 10⁻⁴ F<br>C = 241 μF'}
  ]});
  examPart(body,'(e) 2 marks','Deduce whether the capacitor is within its stated tolerance.',[
    'Largest value of capacitance = 1.2 × 220 μF = 264 μF (smallest = 176 μF).',
    '241 μF is between 176 μF and 264 μF, so the capacitor is within its tolerance.'
  ]);
  examPart(body,'(f) 6 marks','Describe how Mei should carry out this investigation to determine C, using an ammeter and a stopwatch.',[
    'Choose the value of the resistor to give a reasonable discharge time.',
    'Measure the resistance of the resistor using a multimeter.',
    'Charge the capacitor to the initial p.d. (with a switch to change from charging to discharging).',
    'Keep the ammeter and stopwatch close together, or use the lap timer on the stopwatch.',
    'Start the stopwatch at the same time as changing the switch.',
    'Record the current at times measured with the stopwatch, over at least one time constant (take many readings).',
    'Plot a graph of ln I against t: gradient = −[[1|RC]], so C = −[[1|R × gradient]].',
    'Or: find the time for I to halve from a graph of I against t, and use t<sub>½</sub> = RC ln 2; or the time for I to fall to 37%, which is RC.'
  ]);
  examPart(body,'(g) 2 marks','Explain how using a data logger instead of the ammeter and stopwatch would improve the investigation.',[
    'A data logger can take readings of current and time simultaneously (or: it has a high sampling rate, so many readings are taken in a short time).',
    'So the readings will be closer to the true values, with less uncertainty (and less uncertainty in the line of best fit).'
  ]);
  examPart(body,'(h) 3 marks','Mei’s friend suggests using a 1.0 kΩ resistor instead. Explain why Mei could not then use an ammeter and stopwatch.',[
    'Use of time constant = RC: 1.0 × 10³ Ω × 220 × 10⁻⁶ F = 0.22 s.',
    'The capacitor would discharge in a very short time (about a second).',
    'So the current could not be read at intervals by eye: a data logger would be needed.'
  ]);
  examPart(body,'(i) 2 marks','State two safety precautions Mei should take with the electrolytic capacitor.',[
    'Do not exceed the working p.d. of the capacitor.',
    'Connect the capacitor with the correct polarity.',
    'Discharge the capacitor (fully) before handling it.'
  ]);
}
