/* ================= Materials (TODO 6r, 19 Dec 2026): IAL 27–32, in the IAL/IB format =================
   Built by tools/materials-ial/build.py into materials-ial.html (LV 'ial'). Edit the source, never the built page. IAL only: IB A.2 and
   A.3 are not in Alex's IB order (tools/handoffs/ial-workouts.md, Unit 1), so there is no IB twin.
   Format (tools/handoffs/ial-workouts.md, Alex 6 Dec 2026): Calculations (one question on screen per equation, Next question cycles
   through its kinds), then three multiple-choice tabs. No animation tab: the handoff's frame, animations/hookes-law.html, is IGCSE core
   practical 1.22's animation, and a workout never frames a practical's animation (CLAUDE.md, "Core practicals"; the same call as 6q,
   where Alex chose a new animation instead, TODO 9al). Whether to frame it anyway is a "For Alex" question on 6r in tools/QUEUE.md.
   The tab row links to CP3, the Young modulus practical (young-modulus-practical.html, added 20 Dec 2026, TODO 5j).
   Which three MC kinds: counted in the IAL Past Paper Index (19 Dec 2026; 125 MCQs on spec 27–32 across WPH11, WPH01, 6PH01, 8PH0/02,
   9PH0/02 and WPH05): ratio and scaling (springs in series and in parallel, a stiffer spring or a larger force, a wire of another length
   or diameter, the energy when the force changes), about 40; reading or choosing a graph (stiffness from a length–force graph, energy
   from the area, a curved force–extension graph, the Young modulus from the gradient, comparing two stress–strain graphs), about 33; the
   terms and properties (limit of proportionality, elastic limit, yield point, what a large Young modulus means, stiffness against the
   Young modulus), about 26. About 15 are single-equation values (left to Calculations) and about 6 are practical skills (left to CP3).
   So: Ratio, Read the Graph and Explain.
   Question kinds modelled on (scenario, numbers and wording changed; nothing copied; R = reserved, for the kind only):
   Ratio: 9PH0/02 Nov 2021 Q3, 6PH01 Jan 2010 Q7, WPH11 Jun 2023 Q10 R (two springs in series); WPH11 Jun 2022 Q7 R, Oct 2022 Q8 R,
   9PH0/02 Jun 2019 Q2, WPH01 Jun 2019 Q4 (the energy in springs side by side); WPH11 Jan 2025 Q6 R, WPH01 Jun 2014 Q5, WPH11 Oct 2019
   Q10 (a stiffer spring and a larger force); 6PH01 Jun 2012 Q3, WPH01 Jan 2018 Q8, 9PH0/02 Jun 2024 Q10, WPH11 Oct 2023 Q8 R, Jan 2026
   Q8 R (a wire of another length and diameter); 9PH0/02 Oct 2020 Q3, WPH11 Oct 2025 Q15(b) R (the energy when the force is multiplied);
   WPH11 Jan 2022 Q8 R, 6PH01 Jun 2017 Q10 (the breaking force of a thicker rope).
   Read the Graph: WPH11 Jan 2024 Q7 R, Jun 2024 Q5 R, 6PH01 Jun 2009 Q4 (stiffness from a length–force graph); WPH11 Jan 2026 Q9 R, Jun
   2023 Q4 R, 8PH0/02 Jun 2023 Q8, WPH01 Jun 2018 Q6 (the change in energy from a force–extension graph); WPH01 Oct 2016 Q6, WPH11 Oct
   2025A Q7 R, Oct 2022 Q6 R (the work done from a curved force–extension graph); WPH11 Jun 2022 Q4 R, Jan 2025 Q1 R, WPH01 Jan 2019 Q2
   (the Young modulus from the gradient); 9PH0/02 Specimen Q5, 6PH01 Jan 2010 Q8 and Q9, 8PH0/02 Specimen Q2, WPH11 Jan 2024 Q9 R
   (comparing two stress–strain graphs: which row).
   Explain: WPH01 Jan 2015 Q9, WPH11 Jan 2020 Q9 R (the limit of proportionality, elastic limit and yield point on a graph: which row);
   WPH11 Jun 2026 Q3 R, Jan 2025 Q4 R, Oct 2024 Q7 R (a wire loaded beyond its elastic limit); WPH11 Oct 2023 Q3 R, Jun 2023 Q20(a) R,
   8PH0/02 Jun 2019 Q1 (describing the yield point); WPH11 Jan 2021 Q5 R, Jun 2021 Q17(a) R (a longer wire: Young modulus and stiffness,
   which row); WPH11 Oct 2022 Q5 R, WPH01 Oct 2016 Q19(a), WPH11 Jan 2020 Q18(a) R (what a large Young modulus means); WPH11 Jun 2019
   Q6, WPH01 Jun 2015 Q14(b)(i) (the stress–strain graph of a ductile metal: options are sketches).
   Calculations: WPH01 Jun 2017 Q8, WPH11 Oct 2025A Q2 R, WPH01 Jun 2016 Q14(b), 8PH0/02 Jun 2018 Q10(b) (ΔF = kΔx rearranged); WPH11
   Jun 2022 Q10 R, Oct 2024 Q12 R, WPH01 Jun 2019 Q2 (stiffness from two loads and two lengths, a new length); WPH11 Jun 2022 Q12(b) R,
   Oct 2024 Q18(a) R (a stress or a force); WPH01 Jun 2016 Q11, WPH11 Jan 2021 Q16(b)(ii) R, Oct 2021 Q14(c) R (a diameter or a breaking
   force from the breaking stress); WPH01 Specimen Q2, 6PH01 Jun 2013 Q2, Jan 2013 Q5, WPH11 Jan 2025 Q17(a) R (a strain, tensile or
   compressive); WPH01 Jun 2017 Q17(b)(ii) (a length at fracture); 8PH0/02 Jun 2019 Q9(a), WPH11 Jun 2025 Q17(b) R, Jun 2024 Q16(b) R, Jun
   2026 Q19(b) R, WPH01 Oct 2018 Q17(a)(i) (the Young modulus from F, d, x and Δx; an extension from E); 8PH0/02 Jun 2018 Q10(a), Nov
   2021 Q10(b), WPH01 Jun 2017 Q12(b), WPH11 Jan 2024 Q3 R (ΔE = ½FΔx rearranged); WPH11 Jun 2026 Q12 R, Jan 2022 Q16(b) R (the energy
   from a stiffness and a force).
   Feedback worded from the mark schemes: WPH11 Oct 2021 (Q14(a): "maximum value of force for which force is proportional to
   extension"); WPH11 Oct 2020 (Q16(a)(i): "beyond K, the force is no longer proportional to the extension"; Q16(a)(ii): "beyond L the
   spring will behave plastically", "will no longer return to its original length (once the deforming force is removed)", "permanently
   deformed"; Q16(c): "k is proportional to 1/Δx so k is halved"); WPH11 Jun 2022 (Q12(a): "the force / stress beyond which the cable
   does not return to its original length when the force / stress is removed"; Q7: "springs in series increase the extension and springs
   in parallel decrease the extension for the same force"); WPH11 Jun 2023 (Q20(a): "stress value at/beyond which a material undergoes a
   sudden or large plastic deformation"; Q4: "area under graph", "work done is not the gradient of the graph"); WPH11 Oct 2023 (Q3:
   "the elastic limit relates to what happens when the deforming force is removed", "Hooke's law is when force ∝ extension"); WPH11 Oct
   2022 (Q5: "Young modulus is not the breaking stress", "not the density", "not the elastic limit"); WPH11 Jan 2020 (Q18(a): "ratio of
   stress to strain"); WPH11 Jun 2021 (Q17(a): "stiffness k = F/Δx so stiffness decreases (if extension increases)"); WPH11 Jan 2023
   (Q14(a): "material returns to original shape/size when stress/force/tension removed"; Q14(b)(i): "determines gradient using > half
   drawn line"); WPH11 Jan 2024 (Q9: "P has a smaller breaking stress than Q", "initial gradient greater"; Q11(b): "Eel = area under
   force-extension graph").
   g = 9.81 N kg⁻¹. Equations as on the IAL formula sheet: ΔF = kΔx, σ = F/A, ε = Δx/x, E = σ/ε, ΔE<sub>el</sub> = ½FΔx. */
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

