/* ================= Damping and resonance (TODO 6e, 12 Dec 2026) =================
   One source: tools/damping/page.html + content.js, built by tools/damping/build.py into damping-resonance-ial.html
   (IAL 148, 150 to 153, LV 'ial'). The IB C.4 twin is left for TODO 6z. Edit the source, never the built page.
   Format (tools/handoffs/ial-workouts.md, Alex 6 Dec 2026): a tab per animation (its questions are in the animation's own
   Questions mode, never under the frame), Calculations (two generated questions per equation, one on screen at a time),
   then three multiple-choice tabs. No Warm Up, Sum Up, Exam or small activities.
   Frames: animations/damping.html (9ab: types of damping, x and E against t; Questions: which trace, which damper, the
   direction of the damping force, the next three maxima, which total-energy graph), animations/oscillations.html (forced
   oscillations and the resonance curve with Air only, Card disc and Large card; Questions: where the peak moves for
   another mass, the curve for more or less damping, f₀ from a graph and the mass, the frequency of a forced oscillation)
   and the game animations/bridge-resonance.html?show=predict (9t; also framed in the CP16 practical's Bridge Game tab).
   The MC questions below leave out what those Questions modes already ask.
   Which three MC kinds: counted in the IAL Past Paper Index, MCQs on 148 and 150 to 153 (12 Dec 2026), leaving out the
   SHM energy graphs that the SHM workout (6c) covers: statements and definitions (free or forced, the frequency of a
   forced oscillation, resonance, the damping force, ductile materials in earthquake zones) about 29; energy and
   amplitude ratios about 9; graph choice (the effect of damping on the resonance curve, choosing an oscillator from
   amplitude–frequency graphs) about 5. So: Explain, Ratios and Pick the Graph.
   Question kinds modelled on (scenario, numbers and wording changed; nothing copied):
   Pick the Graph: WPH05 Jun 2019 Q6 (choose from amplitude–frequency graphs), 6PH05 Jun 2014 Q17(b)(ii) (sketch the
   amplitude against driving frequency), WPH05 Jan 2015 Q16(b)(ii) (velocity–time graph of a damped system), WPH16
   Jan 2023 Q3 and Jan 2025 Q3 (the amplitude falls by the same fraction each oscillation).
   Ratios: WPH05 Jan 2016 Q2, 6PH05 Jun 2016 Q2, WPH05 Jun 2016 Q5 and Jun 2018 Q2, WPH15 Jan 2021 Q5 (energy and
   amplitude); 9PH0/03 Jun 2024 Q10(b) and 6PH05R Jun 2013 Q18(d) (a heavier load: the frequency for resonance);
   WPH15A Jan 2026 Q20 (speed bumps: driving frequency and speed).
   Explain: 6PH05 Jun 2015 Q6, WPH05 Jan 2014 Q9, 6PH05 Jun 2014 Q6, WPH05 Jun 2017 Q2, WPH15 Oct 2025 Q1 and Q5 (free or
   forced); 6PH05 Jun 2012 Q7, WPH15 Jun 2024 Q4 (a steady forced oscillation is at the driver's frequency); WPH05 Jun 2014
   Q4, WPH15 Oct 2020 Q10, Jun 2021 Q3, Jun 2025 Q2 and 6PH05 Jun 2011 Q2 (resonance); WPH15 Jun 2023 Q6 and Jan 2026 Q2
   (a ductile material); 6PH05 Jun 2011 Q3, Jun 2017 Q6, WPH05 Jun 2015 Q8, Jan 2018 Q10, WPH15 Oct 2024 Q2, Jan 2025 Q2
   (why plastic deformation reduces the oscillations in an earthquake).
   Calculations: WPH16 Jan 2024 Q1(b)(ii) (a mass from the resonant frequency), 6PH05R Jun 2013 Q18(c)(iii) (the
   frequency for resonance), WPH15A Jan 2026 Q20(b)(ii) (speed bumps), WPH05 Jan 2016 Q2 and 6PH05 Jun 2016 Q2 (the
   energy of an oscillator, E = ½kA²).
   Feedback is worded from the mark schemes: driving frequency equals the natural frequency, maximum transfer of energy,
   energy dissipated / work done against resistive forces, damping force opposite to the velocity, ductile: large plastic
   deformation before breaking, energy absorbed (not returned) as the material deforms plastically.
   IAL: A, stiffness, f₀ for the natural frequency, g = 9.81 N kg⁻¹.

   IB C.4 twin (TODO 6z, 14 Dec 2026): standing-waves-resonance.html, LV 'ib'. C.4 is SL and HL with no HL-only content.
   Tabs: Strings and Pipes (frames animations/standing-waves.html?level=ib, and &part=pipe; its Questions: mark the nodes
   or antinodes, draw the pattern at another frequency, the pattern after a change, calculations), then the three 6e frames
   at level=ib, Calculations, Which Expression?, Which Row? and Explain. IB has no energy calculation here (the guide asks
   only a qualitative analysis of damping), so the IB Calculations are the harmonics on strings and in pipes, nodes and
   wavelength, and the driving frequency.
   Which three MC kinds: counted in the IB Physics Question Index, C.4 P1 and P1A MCQs (101, 14 Dec 2026), leaving out
   "calculate a value" (35, done in Calculations): choose the expression with ratio and scaling about 22; statements,
   definitions and I/II/III combinations about 19; which row, with what happens when, about 16. Choose the graph or
   diagram (7) is left to the animations' Questions (draw the pattern, which trace).
   Question kinds modelled on (scenario, numbers and wording changed; R = reserved paper, kind only):
   Which Expression?: P1 HL May 2013 TZ2 Q16 and May 2014 TZ2 Q16, P1 SL May 2016 Q16 (closed
   and open pipes of different lengths), P1 HL May 2013 TZ1 Q13 and May 2010 TZ2 Q12 (the next harmonic of a closed pipe),
   P1 HL May 2008 TZ2 Q23 and Nov 2017 Q16 (frequency ratio of two patterns on a string), P1A Nov 2025 TZ1 Q15 and
   May 2025 TZ1 Q22 R (wavelength from the number of nodes), P1 HL Nov 2006 Q25 and Nov 2004 Q23 (v from the spacing of
   powder heaps or minima).
   Which Row?: P1 HL Nov 2009 Q18 and Nov 2005 Q21 (standing against travelling: energy, amplitude, phase), P1 HL May
   2015 TZ1 Q10 and May 2012 TZ1 Q10 (more damping: f₀ and A₀), P1 SL May 2019 TZ2 Q17 (water in a cylinder: node and
   frequency), P1 HL Nov 2014 Q13, May 2015 TZ1 Q13 and May 2012 TZ1 Q12 (two points on a harmonic: frequency, amplitude,
   phase), P1 SL May 2021 TZ2 Q17 (the speed of sound in a pipe increases).
   Explain: P2 HL May 2021 TZ1 Q8(a) and TZ2 Q5(b)(i) (how a standing wave forms: reflection, incident and reflected waves
   superpose), P1 HL May 2012 TZ1 Q12 and May 2008 TZ1 Q23 (phase and amplitude in neighbouring loops, I/II/III),
   P1 HL Nov 2014 Q11 (natural frequency), P2 HL May 2012 TZ2 B4(b) and P1 HL Nov 2013 Q11 (critical damping), P1 HL May
   2013 TZ1 Q10 (resonance in a microwave oven, a useful effect).
   Calculations: P1 SL May 2018 TZ1 Q13, May 2019 TZ1 Q18 and P2 May 2021 TZ1 Q8(b)(i) (string harmonics, v = fλ),
   P1 HL Nov 2005 Q22 and P1 SL May 2017 TZ2 Q17 (open and closed pipes), P1 SL Nov 2022 Q15 R and Nov 2024 Q17 R (a
   closed pipe's length; the first harmonic from two consecutive harmonics), P2 May 2021 TZ2 Q5(b)(iii) and P1 HL Nov
   2004 Q23 (resonance tube and minima spacing), and the IB P2 speed-bump and undulation resonance parts (driving
   frequency).
   Feedback is worded from the IB mark schemes: "incident and reflected waves superpose", "energy is not propagated by
   standing waves", "amplitude varies with position", "phase constant between nodes", "discrete wavelengths", "driving
   frequency equal to the natural frequency", "stops in the minimum time without overshooting". IB: x₀ is not used here;
   spring constant k. */
