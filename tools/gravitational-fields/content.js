/* ================= Gravitational fields (TODO 6f, 12 Dec 2026) =================
   tools/gravitational-fields/page.html + content.js, built by tools/gravitational-fields/build.py into
   gravitational-fields-ial.html (IAL 154 to 160). No IB twin: IB D.1 is not in Alex's IB order (tools/handoffs/ial-workouts.md).
   Edit the source, never the built page.
   Format (tools/handoffs/ial-workouts.md, Alex 6 Dec 2026): a tab per animation (its questions are in the animation's own
   Questions mode, never under the frame), Calculations (two generated questions per equation, one on screen at a time),
   then three multiple-choice tabs. No Warm Up, Sum Up, Exam or small activities.
   Frames: animations/weight-on-planets.html (IAL: g = Gm/r² for each world, g = F/m) and animations/orbits.html
   (IAL: F = Gm₁m₂/r² as the centripetal force, opened on the satellite with its Height choice), and since 13 Dec 2026
   (TODO 9ah) animations/gravitational-fields.html (IAL: radial field lines, equipotentials, the uniform field close to the
   surface, V = −Gm/r and ΔE_grav = mΔV; its Questions draw the field, calculate ΔE_grav, read the V against r graph).
   Calculations (with a V against r graph card) and the MCQs still cover potential too.
   Which three MC kinds: counted in the IAL Past Paper Index (read 12 Dec 2026 from the school Drive), 154 to 160 MCQs (50):
   ratio and scaling about 18 (g at a height, g from mass and radius or density ratios, force ratios, a satellite's weight),
   statements comparing electric and gravitational fields about 16, which row (force, potential energy and speed as a body
   moves in its orbit) about 7, expressions for ΔE_grav 4, field diagrams and graphs 2. So: Ratios, Explain, Which Row?.
   Question kinds modelled on (scenario, numbers and wording changed; nothing copied; reserved papers, 2020 on, for the kind only):
   Ratios: 6PH05 Jun 2013R Q9, WPH05 Jun 2018 Q8, WPH15 Jan 2021 Q7, Jun 2022 Q4 (g or weight at a height);
   6PH05 Jun 2014 Q4, WPH15 Jan 2024 Q10, Jun 2023 Q8, 9PH0/02 Nov 2021 Q8 (g from mass and radius ratios);
   WPH05 Jan 2019 Q7, WPH15 Jun 2021 Q5, Jun 2022 Q6 (same density); 6PH05 Jun 2013R Q3 (force ratio);
   9PH0/02 Specimen Q10, WPH15 Jun 2024 Q11 (potential against r).
   Explain: 6PH05 Jun 2011 Q10 (what a gravitational field is), 9PH0/02 Jun 2017 Q4, Jun 2019 Q9, 6PH05 Jun 2012 Q6,
   Jun 2017 Q8, WPH15 Jun 2025 Q1 (both fields); WPH15 Jun 2024 Q11 (equipotential spacing); WPH05 Jun 2019 Q15(b),
   WPH15 Oct 2020 Q15(b)(i) (why not mgΔh); WPH05 Jan 2017 Q13(c), WPH15 Jan 2024 Q17(a), 9PH0/03 Jun 2018 Q11(a) (weightless).
   Which Row?: 9PH0/02 Jun 2024 Q2, 6PH05 Jun 2016 Q13(b) (orbit independent of the satellite's mass); WPH15 Jan 2024 Q6,
   Jun 2024 Q6, Oct 2025 Q8 (force, E_grav and speed round an elliptical orbit); WPH15 Oct 2023 Q6, Jan 2025 Q9 and
   Jun 2021 Q16(b) (a body moving further out); WPH05 Jan 2014 Q3, Jun 2016 Q8, 6PH05 Jan 2012 Q9 (two protons).
   Calculations: WPH05 Jan 2015 Q14(a), WPH15 Jun 2024 Q12 (g = F/m, weight); 6PH05 Jun 2014 Q11, 9PH0/02 Jun 2025 Q17(a)(ii)
   (F between two bodies); 6PH05 Jun 2011 Q12, WPH05 Jan 2014 Q16(a), Jun 2014 Q12(a), Oct 2018 Q17(a)(ii), WPH15 Oct 2025 Q11
   (g = Gm/r², at the surface and at a height); WPH15 Oct 2021 Q21(a), Jun 2025 Q13(a), Oct 2023 Q18(b) (V and ΔE_grav = mΔV);
   WPH05 Jan 2016 Q16(b), WPH15 Jun 2021 Q16(a) (orbital period); WPH05 Jun 2014 Q15(b)(ii), 9PH0/02 Jun 2023 Q18(e) (a planet's
   mass from a moon's orbit); 6PH05 Jun 2017 Q17(b), WPH15 Oct 2025 Q21(c)(i) (a stationary orbit's height);
   WPH05 Oct 2017 Q18(a) (v = √(GM/r)); WPH15 Jan 2025 Q12, Jan 2026 Q20(a) (the mass and ΔE_grav from a graph of V against r).
   Model answers and feedback worded from the mark schemes: WPH15 Oct 2020 Q11 (similarity: both inverse square law or infinite
   range; difference: electric attractive or repulsive, gravitational only attractive; forces on charges or on masses) and
   Q15(b)(i) (g is not constant: the field is not uniform over this distance); WPH15 Jun 2024 Q11 (V ∝ 1/r, so the equipotential
   surfaces get further apart); WPH15 Jan 2024 Q17(a) (in free fall, the weight acts as the centripetal force, no contact
   forces); WPH15 Jun 2021 Q16(b) (F = GMm/r², F = m(2π/T)²r, or T² = 4π²r³/GM).
   IAL: G = 6.67 × 10⁻¹¹ N m² kg⁻² (the data sheet), g = 9.81 N kg⁻¹ on the Earth, E_grav and V_grav. */