// a graph with numbers for Read the Graph and Explain (copied from tools/motion-ial/content.js, with labels that need no dot):
// mgraph() with a real minus sign on the ticks and marked points [{x, y, L, dx, dy, a, dot}]; o.second adds a dashed second line
function mGraph(o,marks){
  const base=Object.assign({W:440,H:250,pl:58,pb:46},o);
  const g0=mgraph(base);let ex='';
  if(o.second)ex+='<polyline class="g-line g-line-b" points="'+o.second.map(p=>g0.gx(p[0]).toFixed(1)+','+g0.gy(p[1]).toFixed(1)).join(' ')+'"/>';
  (marks||[]).forEach(m=>{const cx=g0.gx(m.x),cy=g0.gy(m.y);
    if(m.dot!==false)ex+='<circle cx="'+cx.toFixed(1)+'" cy="'+cy.toFixed(1)+'" r="4.5" fill="var(--accent)"/>';
    if(m.L)ex+='<text class="g-lab2" x="'+(cx+(m.dx||0)).toFixed(1)+'" y="'+(cy+(m.dy||-11)).toFixed(1)+'" text-anchor="'+(m.a||'middle')+'">'+m.L+'</text>';});
  const g=mgraph(Object.assign({},base,{extra:ex}));
  return '<span class="qc-graph">'+g.svg.replace(/>-(\d)/g,'>−$1')+'</span>';
}
// points along y = f(x) from a to b
const curve=(f,a,b,n)=>{const p=[];for(let i=0;i<=(n||40);i++){const x=a+(b-a)*i/(n||40);p.push([+x.toFixed(4),+f(x).toFixed(4)]);}return p;};
const areaW=d=>Math.PI*d*d/4;

/* ================= 1. CALCULATIONS: one question on screen per card, Next question cycles its kinds ================= */
// Hooke's law, ΔF = kΔx. The first kind: k, Δx or ΔF rearranged (cm to m). The second: two steps (k from a mass and two lengths,
// k from two loads and two lengths, or a new length from k and a mass).
const hk_q1=rnd=>{
  const P=calcPick(rnd,[['A spring in the landing leg of a drone is compressed by 1.5 cm by a force of 36 N. The stiffness of the spring is','k',36,0.015,'1.5 cm = 0.015 m'],
    ['A spring of stiffness 25 N m⁻¹ hangs from a clamp. A force of 2.0 N is added to it. The extension of the spring is','x',25,2.0],
    ['A suspension spring on a Mars rover has a stiffness of 1.6 × 10⁴ N m⁻¹. When the rover drives over a rock, the spring is compressed by 2.4 cm. The force on the spring is','F',1.6e4,0.024,'2.4 cm = 0.024 m'],
    ['A bungee rope behaves like a spring of stiffness 85 N m⁻¹. At the lowest point of a jump it is stretched by 18 m. The tension in the rope is','F',85,18,'18 m']]);
  if(P[1]==='k'){const F=P[2],x=P[3],k=mo_r(F/x);
    return {q:P[0],unit:'N m⁻¹',answer:k,hints:['Change the compression to metres, substitute into ΔF = kΔx, then rearrange for k.'],
      working:'ΔF = '+N(F)+' N<br>Δx = '+P[4]+'||ΔF = kΔx<br>'+N(F)+' = k × '+N(x)+'<br>k = [['+N(F)+'|'+N(x)+']]<br>k = '+W3(k)+' N m⁻¹'};}
  if(P[1]==='x'){const k=P[2],F=P[3],x=mo_r(F/k);
    return {q:P[0],unit:'m',answer:x,hints:['Substitute into ΔF = kΔx, then rearrange for Δx.'],
      working:'k = '+N(k)+' N m⁻¹<br>ΔF = '+N(F)+' N||ΔF = kΔx<br>'+N(F)+' = '+N(k)+'Δx<br>Δx = [['+N(F)+'|'+N(k)+']]<br>Δx = '+W3(x)+' m'};}
  const k=P[2],x=P[3],F=mo_r(k*x);
  return {q:P[0],unit:'N',answer:F,hints:['Use metres for Δx, then substitute into ΔF = kΔx.'],
    working:'k = '+N(k)+' N m⁻¹<br>Δx = '+P[4]+'||ΔF = kΔx<br>ΔF = '+N(k)+' × '+N(x)+'<br>ΔF = '+W3(F)+' N'};};