const LV='%%LV%%',IB=LV==='ib';
const LQ='&level='+LV;
const R3=x=>+(+x).toPrecision(3),R4=x=>+(+x).toPrecision(4);
const g2=x=>Number(x).toPrecision(2),c3=x=>calcNum(R3(x)),c4=x=>calcNum(R4(x));
const wk=(g,st)=>g.join('<br>')+'||'+st.join('<br>');
const fr=(a,b)=>'<span class="frac"><span>'+a+'</span><span>'+b+'</span></span>';
const RT=s=>'<span class="rtw">√<span class="rt">'+s+'</span></span>';
const TS='T = 2π'+RT(fr('m','k'));
const KN=IB?'spring constant':'stiffness';
// Which Row? (from tools/wave-phenomena/content.js): a header row in the question, each option one row of the table
const rowQ=o=>{const n=o.cols.length,row=c=>'<span class="row-opt" style="--nc:'+n+'">'+c.map(x=>'<span>'+x+'</span>').join('')+'</span>';
  return {title:o.title,ctx:o.ctx,q:o.q,pre:(o.pre||'')+'<div class="row-head" style="--nc:'+n+'" aria-hidden="true">'+o.cols.map(x=>'<span>'+x+'</span>').join('')+'</div>',
    options:o.rows.map(r=>({text:row(r.c),correct:r.ok,why:r.why})),explain:o.explain};};

/* ---------- sketches for Pick the Graph ----------
   skg(f, y label, x label, o): f(u) for u from 0 to 1 along the time or frequency axis gives y from 0 to 1 (or −1 to 1
   with o.mid). o.tick {u, lab}: a dashed line up from the axis with its label (f₀, 4 Hz). */
const skg=(f,yl,xl,o)=>{o=o||{};const y0=o.mid?41:70,h=o.mid?30:58;let d='';
  for(let i=0;i<=120;i++){const u=i/120,x=18+u*124,y=y0-h*Math.max(o.mid?-1.15:-0.02,Math.min(1.15,f(u)));d+=(i?'L':'M')+x.toFixed(1)+','+y.toFixed(1);}
  const t=o.tick?'<path d="M'+(18+o.tick.u*124).toFixed(1)+','+(y0)+'V8" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" opacity=".6"/><text x="'+(18+o.tick.u*124-6).toFixed(1)+'" y="80" class="sk-t">'+o.tick.lab+'</text>':'';
  return '<svg class="sk" viewBox="0,0,150,82" aria-hidden="true"><path d="M16,4V76M16,'+y0+'H146" fill="none" stroke="currentColor" stroke-width="1.5"/>'+t+'<path d="'+d+'" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><text x="3" y="11" class="sk-t">'+yl+'</text><text x="139" y="'+(o.mid?53:(o.tick?66:80))+'" class="sk-t">'+xl+'</text></svg>';};
// amplitude of a driven oscillator, as a multiple of the driver's amplitude: r = f/f₀, z = damping
const amp=(r,z)=>1/Math.sqrt((1-r*r)**2+(2*z*r)**2);
// Pick the Graph sketches are drawn 150 wide; skTall() stretches each one taller without stretching its text or lines (from tools/shm/content.js)
const SK_TALL=1.7;
function skTall(svg){
  if(svg.dataset.tall)return;const vb=(svg.getAttribute('viewBox')||'').split(/[ ,]+/).map(Number);if(vb.length<4||vb[3]<80)return;
  const k=SK_TALL,Y=v=>+(v*k).toFixed(1);svg.dataset.tall='1';svg.classList.add('sk-tall');
  svg.setAttribute('viewBox',vb[0]+','+vb[1]+','+vb[2]+','+Y(vb[3]));
  const ys={M:[1],L:[1],T:[1],V:[0],H:[],C:[1,3,5],S:[1,3],Q:[1,3],A:[1,6],Z:[]};
  svg.querySelectorAll('path').forEach(p=>{let cmd='',i=0;
    p.setAttribute('d',(p.getAttribute('d')||'').replace(/[A-Za-z]|-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?/g,t=>{
      if(/[A-Za-z]/.test(t)){cmd=t.toUpperCase();i=0;return t;}
      const ix=ys[cmd]||[],n=({M:2,L:2,T:2,V:1,H:1,C:6,S:4,Q:4,A:7})[cmd]||2,j=i%n;i++;return ix.includes(j)?String(Y(+t)):t;}));});
  svg.querySelectorAll('text').forEach(t=>{if(t.hasAttribute('y'))t.setAttribute('y',((+t.getAttribute('y')-8)*k+8).toFixed(1));});
}
const sketchQs=panel=>{const host=document.getElementById('panel-'+panel);if(!host)return;
  const run=()=>$$('.qc-item',host).forEach(b=>{if(b.querySelector('.pred-opt svg')){b.classList.add('qc-sketch');$$('.pred-opt svg.sk',b).forEach(skTall);}});
  run();new MutationObserver(run).observe(host,{childList:true,subtree:true});};

/* ================= 0. STANDING WAVES (IB only: frames animations/standing-waves.html, the String and Pipe parts) =================
   Two tabs, as the Part switch is on the animation's title line, which a frame hides (like Double Slit and Grating in C.3). */
if(IB){
  exploreFrameQ('strings','Standing waves on a string','Press <b>Play</b> and change the frequency until a standing wave appears, then use <b>Jump to harmonic</b> for the others. Press <b>Travelling waves</b> to see the two identical waves, travelling in opposite directions, that superpose to make it. Change the length, the tension (hanging mass) and the string, and see which harmonics you can still get. When you are ready, press <b>Questions</b> in the animation.',
    'animations/standing-waves.html','level=ib','Standing waves animation: a string driven by a vibration generator, with the exam diagram of its nodes and antinodes','standing waves on a string');
  exploreFrameQ('pipes','Standing waves in pipes','Choose a pipe <b>Open at both ends</b> or <b>Closed at one end</b>, then press <b>Play</b> and use <b>Jump to harmonic</b>. The picture shows how far the air moves along the pipe: a displacement node where it cannot move, an antinode where it moves most. Which harmonics are missing from the closed pipe? When you are ready, press <b>Questions</b> in the animation.',
    'animations/standing-waves.html','level=ib&part=pipe','Standing waves animation: the air in a pipe open at both ends or closed at one end, with its displacement nodes and antinodes','standing waves in pipes');
}

/* ================= 1. DAMPING (frames animations/damping.html, 9ab) ================= */
exploreFrameQ('damping','Types of damping','Choose <b>None</b>, <b>Light</b>, <b>Critical</b> or <b>Heavy</b> damping, then press <b>Let go</b> and watch the displacement–time graph. Switch the graph to <b>E vs t</b> to see where the energy goes, and use <b>Compare all four</b> to put the four traces on one set of axes. When you are ready, press <b>Questions</b> in the animation.',
  'animations/damping.html','level='+LV,'Types of damping animation: a mass on a spring with no, light, critical or heavy damping, beside its displacement–time or energy–time graph','types of damping');

/* ================= 2. RESONANCE (frames animations/oscillations.html) ================= */
exploreFrameQ('resonance','Forced oscillations and resonance','A vibration generator drives a mass on a spring. Press <b>Play</b>, then change the driving frequency with the dial, the slider or the arrow keys, and let the amplitude settle each time. Find the frequency that gives the largest amplitude, then add damping with the <b>Card disc</b> or <b>Large card</b> and see what happens to the peak. When you are ready, press <b>Questions</b> in the animation.',
  'animations/oscillations.html','level='+LV,'Forced oscillations animation: a mass on a spring driven by a vibration generator, with a graph of amplitude against driving frequency','forced oscillations');

/* ================= 3. BRIDGE GAME (frames animations/bridge-resonance.html?show=predict, 9t) ================= */
exploreFrameQ('bridge','Stop the bridge wobbling','Three rounds: soldiers marching across a footbridge, fixing the bridge, and a building in an earthquake. Predict, or choose a fix or a design, and press <b>Check</b> to watch it run; then drag the reasons that score into the gaps.',
  'animations/bridge-resonance.html','level='+LV+'&show=predict','Stop the Bridge Wobbling game: predict whether a bridge or building driven by people, wind or an earthquake will resonate, then choose a fix','bridge resonance');

