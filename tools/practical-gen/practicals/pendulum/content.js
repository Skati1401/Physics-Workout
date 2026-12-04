/* IB C.1 Simple pendulum practical (first version, 4 Dec 2026). IB 2025 has no prescribed practicals; this is the experiment the guide's C.1
   (simple harmonic motion, T = 2π√(l/g)) points to. Built on the CP15 model with only the tabs that need no new animation or paper-based
   question kinds: Overview, Method and Watch Experiment. The IA tab moved to its own page on 5 Dec 2026
   (ia-pendulum.html, built by tools/ia-gen/). Not built yet: Do Experiment (needs a pendulum measure mode in
   animations/simple-harmonic-motion.html), Analysis, Calculate, Accuracy and Exam (their question kinds come from the IB papers). */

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