const hk_q2=rnd=>{
  const k=calcPick(rnd,['mass','loads','length']);
  if(k==='mass'){const P=calcPick(rnd,[['A spring is 12.0 cm long with nothing on it. When a 250 g mass hangs from it, it is 17.5 cm long. The stiffness of the spring is',0.250,12.0,17.5,'250 g = 0.250 kg'],
      ['A robot’s gripper spring is 4.0 cm long. When the gripper holds a 150 g can, the spring is 5.2 cm long. The stiffness of the spring is',0.150,4.0,5.2,'150 g = 0.150 kg']]);
    const m=P[1],F=m*G,x=(P[3]-P[2])/100,kk=mo_r(F/x);
    return {q:P[0],unit:'N m⁻¹',answer:kk,hints:['The force is the weight of the mass: W = mg.','The extension is the change in length, not the new length. Use metres.'],
      working:'m = '+P[4]+'<br>Δx = '+P[3]+' − '+P[2]+' = '+mo_f((P[3]-P[2]),2)+' cm = '+N(x)+' m||ΔF = mg<br>ΔF = '+N(m)+' × 9.81<br>ΔF = '+W4(F)+' N<br>ΔF = kΔx<br>'+W4(F)+' = k × '+N(x)+'<br>k = [['+W4(F)+'|'+N(x)+']]<br>k = '+W3(kk)+' N m⁻¹'};}
  if(k==='loads'){const P=calcPick(rnd,[['A spring is 20.0 cm long when it holds a 2.0 N load, and 26.0 cm long when it holds a 5.0 N load. It obeys Hooke’s law. The stiffness of the spring is',2.0,20.0,5.0,26.0],
      ['A spring in a seat is 15.0 cm long under a force of 120 N and 12.0 cm long under a force of 300 N. It obeys Hooke’s law. The stiffness of the spring is',120,15.0,300,12.0]]);
    const dF=P[3]-P[1],dx=Math.abs(P[4]-P[2])/100,kk=mo_r(dF/dx);
    return {q:P[0],unit:'N m⁻¹',answer:kk,hints:['ΔF = kΔx uses the change in force and the change in length it causes.','ΔF = '+N(P[3])+' − '+N(P[1])+' N. Change the change in length to metres.'],
      working:'ΔF = '+N(P[3])+' − '+N(P[1])+' = '+N(dF)+' N<br>Δx = '+mo_f(Math.abs(P[4]-P[2]),2)+' cm = '+N(dx)+' m||ΔF = kΔx<br>'+N(dF)+' = k × '+N(dx)+'<br>k = [['+N(dF)+'|'+N(dx)+']]<br>k = '+W3(kk)+' N m⁻¹'};}
  const P=calcPick(rnd,[['A spring of stiffness 40 N m⁻¹ is 15.0 cm long with nothing on it. A 0.30 kg mass is hung from it. The new length of the spring is',40,0.150,0.30],
    ['A spring of stiffness 120 N m⁻¹ is 25.0 cm long with nothing on it. A 0.80 kg mass is hung from it. The new length of the spring is',120,0.250,0.80]]);
  const kk=P[1],L=P[2],m=P[3],F=m*G,x=F/kk,Ln=mo_r(L+x);
  return {q:P[0],unit:'m',answer:Ln,hints:['The force is the weight of the mass: W = mg. Find the extension from ΔF = kΔx.','The new length is the original length plus the extension. Use metres.'],
    working:'k = '+N(kk)+' N m⁻¹<br>x = '+N(L)+' m<br>m = '+N(m)+' kg||ΔF = mg<br>ΔF = '+N(m)+' × 9.81<br>ΔF = '+W4(F)+' N<br>ΔF = kΔx<br>'+W4(F)+' = '+N(kk)+'Δx<br>Δx = [['+W4(F)+'|'+N(kk)+']]<br>Δx = '+W4(x)+' m<br>new length = '+N(L)+' + '+W4(x)+'<br>new length = '+W3(Ln)+' m'};};

// Stress, σ = F/A. The first kind: a stress or a force, with the area given (mm² to m²). The second: two steps through the area of a
// circle from a diameter (a stress, the greatest tension, or the smallest diameter for a load).
const ss_q1=rnd=>{
  const P=calcPick(rnd,[['A steel cable of cross-sectional area 2.5 × 10⁻⁵ m² holds a lift with a tension of 3.0 kN. The stress in the cable is','s',3000,2.5e-5,'3.0 kN = 3000 N','2.5 × 10⁻⁵ m²'],
    ['A climbing rope has a cross-sectional area of 75 mm². It holds a climber with a tension of 900 N. The tensile stress in the rope is','s',900,75e-6,'900 N','75 mm² = 75 × 10⁻⁶ m²'],
    ['A titanium rod in a robot arm has a breaking stress of 9.0 × 10⁸ Pa and a cross-sectional area of 12 mm². The force needed to break it is','F',9.0e8,12e-6,'9.0 × 10⁸ Pa','12 mm² = 12 × 10⁻⁶ m²'],
    ['A concrete pillar has a cross-sectional area of 0.16 m². The compressive stress in it is 2.5 × 10⁶ Pa. The force on the pillar is','F',2.5e6,0.16,'2.5 × 10⁶ Pa','0.16 m²']]);
  if(P[1]==='s'){const F=P[2],A=P[3],s=mo_r(F/A);
    return {q:P[0],unit:'Pa',answer:s,hints:['Use newtons and m² (1 mm² = 10⁻⁶ m²), then substitute into σ = [[F|A]].'],
      working:'F = '+P[4]+'<br>A = '+P[5]+'||σ = [[F|A]]<br>σ = [['+N(F)+'|'+N(A)+']]<br>σ = '+W3(s)+' Pa'};}
  const s=P[2],A=P[3],F=mo_r(s*A);
  return {q:P[0],unit:'N',answer:F,hints:['Substitute into σ = [[F|A]] with the area in m² (1 mm² = 10⁻⁶ m²), then rearrange for F.'],
    working:'σ = '+P[4]+'<br>A = '+P[5]+'||σ = [[F|A]]<br>'+N(s)+' = [[F|'+N(A)+']]<br>F = '+N(s)+' × '+N(A)+'<br>F = '+W3(F)+' N'};};
const ss_q2=rnd=>{
  const P=calcPick(rnd,[['A copper wire of diameter 0.50 mm has a tension of 12 N. The stress in the wire is','s',0.50,12],
    ['A fishing line of diameter 0.40 mm has a breaking stress of 6.0 × 10⁸ Pa. The greatest tension it can take is','F',0.40,6.0e8,'6.0 × 10⁸ Pa'],
    ['A steel cable must hold a load of 1500 N. The breaking stress of the steel is 4.0 × 10⁸ Pa. The smallest diameter the cable can have is','d',1500,4.0e8,'4.0 × 10⁸ Pa']]);
  if(P[1]==='s'){const d=P[2]/1000,A=areaW(d),F=P[3],s=mo_r(F/A);
    return {q:P[0],unit:'Pa',answer:s,hints:['Find the cross-sectional area first: A = [[πd²|4]], with d in metres.','Then σ = [[F|A]].'],
      working:'d = '+P[2]+' mm = '+N(d)+' m<br>F = '+N(F)+' N||A = [[πd²|4]]<br>A = [[π × ('+N(d)+')²|4]]<br>A = '+W4(A)+' m²<br>σ = [[F|A]]<br>σ = [['+N(F)+'|'+W4(A)+']]<br>σ = '+W3(s)+' Pa'};}
  if(P[1]==='F'){const d=P[2]/1000,A=areaW(d),s=P[3],F=mo_r(s*A);
    return {q:P[0],unit:'N',answer:F,hints:['Find the cross-sectional area first: A = [[πd²|4]], with d in metres.','At the breaking stress, σ = [[F|A]], rearranged for F.'],
      working:'d = '+P[2]+' mm = '+N(d)+' m<br>σ = '+P[4]+'||A = [[πd²|4]]<br>A = [[π × ('+N(d)+')²|4]]<br>A = '+W4(A)+' m²<br>σ = [[F|A]]<br>'+N(s)+' = [[F|'+W4(A)+']]<br>F = '+N(s)+' × '+W4(A)+'<br>F = '+W3(F)+' N'};}
  const F=P[2],s=P[3],A=F/s,d=mo_r(Math.sqrt(4*A/Math.PI));
  return {q:P[0],unit:'m',answer:d,hints:['The stress must not be more than the breaking stress. Use σ = [[F|A]] to find the smallest area.','Then A = [[πd²|4]], rearranged for d.'],
    working:'F = '+N(F)+' N<br>σ = '+P[4]+'||σ = [[F|A]]<br>'+N(s)+' = [['+N(F)+'|A]]<br>A = [['+N(F)+'|'+N(s)+']]<br>A = '+W4(A)+' m²<br>A = [[πd²|4]]<br>d² = [[4 × '+W4(A)+'|π]]<br>d = '+W3(d)+' m'};};