/* ================= 4. CALCULATIONS: two generated questions per equation, one on screen ================= */
// Natural frequency and resonance. Q1: the driving frequency that makes a mount resonate. Q2: a mass from the resonant frequency.
const nf_q1=rnd=>{
  const c=calcPick(rnd,[['a camera on a drone’s rubber mount','the drone’s rotors',0.18],['a sample jar on a Mars rover’s sprung shelf','the rover’s motors',0.35],['a robot’s sensor head on its spring mount','the robot’s drive motor',0.25]]);
  const k=calcPick(rnd,[900,1200,1600,2000]),m=c[2],T=R4(2*Math.PI*Math.sqrt(m/k)),f=R3(1/T);
  return {q:'The mass of '+c[0]+' is '+g2(m)+' kg, and the mount has a '+KN+' of '+calcNum(k)+' N m⁻¹. At what frequency must '+c[1]+' vibrate to make it resonate?',unit:'Hz',answer:f,
    hints:['Resonance happens when the driving frequency equals the natural frequency of the mount.',TS+', then f = [[1|T]].'],
    working:wk(['m = '+g2(m)+' kg','k = '+calcNum(k)+' N m⁻¹','f = ?'],[TS,'T = 2π'+RT(fr(g2(m),calcNum(k))),'T = '+c4(T)+' s','f = [[1|T]]','f = [[1|'+c4(T)+']]','f = '+c3(f)+' Hz'])};
};
const nf_q2=rnd=>{
  const k=calcPick(rnd,[18,24,36,45]),f=calcPick(rnd,[1.10,1.25,1.40,1.60]),T=R4(1/f),m=R3(k*T*T/(4*Math.PI**2));
  return {q:'A mass hangs from a spring of '+KN+' '+k+' N m⁻¹. A vibration generator drives it, and a graph of amplitude against driving frequency has its peak at '+f.toFixed(2)+' Hz. Calculate the mass.',unit:'kg',answer:m,
    hints:['The peak is at the natural frequency: T = [[1|f]].','Square both sides of '+TS+', then make m the subject.'],
    working:wk(['k = '+k+' N m⁻¹','f₀ = '+f.toFixed(2)+' Hz','m = ?'],['T = [[1|f₀]]','T = [[1|'+f.toFixed(2)+']]','T = '+c4(T)+' s',TS,'T² = [[4π²m|k]]','m = [[kT²|4π²]]','m = [['+k+' × '+c4(T)+'²|4π²]]','m = '+c3(m)+' kg'])};
};
// Driving frequency. Q1: the frequency of the pushes from evenly spaced bumps. Q2: the speed at which a car's suspension resonates.
const bp_q1=rnd=>{
  const c=calcPick(rnd,[['A car','speed bumps',[9.0,12,15],[10,12,14]],['A Mars rover','ridges of rock',[1.5,2.0,2.5],[0.80,1.2,1.5]],['A delivery robot','joints between paving slabs',[0.45,0.60,0.75],[1.2,1.5,1.8]]]);
  const d=calcPick(rnd,c[2]),v=calcPick(rnd,c[3]),t=R4(d/v),f=R3(v/d);
  return {q:c[0]+' moves at a steady '+calcNum(v)+' m s⁻¹ over '+c[1]+' '+calcNum(d)+' m apart. Calculate the frequency at which they push on its suspension.',unit:'Hz',answer:f,
    hints:['Find the time between one push and the next: t = [[d|v]].','f = [[1|t]].'],
    working:wk(['v = '+calcNum(v)+' m s⁻¹','d = '+calcNum(d)+' m','f = ?'],['v = [[d|t]]','t = [[d|v]]','t = [['+calcNum(d)+'|'+calcNum(v)+']]','t = '+c4(t)+' s','f = [[1|t]]','f = [[1|'+c4(t)+']]','f = '+c3(f)+' Hz'])};
};
const bp_q2=rnd=>{
  const m=calcPick(rnd,[250,300,350]),k=calcPick(rnd,[2.0,2.5,3.0]),d=calcPick(rnd,[8.0,10,12]),T=R4(2*Math.PI*Math.sqrt(m/(k*1e4))),v=R3(d/T);
  return {q:'Each wheel of a car carries '+m+' kg on a spring of '+KN+' '+k.toFixed(1)+' × 10⁴ N m⁻¹. Speed bumps on a road are '+calcNum(d)+' m apart. Calculate the speed at which the car’s body bounces with the largest amplitude.',unit:'m s⁻¹',answer:v,
    hints:['The amplitude is largest at resonance, when the bumps push at the natural frequency: one bump every period T.',TS+', then v = [[d|T]].'],
    working:wk(['m = '+m+' kg','k = '+k.toFixed(1)+' × 10⁴ N m⁻¹','d = '+calcNum(d)+' m','v = ?'],[TS,'T = 2π'+RT(fr(String(m),k.toFixed(1)+' × 10⁴')),'T = '+c4(T)+' s','resonance: one bump every '+c4(T)+' s','v = [[d|T]]','v = [['+calcNum(d)+'|'+c4(T)+']]','v = '+c3(v)+' m s⁻¹'])};
};
// Energy and damping. Q1: the energy dissipated as the amplitude falls. Q2: the percentage of the energy lost in one cycle.
const en_q1=rnd=>{
  const c=calcPick(rnd,['A trolley oscillates between two springs of combined '+KN+' #.','A seismometer’s mass oscillates on a spring of '+KN+' #.','A diving board, which acts like a spring of '+KN+' #, oscillates after a diver jumps off.']);
  const k=calcPick(rnd,[25,40,60,80]),A1=calcPick(rnd,[5.0,6.0,8.0]),A2=R3(A1*calcPick(rnd,[0.5,0.6,0.75])),E1=R4(0.5*k*(A1/100)**2),E2=R4(0.5*k*(A2/100)**2),dE=R3(E1-E2);
  return {q:c.replace('#',k+' N m⁻¹')+' Damping makes its amplitude fall from '+A1.toFixed(1)+' cm to '+A2.toFixed(1)+' cm. Calculate the energy dissipated.',unit:'J',answer:dE,
    hints:['The energy of the oscillation is the elastic potential energy at the amplitude: E = ½kA², with A in metres.','Energy dissipated = E at the start − E at the end.'],
    working:wk(['k = '+k+' N m⁻¹','A₁ = '+calcNum(A1/100)+' m','A₂ = '+calcNum(A2/100)+' m','ΔE = ?'],['E = ½kA²','E₁ = ½ × '+k+' × '+calcNum(A1/100)+'²','E₁ = '+c4(E1)+' J','E₂ = ½ × '+k+' × '+calcNum(A2/100)+'²','E₂ = '+c4(E2)+' J','ΔE = E₁ − E₂','ΔE = '+c4(E1)+' − '+c4(E2),'ΔE = '+c3(dE)+' J'])};
};
const en_q2=rnd=>{
  const c=calcPick(rnd,['a mass on a spring','a car’s body after it hits a pothole','a drone’s camera on its spring mount']);
  const A1=calcPick(rnd,[40,50,60]),A2=Math.round(A1*calcPick(rnd,[0.70,0.75,0.80,0.85])),r=R4(A2*A2/(A1*A1)),p=R3((1-A2*A2/(A1*A1))*100);
  return {q:'Two maxima, one cycle apart, on the displacement–time graph of '+c+' are '+A1+' mm and '+A2+' mm. What percentage of the energy of the oscillation is dissipated in that cycle?',unit:'%',answer:p,
    hints:['E = ½kA²: the same spring, so the energy is proportional to A².','Fraction left = [[A₂²|A₁²]]; the rest is dissipated.'],
    working:wk(['A₁ = '+A1+' mm','A₂ = '+A2+' mm','percentage dissipated = ?'],['E = ½kA²','[[E₂|E₁]] = [[A₂²|A₁²]]','[[E₂|E₁]] = [['+A2+'²|'+A1+'²]]','[[E₂|E₁]] = '+c4(r),'fraction dissipated = 1 − '+c4(r),'percentage dissipated = '+c3(p)+'%'])};
};
/* ---------- IB C.4 (6z): harmonics on strings and in pipes, nodes and wavelength ----------
   String fixed at both ends and pipe open at both ends: L = nλ/2, n = 1, 2, 3 ...; pipe closed at one end: L = nλ/4,
   n = 1, 3, 5 ... only. Working: write L = nλ/2 (or /4), substitute, rearrange for λ, then v = fλ. */
