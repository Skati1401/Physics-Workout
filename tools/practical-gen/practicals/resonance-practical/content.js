/* IAL CP16 Determine the value of an unknown mass using the resonant frequencies of the oscillation of known masses
   (spec point 149, with 144, 145, 148, 151, 152).
   Rebuilt 29 Nov 2026 (TODO 5ag) on the timing method of Pearson's CP16 sheet and the mark schemes: a mass on a spring, a fiducial
   marker at the equilibrium position, let the oscillations settle, time 10 oscillations, repeat and take a mean, T = t/10, plot T²
   against m for the known masses, then time the unknown mass and read its mass off the line. f₀ = 1/T is the natural frequency, which
   is the frequency at which the mass would resonate if it were driven. The vibration-generator method (f₀ against 1/√m, as asked in
   WPH16 Jan 2024 Q1(b)) is kept as the Extension tab, framing animations/oscillations.html.
   T = 2π√(m/k) gives T² = (4π²/k) m: a straight line through the origin with gradient 4π²/k.
   The Do Experiment tab frames animations/simple-harmonic-motion.html?show=measure, whose fixed readings must match CP_M, CP_T and
   CP_TX below (MEAS_M, MEAS_T and MEAS_TX in the animation; tools/CORE-PRACTICALS.md, "Measure modes").
   Wording from the mark schemes of the CP16 rows of the IAL Past Paper Index (read 29 Nov 2026):
   - timing: 9PH0/03 Jun 2024 Q5(a) "time a number of complete oscillations, calculate a mean", "reduces the effect of random error",
     "allow the oscillation to settle before starting to time", "use a (fiducial) marker", "use the mid-point (equilibrium position)",
     "travelling fastest at the mid-point, so the effect of reaction time is reduced", "datalogger to eliminate reaction time";
     WPH16 Jun 2021 Q3(a) "marker directly below a point when undisplaced", "time multiple oscillations and divide", "repeat and
     calculate a mean", "start timing after several oscillations"; WPH16 Jan 2024 Q1(a); WPH16 Oct 2024 Q2(a)(iii) "use a small
     displacement, or ensure the displacement is vertical"; WPH16 Jun 2025 Q4(a)(i) "the time measured is larger, but the uncertainty
     is constant, so the percentage uncertainty is reduced", (a)(ii); WPH16 Oct 2025 Q1(a) (a video camera in slow motion);
     WPH05 Oct 2017 Q11 (why the equilibrium position: fastest there; the amplitude falls with damping but the centre is fixed).
   - analysis: 9PH0/03 Nov 2021 Q10(b)(i) "ignoring the mass of the holder" (systematic error), (b)(ii) light gate and data logger,
     (b)(iii) "gradient = 4π²/k", (c) "timing a large number of oscillations minimised the percentage uncertainty", "a repeat allowed
     a check for gross timing errors"; 9PH0/03 Jun 2024 Q5(b) "T² = (4π²/k)m + 4π²M/k, gradient 4π²/k, intercept 4π²M/k";
     WPH16 Jun 2021 Q3(b)(ii) "log T = log(2π/√k) + ½ log M, gradient 0.5"; WPH15 Jun 2021 Q17(b)(ii) (f² against 1/m).
   - mean and uncertainty of repeats: WPH16 Oct 2024 Q2(a), Jun 2025 Q4(a)(iii)–(iv), Oct 2025 Q1(b) (half the range; full range 0).
   - criticising a results table: WPH16 Oct 2025 Q1(c), Oct 2025 A Q1(c) (units, too few readings, no repeats).
   - the extension (resonance): WPH16 Jan 2024 Q1(b) "f₀ from the peak; m from T = 2π√(m/k)", (b)(iii) "not enough readings around
     the maximum, so the position of the peak is uncertain", (c) data loggers; WPH15 Jan 2021 Q18(c)(ii), Jun 2023 Q19(b)(i),
     9PH0/03 Jun 2023 Q6(c) (driven at its natural frequency, maximum transfer of energy); damping WPH15 Oct 2022 Q10.
   The questions are original: the papers were used for the kinds of question and the mark-scheme wording only. */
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
function pairActs(a,b){const A=a.closest('.act'),B=b.closest('.act'),pr=mk('div','act-pair');A.parentNode.insertBefore(pr,A);pr.appendChild(A);pr.appendChild(B);}
// a square root with a bar over what it covers (as RT() in the animations); no ÷ anywhere
const RT=s=>'<span class="rtw">√<span class="rt">'+s+'</span></span>';
const ISM='1/'+RT('m');   // 1/√m in running text (the extension)
const g3=v=>String(+(+v).toPrecision(3)), g4=v=>String(+(+v).toPrecision(4));
const TM='T = 2π'+RT('[[m|k]]');