// Strain, ε = Δx/x. The first kind: a strain (tensile or compressive) or an extension. The second: two steps (a length at fracture, or
// the original length from the stretched length).
const sn_q1=rnd=>{
  const P=calcPick(rnd,[['A steel wire 2.50 m long is stretched by 1.8 mm. The strain in the wire is','e',1.8e-3,2.50,'1.8 mm = 1.8 × 10⁻³ m','2.50 m'],
    ['A rubber cord for a catapult stretches from 40 cm to 52 cm. The strain in the cord is','e',0.12,0.40,'52 − 40 = 12 cm = 0.12 m','40 cm = 0.40 m'],
    ['A foam block 8.0 cm tall is squashed until it is 6.5 cm tall. The compressive strain is','e',0.015,0.080,'8.0 − 6.5 = 1.5 cm = 0.015 m','8.0 cm = 0.080 m'],
    ['A nylon guitar string 0.65 m long has a strain of 0.015. The extension of the string is','x',0.015,0.65]]);
  if(P[1]==='e'){const dx=P[2],x=P[3],e=mo_r(dx/x);
    return {q:P[0],unit:'',answer:e,hints:['Strain = [[extension|original length]], with both lengths in the same unit. It has no unit.'],
      working:'Δx = '+P[4]+'<br>x = '+P[5]+'||ε = [[Δx|x]]<br>ε = [['+N(dx)+'|'+N(x)+']]<br>ε = '+W3(e)};}
  const e=P[2],x=P[3],dx=mo_r(e*x);
  return {q:P[0],unit:'m',answer:dx,hints:['Substitute into ε = [[Δx|x]], then rearrange for Δx.'],
    working:'ε = '+N(e)+'<br>x = '+N(x)+' m||ε = [[Δx|x]]<br>'+N(e)+' = [[Δx|'+N(x)+']]<br>Δx = '+N(e)+' × '+N(x)+'<br>Δx = '+W3(dx)+' m'};};
const sn_q2=rnd=>{
  const P=calcPick(rnd,[['A copper tube 0.75 m long is stretched until it breaks. The strain at fracture is 0.15. The length of the tube when it breaks is','L',0.75,0.15],
    ['A spider’s thread 0.040 m long is stretched to a strain of 0.30. The length of the stretched thread is','L',0.040,0.30],
    ['A steel wire is 3.006 m long when it is under a tensile strain of 2.0 × 10⁻³. The length of the wire with no load on it is','x',3.006,2.0e-3,'2.0 × 10⁻³']]);
  if(P[1]==='L'){const x=P[2],e=P[3],dx=e*x,L=mo_r(x+dx);
    return {q:P[0],unit:'m',answer:L,hints:['Find the extension from ε = [[Δx|x]].','The length when stretched is the original length plus the extension.'],
      working:'x = '+N(x)+' m<br>ε = '+N(e)+'||ε = [[Δx|x]]<br>'+N(e)+' = [[Δx|'+N(x)+']]<br>Δx = '+N(e)+' × '+N(x)+'<br>Δx = '+W4(dx)+' m<br>length = '+N(x)+' + '+W4(dx)+'<br>length = '+W3(L)+' m'};}
  const Ls=P[2],e=P[3],x=mo_r(Ls/(1+e),4);
  return {q:P[0],unit:'m',answer:x,tol:0.0015,hints:['The stretched length is the original length x plus the extension Δx = εx, so it is x + εx = x(1 + ε).','Keep 4 significant figures in the working: the extension is only a few millimetres.'],
    working:'stretched length = '+N(Ls)+' m<br>ε = '+P[4]+'||Δx = εx<br>x + εx = '+N(Ls)+'<br>x(1 + '+N(e)+') = '+N(Ls)+'<br>'+N(1+e)+'x = '+N(Ls)+'<br>x = [['+N(Ls)+'|'+N(1+e)+']]<br>x = '+mo_f(x,4)+' m'};};

// The Young modulus, E = σ/ε. The first kind: E, a strain or a stress. The second: the whole chain from a force, a diameter, a length and
// an extension (E, or an extension from E).
const ym_q1=rnd=>{
  const P=calcPick(rnd,[['A sample of steel has a tensile stress of 2.4 × 10⁸ Pa and a strain of 1.2 × 10⁻³. The Young modulus of the steel is','E',2.4e8,1.2e-3,'2.4 × 10⁸ Pa','1.2 × 10⁻³'],
    ['A nylon fibre has a Young modulus of 3.0 × 10⁹ Pa. The stress in it is 6.0 × 10⁷ Pa. The strain is','e',3.0e9,6.0e7,'3.0 × 10⁹ Pa','6.0 × 10⁷ Pa'],
    ['Bone has a Young modulus of 1.8 × 10¹⁰ Pa. A leg bone is under a compressive strain of 5.0 × 10⁻⁴. The compressive stress in it is','s',1.8e10,5.0e-4,'1.8 × 10¹⁰ Pa','5.0 × 10⁻⁴']]);
  if(P[1]==='E'){const s=P[2],e=P[3],E=mo_r(s/e);
    return {q:P[0],unit:'Pa',answer:E,hints:['Young modulus = [[stress|strain]].'],
      working:'σ = '+P[4]+'<br>ε = '+P[5]+'||E = [[σ|ε]]<br>E = [['+N(s)+'|'+N(e)+']]<br>E = '+W3(E)+' Pa'};}
  if(P[1]==='e'){const E=P[2],s=P[3],e=mo_r(s/E);
    return {q:P[0],unit:'',answer:e,hints:['Substitute into E = [[σ|ε]], then rearrange for ε. Strain has no unit.'],
      working:'E = '+P[4]+'<br>σ = '+P[5]+'||E = [[σ|ε]]<br>'+N(E)+' = [['+N(s)+'|ε]]<br>ε = [['+N(s)+'|'+N(E)+']]<br>ε = '+W3(e)};}
  const E=P[2],e=P[3],s=mo_r(E*e);
  return {q:P[0],unit:'Pa',answer:s,hints:['Substitute into E = [[σ|ε]], then rearrange for σ.'],
    working:'E = '+P[4]+'<br>ε = '+P[5]+'||E = [[σ|ε]]<br>'+N(E)+' = [[σ|'+N(e)+']]<br>σ = '+N(E)+' × '+N(e)+'<br>σ = '+W3(s)+' Pa'};};
