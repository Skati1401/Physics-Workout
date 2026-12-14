/* ================= A.5 Relativity (IB, HL only): rebuilt in the IAL/IB format, TODO 6ab, 14 Dec 2026 =================
   Built by tools/relativity/build.py into relativity.html. Edit the source, never the built page.
   Format (tools/handoffs/ial-workouts.md, Alex 6 Dec 2026): a tab per animation (nothing under the frame), Calculations
   (one question on screen per equation, Next question cycles through its kinds), then three multiple-choice tabs.
   Replaces the old-format page of 21 Nov 2026 (TODO 5x, 5ae, 5af: Warm Up, Light Clock, Time Dilation, Length Contraction,
   Muons, Muon Numbers, Space–Time, Simultaneity, Transformations, Exam, Sum Up). Its Calculate generators are kept (their
   wording was checked against the mark schemes in 5af) and regrouped one card per equation; its quick checks moved to
   the MCQ tabs; the Warm Up, cloze, Order, Sort, Exam and Sum Up went (no small activities in this format). Old tab
   links (#dilation, #simul, #exam …) open the tab that holds that content now (the map just below).
   Frames: animations/time-dilation.html (part=clock, part=muon; no Questions mode, as the papers have no light-clock
   question) and animations/spacetime-diagram.html (no part, so its Show row and Explore | Questions stay: the six views,
   and Questions for the drawing kinds: world line, x′ axis, light signal, plot an event, first event, ship’s clock).
   A.5 (IB guide 2025) is all additional HL: reference frames, Galilean relativity (x′ = x − vt, t′ = t, u′ = u − v), the
   postulates, the Lorentz transformation and relativistic velocity addition, the invariant interval, proper time and
   proper length, Δt = γΔt₀, L = L₀/γ, simultaneity, space–time diagrams with tan θ = v/c, and the muon evidence.
   Which three MC kinds (IB Physics Question Index, 14 Dec 2026): only 10 A.5 MCs, all P1A 2025–2026 and all reserved
   (mock exam), so kinds only: calculate a value 3 and choose the expression 2 (covered by the Calculations cards:
   a pendulum’s period, a ratio of lengths, velocity addition, γvt for a muon), recall and definitions 2 (Explain), pick
   the correct row 2 (Which Row?), choose the diagram 1. The written P2/P3 kinds (tools/handoffs/5x-relativity.md and
   5ae-spacetime.md) are mostly read-a-space–time-diagram parts, so the third tab is Read the Diagram.
   Question kinds modelled on (scenario, numbers and wording changed; nothing copied; R = reserved, for the kind only):
   Read the Diagram: P1A HL Nov 2025 TZ3 Q8 R (choose the world line); P3 May 2024 TZ1 Q5(a) R, May 2019 TZ2 Q7(a), Nov 2020
   Q5(a)(i) (speed from the slope); P3 May 2024 TZ2 Q5(c) R, Nov 2019 Q4(c)(ii), May 2017 TZ1 Q4(d)(ii) (order of events in
   S′, lines parallel to x′); P1A HL Nov 2025 TZ1 Q9 R, P3 May 2023 TZ1 Q4(b)(ii) R (a curve of constant interval and the
   ship’s clock); P2 May 2026 TZ2 Q5(b) R, P3 May 2017 TZ2 Q5(c)(iii) (the interval read from the diagram).
   Which Row?: P1A HL May 2026 TZ2 Q9 R, May 2025 TZ1 Q9 R (velocity addition between two craft; light still c, P3 Nov 2024
   Q3(b) R); P3 May 2023 TZ1 Q5(c), (d) R, May 2017 TZ2 Q4 (muons in each frame); P1A HL May 2025 TZ3 Q9 R, P3 May 2017
   TZ1 Q4(a) (a moving clock; contraction only along the motion); P3 May 2018 TZ2 Q5(c), Nov 2019 Q4(b) (proper time and
   proper length in one trip); P3 Nov 2020 Q4(a), May 2018 TZ2 Q3(a) (what Galilean relativity assumes and predicts).
   Explain: P3 Nov 2020 Q3(b), Nov 2019 Q3(a), May 2019 TZ1 Q3(c) (postulates); P3 May 2023 TZ2 Q3(a) R, Nov 2018 Q3(a)
   (inertial frame); P1A HL May 2026 TZ1 Q10 R, TZ3 Q9 R (proper time); P2 May 2026 TZ2 Q5(a) R, P3 Nov 2020 Q4(b)(ii)
   (proper length); P3 Nov 2023 TZ2 Q3(b) R, May 2017 TZ2 Q4 (muon evidence); P3 May 2018 TZ2 Q5(a) (invariant).
   Calculations (generators from the old page, papers in its 5x and 5ae hand-offs): time dilation (kind 7), length
   contraction (kind 9), muons (kinds 2 to 6), speed from the diagram and the ship’s clock (5ae kinds 1, 4), Galilean
   transformation (5ae kind 19), Lorentz transformation and simultaneity (5ae kinds 11, 13, 17), velocity addition (5ae
   kind 18), the interval (5ae kinds 14, 16).
   Feedback worded from the mark schemes as checked in 5af and 5ah: P3 Nov 2023 TZ2 Q3(b) (more muons detected than
   expected, therefore the lifetime is dilated); P3 May 2023 TZ1 Q5(d) (the count cannot depend on the frame); P3 May 2024
   TZ1 Q5(b)(ii), Nov 2019 Q4(c)(ii) (lines parallel to x′ to the ct′ axis); P3 May 2018 TZ2 Q5(a) (same in every inertial
   frame); P3 Nov 2020 Q4(a) (time is absolute); P3 May 2018 TZ2 Q5(c), May 2023 TZ2 Q4(f) (proper time: both events at
   the same place).
   c = 3.00 × 10⁸ m s⁻¹. Muons: half-life at rest 1.5 µs, as in animations/time-dilation.html. The questions use other
   speeds and heights than the animations' fixed runs (0.99c and 2.00 km; 0.60c on the space–time diagram). */
try{const to={overview:'clock',dilation:'calc',contraction:'calc',muonnums:'calc',simul:'spacetime',transform:'spacetime',exam:'explain',sumup:'explain'}[location.hash.slice(1)];if(to)history.replaceState(null,'','#'+to);}catch(e){}
const LV='%%LV%%';   // the page's level (ib), filled in by build.py
const rowQ=o=>{const n=o.cols.length,row=c=>'<span class="row-opt" style="--nc:'+n+'">'+c.map(x=>'<span>'+x+'</span>').join('')+'</span>';
  return {title:o.title,ctx:o.ctx,q:o.q,pre:(o.pre||'')+'<div class="row-head" style="--nc:'+n+'" aria-hidden="true">'+o.cols.map(x=>'<span>'+x+'</span>').join('')+'</div>',
    options:o.rows.map(r=>({text:row(r.c),correct:r.ok,why:r.why})),explain:o.explain};};
// sketch options get the two- or four-across grid of the SHM page
const sketchQs=panel=>{const host=document.getElementById('panel-'+panel);if(!host)return;
  const run=()=>$$('.qc-item',host).forEach(b=>{if(b.querySelector('.pred-opt svg.sk'))b.classList.add('qc-sketch');});
  run();new MutationObserver(run).observe(host,{childList:true,subtree:true});};

/* ---- numbers and working (from the old page) ---- */
const R3=x=>+(+x).toPrecision(3),R4=x=>+(+x).toPrecision(4);
const gam=b=>1/Math.sqrt(1-b*b);
// a fraction inside a fraction or a root (FR() draws only one level)
const fr=(a,b)=>'<span class="frac"><span>'+a+'</span><span>'+b+'</span></span>';
const VC=fr('v²','c²');
// "2.01 × 10⁻⁵" with s significant figures
const sci=(x,s)=>{const t=(+x).toExponential((s||3)-1).split('e');return t[0]+' × 10'+String(+t[1]).replace('-','⁻').replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);};
const f3=x=>R3(x).toPrecision(3), f4=x=>R4(x).toPrecision(4);
const wk=(g,st)=>g.join('<br>')+'||'+st.join('<br>');
// γ to 4 s.f. from v (as a multiple of c): the lines of working, then the value
const bS=b=>String(b).length<4?b.toFixed(2):String(b);   // 0.6 → 0.60, 0.995 stays
const gamLines=b=>['γ = '+fr('1','√(1 − '+VC+')'),'γ = '+fr('1','√(1 − '+bS(b)+'²)'),'γ = '+f4(gam(b))];
// v from γ, one rearranging step per line
const vFromGam=g=>{const k=R4(1/(g*g)),q=R4(1-k),v=R3(Math.sqrt(q));
  return {v:v,lines:[fr('1','√(1 − '+VC+')')+' = '+g,'√(1 − '+VC+') = [[1|'+g+']]','1 − '+VC+' = '+k.toFixed(4),VC+' = '+q.toFixed(4),fr('v','c')+' = √'+q.toFixed(4),'v = '+v.toFixed(3)+'c']};};