/* ================= 1. OVERVIEW ================= */
{
  const body=act('overview','Fill in the blanks','The practical in one passage','Drag a word into each gap, or tap a word and then tap a gap. Some words are not needed.');
  const parts=[
    'A known mass hangs on a spring from a clamp stand. It is pulled down a small distance and released, so it oscillates at its ',['b1','natural'],
    ' frequency. A fiducial ',['b2','marker'],' is placed at the ',['b3','equilibrium'],' position, where the mass moves fastest. The oscillations are allowed to ',['b4','settle'],
    ', then the time for 10 complete oscillations is measured with a stopwatch. The timing is repeated and a ',['b5','mean'],' is calculated, and the period is T = [[mean time|10]]. This is done for at least five known masses. Since '+TM+', T² = [[4π²|k]] × m, so a graph of ',['b6','T²'],
    ' against m is a straight line through the ',['b7','origin'],'. The unknown mass is timed in the same way, and its mass is read off the line at its own T². The natural frequency, f₀ = [[1|T]], is also the ',['b8','resonant'],
    ' frequency: the driving frequency at which the mass would oscillate with maximum amplitude.'
  ];
  const cloze=mk('div','cloze'),slots=[],chips=[];
  parts.forEach(p=>{
    if(typeof p==='string')cloze.insertAdjacentHTML('beforeend',FR(p));
    else{const s=mk('span','blank');cloze.appendChild(s);slots.push({id:p[0],el:s,answer:p[1]});chips.push({id:'c-'+p[0],text:p[1]});}
  });
  ['maximum','forced','T','amplitude'].forEach((t,i)=>chips.push({id:'d'+i,text:t}));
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
    {id:'a',text:'Clamp the stand to the bench, hang the spring from the clamp, and hang a known mass (including the hanger) on it.'},
    {id:'b',text:'Fix a marker beside the mass at its equilibrium position, where it hangs at rest.'},
    {id:'c',text:'Pull the mass down a small distance and release it, so that it oscillates vertically.'},
    {id:'d',text:'Let the oscillations settle, then start the stopwatch as the mass passes the marker.'},
    {id:'e',text:'Time 10 complete oscillations, repeat the timing, and calculate the mean. T = [[mean time|10]].'},
    {id:'f',text:'Do the same for at least five known masses over a wide range, then for the unknown mass.'},
    {id:'g',text:'Plot T² against m, draw the line of best fit, and read the unknown mass off the line at its own T².'}
  ],constraints:[['a','b'],['a','c'],['b','c'],['b','d'],['c','d'],['d','e'],['e','f'],['f','g']],
  why:'The marker goes at the equilibrium position while the mass hangs at rest, before it is set oscillating. The timing starts only after the oscillations have settled, and every known mass is timed before the graph can be drawn.'});
}
{
  const body=act('method','Match','What each piece of equipment is for','Pair each piece of equipment with its job. Drag one card onto the other, or tap one card and then the other.');
  createMatchGame({host:body,leftTitle:'Equipment',rightTitle:'Its job',pairs:[
    {id:'s',l:'Stopwatch',r:'Times 10 complete oscillations, to 0.01 s'},
    {id:'f',l:'Fiducial marker',r:'Marks the equilibrium position, so every oscillation is timed from the same point'},
    {id:'k',l:'Spring',r:'Gives the restoring force; with the mass, it sets the period'},
    {id:'m',l:'Hanger and slotted masses',r:'Change the mass on the spring in known steps'},
    {id:'c',l:'G-clamp',r:'Clamps the stand to the bench, so it cannot topple'},
    {id:'l',l:'Light gate and data logger',r:'Times the oscillations with no reaction time'}
  ]});
}