const ym_q2=rnd=>{
  const P=calcPick(rnd,[['A copper wire 2.00 m long and 0.56 mm in diameter extends by 2.7 mm when the tension in it is 40 N. The Young modulus of copper is','E',2.00,0.56,40,2.7],
    ['A steel guitar string 0.65 m long and 0.30 mm in diameter has a tension of 60 N. The Young modulus of steel is 2.0 × 10¹¹ Pa. The extension of the string is','x',0.65,0.30,60,2.0e11,'2.0 × 10¹¹ Pa'],
    ['A tether for a space probe’s instrument boom is a nylon cord 1.50 m long and 2.0 mm in diameter. Under a tension of 75 N it extends by 12 mm. The Young modulus of the nylon is','E',1.50,2.0,75,12]]);
  const L=P[2],d=P[3]/1000,F=P[4],A=areaW(d),s=F/A;
  if(P[1]==='E'){const dx=P[5]/1000,e=dx/L,E=mo_r(s/e);
    return {q:P[0],unit:'Pa',answer:E,hints:['Stress: find the area first, A = [[πd²|4]] with d in metres, then σ = [[F|A]].','Strain: ε = [[Δx|x]], with both in metres. Then E = [[σ|ε]].'],
      working:'x = '+N(L)+' m<br>d = '+P[3]+' mm = '+N(d)+' m<br>F = '+N(F)+' N<br>Δx = '+P[5]+' mm = '+N(dx)+' m||A = [[πd²|4]] = [[π × ('+N(d)+')²|4]] = '+W4(A)+' m²<br>σ = [[F|A]] = [['+N(F)+'|'+W4(A)+']] = '+W4(s)+' Pa<br>ε = [[Δx|x]] = [['+N(dx)+'|'+N(L)+']] = '+W4(e)+'<br>E = [[σ|ε]]<br>E = [['+W4(s)+'|'+W4(e)+']]<br>E = '+W3(E)+' Pa'};}
  const E=P[5],e=s/E,dx=mo_r(e*L);
  return {q:P[0],unit:'m',answer:dx,hints:['Stress: find the area first, A = [[πd²|4]] with d in metres, then σ = [[F|A]].','Then the strain from E = [[σ|ε]], and the extension from ε = [[Δx|x]].'],
    working:'x = '+N(L)+' m<br>d = '+P[3]+' mm = '+N(d)+' m<br>F = '+N(F)+' N<br>E = '+P[6]+'||A = [[πd²|4]] = [[π × ('+N(d)+')²|4]] = '+W4(A)+' m²<br>σ = [[F|A]] = [['+N(F)+'|'+W4(A)+']] = '+W4(s)+' Pa<br>E = [[σ|ε]]<br>'+N(E)+' = [['+W4(s)+'|ε]]<br>ε = '+W4(e)+'<br>ε = [[Δx|x]]<br>'+W4(e)+' = [[Δx|'+N(L)+']]<br>Δx = '+W4(e)+' × '+N(L)+'<br>Δx = '+W3(dx)+' m'};};

// Elastic strain energy, ΔE_el = ½FΔx (while the material obeys Hooke's law). The first kind: an energy or an extension. The second:
// two steps through ΔF = kΔx (an energy from k and F, or the extension from k and the energy).
const el_q1=rnd=>{
  const P=calcPick(rnd,[['The rubber of a catapult obeys Hooke’s law. It is pulled back 18 cm by a force of 45 N. The elastic strain energy stored is','E',45,0.18,'18 cm = 0.18 m'],
    ['A steel rod extends by 0.50 mm when the tension in it is 2.0 kN. The elastic strain energy stored in the rod is','E',2000,5.0e-4,'0.50 mm = 5.0 × 10⁻⁴ m','2.0 kN = 2000 N'],
    ['A spring obeys Hooke’s law. It stores 0.60 J of elastic strain energy when the force stretching it is 12 N. The extension of the spring is','x',12,0.60]]);
  if(P[1]==='E'){const F=P[2],x=P[3],E=mo_r(0.5*F*x);
    return {q:P[0],unit:'J',answer:E,hints:['Use metres and newtons, then ΔE<sub>el</sub> = ½FΔx.'],
      working:'F = '+(P[5]||N(F)+' N')+'<br>Δx = '+P[4]+'||ΔE<sub>el</sub> = ½FΔx<br>ΔE<sub>el</sub> = ½ × '+N(F)+' × '+N(x)+'<br>ΔE<sub>el</sub> = '+W3(E)+' J'};}
  const F=P[2],E=P[3],x=mo_r(2*E/F);
  return {q:P[0],unit:'m',answer:x,hints:['Substitute into ΔE<sub>el</sub> = ½FΔx, then rearrange for Δx.'],
    working:'ΔE<sub>el</sub> = '+N(E)+' J<br>F = '+N(F)+' N||ΔE<sub>el</sub> = ½FΔx<br>'+N(E)+' = ½ × '+N(F)+' × Δx<br>'+N(E)+' = '+N(F/2)+'Δx<br>Δx = [['+N(E)+'|'+N(F/2)+']]<br>Δx = '+W3(x)+' m'};};
const el_q2=rnd=>{
  const P=calcPick(rnd,[['A spring of stiffness 200 N m⁻¹ is stretched by a force of 30 N. The elastic strain energy stored in it is','E',200,30],
    ['A launcher spring of stiffness 850 N m⁻¹ is compressed by a force of 68 N. The elastic strain energy stored in it is','E',850,68],
    ['A trampoline spring of stiffness 5000 N m⁻¹ stores 4.0 J of elastic strain energy. The extension of the spring is','x',5000,4.0]]);
  const k=P[2];
  if(P[1]==='E'){const F=P[3],x=F/k,E=mo_r(0.5*F*x);
    return {q:P[0],unit:'J',answer:E,hints:['Find the extension first: ΔF = kΔx.','Then ΔE<sub>el</sub> = ½FΔx.'],
      working:'k = '+N(k)+' N m⁻¹<br>F = '+N(F)+' N||ΔF = kΔx<br>'+N(F)+' = '+N(k)+'Δx<br>Δx = [['+N(F)+'|'+N(k)+']]<br>Δx = '+W4(x)+' m<br>ΔE<sub>el</sub> = ½FΔx<br>ΔE<sub>el</sub> = ½ × '+N(F)+' × '+W4(x)+'<br>ΔE<sub>el</sub> = '+W3(E)+' J'};}
  const E=P[3],x=mo_r(Math.sqrt(2*E/k));
  return {q:P[0],unit:'m',answer:x,hints:['ΔE<sub>el</sub> = ½FΔx, and the force is F = kΔx.','So ΔE<sub>el</sub> = ½ × kΔx × Δx = ½k(Δx)². Rearrange for Δx.'],
    working:'k = '+N(k)+' N m⁻¹<br>ΔE<sub>el</sub> = '+N(E)+' J||ΔE<sub>el</sub> = ½FΔx and F = kΔx<br>ΔE<sub>el</sub> = ½k(Δx)²<br>'+N(E)+' = ½ × '+N(k)+' × (Δx)²<br>(Δx)² = [['+N(2*E)+'|'+N(k)+']]<br>(Δx)² = '+W4(2*E/k)+'<br>Δx = '+W3(x)+' m'};};