const THALF=1.5;
const CC='Use c = 3.00 × 10⁸ m s⁻¹. Where an answer has a × 10 box, type the power of ten in it.';
// Q1: proper time from the dilated time (a rearrangement of Δt = γΔt₀)
const V4=[0.6,0.8,0.96,0.28];
const td_q1=rnd=>{
  const b=calcPick(rnd,V4),g=f4(gam(b)),bs=b.toFixed(2);
  if(rnd()<0.5){
    const T=calcPick(rnd,[10.0,12.0,15.0,20.0,25.0,30.0]),a=R3(T/g),who=calcPick(rnd,['A space probe','A robot cargo ship','An uncrewed spaceship']);
    return {q:who+' flies to a distant planet at '+bs+'c. Mission control on the Earth measures the journey as '+T.toFixed(1)+' years. The time for the journey on the '+(who==='A space probe'?'probe':'ship')+'’s own clock is',unit:'years',answer:a,
      working:wk(['v = '+bs+'c','Δt = '+T.toFixed(1)+' years','Δt₀ = ?'],gamLines(b).concat(['Δt = γΔt₀',T.toFixed(1)+' = '+g+'Δt₀','Δt₀ = [['+T.toFixed(1)+'|'+g+']]','Δt₀ = '+f3(a)+' years']))};}
  const T=calcPick(rnd,[1.00,1.20,1.50,2.00,2.50]),a=R3(T/g),who=calcPick(rnd,[['Arjun','his'],['Sofia','her'],['Kenji','his'],['Linh','her']]);
  return {q:'A spaceship passes a space station at '+bs+'c. The station’s crew measure the time between two flashes of a lamp on the ship, which '+who[0]+' switches on and off at '+who[1]+' desk, as '+T.toFixed(2)+' s. The time between the flashes measured by '+who[0]+' is',unit:'s',answer:a,
    working:wk(['v = '+bs+'c','Δt = '+T.toFixed(2)+' s','Δt₀ = ?'],gamLines(b).concat(['Δt = γΔt₀',T.toFixed(2)+' = '+g+'Δt₀','Δt₀ = [['+T.toFixed(2)+'|'+g+']]','Δt₀ = '+f3(a)+' s']))};};
// Q2: v from two measured times (γ, then a root), or a journey time worked in two steps
const G6=[1.25,1.5,2,2.5,4,5];
const td_q2=rnd=>{
  if(rnd()<0.5){
    const g=calcPick(rnd,G6),t0=calcPick(rnd,[1.00,2.00,0.500,4.00]),t=R3(g*t0),gs=g.toPrecision(3),r=vFromGam(gs);
    return {q:'A clock on a fast spaceship ticks every '+t0.toFixed(t0<1?3:2)+' s, measured by the crew. Observers on a space station measure '+t.toPrecision(3)+' s between the ticks. The speed of the spaceship, as a multiple of c, is',unit:'c',answer:r.v,
      hints:['Which time is the proper time? Find γ from the two times.','Substitute γ and rearrange for '+fr('v','c')+'.'],
      working:wk(['Δt₀ = '+t0.toFixed(t0<1?3:2)+' s','Δt = '+t.toPrecision(3)+' s','v = ?'],['Δt = γΔt₀',t.toPrecision(3)+' = '+t0.toFixed(t0<1?3:2)+'γ','γ = [['+t.toPrecision(3)+'|'+t0.toFixed(t0<1?3:2)+']]','γ = '+gs].concat(r.lines))};}
  const b=calcPick(rnd,V4),g=f4(gam(b)),bs=b.toFixed(2),D=calcPick(rnd,[4.2,6.0,8.6,12.0,16.0,24.0]),T=R4(D/b),a=R3(T/g),star=calcPick(rnd,['a star','an exoplanet','a nearby star system']);
  return {q:'A crewed spaceship flies at '+bs+'c to '+star+' '+D.toFixed(1)+' light-years from the Earth (distance measured from the Earth). The journey time measured by the crew is',unit:'years',answer:a,
    hints:['In the Earth’s frame, light travels 1 light-year in 1 year, so the ship takes [[distance|speed]] years.','The crew’s clock measures the proper time Δt₀.'],
    working:wk(['d = '+D.toFixed(1)+' ly','v = '+bs+'c','Δt₀ = ?'],['Δt = [[d|v]]','Δt = [['+D.toFixed(1)+'|'+bs+']]','Δt = '+f4(T)+' years'].concat(gamLines(b),['Δt = γΔt₀',f4(T)+' = '+g+'Δt₀','Δt₀ = [['+f4(T)+'|'+g+']]','Δt₀ = '+f3(a)+' years']))};};
// Q1: the proper length from a contracted length (a rearrangement of L = L₀/γ)
const lc_q1=rnd=>{
  const b=calcPick(rnd,V4),g=f4(gam(b)),bs=b.toFixed(2);
  if(rnd()<0.5){
    const L=calcPick(rnd,[36.0,48.0,60.0,72.0,90.0,120]),a=R3(L*g),what=calcPick(rnd,['A spaceship','A rocket','An interstellar probe']);
    return {q:what+' flies past a space station at '+bs+'c. The station’s crew measure its length as '+L.toPrecision(3)+' m. The length measured by people on board is',unit:'m',answer:a,
      working:wk(['v = '+bs+'c','L = '+L.toPrecision(3)+' m','L₀ = ?'],gamLines(b).concat(['L = [[L₀|γ]]',L.toPrecision(3)+' = [[L₀|'+g+']]','L₀ = '+L.toPrecision(3)+' × '+g,'L₀ = '+f3(a)+' m']))};}
  const L=calcPick(rnd,[3.0,4.5,6.0,7.5,9.0]),a=R3(L*g);
  return {q:'A probe flies between two planets at '+bs+'c. In the probe’s frame the distance between the planets is '+L.toFixed(1)+' × 10⁸ km. The distance in the planets’ frame is',unit:'× 10⁸ km',answer:a,
    working:wk(['v = '+bs+'c','L = '+L.toFixed(1)+' × 10⁸ km','L₀ = ?'],gamLines(b).concat(['L = [[L₀|γ]]',L.toFixed(1)+' = [[L₀|'+g+']]','L₀ = '+L.toFixed(1)+' × '+g,'L₀ = '+f3(a)+' × 10⁸ km']))};};
// Q2: the speed that gives a contraction (γ, then a root), or a trip timed in the probe's frame in two steps
const lc_q2=rnd=>{
  if(rnd()<0.5){
    const g=calcPick(rnd,G6),L0=calcPick(rnd,[60,80,120,150,200,240]),L=R3(L0/g),gs=(L0/L).toPrecision(4),r=vFromGam(gs);
    return {q:'A spaceship is '+L0+' m long, measured by its crew. It flies straight through a docking ring, and the ring’s crew measure the ship as '+L.toPrecision(3)+' m long. The speed of the ship, as a multiple of c, is',unit:'c',answer:r.v,
      hints:['Which length is the proper length? Find γ from the two lengths.','Substitute γ and rearrange for '+fr('v','c')+'.'],
      working:wk(['L₀ = '+L0+' m','L = '+L.toPrecision(3)+' m','v = ?'],['L = [[L₀|γ]]',L.toPrecision(3)+' = [['+L0+'|γ]]','γ = [['+L0+'|'+L.toPrecision(3)+']]','γ = '+gs].concat(r.lines))};}
  const b=calcPick(rnd,V4),g=f4(gam(b)),bs=b.toFixed(2),D=calcPick(rnd,[5.0,7.5,10.0,15.0,20.0]),L=R4(D/g),a=R3(L/b);
  return {q:'Two stars are '+D.toFixed(1)+' light-years apart, measured from the Earth, where both are at rest. A probe flies from one to the other at '+bs+'c. In the probe’s frame, the trip takes',unit:'years',answer:a,
    hints:['In the probe’s frame the distance between the stars is contracted.','The stars move past the probe at '+bs+'c, and light travels 1 light-year in 1 year: time = [[distance|speed]].'],
    working:wk(['L₀ = '+D.toFixed(1)+' ly','v = '+bs+'c','t = ?'],gamLines(b).concat(['L = [[L₀|γ]]','L = [['+D.toFixed(1)+'|'+g+']]','L = '+f4(L)+' ly','t = [[L|v]]','t = [['+f4(L)+'|'+bs+']]','t = '+f3(a)+' years']))};};
const MV=[0.98,0.995,0.998],MH=[3.0,4.5,6.0,8.0,10.0,12.0];
// speed of a muon in m s⁻¹, written as in the working
const vms=b=>R4(b*3e8);
// Q1: the flight time without relativity (a rearrangement of v = d/t)
const mu_q1=rnd=>{
  const b=calcPick(rnd,MV.concat([0.99])),h=calcPick(rnd,MH),v=vms(b),t=R3(h*1000/v*1e6),where=calcPick(rnd,['are made '+h.toFixed(1)+' km above sea level','pass a detector on a research balloon '+h.toFixed(1)+' km above sea level','pass a detector on an aircraft flying '+h.toFixed(1)+' km above sea level']);
  return {q:'Muons '+where+' and travel straight down at '+b+'c. Ignoring relativity, the time they take to reach sea level is',unit:'µs',answer:t,
    working:wk(['d = '+h.toFixed(1)+' km = '+calcNum(h*1000)+' m','v = '+b+' × 3.00 × 10⁸ = '+sci(v,4)+' m s⁻¹','t = ?'],['v = [[d|t]]',sci(v,4)+' = [['+calcNum(h*1000)+'|t]]','t = [['+calcNum(h*1000)+'|'+sci(v,4)+']]','t = '+sci(t*1e-6,3)+' s = '+f3(t)+' µs'])};};