/* ================= DO THE EXPERIMENT ================= */
// The student times 10 oscillations twice for each mass in the animation's measure mode (?show=measure) and reads the stopwatch.
// CP_M, CP_T and CP_TX must match MEAS_M, MEAS_T and MEAS_TX in animations/simple-harmonic-motion.html (k = 20 N m⁻¹).
const CP_M=[100,150,200,250,300];                                         // the known masses, g (the hanger included)
const CP_T=[[4.41,4.47],[5.47,5.41],[6.25,6.31],[7.06,7.00],[7.67,7.73]]; // two timings of 10 oscillations, s
const CP_TX=[6.71,6.77];                                                  // mass X (0.230 kg, never shown)
const CP_ALL=CP_T.concat([CP_TX]);
const cpT=k=>+((CP_ALL[k][0]+CP_ALL[k][1])/20).toFixed(3);               // mean T: 0.444, 0.544, 0.628, 0.703, 0.770; X 0.674
const cpT2=k=>cpT(k)*cpT(k);                                              // T²: 0.197, 0.296, 0.394, 0.494, 0.593; X 0.454
let cpTable=null,cpPlotRows=()=>{};
{
  act('do','Your turn','Take your own readings','1. Choose the 100 g mass, press Pull down and let go, and let the oscillations settle. 2. Press Time 10 oscillations and read the stopwatch when it stops. Time it again for a repeat. 3. Write both times in the table and work out T and T². Do every mass, then mass X.');
}
frameAct('do','animations/simple-harmonic-motion.html','measure','Timing experiment: time 10 oscillations of each mass on the spring','simple harmonic motion',false);
{
  const body=act('do','Calculate','Your results table','Write each time for 10 oscillations as the stopwatch shows it, then the mean period T to 3 decimal places and T² to 3 significant figures. Press Check.');
  const wrap=mk('div','table-scroll');body.appendChild(wrap);
  const cell=(c,k,lab)=>'<td><input class="calc-num-input" data-c="'+c+'" data-k="'+k+'" inputmode="decimal" autocomplete="off" aria-label="'+lab+'"></td>';
  const nm=k=>k<5?(CP_M[k]/1000).toFixed(3)+' kg':'mass X';
  wrap.innerHTML='<table class="units res-tbl ga-tbl cp-tbl"><thead><tr><th>m (kg)</th><th>10T (s)<br>first</th><th>10T (s)<br>repeat</th><th>mean T (s)</th><th>T² (s²)</th></tr></thead><tbody>'+
    CP_ALL.map((p,k)=>'<tr><td class="given">'+(k<5?(CP_M[k]/1000).toFixed(3):'X')+'</td>'+cell('a',k,'First time for 10 oscillations, '+nm(k))+cell('b',k,'Repeat time for 10 oscillations, '+nm(k))+cell('t',k,'Mean period, '+nm(k))+cell('s',k,'Period squared, '+nm(k))+'</tr>').join('')+'</tbody></table>';
  const inp=(c,k)=>$('input[data-c="'+c+'"][data-k="'+k+'"]',wrap), all=()=>$$('input',wrap);
  const val=e=>{const t=e.value.trim().replace(/[−–]/g,'-').replace(',','.');return t===''||!/^-?(\d+\.?\d*|\.\d+)$/.test(t)?NaN:parseFloat(t);};
  const near=(v,w,tol)=>isFinite(v)&&Math.abs(v-w)<=tol+1e-9;
  const show=(c,k)=>c==='a'?CP_ALL[k][0].toFixed(2):c==='b'?CP_ALL[k][1].toFixed(2):c==='t'?cpT(k).toFixed(3):cpT2(k).toPrecision(3);
  const b=bar(body,[{label:'Check table',primary:true,fn:check},{label:'Clear',fn:reset}]);
  const ans=answerBtn(b,()=>{
    all().forEach(e=>{if(e.disabled)return;e.value=show(e.dataset.c,+e.dataset.k);e.disabled=true;e.classList.add('is-shown');e.classList.remove('is-wrong');});
    b.say('Answers shown (dashed). Now plot T² against m below.','');cpPlotRows();
  });
  // the two timings may be written in either order, but they must be the two different readings
  function okCell(e){
    const c=e.dataset.c,k=+e.dataset.k,v=val(e),p=CP_ALL[k];
    if(c==='t')return near(v,cpT(k),0.0005);
    if(c==='s')return near(v,cpT2(k),0.0006);
    const o=inp(c==='a'?'b':'a',k),ov=val(o);
    if(!(near(v,p[0],0.001)||near(v,p[1],0.001)))return false;
    return !(near(ov,v,0.001)&&p[0]!==p[1]&&c==='b');
  }
  function check(){
    let ok=0,bad=0,blank=0,same=false;
    all().forEach(e=>{
      if(e.disabled){ok++;return;}
      if(e.value.trim()===''){blank++;return;}
      if(okCell(e)){e.disabled=true;e.classList.remove('is-wrong');e.classList.add('pop');ok++;}
      else{bad++;e.classList.add('is-wrong');if(e.dataset.c==='b'&&near(val(e),val(inp('a',+e.dataset.k)),0.001))same=true;}
    });
    const n=all().length;
    if(ok===n){b.say('All correct. Now plot T² against m.','good');celebrate(b.msg);ans.off();}
    else{b.say(ok+' of '+n+' correct'+(blank?', '+blank+' left blank':'')+'.'+(same?' The repeat is a second timing: time 10 oscillations again.':'')+(bad?' 10T: the stopwatch reading, to 0.01 s. Mean T: add the two times, halve, then divide by 10. T²: square T.':''),bad?'bad':'');ans.on();}
    cpPlotRows();
  }
  // Show answer is always there for this table (as on CP15), so students can skip it and go on to the plot
  function reset(){all().forEach(e=>{e.value='';e.disabled=false;e.classList.remove('is-wrong','is-shown','pop');});ans.on();b.say('','');cpPlotRows();}
  all().forEach(e=>e.addEventListener('input',()=>e.classList.remove('is-wrong')));
  ans.on();
  const got=(c,k)=>{const e=inp(c,k);return e.value.trim()===''||!e.disabled?null:e.value.trim();};
  cpTable={s:k=>got('s',k)};
  track(body,{reset:reset,
    getState:()=>({v:all().map(e=>e.value),ok:all().map(e=>e.disabled),sh:all().map(e=>e.classList.contains('is-shown'))}),
    setState:s=>{reset();all().forEach((e,i)=>{if(!s||!s.v||typeof s.v[i]!=='string')return;e.value=s.v[i];if(s.ok&&s.ok[i]){e.disabled=true;if(s.sh&&s.sh[i])e.classList.add('is-shown');}});if(all().every(e=>e.disabled)){b.say('All correct. Now plot T² against m.','good');ans.off();}cpPlotRows();},
    isDone:()=>all().every(e=>e.disabled)});
}
{
  // the same steps as the animation's Experiment working
  const body=act('do','Explain','Why plot T² against m?','A graph of T against m would be a curve. Start from '+TM+' and square both sides to get rid of the root:');
  body.insertAdjacentHTML('beforeend',FR(
    '<div class="ln-steps"><span>T</span><span>=</span><span>2π'+RT('[[m|k]]')+'</span>'+
    '<span>T²</span><span>=</span><span>4π² × [[m|k]]</span>'+
    '<span>T²</span><span>=</span><span>[[4π²|k]] × m</span></div>'+
    '<p class="act-intro">In the order of y = mx + c:</p>'+
    '<div class="ln-match"><span>T²</span><span>=</span><span>[[4π²|k]]</span><span>m</span><span>+</span><span>0</span>'+
    '<span>y</span><span>=</span><span>m</span><span>x</span><span>+</span><span>c</span></div>'+
    '<p class="act-intro">So T² against m is a straight line through the origin, with gradient = [[4π²|k]]. The unknown mass is read off the line at its own T². The mass must include the hanger: leave it out and every point moves left by the same amount, so the line no longer passes through the origin (a systematic error).</p>'));
}
{
  const body=act('do','Plot','Plot your results','Plot T² against m for the five known masses, as small crosses. Click the graph paper, or click it and then use the arrow keys and Enter. Click a cross to take it off.');
  // m sits on the grid; T² is plotted to the nearest 0.005, and a cross within 0.01 (half a small square) counts
  createPlot({host:body,next:' Now find k and mass X from the line of best fit below.',
    points:CP_M.map((g,k)=>({x:g/1000,y:+cpT2(k).toPrecision(3)})),
    rowText:p=>rowLab(Math.round(p.x*20)-2),
    graph:{xMin:0,xMax:0.35,yMin:0,yMax:0.7,xTicks:[0,0.05,0.1,0.15,0.2,0.25,0.3,0.35],yTicks:[0,0.1,0.2,0.3,0.4,0.5,0.6,0.7],minor:[0.01,0.02],snap:[0.005,0.005],tol:[0.005,0.01],xLabel:'m (kg)',yLabel:'T² (s²)',W:560,H:400}});
  function rowLab(k){const s=cpTable&&cpTable.s(k);return (CP_M[k]/1000).toFixed(3)+' kg: '+(s?'T² = '+s+' s²':'your T²');}
  // the animation and the results table side by side, as on CP15
  {const fr=$('#panel-do .anim-wrap'),tb=$('#panel-do .cp-tbl').closest('.act'),yt=$('#panel-do .act[data-title="Take your own readings"]');
   if(fr&&tb){const sp=mk('div','hk-split'),left=mk('div','ga-left');fr.parentNode.insertBefore(sp,fr);sp.appendChild(left);if(yt)left.appendChild(yt);left.appendChild(fr);sp.appendChild(tb);}}
  cpPlotRows=()=>{$$('.plot-row',body).forEach((li,k)=>{const s=li.firstElementChild;if(s)s.textContent=rowLab(k);});};
  cpPlotRows();
}
{
  const body=act('do','Calculate','k and mass X from your line','A good line of best fit through your points passes through the origin and (0.300, 0.592). For mass X, T² = 0.454 s².');
  createCalc({host:body,questions:[
    {q:'What is the gradient of the line?',unit:'s² kg⁻¹',answer:1.97,working:'first point = (0, 0)<br>second point = (0.300, 0.592)<br>gradient = ?||gradient = [[change in T²|change in m]]<br>gradient = [[0.592 − 0|0.300 − 0]]<br>gradient = 1.97 s² kg⁻¹'},
    {q:'What is the stiffness, k, of the spring?',unit:'N m⁻¹',answer:20.0,working:'gradient = 1.973 s² kg⁻¹<br>k = ?||gradient = [[4π²|k]]<br>1.973 = [[4π²|k]]<br>k = [[4π²|1.973]]<br>k = 20.0 N m⁻¹'},
    {q:'Use the line to find the mass of X.',unit:'kg',answer:0.230,working:'T² = 0.454 s²<br>gradient = 1.973 s² kg⁻¹<br>m = ?||T² = gradient × m<br>0.454 = 1.973 × m<br>m = [[0.454|1.973]]<br>m = 0.230 kg'}
  ]});
}