{
  $('#panel-calc .acts').insertAdjacentHTML('beforebegin','<p class="consts">'+FR('<b>Data:</b> g = 9.81 N kg⁻¹. Area of a circle A = [[πd²|4]].<br>Give answers to 3 s.f. Strain has no unit: give it as a decimal.')+'</p>');
  calcAct('calc','Hooke’s law','',Object.assign([calcFix(hk_q1,1)],{cycle:[hk_q1,hk_q2]}),null,'ΔF = kΔx');
  calcAct('calc','Stress','',Object.assign([calcFix(ss_q1,2)],{cycle:[ss_q1,ss_q2]}),null,'σ = [[F|A]]');
  calcAct('calc','Strain','',Object.assign([calcFix(sn_q1,3)],{cycle:[sn_q1,sn_q2]}),null,'ε = [[Δx|x]]');
  calcAct('calc','The Young modulus','',Object.assign([calcFix(ym_q1,4)],{cycle:[ym_q1,ym_q2]}),null,'E = [[σ|ε]], with σ = [[F|A]] and ε = [[Δx|x]]');
  calcAct('calc','Elastic strain energy','',Object.assign([calcFix(el_q1,5)],{cycle:[el_q1,el_q2]}),null,'ΔE<sub>el</sub> = ½FΔx');
  for(let i=2;i>0;i--)pairActs('calc',0,1);   // each pair leaves the next two cards first; the last card is full width
}

/* ================= 2. RATIO MCQs: springs and wires ================= */
quickCheck('ratio','Which answer is correct?',[
  {title:'Two springs in a line',ctx:'Two identical springs, each of stiffness k, are joined end to end and hang from a support. A load hangs from the bottom spring.',
    q:'What is the stiffness of the pair of springs?',
    options:[{text:'[[k|2]]',correct:true},
      {text:'2k',why:'That is two springs side by side, sharing the load. End to end, each spring has the whole load on it.'},
      {text:'k',why:'Each spring has the same tension and stretches by the same amount as on its own, so the pair stretches twice as far for the same force.'},
      {text:'[[k|4]]',why:'The total extension is twice that of one spring, not four times, so the stiffness is halved.'}],
    explain:'End to end, each spring has the full load F on it and extends by [[F|k]], so the total extension is [[2F|k]]. From F = kΔx, k is proportional to [[1|Δx]], so the stiffness is halved: [[k|2]].'},
  {title:'Sharing the load',ctx:'A load hangs from one spring, which then stores elastic strain energy E. The same load is then hung from two springs identical to the first, side by side, so that they share it equally.',
    q:'What is the total elastic strain energy stored in the two springs?',
    options:[{text:'[[E|2]]',correct:true},
      {text:'[[E|4]]',why:'That is the energy in each spring. There are two of them.'},
      {text:'E',why:'Each spring has half the force and half the extension, so each stores ½ × [[F|2]] × [[Δx|2]] = [[E|4]], not [[E|2]].'},
      {text:'2E',why:'Springs in parallel decrease the extension for the same force, so less energy is stored, not more.'}],
    explain:'Each spring has [[F|2]] on it, so each extends by [[Δx|2]] and stores ½ × [[F|2]] × [[Δx|2]] = [[E|4]]. Two springs store 2 × [[E|4]] = [[E|2]].'},
  {title:'A stiffer spring',ctx:'A force F stretches a spring of stiffness k by x. A second spring has a stiffness of 4k. Both springs obey Hooke’s law.',
    q:'What is the extension of the second spring when a force of 2F is applied to it?',
    options:[{text:'[[x|2]]',correct:true},
      {text:'2x',why:'A stiffer spring extends less for the same force. Δx = [[ΔF|k]]: the force is multiplied by 2 and the stiffness by 4.'},
      {text:'8x',why:'The extension is the force divided by the stiffness, not multiplied: Δx = [[ΔF|k]].'},
      {text:'[[x|8]]',why:'Twice the force gives twice the extension, so the force is in the numerator: [[2F|4k]].'}],
    explain:'ΔF = kΔx, so Δx = [[ΔF|k]]. For the second spring Δx = [[2F|4k]] = [[1|2]] × [[F|k]] = [[x|2]].'},
  {title:'A thicker, longer wire',ctx:'A force F stretches a metal wire by e. A second wire of the same metal is twice as long and has twice the diameter. The same force F stretches it, and both obey Hooke’s law.',
    q:'What is the extension of the second wire?',
    options:[{text:'[[e|2]]',correct:true},
      {text:'e',why:'Doubling the diameter multiplies the cross-sectional area by 4, not 2: A = [[πd²|4]].'},
      {text:'[[e|4]]',why:'The wire is also twice as long, and the extension is proportional to the original length: each metre stretches by the same amount.'},
      {text:'2e',why:'The area is 4 times bigger, so the stress, and so the strain, is 4 times smaller. The longer length doubles the extension: 2 × [[1|4]] = [[1|2]].'}],
    explain:'E = [[σ|ε]] = [[Fx|AΔx]], so Δx = [[Fx|EA]]. E and F are the same; x is doubled and A = [[πd²|4]] is multiplied by 4, so Δx is multiplied by [[2|4]] = [[1|2]].'},
  {title:'Three times the force',ctx:'A spring obeys Hooke’s law. It stores elastic strain energy E when the force on it is F.',
    q:'What energy does it store when the force on it is 3F?',
    options:[{text:'9E',correct:true},
      {text:'3E',why:'The force is 3 times bigger, but so is the extension: ΔE<sub>el</sub> = ½FΔx has both.'},
      {text:'6E',why:'The force and the extension are both multiplied by 3, so the energy is multiplied by 3 × 3, not 3 + 3.'},
      {text:'[[E|3]]',why:'A larger force stretches the spring further, so it stores more energy, not less.'}],
    explain:'ΔE<sub>el</sub> = ½FΔx and Δx = [[F|k]], so ΔE<sub>el</sub> = [[F²|2k]]: the energy is proportional to F². 3 times the force gives 3² = 9 times the energy.'},
  {title:'A thicker rope',ctx:'A rope breaks when the tension in it reaches T. A second rope of the same material has three times the diameter.',
    q:'What tension will break the second rope?',
    options:[{text:'9T',correct:true},
      {text:'3T',why:'The cross-sectional area depends on d², so three times the diameter gives 3² = 9 times the area.'},
      {text:'T',why:'The breaking stress is the same, because it is the same material. The breaking force is the breaking stress × the area, and the area is larger.'},
      {text:'27T',why:'Only the cross-section matters for the stress, A = [[πd²|4]]: the area is proportional to d², not d³.'}],
    explain:'Both ropes break at the same breaking stress σ = [[F|A]]. Three times the diameter gives 9 times the cross-sectional area, so a force 9 times greater is needed: 9T.'}
]);