const nm=n=>['first','second','third','fourth','fifth','sixth','seventh'][n-1];
// Strings. Q1: the frequency of a harmonic from L and v. Q2: the wave speed from the pattern (number of loops) and f.
const st_q1=rnd=>{
  const c=calcPick(rnd,[['A guitar string',[0.65]],['A wire on a drone’s antenna mast',[0.40,0.50]],['A steel cable on a Mars lander’s mast',[1.2,1.5]]]);
  const L=calcPick(rnd,c[1]),v=calcPick(rnd,[180,240,320]),n=calcPick(rnd,[2,3,4]),lam=R4(2*L/n),f=R3(v/lam);
  return {q:c[0]+' is '+g2(L)+' m long and fixed at both ends. Waves travel along it at '+v+' m s⁻¹. Calculate the frequency of its '+nm(n)+' harmonic.',unit:'Hz',answer:f,
    hints:['For a string fixed at both ends, the '+nm(n)+' harmonic has '+n+' loops, each half a wavelength long: L = [[nλ|2]].','Find λ, then use v = fλ.'],
    working:wk(['L = '+g2(L)+' m','n = '+n,'v = '+v+' m s⁻¹','f = ?'],['L = [[nλ|2]]',g2(L)+' = [['+n+'λ|2]]','λ = [[2 × '+g2(L)+'|'+n+']]','λ = '+c4(lam)+' m','v = fλ',v+' = '+c4(lam)+'f','f = [['+v+'|'+c4(lam)+']]','f = '+c3(f)+' Hz'])};
};
const st_q2=rnd=>{
  const c=calcPick(rnd,['a rope tied to a wall and shaken by a robot arm','a string on a vibration generator, fixed at both ends','a cable between two masts on a research ship']);
  const L=calcPick(rnd,[1.2,1.6,2.4,3.0]),n=calcPick(rnd,[3,4,5]),f=calcPick(rnd,[12,25,40,60]),lam=R4(2*L/n),v=R3(f*lam);
  return {q:'A standing wave forms on '+c+'. The length between the fixed points is '+g2(L)+' m, the frequency is '+f+' Hz and there are '+n+' antinodes. Calculate the speed of the waves on it.',unit:'m s⁻¹',answer:v,
    hints:[n+' antinodes means '+n+' loops between the fixed ends; each loop is half a wavelength.','L = [[nλ|2]], then v = fλ.'],
    working:wk(['L = '+g2(L)+' m','n = '+n,'f = '+f+' Hz','v = ?'],['L = [[nλ|2]]',g2(L)+' = [['+n+'λ|2]]','λ = [[2 × '+g2(L)+'|'+n+']]','λ = '+c4(lam)+' m','v = fλ','v = '+f+' × '+c4(lam),'v = '+c3(v)+' m s⁻¹'])};
};
// Pipe open at both ends. Q1: the first harmonic. Q2: the length from a higher harmonic.
const op_q1=rnd=>{
  const c=calcPick(rnd,['An organ pipe','A tube in a wind chime','A plastic pipe used as a musical instrument']);
  const L=calcPick(rnd,[0.40,0.65,0.85,1.30]),v=calcPick(rnd,[330,340,345]),lam=R4(2*L),f=R3(v/lam);
  return {q:c+' is open at both ends and is '+g2(L)+' m long. The speed of sound in the air is '+v+' m s⁻¹. Calculate the frequency of its first harmonic.',unit:'Hz',answer:f,
    hints:['An open end is a displacement antinode. The first harmonic has antinodes at both ends and one node in the middle: L = [[λ|2]].','Then v = fλ.'],
    working:wk(['L = '+g2(L)+' m','n = 1','v = '+v+' m s⁻¹','f = ?'],['L = [[nλ|2]]',g2(L)+' = [[λ|2]]','λ = 2 × '+g2(L),'λ = '+c4(lam)+' m','v = fλ',v+' = '+c4(lam)+'f','f = [['+v+'|'+c4(lam)+']]','f = '+c3(f)+' Hz'])};
};
const op_q2=rnd=>{
  const n=calcPick(rnd,[2,3]),v=calcPick(rnd,[330,340]),f=calcPick(rnd,[850,1020,1360,1700]),lam=R4(v/f),L=R3(n*lam/2);
  return {q:'The air in a pipe open at both ends vibrates in its '+nm(n)+' harmonic at '+calcNum(f)+' Hz. The speed of sound in the air is '+v+' m s⁻¹. Calculate the length of the pipe.',unit:'m',answer:L,
    hints:['Find the wavelength first: v = fλ.','Open at both ends: L = [[nλ|2]], with n = '+n+'.'],
    working:wk(['f = '+calcNum(f)+' Hz','v = '+v+' m s⁻¹','n = '+n,'L = ?'],['v = fλ',v+' = '+calcNum(f)+'λ','λ = [['+v+'|'+calcNum(f)+']]','λ = '+c4(lam)+' m','L = [[nλ|2]]','L = [['+n+' × '+c4(lam)+'|2]]','L = '+c3(L)+' m'])};
};
// Pipe closed at one end. Q1: a higher (odd) harmonic. Q2: the first harmonic from two neighbouring resonant frequencies.
const cp_q1=rnd=>{
  const c=calcPick(rnd,['A test tube','A bottle’s neck and body, modelled as a pipe','A pan pipe']);
  const L=calcPick(rnd,[0.12,0.18,0.30,0.45]),n=calcPick(rnd,[3,5]),v=calcPick(rnd,[330,340]),lam=R4(4*L/n),f=R3(v/lam);
  return {q:c+', closed at one end, is '+g2(L)+' m long. The speed of sound in the air is '+v+' m s⁻¹. Calculate the frequency of its '+nm(n)+' harmonic.',unit:'Hz',answer:f,
    hints:['A closed end is a displacement node and an open end an antinode, so the air column holds an odd number of quarter wavelengths: L = [[nλ|4]], n = 1, 3, 5 …','Then v = fλ.'],
    working:wk(['L = '+g2(L)+' m','n = '+n,'v = '+v+' m s⁻¹','f = ?'],['L = [[nλ|4]]',g2(L)+' = [['+n+'λ|4]]','λ = [[4 × '+g2(L)+'|'+n+']]','λ = '+c4(lam)+' m','v = fλ',v+' = '+c4(lam)+'f','f = [['+v+'|'+c4(lam)+']]','f = '+c3(f)+' Hz'])};
};
const cp_q2=rnd=>{
  const f1=calcPick(rnd,[55,65,85,95,110]),n=calcPick(rnd,[3,5,7]),fa=n*f1,fb=(n+2)*f1,d=fb-fa;
  return {q:'Two neighbouring resonant frequencies of the air in a pipe closed at one end are '+calcNum(fa)+' Hz and '+calcNum(fb)+' Hz. Calculate the frequency of the first harmonic.',unit:'Hz',answer:R3(f1),
    hints:['A pipe closed at one end has odd harmonics only: f₁, 3f₁, 5f₁ …','So neighbouring resonant frequencies are 2f₁ apart.'],
    working:wk(['f<sub>a</sub> = '+calcNum(fa)+' Hz','f<sub>b</sub> = '+calcNum(fb)+' Hz','f₁ = ?'],['f<sub>b</sub> − f<sub>a</sub> = 2f₁',calcNum(fb)+' − '+calcNum(fa)+' = 2f₁',d+' = 2f₁','f₁ = [['+d+'|2]]','f₁ = '+c3(f1)+' Hz'])};
};
// Nodes and wavelength. Q1: v from two neighbouring resonance lengths of a tube (λ/2 apart). Q2: f from the spacing of nodes (λ/2).
const nd_q1=rnd=>{
  const f=calcPick(rnd,[384,426,440,512]),v0=calcPick(rnd,[336,340,344,348]),lam=v0/f,L1=R3(lam/4*100),L2=R3(3*lam/4*100),dL=R4(L2-L1),v=R3(2*(dL/100)*f);
  return {q:'A tuning fork of frequency '+f+' Hz is held over a tube of air closed at the bottom by water. As the water level is lowered, the sound is loudest when the air column is '+L1.toFixed(1)+' cm long, and next when it is '+L2.toFixed(1)+' cm long. Calculate the speed of sound in the air.',unit:'m s⁻¹',answer:v,
    hints:['From one resonance to the next, the column gains one more loop: the lengths differ by half a wavelength.','λ = 2 × (difference in length), in metres; then v = fλ.'],
    working:wk(['f = '+f+' Hz','L₁ = '+calcNum(L1/100)+' m','L₂ = '+calcNum(L2/100)+' m','v = ?'],['L₂ − L₁ = [[λ|2]]',calcNum(L2/100)+' − '+calcNum(L1/100)+' = [[λ|2]]','λ = 2 × '+calcNum(R4(dL/100)),'λ = '+c4(2*dL/100)+' m','v = fλ','v = '+f+' × '+c4(2*dL/100),'v = '+c3(v)+' m s⁻¹'])};
};
const nd_q2=rnd=>{
  const c=calcPick(rnd,[['A loudspeaker faces a flat wall. A microphone moved along the line between them','air',340,'cm',[8.5,12.5,17.0,21.5]],['A deep-sea robot’s ultrasound transmitter faces a flat rock. A hydrophone moved along the line between them','seawater',1500,'mm',[2.5,3.0,5.0,7.5]]]);
  const dd=calcPick(rnd,c[4]),d=c[3]==='cm'?dd/100:dd/1000,lam=R4(2*d),f=R3(c[2]/lam/1000);
  return {q:c[0]+' finds points of minimum loudness '+calcNum(dd)+' '+c[3]+' apart. The speed of sound in '+c[1]+' is '+calcNum(c[2])+' m s⁻¹. Calculate the frequency of the sound in kHz.',unit:'kHz',answer:f,
    hints:['The incident and reflected waves superpose to form a standing wave. The minima are its nodes, half a wavelength apart.','λ = 2 × (spacing), in metres; then v = fλ.'],
    working:wk(['spacing = '+calcNum(d)+' m','v = '+calcNum(c[2])+' m s⁻¹','f = ?'],['spacing = [[λ|2]]',calcNum(d)+' = [[λ|2]]','λ = 2 × '+calcNum(d),'λ = '+c4(lam)+' m','v = fλ',calcNum(c[2])+' = '+c4(lam)+'f','f = [['+calcNum(c[2])+'|'+c4(lam)+']]','f = '+c3(c[2]/lam)+' Hz = '+c3(f)+' kHz'])};
};
{
  $('#panel-calc .acts').insertAdjacentHTML('beforebegin','<p class="consts">Give answers to 3 s.f.'+(IB?' A node is a point of zero displacement; an antinode, of maximum amplitude.':'')+'</p>');
  const cards=IB?[
    ['String fixed at both ends','L = [[nλ|2]] and v = fλ','',[st_q1,st_q2]],
    ['Pipe open at both ends','L = [[nλ|2]] and v = fλ','',[op_q1,op_q2]],
    ['Pipe closed at one end','L = [[nλ|4]], n odd, and v = fλ','',[cp_q1,cp_q2]],
    ['Nodes and wavelength','node to node = [[λ|2]] and v = fλ','',[nd_q1,nd_q2]],
    ['Driving frequency','v = [[d|t]] and f = [[1|t]]','',[bp_q1,bp_q2]]
  ]:[
    ['Natural frequency and resonance',TS+' and f = [[1|T]]','',[nf_q1,nf_q2]],
    ['Driving frequency','v = [[d|t]] and f = [[1|t]]','',[bp_q1,bp_q2]],
    ['Energy and damping','E = ½kA²','',[en_q1,en_q2]]
  ];
  cards.forEach((c,i)=>calcAct('calc',c[0],c[2],Object.assign([calcFix(c[3][0],71+2*i)],{cycle:c[3]}),null,c[1]));
  pairActs('calc',0,1);
  if(IB)pairActs('calc',0,1);   // the first pair has left .acts, so cards 3 and 4 are now 0 and 1
}

