
/* IAL CP9 Investigate the relationship between the force exerted on an object and its change of momentum (spec points 81, 82).
   Method: a trolley on a friction-compensated runway, pulled from rest by the weight of a hanger and slotted masses; a card on the trolley
   passes through a light gate. Impulse FΔt against change of momentum Δp. Question kinds and mark-scheme wording from WPH13 Jan 2023 Q4
   (F against v, gradient = M/t; light gates in place of a stopwatch), WPH16 Oct 2020 Q1 (levelling the track; a longer card and percentage
   uncertainty) and WPH14 Jun 2022 Q18(a) (momentum from a light-gate time). No question is copied.
   The Do the Experiment tab frames animations/force-and-momentum.html?show=measure, whose fixed readings must match FM_DT and FM_TC. */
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
    'A trolley on a runway is joined by a string over a ',['b1','pulley'],' to a hanger of slotted masses. The runway is tilted until the trolley, given a push, moves at ',['b2','constant velocity'],
    ', so that ',['b3','friction'],' is compensated. The weight of the hanger and its masses is then the ',['b4','resultant force'],', F, on the whole system. The trolley is released from ',['b5','rest'],
    ' and a card on it passes through a ',['b6','light gate'],': the velocity is the length of the card divided by the time it takes to pass. A timer gives the time, Δt, from release to the light gate. To change F, a mass is moved from the trolley to the hanger, so the ',
    ['b7','total mass'],' that is accelerated stays the same. The ',['b8','impulse'],' is FΔt, and a graph of change of momentum against FΔt is a straight line through the origin with a gradient of ',['b9','1'],'.'
  ];
  const cloze=mk('div','cloze'),slots=[],chips=[];
  parts.forEach(p=>{
    if(typeof p==='string')cloze.appendChild(document.createTextNode(p));
    else{const s=mk('span','blank');cloze.appendChild(s);slots.push({id:p[0],el:s,answer:p[1]});chips.push({id:'c-'+p[0],text:p[1]});}
  });
  ['increasing velocity','kinetic energy','weight','g'].forEach((t,i)=>chips.push({id:'d'+i,text:t}));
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
    {id:'a',text:'Tilt the runway until the trolley, given a gentle push, runs along it at constant velocity, so friction is compensated.'},
    {id:'b',text:'Put the light gate a fixed distance along the runway and connect it to the timer or data logger.'},
    {id:'c',text:'Hold the trolley at the start, with every slotted mass on it and only the hanger on the string.'},
    {id:'d',text:'Release the trolley from rest. Record the time from release to the light gate and the time for the card to pass.'},
    {id:'e',text:'Move one slotted mass from the trolley to the hanger and repeat, until all the masses are on the hanger.'},
    {id:'f',text:'For each run, calculate the velocity, the change of momentum and the impulse FΔt.'},
    {id:'g',text:'Plot change of momentum against FΔt and draw a line of best fit.'}
  ],constraints:[['a','c'],['b','c'],['c','d'],['d','e'],['e','f'],['f','g']],
  why:'The runway can be tilted before or after the light gate is set up, as long as both are done before the first run. Masses move from the trolley to the hanger so that only the force changes, and the graph comes once every run is worked out.'});
}
{
  const body=act('method','Match','What each piece of equipment is for','Pair each piece of equipment with its job. Drag one card onto the other, or tap one card and then the other.');
  createMatchGame({host:body,leftTitle:'Equipment',rightTitle:'Its job',pairs:[
    {id:'g',l:'Light gate and timer',r:'Time how long the card takes to pass, to 0.001 s'},
    {id:'c',l:'Card on the trolley',r:'Breaks the light beam; its length is the distance used to find the velocity'},
    {id:'h',l:'Hanger and slotted masses',r:'Their weight is the force that accelerates the system'},
    {id:'p',l:'Pulley',r:'Turns the pull of the string along the runway, with little friction'},
    {id:'r',l:'Tilted runway',r:'Compensates for friction on the trolley'},
    {id:'b',l:'Balance',r:'Measures the total mass that is accelerated'}
  ]});
}

