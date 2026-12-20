/* ================= Fluids (TODO 6q, 19 Dec 2026): IAL 23–26, in the IAL/IB format =================
   Built by tools/fluids-ial/build.py into fluids-ial.html (LV 'ial'). Edit the source, never the built page. IAL only: IB A.2 is not
   in Alex's IB order (tools/handoffs/ial-workouts.md, Unit 1), so there is no IB twin.
   Format (tools/handoffs/ial-workouts.md, Alex 6 Dec 2026): Calculations (one question on screen per equation, Next question cycles
   through its kinds), then three multiple-choice tabs. No animation tab: the handoff's frames are viscosity.html (CP2's animation)
   and density.html (IGCSE CP 5.3's), and a workout never frames a practical's animation (CLAUDE.md, "Core practicals"), so the
   falling ball is reached through the CP2 link on the tab row. Upthrust has no animation (the handoff's "Gaps found while planning").
   Which three MC kinds: counted in the IAL Past Paper Index (19 Dec 2026; 57 MCQs on spec 23–26 across WPH11, WPH01, 6PH01, 8PH0/01,
   8PH0/02 and 9PH0/02): Stokes' law and viscosity (its conditions, laminar and turbulent flow, temperature, what changes the terminal
   velocity or the fall time), about 22; the forces on an object in a fluid (the free-body diagram, which equation for a rising bubble or
   a sinking stone, a resultant from a diagram), about 16; upthrust (an expression, a newtonmeter reading, floating, a hot-air balloon),
   about 12; density on its own, about 7 (left to Calculations). The written questions add, again and again, "deduce whether Stokes' law
   applies" (WPH11 Jan 2020 Q12(b) R, Jan 2021 Q18(c)(ii) R, Jun 2022 Q19(b)(ii) R, Jun 2023 Q16(b)(ii) R, Jun 2024 Q14(b) R, Oct 2024
   Q19(a)(ii) R), the temperature effect (Jan 2022 Q17(c) R, Oct 2022 Q17(b) R, Oct 2023 Q18(b)(iii) R, Jun 2024 Q14(c) R), and the
   meaning of laminar flow (Oct 2021 Q17(a)(i) R). So: Upthrust, Forces in a Fluid and Viscosity.
   Question kinds modelled on (scenario, numbers and wording changed; nothing copied; R = reserved, for the kind only):
   Upthrust: 8PH0/02 Jun 2024 Q7, WPH01 Specimen Q6, 9PH0/02 Jun 2019 Q8 (an expression for the upthrust on a sphere); WPH01 Jan 2017 Q7
   (a newtonmeter reading in water); WPH11 Jun 2019 Q3 (the force to push a half-submerged sphere under); 6PH01 Jun 2013 Q7 (a hot-air
   balloon heated: which row); WPH01 Oct 2016 Q17(a)(ii), WPH11 Jun 2024 Q12(b) R (lower in less dense water); WPH11 Jun 2022 Q15 R,
   Jan 2026 A Q15 R (a Galilean thermometer bulb as the liquid warms).
   Forces in a Fluid: 6PH01 Jun 2014 Q7, 8PH0/01 Jun 2017 Q3 (the free-body diagram at terminal velocity); 6PH01 Jan 2012 Q9, Jun 2017
   Q2, 8PH0/02 Jun 2016 Q4 (the equation for a bubble rising at constant speed); WPH01 Jun 2017 Q4, WPH11 Jun 2022 Q2 R (a stone
   accelerating down through water); WPH11 Jan 2025 Q9 R (the drag from a free-body diagram with an upward acceleration); WPH11 Jan 2020
   Q10 R (why the gradient of the v–t graph decreases); 8PH0/01 Jun 2025 Q1 (the resultant force on a ball falling from rest).
   Viscosity: WPH11 Jun 2024 Q3 R, Oct 2021 Q9 R, Oct 2022 Q3 R (Stokes' law conditions: which row); WPH01 Jan 2018 Q5, 6PH01 Jun 2017
   Q8 (laminar flow); WPH11 Oct 2025 Q4 R, Jun 2023 Q9 R (temperature: which row); WPH01 Oct 2018 Q6 (a sphere of volume 8V at the same
   speed); the deduce-whether-Stokes'-law-applies parts above (as a choose-the-conclusion question); 6PH01 Jun 2012 Q17(c), WPH01 Oct
   2018 Q16(a) (why larger particles or raindrops fall faster).
   Calculations: WPH11 Jun 2025 Q18(a) R, 9PH0/02 Jun 2025 Q19(a) (a mass from a density and a volume, a sphere's mass); WPH11 Jan 2024
   Q8 R, Jun 2021 Q2 R, Jun 2026 Q9 R (a cube's side, a density from a weight, a wire's diameter); WPH11 Jun 2021 Q13(a) R, 6PH01 Jun
   2011 Q16(c) (an upthrust; the water displaced by a floating boat); WPH11 Oct 2022 Q14(a) R (the resultant force on a released
   balloon), WPH01 Jan 2014 Q18(c) (the fraction of an iceberg under water), WPH01 Jan 2017 Q7 (a newtonmeter reading in water); WPH11
   Jan 2023 Q12(b) R, Jan 2026 Q15(b) R, Oct 2022 Q17(a)(ii) R, WPH01 Jan 2015 Q18 (Stokes' law rearranged: a viscosity, a speed);
   WPH11 Jan 2025 Q20(b)(i) R, Jun 2025 Q16(b) R (the speed from a distance and a time first); WPH11 Oct 2019 Q15(b)(ii), Jan 2026 Q15(c)
   R, Jan 2023 Q18(a)(i) R (the drag at terminal velocity, W − U); WPH11 Oct 2021 Q17(b)(iii) R, Oct 2025 Q17(b)(i) R, 8PH0/02 Jun 2023
   Q14(a)(ii), 9PH0/03 Jun 2025 Q8(a) (a terminal velocity or a viscosity from weight = upthrust + viscous drag; a rising bubble).
   Feedback worded from the mark schemes: WPH11 Oct 2021 (Q17(a)(i): "the layers of fluid flow past each other without mixing", "velocity
   at a fixed point remains constant"; Q17(b)(ii): "use of upthrust = weight of fluid displaced"); WPH11 Jun 2024 (Q3: "small, spherical,
   laminar"; Q12(b): "upthrust is equal to the weight of water displaced", "a greater volume of water must be displaced"; Q14(a): "the
   weight of the grain is equal to the sum of the drag and upthrust"; Q14(c): "as temperature increases, viscosity decreases", "so terminal
   velocity increases"); WPH11 Jan 2020 (Q10: "the upthrust depends on the density of the fluid and the volume of the sphere, neither of
   which changes"; Q12(a): "laminar/non-turbulent flow"); WPH11 Oct 2022 (Q14(b): "upthrust is greater than weight", "eventually upthrust
   = weight + drag"; Q17(b): "viscosity increases (with lower temperature) so drag force increases (for given velocity)"); WPH11 Jun 2022
   (Q2: "the upthrust is constant and the viscous drag is increasing"; Q15: "when upthrust equals/exceeds weight of bulb, bulb floats";
   Q19(b)(ii): "comparison of F with W − U"; Q19(c): "W proportional to r³ but D proportional to r"); WPH11 Oct 2019 (Q15(a)(ii): "terminal
   velocity is proportional to r²"); WPH11 Oct 2023 (Q18(b)(iii): "at higher temperature the viscosity will be less", "drag force (at
   terminal velocity) is unchanged", "terminal velocity is greater"); WPH11 Jan 2022 (Q15(a): "there is an upthrust which is equal to the
   weight of water displaced").
   g = 9.81 N kg⁻¹. Equations as on the IAL formula sheet: ρ = m/V, F = 6πηrv; upthrust = weight of fluid displaced (spec 24); the
   volume of a sphere is given in the Data line, as the papers give it. */