// Q2: the percentage that arrives in the Earth's frame (dilated half-life), or the distance in which half survive
const mu_q2=rnd=>{
  const b=calcPick(rnd,MV),g=f4(gam(b)),v=vms(b),T=R4(g*THALF);
  if(rnd()<0.5){
    const h=calcPick(rnd,MH),t=R4(h*1000/v*1e6),n=R4(t/T),p=R3(100*Math.pow(0.5,n));
    return {q:'Muons are made '+h.toFixed(1)+' km above sea level and travel down at '+b+'c. Their half-life at rest is 1.5 µs. In the Earth’s frame, the percentage of them that reach sea level is',unit:'%',answer:p,
      hints:['Find γ, then the muons’ half-life in the Earth’s frame: γ × 1.5 µs.','Find the time for the trip in the Earth’s frame: t = [[d|v]].','Number of half-lives n = [[t|half-life]]; the fraction left is (½)ⁿ.'],
      working:wk(['d = '+calcNum(h*1000)+' m','v = '+sci(v,4)+' m s⁻¹','T½ at rest = 1.5 µs','percentage = ?'],gamLines(b).concat(['T½ = γ × 1.5 µs','T½ = '+g+' × 1.5','T½ = '+f4(T)+' µs','t = [[d|v]]','t = [['+calcNum(h*1000)+'|'+sci(v,4)+']]','t = '+f4(t)+' µs','n = [['+f4(t)+'|'+f4(T)+']]','n = '+f4(n),'fraction = (½)<sup>'+f4(n)+'</sup>','fraction = '+R3(Math.pow(0.5,n)),'percentage = '+f3(p)+' %']))};}
  const d=R3(v*T*1e-6/1000);
  return {q:'Muons travel at '+b+'c. Their half-life at rest is 1.5 µs. In the Earth’s frame, the distance they travel while half of them decay is',unit:'km',answer:d,
    hints:['Find γ, then the muons’ half-life in the Earth’s frame: γ × 1.5 µs.','Distance = speed × time, with the time in seconds.'],
    working:wk(['v = '+sci(v,4)+' m s⁻¹','T½ at rest = 1.5 µs','d = ?'],gamLines(b).concat(['T½ = γ × 1.5 µs','T½ = '+g+' × 1.5','T½ = '+f4(T)+' µs = '+sci(T*1e-6,4)+' s','d = vT½','d = '+sci(v,4)+' × '+sci(T*1e-6,4),'d = '+calcNum(R3(v*T*1e-6))+' m = '+f3(d)+' km']))};};
// Q1: the height in the Earth's frame from the contracted height (a rearrangement of L = L₀/γ)
const mm_q1=rnd=>{
  const b=calcPick(rnd,MV),g=f4(gam(b)),L=calcPick(rnd,[300,400,500,600,750,900]),a=R3(L*g/1000);
  return {q:'Muons travel straight down at '+b+'c. In the muons’ frame, the distance from where they are made to sea level is '+L+' m. The height where they are made, measured from the Earth, is',unit:'km',answer:a,
    working:wk(['v = '+b+'c','L = '+L+' m','L₀ = ?'],gamLines(b).concat(['L = [[L₀|γ]]',L+' = [[L₀|'+g+']]','L₀ = '+L+' × '+g,'L₀ = '+calcNum(R3(L*g))+' m = '+f3(a)+' km']))};};
// Q2: the percentage that arrives, worked in the muons' frame (contracted distance, half-life at rest)
const mm_q2=rnd=>{
  const b=calcPick(rnd,MV),g=f4(gam(b)),v=vms(b),h=calcPick(rnd,MH),L=R4(h*1000/g),t=R4(L/v*1e6),n=R4(t/THALF),p=R3(100*Math.pow(0.5,n));
  return {q:'Muons are made '+h.toFixed(1)+' km above sea level (measured from the Earth) and travel down at '+b+'c. Their half-life at rest is 1.5 µs. Working in the muons’ frame, the percentage of them that reach sea level is',unit:'%',answer:p,
    hints:['In the muons’ frame the atmosphere is contracted: L = [[L₀|γ]].','Sea level moves up to the muons at '+b+'c: t = [[L|v]].','The muons are at rest in their own frame, so use the half-life at rest: n = [[t|1.5 µs]], and the fraction left is (½)ⁿ.'],
    working:wk(['L₀ = '+calcNum(h*1000)+' m','v = '+sci(v,4)+' m s⁻¹','T½ = 1.5 µs','percentage = ?'],gamLines(b).concat(['L = [[L₀|γ]]','L = [['+calcNum(h*1000)+'|'+g+']]','L = '+calcNum(L)+' m','t = [[L|v]]','t = [['+calcNum(L)+'|'+sci(v,4)+']]','t = '+f4(t)+' µs','n = [['+f4(t)+'|1.5]]','n = '+f4(n),'fraction = (½)<sup>'+f4(n)+'</sup>','fraction = '+R3(Math.pow(0.5,n)),'percentage = '+f3(p)+' %']))};};
const STV=[0.28,0.5,0.8,0.96];
const m3=x=>f3(x).replace('-','−'), m4=x=>f4(x).replace('-','−');
const n1=x=>(+x).toFixed(1), d1=x=>Number.isInteger(+x)?n1(x):calcNum(x);
const pq=x=>x<0?'('+m4(x)+')':m4(x);
const uvc=fr('u − v','1 − '+fr('uv','c²'));
// Q1: the speed from the slope (tan θ = v/c, rearranged for v), from the angle of the ct′ axis or two events on a world line
const st_q1=rnd=>{
  if(rnd()<0.5){
    const th=calcPick(rnd,[14,20,25,30,35,40]),t=Math.tan(th*Math.PI/180),a=R3(t),who=calcPick(rnd,['a spaceship','a space probe','a robot cargo ship']);
    return {q:'On a space–time diagram drawn in the Earth’s frame S, the ct′ axis of '+who+'’s frame S′ makes an angle of '+th+'° with the ct axis. The speed of '+who.replace(/^an? /,'the ')+', as a multiple of c, is',unit:'c',answer:a,
      working:wk(['θ = '+th+'°','v = ?'],['tan θ = [[v|c]]','tan '+th+'° = [[v|c]]','[[v|c]] = '+f4(t),'v = '+f3(a)+'c'])};}
  const b=calcPick(rnd,[0.25,0.4,0.75,0.8]),cdt=calcPick(rnd,[2.0,4.0]),x1=calcPick(rnd,[0.5,1.0,1.5]),c1=calcPick(rnd,[0.5,1.0,1.5]),dx=b*cdt;
  return {q:'On a space–time diagram of the Earth’s frame, the world line of a space probe passes through the events (x = '+n1(x1)+' ly, ct = '+n1(c1)+' ly) and (x = '+n1(x1+dx)+' ly, ct = '+n1(c1+cdt)+' ly). The speed of the probe, as a multiple of c, is',unit:'c',answer:R3(b),
    working:wk(['Δx = '+n1(x1+dx)+' − '+n1(x1)+' = '+n1(dx)+' ly','cΔt = '+n1(c1+cdt)+' − '+n1(c1)+' = '+n1(cdt)+' ly','v = ?'],['tan θ = [[v|c]]','tan θ = [[Δx|cΔt]]','[[v|c]] = [['+n1(dx)+'|'+n1(cdt)+']]','v = '+f3(b)+'c'])};};
// Q2: the time on the ship's clock when it arrives (proper time), or where the ship is in S when its clock shows a time
const st_q2=rnd=>{
  const b=calcPick(rnd,STV),g=f4(gam(b)),bs=bS(b);
  if(rnd()<0.5){
    const T=calcPick(rnd,[4.0,5.0,6.0,7.5,10.0]),D=+(b*T).toFixed(2),a=R3(T/+g);
    return {q:'A spaceship leaves the Earth at ct = 0 and travels at '+bs+'c to a space station '+d1(D)+' ly away, at rest relative to the Earth. The time on the ship’s clock when it reaches the station is',unit:'years',answer:a,
      hints:['In the Earth’s frame, time = [[distance|speed]]: light travels 1 ly in 1 year.','The ship’s clock is present at both events (leaving the Earth, reaching the station), so it measures the proper time: Δt = γΔt₀.'],
      working:wk(['v = '+bs+'c','x = '+d1(D)+' ly','Δt₀ = ?'],['t = [[x|v]]','t = [['+d1(D)+'|'+bs+']]','t = '+n1(T)+' years'].concat(gamLines(b),['Δt = γΔt₀',n1(T)+' = '+g+' × Δt₀','Δt₀ = [['+n1(T)+'|'+g+']]','Δt₀ = '+f3(a)+' years']))};}
  const n=calcPick(rnd,[1.0,2.0,3.0,4.0]),t=R4(n*+g),x=R3(b*t);
  return {q:'A spaceship passes the Earth at ct = 0, when its clock and the Earth’s clocks all read zero, and moves away at '+bs+'c. Event E happens on the ship when the ship’s clock reads '+n1(n)+' years. In the Earth’s frame, the distance of event E from the Earth is',unit:'ly',answer:x,
    hints:['The ship’s clock is at the start and at E, so '+n1(n)+' years is the proper time. In the Earth’s frame the time is longer: Δt = γΔt₀.','Distance = speed × time: at '+bs+'c for t years the ship goes '+bs+' × t light-years.'],
    working:wk(['v = '+bs+'c','Δt₀ = '+n1(n)+' years','x = ?'],gamLines(b).concat(['Δt = γΔt₀','Δt = '+g+' × '+n1(n),'Δt = '+f4(t)+' years','x = vt','x = '+bs+' × '+f4(t),'x = '+f3(x)+' ly']))};};