const LV='%%LV%%';
const R3=x=>+(+x).toPrecision(3),R4=x=>+(+x).toPrecision(4);
// c3 keeps a 3 s.f. answer's trailing zero (3.70, not 3.7)
const c3=x=>{const t=(+x).toPrecision(3);return /e/.test(t)?calcNum(R3(x)):t.replace('-','\u2212');},c4=x=>calcNum(R4(x));
const wk=(g,st)=>g.join('<br>')+'||'+st.join('<br>');
const SUP={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
// sci(x, sf): 2.40 × 10¹⁸ for a number in a question or its working (plain below 10⁴ and from 0.001)
const sci=(x,sf)=>{if(x===0)return '0';const a=Math.abs(x);if(a>=1e-3&&a<1e4)return calcNum(+(+x).toPrecision(sf||3));const p=(+x).toExponential((sf||3)-1).split('e'),e=+p[1];return (p[0].replace('-','−'))+' × 10'+String(e).split('').map(c=>SUP[c]).join('');};
const GS='6.67 × 10⁻¹¹ N m² kg⁻²',G=6.67e-11;
// Which Row?: a header row above the options; each option is one row of the table, so shuffling keeps it a table
const rowQ=o=>{const n=o.cols.length,row=c=>'<span class="row-opt" style="--nc:'+n+'">'+c.map(x=>'<span>'+x+'</span>').join('')+'</span>';
  return {title:o.title,ctx:o.ctx,q:o.q,pre:'<div class="row-head" style="--nc:'+n+'" aria-hidden="true">'+o.cols.map(x=>'<span>'+x+'</span>').join('')+'</div>',
    options:o.rows.map(r=>({text:row(r.c),correct:r.ok,why:r.why})),explain:o.explain};};

/* Real data, rounded to 3 s.f. as the papers give it (mass in kg, radius in km). */
const W={
  earth:{n:'the Earth',N:'Earth',M:5.97e24,R:6370},
  mars:{n:'Mars',N:'Mars',M:6.42e23,R:3390},
  mercury:{n:'Mercury',N:'Mercury',M:3.30e23,R:2440},
  moon:{n:'the Moon',N:'Moon',M:7.35e22,R:1740},
  titan:{n:'Titan',N:'Titan',M:1.35e23,R:2570},
  io:{n:'Io',N:'Io',M:8.93e22,R:1820},
  triton:{n:'Triton',N:'Triton',M:2.14e22,R:1350},
  jupiter:{n:'Jupiter',N:'Jupiter',M:1.90e27,R:69900}
};

/* ================= 1. FIELD STRENGTH (frame weight-on-planets.html) ================= */
exploreFrameQ('field','Weight on other worlds','Choose a world and read g and the astronaut&rsquo;s weight on the scales. Open <b>Show working</b> to see g = [[Gm|r²]] worked from the world&rsquo;s mass and radius, then g = [[F|m]]. Which matters more, the mass or the radius? Compare Jupiter with Saturn and Uranus. When you are ready, press <b>Questions</b> in the animation.',
  'animations/weight-on-planets.html','level=ial','Weight on other worlds animation: an astronaut on scales on the Earth, the Moon and the planets, with g = Gm/r² for each world','weight on other worlds');

/* ================= 2. POTENTIAL (frame gravitational-fields.html, TODO 9ah) ================= */
exploreFrameQ('potential','Field lines and potential','Drag A and B round the Earth. The field lines point to the centre and spread out: a radial field. The dashed circles are equipotentials at equal steps of V<sub>grav</sub>, further apart where the field is weaker. Press <b>Move the mass from A to B</b> and read the work done, W = mΔV<sub>grav</sub>. Choose <b>Close to the surface</b> to see the field become uniform. When you are ready, press <b>Questions</b> in the animation.',
  'animations/gravitational-fields.html','level=ial','Gravitational fields animation: field lines and equipotentials round the Earth, Mars or the Moon, with graphs of V against r and g against r','gravitational fields');

/* ================= 3. ORBITS (frame orbits.html, satellite) ================= */
exploreFrameQ('orbits','Gravity as the centripetal force','Press <b>Play</b>. The pull of gravity is the only force on the satellite, and it acts towards the centre of the Earth. Change the <b>Height</b> and read the force, the speed and the period: a higher orbit is slower and takes longer. Open <b>Show working</b> for [[GMm|r²]] = [[mv²|r]]. Turn gravity off to see what the force does. Try the Moon and the planet too, then press <b>Questions</b> in the animation.',
  'animations/orbits.html','level=ial&scene=satellite','Orbits animation: a satellite, the Moon, a planet and a comet in orbit, with the gravitational force as the centripetal force and the speed and period worked out','orbits');

/* ================= 3. CALCULATIONS: every equation, two generated kinds each, one on screen at a time ================= */
// g = F/m. Q1: g from a force sensor reading. Q2: the weight on another world from the weight on the Earth (two steps).
const fs_q1=rnd=>{
  const w=calcPick(rnd,[['Mars',3.71,'A Mars rover’s robotic arm'],['the Moon',1.62,'A robot on the Moon'],['Titan',1.35,'A lander on Titan'],['Mercury',3.70,'A probe on Mercury']]);
  const mg=calcPick(rnd,[450,820,1250,2400]),m=mg/1000,F=R3(m*w[1]),g=R3(F/m);
  return {q:w[2]+' holds a rock sample of mass '+calcNum(mg)+' g still. A force sensor shows that the gravitational force on the sample is '+calcNum(F)+' N. Calculate the gravitational field strength on '+w[0]+'.',unit:'N kg⁻¹',answer:g,
    hints:['Put the mass in kilograms: 1 g = 10⁻³ kg.','g = [[F|m]].'],
    working:wk(['m = '+calcNum(mg)+' g = '+calcNum(m)+' kg','F = '+calcNum(F)+' N','g = ?'],['g = [[F|m]]','g = [['+calcNum(F)+'|'+calcNum(m)+']]','g = '+c3(g)+' N kg⁻¹'])};
};
const fs_q2=rnd=>{
  const w=calcPick(rnd,[['Mars',3.71,'rover'],['the Moon',1.62,'lander'],['Titan',1.35,'drone'],['Mercury',3.70,'lander']]);
  const WE=calcPick(rnd,[2450,5900,8340,12600]),m=R4(WE/9.81),Wx=R3(m*w[1]);
  return {q:'A '+w[2]+' weighs '+calcNum(WE)+' N on the Earth, where g = 9.81 N kg⁻¹. The gravitational field strength on '+w[0]+' is '+w[1].toFixed(2)+' N kg⁻¹. Calculate the weight of the '+w[2]+' on '+w[0]+'.',unit:'N',answer:Wx,
    hints:['Its mass is the same everywhere: m = [[W|g]] on the Earth.','Then W = mg with g on '+w[0]+'.'],
    working:wk(['W on the Earth = '+calcNum(WE)+' N','g on '+w[0]+' = '+w[1].toFixed(2)+' N kg⁻¹','W on '+w[0]+' = ?'],['g = [[F|m]], so m = [[W|g]]','m = [['+calcNum(WE)+'|9.81]]','m = '+c4(m)+' kg','W = mg','W = '+c4(m)+' × '+w[1].toFixed(2),'W = '+c3(Wx)+' N'])};
};
// F = Gm₁m₂/r². Q1: the force between a planet and its moon, distance in km. Q2: a probe's distance from an asteroid, then its height.
const nl_q1=rnd=>{
  const p=calcPick(rnd,[['Mars','Phobos',6.42e23,1.07e16,9380],['Jupiter','Io',1.90e27,8.93e22,422000],['Saturn','Titan',5.68e26,1.35e23,1220000],['Neptune','Triton',1.02e26,2.14e22,355000]]);
  const r=p[4]*1000,F=R3(G*p[2]*p[3]/(r*r));
  return {q:p[1]+' (mass '+sci(p[3],3)+' kg) orbits '+p[0]+' (mass '+sci(p[2],3)+' kg). The distance between their centres is '+calcNum(p[4])+' km. Calculate the gravitational force between them.',unit:'N',answer:F,
    hints:['Put r in metres: 1 km = 10³ m.','F = [[Gm₁m₂|r²]] with G = '+GS+'.'],
    working:wk(['m₁ = '+sci(p[2],3)+' kg','m₂ = '+sci(p[3],3)+' kg','r = '+calcNum(p[4])+' km = '+sci(r,3)+' m','F = ?'],['F = [[Gm₁m₂|r²]]','F = [[6.67 × 10⁻¹¹ × '+sci(p[2],3)+' × '+sci(p[3],3)+'|('+sci(r,3)+')²]]','F = '+sci(F,3)+' N'])};
};
const nl_q2=rnd=>{
  const m=calcPick(rnd,[1200,1500,1800]),F=calcPick(rnd,[120,150,200,250]),M=2.59e20,R=263;
  const r2=R4(G*M*m/F),r=R4(Math.sqrt(r2)),h=R3(r/1000-R);
  return {q:'A space probe of mass '+calcNum(m)+' kg hovers above the asteroid Vesta (mass '+sci(M,3)+' kg, radius '+R+' km). The gravitational force on the probe is '+F+' N. Calculate the height of the probe above the surface of Vesta.',unit:'km',answer:h,
    hints:['Rearrange F = [[Gm₁m₂|r²]] for r²: r² = [[Gm₁m₂|F]].','r is from the centre of Vesta. Subtract the radius to get the height.'],
    working:wk(['m₁ = '+sci(M,3)+' kg','m₂ = '+calcNum(m)+' kg','F = '+F+' N','R = '+R+' km','height = ?'],['F = [[Gm₁m₂|r²]]','r² = [[Gm₁m₂|F]]','r² = [[6.67 × 10⁻¹¹ × '+sci(M,3)+' × '+calcNum(m)+'|'+F+']]','r² = '+sci(r2,4)+' m²','r = '+sci(r,4)+' m = '+c4(r/1000)+' km','height = r − R','height = '+c4(r/1000)+' − '+R,'height = '+c3(h)+' km'])};
};
// g = Gm/r². Q1: g at the surface from the mass and the diameter. Q2: g at a height above the surface.
const gp_q1=rnd=>{
  const w=W[calcPick(rnd,['mercury','titan','io','triton','moon','mars'])],D=2*w.R,r=w.R*1000,g=R3(G*w.M/(r*r));
  return {q:w.n.charAt(0).toUpperCase()+w.n.slice(1)+' has a mass of '+sci(w.M,3)+' kg and a diameter of '+calcNum(D)+' km. Calculate the gravitational field strength at its surface.',unit:'N kg⁻¹',answer:g,
    hints:['r is the radius, half the diameter, in metres.','g = [[Gm|r²]].'],
    working:wk(['m = '+sci(w.M,3)+' kg','r = [['+calcNum(D)+'|2]] km = '+calcNum(w.R)+' km = '+sci(r,3)+' m','g = ?'],['g = [[Gm|r²]]','g = [[6.67 × 10⁻¹¹ × '+sci(w.M,3)+'|('+sci(r,3)+')²]]','g = '+c3(g)+' N kg⁻¹'])};
};
const gp_q2=rnd=>{
  const k=calcPick(rnd,['earth','mars']),w=W[k],h=calcPick(rnd,k==='earth'?[1500,3000,8000,12000]:[300,1000,2500,6000]);
  const rk=w.R+h,r=rk*1000,g=R3(G*w.M/(r*r));
  return {q:'A weather satellite orbits '+calcNum(h)+' km above the surface of '+w.n+'. Calculate the gravitational field strength at the height of the satellite. Mass of '+w.n+' = '+sci(w.M,3)+' kg; radius of '+w.n+' = '+calcNum(w.R)+' km.',unit:'N kg⁻¹',answer:g,
    hints:['r is measured from the centre: r = radius + height.','g = [[Gm|r²]] with r in metres.'],
    working:wk(['m = '+sci(w.M,3)+' kg','r = '+calcNum(w.R)+' + '+calcNum(h)+' = '+calcNum(rk)+' km = '+sci(r,4)+' m','g = ?'],['g = [[Gm|r²]]','g = [[6.67 × 10⁻¹¹ × '+sci(w.M,3)+'|('+sci(r,4)+')²]]','g = '+c3(g)+' N kg⁻¹'])};
};
// V = −Gm/r. Q1: the potential at a height above a world. Q2: the gain in E_grav lifting a satellite from the surface (ΔE = mΔV).
const gv_q1=rnd=>{
  const k=calcPick(rnd,['earth','mars','moon']),w=W[k],h=calcPick(rnd,k==='earth'?[600,1200,2500]:k==='mars'?[250,800,1500]:[100,300,600]);
  const rk=w.R+h,r=rk*1000,V=R3(-G*w.M/r);
  return {q:'A space probe is '+calcNum(h)+' km above the surface of '+w.n+'. Calculate the gravitational potential at the probe. Mass of '+w.n+' = '+sci(w.M,3)+' kg; radius of '+w.n+' = '+calcNum(w.R)+' km.',unit:'J kg⁻¹',answer:V,
    hints:['r is from the centre of '+w.n+': radius + height, in metres.','V<sub>grav</sub> = −[[Gm|r]]. The potential is negative: it is zero only at infinity.'],
    working:wk(['m = '+sci(w.M,3)+' kg','r = '+calcNum(w.R)+' + '+calcNum(h)+' = '+calcNum(rk)+' km = '+sci(r,4)+' m','V<sub>grav</sub> = ?'],['V<sub>grav</sub> = −[[Gm|r]]','V<sub>grav</sub> = −[[6.67 × 10⁻¹¹ × '+sci(w.M,3)+'|'+sci(r,4)+']]','V<sub>grav</sub> = '+sci(V,3)+' J kg⁻¹'])};
};
const gv_q2=rnd=>{
  const k=calcPick(rnd,['earth','mars','moon']),w=W[k],h=calcPick(rnd,k==='earth'?[800,2000,5000]:k==='mars'?[400,1500]:[100,500]),m=calcPick(rnd,[650,1200,2400]);
  const R=w.R*1000,r=(w.R+h)*1000,V1=R4(-G*w.M/R),V2=R4(-G*w.M/r),dV=R4(V2-V1),dE=R3(m*dV);
  return {q:'A satellite of mass '+calcNum(m)+' kg is launched from the surface of '+w.n+' into an orbit '+calcNum(h)+' km above the surface. Calculate the increase in its gravitational potential energy. Mass of '+w.n+' = '+sci(w.M,3)+' kg; radius of '+w.n+' = '+calcNum(w.R)+' km.',unit:'J',answer:dE,
    hints:['Find V<sub>grav</sub> = −[[Gm|r]] at the surface and at the orbit. r is from the centre.','ΔE<sub>grav</sub> = mΔV<sub>grav</sub>. Over this distance g is not constant, so you cannot use mgΔh.'],
    working:wk(['m = '+calcNum(m)+' kg','M = '+sci(w.M,3)+' kg','surface: r = '+sci(R,3)+' m','orbit: r = '+calcNum(w.R+h)+' km = '+sci(r,4)+' m','ΔE<sub>grav</sub> = ?'],
      ['V<sub>grav</sub> = −[[GM|r]]','surface: V<sub>grav</sub> = −[[6.67 × 10⁻¹¹ × '+sci(w.M,3)+'|'+sci(R,3)+']] = '+sci(V1,4)+' J kg⁻¹','orbit: V<sub>grav</sub> = −[[6.67 × 10⁻¹¹ × '+sci(w.M,3)+'|'+sci(r,4)+']] = '+sci(V2,4)+' J kg⁻¹','ΔV<sub>grav</sub> = '+sci(V2,4)+' − ('+sci(V1,4)+') = '+sci(dV,4)+' J kg⁻¹','ΔE<sub>grav</sub> = mΔV<sub>grav</sub>','ΔE<sub>grav</sub> = '+calcNum(m)+' × '+sci(dV,4),'ΔE<sub>grav</sub> = '+sci(dE,3)+' J'])};
};
// Orbits: gravity provides the centripetal force. Q1: the period at a height. Q2: a planet's mass from a moon's orbit.
const or_q1=rnd=>{
  const k=calcPick(rnd,['earth','mars','moon']),w=W[k],h=calcPick(rnd,k==='earth'?[1500,5000,10000]:k==='mars'?[400,1000,3000]:[100,300,1000]);
  const rk=w.R+h,r=rk*1000,GM=R4(G*w.M),T=R4(2*Math.PI*Math.sqrt(r*r*r/GM)),hr=T>=3*3600,Tu=R3(hr?T/3600:T/60);
  return {q:'A survey probe is in a circular orbit '+calcNum(h)+' km above the surface of '+w.n+'. Calculate its orbital period in '+(hr?'hours':'minutes')+'. Mass of '+w.n+' = '+sci(w.M,3)+' kg; radius of '+w.n+' = '+calcNum(w.R)+' km.',unit:hr?'h':'min',answer:Tu,
    hints:['The gravitational force provides the centripetal force: [[GMm|r²]] = mω²r with ω = [[2π|T]].','So T² = [[4π²r³|GM]], with r from the centre in metres. Then change seconds to '+(hr?'hours':'minutes')+'.'],
    working:wk(['M = '+sci(w.M,3)+' kg','r = '+calcNum(w.R)+' + '+calcNum(h)+' = '+calcNum(rk)+' km = '+sci(r,4)+' m','T = ?'],
      ['[[GMm|r²]] = mω²r','[[GM|r²]] = ([[2π|T]])²r','T² = [[4π²r³|GM]]','T² = [[4π² × ('+sci(r,4)+')³|6.67 × 10⁻¹¹ × '+sci(w.M,3)+']]','T² = '+sci(T*T,4)+' s²','T = '+sci(T,4)+' s','T = [['+sci(T,4)+'|'+(hr?'3600':'60')+']]','T = '+c3(Tu)+' '+(hr?'h':'min')])};
};
const or_q2=rnd=>{
  const p=calcPick(rnd,[['Jupiter','Europa',6.71e8,3.55,'days'],['Saturn','Titan',1.22e9,15.9,'days'],['Neptune','Triton',3.55e8,5.88,'days'],['Uranus','Oberon',5.84e8,13.5,'days'],['Mars','Deimos',2.35e7,30.3,'hours']]);
  const Ts=R4(p[3]*(p[4]==='days'?86400:3600)),M=R3(4*Math.PI*Math.PI*Math.pow(p[2],3)/(G*Ts*Ts));
  return {q:p[1]+' orbits '+p[0]+' in a circular orbit of radius '+sci(p[2],3)+' m, with a period of '+p[3]+' '+p[4]+'. Calculate the mass of '+p[0]+'.',unit:'kg',answer:M,
    hints:['Put the period in seconds.','[[GMm|r²]] = mω²r with ω = [[2π|T]], so M = [[4π²r³|GT²]]. The mass of '+p[1]+' cancels.'],
    working:wk(['r = '+sci(p[2],3)+' m','T = '+p[3]+' '+p[4]+' = '+sci(Ts,4)+' s','M = ?'],
      ['[[GMm|r²]] = mω²r','[[GM|r²]] = ([[2π|T]])²r','M = [[4π²r³|GT²]]','M = [[4π² × ('+sci(p[2],3)+')³|6.67 × 10⁻¹¹ × ('+sci(Ts,4)+')²]]','M = '+sci(M,3)+' kg'])};
};
// Q1: the height of an orbit that stays above one point on the equator. Q2: the orbital speed at a height.
const os_q1=rnd=>{
  const p=calcPick(rnd,[['mars',24.6,'a Mars day'],['earth',24.0,'a day'],['jupiter',9.93,'a day on Jupiter']]),w=W[p[0]];
  const T=R4(p[1]*3600),GM=G*w.M,r3=R4(GM*T*T/(4*Math.PI*Math.PI)),r=R4(Math.cbrt(r3)),h=R3(r/1000-w.R);
  return {q:'Mission planners want a relay satellite to stay above the same point on the equator of '+w.n+', so its orbital period must equal '+p[2]+', '+p[1].toFixed(p[1]<10?2:1)+' hours. Calculate the height of this orbit above the surface. Mass of '+w.n+' = '+sci(w.M,3)+' kg; radius of '+w.n+' = '+calcNum(w.R)+' km.',unit:'km',answer:h,
    hints:['Put T in seconds. Gravity provides the centripetal force, so r³ = [[GMT²|4π²]].','r is from the centre: height = r − radius.'],
    working:wk(['M = '+sci(w.M,3)+' kg','T = '+p[1]+' h = '+sci(T,4)+' s','R = '+calcNum(w.R)+' km','height = ?'],
      ['[[GMm|r²]] = m([[2π|T]])²r','r³ = [[GMT²|4π²]]','r³ = [[6.67 × 10⁻¹¹ × '+sci(w.M,3)+' × ('+sci(T,4)+')²|4π²]]','r³ = '+sci(r3,4)+' m³','r = '+sci(r,4)+' m = '+c4(r/1000)+' km','height = '+c4(r/1000)+' − '+calcNum(w.R),'height = '+c3(h)+' km'])};
};
const os_q2=rnd=>{
  const k=calcPick(rnd,['earth','mars','moon']),w=W[k],h=calcPick(rnd,k==='earth'?[2000,5000,9000]:k==='mars'?[500,1500]:[200,800]);
  const rk=w.R+h,r=rk*1000,v=R3(Math.sqrt(G*w.M/r));
  return {q:'A communications satellite is in a circular orbit '+calcNum(h)+' km above the surface of '+w.n+'. Calculate its orbital speed. Mass of '+w.n+' = '+sci(w.M,3)+' kg; radius of '+w.n+' = '+calcNum(w.R)+' km.',unit:'m s⁻¹',answer:v,
    hints:['The gravitational force provides the centripetal force: [[GMm|r²]] = [[mv²|r]].','So v = √([[GM|r]]), with r from the centre in metres.'],
    working:wk(['M = '+sci(w.M,3)+' kg','r = '+calcNum(w.R)+' + '+calcNum(h)+' = '+calcNum(rk)+' km = '+sci(r,4)+' m','v = ?'],
      ['[[GMm|r²]] = [[mv²|r]]','v² = [[GM|r]]','v² = [[6.67 × 10⁻¹¹ × '+sci(w.M,3)+'|'+sci(r,4)+']]','v² = '+sci(G*w.M/r,4)+' m² s⁻²','v = '+c3(v)+' m s⁻¹'])};
};

// The graph card: V against r for a rocky exoplanet (made up): GM = 3.20 × 10¹⁴ N m² kg⁻¹, radius 6.0 × 10⁶ m.
// Read (8, −4.0) or (16, −2.0); M = 4.80 × 10²⁴ kg. A lander of 650 kg from r = 16 to 8 (× 10⁶ m) loses 1.30 × 10¹⁰ J.
// Drawn as the papers draw it: the r axis along the top at V = 0, the potential below it.
const vGraph=(()=>{
  const W0=520,H0=340,pl=62,pr=16,pt=44,pb=22,xM=30,yM=-6,gx=x=>pl+x/xM*(W0-pl-pr),gy=y=>pt+y/yM*(H0-pt-pb);
  let s='<svg class="graph" viewBox="0 0 '+W0+' '+H0+'" role="img" aria-label="Graph of gravitational potential against distance from the centre of the planet: a curve starting at minus 5.3 times ten to the seven joules per kilogram at the surface, 6 times ten to the six metres, and rising towards zero">';
  for(let y=0;y>=yM;y-=0.5)s+='<line class="g-grid" x1="'+pl+'" x2="'+(W0-pr)+'" y1="'+gy(y)+'" y2="'+gy(y)+'"/>';
  for(let x=0;x<=xM;x+=2)s+='<line class="g-grid" y1="'+pt+'" y2="'+(H0-pb)+'" x1="'+gx(x)+'" x2="'+gx(x)+'"/>';
  for(let y=0;y>=yM;y-=1)s+='<text class="g-tick" x="'+(pl-8)+'" y="'+(gy(y)+5)+'" text-anchor="end">'+(y?'−'+(-y):0)+'</text>';
  for(let x=4;x<=xM;x+=4)s+='<text class="g-tick" x="'+gx(x)+'" y="'+(pt-8)+'" text-anchor="middle">'+x+'</text>';
  s+='<line class="g-axis" x1="'+pl+'" x2="'+pl+'" y1="'+pt+'" y2="'+(H0-pb)+'"/><line class="g-axis" x1="'+pl+'" x2="'+(W0-pr)+'" y1="'+pt+'" y2="'+pt+'"/>';
  s+='<text class="g-lab" x="'+(pl+(W0-pl-pr)/2)+'" y="14" text-anchor="middle">r / 10⁶ m</text>';
  s+='<text class="g-lab" transform="translate(16 '+(pt+(H0-pt-pb)/2)+') rotate(-90)" text-anchor="middle">V<tspan dy="3" font-size="10">grav</tspan><tspan dy="-3"> / 10⁷ J kg⁻¹</tspan></text>';
  const pts=[];for(let x=6;x<=xM+0.001;x+=0.25)pts.push(gx(x).toFixed(1)+','+gy(-32/x/1).toFixed(1));
  s+='<polyline class="g-line" points="'+pts.join(' ')+'"/>';
  s+='<line x1="'+gx(6)+'" x2="'+gx(6)+'" y1="'+pt+'" y2="'+gy(-32/6)+'" stroke="currentColor" stroke-dasharray="4 4" opacity=".6"/><text class="g-tick" x="'+(gx(6)+6)+'" y="'+(gy(-0.5)+4)+'">surface</text>';
  return s+'</svg>';
})();
{
  $('#panel-calc .acts').insertAdjacentHTML('beforebegin','<p class="consts"><b>Constants:</b> G = '+GS+'; g = 9.81 N kg⁻¹ on the Earth.<br>Give answers to 3 s.f.</p>');
  const cards=[
    ['Field strength and weight','g = [[F|m]]',[fs_q1,fs_q2]],
    ['Newton’s law of gravitation','F = [[Gm₁m₂|r²]]',[nl_q1,nl_q2]],
    ['Field of a point mass','g = [[Gm|r²]]',[gp_q1,gp_q2]],
    ['Orbital period and a planet’s mass','[[GMm|r²]] = mω²r = m([[2π|T]])²r',[or_q1,or_q2]],
    ['Orbit height and speed','[[GMm|r²]] = [[mv²|r]] = m([[2π|T]])²r',[os_q1,os_q2]],
    ['Gravitational potential','V<sub>grav</sub> = −[[Gm|r]] and ΔE<sub>grav</sub> = mΔV<sub>grav</sub>',[gv_q1,gv_q2]]
  ];
  // One question per equation, cycling through its kinds with Next question (Alex, 8 Dec 2026)
  cards.forEach((c,i)=>calcAct('calc',c[0],'',Object.assign([calcFix(c[2][0],71+2*i)],{cycle:c[2]}),null,c[1]));
  calcAct('calc','Potential from a graph','The graph shows how the gravitational potential V<sub>grav</sub> varies with the distance r from the centre of a rocky exoplanet. The radius of the planet is 6.0 × 10⁶ m.',[
    {q:'Use the graph to calculate the mass of the planet.',unit:'kg',answer:4.80e24,tol:0.25e24,
      hints:['Read one point on the curve accurately, where it crosses a grid line. Remember the powers of ten on each axis.','V<sub>grav</sub> = −[[GM|r]], so M = −[[V<sub>grav</sub> r|G]].'],
      working:wk(['from the graph: r = 8.0 × 10⁶ m, V<sub>grav</sub> = −4.0 × 10⁷ J kg⁻¹','M = ?'],['V<sub>grav</sub> = −[[GM|r]]','M = −[[V<sub>grav</sub> r|G]]','M = [[4.0 × 10⁷ × 8.0 × 10⁶|6.67 × 10⁻¹¹]]','M = 4.80 × 10²⁴ kg'])},
    {q:'A lander of mass 650 kg descends from r = 16 × 10⁶ m to r = 8.0 × 10⁶ m. Use the graph to find the decrease in its gravitational potential energy.',unit:'J',answer:1.30e10,tol:0.1e10,
      hints:['Read V<sub>grav</sub> at both distances and find the difference.','ΔE<sub>grav</sub> = mΔV<sub>grav</sub>.'],
      working:wk(['from the graph: at 16 × 10⁶ m, V<sub>grav</sub> = −2.0 × 10⁷ J kg⁻¹','at 8.0 × 10⁶ m, V<sub>grav</sub> = −4.0 × 10⁷ J kg⁻¹','m = 650 kg'],['ΔV<sub>grav</sub> = −4.0 × 10⁷ − (−2.0 × 10⁷) = −2.0 × 10⁷ J kg⁻¹','ΔE<sub>grav</sub> = mΔV<sub>grav</sub>','ΔE<sub>grav</sub> = 650 × (−2.0 × 10⁷)','ΔE<sub>grav</sub> = −1.30 × 10¹⁰ J','decrease = 1.30 × 10¹⁰ J'])}
  ],vGraph);
  // Layout: two pairs, then a graph row (the last two calculation cards stacked on the left, the graph card on the right)
  pairActs('calc',0,1); // a pair leaves the list, so the next two are 0 and 1 again
  pairActs('calc',0,1);
  {
    const L=$('#panel-calc .acts'),as=$$(':scope > .act',L),gr=as[as.length-1];
    const row=mk('div','graph-row calc-cols'),lc=mk('div','graph-row-side'),rc=mk('div','graph-row-side');
    L.insertBefore(row,as[0]);row.appendChild(lc);row.appendChild(rc);
    as.forEach(a=>{if(a!==gr)lc.appendChild(a);});
    gr.classList.add('graph-card');rc.appendChild(gr);
  }
}

/* ================= 4. RATIOS (MC: ratio and scaling) ================= */
// The best five, one at a time: g at a height, g from mass and radius, the same density, a force ratio, potential and distance.
quickCheck('ratios','What happens if…',[
  {title:'At a height',q:'The gravitational field strength at the surface of Mars is g. A probe is at a height above the surface of Mars equal to the diameter of Mars. What is the gravitational field strength at the probe?',
    options:[{text:'[[g|9]]',correct:true},
      {text:'[[g|4]]',why:'r is measured from the centre of Mars, not from the surface. At a height of one diameter, r = R + 2R = 3R.'},
      {text:'[[g|3]]',why:'g = [[Gm|r²]] follows an inverse square law: three times the distance gives [[1|3²]] of the field strength.'},
      {text:'[[g|2]]',why:'The height is two radii, so r = 3R, and g depends on [[1|r²]].'}],
    explain:'g = [[Gm|r²]], with r from the centre. At the surface r = R; at a height of 2R, r = 3R. So the field strength is [[1|3²]] = [[1|9]] of its surface value.'},
  {title:'A bigger planet',q:'An exoplanet has 5 times the mass of the Earth and twice the Earth’s radius. The gravitational field strength at the Earth’s surface is g. What is the gravitational field strength at the surface of the exoplanet?',
    options:[{text:'1.25g',correct:true},
      {text:'2.5g',why:'g depends on [[1|r²]], not [[1|r]]: twice the radius divides g by 4.'},
      {text:'20g',why:'A bigger radius makes g smaller: divide by 2², do not multiply.'},
      {text:'0.8g',why:'That is the ratio upside down. g = [[Gm|r²]] grows with the mass: [[5|2²]] = 1.25.'}],
    explain:'g = [[Gm|r²]]. The mass is 5 times as big and r² is 2² = 4 times as big, so g is [[5|4]] = 1.25 times the Earth’s value.'},
  {title:'Same density',q:'A moon has the same density as the Earth and a quarter of the Earth’s radius. The gravitational field strength at the Earth’s surface is g. What is the gravitational field strength at the surface of the moon?',
    options:[{text:'[[g|4]]',correct:true},
      {text:'[[g|64]]',why:'The mass is [[1|64]] of the Earth’s, but the surface is also 4 times closer to the centre, which makes g 16 times bigger.'},
      {text:'16g',why:'That counts the smaller radius but not the smaller mass. With the same density, the mass goes with r³.'},
      {text:'[[g|16]]',why:'With the same density, m = ρ × [[4|3]]πr³, so g = [[Gm|r²]] is proportional to r, not to r².'}],
    explain:'m = ρ × [[4|3]]πr³, so g = [[Gm|r²]] = [[4|3]]πGρr. With the same density, g is proportional to r: a quarter of the radius gives a quarter of g.'},
  {title:'Two planets',q:'Planet X has three times the mass of planet Y and is twice as far from their star. What is [[gravitational force of the star on X|gravitational force of the star on Y]]?',
    options:[{text:'[[3|4]]',correct:true},
      {text:'[[3|2]]',why:'F = [[Gm₁m₂|r²]]: twice the distance divides the force by 2² = 4, not by 2.'},
      {text:'12',why:'A greater distance makes the force smaller: divide by 4, do not multiply.'},
      {text:'[[4|3]]',why:'That is the ratio upside down: the force is proportional to the planet’s mass, so X’s extra mass makes its force bigger.'}],
    explain:'F = [[Gm₁m₂|r²]]. Three times the mass multiplies F by 3; twice the distance divides it by 2² = 4. So the ratio is [[3|4]].'},
  {title:'Potential and distance',q:'The gravitational potential at a distance r from the centre of a planet is V. What is the gravitational potential at a distance 3r?',
    options:[{text:'[[V|3]]',correct:true},
      {text:'[[V|9]]',why:'The field strength follows an inverse square law, but the potential is V<sub>grav</sub> = −[[Gm|r]], proportional to [[1|r]].'},
      {text:'3V',why:'V is negative and rises towards zero further out, so it gets smaller in size, not bigger.'},
      {text:'−[[V|3]]',why:'The potential stays negative everywhere at a finite distance. Only its size changes: [[1|3]] as big.'}],
    explain:'V<sub>grav</sub> = −[[Gm|r]], so V is proportional to [[1|r]]. At 3r the potential is [[V|3]]: still negative, but closer to zero.'}
]);

/* ================= 5. EXPLAIN (MC: definitions and statements) ================= */
// The best five, one at a time: what a gravitational field is, both fields compared, equipotential spacing, why not mgΔh, weightless.
quickCheck('explain','Which statement?',[
  {title:'The definition',q:'Which statement describes a gravitational field?',
    options:[{text:'A region where a mass experiences a force',correct:true},
      {text:'A region where a charge experiences a force',why:'That is an electric field. A gravitational field exerts forces on masses.'},
      {text:'The force per unit mass at a point',why:'That defines the gravitational field strength, g = [[F|m]], not the field itself.'},
      {text:'The work done per unit mass in bringing a mass from infinity to a point',why:'That is the gravitational potential at the point.'}],
    explain:'A gravitational field is a region where a mass experiences a force. The gravitational field strength at a point is the force per unit mass there, g = [[F|m]].'},
  {title:'Both fields',q:'Which statement applies to both the gravitational field of a point mass and the electric field of a point charge?',
    options:[{text:'The field strength is inversely proportional to the square of the distance from the point',correct:true},
      {text:'The force can be attractive or repulsive',why:'Only electric forces can repel. Gravitational forces are always attractive.'},
      {text:'The potential is negative everywhere',why:'The electric potential near a positive charge is positive. Gravitational potential is always negative.'},
      {text:'The field acts on any particle that has mass',why:'An electric field exerts forces on charges, not on masses: a neutron has mass but feels no electric force.'}],
    explain:'Both fields obey an inverse square law (for point masses or charges) and both have an infinite range. Differences: electric fields can be attractive or repulsive, gravitational fields only attractive; electric fields exert forces on charges, gravitational fields on masses.'},
  {title:'Equipotentials',q:'Equipotential surfaces around the Earth are drawn at equal steps of gravitational potential. They get further apart further from the Earth. Why?',
    options:[{text:'The gravitational potential is proportional to [[1|r]]',correct:true},
      {text:'The gravitational field gets stronger further from the Earth',why:'The field gets weaker further out: g = [[Gm|r²]].'},
      {text:'The gravitational field strength is constant above the Earth',why:'If g were constant (a uniform field), equal steps of potential would be equally spaced.'},
      {text:'The gravitational potential is zero at the Earth’s surface',why:'V<sub>grav</sub> is zero only at infinity. At the surface it is −[[GM|R]], its most negative value outside the Earth.'}],
    explain:'V<sub>grav</sub> = −[[GM|r]], and G and M are constant, so V is proportional to [[1|r]]. The potential changes more slowly with distance further out, so the equipotential surfaces become further apart with increasing distance from the Earth.'},
  {title:'Not mgΔh',q:'A student uses ΔE<sub>grav</sub> = mgΔh, with g = 9.81 N kg⁻¹, to calculate the energy needed to lift a satellite to a height of three Earth radii. Why is this not valid?',
    options:[{text:'g is not constant: the field is not uniform over this distance',correct:true},
      {text:'The satellite’s mass decreases as it rises',why:'Mass does not depend on where the satellite is. Its weight changes, because g changes.'},
      {text:'ΔE<sub>grav</sub> = mgΔh only works for objects falling, not rising',why:'It works both ways, but only where g is the same over the whole height Δh.'},
      {text:'The gravitational potential energy is negative',why:'The change in E<sub>grav</sub> can still be found from potentials: ΔE<sub>grav</sub> = mΔV<sub>grav</sub>.'}],
    explain:'mgΔh assumes a uniform field. Over three Earth radii g falls to [[1|16]] of its surface value, so use ΔE<sub>grav</sub> = mΔV<sub>grav</sub> with V<sub>grav</sub> = −[[GM|r]].'},
  {title:'Weightless',q:'Astronauts in a space station orbiting the Earth are often described as weightless. Which statement explains this?',
    options:[{text:'They are in free fall: their weight acts as the centripetal force, so there is no contact force on them',correct:true},
      {text:'There is no gravity at the height of the station',why:'g is still about 90% of its surface value a few hundred kilometres up. Gravity keeps the station in orbit.'},
      {text:'The centrifugal force balances their weight',why:'There is no outward force. The only force is their weight, which is the resultant force, towards the centre of the Earth.'},
      {text:'The station shields them from the Earth’s gravitational field',why:'A gravitational field cannot be shielded.'}],
    explain:'The astronauts and the station are in free fall round the Earth. The weight of each astronaut acts as the centripetal force, so the floor pushes on them with no contact force, and they feel weightless.'}
]);

/* ================= 6. WHICH ROW? (MC: a table of properties) ================= */
// The best four: the satellite's mass, round an elliptical orbit, moving to a higher orbit, two protons.
quickCheck('whichrow','Which row is correct?',[
  rowQ({title:'Twice the mass',q:'Satellites P and Q are in the same circular orbit around the Earth. Q has twice the mass of P. Which row compares Q with P?',cols:['Orbital speed of Q','Gravitational force on Q'],
    rows:[{c:['the same as P','twice that on P'],ok:true},
      {c:['twice that of P','twice that on P'],why:'v = √([[GM|r]]): the satellite’s own mass cancels, so the speed does not depend on it.'},
      {c:['the same as P','the same as on P'],why:'F = [[GMm|r²]] is proportional to the satellite’s mass m.'},
      {c:['half that of P','twice that on P'],why:'Twice the force acts on twice the mass, so the acceleration, and the speed, are the same.'}],
    explain:'F = [[GMm|r²]] doubles with m, but so does the mass to be accelerated: [[GMm|r²]] = [[mv²|r]] gives v = √([[GM|r]]), with no m in it.'}),
  rowQ({title:'Towards the Sun',q:'A comet is moving from its furthest point towards the Sun in an elliptical orbit. Which row describes what happens to the comet?',cols:['Gravitational force on it','Gravitational potential energy','Speed'],
    rows:[{c:['increases','decreases','increases'],ok:true},
      {c:['increases','increases','increases'],why:'Closer to the Sun, V<sub>grav</sub> = −[[GM|r]] is more negative, so E<sub>grav</sub> decreases. That energy becomes kinetic energy.'},
      {c:['decreases','decreases','increases'],why:'F = [[GMm|r²]]: as r gets smaller, the force gets bigger.'},
      {c:['increases','decreases','decreases'],why:'The loss of gravitational potential energy becomes kinetic energy, so the comet speeds up.'}],
    explain:'As r decreases, F = [[GMm|r²]] increases, and E<sub>grav</sub> = mV<sub>grav</sub> becomes more negative, so it decreases. The energy lost becomes kinetic energy, so the comet speeds up.'}),
  rowQ({title:'A higher orbit',q:'A space probe moves from a low circular orbit around Mars to a higher circular orbit. Which row describes the change?',cols:['Gravitational force on it','Gravitational potential energy','Orbital period'],
    rows:[{c:['decreases','increases','increases'],ok:true},
      {c:['decreases','decreases','increases'],why:'Further out V<sub>grav</sub> = −[[GM|r]] is less negative, so E<sub>grav</sub> increases.'},
      {c:['decreases','increases','decreases'],why:'T² = [[4π²r³|GM]], so a bigger r gives a longer period.'},
      {c:['increases','increases','increases'],why:'F = [[GMm|r²]]: further from Mars the force is smaller.'}],
    explain:'Further out the gravitational force is smaller (F = [[GMm|r²]]), the potential energy is greater (less negative), and the period is longer: T² = [[4π²r³|GM]].'}),
  rowQ({title:'Two protons',q:'Which row describes the forces between two protons a small distance apart?',cols:['Gravitational force','Electric force','Larger force'],
    rows:[{c:['attractive','repulsive','electric'],ok:true},
      {c:['attractive','repulsive','gravitational'],why:'The electric force between two protons is about 10³⁶ times bigger than the gravitational force.'},
      {c:['repulsive','repulsive','electric'],why:'Gravitational forces are always attractive.'},
      {c:['attractive','attractive','electric'],why:'Two protons have charges of the same sign, so the electric force between them is repulsive.'}],
    explain:'The gravitational force is attractive and the electric force between like charges is repulsive. Both follow an inverse square law, so their ratio is the same at any distance, and the electric force is far bigger.'})
]);