if(!IB){

/* ================= 5. PICK THE GRAPH (MC: graph options) ================= */
{
  const T4={u:0.4,lab:'4 Hz'},F0={u:0.4,lab:'f₀'};
  const harv=(f0,z)=>u=>amp(u*10/f0,z)/6.6;           // 0 to 10 Hz along the axis
  const drv=(f0u,z,s)=>u=>amp(u/f0u,z)/(s||3.8);
  const env=th=>Math.pow(0.6,th/(2*Math.PI));          // light damping: 0.6 of the amplitude left after each cycle
  const TH=u=>u*3*2*Math.PI;                           // three cycles across the axis
  quickCheck('pickgraph','Pick the graph',[
    {title:'Choose the harvester',q:'An energy harvester is fixed to a footbridge. It takes the most energy from the bridge when it oscillates with the largest amplitude. People walking on the bridge make it vibrate at 4 Hz. Which harvester, shown by its graph of amplitude against driving frequency, should be used?',
      options:[{text:skg(harv(4,0.08),'A','f',{tick:T4}),correct:true},
        {text:skg(harv(4,0.4),'A','f',{tick:T4}),why:'Its natural frequency is 4 Hz, but it is heavily damped, so its peak is low and broad: less energy is transferred to it.'},
        {text:skg(harv(8,0.08),'A','f',{tick:T4}),why:'Its natural frequency is 8 Hz. Driven at 4 Hz it is well away from resonance, so its amplitude is small.'},
        {text:skg(harv(2,0.08),'A','f',{tick:T4}),why:'Its natural frequency is 2 Hz. Driven at 4 Hz, above its natural frequency, its amplitude is small.'}],
      explain:'The harvester whose natural frequency is 4 Hz resonates: the driving frequency equals its natural frequency, so there is maximum transfer of energy. Light damping gives the highest, sharpest peak.'},
    {title:'A driven oscillator',q:'A lightly damped mass on a spring, of natural frequency f₀, is driven by a vibration generator. Which graph shows how the amplitude of its oscillation varies with the driving frequency?',
      options:[{text:skg(drv(0.4,0.15),'A','f',{tick:F0}),correct:true},
        {text:skg(u=>drv(0.4,0.15)(u)*(u*u/(u*u+0.02)),'A','f',{tick:F0}),why:'At a very low driving frequency the mass moves up and down with the driver, so its amplitude is about the same as the driver’s, not zero.'},
        {text:skg(drv(0.8,0.15),'A','f',{tick:F0}),why:'The peak is at twice the natural frequency. Resonance happens when the driving frequency equals the natural frequency, f₀.'},
        {text:skg(u=>0.06+0.95*u*u,'A','f',{tick:F0}),why:'Above f₀ the mass cannot keep up with the driver, so the amplitude falls again: there is a peak at f₀.'}],
      explain:'The amplitude is small at low frequencies (about the driver’s own amplitude), rises to a maximum when the driving frequency equals the natural frequency, f₀, and falls again at higher frequencies.'},
    {title:'Velocity of a damped oscillator',q:'A lightly damped oscillator is released from rest at its maximum positive displacement at t = 0. Which graph shows its velocity against time?',
      options:[{text:skg(u=>-env(TH(u))*Math.sin(TH(u)),'v','t',{mid:1}),correct:true},
        {text:skg(u=>env(TH(u))*Math.cos(TH(u)),'v','t',{mid:1}),why:'That is the displacement: it starts at its maximum. Released from rest, the velocity starts at zero.'},
        {text:skg(u=>-Math.sin(TH(u)),'v','t',{mid:1}),why:'The amplitude stays the same, so there is no damping. Damping dissipates energy, so the maximum speed falls each cycle.'},
        {text:skg(u=>{const th=TH(u);return -env(th)*Math.sin(th*(1+0.18*th/(2*Math.PI)));},'v','t',{mid:1}),why:'The oscillations get quicker. Light damping hardly changes the period: the peaks stay the same time apart.'}],
      explain:'Released from rest, the velocity starts at zero and goes negative as the mass moves back towards the equilibrium position. Damping dissipates energy, so each maximum speed is smaller than the last, while the period stays about the same.'},
    {title:'Amplitude against time',q:'A lightly damped pendulum loses the same fraction of its amplitude in every oscillation. Which graph shows its amplitude against time?',
      options:[{text:skg(u=>0.9*Math.pow(0.04,u),'A','t'),correct:true},
        {text:skg(u=>Math.max(0,0.9*(1-1.25*u)),'A','t'),why:'A straight line means the amplitude falls by the same amount each oscillation. Here it falls by the same fraction, so the drops get smaller as the amplitude gets smaller.'},
        {text:skg(u=>0.9*(1-u*u),'A','t'),why:'The amplitude falls fastest at the start, when it is largest and the most energy is dissipated each cycle, not at the end.'},
        {text:skg(()=>0.8,'A','t'),why:'A constant amplitude means no damping. A damped pendulum dissipates energy, so its amplitude falls.'}],
      explain:'The same fraction lost each oscillation gives big drops at first and smaller ones later: a curve that falls more and more slowly, getting closer and closer to zero (an exponential decay).'}
  ]);
  sketchQs('pickgraph');
}

/* ================= 6. RATIOS (MC: ratio and scaling) ================= */
quickCheck('ratios','What happens if…',[
  {title:'Amplitude to energy',q:'Damping makes the amplitude of a mass on a spring fall from 8.0 cm to 2.0 cm. What is the ratio [[energy at the end|energy at the start]]?',
    options:[{text:'[[1|16]]',correct:true},
      {text:'[[1|4]]',why:'The amplitude is [[1|4]] as big, but the energy is proportional to A², so it is ([[1|4]])² = [[1|16]] as big.'},
      {text:'[[1|2]]',why:'E = ½kA²: the energy depends on the amplitude squared.'},
      {text:'[[1|8]]',why:'The energy is proportional to A², not A³. ([[2.0|8.0]])² = [[1|16]].'}],
    explain:'E = ½kA² for the same spring, so the energy is proportional to A². The amplitude falls to [[2.0|8.0]] = [[1|4]] of its value, so the energy falls to ([[1|4]])² = [[1|16]].'},
  {title:'Energy to amplitude',q:'An oscillating diving board loses 75% of its energy to damping. By what factor does its amplitude change?',
    options:[{text:'[[1|2]]',correct:true},
      {text:'[[1|4]]',why:'[[1|4]] of the energy is left, but the amplitude is proportional to √E: √([[1|4]]) = [[1|2]].'},
      {text:'0.87',why:'√0.75 = 0.87 uses the energy lost. A quarter of the energy is left, so the factor is √0.25.'},
      {text:'[[3|4]]',why:'The energy is proportional to A², so the amplitude does not fall in step with the energy.'}],
    explain:'A quarter of the energy is left. The energy is proportional to A², so A is proportional to √E: the amplitude becomes √([[1|4]]) = [[1|2]] of its value.'},
  {title:'Many oscillations',q:'The amplitude of a lightly damped oscillator halves every 8 oscillations. What fraction of its starting energy is left after 24 oscillations?',
    options:[{text:'[[1|64]]',correct:true},
      {text:'[[1|8]]',why:'That is the amplitude after 24 oscillations: it halves three times, ([[1|2]])³ = [[1|8]]. The energy is proportional to A².'},
      {text:'[[1|6]]',why:'Three halvings multiply, they do not add: the amplitude becomes ([[1|2]])³ = [[1|8]] of its value, and the energy is proportional to A².'},
      {text:'0',why:'The amplitude falls by the same fraction each time, so it gets smaller and smaller but never reaches zero.'}],
    explain:'24 oscillations is three halvings, so the amplitude is ([[1|2]])³ = [[1|8]] of its starting value. The energy is proportional to A²: ([[1|8]])² = [[1|64]].'},
  {title:'A heavier load',q:'A camera on a drone’s spring mount resonates when the rotors vibrate at frequency f. It is replaced by a camera four times as heavy on the same mount. At what rotor frequency does the new camera resonate?',
    options:[{text:'[[f|2]]',correct:true},
      {text:'[[f|4]]',why:'T = 2π√([[m|k]]): the period depends on the square root of the mass, so it doubles, not quadruples.'},
      {text:'2f',why:'A heavier mass makes the natural frequency lower, not higher.'},
      {text:'f',why:'The mass does affect a mass on a spring: T = 2π√([[m|k]]). (It is a pendulum whose period does not depend on the mass.)'}],
    explain:'Resonance happens at the natural frequency. T = 2π√([[m|k]]), so four times the mass gives √4 = 2 times the period and half the natural frequency: [[f|2]].'},
  {title:'Speed bumps',q:'A car bounces with its largest amplitude when it drives at speed v over speed bumps on one road. On another road the bumps are twice as far apart. At what speed does it bounce most there?',
    options:[{text:'2v',correct:true},
      {text:'[[v|2]]',why:'Going slower makes the bumps come less often. With them twice as far apart, the car must go faster to hit them at the same rate.'},
      {text:'v',why:'At speed v the car would hit the bumps half as often, so it would be driven at half its natural frequency, not at resonance.'},
      {text:'4v',why:'The time between bumps is [[d|v]]: twice the distance needs twice the speed to keep the same time, not four times.'}],
    explain:'The car resonates when it is driven at its natural frequency, which has not changed. So the time between bumps, [[d|v]], must stay the same: twice the distance needs twice the speed.'}
]);

/* ================= 7. EXPLAIN (MC: definitions and statements) ================= */
quickCheck('explain','Which statement?',[
  {title:'Free or forced?',q:'Which of these is a free oscillation?',
    options:[{text:'A child on a swing, pulled back once and let go',correct:true},
      {text:'A table vibrating while a phone buzzes on it',why:'The phone keeps pushing the table at the phone’s frequency, so this is a forced oscillation.'},
      {text:'A footbridge swaying as people walk across it',why:'The footsteps keep pushing the bridge, so this is a forced oscillation.'},
      {text:'The cone of a loudspeaker playing a note',why:'The alternating current keeps driving the cone, so this is a forced oscillation.'}],
    explain:'In a free oscillation nothing keeps pushing the system once it has been set going: it oscillates at its natural frequency. In a forced oscillation a periodic driving force keeps acting on it.'},
  {title:'A steady forced oscillation',q:'A system has been driven by a periodic force for a long time and now oscillates steadily. Which statement is always true?',
    options:[{text:'It oscillates at the frequency of the driving force',correct:true},
      {text:'It oscillates at its natural frequency',why:'Only at resonance are the two the same. A forced oscillation follows the driver’s frequency.'},
      {text:'Its amplitude is a maximum',why:'The amplitude is a maximum only when the driving frequency equals the natural frequency.'},
      {text:'No energy is being transferred to it',why:'The driver keeps transferring energy to it, to replace the energy dissipated by damping.'}],
    explain:'A forced oscillation is at the driving frequency, whatever the natural frequency of the system. Only when the two are equal is there resonance.'},
  {title:'Resonance',q:'Which statement about resonance is correct?',
    options:[{text:'The driving frequency equals the natural frequency, so there is maximum transfer of energy to the system',correct:true},
      {text:'Any driving force gives a very large amplitude if it is applied for long enough',why:'Away from the natural frequency the amplitude stays small, however long the system is driven.'},
      {text:'A system resonates when it oscillates freely at its natural frequency',why:'Resonance needs a driving force: it cannot happen in a free oscillation.'},
      {text:'More damping makes the amplitude at resonance larger',why:'Damping dissipates energy, so more damping makes the peak lower (and broader).'}],
    explain:'Resonance: the driving frequency equals the natural frequency of the system, so there is maximum transfer of energy and the amplitude is a maximum.'},
  {title:'A ductile material',q:'Steel is used in buildings in earthquake zones because it is ductile. What does ductile mean?',
    options:[{text:'It can undergo a large plastic deformation before it breaks',correct:true},
      {text:'It returns to its original shape when the force is removed',why:'That is elastic behaviour. A ductile material deforms plastically: it stays deformed.'},
      {text:'It breaks with little or no plastic deformation',why:'That describes a brittle material, the opposite of ductile.'},
      {text:'It needs a very large force to stretch it at all',why:'That describes a stiff material. Ductile is about how much it can deform plastically before breaking.'}],
    explain:'A ductile material can be drawn out: it undergoes large plastic deformation before it breaks.'},
  {title:'Damping in an earthquake',q:'Why do parts of a building that deform plastically reduce its oscillations in an earthquake?',
    options:[{text:'Work is done deforming them, so energy is dissipated and not returned to the oscillation',correct:true},
      {text:'They store elastic potential energy and give it all back to the building',why:'Energy stored elastically is given back, which keeps the oscillation going. Plastic deformation dissipates it.'},
      {text:'They make the building stiffer, so it cannot move',why:'Plastic deformation is permanent change of shape, not extra stiffness. The building still moves; the energy is absorbed.'},
      {text:'They raise the natural frequency to match the earthquake',why:'Matching the earthquake’s frequency would cause resonance and make the oscillations larger.'}],
    explain:'When a material deforms plastically, work is done on it and the energy is dissipated (as thermal energy) instead of being returned. The building’s oscillation loses energy, so its amplitude falls: this is damping.'}
]);
}   // end of the IAL multiple-choice tabs

