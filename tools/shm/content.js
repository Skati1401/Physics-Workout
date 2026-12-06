/* ================= Simple harmonic motion (TODO 6c; rebuilt to the IAL/IB format, 6 Dec 2026) =================
   One source, two pages: tools/shm/page.html + content.js are built by tools/shm/build.py into
   simple-harmonic-motion.html (IB C.1, LV 'ib') and simple-harmonic-motion-ial.html (IAL 143 to 147 and 150, LV 'ial').
   Edit the source, never the built pages.
   Format (tools/handoffs/ial-workouts.md, Alex 6 Dec 2026): a tab per animation with questions that need it, Calculations
   (two generated questions per equation), then three multiple-choice tabs. No Warm Up, Sum Up, Exam or small activities.
   Every frame is animations/simple-harmonic-motion.html with its level and view (?graph=ax|xva|et, ?show=exp); IB HL adds
   animations/phase-and-radians.html. The animation's defaults are used in the questions: 200 g on 20 N m⁻¹, amplitude
   30 mm (T = 0.628 s, ω = 10.0 rad s⁻¹, E = 9.00 mJ); Experiment: k = 20 N m⁻¹, 100 to 300 g; pendulum 1.00 m; Moon g = 1.62.
   Which three MC kinds: counted in the indexes. IB Physics Question Index, C.1 Paper 1 (103): Choose the graph 30, Ratio
   and scaling 17, Recall and definitions 13 + Which statement is correct 6, Choose the expression 11, Calculate 10,
   Read a graph 9, Which row 7. IAL Past Paper Index, 143 to 147 and 150 MCQs (95): graph matching about 40, ratio and
   scaling about 18, statements and directions about 12. So both levels get Pick the Graph, Ratios and Explain.
   Question kinds modelled on (scenario, numbers and wording changed; nothing copied):
   Pick the Graph: IB P1 May 2019 TZ2 Q17, May 2010 TZ2 Q10, Nov 2025 TZ1 Q17 (a or F against x); Nov 2009 Q16, Jun 2025 IAL Q9
   (v from x); May 2017 TZ1 Q13, WPH15 Jun 2024 Q9 (a from v); May 2011 TZ2 Q13, Nov 2016 Q12 (Eₖ against t); 6PH05 Jun 2013 Q9,
   WPH15 Jun 2026 Q5 (Eₖ against x); May 2014 TZ1 Q15, 9PH0/02 Jun 2019 Q10 (v against x).
   Ratios: IB P1 May 2025 TZ1 Q13 and May 2024 TZ2 Q26 (springs in parallel); May 2025 TZ3 Q13, May 2022 TZ2 Q29 (pendulum on
   a moon, mass irrelevant); May 2025 TZ2 Q11, May 2016 Q24 (pendulum length and mass); Nov 2018 Q26, May 2009 TZ1 Q14 (period
   and energy table); May 2025 TZ2 Q16, Nov 2017 Q27 (energy with mass and amplitude); WPH15 Jun 2022 Q2, Oct 2024 Q6,
   Jan 2021 Q5, WPH05 Jan 2016 Q2.
   Explain: IB P1 May 2012 TZ1 Q9 and P2 definitions; May 2017 TZ2 Q13 (opposite directions); May 2022 TZ2 Q12 (zero together);
   Nov 2010 Q13 (independent of amplitude); May 2024 TZ1 Q13 (x and a in antiphase); May 2018 TZ1 Q14 (statements);
   6PH05 Jun 2012 Q4 (not SHM), WPH15 Jan 2022 Q1 and Jan 2024 Q4 (direction of a).
   Animation questions: IB P2 May 2013 TZ1 Q5 and Nov 2009 QB3 (amplitude and period from a graph, v = ωx₀, a = ω²x₀);
   May 2014 TZ1 Q2 and Nov 2010 QB1 (points of maximum speed and acceleration); Nov 2013 Q10 (v and a in the same direction);
   May 2014 TZ2 Q7, May 2022 TZ1 Q6 and May 2009 TZ2 QB3 (two features of an a–x graph; f from the gradient; maximum Eₖ at the
   origin); P3 May 2017 TZ1 Q2 and CP16 (10 oscillations, T² against m); May 2024 TZ1 Q9 (Eₖ = Eₚ four times a cycle);
   Nov 2025 SL Q3 (energy in the first quarter cycle); Nov 2025 TZ3 Q19 (Eₚ at half the amplitude).
   Model answers and feedback worded from the mark schemes: IB P2 HL May 2017 TZ1 Q7, Nov 2020 Q7, May 2014 TZ2 Q7;
   IAL WPH15 October 2020 Q20, January 2021 Q18, June 2021 Q14 and Q17.
   IAL: A, stiffness, x = A cos ωt, v = −Aω sin ωt, g = 9.81 N kg⁻¹. IB: x₀, spring constant, a = −ω²x and T = 2π/ω at SL;
   x = x₀ sin(ωt + ϕ), v = ±ω√(x₀² − x²) and E_T = ½mω²x₀² at HL only (the guide: energy is quantitative at HL only). */
const LV='%%LV%%',IB=LV==='ib';
const ANIM='animations/simple-harmonic-motion.html',LQ='&level='+LV;
const HLB='<b class="ta" title="Higher level only">HL</b>',HLT=IB?HLB+' ':'';
const AM=IB?'x₀':'A',KN=IB?'spring constant':'stiffness',G=IB?9.8:9.81,GS=IB?'9.8':'9.81';
const R3=x=>+(+x).toPrecision(3),R4=x=>+(+x).toPrecision(4);
const g2=x=>Number(x).toPrecision(2),c3=x=>calcNum(R3(x)),c4=x=>calcNum(R4(x));
const wk=(g,st)=>g.join('<br>')+'||'+st.join('<br>');
const fr=(a,b)=>'<span class="frac"><span>'+a+'</span><span>'+b+'</span></span>';
const RT=s=>'<span class="rtw">√<span class="rt">'+s+'</span></span>';
const TS='T = 2π'+RT(fr('m','k')),TP='T = 2π'+RT(fr('l','g'));
const S=Math.sin,C=Math.cos;
// a small sketch of a quantity against time over one period: f(θ) in −1..1 (or 0..1 with pos)
const skPath=(f,pos)=>{let d='';for(let i=0;i<=60;i++){const th=i/60*2*Math.PI,x=18+i/60*126,y=pos?70-58*f(th):38-28*f(th);d+=(i?'L':'M')+x.toFixed(1)+','+y.toFixed(1);}return d;};
const sk=(f,lab,pos,cls)=>'<svg class="'+(cls||'sk')+'" viewBox="0,0,150,82" aria-hidden="true"><path d="M16,4V76M16,'+(pos?70:38)+'H146" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="'+skPath(f,pos)+'" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round"/><text x="3" y="11" class="sk-t">'+lab+'</text><text x="139" y="'+(pos?80:50)+'" class="sk-t">t</text></svg>';
// an energy against displacement, from −A to +A (zero on the bottom axis)
const skxPath=f=>{let d='';for(let i=0;i<=60;i++){const u=-1+i/30,x=20+i/60*120,y=70-56*f(u);d+=(i?'L':'M')+x.toFixed(1)+','+y.toFixed(1);}return d;};
const skx=(f,lab)=>'<svg class="sk" viewBox="0,0,150,82" aria-hidden="true"><path d="M80,4V70M14,70H146" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="'+skxPath(f)+'" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round"/><text x="84" y="11" class="sk-t">'+(lab||'E<tspan dy="2" font-size="8">k</tspan>')+'</text><text x="6" y="80" class="sk-t">−'+AM+'</text><text x="132" y="80" class="sk-t">+'+AM+'</text><text x="77" y="80" class="sk-t">0</text></svg>';
// a quantity that can be negative against displacement: origin in the middle
const skaPath=f=>{let d='';for(let i=0;i<=60;i++){const u=-1+i/30,x=20+i/60*120,y=41-30*f(u);d+=(i?'L':'M')+x.toFixed(1)+','+y.toFixed(1);}return d;};
const ska=(f,lab,path)=>'<svg class="sk" viewBox="0,0,150,82" aria-hidden="true"><path d="M80,4V78M14,41H146" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="'+(path||skaPath(f))+'" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round"/><text x="85" y="11" class="sk-t">'+lab+'</text><text x="139" y="53" class="sk-t">x</text></svg>';
const ellPath=(()=>{let d='';for(let i=0;i<=72;i++){const th=i/72*2*Math.PI;d+=(i?'L':'M')+(80+60*Math.cos(th)).toFixed(1)+','+(41-30*Math.sin(th)).toFixed(1);}return d;})();
const sketchQs=panel=>$$('#panel-'+panel+' .qc-item').forEach(b=>{if(b.querySelector('.pred-opt svg'))b.classList.add('qc-sketch');});
const SHMDEF=IB?'the acceleration (or restoring force) is proportional to the displacement from the equilibrium position, and in the opposite direction to it (directed towards the equilibrium position)'
  :'the resultant force is proportional to the displacement from the equilibrium position, and always acting towards the equilibrium position';
const FORCE=IB?'restoring force':'resultant force';
// fixed questions on what the animation shows (no New problems): {q, unit, answer, hints, working}
const animCalc=(panel,title,intro,qs)=>calcAct(panel,title,intro,qs);

/* ================= 1. THE SHM CONDITION (frame ?graph=ax) ================= */
exploreFrameQ('condition','Acceleration against displacement','Drag the mass down and let it go. The graph plots the acceleration against the displacement as it moves. Watch which way the arrows point on each side of the equilibrium position, then try the <b>Pendulum</b>. Use the animation to answer the questions below.',
  ANIM,'graph=ax'+LQ,'Simple harmonic motion animation: a mass on a spring with a graph of acceleration against displacement','simple harmonic motion');