/* ================= WATCH: the readings taken for you ================= */
{
  act('experiment','Your turn','Watch the readings','Press Time 10 oscillations for each of the five masses: the stopwatch is started and stopped as the mass passes the equilibrium position, and the table and the graph of T² against m fill in. Why are 10 oscillations timed, not one? What value of k does the gradient give?');
}
frameAct('experiment','animations/simple-harmonic-motion.html','exp&level=ial','Simple harmonic motion animation: time 10 oscillations of five masses and plot T² against m','simple harmonic motion',false);

/* ================= 5. ANALYSIS ================= */
// T² against the added mass m for a trolley of mass M between two springs: T² = (4π²/k)m + 4π²M/k.
// k = 49.35 N m⁻¹ (gradient 0.800 s² kg⁻¹) and M = 0.400 kg (intercept 0.320 s²); readings with a little scatter.
{
  const body=act('graphs','Calculate','Finding the mass of a trolley','Kabir puts a trolley of unknown mass M between two springs and adds slotted masses m to it. He times its oscillations and plots T² against the added mass m. The graph shows his readings and his line of best fit.');
  const split=mk('div','graph-split');body.appendChild(split);
  const G={xMin:0,xMax:1.0,yMin:0,yMax:1.2,xTicks:[0,0.2,0.4,0.6,0.8,1.0],yTicks:[0,0.2,0.4,0.6,0.8,1.0,1.2],xLabel:'added mass m (kg)',yLabel:'T² (s²)',W:560,H:340};
  const pts=[[0.2,0.49],[0.4,0.63],[0.6,0.81],[0.8,0.95],[1.0,1.12]];
  const g0=lineGraph(Object.assign({points:[[0,0]]},G));
  let crosses='';pts.forEach(p=>{const cx=g0.gx(p[0]),cy=g0.gy(p[1]);crosses+='<path d="M'+(cx-5)+','+(cy-5)+' L'+(cx+5)+','+(cy+5)+' M'+(cx+5)+','+(cy-5)+' L'+(cx-5)+','+(cy+5)+'" stroke="var(--ink)" stroke-width="2"/>';});
  split.appendChild(mk('div','graph-box',lineGraph(Object.assign({label:'T squared against added mass: five readings and a straight line of best fit from 0.32 s squared at zero added mass to 1.12 s squared at 1.0 kg',segments:[{pts:[[0,0.32],[1.0,1.12]]}],extra:crosses},G)).svg));
  const side=mk('div','graph-side');split.appendChild(side);
  createCalc({host:side,questions:[
    {q:'Read the intercept on the T² axis, and find the gradient of the line.',unit:'s² kg⁻¹',answer:0.80,working:'intercept = 0.32 s²<br>first point = (0, 0.32)<br>second point = (1.00, 1.12)<br>gradient = ?||gradient = [[1.12 − 0.32|1.00 − 0]]<br>gradient = 0.80 s² kg⁻¹'},
    {q:'Calculate the stiffness, k, of the pair of springs.',unit:'N m⁻¹',answer:49.3,working:'gradient = 0.80 s² kg⁻¹<br>k = ?||T = 2π'+RT('[[M + m|k]]')+'<br>T² = [[4π²|k]]m + [[4π²M|k]]<br>gradient = [[4π²|k]]<br>0.80 = [[4π²|k]]<br>k = [[4π²|0.80]]<br>k = 49.3 N m⁻¹',
     hints:['The total mass oscillating is M + m, so T = 2π'+RT('[[M + m|k]]')+'.','Square it: T² = [[4π²|k]]m + [[4π²M|k]], which is y = mx + c.']},
    {q:'Calculate the mass of the trolley, M.',unit:'kg',answer:0.40,working:'intercept = 0.32 s²<br>k = 49.35 N m⁻¹<br>M = ?||intercept = [[4π²M|k]]<br>0.32 = [[4π² × M|49.35]]<br>4π² × M = 0.32 × 49.35<br>4π² × M = 15.79<br>M = [[15.79|4π²]]<br>M = 0.40 kg'}
  ]});
}
{
  const b1=act('graphs','Multiple choice','Leaving out the hanger','Ji-woo times masses on a spring, but for m she writes down only the slotted masses, not the 50 g hanger.');
  createPredict({host:b1,q:'How does her graph of T² against m compare with the correct one?',options:[
    {text:'Parallel to it, cutting the T² axis above 0',correct:true},
    {text:'Steeper, and still passing through the origin',why:'Every mass is too small by the same 50 g, so every point moves left by the same amount: the slope does not change.'},
    {text:'A curve instead of a straight line through 0',why:'T² is still proportional to the total mass, so the points still lie on a straight line; it just does not pass through the origin.'}
  ],explain:'Ignoring the mass of the holder is a systematic error: every point moves 0.050 kg to the left, so the line is shifted and cuts the T² axis above the origin. The gradient, and so k, is unchanged, but an unknown mass read off the line would be 0.050 kg too small.'});
  const b2=act('graphs','Multiple choice','A log graph','Ming plots log T against log m for the same masses on one spring, to test whether T is proportional to '+RT('m')+'.');
  createPredict({host:b2,q:'If T is proportional to √m, what is the gradient of his line?',options:[
    {text:'0.5',correct:true},
    {text:'1',why:'That is the gradient of log T² against log m, since T² is proportional to m. For log T against log m the power of m is ½.'},
    {text:'[[4π²|k]]',why:'That is the gradient of T² against m. Taking logs turns the power of m into the gradient.'}
  ],explain:'log T = log [[2π|'+RT('k')+']] + [[1|2]] log m. Compared with y = c + mx, the gradient is 0.5 (the power of m), and the intercept is log [[2π|'+RT('k')+']], which gives k.'});
  pairActs(b1,b2);
}