// Q1: the speed for which two events are simultaneous (Δt′ = 0, rearranged for v)
const sm_q1=rnd=>{
  const r=calcPick(rnd,[0.25,0.4,0.5,0.75,0.8]),dx=calcPick(rnd,[2.0,4.0]),cdt=r*dx,xa=calcPick(rnd,[0.5,1.0,1.5]),ca=calcPick(rnd,[1.0,1.5,2.0]);
  return {q:'In the Earth’s frame S, event A is at x = '+n1(xa)+' ly, ct = '+n1(ca)+' ly, and event B is at x = '+n1(xa+dx)+' ly, ct = '+n1(ca+cdt)+' ly. A spaceship moves in the +x direction. The speed of the ship for which A and B happen at the same time in its frame, as a multiple of c, is',unit:'c',answer:R3(r),
    working:wk(['Δx = '+n1(dx)+' ly','cΔt = '+n1(cdt)+' ly','Δt′ = 0','v = ?'],['Δt′ = γ(Δt − [[vΔx|c²]])','0 = γ(Δt − [[vΔx|c²]])','Δt = [[vΔx|c²]]','cΔt = [[v|c]]Δx',n1(cdt)+' = [[v|c]] × '+n1(dx),'[[v|c]] = [['+n1(cdt)+'|'+n1(dx)+']]','v = '+f3(r)+'c'])};};
// Q2: the time between two events in the ship's frame (k = 1: a minus sign tells the order), or cΔt′ from the invariant interval (k = 2)
const sm_q2=(rnd,k)=>{
  const b=calcPick(rnd,STV),g=f4(gam(b)),bs=bS(b);
  if(k===1){
    const dx=calcPick(rnd,[1.0,2.0,3.0,4.0]);let cdt=calcPick(rnd,[0.5,1.0,1.5,2.0,3.0]);
    if(Math.abs(cdt-b*dx)<0.15)cdt+=1;
    const inner=R4(cdt-b*dx),a=R3(+g*inner);
    return {q:'In the Earth’s frame S, event B happens Δx = '+n1(dx)+' ly from event A in the +x direction, and cΔt = '+n1(cdt)+' ly after it. A spaceship moves at '+bs+'c in the +x direction. In the ship’s frame, cΔt′ = ct′<sub>B</sub> − ct′<sub>A</sub> is (type a minus sign if B happens first)',unit:'ly',answer:a,
      hints:['Multiply both sides by c, so every term is in light-years.','A negative answer means B happens before A in the ship’s frame.'],
      working:wk(['Δx = '+n1(dx)+' ly','cΔt = '+n1(cdt)+' ly','v = '+bs+'c','cΔt′ = ?'],gamLines(b).concat(['Δt′ = γ(Δt − [[vΔx|c²]])','cΔt′ = γ(cΔt − [[v|c]]Δx)','cΔt′ = '+g+' × ('+n1(cdt)+' − '+bs+' × '+n1(dx)+')','cΔt′ = '+g+' × '+pq(inner),'cΔt′ = '+m3(a)+' ly']))};}
  const dx=calcPick(rnd,[1.0,2.0,3.0]),cdt=calcPick(rnd,[3.0,4.0,5.0]),dxp=R3(gam(b)*(dx-b*cdt)),s2=R4(cdt*cdt-dx*dx),d2=R4(dxp*dxp),a=R3(Math.sqrt(s2+d2));
  return {q:'In the Earth’s frame S, events P and Q are Δx = '+n1(dx)+' ly apart, with cΔt = '+n1(cdt)+' ly between them. In the frame of a spaceship moving along the x axis, Δx′ = '+m3(dxp)+' ly. Using the space–time interval, cΔt′ in the ship’s frame is',unit:'ly',answer:a,
    hints:['The interval is the same in both frames: (cΔt′)² − (Δx′)² = (cΔt)² − (Δx)².','Work out the right-hand side first, then add (Δx′)² and take the square root.'],
    working:wk(['Δx = '+n1(dx)+' ly','cΔt = '+n1(cdt)+' ly','Δx′ = '+m3(dxp)+' ly','cΔt′ = ?'],['(cΔt′)² − (Δx′)² = (cΔt)² − (Δx)²','(cΔt′)² − '+(dxp<0?'('+m3(dxp)+')':m3(dxp))+'² = '+n1(cdt)+'² − '+n1(dx)+'²','(cΔt′)² − '+f4(d2)+' = '+f4(s2),'(cΔt′)² = '+f4(s2)+' + '+f4(d2),'(cΔt′)² = '+f4(R4(s2+d2)),'cΔt′ = √'+f4(R4(s2+d2)),'cΔt′ = '+f3(a)+' ly'])};};
const lz_q2=rnd=>sm_q2(rnd,1), iv_q2=rnd=>sm_q2(rnd,2);
// Q1: relativistic velocity addition, rearranged for u (the probe relative to the Earth) or for v (the ship)
const tr_q1=rnd=>{
  if(rnd()<0.5){
    const v=calcPick(rnd,[0.25,0.4,0.5,0.75,0.8]),up=calcPick(rnd,[0.3,0.4,0.5,0.7]),vs=bS(v),us=bS(up),p=R4(up*v),a=R3((up+v)/(1+up*v));
    const what=calcPick(rnd,[['A spaceship','a probe'],['A Mars transfer ship','a lander'],['A robot mothership','a drone']]);
    return {q:what[0]+' moves away from the Earth at '+vs+'c and launches '+what[1]+' straight ahead at '+us+'c relative to itself. The speed of '+what[1].replace(/^an? /,'the ')+' relative to the Earth, as a multiple of c, is',unit:'c',answer:a,
      working:wk(['v = '+vs+'c','u′ = '+us+'c','u = ?'],['u′ = '+uvc,us+' = '+fr('u − '+vs,'1 − '+vs+'u'),us+'(1 − '+vs+'u) = u − '+vs,us+' − '+f3(p)+'u = u − '+vs,us+' + '+vs+' = u + '+f3(p)+'u',f3(up+v)+' = '+f4(1+p)+'u','u = [['+f3(up+v)+'|'+f4(1+p)+']]','u = '+f3(a)+'c'])};}
  const u=calcPick(rnd,[0.7,0.8,0.85,0.95]),v=calcPick(rnd,[0.25,0.4,0.5]),upr=R3((u-v)/(1-u*v)),us=bS(u),p=R4(u*upr),a=R3((u-upr)/(1-p));
  return {q:'A space probe moves away from the Earth at '+us+'c. A spaceship follows it along the same line, and its crew measure the probe moving away from them at '+f3(upr)+'c. The speed of the spaceship relative to the Earth, as a multiple of c, is',unit:'c',answer:a,
    working:wk(['u = '+us+'c','u′ = '+f3(upr)+'c','v = ?'],['u′ = '+uvc,f3(upr)+' = '+fr(us+' − v','1 − '+us+'v'),f3(upr)+'(1 − '+us+'v) = '+us+' − v',f3(upr)+' − '+f4(p)+'v = '+us+' − v','v − '+f4(p)+'v = '+us+' − '+f3(upr),f4(R4(1-p))+'v = '+f4(R4(u-upr)),'v = [['+f4(R4(u-upr))+'|'+f4(R4(1-p))+']]','v = '+f3(a)+'c'])};};
// Q2: an event's coordinates in S′ by the Lorentz transformation (x′ or ct′; the answer may be negative)
const tr_q2=rnd=>{
  const b=calcPick(rnd,STV),g=f4(gam(b)),bs=bS(b),x=calcPick(rnd,[2.0,3.0,4.0,5.0]),ct=calcPick(rnd,[1.0,2.0,3.0,4.0,6.0]);
  const head='Frame S′ moves at '+bs+'c in the +x direction of frame S, and the origins meet at ct = ct′ = 0. Event E is at x = '+n1(x)+' ly, ct = '+n1(ct)+' ly in S. ';
  const hints=['Find γ = '+fr('1','√(1 − '+VC+')')+' first.','Write the transformation with every term in light-years: vt = [[v|c]] × ct.','A negative answer is possible: type the minus sign.'];
  if(rnd()<0.5){
    const vt=R4(b*ct),inner=R4(x-vt),a=R3(+g*inner);
    return {q:head+'The x′ coordinate of E is',unit:'ly',answer:a,hints:hints,
      working:wk(['v = '+bs+'c','x = '+n1(x)+' ly','ct = '+n1(ct)+' ly','x′ = ?'],gamLines(b).concat(['x′ = γ(x − vt)','x′ = γ(x − [[v|c]] × ct)','x′ = '+g+' × ('+n1(x)+' − '+bs+' × '+n1(ct)+')','x′ = '+g+' × '+pq(inner),'x′ = '+m3(a)+' ly']))};}
  const vx=R4(b*x),inner=R4(ct-vx),a=R3(+g*inner);
  return {q:head+'The ct′ coordinate of E is',unit:'ly',answer:a,hints:[hints[0],'Multiply t′ = γ(t − [[vx|c²]]) through by c: ct′ = γ(ct − [[v|c]]x).',hints[2]],
    working:wk(['v = '+bs+'c','x = '+n1(x)+' ly','ct = '+n1(ct)+' ly','ct′ = ?'],gamLines(b).concat(['t′ = γ(t − [[vx|c²]])','ct′ = γ(ct − [[v|c]]x)','ct′ = '+g+' × ('+n1(ct)+' − '+bs+' × '+n1(x)+')','ct′ = '+g+' × '+pq(inner),'ct′ = '+m3(a)+' ly']))};};