quickCheck('condition','What the graph shows',[
  {title:'Two features',q:'Two features of the acceleration–displacement graph show that the motion is simple harmonic. Which two?',
    options:[{text:'It is a straight line through the origin, and its gradient is negative',correct:true},
      {text:'It is a straight line, and its gradient is positive',why:'A positive gradient would mean the acceleration is in the same direction as the displacement, away from the equilibrium position. The line on the graph slopes down.'},
      {text:'It passes through the origin, and the acceleration is constant',why:'The acceleration is not constant: it grows in proportion to the displacement. Only at the origin is it zero.'},
      {text:'Its gradient is negative, and it cuts the acceleration axis above zero',why:'For SHM the line goes through the origin: the acceleration is zero at the equilibrium position, so a is proportional to x.'}],
    explain:'A straight line through the origin shows that the acceleration is proportional to the displacement. The negative gradient shows that the acceleration is in the opposite direction to the displacement, towards the equilibrium position.'},
  {title:'The minus sign',q:IB?'What does the minus sign in a = −ω²x tell you?':'What does the minus sign in F = −kx tell you?',
    options:[{text:IB?'The acceleration is always in the opposite direction to the displacement':'The force is always in the opposite direction to the displacement',correct:true},
      {text:IB?'The acceleration gets smaller as the displacement increases':'The force gets smaller as the displacement increases',why:'The size is proportional to x, so it gets larger as x increases. The sign tells you the direction.'},
      {text:'The oscillation loses energy as it goes',why:'Losing energy is damping. The minus sign is about direction: towards the equilibrium position, whichever side the object is on.'},
      {text:'The displacement is always negative',why:'The displacement is positive on one side of the equilibrium position and negative on the other. The minus sign makes '+(IB?'a':'F')+' the opposite sign to x.'}],
    explain:(IB?'The acceleration (and the restoring force)':'The force')+' is in the opposite direction to the displacement, so it always acts towards the equilibrium position. That is what pulls the object back and keeps it oscillating.'},
  {title:'Fastest',q:'Where on the acceleration–displacement graph is the kinetic energy of the mass a maximum?',
    options:[{text:'At the origin',correct:true},
      {text:'At either end of the line',why:'The ends are the maximum displacement, where the mass is momentarily at rest: the kinetic energy there is zero.'},
      {text:'Halfway between the origin and either end',why:'The mass is still speeding up there. Pause the animation as the dot crosses the origin and read the velocity.'},
      {text:'Only at the top end of the line',why:'Both ends are maximum displacement, where the speed is zero.'}],
    explain:'At the origin the displacement is zero, so the acceleration is zero: the mass has stopped speeding up and its speed, and its kinetic energy, are a maximum.'},
  {title:'The pendulum',q:'Switch to the <b>Pendulum</b> (length 1.00 m). The gradient of its acceleration–displacement graph is −ω². What is the gradient?',
    options:[{text:'−'+GS+' s⁻²',correct:true},
      {text:'−100 s⁻²',why:'That is the spring’s gradient (ω = 10.0 rad s⁻¹). Read ω for the pendulum, or use ω² = [[g|l]].'},
      {text:'+'+GS+' s⁻²',why:'The line still slopes down: the acceleration is opposite to the displacement for the pendulum too.'},
      {text:'−3.13 s⁻²',why:'3.13 rad s⁻¹ is ω. The gradient is −ω².'}],
    explain:'For a simple pendulum ω² = [[g|l]] = [['+GS+'|1.00]] = '+GS+' s⁻², so the gradient is −'+GS+' s⁻². It is still a straight line through the origin, so the swing (through a small angle) is simple harmonic.'}
]);
animCalc('condition','Frequency from the gradient','Use the animation with the spring: 200 g on '+KN+' 20 N m⁻¹, amplitude 30 mm.',[
  {q:'Read the acceleration when the displacement is +30 mm. Use the gradient of the line to calculate the frequency of the oscillation.',unit:'Hz',answer:1.59,
    hints:['The gradient is [[a|x]] = −ω². Put x in metres.','f = [[ω|2π]].'],
    working:wk(['x = 30 mm = 0.030 m','a = −3.0 m s⁻²','f = ?'],['gradient = [[a|x]]','gradient = [[−3.0|0.030]]','gradient = −100 s⁻²','−ω² = −100','ω = 10.0 rad s⁻¹','f = [[ω|2π]]','f = [[10.0|2π]]','f = 1.59 Hz'])}
]);

/* ================= 2. GRAPHS (frame ?graph=xva) ================= */
exploreFrameQ('graphs','Displacement, velocity and acceleration','Press <b>Play</b> and watch the three graphs on one time axis. The tangent on each graph shows its gradient, which is the value on the graph below. Pause it to read values, and change <b>Starts at</b> to see each graph shift. Use the animation to answer the questions below.',
  ANIM,'graph=xva'+LQ,'Simple harmonic motion animation: displacement, velocity and acceleration against time','simple harmonic motion');
animCalc('graphs','Read the graphs','Leave the spring at 200 g, '+KN+' 20 N m⁻¹ and amplitude 30 mm.',[
  {q:'Read the period and the amplitude from the displacement–time graph. Calculate the maximum speed of the mass, then check it against the peak of the velocity–time graph.',unit:'m s⁻¹',answer:0.300,
    hints:['ω = [[2π|T]], with T read from the graph.','The maximum speed is ω'+AM+', with '+AM+' in metres.'],
    working:wk(['T = 0.628 s',AM+' = 30 mm = 0.030 m','v<sub>max</sub> = ?'],['ω = [[2π|T]]','ω = [[2π|0.628]]','ω = 10.0 rad s⁻¹','v<sub>max</sub> = ω'+AM,'v<sub>max</sub> = 10.0 × 0.030','v<sub>max</sub> = 0.300 m s⁻¹'])},
  {q:'Calculate the maximum acceleration of the mass. Check it against the peak of the acceleration–time graph.',unit:'m s⁻²',answer:3.00,
    hints:['a = −ω²x: the acceleration is greatest at the amplitude.'],
    working:wk(['ω = 10.0 rad s⁻¹',AM+' = 0.030 m','a<sub>max</sub> = ?'],['a = −ω²x','a<sub>max</sub> = ω²'+AM,'a<sub>max</sub> = 10.0² × 0.030','a<sub>max</sub> = 3.00 m s⁻²'])}
]);
quickCheck('graphs','What the graphs show',[
  {title:'At the top',q:'Play the animation and pause it when the mass is at its maximum displacement. Which is correct?',
    options:[{text:'The velocity is zero and the acceleration is a maximum',correct:true},
      {text:'The velocity is a maximum and the acceleration is zero',why:'That is the equilibrium position. At maximum displacement the mass is momentarily at rest.'},
      {text:'The velocity and the acceleration are both zero',why:'The mass stops for an instant, but the '+FORCE+' on it is greatest there, so its acceleration is a maximum.'},
      {text:'The velocity and the acceleration are both a maximum',why:'Read the velocity graph at that instant: it crosses zero.'}],
    explain:'At maximum displacement the gradient of the displacement–time graph is zero, so the velocity is zero. The displacement is greatest, so the acceleration, −ω²x, has its greatest magnitude, towards the equilibrium position.'},
  {title:'Same direction',q:'Watch the velocity and acceleration arrows. For what fraction of each period do they point the same way?',
    options:[{text:'Half of the period',correct:true},
      {text:'None of it',why:'Watch the mass as it moves back towards the equilibrium position: the arrows point the same way and it speeds up.'},
      {text:'A quarter of the period',why:'It happens on the way in from both ends, so twice in each period, each for a quarter of a period.'},
      {text:'All of it',why:'On the way out from the equilibrium position the mass slows down, so the acceleration is opposite to the velocity.'}],
    explain:'The acceleration always points towards the equilibrium position. On the way in (two quarters of each period) the velocity points that way too and the mass speeds up; on the way out it slows down.'},
  {title:'A different start',q:'Change <b>Starts at</b> so the mass passes through the equilibrium position, moving in the positive direction, at t = 0. Which graph now starts at its maximum value?',
    options:[{text:'The velocity–time graph',correct:true},
      {text:'The displacement–time graph',why:'The displacement is zero at t = 0: the mass is at the equilibrium position.'},
      {text:'The acceleration–time graph',why:'At the equilibrium position x = 0, so a = −ω²x = 0.'},
      {text:'None of them',why:'Look at the velocity at t = 0: the mass is moving fastest as it passes the equilibrium position.'}],
    explain:'At the equilibrium position the speed is a maximum, so the velocity graph starts at its positive peak while x and a start at zero. All three graphs keep the same period.'}
]);

/* ================= 3. PHASE ANGLE (IB HL only, 6 Dec 2026) =================
   animations/phase-and-radians.html: what a phase difference is (two oscillators on one reference circle, with their graphs) and
   degrees and radians; its Questions are the phase-angle set and the degrees and radians drill. */
if(IB)exploreFrameQ('phase','Phase difference, degrees and radians','Press <b>Play</b> and watch A and B go round the reference circle a phase angle ϕ apart: B reaches each peak Δt sooner, and ϕ = [[Δt|T]] × 2π. Drag B to change ϕ, then switch <b>Show</b> to Degrees and radians. When you are ready, press <b>Questions</b>: find ϕ from a graph or from where the mass starts, and change between degrees and radians.',
  'animations/phase-and-radians.html','level=ib','Phase angle and radians animation: two oscillators a phase angle apart on one reference circle with their displacement–time graphs, and an angle shown in degrees and radians','phase angle and radians');

/* ================= 4. SPRINGS AND PENDULUMS (frame ?show=exp) ================= */
exploreFrameQ('springs','Time the oscillations','Time 10 oscillations for each of the five masses, and watch T² against m plotted. Then switch to the <b>Pendulum</b> and the <b>Moon pendulum</b> and do the same for the lengths. Use the animation to answer the questions below.',
  ANIM,'show=exp'+LQ,'Simple harmonic motion experiment: time 10 oscillations for five masses or lengths and plot T squared against mass or length','simple harmonic motion');