/* ================= 6. CALCULATE ================= */
// [object, how it is held, of stiffness k] for the questions
const OBJ=[['mass','hangs from a spring','spring'],['trolley','is held between two springs','pair of springs'],['drone camera','hangs from a spring on its test rig','spring']];
// question 1: from the time for 10 oscillations, the unknown is m or k
const oq1=rnd=>{
  const kind=calcPick(rnd,['m','k']),o=calcPick(rnd,OBJ),k=calcPick(rnd,[12,15,20,25,30,40,50]),m=calcPick(rnd,[0.150,0.200,0.250,0.300,0.400,0.500]);
  const t10=+(20*Math.PI*Math.sqrt(m/k)).toPrecision(3),T=t10/10,r=T/(2*Math.PI),r2=r*r;
  const head=`time for 10 oscillations = ${t10} s<br>`,steps=`T = [[${t10}|10]]<br>T = ${g4(T)} s<br>${TM}<br>`;
  if(kind==='m'){const a=r2*k;
    return {q:`A ${o[0]} ${o[1]}. The stiffness of the ${o[2]} is ${k} N m⁻¹. It makes 10 oscillations in ${t10} s. Calculate the mass of the ${o[0]}.`,unit:'kg',answer:+a.toPrecision(3),
      working:`${head}k = ${k} N m⁻¹<br>m = ?||${steps}${g4(T)} = 2π${RT('[[m|'+k+']]')}<br>[[${g4(T)}|2π]] = ${RT('[[m|'+k+']]')}<br>${g4(r)} = ${RT('[[m|'+k+']]')}<br>${g4(r2)} = [[m|${k}]]<br>m = ${g4(r2)} × ${k}<br>m = ${g3(a)} kg`};}
  const a=m/r2;
  return {q:`A ${m.toFixed(3)} kg ${o[0]} ${o[1]}. It makes 10 oscillations in ${t10} s. Calculate the stiffness, k, of the ${o[2]}.`,unit:'N m⁻¹',answer:+a.toPrecision(3),
    working:`${head}m = ${m.toFixed(3)} kg<br>k = ?||${steps}${g4(T)} = 2π${RT('[['+m.toFixed(3)+'|k]]')}<br>[[${g4(T)}|2π]] = ${RT('[['+m.toFixed(3)+'|k]]')}<br>${g4(r)} = ${RT('[['+m.toFixed(3)+'|k]]')}<br>${g4(r2)} = [[${m.toFixed(3)}|k]]<br>k = [[${m.toFixed(3)}|${g4(r2)}]]<br>k = ${g3(a)} N m⁻¹`};
};
// question 2, harder: k from the extension at rest, then the period; or the period for a mass n times as large
const oq2=rnd=>{
  const kind=calcPick(rnd,['ext','ratio']);
  if(kind==='ext'){
    const g=calcPick(rnd,[150,200,250,300,400]),x=calcPick(rnd,[6.0,8.0,10.0,12.0,15.0]),m=g/1000,F=m*9.81,k=F/(x/100),q=m/k,s=Math.sqrt(q),T=2*Math.PI*s;
    return {q:`A ${g} g mass hangs at rest on a spring and stretches it by ${x.toFixed(1)} cm. The mass is pulled down a little and released. Calculate its period.`,unit:'s',answer:+T.toPrecision(3),
      hints:['At rest, the tension in the spring equals the weight: kΔx = mg.','Then use '+TM+'.'],
      working:`m = ${g} g = ${calcNum(m)} kg<br>Δx = ${x.toFixed(1)} cm = ${calcNum(x/100)} m<br>T = ?||mg = kΔx<br>${calcNum(m)} × 9.81 = k × ${calcNum(x/100)}<br>${g4(F)} = k × ${calcNum(x/100)}<br>k = [[${g4(F)}|${calcNum(x/100)}]]<br>k = ${g4(k)} N m⁻¹<br>${TM}<br>T = 2π${RT('[['+calcNum(m)+'|'+g4(k)+']]')}<br>T = 2π × ${g4(s)}<br>T = ${g3(T)} s`};
  }
  const n=calcPick(rnd,[[2,'twice'],[3,'three times'],[4,'four times'],[9,'nine times']]),T1=calcPick(rnd,[0.40,0.50,0.60,0.75,0.80]),root=Math.sqrt(n[0]),T2=T1*root;
  return {q:`A mass on a spring has a period of ${T1.toFixed(2)} s. It is replaced by a mass ${n[1]} as large, on the same spring. Calculate the new period.`,unit:'s',answer:+T2.toPrecision(3),
    hints:[TM+', and k does not change.','So T is proportional to '+RT('m')+': write [[T₂|T₁]] in terms of the two masses.'],
    working:`T₁ = ${T1.toFixed(2)} s<br>m₂ = ${n[0]}m₁<br>T₂ = ?||${TM}<br>[[T₂|T₁]] = ${RT('[[m₂|m₁]]')}<br>[[T₂|${T1.toFixed(2)}]] = ${RT(n[0])}<br>[[T₂|${T1.toFixed(2)}]] = ${g4(root)}<br>T₂ = ${T1.toFixed(2)} × ${g4(root)}<br>T₂ = ${g3(T2)} s`};
};
// question 3: the gradient of T² against m gives k, or an unknown mass (a sample timed on a Mars rover)
const oq3=rnd=>{
  const kind=calcPick(rnd,['k','m']),k=calcPick(rnd,[16,20,25,30,40,50]),gr=+(4*Math.PI*Math.PI/k).toPrecision(3);
  if(kind==='k'){const a=4*Math.PI*Math.PI/gr;
    return {q:`A graph of T² against m for masses on a spring is a straight line through the origin, with a gradient of ${gr} s² kg⁻¹. Calculate the stiffness of the spring.`,unit:'N m⁻¹',answer:+a.toPrecision(3),
      working:`gradient = ${gr} s² kg⁻¹<br>k = ?||T² = [[4π²|k]] × m<br>gradient = [[4π²|k]]<br>${gr} = [[4π²|k]]<br>k = [[4π²|${gr}]]<br>k = ${g3(a)} N m⁻¹`};}
  const t10=calcPick(rnd,[5.20,6.40,7.10,8.30,9.60]),T=t10/10,T2=T*T,a=T2/gr;
  return {q:`A Mars rover finds the mass of a rock sample by timing it on a spring, because a balance would need the value of g. On its calibration graph of T² against m, the line passes through the origin with a gradient of ${gr} s² kg⁻¹. The sample makes 10 oscillations in ${t10.toFixed(2)} s. Calculate its mass.`,unit:'kg',answer:+a.toPrecision(3),
    hints:['T = [[time for 10|10]], then square it.','On the line, T² = gradient × m.'],
    working:`time for 10 oscillations = ${t10.toFixed(2)} s<br>gradient = ${gr} s² kg⁻¹<br>m = ?||T = [[${t10.toFixed(2)}|10]]<br>T = ${g4(T)} s<br>T² = ${g4(T2)} s²<br>T² = gradient × m<br>${g4(T2)} = ${gr} × m<br>m = [[${g4(T2)}|${gr}]]<br>m = ${g3(a)} kg`};
};
// question 4, harder: the line from two points first: T² against added mass (the trolley's mass from the intercept),
// or f² against 1/m (WPH15 Jun 2021 Q17)
const oq4=rnd=>{
  const kind=calcPick(rnd,['int','sq']),k=calcPick(rnd,[18,22,26,30,35,42]);
  if(kind==='int'){
    const M=calcPick(rnd,[0.25,0.30,0.40,0.50,0.60]),x1=calcPick(rnd,[0.10,0.20]),x2=calcPick(rnd,[0.80,1.00]),gr=4*Math.PI*Math.PI/k,y1=(gr*(x1+M)).toPrecision(3),y2=(gr*(x2+M)).toPrecision(3),gg=(y2-y1)/(x2-x1),c=y1-gg*x1,a=c/gg;
    return {q:`Paolo times a trolley of mass M with added masses m on it, between two springs. His line of T² against m passes through (${x1.toFixed(2)} kg, ${y1} s²) and (${x2.toFixed(2)} kg, ${y2} s²). Calculate M.`,unit:'kg',answer:+a.toPrecision(2),
      hints:['T² = [[4π²|k]]m + [[4π²M|k]]: the gradient is [[4π²|k]] and the intercept is [[4π²M|k]].','So M = [[intercept|gradient]]. Find the gradient from the two points, then the intercept.'],
      working:`first point = (${x1.toFixed(2)}, ${y1})<br>second point = (${x2.toFixed(2)}, ${y2})<br>M = ?||gradient = [[${y2} − ${y1}|${x2.toFixed(2)} − ${x1.toFixed(2)}]]<br>gradient = ${g4(gg)} s² kg⁻¹<br>T² = gradient × m + intercept<br>${y1} = ${g4(gg)} × ${x1.toFixed(2)} + intercept<br>intercept = ${g4(c)} s²<br>intercept = [[4π²M|k]]<br>intercept = gradient × M<br>${g4(c)} = ${g4(gg)} × M<br>M = [[${g4(c)}|${g4(gg)}]]<br>M = ${a.toPrecision(2)} kg`};
  }
  const x1=calcPick(rnd,[1.0,2.0]),x2=calcPick(rnd,[6.0,8.0,10.0]),gr=k/(4*Math.PI*Math.PI),y1=(gr*x1).toPrecision(3),y2=(gr*x2).toPrecision(3),gg=(y2-y1)/(x2-x1),a=4*Math.PI*Math.PI*gg;
  return {q:`Anna plots f² against 1/m for masses on a spring, where f is the frequency of oscillation. Her line of best fit passes through (${x1.toFixed(1)} kg⁻¹, ${y1} Hz²) and (${x2.toFixed(1)} kg⁻¹, ${y2} Hz²). Calculate the stiffness of the spring.`,unit:'N m⁻¹',answer:+a.toPrecision(3),
    hints:['f = [[1|T]], so squaring T = 2π'+RT('[[m|k]]')+' and turning it over gives f² = [[k|4π²]] × [[1|m]].','So the gradient of f² against [[1|m]] is [[k|4π²]].'],
    working:`first point = (${x1.toFixed(1)}, ${y1})<br>second point = (${x2.toFixed(1)}, ${y2})<br>k = ?||f² = [[k|4π²]] × [[1|m]]<br>gradient = [[k|4π²]]<br>gradient = [[${y2} − ${y1}|${x2.toFixed(1)} − ${x1.toFixed(1)}]]<br>gradient = ${g4(gg)} kg s⁻²<br>${g4(gg)} = [[k|4π²]]<br>k = 4π² × ${g4(gg)}<br>k = ${g3(a)} N m⁻¹`};
};
// One question per card, with hints (Alex, 10 Dec 2026); New problem gives another version
calcCards('calculate',[
  {title:'Period, mass and stiffness',eq:''+TM+', with T = [[time for 10 oscillations|10]]',intro:'',hints:['T = [[time for 10 oscillations|10]].','Square both sides of '+TM+': T² = [[4π²m|k]].','Rearrange for the unknown.'],gen:oq1,seed:2},
  {title:'Period of a mass on a spring',eq:''+TM+'',intro:'',gen:oq2,seed:3},
  {title:'Using the gradient of T² against m',intro:'Use the gradient (and the intercept) of the line of best fit.',hints:['T² = [[4π²|k]]m, so the gradient = [[4π²|k]].','Rearrange for k.'],gen:oq3,seed:1},
  {title:'Using a gradient and an intercept',intro:'Use the gradient (and the intercept) of the line of best fit.',gen:oq4,seed:4}
]);