/* ---- new generators (6ab): the Galilean transformation, velocity addition straight through, the interval from coordinates ---- */
// Galilean: x′ = x − vt (t′ = t), in metres and seconds. The answer may be negative.
const ga_q1=rnd=>{
  const v=calcPick(rnd,[15.0,20.0,24.0,30.0,35.0]),t=calcPick(rnd,[8.0,10.0,12.0,15.0,20.0]);let x=calcPick(rnd,[150,250,400,500,650]);
  if(Math.abs(x-v*t)<30)x+=200;
  const a=R3(x-v*t),ev=calcPick(rnd,['a bird lands on a fence post','a lamp beside the track flashes','a delivery drone lands on a signal box']);
  return {q:'Frame S is a station platform. Frame S′ moves with a train at '+v.toFixed(1)+' m s⁻¹ in the +x direction, and the origins meet at t = t′ = 0. In S, '+ev+' at x = '+x+' m, t = '+t.toFixed(1)+' s. Using the Galilean transformation, the x′ coordinate of this event is',unit:'m',answer:a,
    hints:['In Galilean relativity t′ = t: by time t the train has moved vt along the track.','A negative answer is possible: type the minus sign.'],
    working:wk(['v = '+v.toFixed(1)+' m s⁻¹','x = '+x+' m','t = '+t.toFixed(1)+' s','x′ = ?'],['x′ = x − vt','x′ = '+x+' − '+v.toFixed(1)+' × '+t.toFixed(1),'x′ = '+x+' − '+calcNum(v*t),'x′ = '+m3(a)+' m'])};};
// Galilean velocity addition, u′ = u − v: towards each other (a negative u′), or rearranged for u.
const ga_q2=rnd=>{
  if(rnd()<0.5){
    const v=calcPick(rnd,[18.0,25.0,30.0,32.0]),u=calcPick(rnd,[12.0,15.0,20.0,22.0]),a=R3(-u-v);
    return {q:'A car moves along a straight road at '+v.toFixed(1)+' m s⁻¹ in the +x direction. A motorbike comes towards it at '+u.toFixed(1)+' m s⁻¹ (in the −x direction). Using Galilean relativity, the velocity of the motorbike in the car’s frame is (a minus sign for the −x direction)',unit:'m s⁻¹',answer:a,
      hints:['The motorbike moves in the −x direction, so its velocity is u = −'+u.toFixed(1)+' m s⁻¹.'],
      working:wk(['u = −'+u.toFixed(1)+' m s⁻¹','v = '+v.toFixed(1)+' m s⁻¹','u′ = ?'],['u′ = u − v','u′ = −'+u.toFixed(1)+' − '+v.toFixed(1),'u′ = '+m3(a)+' m s⁻¹'])};}
  const v=calcPick(rnd,[20.0,28.0,35.0,40.0]),up=calcPick(rnd,[6.0,8.0,12.0,15.0]),a=R3(up+v),what=calcPick(rnd,[['a robot','rolls forwards along the aisle'],['a drone','flies forwards along the carriage'],['Hugo','walks forwards along the aisle']]);
  return {q:'A train moves at '+v.toFixed(1)+' m s⁻¹. Inside it, '+what[0]+' '+what[1]+' at '+up.toFixed(1)+' m s⁻¹ relative to the train. Using Galilean relativity, the speed of '+what[0].replace(/^a /,'the ')+' relative to the ground is',unit:'m s⁻¹',answer:a,
    working:wk(['u′ = '+up.toFixed(1)+' m s⁻¹','v = '+v.toFixed(1)+' m s⁻¹','u = ?'],['u′ = u − v',up.toFixed(1)+' = u − '+v.toFixed(1),'u = '+up.toFixed(1)+' + '+v.toFixed(1),'u = '+f3(a)+' m s⁻¹'])};};
// Relativistic velocity addition, u′ straight from u and v: the same way (a probe ahead of a ship) or opposite ways.
const va_q1=rnd=>{
  if(rnd()<0.5){
    const u=calcPick(rnd,[0.85,0.9,0.95]),v=calcPick(rnd,[0.4,0.5,0.6]),p=R4(u*v),a=R3((u-v)/(1-u*v)),us=bS(u),vs=bS(v);
    return {q:'A space probe moves away from the Earth at '+us+'c. A spaceship follows it along the same line at '+vs+'c relative to the Earth. The speed of the probe measured by the crew of the ship, as a multiple of c, is',unit:'c',answer:a,
      working:wk(['u = '+us+'c','v = '+vs+'c','u′ = ?'],['u′ = '+uvc,'u′ = '+fr(us+'c − '+vs+'c','1 − '+us+' × '+vs),'u′ = '+fr(f3(u-v)+'c',f4(1-p)),'u′ = '+f3(a)+'c'])};}
  const A=calcPick(rnd,[0.6,0.7,0.8]),B=calcPick(rnd,[0.4,0.5,0.9]),p=R4(A*B),a=R3((A+B)/(1+A*B)),As=bS(A),Bs=bS(B);
  return {q:'Two spaceships leave a space station in opposite directions: ship A at '+As+'c in the +x direction and ship B at '+Bs+'c in the −x direction, both relative to the station. The speed of ship B measured by the crew of ship A, as a multiple of c, is',unit:'c',answer:a,
    hints:['Work in ship A’s frame: v = '+As+'c, and ship B’s velocity relative to the station is u = −'+Bs+'c.','The answer comes out negative (B moves in −x); the speed is its size.'],
    working:wk(['u = −'+Bs+'c','v = '+As+'c','u′ = ?'],['u′ = '+uvc,'u′ = '+fr('−'+Bs+'c − '+As+'c','1 − (−'+Bs+') × '+As),'u′ = '+fr('−'+f3(A+B)+'c',f4(1+p)),'u′ = −'+f3(a)+'c','speed = '+f3(a)+'c'])};};
// The interval between two events from their coordinates in S (negative when they are further apart than light can go).
const iv_q1=rnd=>{
  const x1=calcPick(rnd,[0.0,1.0,2.0]),c1=calcPick(rnd,[0.0,1.0,2.0]),dx=calcPick(rnd,[1.0,2.0,3.0,4.0]);let cdt=calcPick(rnd,[1.0,2.0,3.0,4.0,5.0]);
  if(cdt===dx)cdt+=1;
  const a=R3(cdt*cdt-dx*dx);
  return {q:'In the Earth’s frame S, event P is at x = '+n1(x1)+' ly, ct = '+n1(c1)+' ly and event Q is at x = '+n1(x1+dx)+' ly, ct = '+n1(c1+cdt)+' ly. The space–time interval (Δs)² between P and Q is',unit:'ly²',answer:a,
    hints:['Find Δx and cΔt first, by subtracting the coordinates.','(Δs)² is negative when the events are further apart in x than light travels between them: type the minus sign.'],
    working:wk(['Δx = '+n1(x1+dx)+' − '+n1(x1)+' = '+n1(dx)+' ly','cΔt = '+n1(c1+cdt)+' − '+n1(c1)+' = '+n1(cdt)+' ly','(Δs)² = ?'],['(Δs)² = (cΔt)² − (Δx)²','(Δs)² = '+n1(cdt)+'² − '+n1(dx)+'²','(Δs)² = '+n1(cdt*cdt)+' − '+n1(dx*dx),'(Δs)² = '+m3(a)+' ly²'])};};

/* ================= 1. THE LIGHT CLOCK (frame) ================= */
exploreFrameQ('clock','A light clock at rest and a light clock moving','Clock A is at rest in the lab; the identical clock B moves at v. Change v (or <b>Try these</b>) and watch the path of the light in B: seen from the lab it is a longer, diagonal path, but the light still travels at c, so each tick of B takes longer. Compare the ticks of both clocks against lab time and read γ. One tick of a clock measured beside it, where it starts and ends at the same place, is the proper time Δt₀. Press <b>Derivation</b> to see where Δt = γΔt₀ comes from (the IB does not ask you to derive it).',
  'animations/time-dilation.html','part=clock&level=ib','Light clock animation: a clock at rest and a moving clock, with the path of the light and the ticks of each clock','light clock');