animCalc('springs','Use your graphs','Use the gradients from the animation’s Experiment.',[
  {q:'Use the gradient of your T² against m line to find the mass that would oscillate on this spring with a period of 1.00 s.',unit:'kg',answer:0.507,
    hints:['T² = [[4π²|k]] × m, so the gradient of T² against m is [[4π²|k]].','m = [[T²|gradient]].'],
    working:wk(['gradient = 1.97 s² kg⁻¹','T = 1.00 s','m = ?'],['T² = gradient × m','1.00² = 1.97 × m','m = [[1.00|1.97]]','m = 0.507 kg'])},
  {q:'Predict the period of the 1.00 m pendulum on the Moon, where g = 1.62 N kg⁻¹. Then time it with the <b>Moon pendulum</b> to check.',unit:'s',answer:4.94,
    hints:['Use '+TP+' with the Moon’s g.'],
    working:wk(['l = 1.00 m','g = 1.62 N kg⁻¹','T = ?'],[TP,'T = 2π'+RT(fr('1.00','1.62')),'T = 4.94 s'])}
]);
quickCheck('springs','The method',[
  {title:'Ten oscillations',q:'Why does the method time 10 oscillations, rather than one?',
    options:[{text:'To reduce the percentage uncertainty in the period',correct:true},
      {text:'To remove the reaction time from the measurement',why:'The reaction time is still there at the start and the stop. Timing 10 oscillations spreads it over a longer time, so its effect on T is smaller.'},
      {text:'Because the period changes from one oscillation to the next',why:'For an undamped oscillator the period stays the same. The longer time just makes the measurement more precise.'},
      {text:'To let the amplitude become smaller',why:'In SHM the period does not depend on the amplitude, and the timing should start once the oscillations are steady.'}],
    explain:'The uncertainty in starting and stopping the stopwatch is about the same for any time measured, so timing 10 oscillations makes the percentage uncertainty in T ten times smaller. Divide the time by 10.'},
  {title:'Why T²?',q:'Why plot T² against m, rather than T against m?',
    options:[{text:'T² = [[4π²|k]] × m, so the graph is a straight line through the origin, with gradient [[4π²|k]]',correct:true},
      {text:'T against m is a straight line too, but T² gives bigger numbers',why:'T against m is a curve, because T is proportional to √m. Squaring T gives a straight line.'},
      {text:'To make the uncertainties smaller',why:'Squaring T doubles its percentage uncertainty. The reason is to get a straight line whose gradient gives k.'},
      {text:'Because k is proportional to T²',why:'For one spring k is constant. Squaring '+TS+' gives T² = [[4π²|k]] × m, which has the form y = mx.'}],
    explain:'Squaring T = 2π√([[m|k]]) gives T² = [[4π²|k]] × m. Compared with y = mx, a graph of T² against m is a straight line through the origin, and k = [[4π²|gradient]].'},
  {title:'On the Moon',q:'Compare the gradient of T² against l for the <b>Moon pendulum</b> with the one on Earth. The Moon’s g is about one sixth of Earth’s. The Moon’s gradient is:',
    options:[{text:'about six times as big',correct:true},
      {text:'about six times as small',why:'The gradient is [[4π²|g]]: a smaller g gives a bigger gradient (each swing takes longer).'},
      {text:'about √6 times as big',why:'That is how much longer the period is. The graph plots T², so the gradient is six times as big.'},
      {text:'the same, as the lengths are the same',why:'The gradient [[4π²|g]] depends on g, so it changes on the Moon.'}],
    explain:'T² = [[4π²|g]] × l, so the gradient is [[4π²|g]]. With g about six times smaller, the gradient is about six times bigger: about 24 s² m⁻¹ instead of about 4.0 s² m⁻¹.'}
]);

/* ================= 5. ENERGY (frame ?graph=et) ================= */
exploreFrameQ('energy','Energy against time','Press <b>Play</b>. Watch the kinetic and potential energy swap over while the total stays the same. Switch the graph to <b>Energy against x</b> too. Use the animation to answer the questions below.',
  ANIM,'graph=et'+LQ,'Simple harmonic motion animation: kinetic, potential and total energy against time','simple harmonic motion');
quickCheck('energy','What the energy graphs show',[
  {title:'A quarter of a period',q:'The mass is released from rest at maximum displacement at t = 0. What is the energy a quarter of a period later?',
    options:[{text:'All kinetic energy',correct:true},
      {text:'All potential energy',why:'That is at t = 0 and again half a period later. A quarter of a period after release the mass is passing the equilibrium position.'},
      {text:'Half kinetic and half potential',why:'Eₖ and E<sub>p</sub> are equal partway between, not at T/4. Pause the animation at a quarter of a period and read them.'},
      {text:'Zero: the mass has stopped',why:'The mass stops at the extremes. At T/4 it is moving fastest.'}],
    explain:'From t = 0 to [[T|4]], the potential energy is transferred to kinetic energy. At [[T|4]] the mass passes the equilibrium position: the displacement is zero, so all the energy is kinetic.'},
  {title:'Equal shares',q:'How many times in each period are the kinetic energy and the potential energy equal?',
    options:[{text:'Four',correct:true},
      {text:'Two',why:'The lines cross twice in every half period. Count the crossings over a whole period.'},
      {text:'One',why:'Count the crossings of the two lines over one whole period.'},
      {text:'Never: one is always bigger',why:'The lines cross each time the displacement is [[1|√2]] of the amplitude, on either side, going out and coming back.'}],
    explain:'The energy changes from potential to kinetic and back twice in each period, and the lines cross on every change: four times per period, at x = ±[['+AM+'|√2]].'},
  {title:'A flat line',q:'Why does the total energy line stay flat?',
    options:[{text:'There are no resistive forces, so no energy is dissipated',correct:true},
      {text:'The spring obeys Hooke’s law',why:'Hooke’s law is why the motion is simple harmonic. The total stays constant because no work is done against resistive forces.'},
      {text:'The speed of the mass is constant',why:'The speed changes all the time: it is greatest at the equilibrium position.'},
      {text:'The potential energy is constant',why:'The potential energy changes all the time; it is the sum, Eₖ + E<sub>p</sub>, that is constant.'}],
    explain:'With no damping, no work is done against resistive forces, so energy is only transferred between kinetic and potential: the total energy stays constant. Choose <b>Light</b> damping to see it fall.'}
]);
animCalc('energy',HLT+'Read the energy','Set the spring to 200 g, '+KN+' 20 N m⁻¹. Give answers in mJ.'+(IB?' HL only.':''),[
  {q:'Read the total energy with amplitude 30 mm. Predict the total energy with amplitude 15 mm, then set it and check.',unit:'mJ',answer:2.25,
    hints:[(IB?'E<sub>T</sub> = ½mω²x₀²':'The total energy equals the maximum kinetic energy, ½m(Aω)²')+': it is proportional to the amplitude squared.','Half the amplitude gives ([[1|2]])² = [[1|4]] of the energy.'],
    working:wk(['E at 30 mm = 9.00 mJ','E at 15 mm = ?'],['E ∝ '+AM+'²','E = 9.00 × ([[15|30]])²','E = 9.00 × [[1|4]]','E = 2.25 mJ'])},
  {q:'Set the amplitude back to 30 mm. Calculate the kinetic energy when the displacement is 15 mm, then pause the animation there to check.',unit:'mJ',answer:6.75,
    hints:[IB?'E<sub>p</sub> = ½mω²x², so at half the amplitude E<sub>p</sub> = [[1|4]]E<sub>T</sub>.':'The potential energy at x is ½kx², so at half the amplitude it is a quarter of the total.','Eₖ = total energy − E<sub>p</sub>.'],
    working:wk(['total energy = 9.00 mJ','x = 15 mm = [['+AM+'|2]]','Eₖ = ?'],['E<sub>p</sub> = [[1|4]] × 9.00','E<sub>p</sub> = 2.25 mJ','Eₖ = 9.00 − 2.25','Eₖ = 6.75 mJ'])}
]);