/* ================= 3. READ THE GRAPH MCQs ================= */
{
  const G1=mGraph({xMin:0,xMax:8,yMin:0,yMax:40,pts:[[0,10],[8,30]],xTicks:[0,1,2,3,4,5,6,7,8],yTicks:[0,5,10,15,20,25,30,35,40],
      xLabel:'F / N',yLabel:'L / cm',label:'Length of a spring against the force on it: a straight line from 10 centimetres at 0 newtons to 30 centimetres at 8 newtons'}),
    G2=mGraph({xMin:0,xMax:10,yMin:0,yMax:50,pts:[[0,0],[8,40]],xTicks:[0,1,2,3,4,5,6,7,8,9,10],yTicks:[0,10,20,30,40,50],
      xLabel:'Δx / cm',yLabel:'F / N',label:'Force against extension for a spring: a straight line from the origin to 40 newtons at 8 centimetres. Points mark 4 and 8 centimetres.'},
      [{x:4,y:20,L:'P',dx:-12,dy:-6},{x:8,y:40,L:'Q',dx:-12,dy:-6}]),
    G3=mGraph({xMin:0,xMax:10,yMin:0,yMax:35,pts:curve(x=>30*(1-(1-x/10)*(1-x/10)),0,10),xTicks:[0,1,2,3,4,5,6,7,8,9,10],yTicks:[0,5,10,15,20,25,30,35],
      xLabel:'Δx / cm',yLabel:'F / N',label:'Force against extension for a rope sample: a curve from the origin, steep at first and getting less steep, reaching 30 newtons at 10 centimetres'}),
    G4=mGraph({xMin:0,xMax:5,yMin:0,yMax:200,pts:[[0,0],[2,140],[2.5,158],[3,168],[3.5,174],[4,178],[4.5,180],[5,181]],xTicks:[0,0.5,1,1.5,2,2.5,3,3.5,4,4.5,5],yTicks:[0,20,40,60,80,100,120,140,160,180,200],
      xLabel:'strain / 10⁻³',yLabel:'stress / MPa',label:'Stress against strain for an aluminium alloy: a straight line from the origin to 140 megapascals at a strain of 2.0 times 10 to the minus 3, then curving over to about 181 megapascals at 5.0 times 10 to the minus 3'}),
    G5=mGraph({xMin:0,xMax:10,yMin:0,yMax:110,pts:[[0,0],[2,80],[2.3,85]],second:[[0,0],[4,60],[5,72],[6,82],[7,89],[8,94],[9,97],[10,96]],xLabel:'strain',yLabel:'stress',
      label:'Stress against strain for two materials. P is a steep straight line that ends at a high point early, at a small strain. Q is a less steep line that curves over and ends at a greater stress and a much greater strain.'},
      [{x:2.3,y:85,L:'P (solid)',dx:8,dy:-4,a:'start',dot:false},{x:10,y:96,L:'Q (dashed)',dx:0,dy:-12,a:'end',dot:false}]);
  quickCheck('readgraph','Read the graph',[
    {title:'Stiffness from a length–force graph',ctx:'The graph shows the length L of a spring against the force F on it.',pre:G1,
      q:'What is the stiffness of the spring?',
      options:[{text:'40 N m⁻¹',correct:true},
        {text:'27 N m⁻¹',why:'That uses the length of the spring, 30 cm. Hooke’s law uses the extension: the change in length from 10 cm.'},
        {text:'0.40 N m⁻¹',why:'That leaves the extension in centimetres: 8 N ÷ 20 cm is 0.40 N cm⁻¹. Change 20 cm to 0.20 m.'},
        {text:'0.025 N m⁻¹',why:'The gradient of a length–force graph is [[Δx|ΔF]], which is [[1|k]]. The stiffness is [[ΔF|Δx]].'}],
      explain:'The extension is the change in length: 30 − 10 = 20 cm = 0.20 m when F = 8.0 N. k = [[ΔF|Δx]] = [[8.0|0.20]] = 40 N m⁻¹.'},
    {title:'Stretching it further',ctx:'The graph shows the force F against the extension Δx for a spring. The extension is increased from P to Q.',pre:G2,
      q:'How much more elastic strain energy is stored in the spring?',
      options:[{text:'1.2 J',correct:true},
        {text:'1.6 J',why:'That is the whole area from zero to Q: the energy stored at Q. The question asks for the increase from P to Q.'},
        {text:'0.40 J',why:'That is ½ × 20 × 0.04, a triangle on its own. Between P and Q the area under the line is a trapezium, which includes the rectangle under P.'},
        {text:'120 J',why:'The extension must be in metres: 4 cm = 0.04 m.'}],
      explain:'Energy stored = area under the force–extension graph. From P to Q the area is a trapezium: ½ × (20 + 40) × 0.04 = 1.2 J (or ½ × 40 × 0.08 − ½ × 20 × 0.04 = 1.6 − 0.4 = 1.2 J).'},
    {title:'A curved graph',ctx:'A sample of climbing rope is stretched in a test machine. The graph shows the force F against its extension Δx.',pre:G3,
      q:'Which is the best estimate of the work done in stretching the rope by 10 cm?',
      options:[{text:'2.0 J',correct:true},
        {text:'1.5 J',why:'½FΔx = ½ × 30 × 0.10 is the area of a triangle: only for a straight line. This curve lies above the straight line from the origin, so the area is greater.'},
        {text:'3.0 J',why:'F × Δx = 30 × 0.10 is the whole rectangle. The force was less than 30 N for most of the stretch.'},
        {text:'200 J',why:'Each centimetre of extension is 0.01 m. 200 N cm is 2.0 J.'}],
      explain:'Work done = area under the force–extension graph. Count squares: each square is 5 N × 0.01 m = 0.05 J, and there are about 40 squares under the curve, so the work done is about 40 × 0.05 = 2.0 J.'},
    {title:'The Young modulus',ctx:'The graph shows stress against strain for an aluminium alloy used in a drone’s frame.',pre:G4,
      q:'What is the Young modulus of the alloy?',
      options:[{text:'7.0 × 10¹⁰ Pa',correct:true},
        {text:'3.6 × 10¹⁰ Pa',why:'That uses the last point on the graph, beyond the straight part. The Young modulus is the gradient of the straight line.'},
        {text:'7.0 × 10⁷ Pa',why:'The strain axis is in units of 10⁻³: a strain of 2.0 on the axis is 2.0 × 10⁻³.'},
        {text:'1.4 × 10⁻¹¹ Pa',why:'That is [[strain|stress]]. The Young modulus is [[stress|strain]].'}],
      explain:'The Young modulus is the gradient of the straight (linear) part of the stress–strain graph. Using a large triangle: E = [[140 × 10⁶|2.0 × 10⁻³]] = 7.0 × 10¹⁰ Pa.'},
    {title:'Two materials',ctx:'The graph shows the stress–strain graphs of two materials, P and Q, up to the point where each one breaks.',pre:G5,
      q:'Which row is correct?',
      options:[{text:'Greater Young modulus: P. Greater breaking stress: Q. Greater strain at fracture: Q.',correct:true},
        {text:'Greater Young modulus: Q. Greater breaking stress: Q. Greater strain at fracture: Q.',why:'The Young modulus is the initial gradient. The initial gradient of graph P is greater than that of Q.'},
        {text:'Greater Young modulus: P. Greater breaking stress: P. Greater strain at fracture: Q.',why:'P breaks first, at a smaller stress: P has a smaller breaking stress than Q.'},
        {text:'Greater Young modulus: P. Greater breaking stress: Q. Greater strain at fracture: P.',why:'Q’s graph ends much further to the right, so Q has the greater strain when it breaks.'}],
      explain:'Young modulus: the initial gradient (P is steeper, so P is stiffer). Breaking stress: the stress at the end of each graph (Q’s is higher, so Q is stronger). Strain at fracture: Q’s graph ends at a much greater strain.'}
  ]);
}