/* ================= 2. THE MUON EXPERIMENT (frame) ================= */
exploreFrameQ('muons','Muons from a mountain top to sea level','Muons pass detector 1 on a mountain top and fall to detector 2 at sea level. Compare the Earth’s frame (left), where the muons’ half-life is dilated, with the muons’ frame (right), where the atmosphere is contracted, and follow the trip on the space–time diagram. Switch <b>Relativity</b> to Galilean to see how few would arrive without it, and change the speed and the height. Then press <b>Experiment</b> to count the muons at both detectors and compare the counts with the two predictions.',
  'animations/time-dilation.html','part=muon&level=ib','Muon experiment animation: muons falling from a mountain top to sea level, in the Earth’s frame and in the muons’ frame','muon experiment');

/* ================= 3. SPACE–TIME DIAGRAMS (frame, with its Show row and Questions) ================= */
exploreFrameQ('spacetime','Space–time diagrams','The Earth’s frame S has the ct and x axes, in light-years; a spaceship’s frame S′ has the ct′ and x′ axes, which close in on the 45° light line as v rises (tan θ = [[v|c]]). Under <b>Show</b>, choose <b>One event</b> (drag E and read it in both frames), <b>Simultaneity</b>, <b>Time dilation</b>, <b>Contraction</b>, <b>Interval</b> or <b>Velocity</b>, and switch <b>Relativity</b> to Galilean to compare. Then press <b>Questions</b> in the animation to draw world lines, the x′ axis and light signals, and to mark events, on the diagram.',
  'animations/spacetime-diagram.html','','Space–time diagram animation: events, world lines and the axes of a moving frame, with questions to draw on the diagram','space–time diagram');
$$('#panel-spacetime .act-body > p').forEach(p=>{if(p.innerHTML.indexOf('[[')>=0)p.innerHTML=FR(p.innerHTML);});

/* ================= 4. CALCULATIONS: one question on screen per equation, Next question cycles its kinds ================= */
{
  const G='γ = '+fr('1','√(1 − '+VC+')');
  $('#panel-calc .acts').insertAdjacentHTML('beforebegin','<p class="consts"><b>Constants:</b> c = 3.00 × 10⁸ m s⁻¹; the muons’ half-life at rest is 1.5 µs.<br>Type a speed given as a multiple of c as a number: 0.80c is typed as 0.80. With x and ct in light-years (ly), light travels 1 ly in 1 year.<br>Where an answer has a × 10 box, type the power of ten in it. Type a minus sign where an answer is negative. Give answers to 3 s.f.</p>');
  calcAct('calc','Time dilation','',Object.assign([calcFix(td_q1,3)],{cycle:[td_q1,td_q2]}),null,'Δt = γΔt₀, where '+G);
  calcAct('calc','Length contraction','',Object.assign([calcFix(lc_q1,5)],{cycle:[lc_q1,lc_q2]}),null,'L = [[L₀|γ]], where '+G);
  calcAct('calc','Muon decay','',Object.assign([calcFix(mu_q2,7)],{cycle:[mu_q2,mm_q2,mu_q1]}),null,'Earth’s frame: half-life = γ × 1.5 µs. Muons’ frame: L = [[L₀|γ]]. Fraction left = (½)ⁿ');
  calcAct('calc','Speed from a space–time diagram','',Object.assign([calcFix(st_q1,11)],{cycle:[st_q1,st_q2]}),null,'tan θ = [[v|c]]');
  calcAct('calc','The Galilean transformation','',Object.assign([calcFix(ga_q1,21)],{cycle:[ga_q1,ga_q2]}),null,'x′ = x − vt, t′ = t and u′ = u − v');
  calcAct('calc','The Lorentz transformation','',Object.assign([calcFix(tr_q2,15)],{cycle:[tr_q2,lz_q2,sm_q1]}),null,'x′ = γ(x − vt) and t′ = γ(t − [[vx|c²]]), where '+G);
  calcAct('calc','Velocity addition','',Object.assign([calcFix(va_q1,23)],{cycle:[va_q1,tr_q1]}),null,'u′ = '+uvc);
  calcAct('calc','The space–time interval','',Object.assign([calcFix(iv_q1,13)],{cycle:[iv_q1,iv_q2]}),null,'(Δs)² = (cΔt)² − (Δx)², the same in every inertial frame');
  pairActs('calc',0,1);pairActs('calc',0,1);pairActs('calc',0,1);pairActs('calc',0,1);   // each pair leaves the next two cards first
}