/* ================= 7. ACCURACY AND SAFETY ================= */
{
  const body=act('accuracy','Sort','Better results or safer?','Sort each card into the right bin, then press Check.');
  createSortGame({host:body,cats:[
    {id:'a',label:'Better results',hint:'A more accurate T or a better line',color:'--c1',soft:'--c1-soft'},
    {id:'s',label:'Keeps people safe',hint:'Stops an accident',color:'--c3',soft:'--c3-soft'}
  ],items:[
    {id:'1',text:'Use a fiducial marker at the equilibrium position, where the mass moves fastest',cat:'a'},
    {id:'2',text:'Let the oscillations settle before starting the stopwatch',cat:'a'},
    {id:'3',text:'Time 10 oscillations, so the percentage uncertainty in T is smaller',cat:'a'},
    {id:'4',text:'Repeat the timing and calculate a mean, and check for a gross timing error',cat:'a'},
    {id:'5',text:'Use a light gate and data logger to remove reaction time',cat:'a'},
    {id:'6',text:'Clamp the stand to the bench with a G-clamp so it cannot topple',cat:'s'},
    {id:'7',text:'Use a small displacement, so the slotted masses cannot jump off the hanger',cat:'s'},
    {id:'8',text:'Put a soft tray under the masses in case they fall',cat:'s'},
    {id:'9',text:'Wear eye protection in case the stretched spring snaps',cat:'s'}
  ]});
}
{
  const b1=act('accuracy','Multiple choice','Where to time from','Nadia times the oscillations from the marker at the equilibrium position, not from the bottom of the oscillation.');
  createPredict({host:b1,q:'Why is the equilibrium position the best place to time from?',options:[
    {text:'It moves fastest there, so its passing is easiest to judge',correct:true},
    {text:'The mass stops there for an instant, so it is easiest to see',why:'The mass is momentarily at rest at the top and bottom of the oscillation, and it is hard to judge exactly when it turns round there.'},
    {text:'The period measured from there is shorter than from the bottom',why:'The period is the same wherever it is timed from. The point chosen only changes how accurately the start and end can be judged.'}
  ],explain:'The mass is travelling fastest at the equilibrium position, so it spends the least time near it and the uncertainty in judging when it passes is least (the effect of reaction time is reduced). Also, damping makes the amplitude fall, so the top or bottom moves, but the centre stays fixed.'});
  const b2=act('accuracy','Calculate','Repeated readings','Ploy times 10 oscillations four times: 8.12 s, 8.04 s, 8.18 s and 8.10 s.');
  createCalc({host:b2,questions:[
    {q:'Calculate the mean period T.',unit:'s',answer:0.811,working:'readings = 8.12, 8.04, 8.18, 8.10 s<br>T = ?||mean 10T = [[8.12 + 8.04 + 8.18 + 8.10|4]]<br>mean 10T = [[32.44|4]]<br>mean 10T = 8.11 s<br>T = [[8.11|10]]<br>T = 0.811 s'},
    {q:'Calculate the percentage uncertainty in T, using half the range.',unit:'%',answer:0.9,working:'largest = 8.18 s<br>smallest = 8.04 s<br>mean 10T = 8.11 s<br>percentage uncertainty = ?||half range = [[8.18 − 8.04|2]]<br>half range = 0.07 s<br>percentage uncertainty = [[0.07|8.11]] × 100<br>percentage uncertainty = 0.9%'}
  ]});
  pairActs(b1,b2);
}