/* ================= 6. CALCULATIONS: every equation, two generated questions each ================= */
// T = 1/f = 2π/ω. Q1: T (or f) from ω. Q2: ω from a period in ms.
const om_q1=rnd=>{
  const c=calcPick(rnd,['a buoy bobbing on a swell','a hovering drone bobbing in gusty wind','a bungee jumper bouncing at the bottom of her jump','a Mars rover’s whip antenna']);
  const w=calcPick(rnd,[1.8,2.6,3.5,4.2,5.6]),fq=rnd()<0.5,T=R4(2*Math.PI/w),f=R3(w/(2*Math.PI));
  return fq?{q:'The angular frequency of '+c+' is '+w.toFixed(1)+' rad s⁻¹. Calculate its frequency.',unit:'Hz',answer:f,hints:['ω = 2πf, so f = [[ω|2π]].'],
      working:wk(['ω = '+w.toFixed(1)+' rad s⁻¹','f = ?'],['ω = 2πf',w.toFixed(1)+' = 2π × f','f = [['+w.toFixed(1)+'|2π]]','f = '+c3(f)+' Hz'])}
    :{q:'The angular frequency of '+c+' is '+w.toFixed(1)+' rad s⁻¹. Calculate its period.',unit:'s',answer:R3(T),hints:['T = [[2π|ω]].'],
      working:wk(['ω = '+w.toFixed(1)+' rad s⁻¹','T = ?'],['T = [[2π|ω]]','T = [[2π|'+w.toFixed(1)+']]','T = '+c3(T)+' s'])};
};
const om_q2=rnd=>{
  const c=calcPick(rnd,['The cone of a loudspeaker','The prong of a tuning fork','The wing of a hovering insect','The tip of an electric toothbrush']);
  const Tms=calcPick(rnd,[2.5,4.0,5.0,8.0,12.5]),T=Tms/1000,w=R3(2*Math.PI/T);
  return {q:c+' oscillates with a period of '+Tms.toFixed(1)+' ms. Calculate its angular frequency.',unit:'rad s⁻¹',answer:w,
    hints:['Put the period in seconds: 1 ms = 10⁻³ s.','ω = [[2π|T]].'],
    working:wk(['T = '+Tms.toFixed(1)+' ms = '+calcNum(T)+' s','ω = ?'],['ω = [[2π|T]]','ω = [[2π|'+calcNum(T)+']]','ω = '+c3(w)+' rad s⁻¹'])};
};
// a = −ω²x. Q1: IB T from a at x; IAL f from a_max and A. Q2: a_max from a count per minute and the distance between the extremes.
const ac_q1=rnd=>{
  if(IB){
    const c=calcPick(rnd,['the tip of a robot’s vibrating gripper','a small sensor on a spring inside a space probe','the cone of a loudspeaker']);
    const x=calcPick(rnd,[1.5,2.0,2.5,3.0,4.0]),a=calcPick(rnd,[3.6,4.8,6.2,7.5,9.0]),xm=x/100,w2=R4(a/xm),w=R4(Math.sqrt(a/xm)),T=R3(2*Math.PI/w);
    return {q:'When '+c+' is '+x.toFixed(1)+' cm from its equilibrium position, its acceleration is '+a.toFixed(1)+' m s⁻² towards the equilibrium position. Calculate the period of its simple harmonic motion.',unit:'s',answer:T,
      hints:['a = −ω²x: the minus sign only gives the direction, so use ω² = [[a|x]] with x in metres.','Then T = [[2π|ω]].'],
      working:wk(['x = '+x.toFixed(1)+' cm = '+calcNum(xm)+' m','a = '+a.toFixed(1)+' m s⁻²','T = ?'],
        ['a = −ω²x',a.toFixed(1)+' = ω² × '+calcNum(xm),'ω² = [['+a.toFixed(1)+'|'+calcNum(xm)+']]','ω² = '+c4(w2)+' s⁻²','ω = '+c4(w)+' rad s⁻¹','T = [[2π|ω]]','T = [[2π|'+c4(w)+']]','T = '+c3(T)+' s'])};
  }
  const c=calcPick(rnd,['A bungee jumper bouncing at the bottom of her jump','A ship’s deck rising and falling on a swell','A deep-sea diver’s marker buoy bobbing on a swell']);
  const A=calcPick(rnd,[0.40,0.65,0.80,1.2]),a=calcPick(rnd,[2.5,3.8,5.0,6.4]),w2=R4(a/A),w=R4(Math.sqrt(a/A)),f=R3(w/(2*Math.PI));
  return {q:c+' oscillates with simple harmonic motion of amplitude '+g2(A)+' m. Its maximum acceleration is '+g2(a)+' m s⁻². Calculate the frequency.',unit:'Hz',answer:f,
    hints:['a = −ω²x: the acceleration is greatest at x = A, so a<sub>max</sub> = Aω².','f = [[ω|2π]].'],
    working:wk(['A = '+g2(A)+' m','a<sub>max</sub> = '+g2(a)+' m s⁻²','f = ?'],
      ['a = −ω²x',g2(a)+' = ω² × '+g2(A),'ω² = [['+g2(a)+'|'+g2(A)+']]','ω² = '+c4(w2)+' s⁻²','ω = '+c4(w)+' rad s⁻¹','ω = 2πf','f = [['+c4(w)+'|2π]]','f = '+c3(f)+' Hz'])};
};
const ac_q2=rnd=>{
  const c=calcPick(rnd,['The head of a massage gun','The needle of a sewing machine','The blade of an electric jigsaw','The tip of an electric toothbrush']);
  const n=calcPick(rnd,[1800,2400,3000,3600]),Amm=calcPick(rnd,[2.5,4.0,6.0,8.0]),f=n/60,w=R4(2*Math.PI*f),a=R3(Amm/1000*w*w);
  return {q:c+' moves with simple harmonic motion, making '+calcNum(n)+' oscillations per minute. The distance between its extreme positions is '+calcNum(2*Amm)+' mm. Calculate its maximum acceleration.',unit:'m s⁻²',answer:a,
    hints:['The amplitude is half the distance between the extreme positions; put it in metres.','f = [[oscillations|time in s]]; ω = 2πf; a<sub>max</sub> = ω²'+AM+'.'],
    working:wk([calcNum(n)+' oscillations in 60 s',AM+' = [['+calcNum(2*Amm)+'|2]] mm = '+calcNum(Amm/1000)+' m','a<sub>max</sub> = ?'],
      ['f = [['+calcNum(n)+'|60 s]]','f = '+calcNum(f)+' Hz','ω = 2πf','ω = 2π × '+calcNum(f),'ω = '+c4(w)+' rad s⁻¹','a = −ω²x','a<sub>max</sub> = ω²'+AM,'a<sub>max</sub> = '+c4(w)+'² × '+calcNum(Amm/1000),'a<sub>max</sub> = '+c3(a)+' m s⁻²'])};
};
// Displacement against time. IB HL: x = x₀ sin(ωt + ϕ); IAL: x = A cos ωt. Q1: x at t, released from +amplitude. Q2: the first time x reaches a value.
const xt_q1=rnd=>{
  const T=calcPick(rnd,[0.80,1.2,1.6,2.0]),x0=calcPick(rnd,[3.0,4.0,5.0]),t=calcPick(rnd,[0.15,0.25,0.35]),w=R4(2*Math.PI/T);
  if(IB){const ph=R4(w*t+Math.PI/2),x=R3(x0*Math.sin(ph));
    return {q:HLB+' A trolley between two springs is pulled '+x0.toFixed(1)+' cm to the right and let go from rest at t = 0. It oscillates with period '+g2(T)+' s. Calculate its displacement at t = '+t.toFixed(2)+' s, in cm (to the right is positive).',unit:'cm',answer:x,
      hints:['x = x₀ sin (ωt + ϕ). It starts at x = +x₀, so ϕ = [[π|2]] rad.','Work in radians: ω = [[2π|T]].'],
      working:wk(['x₀ = '+x0.toFixed(1)+' cm','T = '+g2(T)+' s','t = '+t.toFixed(2)+' s','x = ?'],
        ['ω = [[2π|T]]','ω = [[2π|'+g2(T)+']]','ω = '+c4(w)+' rad s⁻¹','x = x₀ sin (ωt + ϕ), with ϕ = [[π|2]]','x = '+x0.toFixed(1)+' × sin ('+c4(w)+' × '+t.toFixed(2)+' + [[π|2]])','x = '+x0.toFixed(1)+' × sin '+c4(ph),'x = '+c3(x)+' cm'])};}
  const wt=R4(w*t),x=R3(x0*Math.cos(wt));
  return {q:'A trolley between two springs is pulled '+x0.toFixed(1)+' cm to the right and released from rest at t = 0. It oscillates with period '+g2(T)+' s. Calculate its displacement at t = '+t.toFixed(2)+' s, in cm (to the right is positive).',unit:'cm',answer:x,
    hints:['It starts at x = A, so x = A cos ωt.','ω = [[2π|T]]; ωt is in radians.'],
    working:wk(['A = '+x0.toFixed(1)+' cm','T = '+g2(T)+' s','t = '+t.toFixed(2)+' s','x = ?'],
      ['ω = [[2π|T]]','ω = [[2π|'+g2(T)+']]','ω = '+c4(w)+' rad s⁻¹','x = A cos ωt','x = '+x0.toFixed(1)+' × cos ('+c4(w)+' × '+t.toFixed(2)+')','x = '+x0.toFixed(1)+' × cos '+c4(wt),'x = '+c3(x)+' cm'])};
};
const xt_q2=rnd=>{
  const c=calcPick(rnd,['A buoy','A drone hovering in gusty wind','A sensor on a spring mount']);
  const T=calcPick(rnd,[1.6,2.0,2.4,3.0]),x0=calcPick(rnd,[4.0,5.0,6.0,8.0]),x=R3(x0*calcPick(rnd,[0.4,0.5,0.6,0.75])),w=R4(2*Math.PI/T);
  if(IB){const an=R4(Math.asin(x/x0)),t=R3(an/w);
    return {q:HLB+' '+c+' moves with simple harmonic motion of amplitude '+x0.toFixed(1)+' cm and period '+g2(T)+' s. At t = 0 it passes through the equilibrium position, moving in the positive direction. Calculate the time when its displacement first reaches '+calcNum(x)+' cm.',unit:'s',answer:t,
      hints:['It starts at x = 0 moving in the positive direction, so ϕ = 0 and x = x₀ sin ωt.','sin ωt = [[x|x₀]]: use sin⁻¹ in radians, then divide by ω.'],
      working:wk(['x₀ = '+x0.toFixed(1)+' cm','T = '+g2(T)+' s','x = '+calcNum(x)+' cm','t = ?'],
        ['ω = [[2π|T]]','ω = '+c4(w)+' rad s⁻¹','x = x₀ sin ωt',calcNum(x)+' = '+x0.toFixed(1)+' × sin ωt','sin ωt = [['+calcNum(x)+'|'+x0.toFixed(1)+']]','ωt = '+c4(an)+' rad','t = [['+c4(an)+'|'+c4(w)+']]','t = '+c3(t)+' s'])};}
  const an=R4(Math.acos(x/x0)),t=R3(an/w);
  return {q:c+' is pulled '+x0.toFixed(1)+' cm from its equilibrium position and released at t = 0. It moves with simple harmonic motion of period '+g2(T)+' s. Calculate the time when its displacement first falls to '+calcNum(x)+' cm.',unit:'s',answer:t,
    hints:['It starts at x = A, so x = A cos ωt.','cos ωt = [[x|A]]: use cos⁻¹ in radians, then divide by ω.'],
    working:wk(['A = '+x0.toFixed(1)+' cm','T = '+g2(T)+' s','x = '+calcNum(x)+' cm','t = ?'],
      ['ω = [[2π|T]]','ω = '+c4(w)+' rad s⁻¹','x = A cos ωt',calcNum(x)+' = '+x0.toFixed(1)+' × cos ωt','cos ωt = [['+calcNum(x)+'|'+x0.toFixed(1)+']]','ωt = '+c4(an)+' rad','t = [['+c4(an)+'|'+c4(w)+']]','t = '+c3(t)+' s'])};
};
// Velocity. IB HL: v = ±ω√(x₀² − x²): v at x, then x for a speed. IAL: v = −Aω sin ωt: A from v_max, then the speed at time t.
const vx_q1=rnd=>{
  if(IB){
    const c=calcPick(rnd,['A mass on a spring','A buoy bobbing on calm waves','A sensor on a spring mount in a space probe']);
    const f=calcPick(rnd,[1.5,2.0,2.4,3.2]),x0=calcPick(rnd,[4.0,5.0,6.0,8.0]),x=calcPick(rnd,[1.5,2.5,3.0]),w=R4(2*Math.PI*f),r=R4(Math.sqrt((x0/100)**2-(x/100)**2)),sp=R3(w*r);
    return {q:HLB+' '+c+' oscillates with simple harmonic motion of frequency '+f.toFixed(1)+' Hz and amplitude '+x0.toFixed(1)+' cm. Calculate its speed when its displacement is '+x.toFixed(1)+' cm.',unit:'m s⁻¹',answer:sp,
      hints:['v = ±ω√(x₀² − x²), with ω = 2πf and the distances in metres.'],
      working:wk(['f = '+f.toFixed(1)+' Hz','x₀ = '+x0.toFixed(1)+' cm = '+calcNum(x0/100)+' m','x = '+x.toFixed(1)+' cm = '+calcNum(x/100)+' m','v = ?'],
        ['ω = 2πf','ω = 2π × '+f.toFixed(1),'ω = '+c4(w)+' rad s⁻¹','v = ±ω'+RT('x₀² − x²'),'v = '+c4(w)+' × '+RT(calcNum(x0/100)+'² − '+calcNum(x/100)+'²'),'v = '+c4(w)+' × '+c4(r),'v = '+c3(sp)+' m s⁻¹'])};
  }
  const c=calcPick(rnd,['The wing tip of a hummingbird','The cone of a small loudspeaker','The prong of a tuning fork','The tip of a drone’s vibrating rotor arm']);
  const f=calcPick(rnd,[40,55,64,75,120]),v=calcPick(rnd,[0.85,1.2,1.6,2.4]),w=R4(2*Math.PI*f),A=R3(v/w*1000);
  return {q:c+' moves with simple harmonic motion at '+f+' Hz. Its maximum speed is '+g2(v)+' m s⁻¹. Calculate the amplitude, in mm.',unit:'mm',answer:A,
    hints:['v = −Aω sin ωt, and the speed is a maximum when sin ωt = ±1, so v<sub>max</sub> = Aω.','ω = 2πf.'],
    working:wk(['f = '+f+' Hz','v<sub>max</sub> = '+g2(v)+' m s⁻¹','A = ?'],
      ['ω = 2πf','ω = 2π × '+f,'ω = '+c4(w)+' rad s⁻¹','v<sub>max</sub> = Aω',g2(v)+' = A × '+c4(w),'A = [['+g2(v)+'|'+c4(w)+']]','A = '+c3(A/1000)+' m','A = '+c3(A)+' mm'])};
};
const vx_q2=rnd=>{
  if(IB){
    const T=calcPick(rnd,[0.50,0.80,1.2]),x0=calcPick(rnd,[5.0,6.0,8.0]),fr2=calcPick(rnd,[0.4,0.5,0.6,0.8]),w=R4(2*Math.PI/T),vm=R4(w*x0/100),v=R3(vm*fr2),x=R3(Math.sqrt((x0/100)**2-(v/w)**2)*100);
    return {q:HLB+' A robot’s camera oscillates on its spring mount with amplitude '+x0.toFixed(1)+' cm and period '+g2(T)+' s. Calculate the size of its displacement when its speed is '+calcNum(v)+' m s⁻¹, in cm.',unit:'cm',answer:x,
      hints:['v = ω√(x₀² − x²): square both sides, then make x² the subject.','x² = x₀² − [[v²|ω²]], in metres.'],
      working:wk(['x₀ = '+x0.toFixed(1)+' cm = '+calcNum(x0/100)+' m','T = '+g2(T)+' s','v = '+calcNum(v)+' m s⁻¹','x = ?'],
        ['ω = [[2π|T]]','ω = '+c4(w)+' rad s⁻¹','v = ω'+RT('x₀² − x²'),'v² = ω²(x₀² − x²)','x² = x₀² − [[v²|ω²]]','x² = '+calcNum(x0/100)+'² − [['+calcNum(v)+'²|'+c4(w)+'²]]','x = '+c4(x/100)+' m','x = '+c3(x)+' cm'])};
  }
  const c=calcPick(rnd,['A spacecraft’s docking probe on its spring','A seismometer’s mass on its spring','A trolley between two springs']);
  const A=calcPick(rnd,[3.0,4.0,5.0]),T=calcPick(rnd,[0.80,1.2,1.6]),t=calcPick(rnd,[0.10,0.15,0.20]),w=R4(2*Math.PI/T),wt=R4(w*t),vv=R4(-A/100*w*Math.sin(wt)),sp=R3(Math.abs(vv));
  return {q:c+' is pulled '+A.toFixed(1)+' cm from its equilibrium position and released at t = 0. It oscillates with period '+g2(T)+' s. Calculate its speed at t = '+t.toFixed(2)+' s.',unit:'m s⁻¹',answer:sp,
    hints:['It starts at x = A, so x = A cos ωt and v = −Aω sin ωt.','ωt is in radians: set your calculator to radians.'],
    working:wk(['A = '+A.toFixed(1)+' cm = '+calcNum(A/100)+' m','T = '+g2(T)+' s','t = '+t.toFixed(2)+' s','v = ?'],
      ['ω = [[2π|T]]','ω = [[2π|'+g2(T)+']]','ω = '+c4(w)+' rad s⁻¹','v = −Aω sin ωt','v = −'+calcNum(A/100)+' × '+c4(w)+' × sin ('+c4(w)+' × '+t.toFixed(2)+')','v = −'+calcNum(A/100)+' × '+c4(w)+' × sin '+c4(wt),'v = '+c4(vv)+' m s⁻¹','speed = '+c3(sp)+' m s⁻¹'])};
};
// T = 2π√(m/k). Q1: k from m and timed oscillations, or m from k and f. Q2: k from a static extension then f, or a sample's mass from a change of period.
const sp_q1=rnd=>{
  if(rnd()<0.5){
    const c=calcPick(rnd,[['a camera on a drone’s spring mount',0.45],['a sample tray on a Mars rover’s springs',0.60],['an instrument on a spring inside a deep-sea probe',0.75],['a trolley joined between two springs',0.25]]);
    const n=20,t=calcPick(rnd,[8.4,9.6,11.0,12.6]),T=R4(t/n),k=R3(4*Math.PI**2*c[1]/T**2);
    return {q:'The mass of '+c[0]+' is '+g2(c[1])+' kg. Displaced and let go, it makes '+n+' oscillations in '+t.toFixed(1)+' s. Calculate the '+KN+' of the spring.',unit:'N m⁻¹',answer:k,
      hints:['T = [[time|number of oscillations]].','Square both sides of '+TS+', then make k the subject.'],
      working:wk(['m = '+g2(c[1])+' kg',n+' oscillations in '+t.toFixed(1)+' s','k = ?'],
        ['T = [['+t.toFixed(1)+'|'+n+']]','T = '+c4(T)+' s',TS,'T² = [[4π²m|k]]','k = [[4π²m|T²]]','k = [[4π² × '+g2(c[1])+'|'+c4(T)+'²]]','k = '+c3(k)+' N m⁻¹'])};
  }
  const c=calcPick(rnd,['A Mars rover’s instrument platform','A robot’s camera mount','A drone’s battery pack, held on a spring mount,']);
  const k=calcPick(rnd,[450,620,850,1200]),f=calcPick(rnd,[3.5,4.6,5.2,6.0]),T=R4(1/f),m=R3(k*T*T/(4*Math.PI**2));
  return {q:c+' rests on a spring of '+KN+' '+k+' N m⁻¹. It oscillates at '+f.toFixed(1)+' Hz. Calculate its mass.',unit:'kg',answer:m,
    hints:['T = [[1|f]].','Square both sides of '+TS+', then make m the subject.'],
    working:wk(['k = '+k+' N m⁻¹','f = '+f.toFixed(1)+' Hz','m = ?'],
      ['T = [[1|f]]','T = [[1|'+f.toFixed(1)+']]','T = '+c4(T)+' s',TS,'T² = [[4π²m|k]]','m = [[kT²|4π²]]','m = [['+k+' × '+c4(T)+'²|4π²]]','m = '+c3(m)+' kg'])};
};
const sp_q2=rnd=>{
  if(rnd()<0.5){
    const m=calcPick(rnd,[0.15,0.25,0.30,0.40]),dx=calcPick(rnd,[4.0,5.5,6.0,8.0]),k=R4(m*G/(dx/100)),f=R3(Math.sqrt(k/m)/(2*Math.PI));
    return {q:'A '+calcNum(m*1000)+' g mass hangs from a spring, which stretches by '+dx.toFixed(1)+' cm. The mass is pulled down a little and released. Calculate the frequency of its oscillations. (g = '+GS+' N kg⁻¹)',unit:'Hz',answer:f,
      hints:['At rest, the spring’s force balances the weight: k = [[mg|Δx]], with Δx in metres and m in kg.','f = [[1|T]], with '+TS+'.'],
      working:wk(['m = '+calcNum(m*1000)+' g = '+g2(m)+' kg','Δx = '+dx.toFixed(1)+' cm = '+calcNum(dx/100)+' m','f = ?'],
        ['F = kΔx','mg = kΔx','k = [['+g2(m)+' × '+GS+'|'+calcNum(dx/100)+']]','k = '+c4(k)+' N m⁻¹',TS,'T = 2π'+RT(fr(g2(m),c4(k))),'T = '+c4(2*Math.PI*Math.sqrt(m/k))+' s','f = [[1|T]]','f = '+c3(f)+' Hz'])};
  }
  const m1=calcPick(rnd,[0.20,0.30,0.50]),T1=calcPick(rnd,[0.42,0.55,0.68]),T2=R3(T1*calcPick(rnd,[1.15,1.25,1.4])),k=R4(4*Math.PI**2*m1/T1**2),m2=R4(k*T2**2/(4*Math.PI**2)),dm=R3(m2-m1);
  return {q:'A '+g2(m1)+' kg mass on a spring oscillates with period '+g2(T1)+' s. A space probe’s sample is added to the mass, and the period becomes '+calcNum(T2)+' s. Calculate the mass of the sample.',unit:'kg',answer:dm,
    hints:['Find k from the first period: k = [[4π²m|T²]].','Then the total mass from the second period: m = [[kT²|4π²]]. Subtract the first mass.'],
    working:wk(['m₁ = '+g2(m1)+' kg','T₁ = '+g2(T1)+' s','T₂ = '+calcNum(T2)+' s','sample mass = ?'],
      [TS,'k = [[4π²m₁|T₁²]]','k = [[4π² × '+g2(m1)+'|'+g2(T1)+'²]]','k = '+c4(k)+' N m⁻¹','m₂ = [[kT₂²|4π²]]','m₂ = [['+c4(k)+' × '+calcNum(T2)+'²|4π²]]','m₂ = '+c4(m2)+' kg','sample = m₂ − m₁','sample = '+c3(dm)+' kg'])};
};
// T = 2π√(l/g). Q1: l from timed swings. Q2: the swings in a minute on Mars, or l from the time between the extremes (half a period).
const pe_q1=rnd=>{
  const nm=calcPick(rnd,['Kenji','Priya','Sofia','Arif','Mei','Lars']),n=20,t=calcPick(rnd,[30.2,36.4,40.8,44.6]),T=R4(t/n),l=R3(G*T*T/(4*Math.PI**2));
  return {q:nm+' times '+n+' oscillations of a simple pendulum: '+t.toFixed(1)+' s. Calculate the length of the pendulum. (g = '+GS+' N kg⁻¹)',unit:'m',answer:l,
    hints:['T = [[time|number of oscillations]].','Square both sides of '+TP+', then make l the subject.'],
    working:wk([n+' oscillations in '+t.toFixed(1)+' s','g = '+GS+' N kg⁻¹','l = ?'],
      ['T = [['+t.toFixed(1)+'|'+n+']]','T = '+c4(T)+' s',TP,'T² = [[4π²l|g]]','l = [[gT²|4π²]]','l = [['+GS+' × '+c4(T)+'²|4π²]]','l = '+c3(l)+' m'])};
};
const pe_q2=rnd=>{
  if(rnd()<0.5){
    const gm=IB?3.7:3.71,lc=calcPick(rnd,[45,60,85,120]),T=R4(2*Math.PI*Math.sqrt(lc/100/gm)),n=R3(60/T);
    return {q:'A Mars rover carries a simple pendulum '+lc+' cm long, to measure g on Mars (g = '+gm+' N kg⁻¹). How many complete oscillations does it make in one minute?',unit:'',answer:n,
      hints:['Put l in metres, then use '+TP+' with Mars’s g.','Oscillations in a minute = [[60 s|T]].'],
      working:wk(['l = '+lc+' cm = '+calcNum(lc/100)+' m','g = '+gm+' N kg⁻¹','oscillations in 60 s = ?'],
        [TP,'T = 2π'+RT(fr(calcNum(lc/100),String(gm))),'T = '+c4(T)+' s','number = [[60|'+c4(T)+']]','number = '+c3(n)])};
  }
  const th=calcPick(rnd,[0.85,1.25,1.60,2.40]),T=R4(2*th),l=R3(G*T*T/(4*Math.PI**2));
  return {q:'The bob of a simple pendulum in a museum takes '+th.toFixed(2)+' s to swing from one extreme position to the other. Calculate the length of the pendulum. (g = '+GS+' N kg⁻¹)',unit:'m',answer:l,
    hints:['From one extreme to the other is half an oscillation, so T = 2 × '+th.toFixed(2)+' s.','l = [[gT²|4π²]].'],
    working:wk(['half a period = '+th.toFixed(2)+' s','g = '+GS+' N kg⁻¹','l = ?'],
      ['T = 2 × '+th.toFixed(2),'T = '+c4(T)+' s',TP,'T² = [[4π²l|g]]','l = [[gT²|4π²]]','l = [['+GS+' × '+c4(T)+'²|4π²]]','l = '+c3(l)+' m'])};
};
// Energy. IB HL: E_T = ½mω²x₀²: x₀ from E_T, then Eₖ at x or where Eₖ = Eₚ. IAL: T from Eₖ,max, then Eₖ,max from a static extension or the speed at x.
const en_q1=rnd=>{
  if(IB){
    const m=calcPick(rnd,[0.25,0.40,0.80,1.5]),f=calcPick(rnd,[1.2,2.5,3.0,4.0]),E=calcPick(rnd,[0.020,0.045,0.080,0.15]),w=R4(2*Math.PI*f),x0=R3(Math.sqrt(2*E/(m*w*w))*100);
    return {q:HLB+' A '+g2(m)+' kg mass oscillates with simple harmonic motion at '+f.toFixed(1)+' Hz. Its total energy is '+g2(E)+' J. Calculate its amplitude, in cm.',unit:'cm',answer:x0,
      hints:['E<sub>T</sub> = ½mω²x₀², with ω = 2πf.','Make x₀² the subject, then take the square root.'],
      working:wk(['m = '+g2(m)+' kg','f = '+f.toFixed(1)+' Hz','E<sub>T</sub> = '+g2(E)+' J','x₀ = ?'],
        ['ω = 2πf','ω = 2π × '+f.toFixed(1),'ω = '+c4(w)+' rad s⁻¹','E<sub>T</sub> = ½mω²x₀²',g2(E)+' = ½ × '+g2(m)+' × '+c4(w)+'² × x₀²','x₀² = [[2 × '+g2(E)+'|'+g2(m)+' × '+c4(w)+'²]]','x₀ = '+c4(x0/100)+' m','x₀ = '+c3(x0)+' cm'])};
  }
  const m=calcPick(rnd,[0.20,0.35,0.50,0.80]),A=calcPick(rnd,[2.0,3.0,4.0,5.0]),E=calcPick(rnd,[0.0060,0.012,0.018,0.025]),v=R4(Math.sqrt(2*E/m)),w=R4(v/(A/100)),T=R3(2*Math.PI/w);
  const c=calcPick(rnd,['A pendulum bob','A trolley between two springs','A robot arm’s gripper on a spring']);
  return {q:c+' of mass '+g2(m)+' kg oscillates with simple harmonic motion of amplitude '+A.toFixed(1)+' cm. Its maximum kinetic energy is '+g2(E)+' J. Calculate the period.',unit:'s',answer:T,
    hints:['The kinetic energy is a maximum at the equilibrium position, where v = v<sub>max</sub>: Eₖ = ½mv².','v<sub>max</sub> = Aω, then T = [[2π|ω]].'],
    working:wk(['m = '+g2(m)+' kg','A = '+A.toFixed(1)+' cm = '+calcNum(A/100)+' m','Eₖ = '+g2(E)+' J','T = ?'],
      ['Eₖ = ½mv²',g2(E)+' = ½ × '+g2(m)+' × v²','v = '+RT(fr('2 × '+g2(E),g2(m))),'v<sub>max</sub> = '+c4(v)+' m s⁻¹','v<sub>max</sub> = Aω',c4(v)+' = '+calcNum(A/100)+' × ω','ω = '+c4(w)+' rad s⁻¹','T = [[2π|ω]]','T = '+c3(T)+' s'])};
};
const en_q2=rnd=>{
  const v=rnd();
  if(IB){
    if(v<0.5){
      const m=calcPick(rnd,[0.30,0.50,0.75]),f=calcPick(rnd,[1.5,2.0,2.5]),x0=calcPick(rnd,[4.0,5.0,6.0]),x=calcPick(rnd,[1.5,2.0,3.0]),w=R4(2*Math.PI*f),ET=R4(0.5*m*w*w*(x0/100)**2),EP=R4(0.5*m*w*w*(x/100)**2),EK=R3(ET-EP);
      return {q:HLB+' A '+g2(m)+' kg mass on a spring oscillates at '+f.toFixed(1)+' Hz with amplitude '+x0.toFixed(1)+' cm. Calculate its kinetic energy when its displacement is '+x.toFixed(1)+' cm.',unit:'J',answer:EK,
        hints:['E<sub>T</sub> = ½mω²x₀² and E<sub>p</sub> = ½mω²x².','Eₖ = E<sub>T</sub> − E<sub>p</sub>.'],
        working:wk(['m = '+g2(m)+' kg','f = '+f.toFixed(1)+' Hz','x₀ = '+calcNum(x0/100)+' m','x = '+calcNum(x/100)+' m','Eₖ = ?'],
          ['ω = 2πf','ω = '+c4(w)+' rad s⁻¹','E<sub>T</sub> = ½mω²x₀²','E<sub>T</sub> = ½ × '+g2(m)+' × '+c4(w)+'² × '+calcNum(x0/100)+'²','E<sub>T</sub> = '+c4(ET)+' J','E<sub>p</sub> = ½mω²x²','E<sub>p</sub> = '+c4(EP)+' J','Eₖ = E<sub>T</sub> − E<sub>p</sub>','Eₖ = '+c3(EK)+' J'])};
    }
    const x0=calcPick(rnd,[4.0,5.0,6.0,8.0]),x=R3(x0/Math.SQRT2);
    return {q:HLB+' A robot’s camera oscillates on its spring mount with amplitude '+x0.toFixed(1)+' cm. At what displacement are its kinetic energy and potential energy equal? Give the size, in cm.',unit:'cm',answer:x,
      hints:['Eₖ = E<sub>p</sub> means each is half of E<sub>T</sub>.','E<sub>p</sub> = ½mω²x² = ½ × ½mω²x₀², so x² = [[x₀²|2]].'],
      working:wk(['x₀ = '+x0.toFixed(1)+' cm','x = ?'],
        ['E<sub>p</sub> = ½E<sub>T</sub>','½mω²x² = ½ × ½mω²x₀²','x² = [[x₀²|2]]','x = [[x₀|√2]]','x = [['+x0.toFixed(1)+'|√2]]','x = '+c3(x)+' cm'])};
  }
  if(v<0.5){
    const m=calcPick(rnd,[0.20,0.25,0.40]),dx=calcPick(rnd,[12.0,15.0,18.0]),A=calcPick(rnd,[3.0,4.0,5.0]),k=R4(m*G/(dx/100)),T=R4(2*Math.PI*Math.sqrt(m/k)),w=R4(2*Math.PI/T),vm=R4(A/100*w),E=R3(0.5*m*vm*vm);
    return {q:'A '+g2(m)+' kg mass hangs at rest from a spring, which is stretched by '+dx.toFixed(1)+' cm. The mass is pulled down a further '+A.toFixed(1)+' cm and released. Calculate its maximum kinetic energy.',unit:'J',answer:E,
      hints:['k = [[mg|Δx]], using the stretch at rest.','T = 2π√(m/k), ω = [[2π|T]], v<sub>max</sub> = Aω, then Eₖ = ½mv².'],
      working:wk(['m = '+g2(m)+' kg','Δx = '+calcNum(dx/100)+' m','A = '+calcNum(A/100)+' m','Eₖ = ?'],
        ['k = [[mg|Δx]]','k = [['+g2(m)+' × '+GS+'|'+calcNum(dx/100)+']]','k = '+c4(k)+' N m⁻¹',TS,'T = '+c4(T)+' s','ω = [[2π|T]]','ω = '+c4(w)+' rad s⁻¹','v<sub>max</sub> = Aω','v<sub>max</sub> = '+calcNum(A/100)+' × '+c4(w),'v<sub>max</sub> = '+c4(vm)+' m s⁻¹','Eₖ = ½mv²','Eₖ = ½ × '+g2(m)+' × '+c4(vm)+'²','Eₖ = '+c3(E)+' J'])};
  }
  const m=calcPick(rnd,[0.40,0.50,0.60]),k=calcPick(rnd,[30,40,60]),A=calcPick(rnd,[4.0,5.0,6.0]),x=calcPick(rnd,[2.0,2.5,3.0]),E1=R4(0.5*k*(A/100)**2),E2=R4(0.5*k*(x/100)**2),sp=R3(Math.sqrt(2*(E1-E2)/m));
  return {q:'A '+g2(m)+' kg trolley oscillates between springs of combined '+KN+' '+k+' N m⁻¹, with amplitude '+A.toFixed(1)+' cm and no friction. Use conservation of energy to calculate its speed when it is '+x.toFixed(1)+' cm from the equilibrium position.',unit:'m s⁻¹',answer:sp,
    hints:['The elastic potential energy at displacement x is ½kx². At the amplitude all the energy is potential: ½kA².','½kA² = ½kx² + ½mv².'],
    working:wk(['m = '+g2(m)+' kg','k = '+k+' N m⁻¹','A = '+calcNum(A/100)+' m','x = '+calcNum(x/100)+' m','v = ?'],
      ['total energy = ½kA²','total energy = ½ × '+k+' × '+calcNum(A/100)+'²','total energy = '+c4(E1)+' J','potential energy at x = ½kx²','potential energy at x = '+c4(E2)+' J','½mv² = '+c4(E1)+' − '+c4(E2),'½mv² = '+c4(E1-E2)+' J','v = '+RT(fr('2 × '+c4(E1-E2),g2(m))),'v = '+c3(sp)+' m s⁻¹'])};
};
{
  const NP=' Give answers to 3 significant figures. Press New problems for another pair.';
  const cards=IB?[
    ['T = [[1|f]] = [[2π|ω]]','',[om_q1,om_q2]],
    ['a = −ω²x','',[ac_q1,ac_q2]],
    ['T = 2π√([[m|k]])','',[sp_q1,sp_q2]],
    ['T = 2π√([[l|g]])','g = 9.8 N kg⁻¹ on Earth.',[pe_q1,pe_q2]],
    [HLB+' x = x₀ sin (ωt + ϕ)','HL only. Angles in radians.',[xt_q1,xt_q2]],
    [HLB+' v = ±ω√(x₀² − x²)','HL only.',[vx_q1,vx_q2]],
    [HLB+' E<sub>T</sub> = ½mω²x₀²','HL only.',[en_q1,en_q2]]
  ]:[
    ['ω = 2πf = [[2π|T]]','',[om_q1,om_q2]],
    ['a = −ω²x','',[ac_q1,ac_q2]],
    ['x = A cos ωt','ωt is in radians.',[xt_q1,xt_q2]],
    ['v = −Aω sin ωt','ωt is in radians.',[vx_q1,vx_q2]],
    ['T = 2π√([[m|k]])','g = 9.81 N kg⁻¹.',[sp_q1,sp_q2]],
    ['T = 2π√([[l|g]])','g = 9.81 N kg⁻¹ on Earth.',[pe_q1,pe_q2]],
    ['Energy: Eₖ = ½mv² and conservation','g = 9.81 N kg⁻¹.',[en_q1,en_q2]]
  ];
  cards.forEach((c,i)=>calcAct('calc',c[0],(c[1]?c[1]+' ':'')+NP.trim(),[calcFix(c[2][0],61+2*i),calcFix(c[2][1],62+2*i)]));
  for(let i=0;i+1<cards.length;i+=2)pairActs('calc',0,1); // a pair leaves the list, so the next two are 0 and 1 again
}