/* ================= 5. READ THE DIAGRAM (MC) ================= */
// A space–time diagram in frame S: x and ct in light-years, a grid line every 1 ly. o: X, Y (axis lengths), s (px per ly),
// small (a 150-wide option sketch, no numbers), light (the 45° line), v (draw the ct′ and x′ axes), hyp (curves
// (ct)² − x² = n²), noX (the ct′ axis only), lines [{a:[x,ct],b:[x,ct]}], ev [{x,c,l,dx,dy}], lab (what a screen reader hears).
// Coordinates are joined with commas, never spaces, so FR() cannot touch them.
const stD=o=>{
  const X=o.X||5,Y=o.Y||5,sm=!!o.small,s=o.s||(sm?26:34),ox=sm?12:32,top=sm?8:22,oy=top+Y*s,W=ox+X*s+(sm?10:34),H=oy+(sm?8:26);
  const P=(x,c)=>(ox+x*s).toFixed(1)+','+(oy-c*s).toFixed(1);
  let g='';
  for(let i=1;i<=X;i++)g+='<path d="M'+P(i,0)+'L'+P(i,Y)+'" stroke="var(--ink-faint)" stroke-opacity=".35" stroke-width="1"/>';
  for(let i=1;i<=Y;i++)g+='<path d="M'+P(0,i)+'L'+P(X,i)+'" stroke="var(--ink-faint)" stroke-opacity=".35" stroke-width="1"/>';
  g+='<path d="M'+P(0,0)+'L'+P(X+0.35,0)+'M'+P(0,0)+'L'+P(0,Y+0.35)+'" stroke="var(--ink)" stroke-width="1.6" fill="none"/>';
  if(!sm){
    for(let i=1;i<=X;i++)g+='<text x="'+(ox+i*s)+'" y="'+(oy+16)+'" text-anchor="middle" font-size="12" fill="var(--ink-soft)">'+i+'</text>';
    for(let i=1;i<=Y;i++)g+='<text x="'+(ox-7)+'" y="'+(oy-i*s+4)+'" text-anchor="end" font-size="12" fill="var(--ink-soft)">'+i+'</text>';
    if(!(o.ev||[]).some(e=>!e.x&&!e.c))g+='<text x="'+(ox-7)+'" y="'+(oy+16)+'" text-anchor="end" font-size="12" fill="var(--ink-soft)">0</text>';   // no 0 under an event O
    g+='<text x="'+(ox+(X+0.45)*s)+'" y="'+(oy+4)+'" font-size="13" fill="var(--ink)">x</text><text x="'+(ox+4)+'" y="'+(top-8)+'" font-size="13" fill="var(--ink)">ct</text>';
  } else g+='<text x="'+(ox+(X+0.1)*s)+'" y="'+(oy-4)+'" class="sk-t">x</text><text x="'+(ox+4)+'" y="'+(top+6)+'" class="sk-t">ct</text>';
  if(o.light){const m=Math.min(X,Y);g+='<path d="M'+P(0,0)+'L'+P(m,m)+'" stroke="var(--ink-soft)" stroke-width="1.4" stroke-dasharray="5,4" fill="none"/>';}
  (o.hyp||[]).forEach(n=>{let d='';for(let x=0;x<=X+1e-9;x+=0.05){const c=Math.sqrt(n*n+x*x);if(c>Y)break;d+=(d?'L':'M')+P(x,c);}
    g+='<path d="'+d+'" stroke="var(--ink-soft)" stroke-width="1.3" fill="none"/>';});
  if(o.v){const v=o.v,tc=Math.min(Y,X/v),tx=Math.min(X,Y/v);
    g+='<path d="M'+P(0,0)+'L'+P(v*tc,tc)+(o.noX?'':'M'+P(0,0)+'L'+P(tx,v*tx))+'" stroke="var(--accent)" stroke-width="2" fill="none"/>';
    g+='<text x="'+(ox+v*tc*s+5)+'" y="'+(oy-tc*s+12)+'" font-size="13" fill="var(--accent)">ct′</text>'+(o.noX?'':'<text x="'+(ox+tx*s-14)+'" y="'+(oy-v*tx*s+17)+'" font-size="13" fill="var(--accent)">x′</text>');}
  (o.lines||[]).forEach(l=>{g+='<path d="M'+P(l.a[0],l.a[1])+'L'+P(l.b[0],l.b[1])+'" stroke="var(--accent)" stroke-width="'+(sm?2.5:2.2)+'" stroke-linecap="round" fill="none"/>';});
  (o.ev||[]).forEach(e=>{g+='<circle cx="'+(ox+e.x*s).toFixed(1)+'" cy="'+(oy-e.c*s).toFixed(1)+'" r="4" fill="var(--ink)"/>';
    if(e.l)g+='<text x="'+(ox+e.x*s+(e.dx==null?7:e.dx)).toFixed(1)+'" y="'+(oy-e.c*s+(e.dy==null?-6:e.dy)).toFixed(1)+'" font-size="14" font-weight="700" fill="var(--ink)">'+e.l+'</text>';});
  const svg='<svg class="'+(sm?'sk':'graph')+'" viewBox="0,0,'+W+','+H+'"'+(sm?' aria-hidden="true"':' role="img" aria-label="'+(o.lab||'A space–time diagram')+'"')+'>'+g+'</svg>';
  return sm?svg:'<span class="qc-graph" style="max-width:'+Math.round(W*1.25)+'px">'+svg+'</span>';};
{
  const opt=(a,b)=>stD({small:true,X:4,Y:4,lines:[{a:a,b:b}],ev:[{x:a[0],c:a[1]}]});
  quickCheck('readdiagram','Read the space–time diagram',[
    {title:'Which world line?',ctx:'A spaceship passes the Earth (x = 0) when ct = 1.0 ly and moves away at 0.50c in the +x direction. Each diagram is drawn in the Earth’s frame, with x and ct in light-years and a grid line every 1 ly.',
      q:'Which diagram shows the world line of the spaceship?',
      options:[{text:opt([0,1],[1.5,4]),correct:true},
        {text:opt([0,1],[4,3]),why:'That line moves 2 ly along x for every 1 ly up ct: a speed of 2c, faster than light. The angle θ is measured from the ct axis, and tan θ = [[v|c]] = 0.50.'},
        {text:opt([0,0],[2,4]),why:'That line has the right slope, but it starts at ct = 0. The ship passes the Earth at ct = 1.0 ly, so its world line starts at x = 0, ct = 1.0 ly.'},
        {text:opt([0,1],[3,4]),why:'A line at 45° is the world line of light. At 0.50c the line is steeper: closer to the ct axis.'}],
      explain:'tan θ = [[v|c]] = 0.50, with θ measured from the ct axis, so the world line goes 0.5 ly along x for every 1 ly up ct, starting at the event x = 0, ct = 1.0 ly.'},
    {title:'Speed from the slope',ctx:'The diagram shows the world line of a space probe in the Earth’s frame S, with x and ct in light-years. The probe passes the Earth at O and is at event P later.',
      pre:stD({X:5,Y:5,lines:[{a:[0,0],b:[3.75,5]}],ev:[{x:0,c:0,l:'O',dx:-16,dy:-6},{x:3,c:4,l:'P',dx:8,dy:4}],lab:'Space–time diagram, x and ct from 0 to 5 light-years. A straight world line runs from O at the origin through P at x = 3, ct = 4.'}),
      q:'What is the speed of the probe?',
      options:[{text:'0.75c',correct:true},
        {text:'1.33c',why:'That is [[cΔt|Δx]] = [[4|3]], the ratio the wrong way up: it would be faster than light. The speed is [[Δx|cΔt]], along x over up ct.'},
        {text:'0.60c',why:'That is [[3|5]]: Δx over the length of the line from O to P. Use tan θ = [[Δx|cΔt]], with θ the angle to the ct axis.'},
        {text:'0.80c',why:'That is [[4|5]]: cΔt over the length of the line. The speed is [[Δx|cΔt]] = [[3|4]].'}],
      explain:'tan θ = [[v|c]] = [[Δx|cΔt]] = [[3.0|4.0]] = 0.75, so v = 0.75c.'},
    {title:'Which comes first?',ctx:'The diagram is drawn in the Earth’s frame S, with the ct′ and x′ axes of a spaceship’s frame S′. A, B and C are three events.',
      pre:stD({X:5,Y:4,v:0.5,light:true,ev:[{x:0.5,c:2.5,l:'A',dx:-6,dy:-9},{x:4,c:3,l:'B',dx:8,dy:-4},{x:1.5,c:2.2,l:'C',dx:2,dy:-9}],lab:'Space–time diagram of frame S with the ct′ axis at 26.6° to the ct axis and the x′ axis at 26.6° to the x axis, and a dashed 45° light line. Event A at x = 0.5, ct = 2.5; event B at x = 4, ct = 3; event C at x = 1.5, ct = 2.2.'}),
      q:'In which order do the events happen in the spaceship’s frame S′?',
      options:[{text:'B, then C, then A',correct:true},
        {text:'C, then A, then B',why:'That is the order in S, from lines parallel to the x axis. For S′, draw a line through each event parallel to the x′ axis.'},
        {text:'A, then C, then B',why:'Lines parallel to the ct′ axis give x′, where the events are in S′, not when. Draw the lines parallel to the x′ axis, to the ct′ axis.'}],
      explain:'Draw a line through each event parallel to the x′ axis, to the ct′ axis: each one is a line of “now” in S′. The line through B meets the ct′ axis lowest, then C, then A. (By the Lorentz transformation, ct′ = γ(ct − 0.50x) gives 1.15, 1.67 and 2.60 ly.)'},
    {title:'The ship’s clock',ctx:'The diagram shows the Earth’s frame S and the ct′ axis of a spaceship moving at 0.60c, which passes the Earth at O when all the clocks read zero. The curves are lines of constant space–time interval, (ct)² − x² = 1, 4, 9 and 16 ly². Event E happens on the spaceship.',
      pre:stD({X:4,Y:5,v:0.6,hyp:[1,2,3,4],ev:[{x:0,c:0,l:'O',dx:-16,dy:-6},{x:2.25,c:3.75,l:'E',dx:8,dy:8}],noX:true,lab:'Space–time diagram with the ct′ axis of a ship at 0.60c and four curves of constant interval crossing the ct axis at 1, 2, 3 and 4 light-years. Event E is on the ct′ axis, on the curve that crosses the ct axis at 3.'}),
      q:'What does the spaceship’s clock read at event E?',
      options:[{text:'3.0 years',correct:true},
        {text:'3.75 years',why:'That is ct of E in the Earth’s frame, read across to the ct axis. The ship’s clock reads ct′, which the curve through E gives.'},
        {text:'2.25 years',why:'That is x of E, in light-years: a distance in S, not a time on the ship.'},
        {text:'2.4 years',why:'That divides by γ a second time, 3.0 ÷ 1.25. The curve through E meets the ct axis at 3.0 ly, and the interval is the same in both frames.'}],
      explain:'Every point on one curve has the same interval. The curve through E meets the ct axis at ct = 3.0 ly, where x = 0, so (Δs)² = 9 ly². On the ship’s world line x′ = 0, so (ct′)² = 9: the ship’s clock reads 3.0 years. (Check: Δt = γΔt₀ = 1.25 × 3.0 = 3.75 years in S.)'},
    {title:'The interval',ctx:'The diagram shows two events P and Q in frame S, with x and ct in light-years.',
      pre:stD({X:5,Y:5,ev:[{x:1,c:1,l:'P',dx:8,dy:4},{x:4,c:5,l:'Q',dx:8,dy:12}],lab:'Space–time diagram, x and ct from 0 to 5 light-years. Event P at x = 1, ct = 1; event Q at x = 4, ct = 5.'}),
      q:'What is the space–time interval (Δs)² between P and Q?',
      options:[{text:'7 ly²',correct:true},
        {text:'25 ly²',why:'That adds the squares. The interval subtracts them: (Δs)² = (cΔt)² − (Δx)².'},
        {text:'−7 ly²',why:'That is (Δx)² − (cΔt)², the wrong way round: (Δs)² = (cΔt)² − (Δx)² = 16 − 9.'},
        {text:'1 ly²',why:'That is (cΔt − Δx)². Square each one first, then subtract.'}],
      explain:'Δx = 4 − 1 = 3 ly and cΔt = 5 − 1 = 4 ly, so (Δs)² = 4² − 3² = 16 − 9 = 7 ly². Every inertial observer calculates the same value for these two events.'}
  ]);
  sketchQs('readdiagram');
}