/* ================= EXAM PRACTICE ================= */
// k = 30 N m⁻¹: T² = 0.197, 0.263, 0.329, 0.395, 0.461 s² for 0.150 to 0.350 kg; the unknown mass is 0.276 kg (10T = 6.02 s)
{
  const body=act('exam','Exam style','Finding an unknown mass by timing oscillations','Wei hangs known masses on a spring, times 10 oscillations of each and calculates the mean period, T. One value of T² is missing.');
  body.appendChild(resTable(['m (kg)','0.150','0.200','0.250','0.300','0.350'],[['mean 10T (s)','4.44','5.13','5.74','6.28','6.79'],['T² (s²)','0.197','0.263',null,'0.394','0.461']]));
  examPart(body,'(a) 6 marks','Describe how Wei should obtain an accurate value of T for each mass, and how he should use his results to find an unknown mass. Include one safety precaution.',[
    'Use a (fiducial) marker at the equilibrium position (the centre of the oscillation).',
    'Pull the mass down a small distance (so the oscillation is vertical) and allow the oscillations to settle before timing.',
    'Time a number of complete oscillations (e.g. 10) and divide by the number of oscillations.',
    'Repeat the timing and calculate a mean.',
    'Plot T² against m for at least five known masses and draw the line of best fit.',
    'Time the unknown mass in the same way, and read its mass off the line at its T² (or use m = [[T²|gradient]]).',
    'Safety: clamp the stand to the bench so it cannot topple (or a tray under the masses in case they fall).'
  ]);
  examPart(body,'(b) 3 marks','Explain why timing 10 oscillations gives a more accurate value of T than timing one.',[
    'The time measured is larger,',
    'but the uncertainty (from reaction time) is the same,',
    'so the percentage uncertainty is reduced.'
  ]);
  body.appendChild(mk('p','sub','(c) 1 mark'));
  createCalc({host:body,questions:[
    {q:'Calculate the missing value of T² for 0.250 kg.',unit:'s²',answer:0.329,working:'mean 10T = 5.74 s<br>T² = ?||T = [[5.74|10]]<br>T = 0.574 s<br>T² = 0.574²<br>T² = 0.329 s²'}
  ]});
  examPart(body,'(d) 3 marks','Explain why Wei plots T² against m, and how he can find the stiffness k from his graph.',[
    'Squaring '+TM+' gives T² = [[4π²|k]] × m.',
    'Compare with y = mx + c: T² against m is a straight line through the origin.',
    'The gradient = [[4π²|k]], so k = [[4π²|gradient]].'
  ]);
  body.appendChild(mk('p','sub','(e) 3 marks'));
  createCalc({host:body,questions:[
    {q:'His line of best fit passes through the origin and (0.400, 0.526). Calculate k.',unit:'N m⁻¹',answer:30.0,working:'first point = (0, 0)<br>second point = (0.400, 0.526)<br>k = ?||gradient = [[0.526 − 0|0.400 − 0]]<br>gradient = 1.315 s² kg⁻¹<br>gradient = [[4π²|k]]<br>1.315 = [[4π²|k]]<br>k = [[4π²|1.315]]<br>k = 30.0 N m⁻¹'}
  ]});
  body.appendChild(mk('p','sub','(f) 2 marks'));
  createCalc({host:body,questions:[
    {q:'An unknown mass on the same spring makes 10 oscillations in 6.02 s. Use the line to find the unknown mass.',unit:'kg',answer:0.276,working:'10T = 6.02 s<br>gradient = 1.315 s² kg⁻¹<br>m = ?||T = [[6.02|10]]<br>T = 0.602 s<br>T² = 0.3624 s²<br>T² = gradient × m<br>0.3624 = 1.315 × m<br>m = [[0.3624|1.315]]<br>m = 0.276 kg'}
  ]});
  examPart(body,'(g) 1 mark','Wei forgot to include the mass of the hanger in m. State the effect on his graph.',[
    'It is a systematic error: the line no longer passes through the origin (it cuts the T² axis above it), though the gradient is the same.'
  ]);
  examPart(body,'(h) 2 marks','Wei says the unknown mass would resonate at about 1.7 Hz if the top of the spring were moved up and down. Explain whether he is correct.',[
    'Resonance happens when the driving frequency equals the natural frequency.',
    'The natural frequency f₀ = [[1|T]] = [[1|0.602]] = 1.66 Hz, so he is correct.'
  ]);
}