/* ================= 7. PICK THE GRAPH (MC: graph options) ================= */
quickCheck('pickgraph','Pick the graph',[
  {title:IB?'Which shows SHM?':'Force and displacement',q:IB?'Which graph shows how the acceleration a of an object varies with its displacement x when it moves with simple harmonic motion?':'Which graph shows how the resultant force F on an object varies with its displacement x when it moves with simple harmonic motion?',
    options:[{text:ska(u=>-u,IB?'a':'F'),correct:true},
      {text:ska(u=>u,IB?'a':'F'),why:'A positive gradient means '+(IB?'the acceleration':'the force')+' is in the same direction as the displacement, away from the equilibrium position.'},
      {text:ska(u=>0.35-0.65*u,IB?'a':'F'),why:'The line must pass through the origin: at the equilibrium position the '+(IB?'acceleration':'force')+' is zero.'},
      {text:ska(u=>-u*Math.abs(u),IB?'a':'F'),why:'A curve means '+(IB?'a':'F')+' is not proportional to x. For SHM it is a straight line.'}],
    explain:(IB?'a = −ω²x':'F = −kx')+': a straight line through the origin with a negative gradient. '+(IB?'The acceleration':'The force')+' is proportional to the displacement and in the opposite direction to it.'},
  {title:'From displacement',ctx:'The displacement–time graph:'+sk(C,'x',0,'sk sk-in'),q:'Which graph shows the velocity against time?',
    options:[{text:sk(t=>-S(t),'v'),correct:true},
      {text:sk(S,'v'),why:'The sign is the wrong way round: just after t = 0 the displacement is falling, so the gradient, the velocity, is negative.'},
      {text:sk(C,'v'),why:'That has the shape of the displacement graph. The velocity is the gradient of the displacement–time graph, which is zero where the displacement is a maximum.'},
      {text:sk(t=>-C(t),'v'),why:'That is the shape of the acceleration graph, a = −ω²x, not the velocity.'}],
    explain:'Velocity is the gradient of the displacement–time graph. At t = 0 the displacement is a maximum, so the gradient is zero; then the displacement falls, so the velocity is negative. Same period, a quarter of a cycle out of step.'},
  {title:'From velocity',ctx:'The velocity–time graph:'+sk(S,'v',0,'sk sk-in'),q:'Which graph shows the acceleration against time?',
    options:[{text:sk(C,'a'),correct:true},
      {text:sk(t=>-C(t),'a'),why:'Acceleration is the gradient of the velocity–time graph. At t = 0 the velocity is rising, so the acceleration is positive, not negative.'},
      {text:sk(S,'a'),why:'That is the velocity graph again. The acceleration is a quarter of a cycle out of step with the velocity.'},
      {text:sk(t=>-S(t),'a'),why:'At t = 0 the velocity graph is steepest, so the acceleration has its greatest magnitude there, not zero.'}],
    explain:'The acceleration is the gradient of the velocity–time graph. At t = 0 the velocity is zero and rising most steeply, so the acceleration is a positive maximum. (The object is then at its most negative displacement: a = −ω²x.)'},
  {title:'Kinetic energy against time',q:'An oscillator is released from rest at maximum displacement at t = 0. Which graph shows its kinetic energy against time?',
    options:[{text:sk(t=>S(t)**2,'Eₖ',1),correct:true},
      {text:sk(t=>C(t)**2,'Eₖ',1),why:'At t = 0 it is at rest, so the kinetic energy starts at zero, not at its maximum.'},
      {text:sk(t=>0.5+0.5*S(t),'Eₖ',1),why:'The kinetic energy is a maximum each time the object passes the equilibrium position, twice in each period, not once.'},
      {text:sk(()=>0.8,'Eₖ',1),why:'That is the total energy. The kinetic energy is zero at each extreme.'}],
    explain:'The kinetic energy is never negative. It starts at zero, and is a maximum each time the object passes the equilibrium position, twice per period, so its graph has twice the frequency of the displacement graph.'},
  {title:'Kinetic energy against displacement',q:'Which graph shows the kinetic energy of an undamped oscillator against its displacement?',
    options:[{text:skx(u=>1-u*u),correct:true},
      {text:skx(u=>u*u),why:'That is the potential energy: zero at the equilibrium position and greatest at the extremes.'},
      {text:skx(()=>0.8),why:'That is the total energy, which stays constant. The kinetic energy changes as the object moves.'},
      {text:skx(u=>1-Math.abs(u)),why:'The kinetic energy is not a straight line: it falls with x², so it is a curve, flat at the top.'}],
    explain:'The kinetic energy is greatest at the equilibrium position and zero at ±'+AM+', where the object is momentarily at rest. It is the total energy minus a potential energy that grows with x², so the curve is an upside-down parabola.'},
  {title:HLT+'Velocity against displacement',q:'Which graph shows how the velocity v of an object moving with simple harmonic motion varies with its displacement x over one oscillation?',
    options:[{text:ska(null,'v',ellPath),correct:true},
      {text:ska(u=>-u,'v'),why:'That is how the acceleration varies with x. The speed is greatest at x = 0, not zero.'},
      {text:ska(u=>1-u*u,'v'),why:'The velocity is positive one way and negative on the way back, so the graph is a closed loop, above and below the x-axis.'},
      {text:ska(u=>Math.sin(Math.PI*u),'v'),why:'That has the shape of a velocity–time graph. Against x, the speed is greatest at x = 0 and zero at ±'+AM+'.'}],
    explain:(IB?'v = ±ω√(x₀² − x²)':'The speed is greatest at x = 0 and zero at x = ±A, and the velocity changes sign on the way back')+': the graph is an ellipse, with v = ±ω'+AM+' at x = 0 and v = 0 at x = ±'+AM+'.'}
]);
sketchQs('pickgraph');