/* ================= 6. WHICH ROW? ================= */
quickCheck('whichrow','Which row is correct?',[
  rowQ({title:'Muons in each frame',ctx:'Muons made high in the atmosphere travel down at 0.99c, and many of them reach the ground.',
    q:'Which row is correct for the muons’ half-life measured in the Earth’s frame and the distance to the ground measured in the muons’ frame?',
    cols:['Half-life in the Earth’s frame','Distance in the muons’ frame'],
    rows:[{c:['longer than at rest','shorter than in the Earth’s frame'],ok:true},
      {c:['the same as at rest','shorter than in the Earth’s frame'],why:'In the Earth’s frame the muons’ clocks run slow, so their half-life is dilated: γ times the half-life at rest. With the half-life at rest, very few would reach the ground.'},
      {c:['longer than at rest','longer than in the Earth’s frame'],why:'The atmosphere moves past the muons, so in their frame its thickness is contracted, not stretched: L = [[L₀|γ]].'},
      {c:['longer than at rest','the same as in the Earth’s frame'],why:'In the muons’ frame the Earth moves up at 0.99c, so the distance along the motion is contracted by γ.'}],
    explain:'In the Earth’s frame the muons’ half-life is dilated; in the muons’ frame the distance to the ground is contracted. Both give the same number of muons at the ground: the count cannot depend on the frame.'}),
  rowQ({title:'A clock and two rods',ctx:'A spaceship flies past the Earth at 0.80c. On board are a clock, a rod along the direction of motion and a rod across it.',
    q:'Compared with the crew’s measurements, which row is correct for the measurements made from the Earth?',
    cols:['Time between ticks','Rod along the motion','Rod across the motion'],
    rows:[{c:['longer','shorter','the same'],ok:true},
      {c:['shorter','shorter','the same'],why:'The ticks happen at the same place on the ship, so the crew measure the proper time, the shortest. From the Earth it is dilated: longer.'},
      {c:['longer','longer','the same'],why:'The crew measure the rod’s proper length, the longest. From the Earth it is contracted: L = [[L₀|γ]].'},
      {c:['longer','shorter','shorter'],why:'Only lengths along the direction of motion are contracted. A length across the motion is the same in both frames.'}],
    explain:'From the Earth, Δt = γΔt₀ = 1.67 times the crew’s time between ticks, and the rod along the motion is [[L₀|γ]] = 0.60 of its proper length. Sizes at right angles to the motion do not change.'}),
  rowQ({title:'Proper time, proper length',ctx:'A probe flies at constant velocity from the Earth to a star that is at rest relative to the Earth.',
    q:'Which row is correct for who measures the proper time for the trip and the proper length between the Earth and the star?',
    cols:['Proper time of the trip','Proper length, Earth to star'],
    rows:[{c:['a clock on the probe','an observer on the Earth'],ok:true},
      {c:['an observer on the Earth','an observer on the Earth'],why:'For the Earth the probe leaves and arrives at places light-years apart. The proper time is measured by a clock present at both events: the probe’s.'},
      {c:['a clock on the probe','an observer on the probe'],why:'The Earth and the star move past the probe, so the probe measures a contracted distance. The proper length is measured where they are at rest.'},
      {c:['a clock on the probe','both, as they agree'],why:'They move relative to each other along the line from the Earth to the star, so they measure different distances.'}],
    explain:'The proper time is measured in the frame where both events (leaving the Earth, reaching the star) happen at the same place: the probe’s. The proper length is measured in the frame where the Earth and the star are at rest: the Earth’s.'}),
  rowQ({title:'Galilean predictions',ctx:'Galilean relativity and special relativity make different predictions.',
    q:'Which row gives the predictions of Galilean relativity?',
    cols:['Time between two events','Length of a moving rod','Speed of light from a moving source'],
    rows:[{c:['the same for every observer','the same for every observer','depends on the source’s speed'],ok:true},
      {c:['longer for a moving clock','the same for every observer','depends on the source’s speed'],why:'Galilean relativity assumes that time is absolute: t′ = t, so every observer measures the same time between two events. Time dilation comes from special relativity.'},
      {c:['the same for every observer','shorter when it moves','depends on the source’s speed'],why:'In Galilean relativity every observer measures the same length. Length contraction comes from special relativity.'},
      {c:['the same for every observer','the same for every observer','c for every observer'],why:'A constant speed of light is the second postulate of special relativity. Galilean addition, u′ = u − v, treats light like any other speed.'}],
    explain:'The Galilean transformation x′ = x − vt, t′ = t assumes absolute time, so times and lengths are the same for every observer and velocities simply add, light included. Special relativity keeps c the same for every inertial observer and changes times and lengths instead.'}),
  rowQ({title:'Two ships and a lamp',ctx:'Spaceships P and Q leave a space station in opposite directions, each at 0.60c relative to the station. Q switches on a lamp.',
    q:'Which row is correct for the speed of Q and the speed of Q’s light, both measured by the crew of P?',
    cols:['Speed of Q','Speed of Q’s light'],
    rows:[{c:['0.88c','c'],ok:true},
      {c:['1.20c','c'],why:'0.60c + 0.60c is Galilean addition. Relativistic addition gives [[1.20|1 + 0.36]] = 0.88c: no ship is measured moving faster than light.'},
      {c:['0.88c','1.60c'],why:'Light travels at c for every inertial observer, whatever the motion of its source or of the observer.'},
      {c:['0.60c','c'],why:'0.60c is Q’s speed relative to the station. P moves the other way, so Q is faster relative to P, but still below c.'}],
    explain:'With u = −0.60c (Q) and v = 0.60c (P): u′ = '+fr('u − v','1 − '+fr('uv','c²'))+' = [[−1.20c|1 + 0.36]] = −0.88c, a speed of 0.88c. Q’s light still travels at c relative to P (the second postulate).'})
]);

/* ================= 7. EXPLAIN (MC) ================= */
quickCheck('explain','Which statement is correct?',[
  {title:'The postulates',q:'Which is one of the two postulates of special relativity?',
    options:[{text:'The speed of light in a vacuum is the same for all inertial observers.',correct:true},
      {text:'Nothing can travel faster than light.',why:'That follows from the theory, but it is not one of the two starting points. The other postulate is that the laws of physics are the same in all inertial frames.'},
      {text:'Moving clocks run slow.',why:'Time dilation is a result of the postulates, not a postulate itself.'},
      {text:'The laws of physics are the same in all reference frames, including accelerating ones.',why:'The first postulate is for inertial frames only: frames that are not accelerating.'}],
    explain:'The two postulates: the laws of physics are the same in all inertial reference frames, and the speed of light in a vacuum is the same for all inertial observers, whatever the motion of the source.'},
  {title:'Inertial frames',ctx:'Each of these is a frame of reference.',
    q:'Which one is an inertial frame of reference?',
    options:[{text:'A spaceship drifting with its engines off, far from any planet',correct:true},
      {text:'A rocket speeding up as it leaves the launch pad',why:'It is accelerating. An inertial frame is at rest or moves at constant velocity.'},
      {text:'A car going round a bend at a steady speed',why:'Its direction changes, so its velocity changes: it is accelerating.'},
      {text:'A lift slowing down as it reaches the top floor',why:'It is decelerating, which is still acceleration. An inertial frame does not accelerate.'}],
    explain:'An inertial frame of reference is one that is not accelerating: it is at rest or moves at constant velocity, and Newton’s first law holds in it.'},
  {title:'Proper time',q:'What must be true for an observer to measure the proper time between two events?',
    options:[{text:'The two events happen at the same place in the observer’s frame.',correct:true},
      {text:'The observer is at rest relative to the Earth.',why:'The Earth is not special. The proper time is measured in whichever frame has both events at the same place.'},
      {text:'The two events happen at the same time.',why:'Then the time between them would be zero. The proper time is the time between two events at the same place in the observer’s frame.'},
      {text:'The observer is halfway between the two events.',why:'Where the observer stands does not matter. In the frame where the proper time is measured, the two events are at one place.'}],
    explain:'The proper time Δt₀ is measured in the frame in which the two events happen at the same place, by a clock present at both. Every other inertial observer measures Δt = γΔt₀, a longer time.'},
  {title:'Proper length',ctx:'A rod is measured by several inertial observers.',
    q:'What is the proper length of the rod?',
    options:[{text:'Its length in the frame where it is at rest',correct:true},
      {text:'Its length measured from the Earth',why:'The Earth is not special: if the rod moves relative to the Earth, the Earth measures a contracted length.'},
      {text:'Its shortest measured length',why:'It is the other way round: every observer moving along the rod measures it shorter than its proper length, L = [[L₀|γ]].'},
      {text:'Its length measured at the speed of light',why:'No inertial observer moves at c. The proper length is measured by an observer at rest relative to the rod.'}],
    explain:'The proper length L₀ is measured in the frame in which the object is at rest. It is the longest length any inertial observer measures.'},
  {title:'The muon evidence',q:'Why is the number of muons detected at sea level evidence for time dilation?',
    options:[{text:'Without relativity the trip lasts many half-lives, so very few should arrive; far more are detected, so in the Earth’s frame their half-life must be dilated.',correct:true},
      {text:'The muons travel faster than light, so they reach sea level before they can decay.',why:'Nothing with mass reaches c. The muons travel at just under c, and even at c the trip would last many half-lives at rest.'},
      {text:'Muons made high in the atmosphere have a longer half-life at rest than muons made in a laboratory.',why:'All muons at rest have the same half-life. It is longer only as measured in a frame where the muons move fast.'},
      {text:'Fewer muons are detected at sea level than at the top of a mountain, because some decay on the way down.',why:'That happens with or without relativity. The evidence is how many arrive: far more than the half-life at rest predicts.'}],
    explain:'Muons decay with a short half-life, so without relativity the trip down lasts many half-lives and very few would reach sea level. Far more are detected, so the muons’ lifetime must be dilated in the Earth’s frame (or, in the muons’ frame, the distance is contracted), as special relativity predicts.'},
  {title:'Invariant',ctx:'The space–time interval between two events is (Δs)² = (cΔt)² − (Δx)².',
    q:'What does it mean to say that the interval is invariant?',
    options:[{text:'All inertial observers calculate the same value',correct:true},
      {text:'Its value does not change with time',why:'Invariant here means the same in every inertial frame, not constant in time: it belongs to a pair of events.'},
      {text:'All observers measure the same Δt and Δx',why:'Δt and Δx are different in different frames (time dilation, length contraction). Only the combination (cΔt)² − (Δx)² is the same.'},
      {text:'It is zero for every pair of events',why:'It is zero only for two events joined by the world line of a light ray.'}],
    explain:'Observers moving relative to each other disagree about Δt and Δx, but every inertial observer calculates the same (cΔt)² − (Δx)² for the same two events.'}
]);