/* ================= DO THE EXPERIMENT ================= */
// The student reads the two displays in the animation's measure mode (?show=measure), fills in the table and plots Δp against FΔt.
// FM_DT and FM_TC must match MEAS_DT and MEAS_TC in animations/force-and-momentum.html.
const FM_M=[20,40,60,80,100], FM_F=[0.196,0.392,0.589,0.785,0.981], FM_DT=[2.34,1.67,1.36,1.18,1.04], FM_TC=[0.198,0.142,0.116,0.099,0.090];
const FM_MASS=0.900, FM_CARD=0.100;
const FM_V=FM_TC.map(t=>FM_CARD/t), FM_P=FM_V.map(v=>FM_MASS*v), FM_J=FM_F.map((f,k)=>f*FM_DT[k]);
let fmTable=null,fmPlotRows=()=>{};
{
  act('do','Your turn','Take your own readings','1. The total mass that moves is M = 0.900 kg and the card is 0.100 m (10.0 cm) long. 2. For each mass on the hanger, press Release and write down both times. 3. Work out v = [[length of card|time for card to pass]], then Δp = Mv and the impulse FΔt.');
}
frameAct('do','animations/force-and-momentum.html','measure','Force and change of momentum experiment: read the timer and the light gate','force and change of momentum',false);
{
  const body=act('do','Calculate','Your results table','Write each time exactly as its display shows it. Give v, Δp and FΔt to 3 significant figures. Press Check.');
  const wrap=mk('div','table-scroll');body.appendChild(wrap);
  const cell=(c,k,lab)=>'<td><input class="calc-num-input" data-c="'+c+'" data-k="'+k+'" inputmode="decimal" autocomplete="off" aria-label="'+lab+'"></td>';
  wrap.innerHTML='<table class="units res-tbl fm-tbl"><thead><tr><th>Mass on hanger (g)</th><th>F (N)</th><th>Δt (s)</th><th>Card time (s)</th><th>v (m s⁻¹)</th><th>Δp (kg m s⁻¹)</th><th>FΔt (N s)</th></tr></thead><tbody>'+
    FM_M.map((m,k)=>'<tr><td class="given">'+m+'</td><td class="given">'+FM_F[k].toFixed(3)+'</td>'+cell('t',k,'Time from release to the light gate with '+m+' g on the hanger')+cell('c',k,'Time for the card to pass with '+m+' g on the hanger')+
      cell('v',k,'Velocity with '+m+' g on the hanger')+cell('p',k,'Change of momentum with '+m+' g on the hanger')+cell('j',k,'Impulse with '+m+' g on the hanger')+'</tr>').join('')+'</tbody></table>';
  const inp=(c,k)=>$('input[data-c="'+c+'"][data-k="'+k+'"]',wrap), all=()=>$$('input',wrap);
  const val=e=>{const t=e.value.trim().replace(/[−–]/g,'-').replace(',','.');return t===''||!/^-?(\d+\.?\d*|\.\d+)$/.test(t)?NaN:parseFloat(t);};
  // every cell is right to the accuracy asked for: the times exactly, v, Δp and FΔt to 3 significant figures (0.003 allows for rounding v first)
  const want=(c,k)=>c==='t'?[FM_DT[k],0.005]:c==='c'?[FM_TC[k],0.0005]:c==='v'?[FM_V[k],0.003]:c==='p'?[FM_P[k],0.003]:[FM_J[k],0.003];
  const show=(c,k)=>c==='t'?want(c,k)[0].toFixed(2):want(c,k)[0].toFixed(3);
  const b=bar(body,[{label:'Check table',primary:true,fn:check},{label:'Clear',fn:reset}]);
  const DONE='All correct. Now plot Δp against FΔt.';
  const ans=answerBtn(b,()=>{
    all().forEach(e=>{if(e.disabled)return;e.value=show(e.dataset.c,+e.dataset.k);e.disabled=true;e.classList.add('is-shown');e.classList.remove('is-wrong');});
    b.say('Answers shown (dashed). Now plot Δp against FΔt below.','');fmPlotRows();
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
    if(ok===n){b.say(DONE,'good');celebrate(b.msg);ans.off();}
    else{b.say(ok+' of '+n+' correct'+(blank?', '+blank+' left blank':'')+'.'+(bad?' v is the length of the card (0.100 m) over the card time; Δp = 0.900v, because the trolley starts from rest; the impulse is F times Δt, not F times the card time.':''),bad?'bad':'');ans.on();}
    fmPlotRows();
  }
  function reset(){all().forEach(e=>{e.value='';e.disabled=false;e.classList.remove('is-wrong','is-shown','pop');});ans.on();b.say('','');fmPlotRows();}
  all().forEach(e=>e.addEventListener('input',()=>e.classList.remove('is-wrong')));
  ans.on();
  fmTable={get:(c,k)=>{const e=inp(c,k);return e.value.trim()===''||!e.disabled?null:e.value.trim();}};
  track(body,{reset:reset,
    getState:()=>({v:all().map(e=>e.value),ok:all().map(e=>e.disabled),sh:all().map(e=>e.classList.contains('is-shown'))}),
    setState:s=>{reset();all().forEach((e,i)=>{if(!s||!s.v||typeof s.v[i]!=='string')return;e.value=s.v[i];if(s.ok&&s.ok[i]){e.disabled=true;if(s.sh&&s.sh[i])e.classList.add('is-shown');}});if(all().every(e=>e.disabled)){b.say(DONE,'good');ans.off();}fmPlotRows();},
    isDone:()=>all().every(e=>e.disabled)});
}
{
  const body=act('do','Explain','Why plot Δp against FΔt?','Newton’s second law says the resultant force is the rate of change of momentum:');
  body.insertAdjacentHTML('beforeend',
    '<div class="ln-steps"><span>F</span><span>=</span><span>'+FR('[[Δp|Δt]]')+'</span>'+
    '<span>FΔt</span><span>=</span><span>Δp</span>'+
    '<span>Δp</span><span>=</span><span>FΔt</span></div>'+
    '<p class="act-intro">In the order of y = mx + c:</p>'+
    '<div class="ln-match"><span>Δp</span><span>=</span><span>1</span><span>FΔt</span><span>+</span><span>0</span>'+
    '<span>y</span><span>=</span><span>m</span><span>x</span><span>+</span><span>c</span></div>'+
    '<p class="act-intro">So Δp against FΔt is a straight line through the origin with a gradient of 1, if the impulse equals the change of momentum.</p>');
}
{
  const body=act('do','Plot','Plot your results','Plot Δp against FΔt from your table as small crosses. Click the graph paper, or click it and then use the arrow keys and Enter. Click a cross to take it off.');
  createPlot({host:body,next:' Now find the gradient of the line of best fit below.',
    points:FM_M.map((m,k)=>({x:+FM_J[k].toFixed(3),y:+FM_P[k].toFixed(3)})),
    rowText:p=>{const k=FM_J.findIndex(j=>+j.toFixed(3)===p.x);return FM_M[k]+' g: your FΔt, your Δp';},
    graph:{xMin:0.4,xMax:1.1,yMin:0.4,yMax:1.1,xTicks:[0.4,0.5,0.6,0.7,0.8,0.9,1.0,1.1],yTicks:[0.4,0.5,0.6,0.7,0.8,0.9,1.0,1.1],minor:[0.02,0.02],snap:[0.01,0.01],tol:[0.006,0.006],xLabel:'FΔt (N s)',yLabel:'Δp (kg m s⁻¹)',W:560,H:400}});
  // the Your turn card sits above the animation in the left column, so the results table starts at the top on the right
  {const fr=$('#panel-do .anim-wrap'),tb=$('#panel-do .fm-tbl').closest('.act'),yt=$('#panel-do .act[data-title="Take your own readings"]');
   if(fr&&tb){const sp=mk('div','hk-split'),left=mk('div','ga-left');fr.parentNode.insertBefore(sp,fr);sp.appendChild(left);if(yt)left.appendChild(yt);left.appendChild(fr);sp.appendChild(tb);}}
  fmPlotRows=()=>{$$('.plot-row',body).forEach((li,k)=>{const j=fmTable&&fmTable.get('j',k),p=fmTable&&fmTable.get('p',k),s=li.firstElementChild;if(s)s.textContent=FM_M[k]+' g: '+(j?'FΔt = '+j:'your FΔt')+', '+(p?'Δp = '+p:'your Δp');});};
  fmPlotRows();
}
{
  const body=act('do','Calculate','The gradient of your line','A good line of best fit through your points passes through (0.400, 0.391) and (1.000, 0.977). Read nothing else off the graph.');
  createCalc({host:body,questions:[
    {q:'What is the gradient of the line? (It has no unit, because 1 N s = 1 kg m s⁻¹.)',unit:'',answer:0.977,working:'first point = (0.400, 0.391)<br>second point = (1.000, 0.977)<br>gradient = ?||gradient = [[change in Δp|change in FΔt]]<br>gradient = [[0.977 − 0.391|1.000 − 0.400]]<br>gradient = [[0.586|0.600]]<br>gradient = 0.977'},
    {q:'What is the percentage difference between this gradient and the expected value of 1?',unit:'%',answer:2.3,working:'gradient = 0.977<br>expected value = 1<br>percentage difference = ?||percentage difference = [[1 − 0.977|1]] × 100%<br>percentage difference = 0.023 × 100%<br>percentage difference = 2.3%'}
  ]});
  body.appendChild(mk('p','act-intro','The gradient is a little under 1 because some friction is left, so the resultant force is a little less than the weight of the hanger and its masses.'));
}

/* ================= WATCH: the readings taken for you ================= */
{
  act('experiment','Your turn','Watch the readings','Press Release for each mass on the hanger, from 20 g to 100 g: here the table and the graph fill in by themselves. What is the gradient of the line of best fit, and why is it a little less than 1? Then switch Experiment off, drag the light gate further along the runway and release again: what happens to the area under the force–time graph, and to the change of momentum?');
}
frameAct('experiment','animations/force-and-momentum.html','exp','Force and change of momentum animation: a trolley pulled by falling masses through a light gate, with a timer and a graph','force and change of momentum',false);

/* ================= 5. ANALYSIS ================= */
{
  const body=act('graphs','Calculate','A graph of F against v','A thruster pushes a test drone of mass 0.400 kg along an air track from rest. It fires for the same time, t, on every run, with a different force F each time. The graph shows F against the velocity v the drone reaches.');
  const split=mk('div','graph-split');body.appendChild(split);
  split.appendChild(mk('div','graph-box',lineGraph({label:'Force against velocity, a straight line through the origin to 2.4 newtons at 3.0 metres per second',segments:[{pts:[[0,0],[3,2.4]]}],
    xMin:0,xMax:3,yMin:0,yMax:3,xTicks:[0,0.5,1,1.5,2,2.5,3],yTicks:[0,0.5,1,1.5,2,2.5,3],xLabel:'v (m s⁻¹)',yLabel:'F (N)',W:560,H:340}).svg));
  const side=mk('div','graph-side');split.appendChild(side);
  createCalc({host:side,eq:'Ft = Mv',questions:[
    {q:'What is the gradient of the line?',unit:'N s m⁻¹',answer:0.8,working:'first point = (0, 0)<br>second point = (3.0, 2.4)<br>gradient = ?||gradient = [[change in F|change in v]]<br>gradient = [[2.4 − 0|3.0 − 0]]<br>gradient = 0.80 N s m⁻¹'},
    {q:'For how long does the thruster fire on each run?',unit:'s',answer:0.5,working:'gradient = 0.80 N s m⁻¹<br>M = 0.400 kg<br>t = ?||Ft = Mv<br>F = [[M|t]]v<br>gradient = [[M|t]]<br>0.80 = [[0.400|t]]<br>t = [[0.400|0.80]]<br>t = 0.50 s'},
    {q:'What impulse does the thruster give the drone when F = 2.0 N?',unit:'N s',answer:1,working:'F = 2.0 N<br>t = 0.50 s<br>impulse = ?||impulse = FΔt<br>impulse = 2.0 × 0.50<br>impulse = 1.0 N s'}
  ]});
}
{
  const body=act('graphs','Calculate','A force that changes','A racket hits a tennis ball of mass 0.060 kg that is at rest. The graph shows the force on the ball against time.');
  const split=mk('div','graph-split');body.appendChild(split);
  split.appendChild(mk('div','graph-box',lineGraph({label:'Force against time: the force rises steadily from zero to 60 newtons at 0.02 seconds, then falls steadily to zero at 0.05 seconds',segments:[{pts:[[0,0],[0.02,60],[0.05,0]]}],
    xMin:0,xMax:0.06,yMin:0,yMax:80,xTicks:[0,0.01,0.02,0.03,0.04,0.05,0.06],yTicks:[0,20,40,60,80],xLabel:'t (s)',yLabel:'F (N)',W:560,H:340}).svg));
  const side=mk('div','graph-side');split.appendChild(side);
  createCalc({host:side,questions:[
    {q:'What impulse does the racket give the ball?',unit:'N s',answer:1.5,hints:['The impulse is the area under the force–time graph.'],working:'base = 0.05 s<br>height = 60 N<br>impulse = ?||impulse = area under the graph<br>impulse = [[1|2]] × base × height<br>impulse = [[1|2]] × 0.05 × 60<br>impulse = 1.5 N s'},
    {q:'How fast does the ball leave the racket?',unit:'m s⁻¹',answer:25,working:'impulse = 1.5 N s<br>m = 0.060 kg<br>u = 0<br>v = ?||impulse = Δp<br>impulse = mv − mu<br>1.5 = 0.060v − 0.060 × 0<br>v = [[1.5|0.060]]<br>v = 25 m s⁻¹'},
    {q:'What is the mean force on the ball during the hit?',unit:'N',answer:30,working:'impulse = 1.5 N s<br>Δt = 0.05 s<br>F = ?||impulse = FΔt<br>1.5 = F × 0.05<br>F = [[1.5|0.05]]<br>F = 30 N'}
  ]});
}

/* ================= 6. CALCULATE ================= */
const p3=v=>(+v).toPrecision(3), p4=v=>String(+(+v).toPrecision(4));
// One question per card, with hints (Alex, 10 Dec 2026); New problem gives another version
calcCards('calculate',[
  {title:'Impulse',eq:'impulse = FΔt = Δp and p = mv',intro:'Take the first direction of motion as positive.',hints:['Impulse = FΔt.','Multiply the force by the time: the unit is N s.'],q:{q:'A force of 45 N acts on a trolley for 0.20 s. What impulse does it give the trolley?',unit:'N s',answer:9,working:'F = 45 N<br>Δt = 0.20 s<br>impulse = ?||impulse = FΔt<br>impulse = 45 × 0.20<br>impulse = 9.0 N s',
     make:rnd=>{const F=calcPick(rnd,[12,25,45,60,80]),t=calcPick(rnd,[0.15,0.20,0.25,0.40,0.50]),what=calcPick(rnd,['a trolley','a space probe','a robot arm','a glider on an air track']),J=F*t;
       return {q:`A force of ${F} N acts on ${what} for ${t.toFixed(2)} s. What impulse does it give?`,unit:'N s',answer:+J.toPrecision(3),
         working:`F = ${F} N<br>Δt = ${t.toFixed(2)} s<br>impulse = ?||impulse = FΔt<br>impulse = ${F} × ${t.toFixed(2)}<br>impulse = ${p3(J)} N s`};}}},
  {title:'Speed after a hit',eq:'impulse = FΔt = Δp and p = mv',intro:'Take the first direction of motion as positive.',hints:['Impulse = FΔt = Δp.','It starts at rest, so Δp = mv and v = [[FΔt|m]].'],q:{q:'A hockey puck of mass 0.160 kg is at rest. A stick hits it with a mean force of 320 N for 0.012 s. How fast does it move off?',unit:'m s⁻¹',answer:24,working:'m = 0.160 kg<br>F = 320 N<br>Δt = 0.012 s<br>u = 0<br>v = ?||FΔt = Δp<br>FΔt = mv − mu<br>320 × 0.012 = 0.160v − 0.160 × 0<br>3.84 = 0.160v<br>v = [[3.84|0.160]]<br>v = 24.0 m s⁻¹',
     make:rnd=>{const m=calcPick(rnd,[0.150,0.160,0.170]),F=calcPick(rnd,[250,320,400]),t=calcPick(rnd,[0.010,0.012,0.015]),J=F*t,v=J/m;
       return {q:`A hockey puck of mass ${m.toFixed(3)} kg is at rest. A stick hits it with a mean force of ${F} N for ${t.toFixed(3)} s. How fast does it move off?`,unit:'m s⁻¹',answer:+v.toPrecision(3),
         working:`m = ${m.toFixed(3)} kg<br>F = ${F} N<br>Δt = ${t.toFixed(3)} s<br>u = 0<br>v = ?||FΔt = Δp<br>FΔt = mv − mu<br>${F} × ${t.toFixed(3)} = ${m.toFixed(3)}v − ${m.toFixed(3)} × 0<br>${p4(J)} = ${m.toFixed(3)}v<br>v = [[${p4(J)}|${m.toFixed(3)}]]<br>v = ${p3(v)} m s⁻¹`};}}},
  {title:'Force from a bounce',eq:'impulse = FΔt = Δp and p = mv',intro:'Take the first direction of motion as positive.',hints:['Take the first direction as positive, so the velocity after the bounce is negative.','Δp = m(v − u).','F = [[Δp|Δt]]: give its size.'],q:{q:'A tennis ball of mass 0.058 kg hits a wall at 22 m s⁻¹ and bounces straight back at 18 m s⁻¹. It touches the wall for 0.0050 s. What is the size of the mean force on the ball?',unit:'N',answer:464,working:'m = 0.058 kg<br>u = 22 m s⁻¹<br>v = −18 m s⁻¹<br>Δt = 0.0050 s<br>F = ?||FΔt = mv − mu<br>F × 0.0050 = 0.058 × (−18) − 0.058 × 22<br>F × 0.0050 = −2.32<br>F = [[−2.32|0.0050]]<br>F = −464 N<br>size of the force = 464 N',
     make:rnd=>{const m=calcPick(rnd,[0.045,0.058,0.060]),u=calcPick(rnd,[20,22,25,30]),v=calcPick(rnd,[12,15,18]),t=calcPick(rnd,[0.0040,0.0050,0.0080]),dp=m*(-v)-m*u,F=dp/t;
       return {q:`A ball of mass ${m.toFixed(3)} kg hits a wall at ${u} m s⁻¹ and bounces straight back at ${v} m s⁻¹. It touches the wall for ${t.toFixed(4)} s. What is the size of the mean force on the ball?`,unit:'N',answer:+(-F).toPrecision(3),
         working:`m = ${m.toFixed(3)} kg<br>u = ${u} m s⁻¹<br>v = −${v} m s⁻¹<br>Δt = ${t.toFixed(4)} s<br>F = ?||FΔt = mv − mu<br>F × ${t.toFixed(4)} = ${m.toFixed(3)} × (−${v}) − ${m.toFixed(3)} × ${u}<br>F × ${t.toFixed(4)} = −${p4(-dp)}<br>F = [[−${p4(-dp)}|${t.toFixed(4)}]]<br>F = −${p3(-F)} N<br>size of the force = ${p3(-F)} N`};}}},
  {title:'Force from a light gate',eq:'impulse = FΔt = Δp and p = mv',intro:'Take the first direction of motion as positive.',hints:['v = [[length of card|time to pass the gate]].','It starts at rest, so Δp = mv.','F = [[Δp|Δt]].'],q:{q:'A glider of mass 0.300 kg starts from rest on an air track. A constant force acts on it for 1.50 s. Its card, 0.120 m long, then takes 0.0800 s to pass through a light gate. What is the force?',unit:'N',answer:0.3,working:'length of card = 0.120 m<br>card time = 0.0800 s<br>m = 0.300 kg<br>Δt = 1.50 s<br>u = 0<br>F = ?||v = [[length of card|card time]]<br>v = [[0.120|0.0800]]<br>v = 1.50 m s⁻¹<br>FΔt = mv − mu<br>F × 1.50 = 0.300 × 1.50 − 0.300 × 0<br>F × 1.50 = 0.450<br>F = [[0.450|1.50]]<br>F = 0.300 N',
     make:rnd=>{const Lc=calcPick(rnd,[0.100,0.120,0.150]),tc=calcPick(rnd,[0.0500,0.0800,0.100]),m=calcPick(rnd,[0.300,0.400,0.500]),t=calcPick(rnd,[1.20,1.50,2.00]),v=Lc/tc,dp=m*v,F=dp/t;
       return {q:`A glider of mass ${m.toFixed(3)} kg starts from rest on an air track. A constant force acts on it for ${t.toFixed(2)} s. Its card, ${Lc.toFixed(3)} m long, then takes ${p3(tc)} s to pass through a light gate. What is the force?`,unit:'N',answer:+F.toPrecision(3),
         working:`length of card = ${Lc.toFixed(3)} m<br>card time = ${p3(tc)} s<br>m = ${m.toFixed(3)} kg<br>Δt = ${t.toFixed(2)} s<br>u = 0<br>F = ?||v = [[length of card|card time]]<br>v = [[${Lc.toFixed(3)}|${p3(tc)}]]<br>v = ${p4(v)} m s⁻¹<br>FΔt = mv − mu<br>F × ${t.toFixed(2)} = ${m.toFixed(3)} × ${p4(v)} − ${m.toFixed(3)} × 0<br>F × ${t.toFixed(2)} = ${p4(dp)}<br>F = [[${p4(dp)}|${t.toFixed(2)}]]<br>F = ${p3(F)} N`};}}}
]);

/* ================= 7. ACCURACY AND SAFETY ================= */
{
  const body=act('accuracy','Sort','Better results or safer?','Sort each card into the right bin, then press Check.');
  createSortGame({host:body,cats:[
    {id:'a',label:'Better results',hint:'More accurate or more reliable readings',color:'--c1',soft:'--c1-soft'},
    {id:'s',label:'Keeps people safe',hint:'Stops someone being hurt',color:'--c3',soft:'--c3-soft'}
  ],items:[
    {id:'1',text:'Tilt the runway to compensate for friction, so the weight of the hanger is the resultant force',cat:'a'},
    {id:'2',text:'Use a light gate and an electronic timer in place of a stopwatch, so there is no reaction time',cat:'a'},
    {id:'3',text:'Use a longer card: the time is longer, so its percentage uncertainty is smaller',cat:'a'},
    {id:'4',text:'Move masses from the trolley to the hanger, so the total mass stays the same',cat:'a'},
    {id:'5',text:'Repeat each run and take the mean of the times',cat:'a'},
    {id:'6',text:'Keep the string parallel to the runway, so all of its pull is along the runway',cat:'a'},
    {id:'7',text:'Put a tray of sand or foam on the floor under the hanger, and keep feet away',cat:'s'},
    {id:'8',text:'Stop the trolley with a buffer before it reaches the pulley or leaves the bench',cat:'s'},
    {id:'9',text:'Clamp the runway and the pulley to the bench so they cannot fall',cat:'s'}
  ]});
}

/* ================= EXAM PRACTICE ================= */
{
  const body=act('exam','Exam style','Force and change of momentum on an air track','Ishani pulls a glider from rest along a horizontal air track with a string that passes over a pulley to a small hanging mass. The weight of the hanging mass is the force F. The total mass that moves is 0.500 kg, and a card 0.050 m long on the glider passes through a light gate. She records the time Δt from release to the light gate and the time for the card to pass. One reading is missing.');
  body.appendChild(resTable(['F (N)','0.10','0.20','0.30','0.40'],[['Δt (s)','2.24','1.58',null,'1.12'],['Card time (s)','0.112','0.079','0.065','0.056']]));
  body.appendChild(mk('p','sub','(a) 2 marks'));
  createCalc({host:body,questions:[
    {q:'Calculate the velocity of the glider at the light gate when F = 0.20 N.',unit:'m s⁻¹',answer:0.633,working:'length of card = 0.050 m<br>card time = 0.079 s<br>v = ?||v = [[length of card|card time]]<br>v = [[0.050|0.079]]<br>v = 0.633 m s⁻¹'}
  ]});
  body.appendChild(mk('p','sub','(b) 3 marks'));
  createCalc({host:body,questions:[
    {q:'Calculate the change of momentum when F = 0.20 N.',unit:'kg m s⁻¹',answer:0.316,working:'M = 0.500 kg<br>v = 0.6329 m s⁻¹<br>u = 0<br>Δp = ?||Δp = Mv − Mu<br>Δp = 0.500 × 0.6329 − 0.500 × 0<br>Δp = 0.316 kg m s⁻¹'},
    {q:'Calculate the impulse when F = 0.20 N.',unit:'N s',answer:0.316,working:'F = 0.20 N<br>Δt = 1.58 s<br>impulse = ?||impulse = FΔt<br>impulse = 0.20 × 1.58<br>impulse = 0.316 N s'}
  ]});
  body.appendChild(mk('p','sub','(c) 3 marks'));
  createCalc({host:body,questions:[
    {q:'Predict the missing time Δt when F = 0.30 N.',unit:'s',answer:1.28,working:'F = 0.30 N<br>card time = 0.065 s<br>M = 0.500 kg<br>Δt = ?||v = [[0.050|0.065]]<br>v = 0.7692 m s⁻¹<br>Δp = 0.500 × 0.7692<br>Δp = 0.3846 kg m s⁻¹<br>FΔt = Δp<br>0.30 × Δt = 0.3846<br>Δt = [[0.3846|0.30]]<br>Δt = 1.28 s'}
  ]});
  examPart(body,'(d) 3 marks','Explain why a graph of change of momentum against FΔt should be a straight line through the origin, and state its gradient.',[
    'Newton’s second law: resultant force = rate of change of momentum, F = [[Δp|Δt]], so FΔt = Δp.',
    'Compare with y = mx + c: Δp is y and FΔt is x, so the graph is a straight line with c = 0 (through the origin).',
    'The gradient = 1.'
  ]);
  examPart(body,'(e) 6 marks','Describe how Ishani should carry out this investigation to obtain accurate results. Include how she should use her results and one safety precaution.',[
    'Check the air track is horizontal: put the glider on the track and check it remains stationary (or use a spirit level). With a trolley on a runway, tilt the runway to compensate for friction.',
    'Measure the length of the card with a rule (or vernier callipers) and the total mass with a balance.',
    'Release the glider from rest from the same place each time; use the light gate and timer (or data logger) to record the time for the card to pass and the time from release.',
    'Change F by moving a mass from the glider to the hanger, so the total mass stays constant; use at least five values of F.',
    'Repeat each run and calculate the mean times.',
    'Calculate v = [[length of card|card time]], then Δp = Mv and FΔt for each run.',
    'Plot Δp against FΔt: a straight line through the origin with a gradient of 1 shows the impulse equals the change of momentum.',
    'Safety: put a tray of sand or foam under the falling mass and keep feet clear (or stop the glider before it reaches the pulley).'
  ]);
  examPart(body,'(f) 2 marks','To change F, Ishani moves a mass from the glider to the hanger. Explain why she does not just add more mass to the hanger.',[
    'The hanging mass and the glider accelerate together, so the mass that is accelerated is the total mass of the system.',
    'Moving a mass keeps the total mass constant, so only F changes (adding mass would change M as well as F).'
  ]);
  examPart(body,'(g) 2 marks','Another student used a stopwatch to time the glider between two markers on the track. Describe how light gates reduce the percentage uncertainty in the time.',[
    'Place a light gate at each marker (or use one light gate and a card of known length).',
    'The light gates start and stop an electronic timer (or a data logger records the time), so there is no reaction time.'
  ]);
  examPart(body,'(h) 3 marks','Ishani swaps the card for one twice as long. Explain how this changes the percentage uncertainty in the card time.',[
    'The time for the card to pass doubles.',
    'The resolution of the timer (the uncertainty in the time) stays the same.',
    'So the percentage uncertainty in the card time halves.'
  ]);
}