/* ================= 4. EXPLAIN MCQs: the terms and properties ================= */
sketchQs('explain');
{
  const PQR=mGraph({xMin:0,xMax:11,yMin:0,yMax:85,pts:[[0,0],[2,50],[2.6,57],[3.2,61],[3.5,56],[4.8,56.5],[6,64],[7.5,72],[9,75],[10.3,74.5],[11,72]],xLabel:'strain',yLabel:'stress',
      label:'Stress against strain for a steel wire. A straight line from the origin to point P, then a slight curve to point Q, then point R at the top of the curve where the stress suddenly drops a little and the strain increases a lot at almost the same stress; then the graph rises to a maximum and falls a little before the wire breaks at S.'},
      [{x:2,y:50,L:'P',dx:-12,dy:-4},{x:2.6,y:57,L:'Q',dx:-12,dy:-6},{x:3.2,y:61,L:'R',dx:4,dy:-12},{x:11,y:72,L:'S',dx:-4,dy:-12}]);
  // sketch paths: commas only between numbers, since FR() turns a space before a 3-digit number into a no-break space
  const A=gsk('M22,80 L52,30 C60,22 72,20 92,20 C110,20,126,22,138,26','strain','stress'),
    B=gsk('M22,80 L104,12','strain','stress'),
    C=gsk('M22,80 C40,46 62,44 90,44 C112,44,130,36,140,8','strain','stress'),
    D=gsk('M22,80 L66,18 Q70,13 76,13','strain','stress');
  quickCheck('explain','Which answer is correct?',[
    {title:'Points on the graph',ctx:'The graph shows stress against strain for a steel wire stretched until it breaks at S.',pre:PQR,
      q:'Which row is correct?',
      options:[{text:'Limit of proportionality: P. Elastic limit: Q. Yield point: R.',correct:true},
        {text:'Limit of proportionality: Q. Elastic limit: P. Yield point: R.',why:'The graph is a straight line through the origin only up to P: beyond P the stress is no longer proportional to the strain, so P is the limit of proportionality.'},
        {text:'Limit of proportionality: P. Elastic limit: R. Yield point: Q.',why:'At R the strain suddenly increases a lot with almost no more stress: that large plastic deformation is the yield point. The elastic limit comes before it.'},
        {text:'Limit of proportionality: P. Elastic limit: Q. Yield point: S.',why:'S is where the wire breaks. The yield point is where it starts to stretch a lot at nearly constant stress.'}],
      explain:'P: the end of the straight line, beyond which stress is no longer proportional to strain (limit of proportionality). Q: beyond it the wire no longer returns to its original length when the force is removed (elastic limit). R: the stress at which it undergoes a sudden, large plastic deformation (yield point).'},
    {title:'Past the elastic limit',ctx:'A copper wire is loaded until it is just beyond its elastic limit. Then the load is removed.',
      q:'Which statement is correct?',
      options:[{text:'The wire does not return to its original length: it is permanently deformed.',correct:true},
        {text:'The wire returns to its original length, because it is not broken.',why:'Below the elastic limit the deformation is elastic and the wire returns to its original length. Beyond it, some of the deformation is plastic.'},
        {text:'The wire breaks when the load is removed.',why:'The elastic limit is not the breaking stress. The wire is permanently stretched, but it is not broken.'},
        {text:'The wire returns to its original length, because it is still below its limit of proportionality.',why:'The limit of proportionality comes before the elastic limit, so the wire has gone beyond both. The elastic limit relates to what happens when the deforming force is removed.'}],
      explain:'The elastic limit is the force or stress beyond which a material does not return to its original length when the force is removed. Beyond it the wire behaves plastically: it is permanently deformed.'},
    {title:'The yield point',q:'Which statement describes the yield point of a material?',
      options:[{text:'The stress at which the material undergoes a sudden, large plastic deformation.',correct:true},
        {text:'The greatest stress for which the stress is proportional to the strain.',why:'That is the limit of proportionality, where Hooke’s law stops being obeyed.'},
        {text:'The greatest stress for which the material returns to its original length when the stress is removed.',why:'That is the elastic limit, which is about what happens when the deforming force is removed.'},
        {text:'The greatest stress the material can take before it breaks.',why:'That is the breaking stress (the strength of the material).'}],
      explain:'The yield point is the stress value at which a material undergoes a sudden or large plastic deformation: the strain increases a lot for little or no increase in stress.'},
    {title:'A longer wire',ctx:'Two wires are made of the same metal and have the same diameter. Wire Y is twice as long as wire X.',
      q:'Which row is correct for wire Y, compared with wire X?',
      options:[{text:'Young modulus: the same. Stiffness: smaller.',correct:true},
        {text:'Young modulus: the same. Stiffness: the same.',why:'Each metre of wire stretches the same amount, so the longer wire extends twice as far for the same force: k = [[F|Δx]] decreases.'},
        {text:'Young modulus: smaller. Stiffness: smaller.',why:'The Young modulus is a property of the material, not of the sample. Same metal, same Young modulus.'},
        {text:'Young modulus: the same. Stiffness: greater.',why:'A longer wire has a greater extension for the same force, so it is less stiff, not more.'}],
      explain:'The Young modulus depends only on the material, so it is the same. The longer wire extends more for the same force, and stiffness k = [[F|Δx]], so the stiffness decreases (it is halved).'},
    {title:'A large Young modulus',ctx:'A material has a very large Young modulus.',
      q:'What does this tell you about the material?',
      options:[{text:'A large stress is needed to give it a small strain: it is stiff.',correct:true},
        {text:'It needs a large stress to break it.',why:'That is a large breaking stress (a strong material). The Young modulus is not the breaking stress.'},
        {text:'It can be stretched a lot and still return to its original length.',why:'That describes a high elastic limit. The Young modulus is not the elastic limit.'},
        {text:'It has a large mass for its volume.',why:'That is a large density. The Young modulus is not the density of a material.'}],
      explain:'The Young modulus is the ratio of stress to strain. A large Young modulus means a large stress per unit strain: the material is stiff and hard to stretch or compress.'},
    {title:'A ductile metal',ctx:'Copper is ductile: it can be drawn out into thin wires.',
      q:'Which stress–strain graph is most likely to be for copper?',
      options:[{text:A,correct:true},
        {text:B,why:'A straight line all the way to fracture shows no plastic deformation: that is a brittle material, such as glass.'},
        {text:C,why:'A graph that flattens and then gets steeper again, with no straight part at the start, is typical of rubber, not a metal.'},
        {text:D,why:'This material breaks soon after its limit of proportionality, with only a small plastic region. A ductile material has a large plastic region.'}],
      explain:'A ductile material has a straight (elastic) region and then a large plastic region: it can be stretched a long way, at a nearly constant stress, before it breaks. That is the graph that lets copper be drawn into wires.'}
  ]);
}
