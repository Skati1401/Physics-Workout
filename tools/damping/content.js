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
   IAL: A, stiffness, f₀ for the natural frequency, g = 9.81 N kg⁻¹. */
const LV='%%LV%%',IB=LV==='ib';
const LQ='&level='+LV;
const R3=x=>+(+x).toPrecision(3),R4=x=>+(+x).toPrecision(4);
const g2=x=>Number(x).toPrecision(2),c3=x=>calcNum(R3(x)),c4=x=>calcNum(R4(x));
const wk=(g,st)=>g.join('<br>')+'||'+st.join('<br>');
const fr=(a,b)=>'<span class="frac"><span>'+a+'</span><span>'+b+'</span></span>';
const RT=s=>'<span class="rtw">√<span class="rt">'+s+'</span></span>';
const TS='T = 2π'+RT(fr('m','k'));
const KN=IB?'spring constant':'stiffness';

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

/* ================= 1. DAMPING (frames animations/damping.html, 9ab) ================= */
exploreFrameQ('damping','Types of damping','Choose <b>None</b>, <b>Light</b>, <b>Critical</b> or <b>Heavy</b> damping, then press <b>Let go</b> and watch the displacement–time graph. Switch the graph to <b>E vs t</b> to see where the energy goes, and use <b>Compare all four</b> to put the four traces on one set of axes. When you are ready, press <b>Questions</b> in the animation.',
  'animations/damping.html','level='+LV,'Types of damping animation: a mass on a spring with no, light, critical or heavy damping, beside its displacement–time or energy–time graph','types of damping');

/* ================= 2. RESONANCE (frames animations/oscillations.html) ================= */
exploreFrameQ('resonance','Forced oscillations and resonance','A vibration generator drives a mass on a spring. Press <b>Play</b>, then change the driving frequency with the dial, the slider or the arrow keys, and let the amplitude settle each time. Find the frequency that gives the largest amplitude, then add damping with the <b>Card disc</b> or <b>Large card</b> and see what happens to the peak. When you are ready, press <b>Questions</b> in the animation.',
  'animations/oscillations.html','level='+LV,'Forced oscillations animation: a mass on a spring driven by a vibration generator, with a graph of amplitude against driving frequency','forced oscillations');

/* ================= 3. BRIDGE GAME (frames animations/bridge-resonance.html?show=predict, 9t) ================= */
exploreFrameQ('bridge','Stop the bridge wobbling','You are given a bridge or a building and what drives it: walkers, a marching crowd, the wind or an earthquake. Predict whether it will wobble dangerously, choose a fix, then press <b>Check</b> to run it and pick your reasons.',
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
{
  $('#panel-calc .acts').insertAdjacentHTML('beforebegin','<p class="consts">Give answers to 3 s.f.</p>');
  const cards=[
    ['Natural frequency and resonance',TS+' and f = [[1|T]]','',[nf_q1,nf_q2]],
    ['Driving frequency','v = [[d|t]] and f = [[1|t]]','',[bp_q1,bp_q2]],
    ['Energy and damping','E = ½kA²','',[en_q1,en_q2]]
  ];
  cards.forEach((c,i)=>calcAct('calc',c[0],c[2],Object.assign([calcFix(c[3][0],71+2*i)],{cycle:c[3]}),null,c[1]));
  pairActs('calc',0,1);
}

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
