/* IB C.1 Simple pendulum practical (first version, 4 Dec 2026; Analysis, Calculate, Accuracy and Exam added 20 Dec 2026, TODO 9aq).
   IB 2025 has no prescribed practicals; this is the experiment the guide's C.1 (simple harmonic motion, T = 2π√(l/g)) points to.
   By "Spec level, no stretch" (CLAUDE.md) it has no Do Experiment tab and no workout tab on the animation's Experiment mode:
   students watch the readings taken in Watch Experiment and use sample results in Analysis. The IA practice is its own page
   (ia-pendulum.html, built by tools/ia-gen/). Every graded kind comes from the IB Physics Question Index (school Drive, 20 Dec 2026):
     P3 May 2023 TZ1 Q2 (reserved, topic tests: wording only): a variable to control (MS: mass, diameter or material of the bob, or
       the amplitude; not the ruler, stopwatch, string, number of oscillations or g), the main source of error in T (reaction time),
       why time 20 oscillations (it reduces the random uncertainty by a factor of 20; not "20 trials"), plot T² against L,
       g = 9.71622 with 8 % quoted as 9.7 ± 0.8 (Δg to 1 s.f.)
     P3 May 2017 TZ1 Q2(a) g = 4π²L/T² and its uncertainty to 1 s.f. (Δg/g = ΔL/L + 2ΔT/T); Q2(b) the largest amplitude for which
       T is independent of the amplitude, read off a T/T₀ against θ graph ((T − T₀)/T₀ < 0.01, about 22°)
     P2 May 2015 TZ2 Q1(a) fractional uncertainty in g from those in l and T; Q1(b)(iv) to (vi) the intercepts of a linearised
       pendulum graph from y = mx + c, and what the intercept on the x axis gives
     P1 Nov 2012 Q2 percentage uncertainty in g = 4π²l/t²; P3 Nov 2017 Q3(a) why repeat the timings
     P2 May 2019 TZ1 Q6(a)(i) a pendulum's length from its period; P1 May 2017 TZ1 Q26, May 2022 TZ2 Q29, May 2025 TZ3 Q19 (and
       others) the period on another planet or with a heavier bob (mass makes no difference)
   The Exam tab is an original question in those kinds, all marked on the page (no free writing: Alex, 18 Dec 2026). */

/* ================= 1. OVERVIEW ================= */
{
  const body=act('overview','Fill in the blanks','The practical in one passage','Drag a word into each gap, or tap a word and then tap a gap. Some words are not needed.');
  const parts=[
    'A small, dense ',['b1','bob'],' hangs from a thin thread that does not stretch, clamped firmly at the top. For small angles it swings with simple harmonic motion, and its period depends on the ',
    ['b2','length'],' l from the pivot to the centre of the bob and on g, not on the mass. Timing ',['b3','10'],' oscillations and dividing by 10 reduces the effect of your ',['b4','reaction time'],
    ' on the period. Release the bob from a ',['b5','small'],' angle, less than about 10°, so that the equation works. Squaring both sides of the period equation shows that a graph of ',['b6','T²'],
    ' against l is a straight line through the ',['b7','origin'],', with a gradient of 4π² divided by ',['b8','g'],'. A line that misses the origin points to a ',['b9','systematic'],' error in the readings.'
  ];
  const cloze=mk('div','cloze'),slots=[],chips=[];
  parts.forEach(p=>{
    if(typeof p==='string')cloze.appendChild(document.createTextNode(p));
    else{const s=mk('span','blank');cloze.appendChild(s);slots.push({id:p[0],el:s,answer:p[1]});chips.push({id:'c-'+p[0],text:p[1]});}
  });
  ['mass','amplitude','random','l²'].forEach((t,i)=>chips.push({id:'d'+i,text:t}));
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
    {id:'a',text:'Clamp the thread firmly at the top of the stand, and clamp the stand to the bench, so that the pivot cannot move.'},
    {id:'b',text:'Set the length l by measuring from the pivot to the centre of the bob with a metre rule, and record it.'},
    {id:'c',text:'Stand a vertical marker behind the bob at its equilibrium position, and look at it at eye level.'},
    {id:'d',text:'Pull the bob aside through a small angle (less than 10°) and release it without pushing.'},
    {id:'e',text:'Time 10 complete oscillations, starting and stopping the stopwatch as the bob passes the marker in the same direction, and record t.'},
    {id:'f',text:'Repeat the timing at least twice more at this length and record every value.'},
    {id:'g',text:'Shorten the thread to a new length and repeat, until you have at least six lengths.'},
    {id:'h',text:'Work out the mean t, then T = [[t|10]] and T², and plot T² against l.'}
  ],constraints:[['a','b'],['b','d'],['c','d'],['d','e'],['e','f'],['f','g'],['g','h']],
  why:'The thread must be fixed and the length measured before the swing starts, and the marker is needed before you time anything. Every length gets its repeats before you move on, and the graph comes last.'});
}
{
  const body=act('method','Match','What each piece of equipment is for','Pair each piece of equipment with its job. Drag one card onto the other, or tap one card and then the other.');
  createMatchGame({host:body,leftTitle:'Equipment',rightTitle:'Its job',pairs:[
    {id:'a',l:'Clamp and stand',r:'Hold the thread so that the pivot cannot slip'},
    {id:'b',l:'G-clamp',r:'Stops the stand toppling over'},
    {id:'c',l:'Metre rule',r:'Measures l from the pivot to the centre of the bob'},
    {id:'d',l:'Stopwatch',r:'Times the oscillations, to 0.01 s'},
    {id:'e',l:'Vertical marker',r:'Shows the equilibrium position, so the watch starts and stops at the same point'},
    {id:'f',l:'Marked card or protractor',r:'Checks the release angle is small and the same each time'}
  ]});
}