/* ================= 8. RATIOS (MC: ratio and scaling) ================= */
quickCheck('ratios','What happens if…',[
  IB?{title:'Two springs',q:'A mass M on one spring oscillates with period T. A mass 8M is hung from two of these springs side by side (in parallel). What is the new period?',
    options:[{text:'2T',correct:true},
      {text:'4T',why:'Two springs in parallel have twice the spring constant, and T depends on the square root: √([[8|2]]) = 2.'},
      {text:'2.8T',why:'√8 = 2.8 counts the mass but not the second spring. Two springs side by side double k.'},
      {text:'8T',why:'T = 2π√([[m|k]]): the period depends on the square root of m, and k doubles too.'}],
    explain:'T = 2π√([[m|k]]). The mass is 8 times as big and the spring constant twice as big, so T changes by √([[8|2]]) = √4 = 2.'}
  :{title:'Stiffer spring, less mass',q:'A mass on a spring oscillates with frequency f. The mass is halved and the spring is replaced by one twice as stiff. What is the new frequency?',
    options:[{text:'2f',correct:true},
      {text:'4f',why:'f = [[1|2π]]√([[k|m]]): the frequency depends on the square root of [[k|m]], and √4 = 2.'},
      {text:'f',why:'Halving the mass and doubling the stiffness both make the oscillation quicker; they do not cancel.'},
      {text:'[[f|2]]',why:'A stiffer spring and a smaller mass both make the period shorter, so the frequency goes up.'}],
    explain:'T = 2π√([[m|k]]), so f is proportional to √([[k|m]]). Here [[k|m]] is 2 ÷ ½ = 4 times as big, so f becomes √4 = 2 times as big.'},
  {title:'A different world',q:'A simple pendulum on Earth has period T. The same length of string is used with a bob of three times the mass, at a moon base where g is a quarter of its value on Earth. What is the new period?',
    options:[{text:'2T',correct:true},
      {text:'2√3 T',why:'The mass of the bob does not affect the period of a pendulum: T = 2π√([[l|g]]).'},
      {text:'[[T|2]]',why:'Weaker gravity pulls the bob back more gently, so each swing takes longer, not shorter.'},
      {text:'4T',why:'T depends on [[1|√g]]: a quarter of g gives √4 = 2 times the period.'}],
    explain:'T = 2π√([[l|g]]) has no mass in it. With g a quarter as big, T becomes √4 = 2 times as long.'},
  {title:'Longer string',q:'The length of a simple pendulum is made four times as long, and its bob is replaced by one of half the mass. What happens to its frequency?',
    options:[{text:'It halves',correct:true},
      {text:'It doubles',why:'A longer pendulum swings more slowly, so its period goes up and its frequency goes down.'},
      {text:'It becomes a quarter',why:'f is proportional to [[1|√l]]: four times the length gives [[1|√4]] = [[1|2]] the frequency.'},
      {text:'It becomes [[1|2√2]]',why:'The mass of the bob does not affect a pendulum’s frequency.'}],
    explain:'f = [[1|2π]]√([[g|l]]), so f is proportional to [[1|√l]] and does not depend on the mass. Four times the length gives half the frequency.'},
  IB?{title:'Twice the frequency',q:'An oscillator’s frequency is doubled and its amplitude kept the same. What happens to its maximum acceleration?',
    options:[{text:'It becomes four times as big',correct:true},
      {text:'It doubles',why:'The maximum acceleration is ω²x₀. Doubling f doubles ω, and ω is squared: 2² = 4.'},
      {text:'It stays the same',why:'The amplitude is the same, but a = −ω²x depends on ω² as well.'},
      {text:'It halves',why:'The period halves, but the acceleration goes up: a = −ω²x with ω twice as big.'}],
    explain:'ω = 2πf, so doubling f doubles ω. The maximum acceleration is ω²x₀, so it becomes 2² = 4 times as big.'}
  :{title:'Twice the frequency',q:'A mass on a spring oscillates with the same amplitude, but at twice the frequency. Which quantity doubles?',
    options:[{text:'Its maximum speed',correct:true},
      {text:'Its maximum acceleration',why:'The maximum acceleration is Aω². Doubling f doubles ω, and ω is squared, so the acceleration becomes four times as big.'},
      {text:'Its period',why:'T = [[1|f]], so doubling the frequency halves the period.'},
      {text:'Its amplitude',why:'The question keeps the amplitude the same.'}],
    explain:'The maximum speed is Aω and ω = 2πf, so doubling f doubles the maximum speed. The maximum acceleration, Aω², becomes four times as big.'},
  {title:HLT+'Half the amplitude',q:'The amplitude of an undamped mass–spring oscillator is halved. Which row is correct?',
    options:[{text:'Period: unchanged · total energy: [[1|4]] as big',correct:true},
      {text:'Period: unchanged · total energy: [[1|2]] as big',why:'The total energy depends on the amplitude squared: ([[1|2]])² = [[1|4]].'},
      {text:'Period: halved · total energy: [[1|4]] as big',why:'In SHM the period does not depend on the amplitude: T = 2π√([[m|k]]).'},
      {text:'Period: halved · total energy: [[1|2]] as big',why:'The period does not depend on the amplitude, and the energy depends on the amplitude squared.'}],
    explain:'T = 2π√([[m|k]]) has no amplitude in it, so the period is unchanged. The total energy, '+(IB?'½mω²x₀²':'½m(Aω)²')+', is proportional to the amplitude squared: ([[1|2]])² = [[1|4]].'},
  IB?{title:HLB+' Mass and amplitude',q:'The mass on a spring is halved and the amplitude is made three times as big. The spring is the same. By what factor does the maximum elastic potential energy change?',
    options:[{text:'9',correct:true},
      {text:'4.5',why:'For a mass on a spring, mω² = k, so E<sub>T</sub> = ½kx₀²: the mass makes no difference.'},
      {text:'3',why:'The energy depends on x₀², and 3² = 9.'},
      {text:'18',why:'Halving the mass increases ω², but mω² = k stays the same, so the mass cancels out.'}],
    explain:'E<sub>T</sub> = ½mω²x₀² and ω² = [[k|m]], so E<sub>T</sub> = ½kx₀². With the same spring, the energy depends only on x₀²: 3² = 9 times as big.'}
  :{title:'Energy halves',q:'The energy of an oscillating bridge deck falls to half its value. By what factor does the amplitude change?',
    options:[{text:'[[1|√2]], about 0.71',correct:true},
      {text:'[[1|2]]',why:'The energy is proportional to A², so A is proportional to √E: √([[1|2]]) = 0.71.'},
      {text:'[[1|4]]',why:'That would make the energy ([[1|4]])² = [[1|16]] as big.'},
      {text:'It stays the same',why:'The energy of an oscillation depends on its amplitude: E is proportional to A².'}],
    explain:'The energy is proportional to A², so A is proportional to √E. Half the energy gives an amplitude √([[1|2]]) = [[1|√2]] ≈ 0.71 times as big.'}
]);