const LV='%%LV%%';
const G=9.81;

/* ---- numbers: s significant figures, written out (copied from tools/energy-ial/content.js) ---- */
const mo_r=(x,s)=>+(x*(1+1e-12)).toPrecision(s||3);
const mo_f=(x,s)=>{s=s||3;const v=mo_r(x,s);if(v===0)return '0';const e=Math.floor(Math.log10(Math.abs(v))+1e-9);
  const t=v.toFixed(Math.max(0,s-1-e)),q=t.split('.');if(q[0].length>4)q[0]=q[0].replace(/\B(?=(\d{3})+(?!\d))/g,' ');return q.join('.');};
const SUP={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
const sf=(x,s)=>{const e=Math.floor(Math.log10(Math.abs(mo_r(x,s||3)))+1e-9),m=mo_f(x/Math.pow(10,e),s||3);return m+' × 10'+String(e).split('').map(c=>SUP[c]).join('');};
// a value for working (4 s.f.) or an answer (3 s.f.): standard form from 10⁵ up and below 10⁻³, as the papers write it
const big=x=>Math.abs(x)>=1e5||(x!==0&&Math.abs(x)<1e-3);
const W4=x=>big(x)?sf(x,4):mo_f(x,4),W3=x=>big(x)?sf(x,3):mo_f(x,3),N=x=>big(x)?sf(x,2):calcNum(x);
const sphV=r=>4/3*Math.PI*r*r*r;
const sketchQs=panel=>{const host=document.getElementById('panel-'+panel);if(!host)return;
  const run=()=>$$('.qc-item',host).forEach(b=>{if(b.querySelector('.pred-opt svg'))b.classList.add('qc-sketch');});
  run();new MutationObserver(run).observe(host,{childList:true,subtree:true});};
const vdSvg=(inner,w,h)=>'<svg class="vd" viewBox="0,0,'+(w||150)+','+(h||100)+'" aria-hidden="true">'+inner+'</svg>';
const vtxt=(x,y,t,a)=>'<text class="vd-t" x="'+x+'" y="'+y+'" text-anchor="'+(a||'middle')+'">'+t+'</text>';
const SUB=t=>'<tspan font-size="0.8em" dy="3">'+t+'</tspan>';
// a sketch graph: axes with the origin at (22, 80), a line or curve, and the axis labels
const gsk=(path,xl,yl)=>vdSvg('<path d="M22,6V80H144" fill="none" stroke="var(--ink-soft)" stroke-width="1.5"/>'+
  '<path d="'+path+'" fill="none" stroke="var(--accent)" stroke-width="2.4" stroke-linecap="round"/>'+
  vtxt(144,96,xl,'end')+vtxt(26,12,yl,'start')+vtxt(14,92,'0'),150,100);
// a free-body diagram: a sphere at (75, 50) with vertical arrows. a = [[label, length, 'u' or 'd', x offset], …]
const fbd=a=>('<svg class="vd" viewBox="35,2,80,96" aria-hidden="true"><circle cx="75" cy="50" r="12" fill="var(--panel)" stroke="var(--ink-soft)" stroke-width="1.6"/>'+
  a.map(([l,n,d,dx])=>{const x=75+(dx||0),y0=d==='u'?38:62,y1=d==='u'?y0-n:y0+n,s=d==='u'?1:-1;
    return '<path d="M'+x+','+y0+'V'+(y1+s*6)+'" stroke="var(--accent)" stroke-width="2.2"/><path d="M'+x+','+y1+'L'+(x-4.5)+','+(y1+s*8)+'H'+(x+4.5)+'Z" fill="var(--accent)"/>'+
      vtxt(x+(dx<0?-8:dx>0?8:10),d==='u'?y1+8:y1-2,l,dx<0?'end':'start');}).join('')+'</svg>');

/* ================= 1. CALCULATIONS: one question on screen per card, Next question cycles its kinds ================= */
// Density, ρ = m/V. The first kind: a mass or a volume rearranged. The second: two steps (a sphere's volume first, a cube's side,
// a density from a weight, or a wire's diameter).
const de_q1=rnd=>{
  const P=calcPick(rnd,[['A block of ice for an ice sculpture has a volume of 2.4 m³. Ice has a density of 920 kg m⁻³. The mass of the block is','m',920,2.4,'2.4 m³'],
    ['A diver’s air cylinder holds 0.012 m³ of compressed air of density 240 kg m⁻³. The mass of the air is','m',240,0.012,'0.012 m³'],
    ['A rocket stage carries 7.2 × 10⁴ kg of liquid oxygen, of density 1140 kg m⁻³. The volume of the liquid oxygen is','V',1140,7.2e4,'7.2 × 10⁴ kg'],
    ['A gold bar has a mass of 12.4 kg. Gold has a density of 1.93 × 10⁴ kg m⁻³. The volume of the bar is','V',1.93e4,12.4,'12.4 kg']]);
  const r=P[2],k=P[3];
  if(P[1]==='m'){const m=mo_r(r*k);
    return {q:P[0],unit:'kg',answer:m,hints:['Substitute into ρ = [[m|V]], then rearrange for m.'],
      working:'ρ = '+N(r)+' kg m⁻³<br>V = '+P[4]+'||ρ = [[m|V]]<br>'+N(r)+' = [[m|'+N(k)+']]<br>m = '+N(r)+' × '+N(k)+'<br>m = '+W3(m)+' kg'};}
  const V=mo_r(k/r);
  return {q:P[0],unit:'m³',answer:V,hints:['Substitute into ρ = [[m|V]], then rearrange for V.'],
    working:'ρ = '+N(r)+' kg m⁻³<br>m = '+P[4]+'||ρ = [[m|V]]<br>'+N(r)+' = [['+N(k)+'|V]]<br>V = [['+N(k)+'|'+N(r)+']]<br>V = '+W3(V)+' m³'};};
const de_q2=rnd=>{
  const k=calcPick(rnd,['sphere','cube','weight','wire']);
  if(k==='sphere'){const P=calcPick(rnd,[['A steel ball bearing has a radius of 2.5 mm. Steel has a density of 7800 kg m⁻³. The mass of the ball bearing is',2.5,7800],
      ['A glass marble has a radius of 8.0 mm. The glass has a density of 2500 kg m⁻³. The mass of the marble is',8.0,2500]]);
    const r=P[1]/1000,rho=P[2],V=sphV(r),m=mo_r(rho*V);
    return {q:P[0],unit:'kg',answer:m,hints:['Change the radius to metres, then find the volume of the sphere, V = [[4|3]]πr³.','Then ρ = [[m|V]], rearranged for m.'],
      working:'r = '+P[1]+' mm = '+N(r)+' m<br>ρ = '+N(rho)+' kg m⁻³||V = [[4|3]]πr³<br>V = [[4|3]] × π × ('+N(r)+')³<br>V = '+W4(V)+' m³<br>ρ = [[m|V]]<br>'+N(rho)+' = [[m|'+W4(V)+']]<br>m = '+N(rho)+' × '+W4(V)+'<br>m = '+W3(m)+' kg'};}
  if(k==='cube'){const P=calcPick(rnd,[['A solid aluminium cube has a weight of 26 N. Aluminium has a density of 2700 kg m⁻³. The length of each side of the cube is',26,2700],
      ['A solid copper cube has a weight of 4.5 N. Copper has a density of 8960 kg m⁻³. The length of each side of the cube is',4.5,8960]]);
    const W=P[1],rho=P[2],m=W/G,V=m/rho,s=mo_r(Math.cbrt(V));
    return {q:P[0],unit:'m',answer:s,hints:['Find the mass from the weight first: W = mg.','Then the volume from ρ = [[m|V]]. The side is the cube root of the volume.'],
      working:'W = '+N(W)+' N<br>ρ = '+N(rho)+' kg m⁻³||W = mg<br>'+N(W)+' = 9.81m<br>m = [['+N(W)+'|9.81]]<br>m = '+W4(m)+' kg<br>ρ = [[m|V]]<br>'+N(rho)+' = [['+W4(m)+'|V]]<br>V = [['+W4(m)+'|'+N(rho)+']]<br>V = '+W4(V)+' m³<br>side = ∛'+W4(V)+'<br>side = '+W3(s)+' m'};}
  if(k==='weight'){const P=calcPick(rnd,[['A rock sample brought back from Mars has a weight on Earth of 4.2 N and a volume of 1.5 × 10⁻⁴ m³. The density of the rock is',4.2,1.5e-4],
      ['A metal part for a robot arm has a weight of 0.85 N and a volume of 1.2 × 10⁻⁵ m³. The density of the metal is',0.85,1.2e-5]]);
    const W=P[1],V=P[2],m=W/G,rho=mo_r(m/V);
    return {q:P[0],unit:'kg m⁻³',answer:rho,hints:['ρ = [[m|V]] needs the mass, not the weight: W = mg.'],
      working:'W = '+N(W)+' N<br>V = '+N(V)+' m³||W = mg<br>'+N(W)+' = 9.81m<br>m = [['+N(W)+'|9.81]]<br>m = '+W4(m)+' kg<br>ρ = [[m|V]]<br>ρ = [['+W4(m)+'|'+N(V)+']]<br>ρ = '+W3(rho)+' kg m⁻³'};}
  const P=calcPick(rnd,[['A 25 m length of copper wire has a mass of 0.56 kg. Copper has a density of 8960 kg m⁻³. The diameter of the wire is',25,0.56,8960],
    ['A 40 m reel of steel wire has a mass of 0.18 kg. Steel has a density of 7800 kg m⁻³. The diameter of the wire is',40,0.18,7800]]);
  const L=P[1],m=P[2],rho=P[3],V=m/rho,A=V/L,d=mo_r(Math.sqrt(4*A/Math.PI));
  return {q:P[0],unit:'m',answer:d,hints:['Find the volume of the wire from ρ = [[m|V]].','The wire is a cylinder: V = AL, so A = [[V|L]]. Then A = [[πd²|4]], rearranged for d.'],
    working:'L = '+N(L)+' m<br>m = '+N(m)+' kg<br>ρ = '+N(rho)+' kg m⁻³||ρ = [[m|V]]<br>V = [['+N(m)+'|'+N(rho)+']]<br>V = '+W4(V)+' m³<br>A = [[V|L]]<br>A = [['+W4(V)+'|'+N(L)+']]<br>A = '+W4(A)+' m²<br>A = [[πd²|4]]<br>d² = [[4 × '+W4(A)+'|π]]<br>d = '+W3(d)+' m'};};

// Upthrust = weight of fluid displaced = ρVg. The first kind: an upthrust, or a volume rearranged (a floating object displaces its own
// weight of fluid). The second: two steps (the resultant force on a released balloon, the fraction of an iceberg under the water, a
// newtonmeter reading in water).
const up_q1=rnd=>{
  const P=calcPick(rnd,[['A submarine of volume 2600 m³ is fully submerged in seawater of density 1030 kg m⁻³. The upthrust on the submarine is','U',2600,1030],
    ['An underwater robot is fully submerged in seawater of density 1030 kg m⁻³. The upthrust on it is 1.8 kN. The volume of the robot is','V',1800,1030,'1.8 kN = 1800 N'],
    ['A model boat of mass 0.45 kg floats at rest in fresh water of density 1000 kg m⁻³. The volume of water it displaces is','F',0.45,1000],
    ['A floating buoy of mass 120 kg floats at rest in seawater of density 1025 kg m⁻³. The volume of seawater it displaces is','F',120,1025]]);
  const a=P[2],rho=P[3];
  if(P[1]==='U'){const U=mo_r(rho*a*G);
    return {q:P[0],unit:'N',answer:U,hints:['The upthrust equals the weight of the fluid displaced. A fully submerged object displaces its own volume of fluid.','Mass of fluid displaced = ρV, so upthrust = ρVg.'],
      working:'V = '+N(a)+' m³<br>ρ = '+N(rho)+' kg m⁻³||mass of seawater displaced = ρV<br>mass = '+N(rho)+' × '+N(a)+'<br>mass = '+W4(rho*a)+' kg<br>upthrust = weight of fluid displaced<br>U = '+W4(rho*a)+' × 9.81<br>U = '+W3(U)+' N'};}
  if(P[1]==='V'){const V=mo_r(a/(rho*G));
    return {q:P[0],unit:'m³',answer:V,hints:['The upthrust equals the weight of the seawater displaced: U = ρVg.','Change kN to N, then rearrange for V.'],
      working:'U = '+P[4]+'<br>ρ = '+N(rho)+' kg m⁻³||upthrust = weight of fluid displaced<br>U = ρVg<br>'+N(a)+' = '+N(rho)+' × V × 9.81<br>'+N(a)+' = '+W4(rho*G)+'V<br>V = [['+N(a)+'|'+W4(rho*G)+']]<br>V = '+W3(V)+' m³'};}
  const V=mo_r(a/rho);
  return {q:P[0],unit:'m³',answer:V,hints:['It floats at rest, so the upthrust equals its weight.','The upthrust is the weight of the water displaced: ρVg = mg, so g cancels.'],
    working:'m = '+N(a)+' kg<br>ρ = '+N(rho)+' kg m⁻³||upthrust = weight<br>ρVg = mg<br>ρV = m<br>'+N(rho)+'V = '+N(a)+'<br>V = [['+N(a)+'|'+N(rho)+']]<br>V = '+W3(V)+' m³'};};
const up_q2=rnd=>{
  const k=calcPick(rnd,['balloon','ice','meter']);
  if(k==='balloon'){const P=calcPick(rnd,[['A party balloon filled with helium has a volume of 0.012 m³ and a total mass of 4.5 g. It is released in air of density 1.20 kg m⁻³. The resultant force on it just after it is released is',0.012,0.0045,'4.5 g = 0.0045 kg'],
      ['A small weather balloon has a volume of 0.80 m³ and a total mass of 0.62 kg, payload included. It is released in air of density 1.20 kg m⁻³. The resultant force on it just after it is released is',0.80,0.62,'0.62 kg']]);
    const V=P[1],m=P[2],U=1.2*V*G,W=m*G,R=mo_r(U-W);
    return {q:P[0],unit:'N',answer:R,hints:['Just after release there is no drag: the resultant force = upthrust − weight.','Upthrust = weight of air displaced = ρVg.'],
      working:'V = '+N(V)+' m³<br>m = '+P[3]+'<br>ρ = 1.20 kg m⁻³||U = ρVg<br>U = 1.20 × '+N(V)+' × 9.81<br>U = '+W4(U)+' N<br>W = mg<br>W = '+N(m)+' × 9.81<br>W = '+W4(W)+' N<br>ΣF = U − W<br>ΣF = '+W4(U)+' − '+W4(W)+'<br>ΣF = '+W3(R)+' N'};}
  if(k==='ice'){const P=calcPick(rnd,[['An iceberg of density 917 kg m⁻³ floats in seawater of density 1025 kg m⁻³. The fraction of its volume below the surface, as a decimal, is',917,1025],
      ['A block of wood of density 650 kg m⁻³ floats in fresh water of density 1000 kg m⁻³. The fraction of its volume below the surface, as a decimal, is',650,1000]]);
    const ri=P[1],rw=P[2],f=mo_r(ri/rw);
    return {q:P[0],unit:'',answer:f,hints:['It floats, so the upthrust (the weight of the water displaced) equals its weight.','Call its whole volume V and the volume under water V<sub>s</sub>: ρ<sub>water</sub>V<sub>s</sub>g = ρ<sub>object</sub>Vg.'],
      working:'ρ<sub>object</sub> = '+ri+' kg m⁻³<br>ρ<sub>water</sub> = '+rw+' kg m⁻³||upthrust = weight<br>ρ<sub>water</sub>V<sub>s</sub>g = ρ<sub>object</sub>Vg<br>'+rw+'V<sub>s</sub> = '+ri+'V<br>[[V<sub>s</sub>|V]] = [['+ri+'|'+rw+']]<br>[[V<sub>s</sub>|V]] = '+W3(f)};}
  const P=calcPick(rnd,[['A stone hangs from a newtonmeter, which reads 6.0 N in air. The stone has a volume of 2.2 × 10⁻⁴ m³. When it is lowered until it is fully under water (density 1000 kg m⁻³), the newtonmeter reads',6.0,2.2e-4,1000],
    ['A metal sample hangs from a newtonmeter, which reads 3.4 N in air. Its volume is 4.0 × 10⁻⁵ m³. When it is fully immersed in oil of density 880 kg m⁻³, the newtonmeter reads',3.4,4.0e-5,880]]);
  const W=P[1],V=P[2],rho=P[3],U=rho*V*G,T=mo_r(W-U);
  return {q:P[0],unit:'N',answer:T,hints:['In the liquid there is an upthrust, so the newtonmeter has to hold up less: reading = weight − upthrust.','Upthrust = weight of liquid displaced = ρVg.'],
    working:'W = '+N(W)+' N<br>V = '+N(V)+' m³<br>ρ = '+N(rho)+' kg m⁻³||U = ρVg<br>U = '+N(rho)+' × '+N(V)+' × 9.81<br>U = '+W4(U)+' N<br>reading = W − U<br>reading = '+N(W)+' − '+W4(U)+'<br>reading = '+W3(T)+' N'};};

// Stokes' law, F = 6πηrv. The first kind: a viscosity or a speed rearranged. The second: two steps (the speed from a distance and a
// time, the radius from a diameter in mm).
const st_q1=rnd=>{
  const P=calcPick(rnd,[['A ball bearing of radius 1.5 mm moves through glycerol at 0.042 m s⁻¹. The viscous drag on it is 1.7 × 10⁻³ N. The viscosity of the glycerol is','eta',1.7e-3,1.5e-3,0.042,'1.7 × 10⁻³ N','1.5 mm = 1.5 × 10⁻³ m'],
    ['A small plastic sphere of radius 4.0 mm is pulled through honey at 0.020 m s⁻¹. The viscous drag on it is 1.5 × 10⁻² N. The viscosity of the honey is','eta',1.5e-2,4.0e-3,0.020,'1.5 × 10⁻² N','4.0 mm = 4.0 × 10⁻³ m'],
    ['An oil drop of radius 1.2 × 10⁻⁶ m falls through air of viscosity 1.8 × 10⁻⁵ Pa s. The viscous drag on it is 4.0 × 10⁻¹⁴ N. Its speed is','v',4.0e-14,1.2e-6,1.8e-5,'4.0 × 10⁻¹⁴ N','1.2 × 10⁻⁶ m'],
    ['A grain of sand of radius 0.10 mm sinks through water of viscosity 1.0 × 10⁻³ Pa s. The viscous drag on it is 2.0 × 10⁻⁸ N. Its speed is','v',2.0e-8,1.0e-4,1.0e-3,'2.0 × 10⁻⁸ N','0.10 mm = 1.0 × 10⁻⁴ m']]);
  const F=P[2],r=P[3],c=P[4];
  if(P[1]==='eta'){const k=6*Math.PI*r*c,eta=mo_r(F/k);
    return {q:P[0],unit:'Pa s',answer:eta,hints:['Change the radius to metres, substitute into F = 6πηrv, then rearrange for η.'],
      working:'F = '+P[5]+'<br>r = '+P[6]+'<br>v = '+N(c)+' m s⁻¹||F = 6πηrv<br>'+N(F)+' = 6 × π × η × '+N(r)+' × '+N(c)+'<br>'+N(F)+' = '+W4(k)+'η<br>η = [['+N(F)+'|'+W4(k)+']]<br>η = '+W3(eta)+' Pa s'};}
  const k=6*Math.PI*c*r,v=mo_r(F/k);
  return {q:P[0],unit:'m s⁻¹',answer:v,hints:['Substitute into F = 6πηrv, then rearrange for v.'],
    working:'F = '+P[5]+'<br>r = '+P[6]+'<br>η = '+N(c)+' Pa s||F = 6πηrv<br>'+N(F)+' = 6 × π × '+N(c)+' × '+N(r)+' × v<br>'+N(F)+' = '+W4(k)+'v<br>v = [['+N(F)+'|'+W4(k)+']]<br>v = '+W3(v)+' m s⁻¹'};};
const st_q2=rnd=>{
  const P=calcPick(rnd,[['A ball bearing of diameter 4.0 mm falls at terminal velocity through oil of viscosity 0.92 Pa s. It falls 0.45 m in 7.3 s. The viscous drag on it is','F',4.0,0.45,7.3,0.92],
    ['A steel sphere of diameter 3.0 mm falls at terminal velocity through syrup of viscosity 2.4 Pa s. It falls 0.30 m in 12.5 s. The viscous drag on it is','F',3.0,0.30,12.5,2.4],
    ['A ball bearing of diameter 2.0 mm falls at terminal velocity through washing-up liquid. It falls 0.20 m in 4.0 s, and the viscous drag on it is 3.0 × 10⁻⁴ N. The viscosity of the liquid is','eta',2.0,0.20,4.0,3.0e-4]]);
  const d=P[2],r=d/2000,s=P[3],t=P[4],v=s/t;
  if(P[1]==='F'){const eta=P[5],F=mo_r(6*Math.PI*eta*r*v);
    return {q:P[0],unit:'N',answer:F,hints:['At terminal velocity the speed is constant: v = [[distance|time]].','Stokes’ law uses the radius, half the diameter, in metres.'],
      working:'d = '+d+' mm, so r = '+N(r)+' m<br>s = '+N(s)+' m<br>t = '+N(t)+' s<br>η = '+N(eta)+' Pa s||v = [[s|t]]<br>v = [['+N(s)+'|'+N(t)+']]<br>v = '+W4(v)+' m s⁻¹<br>F = 6πηrv<br>F = 6 × π × '+N(eta)+' × '+N(r)+' × '+W4(v)+'<br>F = '+W3(F)+' N'};}
  const F=P[5],k=6*Math.PI*r*v,eta=mo_r(F/k);
  return {q:P[0],unit:'Pa s',answer:eta,hints:['At terminal velocity the speed is constant: v = [[distance|time]].','Stokes’ law uses the radius, half the diameter, in metres. Then rearrange for η.'],
    working:'d = '+d+' mm, so r = '+N(r)+' m<br>s = '+N(s)+' m<br>t = '+N(t)+' s<br>F = '+N(F)+' N||v = [[s|t]]<br>v = [['+N(s)+'|'+N(t)+']]<br>v = '+W4(v)+' m s⁻¹<br>F = 6πηrv<br>'+N(F)+' = 6 × π × η × '+N(r)+' × '+W4(v)+'<br>'+N(F)+' = '+W4(k)+'η<br>η = [['+N(F)+'|'+W4(k)+']]<br>η = '+W3(eta)+' Pa s'};};

// Terminal velocity: weight = upthrust + viscous drag. The first kind: the drag at terminal velocity (W − U), or the drag on a rising
// bubble (= U, its weight ignored). The second: a viscosity or a terminal velocity through Stokes' law.
const tv_q1=rnd=>{
  const P=calcPick(rnd,[['A glass marble of radius 6.0 mm sinks through glycerol at its terminal velocity. Glass has a density of 2500 kg m⁻³ and glycerol 1260 kg m⁻³. The viscous drag on the marble is','sink',6.0,2500,1260,'glycerol'],
    ['A steel ball bearing of radius 2.0 mm falls through oil at its terminal velocity. Steel has a density of 7800 kg m⁻³ and the oil 890 kg m⁻³. The viscous drag on the ball bearing is','sink',2.0,7800,890,'oil'],
    ['An air bubble of radius 1.5 mm rises through water (density 1000 kg m⁻³) at its terminal velocity. Ignoring the weight of the air, the viscous drag on the bubble is','rise',1.5,0,1000,'water']]);
  const r=P[2]/1000,rs=P[3],rf=P[4],V=sphV(r),U=rf*V*G;
  if(P[1]==='rise'){const D=mo_r(U);
    return {q:P[0],unit:'N',answer:D,hints:['At terminal velocity the forces are balanced. The bubble rises, so the drag acts downwards: upthrust = weight + drag.','With the weight of the air ignored, drag = upthrust = weight of water displaced.'],
      working:'r = '+P[2]+' mm = '+N(r)+' m<br>ρ = '+rf+' kg m⁻³||V = [[4|3]]πr³<br>V = '+W4(V)+' m³<br>U = ρVg<br>U = '+rf+' × '+W4(V)+' × 9.81<br>U = '+W4(U)+' N<br>U = W + D, W ≈ 0<br>D = '+W3(D)+' N'};}
  const W=rs*V*G,D=mo_r(W-U);
  return {q:P[0],unit:'N',answer:D,hints:['At terminal velocity the forces are balanced: weight = upthrust + viscous drag.','The sphere and the '+P[5]+' it displaces have the same volume, V = [[4|3]]πr³: W = ρ<sub>sphere</sub>Vg and U = ρ<sub>'+P[5]+'</sub>Vg.'],
    working:'r = '+P[2]+' mm = '+N(r)+' m<br>ρ<sub>sphere</sub> = '+rs+' kg m⁻³<br>ρ<sub>'+P[5]+'</sub> = '+rf+' kg m⁻³||V = [[4|3]]πr³<br>V = '+W4(V)+' m³<br>W = '+rs+' × '+W4(V)+' × 9.81<br>W = '+W4(W)+' N<br>U = '+rf+' × '+W4(V)+' × 9.81<br>U = '+W4(U)+' N<br>W = U + D<br>D = '+W4(W)+' − '+W4(U)+'<br>D = '+W3(D)+' N'};};
const tv_q2=rnd=>{
  const P=calcPick(rnd,[['A steel ball bearing of radius 1.5 mm falls through oil at a terminal velocity of 3.2 cm s⁻¹. Steel has a density of 7800 kg m⁻³ and the oil 890 kg m⁻³. The viscosity of the oil is','eta',1.5,7800,890,0.032,'3.2 cm s⁻¹ = 0.032 m s⁻¹'],
    ['A water droplet of radius 0.50 mm sinks through oil of viscosity 0.080 Pa s. Water has a density of 1000 kg m⁻³ and the oil 900 kg m⁻³. The terminal velocity of the droplet is','v',0.50,1000,900,0.080],
    ['An air bubble of radius 0.40 mm rises through melted chocolate of density 1300 kg m⁻³ and viscosity 18 Pa s. Ignoring the weight of the air, the terminal velocity of the bubble is','bubble',0.40,0,1300,18]]);
  const r=P[2]/1000,rs=P[3],rf=P[4],V=sphV(r),W=rs*V*G,U=rf*V*G,D=Math.abs(W-U);
  if(P[1]==='eta'){const v=P[5],k=6*Math.PI*r*v,eta=mo_r(D/k);
    return {q:P[0],unit:'Pa s',answer:eta,hints:['At terminal velocity, weight = upthrust + viscous drag, so the drag = W − U.','Then Stokes’ law, F = 6πηrv, rearranged for η. Use metres and m s⁻¹.'],
      working:'r = '+N(r)+' m<br>v = '+P[6]+'<br>ρ<sub>steel</sub> = '+rs+', ρ<sub>oil</sub> = '+rf+' kg m⁻³||V = [[4|3]]πr³ = '+W4(V)+' m³<br>W = '+rs+' × '+W4(V)+' × 9.81 = '+W4(W)+' N<br>U = '+rf+' × '+W4(V)+' × 9.81 = '+W4(U)+' N<br>F = W − U = '+W4(D)+' N<br>F = 6πηrv<br>'+W4(D)+' = 6 × π × η × '+N(r)+' × '+N(v)+'<br>'+W4(D)+' = '+W4(k)+'η<br>η = [['+W4(D)+'|'+W4(k)+']]<br>η = '+W3(eta)+' Pa s'};}
  const eta=P[5],k=6*Math.PI*eta*r;
  if(P[1]==='bubble'){const v=mo_r(U/k);
    return {q:P[0],unit:'m s⁻¹',answer:v,hints:['At terminal velocity, upthrust = weight + drag. With the weight of the air ignored, the drag equals the upthrust.','Then Stokes’ law, F = 6πηrv, rearranged for v.'],
      working:'r = '+N(r)+' m<br>ρ = '+rf+' kg m⁻³<br>η = '+N(eta)+' Pa s||V = [[4|3]]πr³ = '+W4(V)+' m³<br>U = '+rf+' × '+W4(V)+' × 9.81 = '+W4(U)+' N<br>F = U<br>F = 6πηrv<br>'+W4(U)+' = 6 × π × '+N(eta)+' × '+N(r)+' × v<br>'+W4(U)+' = '+W4(k)+'v<br>v = [['+W4(U)+'|'+W4(k)+']]<br>v = '+W3(v)+' m s⁻¹'};}
  const v=mo_r(D/k);
  return {q:P[0],unit:'m s⁻¹',answer:v,hints:['At terminal velocity, weight = upthrust + viscous drag, so the drag = W − U.','Then Stokes’ law, F = 6πηrv, rearranged for v.'],
    working:'r = '+N(r)+' m<br>ρ<sub>water</sub> = '+rs+', ρ<sub>oil</sub> = '+rf+' kg m⁻³<br>η = '+N(eta)+' Pa s||V = [[4|3]]πr³ = '+W4(V)+' m³<br>W = '+rs+' × '+W4(V)+' × 9.81 = '+W4(W)+' N<br>U = '+rf+' × '+W4(V)+' × 9.81 = '+W4(U)+' N<br>F = W − U = '+W4(D)+' N<br>F = 6πηrv<br>'+W4(D)+' = 6 × π × '+N(eta)+' × '+N(r)+' × v<br>'+W4(D)+' = '+W4(k)+'v<br>v = [['+W4(D)+'|'+W4(k)+']]<br>v = '+W3(v)+' m s⁻¹'};};

{
  $('#panel-calc .acts').insertAdjacentHTML('beforebegin','<p class="consts">'+FR('<b>Data:</b> g = 9.81 N kg⁻¹. Volume of a sphere V = [[4|3]]πr³.<br>Give answers to 3 s.f., and fractions as decimals.')+'</p>');
  calcAct('calc','Density','',Object.assign([calcFix(de_q1,1)],{cycle:[de_q1,de_q2]}),null,'ρ = [[m|V]]');
  calcAct('calc','Upthrust','',Object.assign([calcFix(up_q1,2)],{cycle:[up_q1,up_q2]}),null,'upthrust = weight of fluid displaced');
  calcAct('calc','Stokes’ law','',Object.assign([calcFix(st_q1,3)],{cycle:[st_q1,st_q2]}),null,'F = 6πηrv');
  calcAct('calc','Terminal velocity in a fluid','',Object.assign([calcFix(tv_q1,4)],{cycle:[tv_q1,tv_q2]}),null,'weight = upthrust + viscous drag, with F = 6πηrv');
  for(let i=2;i>0;i--)pairActs('calc',0,1);   // each pair leaves the next two cards first
}

/* ================= 2. UPTHRUST (and density) ================= */
quickCheck('upthrust','Which answer is correct?',[
  {title:'An expression for upthrust',ctx:'A solid sphere of radius r and density ρ<sub>s</sub> is held completely under the surface of a liquid of density ρ<sub>l</sub>.',
    q:'Which expression gives the upthrust on the sphere?',
    options:[{text:'[[4|3]]πr³ρ<sub>l</sub>g',correct:true},
      {text:'[[4|3]]πr³ρ<sub>l</sub>',why:'That is the mass of the liquid displaced. The upthrust is a force, the weight of the liquid displaced, so multiply by g.'},
      {text:'[[4|3]]πr³ρ<sub>s</sub>g',why:'That is the weight of the sphere. The upthrust is the weight of the liquid displaced, so it uses the density of the liquid.'},
      {text:'4πr²ρ<sub>l</sub>g',why:'4πr² is the surface area of the sphere. The upthrust depends on the volume of liquid displaced, [[4|3]]πr³.'}],
    explain:'Upthrust = weight of fluid displaced. The sphere displaces its own volume, [[4|3]]πr³, of liquid, whose mass is [[4|3]]πr³ρ<sub>l</sub>, so the upthrust is [[4|3]]πr³ρ<sub>l</sub>g.'},
  {title:'Under water',ctx:'A stone hangs from a newtonmeter, which reads 9.0 N in air. The stone has a volume of 3.0 × 10⁻⁴ m³. It is lowered until it is completely under water. The density of water is 1000 kg m⁻³.',
    q:'What does the newtonmeter read now?',
    options:[{text:'6.1 N',correct:true},
      {text:'12 N',why:'The upthrust acts upwards on the stone, so the newtonmeter has to hold up less, not more: subtract it.'},
      {text:'2.9 N',why:'That is the upthrust, ρVg = 1000 × 3.0 × 10⁻⁴ × 9.81. The newtonmeter reads the weight minus the upthrust.'},
      {text:'9.0 N',why:'The weight of the stone is unchanged, but the water now gives an upthrust, so the newtonmeter supports less of it.'}],
    explain:'Upthrust = weight of water displaced = 1000 × 3.0 × 10⁻⁴ × 9.81 = 2.9 N. The newtonmeter reads 9.0 − 2.9 = 6.1 N.'},
  {title:'Pushing it under',ctx:'A ball of weight W floats at rest in water with exactly half of its volume below the surface.',
    q:'What is the smallest extra downward force needed to hold the ball completely under the water?',
    options:[{text:'W',correct:true},
      {text:'2W',why:'Fully under water, the upthrust is 2W (twice the volume displaced). But the ball’s own weight, W, provides half of the downward force needed.'},
      {text:'[[W|2]]',why:'Pushing it fully under doubles the volume of water displaced, so the upthrust rises from W to 2W: the extra upthrust is W, not [[W|2]].'},
      {text:'zero',why:'Fully submerged, it displaces twice as much water, so the upthrust doubles and is now greater than its weight.'}],
    explain:'Floating with half its volume under water, upthrust = weight = W. Fully submerged it displaces twice the volume, so the upthrust is 2W. Down = up: W + F = 2W, so F = W.'},
  {title:'A hot-air balloon',ctx:'The burner of a tethered hot-air balloon heats the air inside the envelope. The volume of the envelope does not change, and some of the air flows out through the opening at the bottom.',
    q:'Which row is correct?',
    options:[{text:'Upthrust on the balloon: unchanged. Weight of the balloon and the air inside it: decreases.',correct:true},
      {text:'Upthrust on the balloon: increases. Weight of the balloon and the air inside it: unchanged.',why:'The upthrust is the weight of the outside air displaced. The volume displaced and the outside air are unchanged, so the upthrust stays the same.'},
      {text:'Upthrust on the balloon: decreases. Weight of the balloon and the air inside it: decreases.',why:'Heating changes the air inside, not the outside air the envelope displaces, so the upthrust does not change.'},
      {text:'Upthrust on the balloon: unchanged. Weight of the balloon and the air inside it: increases.',why:'Hot air is less dense, so the same volume of it has less mass: some air flows out, and the weight decreases.'}],
    explain:'The hot air inside is less dense, so the mass and weight of the air in the envelope decrease. The upthrust is the weight of the cold outside air displaced, which is unchanged. When the upthrust is greater than the weight, the balloon rises.'},
  {title:'Into fresh water',ctx:'A loaded ship sails from the sea into a freshwater river. Fresh water is less dense than seawater.',
    q:'Which statement is correct?',
    options:[{text:'The ship floats lower, because a greater volume of water must be displaced to give the same upthrust.',correct:true},
      {text:'The ship floats higher, because the upthrust in fresh water is smaller.',why:'The ship is still floating, so the upthrust still equals its weight. It is the same upthrust, not a smaller one.'},
      {text:'The ship floats at the same level, because the upthrust always equals its weight.',why:'The upthrust is the same, but each cubic metre of fresh water displaced weighs less, so more volume must be displaced.'},
      {text:'The ship sinks, because the upthrust is now less than its weight.',why:'The ship floats lower until the weight of fresh water displaced equals its weight again.'}],
    explain:'Floating: upthrust = weight of the ship. The upthrust is the weight of water displaced, ρVg. With a smaller ρ, a greater volume V of water must be displaced, so the ship sits lower in the water.'},
  {title:'A Galilean thermometer',ctx:'A glass bulb floats near the top of a tall cylinder of liquid. The liquid slowly warms up, and its density decreases. The volume and the weight of the bulb do not change.',
    q:'Which row is correct?',
    options:[{text:'Upthrust on the bulb: decreases. The bulb: sinks once the upthrust is less than its weight.',correct:true},
      {text:'Upthrust on the bulb: unchanged. The bulb: stays where it is.',why:'The upthrust is the weight of liquid displaced, ρVg. V is the same but ρ decreases, so the upthrust decreases.'},
      {text:'Upthrust on the bulb: increases. The bulb: rises.',why:'A less dense liquid gives a smaller upthrust on the same volume, not a larger one.'},
      {text:'Upthrust on the bulb: decreases. The bulb: rises.',why:'With less upthrust and the same weight, the resultant force is downwards, so the bulb sinks.'}],
    explain:'Upthrust on a bulb = weight of liquid displaced. As the temperature rises the liquid’s density falls, so the upthrust decreases while the weight of the bulb is constant. Once the weight is greater than the upthrust there is a resultant force downwards and the bulb sinks.'}
]);

/* ================= 3. FORCES IN A FLUID ================= */
sketchQs('forces');
{
  const key='W = weight, U = upthrust, D = viscous drag. Arrow lengths show the sizes of the forces.';
  quickCheck('forces','Which answer is correct?',[
    {title:'The free-body diagram',ctx:'A steel ball falls through oil at its terminal velocity. '+key,
      q:'Which is the free-body diagram for the ball?',
      options:[{text:fbd([['D',20,'u',9],['U',10,'u',-9],['W',30,'d',0]]),correct:true},
        {text:fbd([['W',30,'d',0],['D',30,'u',0]]),why:'Any object in a fluid has an upthrust on it, equal to the weight of the fluid displaced. It acts upwards.'},
        {text:fbd([['U',30,'u',0],['W',20,'d',-9],['D',10,'d',9]]),why:'The ball moves down, so the viscous drag acts upwards, against its motion. This would be a bubble rising.'},
        {text:fbd([['D',22,'u',9],['U',22,'u',-9],['W',22,'d',0]]),why:'At terminal velocity the resultant force is zero: W = U + D. Here U + D is greater than W.'}],
      explain:'At terminal velocity the forces are balanced. The weight acts down; the upthrust and the viscous drag (which opposes the motion) both act up, and W = U + D.'},
    {title:'A rising bubble',ctx:'An air bubble rises through a fizzy drink at a constant speed.',
      q:'Which equation is correct for the forces on the bubble?',
      options:[{text:'upthrust = weight + viscous drag',correct:true},
        {text:'upthrust + viscous drag = weight',why:'The bubble moves up, so the viscous drag acts down, against its motion, on the same side as the weight.'},
        {text:'upthrust = weight',why:'A moving bubble has viscous drag on it too. At constant speed, all the forces together balance.'},
        {text:'viscous drag = upthrust + weight',why:'The upthrust acts upwards and the weight downwards, so they are on opposite sides of the equation.'}],
      explain:'At a constant speed the resultant force is zero. Upwards: the upthrust. Downwards: the weight and the viscous drag (opposing the upward motion). So upthrust = weight + viscous drag.'},
    {title:'Speeding up',ctx:'A stone of mass m is dropped into a lake. As it sinks, it is still speeding up with acceleration a. Its weight is W, the upthrust on it is U and the viscous drag is D.',
      q:'Which equation is correct?',
      options:[{text:'W − U − D = ma',correct:true},
        {text:'W + U − D = ma',why:'The upthrust acts upwards, against the weight, so it is subtracted.'},
        {text:'W − U + D = ma',why:'The stone moves down, so the drag acts up, against its motion: it is subtracted too.'},
        {text:'W − U − D = 0',why:'The stone is still accelerating, so there is a resultant force: ΣF = ma, not zero.'}],
      explain:'Taking downwards as positive: the weight acts down, and the upthrust and the drag act up. The resultant force ΣF = W − U − D = ma.'},
    {title:'The drag on a balloon',ctx:'A helium balloon of mass 0.018 kg is accelerating upwards at 3.0 m s⁻². The upthrust on it is 0.52 N and its weight is 0.18 N.',
      q:'What is the drag on the balloon?',
      options:[{text:'0.29 N',correct:true},
        {text:'0.34 N',why:'That is U − W. The balloon is still accelerating, so there is a resultant force of ma = 0.018 × 3.0 = 0.054 N upwards.'},
        {text:'0.39 N',why:'The drag acts downwards, against the motion, so it adds to the weight: U − W − D = ma. Check the sign of ma.'},
        {text:'0.75 N',why:'The upthrust and the weight act in opposite directions, so they are subtracted, not added.'}],
      explain:'Upwards positive: U − W − D = ma. 0.52 − 0.18 − D = 0.018 × 3.0 = 0.054, so D = 0.52 − 0.18 − 0.054 = 0.29 N.'},
    {title:'Why the curve?',ctx:'A ball bearing is released from rest in a tall tube of glycerol. The gradient of its velocity–time graph decreases until the line is horizontal.',
      q:'Why does the gradient decrease?',
      options:[{text:'As its speed increases the viscous drag increases, so the resultant force decreases.',correct:true},
        {text:'The upthrust increases as it falls deeper.',why:'The upthrust depends on the density of the fluid and the volume of the ball, neither of which changes.'},
        {text:'Its weight decreases as it falls.',why:'Its mass, and so its weight, do not change.'},
        {text:'The viscosity of the glycerol increases as the ball falls.',why:'The viscosity depends on the liquid and its temperature, not on the ball’s speed. It is the drag, F = 6πηrv, that rises with v.'}],
      explain:'The gradient is the acceleration. The weight and the upthrust are constant, but the viscous drag increases with the speed, so the resultant force, and the acceleration, decrease. At terminal velocity W = U + D and the gradient is zero.'},
    {title:'The resultant force',ctx:'A ball bearing is released from rest in a tube of oil and reaches its terminal velocity.',
      q:'Which graph shows how the resultant force ΣF on it varies with time t?',
      options:[{text:gsk('M22,20C52,62,82,77,140,79','t','ΣF'),correct:true},
        {text:gsk('M22,80C52,38,82,23,140,21','t','ΣF'),why:'That is the shape of the velocity–time graph. The resultant force is greatest at the start, when there is no drag.'},
        {text:gsk('M22,20L104,80','t','ΣF'),why:'The drag rises quickly at first, then more and more slowly as the ball approaches its terminal velocity, so the resultant force falls along a curve, not a straight line.'},
        {text:gsk('M22,40H140','t','ΣF'),why:'The viscous drag increases as the ball speeds up, so the resultant force (W − U − D) decreases.'}],
      explain:'At the start v = 0, so there is no drag and ΣF = W − U. As the speed increases the drag increases, so ΣF decreases, less and less quickly, towards zero at terminal velocity.'}
  ]);
}

/* ================= 4. VISCOSITY AND STOKES' LAW ================= */
quickCheck('viscosity','Which answer is correct?',[
  {title:'When Stokes’ law applies',q:'Stokes’ law, F = 6πηrv, applies to which objects and which flow?',
    options:[{text:'Object: small. Shape: spherical. Flow: laminar.',correct:true},
      {text:'Object: large. Shape: spherical. Flow: laminar.',why:'A large object moves fast, and the flow around it becomes turbulent. Stokes’ law is for small spheres at low speeds.'},
      {text:'Object: small. Shape: any shape. Flow: laminar.',why:'The 6πr in Stokes’ law is for a sphere. Other shapes have a different drag.'},
      {text:'Object: small. Shape: spherical. Flow: turbulent.',why:'With turbulent flow the drag is much greater than 6πηrv. Stokes’ law needs laminar (non-turbulent) flow.'}],
    explain:'Stokes’ law applies only to small spherical objects moving at low speeds with laminar flow (no turbulent flow). It holds at any viscosity.'},
  {title:'Laminar flow',q:'Which statement describes laminar flow?',
    options:[{text:'The layers of fluid flow past each other without mixing.',correct:true},
      {text:'The fluid forms eddies, and the velocity at a point keeps changing.',why:'That describes turbulent flow. In laminar flow the velocity at a fixed point stays constant.'},
      {text:'All of the fluid moves at the same velocity.',why:'In laminar flow the layers can move at different speeds (slower near a wall). What matters is that they do not mix.'},
      {text:'The fluid flows only when its viscosity is low.',why:'Laminar flow happens in fluids of any viscosity, usually at low speeds.'}],
    explain:'In laminar (streamline) flow the layers of fluid flow past each other without mixing, and the velocity at a fixed point remains constant. In turbulent flow there are eddies and the fluid mixes.'},
  {title:'Warmer oil',ctx:'A ball bearing falls through a tube of oil. The oil is heated, and the ball bearing is dropped again.',
    q:'Which row is correct?',
    options:[{text:'Viscosity of the oil: decreases. Terminal velocity: increases.',correct:true},
      {text:'Viscosity of the oil: decreases. Terminal velocity: decreases.',why:'With a lower viscosity the drag is less at each speed, so the ball must go faster before the drag balances W − U.'},
      {text:'Viscosity of the oil: increases. Terminal velocity: decreases.',why:'Viscosity is temperature dependent: liquids get less viscous (runnier) as they warm up.'},
      {text:'Viscosity of the oil: increases. Terminal velocity: increases.',why:'Heating a liquid lowers its viscosity, and a more viscous liquid would give a lower terminal velocity, not a higher one.'}],
    explain:'At higher temperature the viscosity is less. The drag at terminal velocity is unchanged (it still equals W − U), and F = 6πηrv with r constant, so the terminal velocity is greater.'},
  {title:'A bigger sphere',ctx:'Sphere X moves slowly through a liquid. Sphere Y has eight times the volume of X and moves through the same liquid at the same speed. Stokes’ law applies to both.',
    q:'How many times bigger is the viscous drag on Y than on X?',
    options:[{text:'2',correct:true},
      {text:'8',why:'The drag depends on the radius, not the volume. Eight times the volume means r³ is eight times bigger, so r is only twice as big.'},
      {text:'4',why:'Stokes’ law has r, not r²: F = 6πηrv. The radius doubles, so the drag doubles.'},
      {text:'1',why:'The speed and the liquid are the same, but the radius is not: F = 6πηrv is proportional to r.'}],
    explain:'V = [[4|3]]πr³, so eight times the volume means r³ × 8 and r × 2. With η and v the same, F = 6πηrv doubles.'},
  {title:'Does Stokes’ law apply?',ctx:'A sphere falls through water at a constant velocity. A student calculates that W − U = 3.1 × 10⁻³ N. Using Stokes’ law with the sphere’s measured velocity gives 6πηrv = 0.40 × 10⁻³ N.',
    q:'What can the student conclude?',
    options:[{text:'Stokes’ law does not apply: the drag is much greater than 6πηrv, so the flow is turbulent.',correct:true},
      {text:'Stokes’ law applies, because the sphere moves at a constant velocity.',why:'Constant velocity means W = U + D, so the drag must be 3.1 × 10⁻³ N. Stokes’ law gives far less, so it cannot be the drag.'},
      {text:'Stokes’ law does not apply, because the sphere is too small.',why:'Stokes’ law needs a small sphere. A sphere that is too large, or too fast, gives turbulent flow.'},
      {text:'The resultant force on the sphere is 2.7 × 10⁻³ N downwards.',why:'At a constant velocity the resultant force is zero: the real drag equals W − U.'}],
    explain:'Compare F with W − U. At constant velocity the drag equals W − U = 3.1 × 10⁻³ N, but 6πηrv = 0.40 × 10⁻³ N ≠ 3.1 × 10⁻³ N, so Stokes’ law does not apply: the flow around the sphere is not laminar.'},
  {title:'Bigger grains first',ctx:'Grains of sand of different sizes, all of the same material, are stirred into water and left to settle.',
    q:'Why do the larger grains reach the bottom first?',
    options:[{text:'The weight is proportional to r³ but the drag at a given speed is proportional to r, so larger grains have a greater terminal velocity.',correct:true},
      {text:'The upthrust on a larger grain is smaller.',why:'A larger grain displaces more water, so the upthrust on it is greater, not smaller.'},
      {text:'The viscous drag on a larger grain is smaller at the same speed.',why:'F = 6πηrv: at the same speed the drag on a larger grain is greater. But its weight is greater by much more.'},
      {text:'Larger grains have a greater density.',why:'The grains are all the same material, so they have the same density.'}],
    explain:'W − U is proportional to r³ (the volume), but the drag 6πηrv is proportional to r. A larger grain must fall faster before the drag balances W − U: the terminal velocity is proportional to r².'}
]);