/* ================= IB C.4 (6z): Which Expression?, Which Row? and Explain ================= */
if(IB){
/* a string in its third harmonic at one instant (solid) and half a period later (dashed), with P (an antinode of the
   first loop) and Q (a quarter of the way along the middle loop), for Which Row? */
const swFig=(()=>{const X0=20,W=280,Y0=46,A=28;let a='',b='';
  for(let i=0;i<=120;i++){const u=i/120,x=(X0+u*W).toFixed(1),y=A*Math.sin(3*Math.PI*u);a+=(i?'L':'M')+x+','+(Y0-y).toFixed(1);b+=(i?'L':'M')+x+','+(Y0+y).toFixed(1);}
  const pt=(u,lab,dy)=>{const x=X0+u*W,y=Y0-A*Math.sin(3*Math.PI*u);return '<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="4" fill="var(--accent)"/><text x="'+(x-4).toFixed(1)+'" y="'+(y+dy).toFixed(1)+'" class="sk-t">'+lab+'</text>';};
  return '<svg class="qc-graph" viewBox="0,0,320,94" role="img" aria-label="A string fixed at both ends in its third harmonic: three loops. P is at the top of the first loop; Q is a quarter of the way along the middle loop, below the line."><path d="M'+X0+',14V78M'+(X0+W)+',14V78" fill="none" stroke="currentColor" stroke-width="2"/><path d="'+a+'" fill="none" stroke="currentColor" stroke-width="2"/><path d="'+b+'" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 4" opacity=".6"/>'+pt(1/6,'P',-9)+pt(5/12,'Q',17)+'</svg>';})();

quickCheck('expression','Which expression?',[
  {title:'Next harmonic',q:'The air in a pipe of length L, closed at one end, vibrates in its first harmonic. The speed of sound is v. What is the frequency of the next harmonic that can form in this pipe?',
    options:[{text:'[[3v|4L]]',correct:true},
      {text:'[[v|2L]]',why:'That would be the second harmonic, 2 × [[v|4L]]. A pipe closed at one end needs a node at the closed end and an antinode at the open end, so only odd harmonics form.'},
      {text:'[[v|4L]]',why:'That is the first harmonic itself: L = [[λ|4]], so f = [[v|4L]].'},
      {text:'[[3v|2L]]',why:'That is the third harmonic of a pipe open at both ends. For a closed pipe, L = [[3λ|4]], so λ = [[4L|3]].'}],
    explain:'Closed at one end: L = [[nλ|4]] with n = 1, 3, 5 … The next harmonic after the first is n = 3: λ = [[4L|3]], so f = [[v|λ]] = [[3v|4L]].'},
  {title:'Closed and open pipes',q:'A pipe open at both ends has length L and first-harmonic frequency f. What is the first-harmonic frequency of a pipe of length [[L|2]] that is closed at one end?',
    options:[{text:'f',correct:true},
      {text:'[[f|2]]',why:'Closing one end does halve the frequency of the same pipe, but this pipe is also half as long, which doubles it again.'},
      {text:'2f',why:'Halving the length doubles the frequency, but closing one end halves it: the two changes cancel.'},
      {text:'[[f|4]]',why:'A shorter pipe gives a higher frequency, not a lower one. Open: λ = 2L; closed, length [[L|2]]: λ = 4 × [[L|2]] = 2L.'}],
    explain:'Open at both ends: L = [[λ|2]], so λ = 2L. Closed at one end with length [[L|2]]: [[L|2]] = [[λ|4]], so λ = 2L again. The same wavelength and the same speed of sound give the same frequency, f.'},
  {title:'More loops',q:'A string fixed at both ends shows a standing wave with 2 loops at frequency f. The tension is kept the same and the frequency is changed until the string shows 5 loops. What is the new frequency?',
    options:[{text:'[[5f|2]]',correct:true},
      {text:'[[2f|5]]',why:'More loops means a shorter wavelength, so a higher frequency, not a lower one.'},
      {text:'5f',why:'f is already the second harmonic, not the first. The first harmonic is [[f|2]], so the fifth is 5 × [[f|2]].'},
      {text:'[[5f|4]]',why:'Each loop is half a wavelength, so λ is proportional to [[1|n]] and f to n: the frequency goes up by [[5|2]], not [[5|4]].'}],
    explain:'The tension is the same, so the wave speed is the same. With n loops, L = [[nλ|2]], so f = [[nv|2L]] is proportional to n. Going from 2 loops to 5 multiplies the frequency by [[5|2]].'},
  {title:'Counting nodes',q:'The air in a pipe of length L, closed at one end, vibrates with exactly two displacement nodes. What is the wavelength?',
    options:[{text:'[[4L|3]]',correct:true},
      {text:'[[3L|4]]',why:'The pipe holds three quarter wavelengths, L = [[3λ|4]]; rearranged, λ = [[4L|3]], not [[3L|4]].'},
      {text:'L',why:'That is a pipe open at both ends with two nodes. Closed at one end, there is a node at the closed end and an antinode at the open end.'},
      {text:'[[2L|3]]',why:'Two loops would need two nodes and three antinodes, with antinodes at both ends: that is an open pipe, not a closed one.'}],
    explain:'From the closed end: node, antinode, node, antinode at the open end. Node to antinode is [[λ|4]], so the pipe holds three of them: L = [[3λ|4]] and λ = [[4L|3]] (the third harmonic).'},
  {title:'Powder heaps',q:'A loudspeaker of frequency f sends sound into a horizontal tube closed at the far end. Fine powder in the tube collects in small heaps a distance d apart. What is the speed of sound in the air?',
    options:[{text:'2fd',correct:true},
      {text:'fd',why:'The heaps collect at the displacement nodes, which are half a wavelength apart, so λ = 2d, not d.'},
      {text:'[[fd|2]]',why:'Neighbouring nodes are [[λ|2]] apart, so λ = 2d: multiply d by 2, do not halve it.'},
      {text:'4fd',why:'4d would be the wavelength if the heaps were a quarter of a wavelength apart: that is node to antinode, not node to node.'}],
    explain:'The powder is pushed away from the antinodes and settles at the displacement nodes, which are [[λ|2]] apart. So λ = 2d and v = fλ = 2fd.'}
]);

quickCheck('whichrow','Which row is correct?',[
  rowQ({title:'Standing or travelling?',q:'Which row is correct for a standing wave?',cols:['Energy transferred along the wave','Amplitude of the points','Phase of the points between two neighbouring nodes'],
    rows:[{c:['no','varies with position','the same'],ok:true},
      {c:['yes','varies with position','the same'],why:'Energy is not propagated by a standing wave: the two travelling waves carry energy in opposite directions.'},
      {c:['no','the same everywhere','the same'],why:'The amplitude varies with position: zero at a node, largest at an antinode. Equal amplitude is a travelling wave.'},
      {c:['no','varies with position','changes steadily along the wave'],why:'Between two neighbouring nodes all the points move in phase. Phase changing steadily along the wave is a travelling wave.'}],
    explain:'A standing wave transfers no energy along it, its amplitude varies with position (nodes and antinodes), and all the points between two neighbouring nodes are in phase.'}),
  rowQ({title:'More damping',q:'A system is driven by a periodic force and its amplitude A is measured for a range of driving frequencies. The peak amplitude A₀ is at frequency f₀. The damping is then increased. Which row describes the changes in f₀ and A₀?',cols:['f₀','A₀'],
    rows:[{c:['decreases slightly','decreases'],ok:true},
      {c:['increases slightly','decreases'],why:'More damping moves the peak slightly to a lower frequency, not a higher one.'},
      {c:['decreases slightly','increases'],why:'More energy is dissipated each cycle, so the peak amplitude is lower.'},
      {c:['stays the same','decreases'],why:'The peak does not only get lower: with more damping it also moves slightly to a lower frequency, and gets broader.'}],
    explain:'Increasing the damping makes the resonance peak lower and broader, and moves it slightly to a lower frequency.'}),
  rowQ({title:'Water in a bottle',q:'A student blows across the top of a bottle that is partly filled with water, and a first-harmonic standing wave forms in the air. Some water is then poured out, and the student blows again to make the first harmonic. Which row is correct?',cols:['Displacement of the air at the water surface','Frequency of the first harmonic'],
    rows:[{c:['node','decreases'],ok:true},
      {c:['antinode','decreases'],why:'The water surface is a closed end: the air there cannot move, so it is a displacement node.'},
      {c:['node','increases'],why:'Pouring water out makes the air column longer. L = [[λ|4]], so the wavelength is longer and the frequency lower.'},
      {c:['node','stays the same'],why:'The length of the air column has changed, so the wavelength of the first harmonic, and its frequency, change too.'}],
    explain:'The air column is closed at the water and open at the top: a node at the water surface and an antinode at the top, so L = [[λ|4]]. A longer column gives a longer wavelength and, with the same speed of sound, a lower frequency.'}),
  rowQ({title:'Two points on a string',q:'A string fixed at both ends vibrates in its third harmonic. The diagram shows it at one instant (solid line) and half a period later (dashed line). Which row compares the motion of P and Q?',pre:swFig,cols:['Frequency','Amplitude','Phase difference'],
    rows:[{c:['the same','larger at P','π rad'],ok:true},
      {c:['different','larger at P','π rad'],why:'Every point on a standing wave oscillates at the same frequency, the frequency of the wave.'},
      {c:['the same','the same','π rad'],why:'The amplitude varies with position: P is at an antinode, Q is closer to a node.'},
      {c:['the same','larger at P','0'],why:'P and Q are in neighbouring loops, on opposite sides of a node: they move in antiphase, π rad apart.'}],
    explain:'All points oscillate at the same frequency. P is at an antinode, so its amplitude is the largest; Q is nearer a node. Points in neighbouring loops are in antiphase: a phase difference of π rad.'}),
  rowQ({title:'Warmer air',q:'The frequency of the first harmonic in an organ pipe is measured. The air in the pipe then warms up, so the speed of sound in it increases. What is true for the first harmonic now?',cols:['Frequency','Wavelength'],
    rows:[{c:['increases','unchanged'],ok:true},
      {c:['increases','increases'],why:'The wavelength is fixed by the length of the pipe (λ = 2L or 4L), which has not changed.'},
      {c:['unchanged','unchanged'],why:'v = fλ: with the same wavelength and a higher speed, the frequency must be higher.'},
      {c:['decreases','unchanged'],why:'f = [[v|λ]]: a faster speed with the same wavelength gives a higher frequency, not a lower one.'}],
    explain:'The length of the pipe sets the wavelength of each harmonic, so the wavelength is unchanged. f = [[v|λ]], so a higher speed of sound gives a higher frequency.'})
]);

quickCheck('explain','Which statement?',[
  {title:'Forming a standing wave',q:'A guitar string is plucked and a standing wave forms on it. How does it form?',
    options:[{text:'Waves travel along the string, reflect at the fixed ends, and the incident and reflected waves superpose',correct:true},
      {text:'Two waves of different frequencies travel in opposite directions and superpose',why:'A standing wave needs two identical waves: the same frequency, wavelength and amplitude, travelling in opposite directions.'},
      {text:'The wave stops travelling when it reaches a fixed end, and the string then vibrates where it is',why:'The wave reflects at the fixed end; it does not stop. The standing wave is the superposition of the incident and reflected waves.'},
      {text:'The reflected waves cancel everywhere except at the nodes',why:'It is the other way round: the waves cancel at the nodes, where the displacement is always zero.'}],
    explain:'The travelling wave reflects at the fixed ends. The incident and reflected waves, identical but travelling in opposite directions, superpose; only for certain wavelengths does this give a standing wave.'},
  {title:'Neighbouring loops',q:'X and Y are two points on a standing wave, in neighbouring loops (on either side of one node). Which statements are correct?<br>I. X and Y oscillate with the same frequency.<br>II. X and Y oscillate π rad out of phase.<br>III. X and Y oscillate with the same amplitude.',
    options:[{text:'I and II only',correct:true},
      {text:'I and III only',why:'II is correct: points on either side of a node move in antiphase. III is not always true: the amplitude depends on how far each point is from a node.'},
      {text:'II and III only',why:'I is correct: every point on a standing wave oscillates at the frequency of the wave. III is not always true.'},
      {text:'I, II and III',why:'III is not always true: the amplitude varies with position, so X and Y have the same amplitude only if they are the same distance from a node.'}],
    explain:'All the points oscillate at the same frequency. Points in the same loop are in phase; points in neighbouring loops are in antiphase (π rad). The amplitude varies with position along the wave.'},
  {title:'Natural frequency',q:'What is meant by the natural frequency of a system?',
    options:[{text:'The frequency at which it oscillates when it is displaced and released, with no driving force',correct:true},
      {text:'The frequency of the periodic force that drives it',why:'That is the driving frequency. A forced oscillation is at the driving frequency, which need not be the natural frequency.'},
      {text:'The frequency at which it oscillates when it is critically damped',why:'A critically damped system does not oscillate at all: it returns to equilibrium without overshooting.'},
      {text:'The highest frequency at which it can be made to oscillate',why:'A system can be driven at any frequency. The natural frequency is the one at which it oscillates freely.'}],
    explain:'The natural frequency is the frequency of free oscillations: the system is displaced, released and left to oscillate with no driving force. Driving it at this frequency gives resonance.'},
  {title:'Critical damping',q:'The suspension of a Mars rover is critically damped. What does this mean?',
    options:[{text:'After a bump it returns to its equilibrium position in the shortest time, without overshooting',correct:true},
      {text:'After a bump it oscillates with an amplitude that falls quickly',why:'That is light (under-) damping: the system still oscillates while its amplitude decreases.'},
      {text:'After a bump it returns to equilibrium very slowly, without overshooting',why:'That is heavy damping: no oscillation, but it takes longer than critical damping to return.'},
      {text:'It does not move at all when the rover drives over a bump',why:'The suspension is displaced by the bump; damping only decides how it returns to equilibrium.'}],
    explain:'Critical damping: the motion stops in the minimum time, without overshooting the equilibrium position (no oscillation). Heavy damping also has no overshoot, but returns more slowly.'},
  {title:'A useful effect',q:'Which is a useful effect of resonance?',
    options:[{text:'A microwave oven heats food: the frequency of the microwaves equals a natural frequency of water molecules',correct:true},
      {text:'A footbridge sways when a crowd walks across it in step',why:'This is resonance, but it is destructive: a large amplitude can damage the bridge.'},
      {text:'Shock absorbers stop a car’s body bouncing after a bump',why:'That is damping, which reduces the amplitude. It is used to prevent resonance, not to make use of it.'},
      {text:'A child on a swing slows down when no one pushes',why:'That is a free oscillation losing energy to damping: nothing is driving it, so there is no resonance.'}],
    explain:'In a microwave oven the driving frequency equals a natural frequency of the water molecules, so there is maximum transfer of energy to them and the food heats up. Bridges swaying and buildings shaking in earthquakes are destructive effects of resonance.'}
]);
}