/* ================= 3. WATCH EXPERIMENT ================= */
{
  const body=act('experiment','Your turn','Watch the pendulum experiment','1. Check the animation is on Pendulum. 2. For each of the five lengths, press the timing button to time 10 oscillations. 3. Watch T² against l build up as a graph, and see how g comes from the gradient. The IA practice page (Simple Pendulum IA Practice) is where you do it for real, with your own readings.');
  void body;
}
(function(){
  const w=mk('div','anim-wrap');
  w.innerHTML='<iframe class="anim-frame" src="animations/simple-harmonic-motion.html?embed&level=ib&sys=pend&show=exp" title="Pendulum experiment: time 10 oscillations for five lengths and plot T squared against l"></iframe><p class="anim-open"><a href="animations/simple-harmonic-motion.html?level=ib&sys=pend&show=exp">Open the simple harmonic motion animation full screen &rarr;</a></p>';
  $('#panel-experiment .acts').appendChild(w);
})();

/* ================= 4. ANALYSIS (sample results; no Do Experiment: IB has no prescribed practicals) ================= */
function resTable(head,rows){
  const t=mk('div','table-scroll');
  t.innerHTML='<table class="units res-tbl"><thead><tr>'+head.map(h=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody>'+
    rows.map(r=>'<tr>'+r.map(c=>'<td>'+(c==null?'<b>?</b>':c)+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
  return t;
}
function minorGrid(g0,o,dx,dy){let s='';
  for(let x=o.xMin+dx;x<o.xMax-1e-9;x+=dx)s+='<line class="g-grid" style="opacity:.4" x1="'+g0.gx(x)+'" x2="'+g0.gx(x)+'" y1="'+g0.gy(o.yMax)+'" y2="'+g0.gy(o.yMin)+'"/>';
  for(let y=o.yMin+dy;y<o.yMax-1e-9;y+=dy)s+='<line class="g-grid" style="opacity:.4" y1="'+g0.gy(y)+'" y2="'+g0.gy(y)+'" x1="'+g0.gx(o.xMin)+'" x2="'+g0.gx(o.xMax)+'"/>';
  return s;}
function crosses(g0,pts){return pts.map(p=>{const x=g0.gx(p[0]),y=g0.gy(p[1]);return '<path d="M'+(x-5)+','+(y-5)+' L'+(x+5)+','+(y+5)+' M'+(x+5)+','+(y-5)+' L'+(x-5)+','+(y+5)+'" stroke="var(--accent)" stroke-width="2.2" fill="none"/>';}).join('');}
{
  // the same steps as the "Why plot …?" card on the CP15 page (Alex, 5 Nov 2026)
  const body=act('graphs','Explain','Why plot T² against l?','T = 2π√([[l|g]]) gives a curve if T is plotted against l. Square both sides:');
  body.insertAdjacentHTML('beforeend',FR(
    '<div class="ln-steps"><span>T²</span><span>=</span><span>(2π)²[[l|g]]</span>'+
    '<span>T²</span><span>=</span><span>[[4π²|g]]l</span></div>'+
    '<p class="act-intro">In the order of y = mx + c:</p>'+
    '<div class="ln-match"><span>T²</span><span>=</span><span>[[4π²|g]]</span><span>l</span><span>+</span><span>0</span>'+
    '<span>y</span><span>=</span><span>m</span><span>x</span><span>+</span><span>c</span></div>'+
    '<p class="act-intro">So T² against l is a straight line through the origin: gradient = [[4π²|g]], so g = [[4π²|gradient]]. A straight line through the origin shows that T² is proportional to l.</p>'));
}
// Sample results: g = 4π²/4.00 = 9.87 m s⁻²; t for 20 oscillations rounded to 0.1 s with a little scatter
const PS=[[0.300,21.9],[0.450,26.9],[0.600,31.1],[0.750,34.5],[0.900,38.0],[1.050,41.1]];
const GP={xMin:0,xMax:1.2,yMin:0,yMax:5,xTicks:[0,0.2,0.4,0.6,0.8,1.0,1.2],yTicks:[0,1,2,3,4,5],xLabel:'l (m)',yLabel:'T² (s²)',W:560,H:340};
{
  const body=act('graphs','Calculate','Sample results: g from the gradient','Chen times 20 oscillations at six lengths. One row of his table still needs working out. The graph shows his other five points and his line of best fit.');
  body.appendChild(resTable(['l (m)','t for 20 oscillations (s)','T (s)','T² (s²)'],PS.map(([l,t])=>{const T=t/20;return l===0.6?[l.toFixed(3),t.toFixed(1),null,null]:[l.toFixed(3),t.toFixed(1),T.toFixed(3),(T*T).toFixed(2)];})));
  const split=mk('div','graph-split');body.appendChild(split);
  const g0=lineGraph(Object.assign({points:[[0,0]]},GP));
  const pts=PS.filter(p=>p[0]!==0.6).map(([l,t])=>[l,(t/20)*(t/20)]);
  split.appendChild(mk('div','graph-box',lineGraph(Object.assign({label:'T squared against l: five crosses and a straight line of best fit through the origin and through 4.0 at 1.0 metres',
    segments:[{pts:[[0,0],[1.2,4.8]]}],extra:minorGrid(g0,GP,0.05,0.1)+crosses(g0,pts)},GP)).svg));
  const side=mk('div','graph-side');split.appendChild(side);
  createCalc({host:side,questions:[
    {q:'Work out T² for l = 0.600 m.',unit:'s²',answer:2.42,working:'t = 31.1 s for 20 oscillations<br>T² = ?||T = [[31.1|20]]<br>T = 1.555 s<br>T² = 1.555²<br>T² = 2.42 s²'},
    {q:'Use two points on the line to find its gradient.',unit:'s² m⁻¹',answer:4.00,working:'Use points far apart on the line, e.g. (0, 0) and (1.00 m, 4.00 s²).<br>gradient = ?||gradient = [[rise|run]]<br>gradient = [[ΔT²|Δl]]<br>gradient = [[4.00 − 0|1.00 − 0]]<br>gradient = 4.00 s² m⁻¹'},
    {q:'Use the gradient to find g.',unit:'m s⁻²',answer:9.87,working:'gradient = 4.00 s² m⁻¹<br>g = ?||gradient = [[4π²|g]]<br>4.00 = [[39.48|g]]<br>4.00g = 39.48<br>g = [[39.48|4.00]]<br>g = 9.87 m s⁻²'}
  ]});
}
// A line that misses the origin: every l measured to the top of a bob of radius 2.5 cm, so T² = 4.00(l + 0.025)
const GQ={xMin:0,xMax:1.2,yMin:0,yMax:5,xTicks:[0,0.2,0.4,0.6,0.8,1.0,1.2],yTicks:[0,1,2,3,4,5],xLabel:'l (m)',yLabel:'T² (s²)',W:560,H:340};
{
  const body=act('graphs','Calculate','A line that misses the origin','Lars repeats the experiment with a larger bob. He measures each length from the pivot to the top of the bob. His line of best fit does not pass through the origin: the dashed part extends it back to the T² axis. Read two points off the line.');
  const split=mk('div','graph-split');body.appendChild(split);
  const g0=lineGraph(Object.assign({points:[[0,0]]},GQ));
  const pts=[[0.2,0.92],[0.4,1.68],[0.6,2.52],[0.8,3.28],[1.0,4.11]];
  split.appendChild(mk('div','graph-box',lineGraph(Object.assign({label:'T squared against l: five crosses and a straight line of best fit through 2.5 at 0.60 metres and 4.5 at 1.10 metres, dashed back to the T squared axis just above zero',
    segments:[{pts:[[0,0.1],[0.15,0.7]],cls:'g-dash'},{pts:[[0.15,0.7],[1.15,4.7]]}],extra:minorGrid(g0,GQ,0.05,0.1)+crosses(g0,pts)},GQ)).svg));
  const side=mk('div','graph-side');split.appendChild(side);
  createCalc({host:side,questions:[
    {q:'Use two points on the line to find its gradient.',unit:'s² m⁻¹',answer:4.00,working:'Use points far apart on the line, e.g. (0.60 m, 2.50 s²) and (1.10 m, 4.50 s²).<br>gradient = ?||gradient = [[rise|run]]<br>gradient = [[ΔT²|Δl]]<br>gradient = [[4.50 − 2.50|1.10 − 0.60]]<br>gradient = [[2.00|0.50]]<br>gradient = 4.00 s² m⁻¹'},
    {q:'Use y = mx + c and one point on the line to find the intercept on the T² axis, c.',unit:'s²',answer:0.10,tol:0.0501,working:'m = 4.00 s² m⁻¹<br>point = (0.60 m, 2.50 s²)<br>c = ?||y = mx + c<br>2.50 = 4.00 × 0.60 + c<br>2.50 = 2.40 + c<br>c = 0.10 s²'},
    {q:'Where would the line cross the l axis (T² = 0)?',unit:'m',answer:-0.025,tol:0.0126,working:'m = 4.00 s² m⁻¹<br>c = 0.10 s²<br>l = ?||y = mx + c<br>0 = 4.00l + 0.10<br>4.00l = −0.10<br>l = [[−0.10|4.00]]<br>l = −0.025 m'}
  ]});
}
{
  const body=act('graphs','Multiple choice','What the intercept shows','A quick question about Lars’s graph.');
  createPredict({host:body,q:'The line crosses the l axis at −0.025 m. What does this show?',options:[
    {text:'Each length is 2.5 cm short: the bob’s radius is missing',correct:true},
    {text:'His value of g from the gradient is 2.5 % too small here',why:'Adding the same 0.025 m to every length moves the line sideways but does not change its gradient, so g from the gradient is still right.'},
    {text:'There is a random error in the timing of his oscillations',why:'A random error scatters the points above and below the line. It does not move the whole line away from the origin.'},
    {text:'He released the bob from too large an angle',why:'A large angle makes every period a little longer by the same fraction, which would change the gradient. It does not shift the line along the l axis.'}
  ],explain:'The real length is l + 0.025 m, so T² = [[4π²|g]](l + 0.025). This is a systematic error: it shifts the line but leaves the gradient, and so g, unchanged. That is one reason to find g from the gradient rather than from a single reading.'});
}
// T/T₀ against amplitude for a real pendulum: T/T₀ = 1 + θ²/16 + 11θ⁴/3072 + …, which reaches 1.01 at about 23°
const GA={xMin:0,xMax:60,yMin:1,yMax:1.08,xTicks:[0,10,20,30,40,50,60],yTicks:['1.00','1.01','1.02','1.03','1.04','1.05','1.06','1.07','1.08'],xLabel:'θ (°)',yLabel:'T / T₀',W:560,H:340,pl:72};
{
  const body=act('graphs','Multiple choice','How small is a small angle?','Kavya measures the period T at different amplitudes θ. T₀ is the period for very small amplitudes. The period may be treated as independent of the amplitude while [[T − T₀|T₀]] &lt; 0.01.');
  // graph above the options: this card sits beside the intercept question (pairPredicts), so it is half width
  const ax=Object.assign({},GA,{yTicks:GA.yTicks.map(Number)});
  const g0=lineGraph(Object.assign({points:[[0,1]]},ax));
  const f=d=>{const t=d*Math.PI/180;return 1+t*t/16+11*Math.pow(t,4)/3072+173*Math.pow(t,6)/737280;};
  const pts=[];for(let d=0;d<=60;d+=2)pts.push([d,f(d)]);
  let svg=lineGraph(Object.assign({label:'T over T nought against amplitude in degrees: a curve rising slowly from 1.00 at 0 degrees, through 1.01 at about 23 degrees and 1.03 at 40 degrees, to 1.07 at 60 degrees',
    segments:[{pts:pts}],extra:minorGrid(g0,ax,2,0.002)},ax)).svg;
  svg=svg.replace(/(<text class="g-tick"[^>]*text-anchor="end">)(1(?:\.0\d)?)<\/text>/g,(m,a,v)=>a+(+v).toFixed(2)+'</text>');
  body.appendChild(mk('div','graph-box',svg));
  createPredict({host:body,q:'Up to what amplitude can the period be treated as independent of the amplitude?',options:[
    {text:'About 23°',correct:true},
    {text:'About 10°',why:'At 10° the graph is still almost at 1.00, so 10° is safely inside the limit, but the question asks for the largest angle. Read across from 1.01 to the curve, then down.'},
    {text:'About 40°',why:'At 40° the graph reads about 1.03: the period is 3 % longer than T₀, well over the 1 % limit.'},
    {text:'About 60°',why:'At 60° the period is about 7 % longer than T₀. The equation T = 2π√([[l|g]]) only works for small angles.'}
  ],explain:'[[T − T₀|T₀]] &lt; 0.01 means [[T|T₀]] &lt; 1.01. Read across from 1.01 to the curve and down: about 23° (anything from 20° to 24° would score). Releasing the bob at less than about 10° keeps well inside this.'});
}

/* ================= 5. CALCULATE ================= */
const g3=v=>calcNum(+(+v).toPrecision(3)), g4=v=>calcNum(+(+v).toPrecision(4));
const PLACES=[{w:'on Earth',g:9.81},{w:'on Mars',g:3.71},{w:'on the Moon',g:1.62}];
const PEQ='T = 2π√([[l|g]])';
// One question per card, with hints (Alex, 10 Dec 2026); New problem gives another version
calcCards('calculate',[
  {title:'g from the timing',eq:PEQ,hints:['Find T first: divide t by the number of oscillations.','Substitute T and l into T = 2π√([[l|g]]).','Divide by 2π, square both sides, then rearrange for g.'],
   gen:rnd=>{
     const pl=calcPick(rnd,PLACES),n=calcPick(rnd,[10,20]),l=calcPick(rnd,[0.400,0.500,0.600,0.750,0.800,0.900,1.200]);
     const who=calcPick(rnd,pl.w==='on Earth'?['Mei','Rohan','Ingrid','Budi','Haruka','Mateo']:['A rover’s robot arm','An astronaut','A lander’s camera crew']);
     const t=+(n*2*Math.PI*Math.sqrt(l/pl.g)).toFixed(1),T=t/n,r=T/(2*Math.PI),r2=r*r,g=l/r2;
     const ctx=pl.w==='on Earth'?`${who} times ${n} oscillations of a pendulum of length ${calcNum(l.toFixed(3))} m. The time is ${calcNum(t.toFixed(1))} s.`
       :`${who} ${pl.w} hangs a sample bag on a ${calcNum(l.toFixed(3))} m thread and times ${n} oscillations: ${calcNum(t.toFixed(1))} s.`;
     return {q:ctx+' What is g'+(pl.w==='on Earth'?'':' '+pl.w)+'?',unit:'m s⁻²',answer:+g.toPrecision(3),
       working:`l = ${calcNum(l.toFixed(3))} m<br>t = ${calcNum(t.toFixed(1))} s for ${n} oscillations<br>g = ?||T = [[${calcNum(t.toFixed(1))}|${n}]]<br>T = ${g4(T)} s<br>T = 2π√([[l|g]])<br>${g4(T)} = 2π√([[${calcNum(l.toFixed(3))}|g]])<br>[[${g4(T)}|2π]] = √([[${calcNum(l.toFixed(3))}|g]])<br>${g4(r)} = √([[${calcNum(l.toFixed(3))}|g]])<br>${g4(r2)} = [[${calcNum(l.toFixed(3))}|g]]<br>${g4(r2)}g = ${calcNum(l.toFixed(3))}<br>g = [[${calcNum(l.toFixed(3))}|${g4(r2)}]]<br>g = ${g3(g)} m s⁻²`};}},
  {title:'The length for a period',eq:PEQ,hints:['Substitute T and g into T = 2π√([[l|g]]).','Divide by 2π, then square both sides.','Multiply by g to find l.'],
   gen:rnd=>{
     const pl=calcPick(rnd,PLACES),T=calcPick(rnd,[1.00,1.50,2.00,2.50,3.00]);
     const ctx=pl.w==='on Earth'?calcPick(rnd,['A clockmaker wants a pendulum','Sana wants a pendulum','A museum’s clock needs a pendulum'])+` with a period of ${T.toFixed(2)} s ${pl.w} (g = ${pl.g} m s⁻²).`
       :calcPick(rnd,['A clock in a base','A pendulum clock for a habitat'])+` ${pl.w} (g = ${pl.g} m s⁻²) needs a pendulum with a period of ${T.toFixed(2)} s.`;
     const r=T/(2*Math.PI),r2=r*r,l=r2*pl.g;
     return {q:ctx+' How long must the pendulum be?',unit:'m',answer:+l.toPrecision(3),
       working:`T = ${T.toFixed(2)} s<br>g = ${pl.g} m s⁻²<br>l = ?||T = 2π√([[l|g]])<br>${T.toFixed(2)} = 2π√([[l|${pl.g}]])<br>[[${T.toFixed(2)}|2π]] = √([[l|${pl.g}]])<br>${g4(r)} = √([[l|${pl.g}]])<br>${g4(r2)} = [[l|${pl.g}]]<br>l = ${g4(r2)} × ${pl.g}<br>l = ${g3(l)} m`};}},
  {title:'Percentage uncertainty in g',eq:'g = [[4π²l|T²]]',hints:['Percentage uncertainty = [[absolute uncertainty|value]] × 100 %.','T is squared, so its percentage uncertainty counts twice.','Add: % in g = % in l + 2 × % in T.'],
   gen:rnd=>{
     const l=calcPick(rnd,[0.500,0.600,0.800,1.000,1.200]),dl=calcPick(rnd,[0.001,0.002,0.005]),T=+(2*Math.PI*Math.sqrt(l/9.81)).toFixed(2),dT=calcPick(rnd,[0.01,0.02,0.05]);
     const pl=dl/l*100,pT=dT/T*100,pg=pl+2*pT;
     return {q:`A student measures l = (${l.toFixed(3)} ± ${dl}) m and T = (${T.toFixed(2)} ± ${dT}) s. What is the percentage uncertainty in g?`,unit:'%',answer:+pg.toPrecision(3),tol:Math.max(0.02*pg,Math.abs(+pg.toPrecision(3)-+pg.toPrecision(2))+1e-9), // 2 or 3 s.f. is right
       working:`l = (${l.toFixed(3)} ± ${dl}) m<br>T = (${T.toFixed(2)} ± ${dT}) s<br>% in g = ?||% in l = [[${dl}|${l.toFixed(3)}]] × 100<br>% in l = ${g3(pl)} %<br>% in T = [[${dT}|${T.toFixed(2)}]] × 100<br>% in T = ${g3(pT)} %<br>% in g = ${g3(pl)} + 2 × ${g3(pT)}<br>% in g = ${g3(pg)} %${+pg.toPrecision(3)===+pg.toPrecision(2)?'':' ('+calcNum(+pg.toPrecision(2))+' % to 2 s.f.)'}`};}},
  {title:'g with its uncertainty',eq:'g = [[4π²l|T²]]',intro:'Give the absolute uncertainty to one significant figure, as the IB mark schemes ask.',hints:['Work out g = [[4π²l|T²]] first.','[[Δg|g]] = [[Δl|l]] + 2 × [[ΔT|T]].','Δg = g × [[Δg|g]], then round Δg to 1 significant figure.'],
   gen:rnd=>{
     let l,dl,T,dT,g,fr,dg;
     for(let k=0;k<20;k++){
       l=calcPick(rnd,[0.80,1.00,1.20,1.40,1.60]);dl=0.01;T=+(2*Math.PI*Math.sqrt(l/9.81)).toFixed(3)+calcPick(rnd,[-0.004,0,0.003]);T=+T.toFixed(3);dT=calcPick(rnd,[0.002,0.005,0.010]);
       g=4*Math.PI*Math.PI*l/(T*T);fr=dl/l+2*dT/T;dg=g*fr;
       const m=dg/Math.pow(10,Math.floor(Math.log10(dg)));if(Math.abs((m%1)-0.5)>0.12)break;   // keep clear of a rounding boundary
     }
     const d1=+dg.toPrecision(1),dp=Math.max(0,-Math.floor(Math.log10(d1)));
     return {q:`A student measures T = (${T.toFixed(3)} ± ${dT.toFixed(3)}) s for a pendulum of length l = (${l.toFixed(2)} ± ${dl}) m. What is the absolute uncertainty in g, to one significant figure?`,unit:'m s⁻²',answer:d1,
       working:`l = (${l.toFixed(2)} ± ${dl}) m<br>T = (${T.toFixed(3)} ± ${dT.toFixed(3)}) s<br>Δg = ?||g = [[4π² × ${l.toFixed(2)}|${T.toFixed(3)}²]]<br>g = ${g4(g)} m s⁻²<br>[[Δg|g]] = [[${dl}|${l.toFixed(2)}]] + 2 × [[${dT.toFixed(3)}|${T.toFixed(3)}]]<br>[[Δg|g]] = ${g4(fr)}<br>Δg = ${g4(g)} × ${g4(fr)}<br>Δg = ${g3(dg)} m s⁻²<br>Δg = ${calcNum(d1)} m s⁻² (1 s.f.)<br>g = (${g.toFixed(dp)} ± ${calcNum(d1)}) m s⁻²`};}}
]);

/* ================= 6. ACCURACY ================= */
{
  const body=act('accuracy','Sort','Random or systematic?','Sort each card by the kind of error it deals with, then press Check.');
  createSortGame({host:body,cats:[
    {id:'r',label:'Reduces the random error',hint:'Readings scatter less, or the scatter averages out',color:'--c1',soft:'--c1-soft'},
    {id:'s',label:'Removes a systematic error',hint:'Every reading would be off in the same direction',color:'--c2',soft:'--c2-soft'}
  ],items:[
    {id:'1',text:'Time 20 oscillations and divide by 20, rather than timing one',cat:'r'},
    {id:'2',text:'Repeat the timing at each length and take the mean',cat:'r'},
    {id:'3',text:'Start and stop the stopwatch as the bob passes a fiducial marker at the equilibrium position',cat:'r'},
    {id:'4',text:'Take readings at six or more lengths and draw a line of best fit',cat:'r'},
    {id:'5',text:'Measure l to the centre of the bob, not to its top',cat:'s'},
    {id:'6',text:'Clamp the thread between two blocks so the pivot cannot move',cat:'s'},
    {id:'7',text:'Release the bob from less than about 10°, so that T = 2π√([[l|g]]) holds',cat:'s'},
    {id:'8',text:'Check the end of the metre rule for a zero error',cat:'s'}
  ].map(i=>Object.assign(i,{text:FR(i.text)}))});
}

/* ================= 7. EXAM PRACTICE ================= */
{
  const body=act('exam','Exam style','Verifying the period of a simple pendulum','Ayu wants to verify the relation T = 2π√([[l|g]]) for a simple pendulum. She measures l with a metre rule and times 20 oscillations with a stopwatch. One reading is missing.');
  body.appendChild(resTable(['l (m)','0.300','0.500','0.700','0.900','1.100'],[['t for 20 oscillations (s)','22.0','28.4',null,'38.1','42.1']]));
  const mc=(head,cfg)=>{body.appendChild(mk('p','sub',head));const d=mk('div','');body.appendChild(d);createPredict(Object.assign({host:d},cfg));};
  mc('(a) 1 mark',{q:'State one variable that must be controlled in this experiment.',options:[
    {text:'The amplitude (the release angle)',correct:true},
    {text:'The number of oscillations timed',why:'Mark schemes do not accept this: timing 20 every time is part of the method, not a variable that could change the period.'},
    {text:'The length of the thread to the bob',why:'l is the independent variable: Ayu changes it on purpose.'},
    {text:'The acceleration of free fall',why:'g is what she is finding, and she cannot change it. Mark schemes do not accept “constant gravity”.'}
  ],explain:'The amplitude must stay small and the same, because the equation only holds for small angles. The mass, diameter or material of the bob would also score.'});
  mc('(b) 1 mark',{q:'State the main source of error in T.',options:[
    {text:'Her reaction time with the stopwatch',correct:true},
    {text:'The resolution of the metre rule used for l',why:'That affects l, not T. A metre rule reads to 1 mm, a tiny fraction of the length.'},
    {text:'Air resistance on the bob',why:'Air resistance slowly reduces the amplitude, but for a small, dense bob it hardly changes the period.'},
    {text:'The mass of the bob',why:'The period does not depend on the mass, so the mass cannot cause an error in T.'}
  ],explain:'Human reaction time, about 0.1 to 0.2 s at each end, is much larger than the stopwatch’s resolution of 0.01 s.'});
  mc('(c) 2 marks',{q:'Suggest why timing 20 oscillations and dividing by 20 is better than timing one oscillation.',options:[
    {text:'The reaction-time error is shared over 20 periods, so ΔT is 20 times smaller',correct:true},
    {text:'It is the same as 20 repeat readings of one period, so the mean is more reliable',why:'This scores 0 in the mark scheme: it is one timing of 20 oscillations, not 20 separate trials.'},
    {text:'The pendulum swings more steadily after a few oscillations',why:'A pendulum released correctly swings steadily from the start. That is not why 20 oscillations are timed.'},
    {text:'It removes the systematic error from the stopwatch',why:'Timing more oscillations reduces the random error from reaction time. A systematic error would stay.'}
  ],explain:'The random error (about ± 0.2 s) is in the start and stop of the whole timing, so dividing by 20 divides the uncertainty by 20. It reduces the random error.'});
  body.appendChild(mk('p','sub','(d) 2 marks'));
  createCalc({host:body,questions:[
    {q:'For l = 0.500 m, t = (28.4 ± 0.2) s for 20 oscillations. Calculate T.',unit:'s',answer:1.42,working:'t = 28.4 s for 20 oscillations<br>T = ?||T = [[28.4|20]]<br>T = 1.42 s'},
    {q:'Calculate the absolute uncertainty in T.',unit:'s',answer:0.01,working:'Δt = 0.2 s<br>ΔT = ?||ΔT = [[0.2|20]]<br>ΔT = 0.01 s<br>T = (1.42 ± 0.01) s'}
  ]});
  body.appendChild(mk('p','sub','(e) 2 marks'));
  createCalc({host:body,questions:[
    {q:'Predict the missing time for 20 oscillations at l = 0.700 m.',unit:'s',answer:33.6,hints:['T² is proportional to l, so t is proportional to √l.','Scale the time at 0.500 m by √([[0.700|0.500]]).'],working:'t = 28.4 s at l = 0.500 m<br>t = ? at l = 0.700 m||[[t|√l]] is the same for every row<br>[[t|√0.700]] = [[28.4|√0.500]]<br>t = 28.4 × √([[0.700|0.500]])<br>t = 28.4 × 1.183<br>t = 33.6 s'}
  ]});
  mc('(f) 1 mark',{q:'Ayu plots a graph with l on the horizontal axis. State the variable she must plot on the vertical axis to get a straight line of best fit.',options:[
    {text:'T²',correct:true},
    {text:'T',why:'T is proportional to √l, so T against l is a curve.'},
    {text:'√T',why:'√T is proportional to l to the power ¼: still a curve.'},
    {text:'[[1|T]]',why:'[[1|T]] falls as l rises, and along a curve.'}
  ],explain:'T² = [[4π²|g]] l, so T² against l is a straight line through the origin with gradient [[4π²|g]].'});
  body.appendChild(mk('p','sub','(g) 2 marks'));
  createCalc({host:body,questions:[
    {q:'Her line of best fit has a gradient of 4.03 s² m⁻¹. Determine g.',unit:'m s⁻²',answer:9.80,working:'gradient = 4.03 s² m⁻¹<br>g = ?||gradient = [[4π²|g]]<br>4.03 = [[39.48|g]]<br>4.03g = 39.48<br>g = [[39.48|4.03]]<br>g = 9.80 m s⁻²'}
  ]});
  mc('(h) 2 marks',{q:'Her calculator shows g = 9.796 m s⁻² with a percentage uncertainty of 4 %. How should she write her value of g?',options:[
    {text:'g = (9.8 ± 0.4) m s⁻²',correct:true},
    {text:'g = (9.80 ± 0.39) m s⁻²',why:'The absolute uncertainty should be given to one significant figure: 0.39 rounds to 0.4.'},
    {text:'g = (9.796 ± 0.392) m s⁻²',why:'Too many figures: the uncertainty is given to one significant figure, and g to the same decimal place as the uncertainty.'},
    {text:'g = (10 ± 0.4) m s⁻²',why:'g should be given to the same decimal place as its uncertainty, 0.1, so 9.8, not 10.'}
  ],explain:'Δg = 9.796 × 0.04 = 0.39, which is 0.4 to one significant figure. Then g goes to the same decimal place: g = (9.8 ± 0.4) m s⁻².'});
}
