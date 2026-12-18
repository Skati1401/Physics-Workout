/* ================= Work, Energy and Power (TODO 6p, 18 Dec 2026): IAL 17–22, in the IAL/IB format =================
   Built by tools/energy-ial/build.py into work-energy-and-power-ial.html (LV 'ial'). Edit the source, never the built page. IAL only:
   IB A.3 is not in Alex's IB order (tools/handoffs/ial-workouts.md, Unit 1), so there is no IB twin.
   Format (tools/handoffs/ial-workouts.md, Alex 6 Dec 2026): a tab per animation (nothing under the frame), Calculations (one
   question on screen per equation, Next question cycles through its kinds), then three multiple-choice tabs.
   Frame, at level=ial: roller-coaster-energy.html (its IAL level was added with this page: g = 9.81 N kg⁻¹, Egrav, Ek and ΔW
   on the bar chart, and typed Questions: the speed at the bottom of the drop, with or without friction, or the friction force).
   No practical link: no IAL core practical is on work, energy or power.
   Which three MC kinds: counted in the IAL Past Paper Index (18 Dec 2026; 105 MCQs on spec 17–22 across WPH11, WPH01, 6PH01,
   8PH0/01, 9PH0/01 and others): power and efficiency (P = E/t with mgΔh, a time or a force from a power, efficiency from useful and
   wasted power, the input from an efficiency, units of power), about 40; energy conservation (the speed after a drop, the same
   speed for any mass, KE when the speed or the energy changes, graphs of Ek, Egrav or the total), about 35; work done (a force at an
   angle, up a slope, by the resultant force, braking distance, units and vectors in ΔW = FΔs), about 30. The written questions add
   why the speed at the bottom does not depend on the mass (WPH11 Jan 2024 Q14(b) R, Jun 2024 Q19(c) R), why a ball bounces lower
   (Jun 2026 A Q14(a) R), why doubling the speed does not double the height (Jan 2023 Q17(c) R) and how the work done by a rope
   changes with its angle (Oct 2019 Q11). So: Work Done, Energy, and Power and Efficiency.
   Question kinds modelled on (scenario, numbers and wording changed; nothing copied; R = reserved, for the kind only):
   Work Done: 8PH0/01 Jun 2019 Q8, Nov 2021 Q4, WPH11 Oct 2023 Q10 R (a rope at an angle, Fs cos θ); WPH11 Jun 2022 Q9 R, WPH01 Oct
   2017 Q9 (up a slope, Δs = Δh / sin θ); WPH11 Jan 2026 Q4 R, Jun 2026 Q7 R (the work done by the resultant force is the change in
   Ek); 6PH01 Jun 2014 Q9, WPH11 Jun 2026 A Q10 R (braking distance when the speed doubles); WPH01 Oct 2018 Q2 (scalars and vectors in
   ΔW = FΔs); 6PH01 Jan 2011 Q3, Jun 2011 Q2, 8PH0/01 Jun 2024 Q7 (units equivalent to the joule).
   Energy: WPH01 Jan 2014 Q3, WPH11 Oct 2025 A Q10 R (an expression for the speed at the bottom); 6PH01 Jun 2014 Q4 (speeds at the
   bottom of slides of the same height); WPH01 Jan 2017 Q2, 8PH0/01 Specimen Q8
   (Ek against v); 6PH01 Jun 2012 Q8 (Egrav against Ek for a falling stone); WPH11 Jun 2026 A Q14(a) R (why each bounce is lower).
   Power and Efficiency: WPH11 Jan 2020 Q1 R (SI base units of power); WPH11 Jan 2023 Q8 R, 6PH01 Jun 2014 Q3 (the time for a motor to
   lift a load); WPH11 Jun 2024 Q1 R, Oct 2023 Q7 R (efficiency from useful and wasted power); WPH11 Oct 2022 Q10 R, Jun 2021 Q4 R
   (the rate of energy wasted from an efficiency); WPH11 Jun 2021 Q6 R, Jan 2021 Q10 R, Jun 2025 Q9 R (a force from a power, a
   distance and a time).
   Calculations: 6PH01 Jun 2010 Q3, WPH11 Oct 2023 Q10 R, Jun 2023 Q2 R (work done by a force at an angle); WPH11 Oct 2022 Q19(a) R,
   Jun 2022 Q9 R, Oct 2021 Q18(b) R (along a slope, Δs = Δh / sin θ); 6PH01 Jan 2009 Q7, WPH11 Jun 2026 Q11 R (a speed or a mass from
   Ek); 8PH0/01 Jun 2019 Q2 (Ek from grams and km h⁻¹), WPH11 Jun 2023 Q13(a) R (a change in Ek); WPH11 Oct 2021 Q11(b) R, 6PH01 Jun
   2011 Q5 (a height or a mass from Egrav, g on Mars); 8PH0/01 Oct 2020 Q2, WPH01 Oct 2017 Q9 (Egrav up a slope, Δh = d sin θ); WPH11
   Oct 2020 Q3 R, Jun 2021 Q12(a) R, Jan 2024 Q14(a)(ii) R (the speed after a drop, mass cancels); WPH11 Jan 2021 Q2 R (energy
   dissipated by air resistance), Oct 2020 Q18(b) R, Oct 2025 A Q18(b) R (an average friction force from the energies), Jan 2025
   Q13(a) R (a stopping distance from Ek); WPH11 Jun 2022 Q1 R, WPH01 Jun 2016 Q2 (a time or a power from P = E/t); 6PH01 Jun 2016 Q7
   (the power to raise a lift), WPH11 Jun 2021 Q6 R, Oct 2021 Q18(a) R (a force from P = W/t and ΔW = FΔs), Jun 2024 Q11(b) R, Jun
   2026 A Q13(a)(ii) R (work done against resistive forces = Pt − mgΔh); WPH11 Jun 2024 Q1 R, Oct 2020 Q6 R (efficiency, or the
   input from it); WPH13 Jan 2020 Q4 R, WPH11 Jan 2023 Q8 R (the efficiency of a motor lifting a mass), Oct 2024 Q6 R, Jun 2023
   Q19(a) R (the power input from an efficiency), Jun 2022 Q14(a) R (the efficiency of regenerative braking).
   Feedback worded from the mark schemes: WPH11 Oct 2019 (Q11: "horizontal component = F cos θ", "work done = F cos θ × s", "as θ
   increases, cos θ decreases so work done decreases"); WPH11 Jan 2024 (Q14(b): "ΔEgrav = ΔEk and mass is in both equations",
   "speed = √(2gΔh)", "speed does not depend on mass"); WPH11 Jun 2024 (Q19(c): "Egrav transferred to Ek", "assuming work done
   against resistive forces is negligible"); WPH11 Jan 2023 (Q17(c): "kinetic energy is proportional to the square of velocity",
   "kinetic energy multiplies by four"); WPH11 Jun 2026 A (Q14(a): "energy is dissipated (during the bounce)", "after the bounce the
   maximum gravitational potential energy is less"; Q13(b): "friction decreases, so work done against friction decreases");
   WPH11 Oct 2021 (Q18: "use of P = W/t and ΔW = FΔs", "use of ε = useful energy output / total energy input"); WPH11 Jun 2022
   (Q14(b)(ii): "more work done against air resistance", "more energy dissipated").
   g = 9.81 N kg⁻¹. Equations as on the IAL formula sheet: ΔW = FΔs, Ek = ½mv², ΔEgrav = mgΔh, P = E/t, P = W/t, efficiency. */
const LV='%%LV%%';
const LQ='level=ial';
const G=9.81;