/* ================= 9. EXPLAIN (MC: definitions and statements) ================= */
quickCheck('explain','Which statement?',[
  {title:'The definition',q:'Which statement defines simple harmonic motion?',
    options:[{text:IB?'The acceleration is proportional to the displacement from the equilibrium position and directed towards the equilibrium position':'The resultant force is proportional to the displacement from the equilibrium position and always acts towards the equilibrium position',correct:true},
      {text:IB?'The acceleration is proportional to the velocity and in the opposite direction':'The resultant force is proportional to the velocity and in the opposite direction',why:'A force that opposes the velocity is a damping force. SHM is defined by how '+(IB?'the acceleration':'the force')+' depends on the displacement.'},
      {text:'The period does not depend on the amplitude',why:'That is true of SHM, but it follows from the definition: it is not the definition itself, which is about '+(IB?'acceleration':'force')+' and displacement.'},
      {text:'The '+FORCE+' is constant and directed towards the equilibrium position',why:'A constant force does not give SHM (a ball bouncing on the floor). The '+FORCE+' must be proportional to the displacement.'}],
    explain:'SHM: '+SHMDEF+'.'},
  {title:'Opposite directions',q:'An object moves with simple harmonic motion. Which two quantities are always in opposite directions?',
    options:[{text:'Acceleration and displacement',correct:true},
      {text:'Velocity and acceleration',why:'They are in the same direction while the object moves towards the equilibrium position and speeds up.'},
      {text:'Displacement and velocity',why:'On the way out from the equilibrium position they are in the same direction.'},
      {text:'Resultant force and acceleration',why:'These are always in the same direction: F = ma.'}],
    explain:'a = −ω²x: the acceleration is always in the opposite direction to the displacement, towards the equilibrium position.'},
  {title:'Zero together',q:'At the instant the speed of an object in SHM is a maximum, which quantities are zero?',
    options:[{text:'The displacement and the acceleration',correct:true},
      {text:'The displacement only',why:'At x = 0 the acceleration, −ω²x, is zero as well.'},
      {text:'The acceleration and the kinetic energy',why:'The kinetic energy is a maximum when the speed is a maximum.'},
      {text:'The velocity and the acceleration',why:'The speed is a maximum, so the velocity is not zero.'}],
    explain:'The speed is a maximum at the equilibrium position. There x = 0, so a = −ω²x = 0 and the '+FORCE+' is zero too.'},
  {title:'Independent of amplitude',q:'The amplitude of an undamped oscillator is reduced. Which quantity does not change?',
    options:[{text:'The period',correct:true},
      {text:'The maximum speed',why:'The maximum speed is ω'+AM+', so it falls with the amplitude.'},
      {text:'The maximum acceleration',why:'The maximum acceleration is ω²'+AM+', so it falls with the amplitude.'},
      {text:'The total energy',why:'The total energy is proportional to the amplitude squared.'}],
    explain:'In simple harmonic motion the period (and ω) does not depend on the amplitude. The maximum speed, maximum acceleration and energy all get smaller.'},
  IB?{title:'Phase',q:'What is the phase difference between the displacement and the acceleration of an object moving with simple harmonic motion?',
    options:[{text:'π rad',correct:true},
      {text:'[[π|2]] rad',why:'That is the phase difference between the displacement and the velocity.'},
      {text:'0',why:'a = −ω²x: the acceleration is always the opposite sign to the displacement.'},
      {text:'2π rad',why:'A phase difference of 2π is the same as zero: the two would be in phase.'}],
    explain:'a = −ω²x, so the acceleration graph is the displacement graph upside down: they are in antiphase, π rad apart.'}
  :{title:'Not SHM',q:'Which of these is not simple harmonic motion?',
    options:[{text:'A ball bouncing on the ground, losing no energy',correct:true},
      {text:'A mass on a spring that obeys Hooke’s law, pulled down and released',why:'F = −kx: the force is proportional to the extension and acts back towards the equilibrium position, so this is SHM.'},
      {text:'A simple pendulum swinging through a small angle',why:'For small angles the restoring force is proportional to the displacement, so this is SHM.'},
      {text:'A test tube floating upright in water, pushed down and released',why:'The extra upthrust is proportional to how far it is pushed down and acts upwards, so this is SHM.'}],
    explain:'In the air the ball’s resultant force is its weight, which is constant and does not depend on its displacement from the equilibrium position. So it is not SHM, even though it repeats.'},
  IB?{title:'Statements',q:'A particle moves with simple harmonic motion. Which statements are correct?<br>I. The acceleration is greatest at maximum displacement.<br>II. The speed is greatest at the equilibrium position.<br>III. The restoring force is directed away from the equilibrium position.',
    options:[{text:'I and II only',correct:true},
      {text:'I and III only',why:'The restoring force always acts towards the equilibrium position, so III is wrong.'},
      {text:'II and III only',why:'III is wrong: the restoring force acts towards the equilibrium position. I is correct: a = −ω²x is greatest at x = x₀.'},
      {text:'I, II and III',why:'A force directed away from the equilibrium position would push the particle further away. III is wrong.'}],
    explain:'a = −ω²x is greatest at maximum displacement (I), the speed is greatest at x = 0 (II), and the restoring force is always directed towards the equilibrium position, so III is wrong.'}
  :{title:'Which is correct?',q:'An object oscillates with simple harmonic motion about a point O. Which statement is correct?',
    options:[{text:'Its acceleration is always directed towards O',correct:true},
      {text:'Its acceleration is greatest at O',why:'At O the displacement is zero, so a = −ω²x = 0.'},
      {text:'Its velocity and acceleration are always in the same direction',why:'On the way out from O the object slows down: the acceleration is opposite to the velocity.'},
      {text:'The resultant force on it is greatest when its speed is greatest',why:'The speed is greatest at O, where the resultant force is zero.'}],
    explain:'F = −kx and a = −ω²x: the force and the acceleration always act towards O, and are greatest at maximum displacement, where the object is momentarily at rest.'}
]);