/* ================= EXTENSION: THE RESONANCE METHOD ================= */
{
  act('resonance','Your turn','Find the resonant frequency instead','Some exam questions find the natural frequency a different way: a vibration generator drives the top of the spring, and the signal generator is turned until the amplitude is a maximum. At resonance the driving frequency equals the natural frequency, f₀. Press Sweep the frequency for each mass, then mass X: the second graph is f₀ against '+ISM+', since f₀ = [['+RT('k')+'|2π]] × [[1|'+RT('m')+']].');
}
frameAct('resonance','animations/oscillations.html','exp&level=ial','Resonance animation: a mass on a spring driven by a vibration generator, with graphs of amplitude against frequency and of f₀ against 1/√m','forced oscillations',false);
// A resonance curve for a 0.313 kg mass on a 40 N m⁻¹ spring (f₀ = 1.80 Hz), heavily damped so a few readings show its shape:
// A = Y ω₀² / √((ω₀² − ω²)² + (γω)²), Y = 2.0 mm, γ = 2.5 s⁻¹. Readings every 0.2 Hz from 1.0 to 3.0 Hz.
const AN_F0=1.80, AN_Y=2.0, AN_G=2.5;
function anA(f){const w0=2*Math.PI*AN_F0,w=2*Math.PI*f;return AN_Y*w0*w0/Math.sqrt(Math.pow(w0*w0-w*w,2)+Math.pow(AN_G*w,2));}
{
  const body=act('resonance','Calculate','A resonance curve','Rahul drives a mass on a spring of stiffness 40 N m⁻¹ and measures its amplitude every 0.2 Hz. The graph shows his readings and his curve of best fit.');
  const split=mk('div','graph-split');body.appendChild(split);
  const G={xMin:1.0,xMax:3.0,yMin:0,yMax:10,xTicks:[1.0,1.2,1.4,1.6,1.8,2.0,2.2,2.4,2.6,2.8,3.0],yTicks:[0,2,4,6,8,10],xLabel:'f (Hz)',yLabel:'A (mm)',W:560,H:340};
  const curve=[];for(let i=0;i<=200;i++){const f=1+i/100;curve.push([f,anA(f)]);}
  const g0=lineGraph(Object.assign({points:[[1,0]]},G));
  let crosses='';for(let i=0;i<=10;i++){const f=1+i/5,cx=g0.gx(f),cy=g0.gy(anA(f));crosses+='<path d="M'+(cx-5)+','+(cy-5)+' L'+(cx+5)+','+(cy+5)+' M'+(cx+5)+','+(cy-5)+' L'+(cx-5)+','+(cy+5)+'" stroke="var(--ink)" stroke-width="2"/>';}
  split.appendChild(mk('div','graph-box',lineGraph(Object.assign({label:'Amplitude against driving frequency: readings every 0.2 Hz and a curve rising to a peak of about 9 mm at 1.8 Hz, then falling',segments:[{pts:curve}],extra:crosses},G)).svg));
  const side=mk('div','graph-side');split.appendChild(side);
  createCalc({host:side,questions:[
    {q:'What is the resonant frequency, f₀?',unit:'Hz',answer:1.8,working:'Read the frequency at the top of the curve.<br>f₀ = 1.8 Hz'},
    {q:'Calculate the mass on the spring.',unit:'kg',answer:0.313,working:'f₀ = 1.8 Hz<br>k = 40 N m⁻¹<br>m = ?||T = [[1|f₀]]<br>T = [[1|1.8]]<br>T = 0.5556 s<br>'+TM+'<br>0.5556 = 2π'+RT('[[m|40]]')+'<br>[[0.5556|2π]] = '+RT('[[m|40]]')+'<br>0.08842 = '+RT('[[m|40]]')+'<br>0.007818 = [[m|40]]<br>m = 0.007818 × 40<br>m = 0.313 kg',
     hints:['At resonance the driving frequency equals the natural frequency, and T = [[1|f₀]].','Then put T and k into '+TM+', and square both sides to get rid of the root.']}
  ]});
}
{
  const b1=act('resonance','Multiple choice','Is f₀ accurate?','Look at Rahul’s readings near the top of the curve.');
  createPredict({host:b1,q:'Why might Rahul’s value of f₀ not be accurate?',options:[
    {text:'There are not enough readings around the maximum',correct:true},
    {text:'The readings are not repeated at each frequency',why:'Repeats would help with each amplitude, but the problem here is where the peak is: with readings 0.2 Hz apart, the top of the curve could be anywhere between 1.6 and 2.0 Hz.'},
    {text:'The readings do not start from a frequency of zero',why:'Readings far below resonance tell you nothing about where the peak is. The readings that matter are the ones near it.'}
  ],explain:'There are only three readings near the top, 0.2 Hz apart, so the best fit curve, and the position of the peak, is uncertain. Take more readings near the peak, at smaller increments of frequency.'});
  const b2=act('resonance','Multiple choice','More damping','Rahul fixes a large card disc under the mass, so the air damps it more, and repeats his readings.');
  createPredict({host:b2,q:'How does his new curve compare with the old one?',options:[
    {text:'A lower, broader peak, at a slightly lower frequency',correct:true},
    {text:'A higher, sharper peak, at exactly the same frequency',why:'That is what less damping does. More damping removes energy faster, so the amplitude cannot build up as much.'},
    {text:'The same height of peak, at a much lower frequency',why:'Damping does not change the mass or the stiffness much, so the peak stays near the natural frequency; it is the height of the peak that falls.'}
  ],explain:'More damping means more energy is dissipated each cycle, so the maximum amplitude is smaller and the peak is broader. The resonant frequency falls slightly. With less damping, both the peak amplitude and the resonant frequency increase.'});
  pairActs(b1,b2);
}

/* ================= BRIDGE GAME (TODO 9t) =================
   The Stop the Bridge Wobbling game, framed from animations/bridge-resonance.html at IAL, opening on its Questions: predict whether
   a footbridge or a building driven at its natural frequency wobbles dangerously, choose a fix (dampers, a stiffer deck, fewer
   people), watch it run, then the reasons from chips in the WPH15 mark schemes' words (148, 151, 152, 153). The question kinds and
   the papers they come from are listed at the top of the game's code in the animation. */
{
  const body=act('bridge','Explore','Stop the bridge wobbling','Will the crowd make the bridge wobble dangerously? Predict, then press Check to run it. Choose a fix and watch whether it works, then choose the reasons that would score marks. Five rounds: soldiers marching, a crowd of walkers, the resonance curve and a building in an earthquake.');
  body.innerHTML='<iframe class="anim-frame" src="animations/bridge-resonance.html?embed&level=ial&show=predict" title="Stop the Bridge Wobbling game: predict whether a bridge driven at its natural frequency wobbles dangerously, choose a fix and give the reasons" loading="lazy"></iframe><p class="anim-open"><a href="animations/bridge-resonance.html?level=ial">Open the Stop the Bridge Wobbling animation full screen &rarr;</a></p>';
}