/* ---- numbers: s significant figures, written out (copied from tools/momentum-ial/content.js) ---- */
const mo_r=(x,s)=>+(x*(1+1e-12)).toPrecision(s||3);
const mo_f=(x,s)=>{s=s||3;const v=mo_r(x,s);if(v===0)return '0';const e=Math.floor(Math.log10(Math.abs(v))+1e-9);
  const t=v.toFixed(Math.max(0,s-1-e)),q=t.split('.');if(q[0].length>4)q[0]=q[0].replace(/\B(?=(\d{3})+(?!\d))/g,' ');return q.join('.');};
const f4=x=>mo_f(x,4),f3=x=>mo_f(x,3);
const D2R=Math.PI/180,sinD=d=>Math.sin(d*D2R),cosD=d=>Math.cos(d*D2R);
const SUP={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
const sf=(x,s)=>{const e=Math.floor(Math.log10(Math.abs(x))+1e-9),m=mo_f(x/Math.pow(10,e),s||3);return m+' × 10'+String(e).split('').map(c=>SUP[c]).join('');};
// a value for working (4 s.f.) or an answer (3 s.f.): standard form from 10⁵ up, as the papers write it
const W4=x=>Math.abs(x)>=1e5?sf(x,4):f4(x),W3=x=>Math.abs(x)>=1e5?sf(x,3):f3(x),Q=x=>Math.abs(x)>=1e5?sf(x,2):calcNum(x);
const sketchQs=panel=>{const host=document.getElementById('panel-'+panel);if(!host)return;
  const run=()=>$$('.qc-item',host).forEach(b=>{if(b.querySelector('.pred-opt svg'))b.classList.add('qc-sketch');});
  run();new MutationObserver(run).observe(host,{childList:true,subtree:true});};
const vdSvg=(inner,w,h)=>'<svg class="vd" viewBox="0,0,'+(w||150)+','+(h||100)+'" aria-hidden="true">'+inner+'</svg>';
const vtxt=(x,y,t,a)=>'<text class="vd-t" x="'+x+'" y="'+y+'" text-anchor="'+(a||'middle')+'">'+t+'</text>';
const SUB=t=>'<tspan font-size="0.8em" dy="3">'+t+'</tspan>';
const EK='E'+SUB('k'),EG='E'+SUB('grav');
// a sketch graph: axes with the origin at (22, 80), a line or curve, and the axis labels
const gsk=(path,xl,yl,o)=>vdSvg('<path d="M22,6V80H144" fill="none" stroke="var(--ink-soft)" stroke-width="1.5"/>'+
  '<path d="'+path+'" fill="none" stroke="var(--accent)" stroke-width="2.4" stroke-linecap="round"/>'+
  vtxt(144,96,xl,'end')+vtxt(26,12,yl,'start')+vtxt(14,92,'0'),150,100);

/* ================= 1. ROLLER COASTER (frame: roller-coaster-energy.html at level=ial) ================= */
exploreFrameQ('coaster','Energy on a roller coaster',
  'The cart starts at the top of the drop. As it rolls, the loss in gravitational potential energy (ΔE<sub>grav</sub> = mgΔh) is transferred to kinetic energy (E<sub>k</sub> = ½mv²), and the friction force does work, ΔW = FΔs, which is dissipated as thermal energy. The bar chart shows that E<sub>grav</sub>, E<sub>k</sub> and ΔW always add up to the same total. Set the friction to zero and change the mass: does the speed at the bottom change? Then switch to <b>Questions</b>: type the speed at the bottom of the drop, or the friction force, before you press <b>Go</b>.',
  'animations/roller-coaster-energy.html',LQ,'Roller coaster animation: gravitational potential energy, kinetic energy and work done against friction','roller coaster');

/* ================= 2. CALCULATIONS: one question on screen per card, Next question cycles its kinds ================= */
// Work done, ΔW = FΔs. The first kind: a force at an angle to the motion (its component along the motion, F cos θ), or a distance
// rearranged from the work done. The second: a force along a slope, with the distance along the slope from the height, Δs = Δh / sin θ.
const wd_q1=rnd=>{
  if(rnd()<0.67){const P=calcPick(rnd,[['A child pulls a sledge 45 m across flat snow. The rope is at 30° to the horizontal and the tension in it is 60 N. The work done by the rope on the sledge is',60,30,45],
      ['A Mars rover tows a sample sled 120 m across flat ground. The tow cable is at 20° to the horizontal and the tension in it is 85 N. The work done by the cable on the sled is',85,20,120],
      ['A tug pulls a barge 2.5 km along a straight canal. The tow rope is at 15° to the direction the barge moves, and the tension in it is 4.2 kN. The work done by the rope on the barge is',4200,15,2500]]);
    const F=P[1],th=P[2],s=P[3],Fc=F*cosD(th),W=mo_r(Fc*s);
    return {q:P[0],unit:'J',answer:W,hints:['Only the component of the force along the direction of motion does work: F cos θ.','Then ΔW = FΔs, with the force component F cos θ.'],
      working:'F = '+calcNum(F)+' N<br>θ = '+th+'°<br>Δs = '+calcNum(s)+' m||component along the motion = F cos θ<br>F cos θ = '+calcNum(F)+' × cos '+th+'°<br>F cos θ = '+f4(Fc)+' N<br>ΔW = FΔs<br>ΔW = '+f4(Fc)+' × '+calcNum(s)+'<br>ΔW = '+W3(W)+' J'};}
  const P=calcPick(rnd,[['A warehouse robot pushes a crate across a level floor with a horizontal force of 150 N. It does 2.7 kJ of work on the crate. The distance the crate moves is',150,2700,'2.7 kJ = 2700 J'],
    ['A winch pulls a boat along a slipway with a force of 3.6 kN along the slipway. It does 5.4 × 10⁴ J of work. The distance the boat moves is',3600,5.4e4,'5.4 × 10⁴ J']]);
  const F=P[1],W=P[2],s=mo_r(W/F);
  return {q:P[0],unit:'m',answer:s,hints:['Substitute into ΔW = FΔs, then rearrange for Δs.','Convert kJ to J first.'],
    working:'ΔW = '+P[3]+'<br>F = '+calcNum(F)+' N||ΔW = FΔs<br>'+calcNum(W)+' = '+calcNum(F)+'Δs<br>Δs = [['+calcNum(W)+'|'+calcNum(F)+']]<br>Δs = '+f3(s)+' m'};};
const wd_q2=rnd=>{
  const P=calcPick(rnd,[['A cyclist rides up a straight road at 4.0° to the horizontal, rising a vertical height of 15 m. The average forward force on the bike is 90 N. The work done by this force is',90,4.0,15],
    ['A delivery robot drives up a ramp at 12° to the horizontal, rising 0.80 m. Its motor gives a force of 46 N along the ramp. The work done by this force is',46,12,0.80],
    ['A winch pulls a boat up a slipway at 8.0° to the horizontal, raising it a vertical height of 2.5 m. The winch cable pulls along the slipway with a force of 3.6 kN. The work done by the winch is',3600,8.0,2.5]]);
  const F=P[1],th=P[2],h=P[3],s=h/sinD(th),W=mo_r(F*s);
  return {q:P[0],unit:'J',answer:W,hints:['The force acts along the slope, so you need the distance along the slope, not the height.','The height is the side opposite the angle: Δh = Δs sin θ, so Δs = [[Δh|sin θ]].'],
    working:'F = '+calcNum(F)+' N<br>θ = '+calcNum(th)+'°<br>Δh = '+calcNum(h)+' m||Δh = Δs sin θ<br>'+calcNum(h)+' = Δs × sin '+calcNum(th)+'°<br>Δs = [['+calcNum(h)+'|sin '+calcNum(th)+'°]]<br>Δs = '+f4(s)+' m<br>ΔW = FΔs<br>ΔW = '+calcNum(F)+' × '+f4(s)+'<br>ΔW = '+W3(W)+' J'};};

// Kinetic energy, Ek = ½mv². The first kind: a speed or a mass from a kinetic energy. The second: grams and km h⁻¹ first, or a
// change in kinetic energy (two values of ½mv²).
const ke_q1=rnd=>{
  const P=calcPick(rnd,[['A cheetah of mass 52 kg has a kinetic energy of 21 kJ. Its speed is','v',21000,52,'21 kJ = 21 000 J'],
    ['A space probe of mass 720 kg has a kinetic energy of 5.0 × 10¹⁰ J. Its speed is','v',5.0e10,720,'5.0 × 10¹⁰ J'],
    ['A delivery drone flying at 18 m s⁻¹ has a kinetic energy of 680 J. Its mass is','m',680,18,'680 J'],
    ['A bungee jumper falling at 24 m s⁻¹ has a kinetic energy of 21 kJ. Her mass is','m',21000,24,'21 kJ = 21 000 J']]);
  const E=P[2],k=P[3],N=x=>x>=1e5?sf(x,2):calcNum(x);
  if(P[1]==='v'){const v2=E/(0.5*k),v=mo_r(Math.sqrt(v2));
    return {q:P[0],unit:'m s⁻¹',answer:v,hints:['Substitute into E<sub>k</sub> = ½mv², then rearrange for v² and take the square root.'],
      working:'E<sub>k</sub> = '+P[4]+'<br>m = '+calcNum(k)+' kg||E<sub>k</sub> = ½mv²<br>'+N(E)+' = ½ × '+calcNum(k)+' × v²<br>'+N(E)+' = '+calcNum(k/2)+'v²<br>v² = [['+N(E)+'|'+calcNum(k/2)+']]<br>v² = '+W4(v2)+'<br>v = √'+W4(v2)+'<br>v = '+W3(v)+' m s⁻¹'};}
  const m=mo_r(E/(0.5*k*k));
  return {q:P[0],unit:'kg',answer:m,hints:['Substitute into E<sub>k</sub> = ½mv², then rearrange for m.'],
    working:'E<sub>k</sub> = '+P[4]+'<br>v = '+calcNum(k)+' m s⁻¹||E<sub>k</sub> = ½mv²<br>'+N(E)+' = ½ × m × '+calcNum(k)+'²<br>'+N(E)+' = '+calcNum(k*k/2)+'m<br>m = [['+N(E)+'|'+calcNum(k*k/2)+']]<br>m = '+f3(m)+' kg'};};
const ke_q2=rnd=>{
  if(rnd()<0.5){const P=calcPick(rnd,[['A tennis ball of mass 57 g is served at 180 km h⁻¹. Its kinetic energy is',0.057,180,'57 g = 0.057 kg'],
      ['A hailstone of mass 4.5 g falls at 72 km h⁻¹. Its kinetic energy is',0.0045,72,'4.5 g = 0.0045 kg'],
      ['A drone of mass 850 g flies at 54 km h⁻¹. Its kinetic energy is',0.85,54,'850 g = 0.85 kg']]);
    const m=P[1],kmh=P[2],v=kmh/3.6,E=mo_r(0.5*m*v*v);
    return {q:P[0],unit:'J',answer:E,hints:['Change the mass to kg and the speed to m s⁻¹ first: 1 km h⁻¹ = [[1000|3600]] m s⁻¹.','Then E<sub>k</sub> = ½mv².'],
      working:'m = '+P[3]+'<br>v = '+kmh+' km h⁻¹||v = [['+kmh+' × 1000|3600]]<br>v = '+f4(v)+' m s⁻¹<br>E<sub>k</sub> = ½mv²<br>E<sub>k</sub> = ½ × '+calcNum(m)+' × '+f4(v)+'²<br>E<sub>k</sub> = '+f3(E)+' J'};}
  const P=calcPick(rnd,[['A car of mass 1200 kg speeds up from 13 m s⁻¹ to 25 m s⁻¹. The increase in its kinetic energy is',1200,13,25],
    ['A rocket sled of mass 850 kg speeds up from 40 m s⁻¹ to 95 m s⁻¹. The increase in its kinetic energy is',850,40,95],
    ['A sprinter of mass 62 kg slows from 9.8 m s⁻¹ to 3.5 m s⁻¹ after the finish line. The decrease in her kinetic energy is',62,9.8,3.5]]);
  const m=P[1],u=P[2],v=P[3],E1=0.5*m*u*u,E2=0.5*m*v*v,d=mo_r(Math.abs(E2-E1));
  return {q:P[0],unit:'J',answer:d,hints:['Find the kinetic energy at each speed with E<sub>k</sub> = ½mv².','The change is the difference between them. Do not use ½m(v − u)².'],
    working:'m = '+calcNum(m)+' kg<br>speeds: '+calcNum(u)+' and '+calcNum(v)+' m s⁻¹||E<sub>k</sub> = ½mv²<br>E<sub>k1</sub> = ½ × '+calcNum(m)+' × '+calcNum(u)+'²<br>E<sub>k1</sub> = '+W4(E1)+' J<br>E<sub>k2</sub> = ½ × '+calcNum(m)+' × '+calcNum(v)+'²<br>E<sub>k2</sub> = '+W4(E2)+' J<br>change = '+W4(Math.max(E1,E2))+' − '+W4(Math.min(E1,E2))+'<br>change = '+W3(d)+' J'};};

// Gravitational potential energy, ΔEgrav = mgΔh. The first kind: a height or a mass rearranged (one on Mars, g given). The second:
// along a slope, so the height gained is Δh = d sin θ.
const gp_q1=rnd=>{
  const P=calcPick(rnd,[['A climber of mass 68 kg gains 9.2 kJ of gravitational potential energy. The height she climbs is','h',9200,68,G,'9.2 kJ = 9200 J'],
    ['A crane lifts a load through 24 m, giving it 1.5 × 10⁵ J of gravitational potential energy. The mass of the load is','m',1.5e5,24,G,'1.5 × 10⁵ J'],
    ['On Mars, where g = 3.71 N kg⁻¹, a rover of mass 180 kg climbs a hill and gains 25 kJ of gravitational potential energy. The height it climbs is','h',25000,180,3.71,'25 kJ = 25 000 J']]);
  const E=P[2],k=P[3],g=P[4],N=x=>x>=1e5?sf(x,2):calcNum(x);
  if(P[1]==='h'){const h=mo_r(E/(k*g));
    return {q:P[0],unit:'m',answer:h,hints:['Substitute into ΔE<sub>grav</sub> = mgΔh, then rearrange for Δh.'].concat(g!==G?['Use g = 3.71 N kg⁻¹ on Mars.']:[]),
      working:'ΔE<sub>grav</sub> = '+P[5]+'<br>m = '+calcNum(k)+' kg<br>g = '+g+' N kg⁻¹||ΔE<sub>grav</sub> = mgΔh<br>'+N(E)+' = '+calcNum(k)+' × '+g+' × Δh<br>'+N(E)+' = '+f4(k*g)+'Δh<br>Δh = [['+N(E)+'|'+f4(k*g)+']]<br>Δh = '+f3(h)+' m'};}
  const m=mo_r(E/(k*g));
  return {q:P[0],unit:'kg',answer:m,hints:['Substitute into ΔE<sub>grav</sub> = mgΔh, then rearrange for m.'],
    working:'ΔE<sub>grav</sub> = '+P[5]+'<br>Δh = '+calcNum(k)+' m||ΔE<sub>grav</sub> = mgΔh<br>'+N(E)+' = m × 9.81 × '+calcNum(k)+'<br>'+N(E)+' = '+f4(k*g)+'m<br>m = [['+N(E)+'|'+f4(k*g)+']]<br>m = '+W3(m)+' kg'};};
const gp_q2=rnd=>{
  const P=calcPick(rnd,[['A ski lift pulls a skier of mass 75 kg 380 m along a slope at 22° to the horizontal. The gain in her gravitational potential energy is',75,380,22],
    ['A trolley of mass 0.85 kg is pushed 1.6 m up a ramp at 15° to the horizontal. The gain in its gravitational potential energy is',0.85,1.6,15],
    ['A funicular railway carriage of mass 1.2 × 10⁴ kg travels 650 m along a track at 30° to the horizontal. The gain in its gravitational potential energy is',12000,650,30]]);
  const m=P[1],d=P[2],th=P[3],h=d*sinD(th),E=mo_r(m*G*h),N=x=>x>=1e4?sf(x,2):calcNum(x);
  return {q:P[0],unit:'J',answer:E,hints:['ΔE<sub>grav</sub> depends on the vertical height gained, not the distance along the slope.','The height is the side opposite the angle: Δh = d sin θ.'],
    working:'m = '+N(m)+' kg<br>d = '+calcNum(d)+' m along the slope<br>θ = '+th+'°||Δh = d sin θ<br>Δh = '+calcNum(d)+' × sin '+th+'°<br>Δh = '+f4(h)+' m<br>ΔE<sub>grav</sub> = mgΔh<br>ΔE<sub>grav</sub> = '+N(m)+' × 9.81 × '+f4(h)+'<br>ΔE<sub>grav</sub> = '+W3(E)+' J'};};

// Conservation of energy. The first kind: no resistive forces, so the loss in Egrav = the gain in Ek (mass cancels): a speed after
// a drop, or the height reached from a speed. The second: with resistive forces (the energy dissipated, an average resistive force,
// or a stopping distance).
const ce_q1=rnd=>{
  const P=calcPick(rnd,[['A roller coaster car starts from rest at the top of a 32 m drop. Ignoring friction and air resistance, its speed at the bottom is','v',32],
    ['A pendulum bob is released from rest 0.25 m above its lowest point. Ignoring air resistance, its speed at the lowest point is','v',0.25],
    ['A skateboarder rolls from rest down a ramp, dropping a vertical height of 2.4 m. Ignoring friction, his speed at the bottom is','v',2.4],
    ['A ball is thrown vertically upwards at 14 m s⁻¹. Ignoring air resistance, the maximum height it rises is','h',14],
    ['A pole vaulter runs at 9.5 m s⁻¹. If all her kinetic energy became gravitational potential energy, the height her centre of gravity would rise is','h',9.5]]);
  if(P[1]==='v'){const h=P[2],gh=G*h,v2=gh/0.5,v=mo_r(Math.sqrt(v2));
    return {q:P[0],unit:'m s⁻¹',answer:v,hints:['The loss in E<sub>grav</sub> is transferred to E<sub>k</sub>: mgΔh = ½mv².','The mass is in both equations, so it cancels: gΔh = ½v².'],
      working:'Δh = '+calcNum(h)+' m<br>u = 0<br>(no mass needed)||ΔE<sub>grav</sub> = ΔE<sub>k</sub><br>mgΔh = ½mv²<br>gΔh = ½v²<br>9.81 × '+calcNum(h)+' = ½v²<br>'+f4(gh)+' = 0.5v²<br>v² = [['+f4(gh)+'|0.5]]<br>v² = '+f4(v2)+'<br>v = √'+f4(v2)+'<br>v = '+f3(v)+' m s⁻¹'};}
  const v=P[2],k=0.5*v*v,h=mo_r(k/G);
  return {q:P[0],unit:'m',answer:h,hints:['The kinetic energy is transferred to gravitational potential energy: ½mv² = mgΔh.','The mass is in both equations, so it cancels: ½v² = gΔh.'],
    working:'v = '+calcNum(v)+' m s⁻¹<br>(no mass needed)||ΔE<sub>k</sub> = ΔE<sub>grav</sub><br>½mv² = mgΔh<br>½v² = gΔh<br>½ × '+calcNum(v)+'² = 9.81Δh<br>'+f4(k)+' = 9.81Δh<br>Δh = [['+f4(k)+'|9.81]]<br>Δh = '+f3(h)+' m'};};
const ce_q2=rnd=>{
  const k=calcPick(rnd,['diss','fric','fric','stop']);
  if(k==='diss'){const P=calcPick(rnd,[['A stone of mass 0.40 kg is dropped from a cliff 30 m high. It hits the ground at 21 m s⁻¹. The energy dissipated by air resistance is',0.40,30,21],
      ['A skydiver of mass 80 kg falls 250 m from rest and reaches 38 m s⁻¹. The work done against air resistance is',80,250,38]]);
    const m=P[1],h=P[2],v=P[3],Eg=m*G*h,Ek=0.5*m*v*v,D=mo_r(Eg-Ek);
    return {q:P[0],unit:'J',answer:D,hints:['Find the loss in E<sub>grav</sub> (mgΔh) and the gain in E<sub>k</sub> (½mv²).','Energy is conserved: the difference is the work done against air resistance.'],
      working:'m = '+calcNum(m)+' kg<br>Δh = '+calcNum(h)+' m<br>v = '+calcNum(v)+' m s⁻¹||ΔE<sub>grav</sub> = mgΔh<br>ΔE<sub>grav</sub> = '+calcNum(m)+' × 9.81 × '+calcNum(h)+'<br>ΔE<sub>grav</sub> = '+W4(Eg)+' J<br>E<sub>k</sub> = ½mv²<br>E<sub>k</sub> = ½ × '+calcNum(m)+' × '+calcNum(v)+'²<br>E<sub>k</sub> = '+W4(Ek)+' J<br>work done = '+W4(Eg)+' − '+W4(Ek)+'<br>work done = '+W3(D)+' J'};}
  if(k==='fric'){const P=calcPick(rnd,[['A sledge of mass 25 kg slides from rest down a slope 40 m long, dropping a vertical height of 8.0 m. It reaches the bottom at 9.0 m s⁻¹. The average friction force on it is',25,40,8.0,9.0,'sledge'],
      ['A child of mass 32 kg slides from rest down a slide 4.5 m long, dropping 2.2 m. She reaches the bottom at 4.8 m s⁻¹. The average resistive force on her is',32,4.5,2.2,4.8,'child']]);
    const m=P[1],s=P[2],h=P[3],v=P[4],Eg=m*G*h,Ek=0.5*m*v*v,W=Eg-Ek,F=mo_r(W/s);
    return {q:P[0],unit:'N',answer:F,hints:['The work done against friction is the loss in E<sub>grav</sub> minus the gain in E<sub>k</sub>.','Then ΔW = FΔs, with Δs the distance along the slope.'],
      working:'m = '+calcNum(m)+' kg<br>Δs = '+calcNum(s)+' m<br>Δh = '+calcNum(h)+' m<br>v = '+calcNum(v)+' m s⁻¹||ΔE<sub>grav</sub> = '+calcNum(m)+' × 9.81 × '+calcNum(h)+' = '+f4(Eg)+' J<br>E<sub>k</sub> = ½ × '+calcNum(m)+' × '+calcNum(v)+'² = '+f4(Ek)+' J<br>ΔW = '+f4(Eg)+' − '+f4(Ek)+' = '+f4(W)+' J<br>ΔW = FΔs<br>'+f4(W)+' = '+calcNum(s)+'F<br>F = [['+f4(W)+'|'+calcNum(s)+']]<br>F = '+f3(F)+' N'};}
  const P=calcPick(rnd,[['An aircraft of mass 3.2 × 10⁴ kg overruns a runway at 18 m s⁻¹ into a bed of soft concrete, which exerts an average resistive force of 2.4 × 10⁵ N on it. The distance it travels before it stops is',3.2e4,18,2.4e5],
    ['A rover of mass 900 kg moving at 4.0 m s⁻¹ drives onto loose sand with its motor off. The sand exerts an average resistive force of 1.2 kN. The distance it travels before it stops is',900,4.0,1200]]);
  const m=P[1],v=P[2],F=P[3],Ek=0.5*m*v*v,s=mo_r(Ek/F);
  return {q:P[0],unit:'m',answer:s,hints:['All its kinetic energy is transferred by the work done against the resistive force: ½mv² = FΔs.'],
    working:'m = '+Q(m)+' kg<br>v = '+calcNum(v)+' m s⁻¹<br>F = '+Q(F)+' N||E<sub>k</sub> = ½mv²<br>E<sub>k</sub> = ½ × '+Q(m)+' × '+calcNum(v)+'²<br>E<sub>k</sub> = '+W4(Ek)+' J<br>ΔW = FΔs<br>'+W4(Ek)+' = '+Q(F)+'Δs<br>Δs = [['+W4(Ek)+'|'+Q(F)+']]<br>Δs = '+f3(s)+' m'};};

// Power, P = E/t and P = W/t. The first kind: a time or a power rearranged (units: kJ, MJ, hours). The second: two steps, the
// power to lift a load (W = mgΔh), the force from a power (W = FΔs), or the work done against resistive forces (Pt − mgΔh).
const pw_q1=rnd=>{
  const P=calcPick(rnd,[['A 2.2 kW electric kettle transfers 3.3 × 10⁵ J of energy. The time this takes is','t',3.3e5,2200,'3.3 × 10⁵ J','2.2 kW = 2200 W'],
    ['A crane motor of power 18 kW does 2.4 × 10⁶ J of work. The time this takes is','t',2.4e6,18000,'2.4 × 10⁶ J','18 kW = 18 000 W'],
    ['A solar-powered rover transfers 4.8 MJ of energy in 6.0 hours. Its average power is','P',4.8e6,6*3600,'4.8 MJ = 4.8 × 10⁶ J','6.0 hours = 21 600 s'],
    ['A sprinter does 7.5 kJ of work in 9.6 s. Her average power output is','P',7500,9.6,'7.5 kJ = 7500 J','9.6 s']]);
  const E=P[2],k=P[3];
  if(P[1]==='t'){const t=mo_r(E/k);
    return {q:P[0],unit:'s',answer:t,hints:['Substitute into P = [[E|t]], then rearrange for t.','Change kW to W first.'],
      working:'E = '+P[4]+'<br>P = '+P[5]+'||P = [[E|t]]<br>'+calcNum(k)+' = [['+Q(E)+'|t]]<br>t = [['+Q(E)+'|'+calcNum(k)+']]<br>t = '+f3(t)+' s'};}
  const p=mo_r(E/k);
  return {q:P[0],unit:'W',answer:p,hints:['P = [[E|t]], with the energy in J and the time in s.'],
    working:'E = '+P[4]+'<br>t = '+P[5]+'||P = [[E|t]]<br>P = [['+Q(E)+'|'+calcNum(k)+']]<br>P = '+f3(p)+' W'};};
const pw_q2=rnd=>{
  const k=calcPick(rnd,['lift','force','resist']);
  if(k==='lift'){const P=calcPick(rnd,[['A lift raises passengers of total mass 620 kg through a vertical height of 45 m in 30 s. The minimum useful power output of its motor is',620,45,30,'30 s'],
      ['A climber of mass 65 kg climbs a vertical height of 120 m in 4.0 minutes. Her useful power output, to lift herself, is',65,120,240,'4.0 minutes = 240 s']]);
    const m=P[1],h=P[2],t=P[3],W=m*G*h,p=mo_r(W/t);
    return {q:P[0],unit:'W',answer:p,hints:['The useful work done is the gain in gravitational potential energy, mgΔh.','Then P = [[W|t]], with the time in s.'],
      working:'m = '+calcNum(m)+' kg<br>Δh = '+calcNum(h)+' m<br>t = '+P[4]+'||W = mgΔh<br>W = '+calcNum(m)+' × 9.81 × '+calcNum(h)+'<br>W = '+W4(W)+' J<br>P = [[W|t]]<br>P = [['+W4(W)+'|'+calcNum(t)+']]<br>P = '+W3(p)+' W'};}
  if(k==='force'){const P=calcPick(rnd,[['A tow truck pulls a van 450 m along a level road at a steady speed in 60 s. Its useful power output is 24 kW. The force it exerts on the van is',24000,450,60,'24 kW = 24 000 W','60 s'],
      ['A team of huskies pulls a sled 1.2 km in 5.0 minutes. Their total useful power output is 1.5 kW. The average pulling force on the sled is',1500,1200,300,'1.5 kW = 1500 W','5.0 minutes = 300 s']]);
    const p=P[1],s=P[2],t=P[3],W=p*t,F=mo_r(W/s);
    return {q:P[0],unit:'N',answer:F,hints:['First find the work done: P = [[W|t]], so W = Pt.','Then ΔW = FΔs, rearranged for F.'],
      working:'P = '+P[4]+'<br>Δs = '+calcNum(s)+' m<br>t = '+P[5]+'||P = [[W|t]]<br>'+calcNum(p)+' = [[W|'+calcNum(t)+']]<br>W = '+W4(W)+' J<br>ΔW = FΔs<br>'+W4(W)+' = '+calcNum(s)+'F<br>F = [['+W4(W)+'|'+calcNum(s)+']]<br>F = '+f3(F)+' N'};}
  const P=calcPick(rnd,[['A cable car carries a total mass of 3.6 × 10³ kg up a vertical height of 420 m in 6.0 minutes. The useful power output of its motor is 50 kW. The work done against resistive forces is',3600,420,360,50000,'6.0 minutes = 360 s','50 kW = 50 000 W'],
    ['A train of mass 2.4 × 10⁵ kg climbs a vertical height of 18 m in 2.5 minutes, at a steady speed. The power output of its engine is 600 kW. The work done against resistive forces is',2.4e5,18,150,6.0e5,'2.5 minutes = 150 s','600 kW = 6.0 × 10⁵ W']]);
  const m=P[1],h=P[2],t=P[3],p=P[4],E=p*t,Eg=m*G*h,W=mo_r(E-Eg);
  return {q:P[0],unit:'J',answer:W,hints:['The energy output of the motor is Pt.','Part of it goes to E<sub>grav</sub> (mgΔh); the rest is the work done against resistive forces.'],
    working:'m = '+Q(m)+' kg<br>Δh = '+calcNum(h)+' m<br>t = '+P[5]+'<br>P = '+P[6]+'||P = [[E|t]]<br>E = '+Q(p)+' × '+calcNum(t)+'<br>E = '+W4(E)+' J<br>ΔE<sub>grav</sub> = '+Q(m)+' × 9.81 × '+calcNum(h)+'<br>ΔE<sub>grav</sub> = '+W4(Eg)+' J<br>work done = '+W4(E)+' − '+W4(Eg)+'<br>work done = '+W3(W)+' J'};};

// Efficiency. The first kind: from the useful and the wasted power, or the input rearranged from an efficiency. The second: two
// steps, a motor lifting a mass (useful output mgΔh, input Pt), the power input from an efficiency, or regenerative braking.
const ef_q1=rnd=>{
  if(rnd()<0.5){const P=calcPick(rnd,[['The motor in a drone has a useful power output of 180 W and wastes 45 W. Its efficiency, as a decimal, is',180,45,'W'],
      ['A power station has a useful power output of 900 MW and wastes 1500 MW. Its efficiency, as a decimal, is',900,1500,'MW']]);
    const u=P[1],w=P[2],tot=u+w,e=mo_r(u/tot);
    return {q:P[0],unit:'',answer:e,hints:['The total power input is the useful power output plus the power wasted.','efficiency = [[useful power output|total power input]]'],
      working:'useful = '+u+' '+P[3]+'<br>wasted = '+w+' '+P[3]+'||total power input = '+u+' + '+w+'<br>total power input = '+tot+' '+P[3]+'<br>efficiency = [[useful power output|total power input]]<br>efficiency = [['+u+'|'+tot+']]<br>efficiency = '+f3(e)};}
  const P=calcPick(rnd,[['An LED lamp has an efficiency of 0.42 and a useful power output of 3.8 W. Its total power input is',0.42,3.8,'W','power'],
    ['A motor of efficiency 0.65 must give a useful energy output of 4.5 kJ. The total energy input it needs is',0.65,4500,'J','energy']]);
  const e=P[1],u=P[2],i=mo_r(u/e),w=P[4];
  return {q:P[0],unit:P[3],answer:i,hints:['Substitute into efficiency = [[useful '+w+' output|total '+w+' input]], then rearrange for the input.'],
    working:'efficiency = '+e+'<br>useful = '+calcNum(u)+' '+P[3]+'||efficiency = [[useful '+w+' output|total '+w+' input]]<br>'+e+' = [['+calcNum(u)+'|input]]<br>input = [['+calcNum(u)+'|'+e+']]<br>input = '+f3(i)+' '+P[3]};};
const ef_q2=rnd=>{
  const k=calcPick(rnd,['motor','input','regen']);
  if(k==='motor'){const P=calcPick(rnd,[['An electric motor lifts a 1.2 kg mass through 0.85 m in 4.0 s. The power input to the motor is 6.0 W. The efficiency of the motor, as a decimal, is',1.2,0.85,4.0,6.0],
      ['A winch motor lifts a 45 kg crate through 6.0 m in 12 s. The power input to the motor is 400 W. The efficiency of the motor, as a decimal, is',45,6.0,12,400]]);
    const m=P[1],h=P[2],t=P[3],p=P[4],u=m*G*h,i=p*t,e=mo_r(u/i);
    return {q:P[0],unit:'',answer:e,hints:['The useful energy output is the gain in E<sub>grav</sub>, mgΔh.','The total energy input is Pt.'],
      working:'m = '+calcNum(m)+' kg<br>Δh = '+calcNum(h)+' m<br>t = '+calcNum(t)+' s<br>P = '+calcNum(p)+' W||useful output = mgΔh<br>useful output = '+calcNum(m)+' × 9.81 × '+calcNum(h)+' = '+f4(u)+' J<br>total input = Pt = '+calcNum(p)+' × '+calcNum(t)+' = '+f4(i)+' J<br>efficiency = [[useful energy output|total energy input]]<br>efficiency = [['+f4(u)+'|'+f4(i)+']]<br>efficiency = '+f3(e)};}
  if(k==='input'){const P=calcPick(rnd,[['A conveyor belt lifts 900 kg of gravel through a vertical height of 4.5 m every 30 s. Its efficiency is 0.60. The power input to its motor is',900,4.5,30,0.60],
      ['A water pump raises 1500 kg of water through a vertical height of 8.0 m every minute. Its efficiency is 0.72. The power input to the pump is',1500,8.0,60,0.72]]);
    const m=P[1],h=P[2],t=P[3],e=P[4],u=m*G*h/t,i=mo_r(u/e);
    return {q:P[0],unit:'W',answer:i,hints:['The useful power output is [[mgΔh|t]].','Then efficiency = [[useful power output|total power input]], rearranged for the input.'],
      working:'m = '+calcNum(m)+' kg<br>Δh = '+calcNum(h)+' m<br>t = '+calcNum(t)+' s<br>efficiency = '+e+'||useful power output = [[mgΔh|t]]<br>useful power output = [['+calcNum(m)+' × 9.81 × '+calcNum(h)+'|'+calcNum(t)+']]<br>useful power output = '+f4(u)+' W<br>'+e+' = [['+f4(u)+'|input]]<br>input = [['+f4(u)+'|'+e+']]<br>input = '+f3(i)+' W'};}
  const P=calcPick(rnd,[['An electric bus of mass 1.4 × 10⁴ kg brakes from 12 m s⁻¹ to rest. Its regenerative braking system stores 6.5 × 10⁵ J in the battery. The efficiency of the system, as a decimal, is',1.4e4,12,6.5e5],
    ['An electric car of mass 1650 kg brakes from 20 m s⁻¹ to rest. Its regenerative braking system stores 2.1 × 10⁵ J in the battery. The efficiency of the system, as a decimal, is',1650,20,2.1e5]]);
  const m=P[1],v=P[2],s=P[3],Ek=0.5*m*v*v,e=mo_r(s/Ek);
  return {q:P[0],unit:'',answer:e,hints:['The total energy input is the kinetic energy it loses, ½mv².','The useful energy output is the energy stored in the battery.'],
    working:'m = '+Q(m)+' kg<br>v = '+calcNum(v)+' m s⁻¹<br>stored = '+Q(s)+' J||E<sub>k</sub> = ½mv²<br>E<sub>k</sub> = ½ × '+Q(m)+' × '+calcNum(v)+'²<br>E<sub>k</sub> = '+W4(Ek)+' J<br>efficiency = [[useful energy output|total energy input]]<br>efficiency = [['+Q(s)+'|'+W4(Ek)+']]<br>efficiency = '+f3(e)};};

{
  $('#panel-calc .acts').insertAdjacentHTML('beforebegin','<p class="consts"><b>Data:</b> g = 9.81 N kg⁻¹.<br>Give answers to 3 s.f., and efficiencies as decimals.</p>');
  calcAct('calc','Work done','',Object.assign([calcFix(wd_q1,1)],{cycle:[wd_q1,wd_q2]}),null,'ΔW = FΔs');
  calcAct('calc','Kinetic energy','',Object.assign([calcFix(ke_q1,2)],{cycle:[ke_q1,ke_q2]}),null,'E<sub>k</sub> = ½mv²');
  calcAct('calc','Gravitational potential energy','',Object.assign([calcFix(gp_q1,3)],{cycle:[gp_q1,gp_q2]}),null,'ΔE<sub>grav</sub> = mgΔh');
  calcAct('calc','Conservation of energy','',Object.assign([calcFix(ce_q1,4)],{cycle:[ce_q1,ce_q2]}),null,'loss in E<sub>grav</sub> = gain in E<sub>k</sub> + work done against resistive forces');
  calcAct('calc','Power','',Object.assign([calcFix(pw_q1,5)],{cycle:[pw_q1,pw_q2]}),null,'P = [[E|t]] and P = [[W|t]]');
  calcAct('calc','Efficiency','',Object.assign([calcFix(ef_q1,6)],{cycle:[ef_q1,ef_q2]}),null,'efficiency = [[useful energy output|total energy input]] = [[useful power output|total power input]]');
  for(let i=3;i>0;i--)pairActs('calc',0,1);   // each pair leaves the next two cards first
}

/* ================= 3. WORK DONE ================= */
{
  // a box pulled along the floor by a rope at θ to the horizontal
  const rope=vdSvg('<path d="M6,74H150" stroke="var(--ink-faint)" stroke-width="1.4"/>'+
    '<rect x="30" y="50" width="34" height="24" rx="2" fill="var(--panel)" stroke="var(--ink-soft)" stroke-width="1.6"/>'+
    '<path d="M64,56L128,22" stroke="var(--accent)" stroke-width="2.2"/><path d="M128,22L117,24.4L121.2,31.8Z" fill="var(--accent)"/>'+
    '<path d="M64,56H116" stroke="var(--ink-faint)" stroke-width="1.2" stroke-dasharray="4 3"/>'+
    '<path d="M90,56A26,26 0 0 0 87,43.6" fill="none" stroke="var(--ink-soft)" stroke-width="1.2"/>'+vtxt(98,51,'θ','start')+vtxt(132,18,'F','start')+
    '<path d="M30,88H96" stroke="var(--ink-soft)" stroke-width="1.4"/><path d="M96,88L88,84.5V91.5Z" fill="var(--ink-soft)"/>'+vtxt(108,92,'s','start'),160,100);
  quickCheck('work','Which answer is correct?',[
    {title:'A rope at an angle',ctx:'A box is pulled a distance s along a level floor by a rope. The tension in the rope is F, and the rope is at an angle θ to the horizontal.'+rope,
      q:'How much work does the rope do on the box?',
      options:[{text:'Fs cos θ',correct:true},
        {text:'Fs sin θ',why:'F sin θ is the vertical component, at right angles to the motion, so it does no work. Only the horizontal component, F cos θ, is along the direction the box moves.'},
        {text:'Fs',why:'That would be true only if the rope were horizontal. Work done = force × distance moved in the direction of the force, so only the component F cos θ counts.'},
        {text:'[[Fs|cos θ]]',why:'Dividing by cos θ would make the work done greater than Fs. The component along the motion is F cos θ, which is smaller than F.'}],
      explain:'Horizontal component of the force = F cos θ. Work done = F cos θ × s. As θ increases, cos θ decreases, so the work done decreases.'},
    {title:'Up a slope',ctx:'A robot drives up a ramp at an angle θ to the horizontal, rising a vertical height Δh. Its motor gives a constant force F along the ramp.',
      q:'Which expression gives the work done by this force?',
      options:[{text:'[[FΔh|sin θ]]',correct:true},
        {text:'FΔh',why:'The force acts along the ramp, so ΔW = FΔs needs the distance along the ramp, which is longer than the height Δh.'},
        {text:'FΔh sin θ',why:'Δh = Δs sin θ, so the distance along the ramp is Δs = [[Δh|sin θ]]: divide by sin θ, don’t multiply.'},
        {text:'[[FΔh|cos θ]]',why:'The height is the side opposite θ, so it goes with sin θ: Δs = [[Δh|sin θ]].'}],
      explain:'The distance along the ramp is Δs = [[Δh|sin θ]], so ΔW = FΔs = [[FΔh|sin θ]].'},
    {title:'The resultant force',ctx:'A trolley rolls down a ramp. Friction acts on it, and its speed increases.',
      q:'The work done by the resultant force on the trolley is equal to',
      options:[{text:'the gain in its kinetic energy.',correct:true},
        {text:'the loss in its gravitational potential energy.',why:'Part of the loss in E<sub>grav</sub> is dissipated by the work done against friction. The resultant force is the weight component minus friction, so its work is less than the loss in E<sub>grav</sub>.'},
        {text:'the work done against friction.',why:'Friction is only one of the forces. The resultant force is what speeds the trolley up, so its work goes into kinetic energy.'},
        {text:'zero, because energy is conserved.',why:'Energy is conserved in total, but the resultant force is not zero (the trolley accelerates), so it does work.'}],
      explain:'The resultant force is the one that accelerates the trolley, so the work done by it equals the change in its kinetic energy: loss in E<sub>grav</sub> − work done against friction = gain in E<sub>k</sub>.'},
    {title:'Twice as fast',ctx:'A car brakes with the same constant braking force each time. At speed v it stops in a distance d.',
      q:'What is its braking distance at speed 2v?',
      options:[{text:'4d',correct:true},
        {text:'2d',why:'The work done by the brakes equals the kinetic energy, and E<sub>k</sub> = ½mv² is proportional to v², not v. Doubling v multiplies E<sub>k</sub> by four.'},
        {text:'√2 d',why:'The braking distance is proportional to E<sub>k</sub>, which is proportional to v². Doubling the speed multiplies it by 2² = 4.'},
        {text:'d',why:'At twice the speed the car has more kinetic energy, so the brakes must do more work: with the same force, over a longer distance.'}],
      explain:'Work done by the brakes = kinetic energy lost: Fd = ½mv². The force is the same, so d ∝ v². At 2v, E<sub>k</sub> multiplies by four, so the distance is 4d.'},
    {title:'Scalar or vector?',q:'In the equation ΔW = FΔs, which row is correct?',
      options:[{text:'ΔW: scalar. F: vector. Δs: vector.',correct:true},
        {text:'ΔW: vector. F: vector. Δs: vector.',why:'Work is a transfer of energy, which has size but no direction, so it is a scalar, although force and displacement are vectors.'},
        {text:'ΔW: scalar. F: vector. Δs: scalar.',why:'Δs is the displacement, the distance moved in a direction, so it is a vector.'},
        {text:'ΔW: scalar. F: scalar. Δs: vector.',why:'A force has a direction, so it is a vector.'}],
      explain:'Force and displacement are vectors. Their product in ΔW = FΔs (using the component of the force along the displacement) is the work done, an energy transfer, which is a scalar.'},
    {title:'Units of energy',q:'Which of these is not equivalent to the joule?',
      options:[{text:'N s',correct:true},
        {text:'N m',why:'ΔW = FΔs, so a joule is a newton × a metre: N m is a unit of energy.'},
        {text:'W s',why:'E = Pt, so a joule is a watt × a second: W s is a unit of energy.'},
        {text:'kg m² s⁻²',why:'These are the SI base units of the joule: N m = kg m s⁻² × m = kg m² s⁻².'}],
      explain:'N s is the unit of momentum (and impulse), not energy. The joule is N m (from ΔW = FΔs), W s (from E = Pt), or kg m² s⁻² in SI base units.'}
  ]);
}

/* ================= 4. ENERGY ================= */
sketchQs('energy');
quickCheck('energy','Which answer is correct?',[
  {title:'At the bottom',ctx:'A pendulum bob of mass m is released from rest at a height h above its lowest point. Air resistance is negligible.',
    q:'What is its speed at the lowest point?',
    options:[{text:'√(2gh)',correct:true},
      {text:'√(2mgh)',why:'The mass is in both equations: mgh = ½mv², so m cancels and v = √(2gh).'},
      {text:'2gh',why:'That is v², not v: mgh = ½mv² gives v² = 2gh, so take the square root.'},
      {text:'√(gh)',why:'The kinetic energy has a ½: mgh = ½mv², so v² = 2gh, not gh.'}],
    explain:'The loss in E<sub>grav</sub> is transferred to E<sub>k</sub>: mgh = ½mv². The mass is in both equations, so v = √(2gh).'},
  {title:'Four slides',ctx:'Four children of different masses slide from rest down four frictionless slides. The slides have different shapes and lengths but the same vertical height.',
    q:'Which statement about their speeds at the bottom is correct?',
    options:[{text:'All four have the same speed.',correct:true},
      {text:'The child on the steepest slide is fastest.',why:'The speed at the bottom depends only on the change in height. The shape of the slide changes how long it takes, not the final speed.'},
      {text:'The heaviest child is fastest.',why:'ΔE<sub>grav</sub> = ΔE<sub>k</sub> and the mass is in both equations, so the speed does not depend on the mass of the child.'},
      {text:'The child on the longest slide is slowest.',why:'With no friction, no work is done against resistive forces, so the length makes no difference: v = √(2gΔh).'}],
    explain:'E<sub>grav</sub> is transferred to E<sub>k</sub> and the mass is in both equations, so the speed = √(2gΔh): it depends only on the change in height (assuming the work done against resistive forces is negligible).'},
  {title:'Ek against v',ctx:'A ball falls from rest. Air resistance is negligible.',
    q:'Which graph shows how its kinetic energy E<sub>k</sub> varies with its speed v?',
    options:[{text:gsk('M22,80Q90,80,140,24','v',EK),correct:true},
      {text:gsk('M22,80L140,24','v',EK),why:'A straight line through the origin would mean E<sub>k</sub> ∝ v. But E<sub>k</sub> = ½mv², so E<sub>k</sub> ∝ v²: a curve that gets steeper.'},
      {text:gsk('M22,80Q40,28,140,24','v',EK),why:'This curve gets less steep as v increases. E<sub>k</sub> = ½mv² rises faster and faster as v increases.'},
      {text:gsk('M22,46H140','v',EK),why:'E<sub>k</sub> changes with speed: it is zero when v is zero.'}],
    explain:'E<sub>k</sub> = ½mv², so the graph is a curve through the origin that gets steeper as v increases (a parabola).'},
  {title:'Egrav against Ek',ctx:'A stone falls from rest from the top of a cliff. Air resistance is negligible.',
    q:'Which graph shows how its gravitational potential energy E<sub>grav</sub> varies with its kinetic energy E<sub>k</sub> as it falls?',
    options:[{text:gsk('M22,24L132,80','E'+SUB('k'),EG),correct:true},
      {text:gsk('M22,80L132,24','E'+SUB('k'),EG),why:'As the stone falls, E<sub>grav</sub> decreases while E<sub>k</sub> increases, so the line must slope down, not up.'},
      {text:gsk('M22,24Q30,78,132,80','E'+SUB('k'),EG),why:'With no air resistance, every joule of E<sub>grav</sub> lost becomes a joule of E<sub>k</sub>, so the total is constant: E<sub>grav</sub> + E<sub>k</sub> = constant is a straight line.'},
      {text:gsk('M22,24H132','E'+SUB('k'),EG),why:'E<sub>grav</sub> decreases as the stone falls. The total energy stays the same, not E<sub>grav</sub>.'}],
    explain:'Energy is conserved: E<sub>grav</sub> + E<sub>k</sub> = constant, so E<sub>grav</sub> = constant − E<sub>k</sub>. That is a straight line with a gradient of −1, starting at the full E<sub>grav</sub> when E<sub>k</sub> is zero.'},
  {title:'Bouncing lower',ctx:'A ball is dropped onto a hard floor. Each bounce is lower than the one before.',
    q:'Which explains why?',
    options:[{text:'Energy is dissipated during each bounce, so less kinetic energy is transferred to gravitational potential energy after it.',correct:true},
      {text:'The ball’s weight decreases after each bounce.',why:'The mass and so the weight of the ball do not change. It is the energy that decreases.'},
      {text:'Energy is destroyed when the ball hits the floor.',why:'Energy cannot be destroyed. It is dissipated, transferred to thermal energy (and sound) in the ball and the floor.'},
      {text:'The floor does work on the ball, giving it more energy.',why:'If the ball gained energy it would bounce higher. The collision is inelastic: the ball has less kinetic energy after it than before.'}],
    explain:'Energy is dissipated during the bounce (the collision with the floor is inelastic), so the kinetic energy just after it is less, and after the bounce the maximum gravitational potential energy is less.'}
]);

/* ================= 5. POWER AND EFFICIENCY ================= */
quickCheck('power','Which answer is correct?',[
  {title:'SI base units',q:'Which are the SI base units of power?',
    options:[{text:'kg m² s⁻³',correct:true},
      {text:'kg m² s⁻²',why:'Those are the units of energy (the joule). Power is energy per second, so there is another s⁻¹.'},
      {text:'kg m s⁻²',why:'Those are the units of force (the newton).'},
      {text:'kg m s⁻¹',why:'Those are the units of momentum.'}],
    explain:'P = [[W|t]]: the watt is J s⁻¹. A joule is N m = kg m² s⁻², so a watt is kg m² s⁻³.'},
  {title:'How long?',ctx:'A winch of useful power output 4.0 kW lifts a 600 kg load through a vertical height of 12 m at a steady speed.',
    q:'What is the minimum time this takes?',
    options:[{text:'17.7 s',correct:true},
      {text:'1.80 s',why:'The work done is the gain in E<sub>grav</sub>, mgΔh: remember g. 600 × 9.81 × 12 = 70 600 J.'},
      {text:'0.0566 s',why:'That is [[P|W]], upside down. P = [[W|t]], so t = [[W|P]].'},
      {text:'17 700 s',why:'The power must be in watts: 4.0 kW = 4000 W, not 4.0.'}],
    explain:'W = mgΔh = 600 × 9.81 × 12 = 70 630 J. P = [[W|t]], so t = [[70 630|4000]] = 17.7 s.'},
  {title:'Useful and wasted',ctx:'The motor of an electric scooter has a useful power output of 300 W. It wastes 200 W as thermal energy.',
    q:'What is its efficiency?',
    options:[{text:'0.60',correct:true},
      {text:'1.5',why:'An efficiency can never be more than 1. Divide the useful output by the total input, not by the power wasted.'},
      {text:'0.67',why:'That is [[200|300]]. Efficiency = [[useful power output|total power input]], and the total input is 300 + 200 = 500 W.'},
      {text:'0.40',why:'That is the fraction wasted, [[200|500]]. The efficiency is the useful fraction.'}],
    explain:'Total power input = useful + wasted = 300 + 200 = 500 W. Efficiency = [[useful power output|total power input]] = [[300|500]] = 0.60.'},
  {title:'Energy wasted',ctx:'A power station has an efficiency of 0.35. Its useful power output is 700 MW.',
    q:'At what rate does it waste energy?',
    options:[{text:'1300 MW',correct:true},
      {text:'2000 MW',why:'That is the total power input, [[700|0.35]]. The power wasted is the input minus the useful output.'},
      {text:'455 MW',why:'That is 0.65 × 700. The 65% wasted is a fraction of the input (2000 MW), not of the useful output.'},
      {text:'245 MW',why:'That is 0.35 × 700. Efficiency = [[useful output|total input]], so the input is [[700|0.35]], which is larger than 700.'}],
    explain:'Total power input = [[useful power output|efficiency]] = [[700|0.35]] = 2000 MW. Power wasted = 2000 − 700 = 1300 MW.'},
  {title:'The pulling force',ctx:'A tow truck pulls a van 1.2 km along a level road at a steady speed in 4.0 minutes. Its useful power output is 18 kW.',
    q:'What is the force on the van?',
    options:[{text:'3.6 kN',correct:true},
      {text:'60 N',why:'The time must be in seconds: 4.0 minutes = 240 s.'},
      {text:'90 kN',why:'Check the rearrangement: W = Pt and ΔW = FΔs, so F = [[Pt|Δs]], not [[PΔs|t]].'},
      {text:'15 N',why:'Power is the rate of doing work: find the work done first, W = Pt = 18 000 × 240.'}],
    explain:'W = Pt = 18 000 × 240 = 4.32 × 10⁶ J. ΔW = FΔs, so F = [[4.32 × 10⁶|1200]] = 3600 N = 3.6 kN.'}
]);
