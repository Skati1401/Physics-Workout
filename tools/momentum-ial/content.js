/* ================= Momentum and Moments (TODO 6o, 18 Dec 2026): IAL 13–16, in the IAL/IB format =================
   Built by tools/momentum-ial/build.py into momentum-and-moments-ial.html (LV 'ial'). Edit the source, never the built page. IAL only:
   IB A.2 and A.4 are not in Alex's IB order (tools/handoffs/ial-workouts.md, Unit 1), so there is no IB twin.
   Format (tools/handoffs/ial-workouts.md, Alex 6 Dec 2026): a tab per animation (nothing under the frame), Calculations (one
   question on screen per equation, Next question cycles through its kinds), then three multiple-choice tabs.
   Frames, both at level=ial: momentum-collision.html (stick, bounce or explosion; its own Questions deal one unknown, a velocity
   or a mass, typed in before Go) and seesaw-moments.html (the plank's own weight at its centre of gravity, a pivot off centre and
   the force from the pivot; its Questions at IAL and IB now include the plank's weight, as the IAL papers' beams do, 18 Dec 2026).
   No practical link: CP9 and CP10 (momentum) are Unit 4, which Alex does not teach this year.
   Which three MC kinds: counted in the IAL Past Paper Index (18 Dec 2026; 39 MCQs on spec 13–16 across WPH11, WPH01, 6PH01,
   8PH0/01, 9PH0/01 and others, de Broglie and Unit 4 ones left out): collisions and conservation of momentum (the total momentum
   or a velocity after, possible velocities, pushing apart), about 11; moments and equilibrium (which arrangement cannot be in
   equilibrium, support forces, an expression from the principle of moments, the moment of a tilted lever, where a rod balances),
   about 8; definitions and units (centre of gravity, which quantity is a vector, the SI units of momentum or of a moment), about 9.
   The written questions add the principle of conservation of linear momentum (about 12), the conditions for equilibrium (6), the
   meaning of centre of gravity (about 14) and momentum explained with Newton's laws (5). So: Collisions, Equilibrium and Explain.
   Question kinds modelled on (scenario, numbers and wording changed; nothing copied; R = reserved, for the kind only):
   Collisions: WPH11 Jan 2021 Q6 R (total momentum of two objects moving towards each other); WPH11 Jan 2020 Q7 R (forces and
   speeds when trolleys stick); 8PH0/01 Jun 2025 Q8 (a trolley joining stationary trolleys), WPH11 Jun 2025 Q10 R; WPH11 Oct 2020
   Q10 R, 9PH0/01 Jun 2017 Q2 (possible velocities after a collision); 8PH0/01 Jun 2024 Q2 (two skaters push apart).
   Equilibrium: WPH11 Oct 2021 Q5 R (which arrangement could not be in equilibrium); WPH11 Jan 2022 Q9 R (support forces on a beam);
   WPH11 Oct 2024 Q10 R (an expression from the principle of moments); 9PH0/01 Jun 2019 Q2, WPH11 Oct 2024 Q13 R (the moment of the
   weight of a tilted lever, Wx cos θ); WPH01 Jan 2017 Q8 (where a rod of two materials balances).
   Explain: WPH11 Jan 2022 Q11(a) R, Oct 2021 Q12(a) R, Oct 2022 Q16(a) R, Oct 2025 Q14(a) R (the principle of conservation of linear
   momentum); WPH11 Jan 2026 Q13(a) R, 8PH0/01 Jun 2018 Q12(b) (momentum conserved, by Newton's laws); WPH11 Jun 2024 Q7 R, Jan 2023
   Q13(a)(ii) R, 6PH01 Jun 2015 Q2 (centre of gravity); WPH11 Jun 2025 Q2 R, Jan 2025 Q16(a) R, Jan 2023 Q13(a)(i) R (equilibrium:
   resultant force and resultant moment zero); WPH11 Oct 2022 Q2 R, Jun 2024 Q4 R, 8PH0/01 Oct 2020 Q5 (which quantity is a vector);
   WPH11 Oct 2019 Q2, Oct 2023 Q2 R (SI units of a moment, of momentum).
   Calculations: 9PH0/01 Jun 2023 Q17(b)(i), WPH11 Jan 2022 Q11(b)(i) R (p = mv, a mass from a momentum), WPH13 Oct 2022 Q1(b)(i) R,
   WPH14 Jun 2022 Q18(a)(i) R (a glider's velocity from a light gate, then p), 8PH0/01 Jun 2016 Q2 (the change in momentum of a ball
   that rebounds); 8PH0/01 Jun 2018 Q12(a), WPH11 Jan 2022 Q11(b)(ii) R (objects that stick), WPH11 Jan 2023 Q16(a) R, Jun 2023
   Q15(b) R (separating or recoiling), WPH11 Oct 2021 Q12(b) R (a velocity after, negative: it has reversed), WPH11 Jan 2024 Q16(c) R
   (a mass from conservation of momentum); WPH11 Oct 2024 Q13(a) R, 9PH0/01 Jun 2019 Q2 (the moment of a force on a tilted lever),
   WPH11 Jun 2025 Q19(b) R (the force needed, at an angle); WPH11 Jan 2021 Q11(b) R, Oct 2025 A Q11(b) R (where to stand on a plank
   with its own weight), 9PH0/03 Jun 2025 Q3(a)(ii) (the weight of a metre rule), 8PH0/01 Nov 2021 Q9 (where a rod balances);
   WPH11 Jun 2021 Q16(a) R, Jun 2024 Q18(a) R, 8PH0/01 Jun 2025 Q12(a), 9PH0/01 Specimen Q12(a) (support forces, by moments about
   one support, then the resultant force is zero).
   Feedback worded from the mark schemes: WPH11 Jan 2022, Oct 2021, Oct 2022, Oct 2023 (Q11(a), Q12(a), Q16(a), Q12(a): "the total
   momentum before (a collision) = the total momentum after", "the momentum of a system remains constant", "provided no
   external/unbalanced/resultant force acts (on the system)", "in a closed/isolated system"); WPH11 Jan 2021 (Q6: "total momentum
   is not the sum of the magnitudes"); WPH11 Jan 2020 (Q7: the other options "contradict Newton's third law"); WPH11 Jan 2026 (Q13(a):
   the stones "accelerate in opposite directions (for the same time)", "change of momentum for each stone is the same size but in
   the opposite direction"); WPH11 Jun 2024 (Q7: centre of gravity is "the point where the weight of the object may be considered to
   act"; "mass is not a force"; "the weight acts everywhere, centre of gravity gives an average point of action"); WPH11 Jun 2025
   (Q2: "the resultant force is zero and the resultant moment is zero"; Q19(a): "total clockwise moment = total anticlockwise
   moment"); WPH11 Jan 2025 (Q16(a): "resultant force is zero", "resultant moment (about any point) is zero"); WPH11 Oct 2021 (Q5:
   "the clockwise moment of the force could balance the anticlockwise moment of the weight"); WPH11 Jan 2022 (Q9: "moments must
   balance about the centre of mass", "the total reaction must be equal to the weight"); WPH11 Oct 2024 (Q13: the moment uses "the
   horizontal/perpendicular distance between W and the pivot", "cos θ"); WPH11 Jun 2024 (Q18: "sum of moments remains zero (for
   equilibrium)"); WPH11 Oct 2019 (Q2: the units of force, momentum and power).
   g = 9.81 N kg⁻¹. Moments as on the IAL formula sheet: moment of force = Fx. */
const LV='%%LV%%';
const LQ='level=ial';
const G=9.81;

/* ---- numbers: s significant figures, written out (copied from tools/forces-ial/content.js) ---- */
const mo_r=(x,s)=>+(x*(1+1e-12)).toPrecision(s||3);
const mo_f=(x,s)=>{s=s||3;const v=mo_r(x,s);if(v===0)return '0';const e=Math.floor(Math.log10(Math.abs(v))+1e-9);
  const t=v.toFixed(Math.max(0,s-1-e)),q=t.split('.');if(q[0].length>4)q[0]=q[0].replace(/\B(?=(\d{3})+(?!\d))/g,' ');return q.join('.');};
const f4=x=>mo_f(x,4),f3=x=>mo_f(x,3);
const sg=x=>(x<0?'−':'')+f4(Math.abs(x));          // a signed value to 4 s.f., real minus sign
const sg3=x=>(x<0?'−':'')+f3(Math.abs(x));
const D2R=Math.PI/180,sinD=d=>Math.sin(d*D2R),cosD=d=>Math.cos(d*D2R);
// a number in standard form for a question or working: 2.4 × 10⁷
const SUP={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
const sf=(x,s)=>{const e=Math.floor(Math.log10(Math.abs(x))+1e-9),m=mo_f(x/Math.pow(10,e),s||3);return m+' × 10'+String(e).split('').map(c=>SUP[c]).join('');};
const sketchQs=panel=>{const host=document.getElementById('panel-'+panel);if(!host)return;
  const run=()=>$$('.qc-item',host).forEach(b=>{if(b.querySelector('.pred-opt svg'))b.classList.add('qc-sketch');});
  run();new MutationObserver(run).observe(host,{childList:true,subtree:true});};

/* ---- diagrams: arrows with solid heads (arw copied from tools/forces-ial/content.js) ---- */
function arw(x1,y1,x2,y2,lab,o){
  o=o||{};const c=o.c||'var(--accent)',w=o.w||2.2,L=Math.hypot(x2-x1,y2-y1),ux=(x2-x1)/L,uy=(y2-y1)/L,h=8,hw=3.8;
  const bx=x2-ux*h,by=y2-uy*h,F=n=>n.toFixed(1);
  let s='<path d="M'+F(x1)+','+F(y1)+'L'+F(bx)+','+F(by)+'" stroke="'+c+'" stroke-width="'+w+'" fill="none"/>'+
    '<path d="M'+F(x2)+','+F(y2)+'L'+F(bx-uy*hw)+','+F(by+ux*hw)+'L'+F(bx+uy*hw)+','+F(by-ux*hw)+'Z" fill="'+c+'"/>';
  if(lab)s+='<text class="vd-t" x="'+F(o.lx)+'" y="'+F(o.ly)+'" text-anchor="'+(o.a||'middle')+'">'+lab+'</text>';
  return s;
}
const vdSvg=(inner,w,h)=>'<svg class="vd" viewBox="0,0,'+(w||150)+','+(h||100)+'" aria-hidden="true">'+inner+'</svg>';
const vtxt=(x,y,t,a)=>'<text class="vd-t" x="'+x+'" y="'+y+'" text-anchor="'+(a||'middle')+'">'+t+'</text>';

/* ================= 1. MOMENTUM (frame: momentum-collision.html at level=ial) ================= */
exploreFrameQ('momentum','Collisions and explosions',
  'Trolley 1 rolls into trolley 2. Choose whether they stick together or bounce apart, set both masses and both velocities (to the right is positive, so a trolley moving left has a negative velocity), then press <b>Go</b>. Then choose <b>Explosion</b>: both trolleys start at rest with a squashed spring between them, so the total momentum is zero before, and stays zero after: the trolleys move apart with momenta equal in size and opposite in direction. Every time, the total momentum before equals the total momentum after, because no external resultant force acts on the two trolleys. The forces the trolleys exert on each other are equal and opposite (Newton’s third law) and act for the same time, so their changes in momentum are equal and opposite too. When you are ready, press <b>Questions</b>: each question gives you all but one of the masses and velocities, and you work out the missing one before you press Go.',
  'animations/momentum-collision.html',LQ,'Momentum animation: two trolleys that collide, stick, bounce or push apart','collisions');

/* ================= 2. MOMENTS (frame: seesaw-moments.html at level=ial) ================= */
exploreFrameQ('moments','The principle of moments',
  'Two people sit on a plank balanced on a pivot. The moment of each weight about the pivot is Fx, the force times the perpendicular distance from the pivot to its line of action. The plank has its own weight too, acting at its centre of gravity (the middle of a uniform plank): move the pivot away from the middle and the plank’s weight has a moment about the pivot as well. The plank is in equilibrium when the resultant moment is zero (the total clockwise moment equals the total anticlockwise moment) and the resultant force is zero: then the pivot pushes up with a force equal to the total weight. That force acts through the pivot, so it has no moment about the pivot, which is why moments are taken about the pivot. When you are ready, press <b>Questions</b>: the plank is locked level, and you say which side goes down, or where one person must sit to balance it, before you press Go.',
  'animations/seesaw-moments.html',LQ,'Moments animation: a seesaw with two people, the plank’s own weight and a pivot that can be moved','seesaw');

/* ================= 3. CALCULATIONS: one question on screen per card, Next question cycles its kinds ================= */
// p = mv. The first kind: a rearrangement (a mass or a speed from a momentum). The second: two steps, a velocity from a light gate
// then p, or the change in momentum of a ball that rebounds (a vector: the velocity changes sign).
const mp_q1=rnd=>{
  const P=calcPick(rnd,[['An asteroid moving at 1.6 × 10⁴ m s⁻¹ has a momentum of 3.2 × 10¹⁸ kg m s⁻¹. Its mass is','m',3.2e18,1.6e4],
    ['A curling stone of mass 19 kg has a momentum of 34 kg m s⁻¹. Its speed is','v',34,19],
    ['A delivery drone flying at 14 m s⁻¹ has a momentum of 33.6 kg m s⁻¹. Its mass is','m',33.6,14],
    ['A rugby player of mass 105 kg has a momentum of 840 kg m s⁻¹. His speed is','v',840,105]]);
  const p=P[2],k=P[3],big=p>=1e5,N=x=>big?sf(x,2):calcNum(x),ans=mo_r(p/k);
  if(P[1]==='m')return {q:P[0],unit:'kg',answer:ans,hints:['Substitute into p = mv, then rearrange for m.'],
    working:'p = '+N(p)+' kg m s⁻¹<br>v = '+N(k)+' m s⁻¹<br>m = ?||p = mv<br>'+N(p)+' = '+N(k)+'m<br>m = [['+N(p)+'|'+N(k)+']]<br>m = '+(big?sf(ans,3):f3(ans))+' kg'};
  return {q:P[0],unit:'m s⁻¹',answer:ans,hints:['Substitute into p = mv, then rearrange for v.'],
    working:'p = '+N(p)+' kg m s⁻¹<br>m = '+N(k)+' kg<br>v = ?||p = mv<br>'+N(p)+' = '+N(k)+'v<br>v = [['+N(p)+'|'+N(k)+']]<br>v = '+f3(ans)+' m s⁻¹'};};
const mp_q2=rnd=>{
  if(rnd()<0.5){const P=calcPick(rnd,[['A glider of mass 0.250 kg passes through a light gate. Its card is 0.100 m long and blocks the beam for 0.0625 s. The momentum of the glider is',0.250,0.100,0.0625,'0.250 kg','0.100 m'],
      ['A trolley of mass 640 g passes through a light gate. Its card is 4.0 cm long and blocks the beam for 0.080 s. The momentum of the trolley is',0.640,0.040,0.080,'640 g = 0.640 kg','4.0 cm = 0.040 m'],
      ['Two gliders stuck together, of total mass 0.480 kg, pass through a light gate. The card is 0.120 m long and blocks the beam for 0.150 s. Their momentum is',0.480,0.120,0.150,'0.480 kg','0.120 m']]);
    const m=P[1],L=P[2],t=P[3],v=L/t,p=mo_r(m*v);
    return {q:P[0],unit:'kg m s⁻¹',answer:p,hints:['First find the velocity: the card’s length divided by the time it blocks the beam, v = [[s|t]].','Then p = mv, with the mass in kg.'],
      working:'m = '+P[4]+'<br>s = '+P[5]+'<br>t = '+calcNum(t)+' s||v = [[s|t]]<br>v = [['+calcNum(L)+'|'+calcNum(t)+']]<br>v = '+f4(v)+' m s⁻¹<br>p = mv<br>p = '+calcNum(m)+' × '+f4(v)+'<br>p = '+f3(p)+' kg m s⁻¹'};}
  const P=calcPick(rnd,[['A tennis ball of mass 58 g hits a wall at 22 m s⁻¹ and rebounds along the same line at 15 m s⁻¹. The size of its change in momentum is',0.058,22,15,'58 g = 0.058 kg'],
    ['A squash ball of mass 24 g hits a wall at 30 m s⁻¹ and rebounds along the same line at 18 m s⁻¹. The size of its change in momentum is',0.024,30,18,'24 g = 0.024 kg'],
    ['A football of mass 0.43 kg moving at 12 m s⁻¹ hits a goalpost and bounces straight back at 8.0 m s⁻¹. The size of its change in momentum is',0.43,12,8.0,'0.43 kg']]);
  const m=P[1],u=P[2],v=-P[3],dp=m*(v-u),A=mo_r(Math.abs(dp));
  return {q:P[0],unit:'kg m s⁻¹',answer:A,hints:['Momentum is a vector. Take the direction towards the wall as positive, so the velocity after the bounce is negative.','Change in momentum = mv − mu. Its size is the value without the minus sign.'],
    working:'m = '+P[4]+'<br>u = +'+calcNum(u)+' m s⁻¹<br>v = −'+calcNum(-v)+' m s⁻¹ (back the other way)||Δp = mv − mu<br>Δp = '+calcNum(m)+' × (−'+calcNum(-v)+') − '+calcNum(m)+' × '+calcNum(u)+'<br>Δp = '+sg(m*v)+' − '+f4(m*u)+'<br>Δp = '+sg(dp)+' kg m s⁻¹<br>size = '+f3(A)+' kg m s⁻¹'};};

// Conservation of momentum. The first kind: objects that stick together, or start together and move apart (total before = 0).
// The second: a collision where both move afterwards (a velocity, with its sign, or a mass).
const cm_q1=rnd=>{
  const k=calcPick(rnd,['stick','stick','apart']);
  if(k==='stick'){const P=calcPick(rnd,[['A railway wagon of mass 1.8 × 10⁴ kg moving at 2.5 m s⁻¹ hits a stationary wagon of mass 1.2 × 10⁴ kg. They couple together. Their velocity just after the collision is',1.8e4,2.5,1.2e4],
      ['On an air track, glider A of mass 0.30 kg moving at 0.60 m s⁻¹ hits glider B of mass 0.20 kg, which is at rest, and they stick together. Their velocity after the collision is',0.30,0.60,0.20],
      ['An asteroid of mass 6.0 × 10¹² kg moving at 900 m s⁻¹ hits and absorbs a stationary rock of mass 1.5 × 10¹² kg. The velocity of the combined asteroid is',6.0e12,900,1.5e12]]);
    const m1=P[1],u=P[2],m2=P[3],big=m1>=1e5,N=x=>big?sf(x,2):calcNum(x),Nb=x=>big?sf(x,3):f4(x),v=mo_r(m1*u/(m1+m2));
    return {q:P[0],unit:'m s⁻¹',answer:v,hints:['The second object is at rest, so the total momentum before is m₁u₁.','After, they move together with mass m₁ + m₂: m₁u₁ = (m₁ + m₂)v.'],
      working:'m₁ = '+N(m1)+' kg, u₁ = '+calcNum(u)+' m s⁻¹<br>m₂ = '+N(m2)+' kg, u₂ = 0||total momentum before = total momentum after<br>m₁u₁ + m₂u₂ = (m₁ + m₂)v<br>'+N(m1)+' × '+calcNum(u)+' + 0 = ('+N(m1)+' + '+N(m2)+')v<br>'+Nb(m1*u)+' = '+N(m1+m2)+'v<br>v = [['+Nb(m1*u)+'|'+N(m1+m2)+']]<br>v = '+f3(v)+' m s⁻¹'};}
  const P=calcPick(rnd,[['An astronaut of mass 115 kg (with her suit), at rest beside a space station, throws a 5.0 kg toolbox away at 3.2 m s⁻¹. The speed at which she moves backwards is',115,5.0,3.2,'astronaut','toolbox'],
    ['A spacecraft of mass 2400 kg, at rest, separates into a capsule of mass 400 kg, which moves away at 1.5 m s⁻¹, and the rest of the craft. The speed of the rest of the craft is',2000,400,1.5,'rest of the craft','capsule'],
    ['A cannon of mass 950 kg on smooth ice fires a 6.0 kg ball horizontally at 210 m s⁻¹. The speed at which the cannon recoils is',950,6.0,210,'cannon','ball']]);
  const M=P[1],m=P[2],u=P[3],V=-m*u/M,A=mo_r(-V);
  return {q:P[0],unit:'m s⁻¹',answer:A,hints:['Everything starts at rest, so the total momentum before is zero, and so is the total momentum after.','So the two parts have momenta equal in size and opposite in direction: 0 = mv + MV.'],
    working:''+P[5]+': m = '+calcNum(m)+' kg, v = +'+calcNum(u)+' m s⁻¹<br>'+P[4]+': M = '+calcNum(M)+' kg, V = ?||total momentum before = total momentum after<br>0 = mv + MV<br>0 = '+calcNum(m)+' × '+calcNum(u)+' + '+calcNum(M)+'V<br>'+calcNum(M)+'V = −'+f4(m*u)+'<br>V = [[−'+f4(m*u)+'|'+calcNum(M)+']]<br>V = −'+f3(A)+' m s⁻¹ (the opposite way)<br>speed = '+f3(A)+' m s⁻¹'};};
const cm_q2=rnd=>{
  if(rnd()<0.65){const P=calcPick(rnd,[['On an air table, puck A of mass 0.17 kg moving at +2.4 m s⁻¹ hits puck B of mass 0.16 kg, which is at rest. After the collision B moves at +2.1 m s⁻¹. The velocity of A after the collision is',0.17,2.4,0.16,0,2.1],
      ['Ice hockey player P, of mass 82 kg, skating at +3.0 m s⁻¹, collides head-on with player Q, of mass 75 kg, skating at −2.0 m s⁻¹. After the collision Q moves at +1.5 m s⁻¹. The velocity of P after the collision is',82,3.0,75,-2.0,1.5],
      ['A robot of mass 2.7 kg moving at +10 m s⁻¹ crashes into a robot of mass 7.9 kg moving at +5.0 m s⁻¹ in the same direction. After the collision the heavier robot moves at +8.5 m s⁻¹. The velocity of the lighter robot after the collision is',2.7,10,7.9,5.0,8.5]]);
    const m1=P[1],u1=P[2],m2=P[3],u2=P[4],v2=P[5],tot=m1*u1+m2*u2,v1=(tot-m2*v2)/m1,A=mo_r(v1);
    return {q:P[0].replace(' The velocity of',' Velocities to the right are positive, so give a negative answer for a velocity to the left. The velocity of'),unit:'m s⁻¹',answer:A,hints:['Total momentum before = total momentum after: m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂.','Keep the signs: a velocity to the left is negative. A negative answer means that object has reversed.'],
      working:'m₁ = '+calcNum(m1)+' kg, u₁ = '+sg3(u1)+' m s⁻¹<br>m₂ = '+calcNum(m2)+' kg, u₂ = '+sg3(u2)+' m s⁻¹<br>v₂ = '+sg3(v2)+' m s⁻¹||m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂<br>'+calcNum(m1)+' × '+calcNum(u1)+' + '+calcNum(m2)+' × '+(u2<0?'('+sg3(u2)+')':calcNum(u2))+' = '+calcNum(m1)+'v₁ + '+calcNum(m2)+' × '+calcNum(v2)+'<br>'+sg(tot)+' = '+calcNum(m1)+'v₁ + '+f4(m2*v2)+'<br>'+calcNum(m1)+'v₁ = '+sg(tot-m2*v2)+'<br>v₁ = [['+sg(tot-m2*v2)+'|'+calcNum(m1)+']]<br>v₁ = '+sg3(A)+' m s⁻¹'+(A<0?' (it has reversed: it moves to the left)':'')};}
  const P=calcPick(rnd,[['A puck of mass 0.40 kg moving at 3.0 m s⁻¹ hits a stationary puck. After the collision the first puck moves on at 1.0 m s⁻¹ and the second moves at 2.5 m s⁻¹, both in the original direction. The mass of the second puck is',0.40,3.0,1.0,2.5],
    ['A bowling ball of mass 6.5 kg moving at 7.0 m s⁻¹ hits a stationary skittle. Just after, the ball moves on at 5.8 m s⁻¹ and the skittle at 10.4 m s⁻¹, in the same direction. The mass of the skittle is',6.5,7.0,5.8,10.4]]);
  const m1=P[1],u1=P[2],v1=P[3],v2=P[4],m2=mo_r(m1*(u1-v1)/v2);
  return {q:P[0],unit:'kg',answer:m2,hints:['Total momentum before = total momentum after: m₁u₁ + 0 = m₁v₁ + m₂v₂.','Then rearrange for m₂.'],
    working:'m₁ = '+calcNum(m1)+' kg<br>u₁ = '+calcNum(u1)+' m s⁻¹, u₂ = 0<br>v₁ = '+calcNum(v1)+' m s⁻¹, v₂ = '+calcNum(v2)+' m s⁻¹||m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂<br>'+calcNum(m1)+' × '+calcNum(u1)+' + 0 = '+calcNum(m1)+' × '+calcNum(v1)+' + '+calcNum(v2)+'m₂<br>'+f4(m1*u1)+' = '+f4(m1*v1)+' + '+calcNum(v2)+'m₂<br>'+calcNum(v2)+'m₂ = '+f4(m1*(u1-v1))+'<br>m₂ = [['+f4(m1*(u1-v1))+'|'+calcNum(v2)+']]<br>m₂ = '+f3(m2)+' kg'};};

// The moment of a force. The first kind: a vertical force (or a weight) on a tilted lever, so the perpendicular distance is
// x cos θ. The second: rearranged for the force needed.
const mf_q1=rnd=>{
  const P=calcPick(rnd,[['A mechanic pulls vertically downwards with a force of 180 N on the end of a spanner 0.30 m long. The spanner is at 25° above the horizontal. The moment of the force about the nut is','pull',180,0.30,25],
    ['A lid of mass 12 kg is hinged along one edge. Its centre of gravity is 0.25 m from the hinge. The lid is held open at 60° above the horizontal. The moment of its weight about the hinge is','lid',12*G,0.25,60,12],
    ['A drawbridge of mass 850 kg is raised to 40° above the horizontal. Its centre of gravity is 2.2 m from the hinge. The moment of its weight about the hinge is','lid',850*G,2.2,40,850]]);
  const F=P[2],L=P[3],th=P[4],x=L*cosD(th),M=mo_r(F*x),w=P[1]==='lid';
  return {q:P[0],unit:'N m',answer:M,hints:['The moment is Fx, where x is the perpendicular distance from the pivot to the line of action of the force.','The force is vertical, so x is the horizontal distance: x = L cos θ.'].concat(w?['The force is the weight, W = mg.']:[]),
    working:(w?'m = '+calcNum(P[5])+' kg<br>':'F = '+calcNum(F)+' N<br>')+'L = '+calcNum(L)+' m<br>θ = '+th+'°||'+(w?'W = mg = '+calcNum(P[5])+' × 9.81 = '+f4(F)+' N<br>':'')+'x = L cos θ<br>x = '+calcNum(L)+' × cos '+th+'°<br>x = '+f4(x)+' m<br>moment = Fx<br>moment = '+f4(F)+' × '+f4(x)+'<br>moment = '+f3(M)+' N m'};};
const mf_q2=rnd=>{
  if(rnd()<0.5){const P=calcPick(rnd,[['A wheel nut needs a moment of 110 N m to undo it. A wheel brace applies the force at 0.40 m from the nut, at right angles to the brace. The force needed is',110,0.40],
      ['A door needs a moment of 6.3 N m to open it. The handle is 0.78 m from the hinges, and the push is at right angles to the door. The force needed is',6.3,0.78]]);
    const M=P[1],x=P[2],F=mo_r(M/x);
    return {q:P[0],unit:'N',answer:F,hints:['Substitute into moment = Fx, then rearrange for F.'],
      working:'moment = '+calcNum(M)+' N m<br>x = '+calcNum(x)+' m||moment = Fx<br>'+calcNum(M)+' = '+calcNum(x)+'F<br>F = [['+calcNum(M)+'|'+calcNum(x)+']]<br>F = '+f3(F)+' N'};}
  const P=calcPick(rnd,[['To lift a gate bar, a moment of 54 N m is needed about its pivot. Ji-ho pushes vertically down on the bar 0.45 m from the pivot, while the bar is at 30° above the horizontal. The force she needs is',54,0.45,30],
    ['A moment of 38 N m about the hinge will lift a car boot lid. Lucas pushes vertically up on the lid 0.90 m from the hinge, while the lid is at 50° above the horizontal. The force he needs is',38,0.90,50]]);
  const M=P[1],L=P[2],th=P[3],x=L*cosD(th),F=mo_r(M/x);
  return {q:P[0],unit:'N',answer:F,hints:['The force is vertical, so its perpendicular distance from the pivot is the horizontal distance, x = L cos θ.','Then moment = Fx, rearranged for F.'],
    working:'moment = '+calcNum(M)+' N m<br>L = '+calcNum(L)+' m<br>θ = '+th+'°||x = L cos θ<br>x = '+calcNum(L)+' × cos '+th+'°<br>x = '+f4(x)+' m<br>moment = Fx<br>'+calcNum(M)+' = '+f4(x)+'F<br>F = [['+calcNum(M)+'|'+f4(x)+']]<br>F = '+f3(F)+' N'};};

// The principle of moments. The first kind: one pivot and the body's own weight at its centre of gravity (where to stand, the
// weight of a rule, where a rod balances). The second: a body on two supports (moments about one support, then the resultant
// force is zero for the other).
const pm_q1=rnd=>{
  const k=calcPick(rnd,['stand','rule','rod']);
  if(k==='stand'){const P=calcPick(rnd,[['A uniform plank 4.0 m long, of weight 160 N, rests on a pivot 1.5 m from its left end. Emma, of weight 520 N, stands on the left end. How far to the right of the pivot must Raj, of weight 450 N, stand for the plank to balance?',4.0,160,1.5,520,450,'Emma','Raj'],
      ['A uniform plank 3.0 m long, of weight 240 N, rests on a pivot 1.2 m from its left end. Aisha, of weight 380 N, stands on the left end. How far to the right of the pivot must Tom, of weight 300 N, stand for the plank to balance?',3.0,240,1.2,380,300,'Aisha','Tom']]);
    const L=P[1],Wp=P[2],a=P[3],W1=P[4],W2=P[5],g=L/2-a,acw=W1*a,cwp=Wp*g,x=mo_r((acw-cwp)/W2);
    return {q:P[0],unit:'m',answer:x,hints:['The plank’s weight acts at its centre of gravity, the middle: '+calcNum(L/2)+' m from the left end, so '+calcNum(g)+' m to the right of the pivot.','Take moments about the pivot: total clockwise moment = total anticlockwise moment.'],
      working:P[6]+': '+W1+' N, '+calcNum(a)+' m left of the pivot<br>plank: '+Wp+' N, '+calcNum(g)+' m right of the pivot<br>'+P[7]+': '+W2+' N, x right of the pivot||total clockwise moment = total anticlockwise moment<br>'+Wp+' × '+calcNum(g)+' + '+W2+'x = '+W1+' × '+calcNum(a)+'<br>'+f4(cwp)+' + '+W2+'x = '+f4(acw)+'<br>'+W2+'x = '+f4(acw-cwp)+'<br>x = [['+f4(acw-cwp)+'|'+W2+']]<br>x = '+f3(x)+' m'};}
  if(k==='rule'){const P=calcPick(rnd,[['A uniform metre rule is pivoted at its 30.0 cm mark. A 2.00 N weight hung from its 5.0 cm mark keeps it balanced. The weight of the metre rule is',30,2.00,5],
      ['A uniform metre rule is pivoted at its 35.0 cm mark. A 1.80 N weight hung from its 10.0 cm mark keeps it balanced. The weight of the metre rule is',35,1.80,10]]);
    const pv=P[1]/100,F=P[2],at=P[3]/100,d1=pv-at,d2=0.5-pv,W=mo_r(F*d1/d2);
    return {q:P[0],unit:'N',answer:W,hints:['The rule’s weight acts at its centre of gravity, the 50.0 cm mark.','Take moments about the pivot, with the distances in metres from the pivot.'],
      working:'weight: '+calcNum(F)+' N, '+calcNum(d1)+' m from the pivot<br>rule’s weight W: at 50.0 cm, '+calcNum(d2)+' m from the pivot||clockwise moment = anticlockwise moment<br>'+calcNum(d2)+'W = '+calcNum(F)+' × '+calcNum(d1)+'<br>'+calcNum(d2)+'W = '+f4(F*d1)+'<br>W = [['+f4(F*d1)+'|'+calcNum(d2)+']]<br>W = '+f3(W)+' N'};}
  const P=calcPick(rnd,[['A uniform rod 1.20 m long has a weight of 8.0 N. A 4.0 N weight hangs from one end. The distance from that end to the point where the rod balances on a pivot is',1.20,8.0,4.0],
    ['A uniform pole 2.0 m long has a weight of 60 N. A 15 N lamp hangs from one end. The distance from that end to the point where the pole balances on a support is',2.0,60,15]]);
  const L=P[1],W=P[2],F=P[3],x=mo_r(W*L/2/(W+F));
  return {q:P[0],unit:'m',answer:x,hints:['Call the distance from the loaded end to the pivot x. The rod’s weight acts at its middle, '+calcNum(L/2)+' m from that end, so ('+calcNum(L/2)+' − x) from the pivot.','Take moments about the pivot: '+calcNum(F)+'x = '+calcNum(W)+'('+calcNum(L/2)+' − x).'],
    working:'end weight: '+calcNum(F)+' N, x from the pivot<br>rod: '+calcNum(W)+' N, ('+calcNum(L/2)+' − x) from the pivot||clockwise moment = anticlockwise moment<br>'+calcNum(F)+'x = '+calcNum(W)+'('+calcNum(L/2)+' − x)<br>'+calcNum(F)+'x = '+f4(W*L/2)+' − '+calcNum(W)+'x<br>'+calcNum(F+W)+'x = '+f4(W*L/2)+'<br>x = [['+f4(W*L/2)+'|'+calcNum(F+W)+']]<br>x = '+f3(x)+' m'};};
const pm_q2=rnd=>{
  const k=calcPick(rnd,['ends','ends','board']);
  if(k==='ends'){const P=calcPick(rnd,[['A uniform scaffold plank 3.0 m long, of weight 220 N, rests on two trestles, one at each end, A and B. A painter of weight 680 N stands 0.80 m from A. The upward force from trestle A is',3.0,220,680,0.80,'A','painter'],
      ['Two removal workers carry a wardrobe 1.8 m long horizontally, one at each end, A and B. Its weight is 650 N and its centre of gravity is 0.70 m from end A. The upward force from the worker at A is',1.8,0,650,0.70,'A','wardrobe'],
      ['A uniform footbridge 12 m long, of weight 4.8 × 10⁴ N, rests on supports at its ends, A and B. A van of weight 2.2 × 10⁴ N has its centre of gravity 3.0 m from A. The upward force from support A is',12,4.8e4,2.2e4,3.0,'A','van']]);
    const L=P[1],Wb=P[2],W=P[3],d=P[4],big=Wb>=1e4,N=x=>big?sf(x,2):calcNum(x),Nb=x=>big?sf(x,4):f4(x);
    const mB=(Wb*L/2)+(W*(L-d)),RA=mo_r(mB/L);
    return {q:P[0],unit:'N',answer:RA,hints:['Take moments about B, the other support: the force from B then has no moment.','The '+(Wb?'plank’s weight acts at its middle, '+calcNum(L/2)+' m from B; the ':'')+P[6]+'’s weight acts '+calcNum(L-d)+' m from B. The force from A acts '+calcNum(L)+' m from B.'],
      working:(Wb?'plank: '+N(Wb)+' N, '+calcNum(L/2)+' m from B<br>':'')+P[6]+': '+N(W)+' N, '+calcNum(L-d)+' m from B<br>force from A: '+calcNum(L)+' m from B||moments about B: clockwise = anticlockwise<br>'+calcNum(L)+'R<sub>A</sub> = '+(Wb?N(Wb)+' × '+calcNum(L/2)+' + ':'')+N(W)+' × '+calcNum(L-d)+'<br>'+calcNum(L)+'R<sub>A</sub> = '+Nb(mB)+'<br>R<sub>A</sub> = [['+Nb(mB)+'|'+calcNum(L)+']]<br>R<sub>A</sub> = '+(big?sf(RA,3):f3(RA))+' N'};}
  const P=calcPick(rnd,[['A uniform diving board 4.0 m long, of weight 300 N, is bolted down at one end and rests on a support 1.2 m from that end. A diver of weight 600 N stands on the free end. The downward force of the bolt on the board is',4.0,300,600,1.2],
    ['A uniform shelf 0.90 m long, of weight 24 N, is screwed to a wall bracket at one end and rests on a second bracket 0.30 m from that end. A 40 N box sits on the free end. The downward force of the screw on the shelf is',0.90,24,40,0.30]]);
  const L=P[1],Wb=P[2],W=P[3],s=P[4],S=(Wb*L/2+W*L)/s,B=mo_r(S-Wb-W);
  return {q:P[0],unit:'N',answer:B,hints:['First take moments about the fixed end: the support’s upward force S at '+calcNum(s)+' m balances the moments of the board’s weight (at its middle) and the load (at the free end).','Then the resultant force is zero: S = fixing force + weight of board + load.'],
    working:'board: '+calcNum(Wb)+' N, '+calcNum(L/2)+' m from the fixed end<br>load: '+calcNum(W)+' N, '+calcNum(L)+' m from the fixed end<br>support S: '+calcNum(s)+' m from the fixed end||moments about the fixed end: anticlockwise = clockwise<br>'+calcNum(s)+'S = '+calcNum(Wb)+' × '+calcNum(L/2)+' + '+calcNum(W)+' × '+calcNum(L)+'<br>'+calcNum(s)+'S = '+f4(Wb*L/2+W*L)+'<br>S = [['+f4(Wb*L/2+W*L)+'|'+calcNum(s)+']]<br>S = '+f4(S)+' N<br>resultant force = 0<br>S = B + '+calcNum(Wb)+' + '+calcNum(W)+'<br>B = '+f4(S)+' − '+calcNum(Wb+W)+'<br>B = '+f3(B)+' N'};};

{
  $('#panel-calc .acts').insertAdjacentHTML('beforebegin','<p class="consts"><b>Data:</b> g = 9.81 N kg⁻¹.<br>Give answers to 3 s.f.</p>');
  calcAct('calc','Momentum','',Object.assign([calcFix(mp_q1,1)],{cycle:[mp_q1,mp_q2]}),null,'p = mv');
  calcAct('calc','Conservation of momentum','',Object.assign([calcFix(cm_q1,2)],{cycle:[cm_q1,cm_q2]}),null,'total momentum before = total momentum after');
  calcAct('calc','The moment of a force','',Object.assign([calcFix(mf_q1,3)],{cycle:[mf_q1,mf_q2]}),null,'moment of force = Fx');
  calcAct('calc','The principle of moments','',Object.assign([calcFix(pm_q1,4)],{cycle:[pm_q1,pm_q2]}),null,'total clockwise moment = total anticlockwise moment');
  for(let i=2;i>0;i--)pairActs('calc',0,1);   // each pair leaves the next two cards first
}

/* ================= 4. COLLISIONS ================= */
quickCheck('collisions','Which answer is correct?',[
  {title:'Head on',ctx:'Object A, of mass 3.0 kg, moves to the right at 4.0 m s⁻¹. Object B, of mass 2.0 kg, moves to the left at 5.0 m s⁻¹. They collide.',
    q:'What is the total momentum of A and B after the collision?',
    options:[{text:'2.0 kg m s⁻¹ to the right',correct:true},
      {text:'2.0 kg m s⁻¹ to the left',why:'A’s momentum is 12 kg m s⁻¹ to the right and B’s is 10 kg m s⁻¹ to the left, so the total is to the right.'},
      {text:'22 kg m s⁻¹ to the right',why:'Momentum is a vector. The total momentum is not the sum of the magnitudes: B moves the other way, so its momentum is negative.'},
      {text:'0 kg m s⁻¹, because they stop',why:'The total momentum after equals the total momentum before, 12 − 10 = 2.0 kg m s⁻¹, whatever happens in the collision.'}],
    explain:'Taking to the right as positive: total momentum before = 3.0 × 4.0 + 2.0 × (−5.0) = 12 − 10 = +2.0 kg m s⁻¹. No external resultant force acts, so the total momentum after is also 2.0 kg m s⁻¹ to the right.'},
  {title:'Sticking together',ctx:'Glider P, of mass 2m, moves at speed u towards glider Q, of mass m, which is at rest. They collide and stick together.',
    q:'Which statement is correct?',
    options:[{text:'During the collision, the force of P on Q is equal in magnitude to the force of Q on P.',correct:true},
      {text:'During the collision, the force of P on Q is greater than the force of Q on P, because P has more mass.',why:'That contradicts Newton’s third law: the two forces are a pair, so they are always equal in magnitude and opposite in direction, whatever the masses.'},
      {text:'After the collision, they move together at a speed of [[u|2]].',why:'Total momentum before = 2mu, and the combined mass after is 3m, so the speed is [[2u|3]], not [[u|2]].'},
      {text:'P loses more momentum than Q gains.',why:'The forces are equal and opposite and act for the same time, so the change of momentum of each glider is the same size but in the opposite direction.'}],
    explain:'By Newton’s third law the forces between P and Q are equal and opposite, and they act for the same time, so P loses as much momentum as Q gains. 2mu = 3mv, so v = [[2u|3]].'},
  {title:'Joining a row',ctx:'A trolley of mass m moving at velocity v runs into a row of three identical trolleys, each of mass m, which are at rest. All four move off together.',
    q:'What is their velocity after the collision?',
    options:[{text:'[[v|4]]',correct:true},
      {text:'[[v|3]]',why:'The moving trolley joins the other three, so the mass after is 4m, not 3m.'},
      {text:'[[3v|4]]',why:'The total momentum mv is shared by a mass of 4m: mv = 4mv′, so v′ = [[v|4]].'},
      {text:'v',why:'The momentum stays the same, but the mass has increased four times, so the velocity is a quarter of v.'}],
    explain:'Total momentum before = mv (the other trolleys are at rest). After, the mass is 4m: mv = 4mv′, so v′ = [[v|4]].'},
  {title:'What could happen?',ctx:'Ball A, of mass 0.40 kg, moves to the right at 3.0 m s⁻¹ and hits ball B, of mass 0.20 kg, which is at rest. Both move along the same line afterwards. Velocities to the right are positive.',
    q:'Which pair of velocities after the collision is possible?',
    options:[{text:'A: +1.0 m s⁻¹, B: +4.0 m s⁻¹',correct:true},
      {text:'A: 0, B: +3.0 m s⁻¹',why:'A and B have different masses, so they do not just swap velocities. The total momentum after would be 0.20 × 3.0 = 0.60 kg m s⁻¹, but it must be 1.2 kg m s⁻¹.'},
      {text:'A: +1.5 m s⁻¹, B: +1.5 m s⁻¹',why:'The total momentum after would be 0.60 × 1.5 = 0.90 kg m s⁻¹, but it must equal the total before, 0.40 × 3.0 = 1.2 kg m s⁻¹.'},
      {text:'A: −1.0 m s⁻¹, B: +4.0 m s⁻¹',why:'A’s momentum after would be −0.40 kg m s⁻¹, so the total would be −0.40 + 0.80 = 0.40 kg m s⁻¹, not 1.2 kg m s⁻¹.'}],
    explain:'Total momentum before = 0.40 × 3.0 = 1.2 kg m s⁻¹. Only A: +1.0 and B: +4.0 give 0.40 × 1.0 + 0.20 × 4.0 = 1.2 kg m s⁻¹ after.'},
  {title:'Pushing apart',ctx:'Oliver, of mass 80 kg, and Hana, of mass 50 kg, stand at rest on ice. They push each other apart.',
    q:'Which row is correct, just after they push apart?',
    options:[{text:'Size of momentum: the same for both. Speed: Hana’s is greater.',correct:true},
      {text:'Size of momentum: Oliver’s is greater. Speed: Hana’s is greater.',why:'The total momentum is zero before, so it is zero after: their momenta are equal in size and opposite in direction.'},
      {text:'Size of momentum: the same for both. Speed: the same for both.',why:'Their momenta are the same size, but p = mv, so the one with less mass (Hana) has the greater speed.'},
      {text:'Size of momentum: the same for both. Speed: Oliver’s is greater.',why:'With equal momenta, the speed is inversely proportional to the mass: Hana has less mass, so she moves faster.'}],
    explain:'The total momentum is zero before they push, so it is zero after: 80v₁ + 50v₂ = 0. Their momenta are equal in size and opposite in direction, and Hana, with less mass, moves faster ([[80|50]] = 1.6 times as fast).'}
]);

/* ================= 5. EQUILIBRIUM ================= */
sketchQs('equilibrium');
{
  // (1) a beam on a pivot, centre of gravity G, and a force F: which arrangement can never be in equilibrium?
  const PX=75,BY=40;
  const beam=gx=>'<rect x="10" y="'+(BY-5)+'" width="130" height="10" rx="2" fill="var(--panel)" stroke="var(--ink-soft)" stroke-width="1.5"/>'+
    '<path d="M'+PX+','+(BY+5)+'L'+(PX-9)+','+(BY+21)+'H'+(PX+9)+'Z" fill="var(--bg)" stroke="var(--ink-faint)" stroke-width="1.2"/>'+
    '<circle cx="'+gx+'" cy="'+BY+'" r="2.6" fill="var(--ink)"/>'+vtxt(gx,BY-9,'G')+arw(gx,BY+5,gx,BY+42,'',{c:'var(--ink-soft)',w:1.8});
  const Fd=x=>arw(x,BY-38,x,BY-6,'',{})+vtxt(x+(x<PX?-9:9),BY-26,'F'),Fu=x=>arw(x,BY+44,x,BY+6,'',{})+vtxt(x+(x<PX?-9:9),BY+36,'F');
  const opt=(gx,f)=>vdSvg(beam(gx)+f,150,90);
  // (4) a trapdoor of length L hinged at one end, held open at θ above the horizontal; its weight acts at its middle
  const th=35,hx=20,hy=78,len=110,ex=hx+len*cosD(th),ey=hy-len*sinD(th),mx=hx+len/2*cosD(th),my=hy-len/2*sinD(th);
  const door=vdSvg('<path d="M8,'+hy+'H150" stroke="var(--ink-faint)" stroke-width="1.2"/>'+
    '<path d="M'+hx+','+hy+'L'+ex.toFixed(1)+','+ey.toFixed(1)+'" stroke="var(--ink-soft)" stroke-width="6" stroke-linecap="round"/>'+
    '<circle cx="'+hx+'" cy="'+hy+'" r="4" fill="var(--panel)" stroke="var(--ink)" stroke-width="1.5"/>'+
    arw(mx,my,mx,my+30,'',{c:'var(--ink-soft)',w:1.8})+vtxt(mx+10,my+26,'W','start')+
    '<path d="M'+(hx+18)+','+hy+'A18,18 0 0 0 '+(hx+18*cosD(th)).toFixed(1)+','+(hy-18*sinD(th)).toFixed(1)+'" fill="none" stroke="var(--ink-faint)" stroke-width="1.2"/>'+vtxt(hx+22,hy-3,'θ','start')+
    vtxt((hx+0.75*len*cosD(th)-9*sinD(th)).toFixed(1),(hy-0.75*len*sinD(th)-9*cosD(th)).toFixed(1),'L')+vtxt(hx,hy+13,'hinge'),160,96);
  // (2) a uniform plank on two trestles P and Q, with a tin of paint nearer Q
  const plank=vdSvg('<rect x="10" y="40" width="130" height="9" rx="2" fill="var(--panel)" stroke="var(--ink-soft)" stroke-width="1.5"/>'+
    '<path d="M30,49L24,68H36Z M120,49L114,68H126Z" fill="var(--bg)" stroke="var(--ink-faint)" stroke-width="1.2"/><path d="M6,68H144" stroke="var(--ink-faint)" stroke-width="1.2"/>'+
    '<rect x="96" y="26" width="14" height="14" rx="2" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.4"/>'+vtxt(103,20,'tin')+
    vtxt(30,82,'P')+vtxt(120,82,'Q'),150,90);
  quickCheck('equilibrium','Which answer is correct?',[
    {title:'Could it balance?',ctx:'A beam rests on a pivot. Its centre of gravity is at G, where its weight acts. A force F also acts on the beam.',
      q:'Which arrangement could not be in equilibrium?',
      options:[{text:opt(105,Fd(132)),correct:true},
        {text:opt(105,Fd(18)),why:'The weight at G has a clockwise moment about the pivot. F pushes down on the other side, so its moment is anticlockwise and could balance the clockwise moment of the weight.'},
        {text:opt(105,Fu(132)),why:'F pushes up on the same side as G, so its moment is anticlockwise and could balance the clockwise moment of the weight.'},
        {text:opt(45,Fu(18)),why:'The weight at G has an anticlockwise moment. F pushes up on the same side, so its moment is clockwise and could balance it.'}],
      explain:'For equilibrium the resultant moment about the pivot must be zero, so the moment of F must be opposite to the moment of the weight. With G to the right of the pivot and F pushing down further to the right, both moments are clockwise, so they can never balance.'},
    {title:'Two supports',ctx:'A uniform plank rests on two trestles, P and Q. A tin of paint stands on the plank, nearer to Q than to P.'+plank,
      q:'Which statement about the sizes of the forces is correct?',
      options:[{text:'The force from Q is greater than the force from P.',correct:true},
        {text:'The force from P is greater than the force from Q.',why:'Take moments about P: the tin is nearer Q, so its moment about P is large, and Q must push up harder to balance it. The trestle nearer the load pushes harder.'},
        {text:'The force from Q is greater than the total weight of the plank and the tin.',why:'The plank is in equilibrium, so the resultant force is zero: the forces from P and Q together equal the total weight. Neither one alone can be greater than it.'},
        {text:'The forces from P and Q add up to more than the total weight.',why:'In equilibrium the resultant force is zero: the total upward force must equal the total weight.'}],
      explain:'Resultant force zero: P + Q = total weight. Resultant moment zero, taking moments about P: the tin’s weight acts further from P than the middle does, so Q must provide the larger upward force.'},
    {title:'Find the expression',ctx:'A plank of negligible weight rests horizontally on a pivot. Person A, of weight P, stands a distance x to the left of the pivot. Person B stands a distance y to the right of the pivot. The plank is in equilibrium, and the pivot pushes up on it with a force R.',
      q:'Which expression is equal to R?',
      options:[{text:'[[Px|y]] + P',correct:true},
        {text:'[[Px|y]] − P',why:'R must hold up both people, so it is P plus B’s weight. The weights add; they do not subtract.'},
        {text:'[[Py|x]] + P',why:'Moments about the pivot: Px = (B’s weight) × y, so B’s weight is [[Px|y]], not [[Py|x]].'},
        {text:'[[Py|x]] − P',why:'B’s weight comes from Px = (B’s weight) × y, so it is [[Px|y]]; and R is the sum of the two weights.'}],
      explain:'Moments about the pivot: Px = (B’s weight) × y, so B’s weight = [[Px|y]]. The resultant force is zero, so R = P + [[Px|y]].'},
    {title:'A tilted trapdoor',ctx:'A uniform trapdoor of length L and weight W is hinged at one end. It is held open at an angle θ above the horizontal.'+door,
      q:'What is the moment of its weight about the hinge?',
      options:[{text:'[[WL|2]] cos θ',correct:true},
        {text:'[[WL|2]] sin θ',why:'The weight is vertical, so its perpendicular distance from the hinge is the horizontal distance to the centre of gravity, [[L|2]] cos θ.'},
        {text:'WL cos θ',why:'The weight acts at the centre of gravity, the middle of a uniform trapdoor, so the distance along it is [[L|2]], not L.'},
        {text:'[[WL|2]]',why:'That is only true when the trapdoor is horizontal. Tilted, the perpendicular distance from the hinge to the line of action of the weight is smaller: [[L|2]] cos θ.'}],
      explain:'Moment = Fx, where x is the perpendicular distance from the hinge to the line of action of the force. The weight acts vertically through the middle, so x = [[L|2]] cos θ and the moment is [[WL|2]] cos θ.'},
    {title:'Where does it balance?',ctx:'A rod is made of two halves of the same length and diameter joined end to end: one half is steel, the other is wood. Steel is much denser than wood.',
      q:'Where must a pivot be placed for the rod to balance?',
      options:[{text:'In the steel half, near the join.',correct:true},
        {text:'At the join, in the middle of the rod.',why:'The middle is the centre of gravity only for a uniform rod. The steel half is heavier, so the centre of gravity is nearer the steel end.'},
        {text:'In the wood half, near the join.',why:'The rod balances at its centre of gravity, which is nearer the heavier part. The steel half has the greater weight.'},
        {text:'At the end of the steel half.',why:'The wood half has some weight too, with a moment about any point in the steel half. The balance point is between the centres of the two halves, nearer the steel.'}],
      explain:'A rod balances on a pivot under its centre of gravity, the point where its weight may be considered to act. The weight of the steel half is greater, so the centre of gravity lies in the steel half, between the centres of the two halves and nearer the steel.'}
  ]);
}

/* ================= 6. EXPLAIN ================= */
quickCheck('explain','Which statement is correct?',[
  {title:'Conservation of momentum',q:'Which is the principle of conservation of linear momentum?',
    options:[{text:'The total momentum of a system remains constant, provided no external resultant force acts on it.',correct:true},
      {text:'The total momentum in a collision is always the same, whatever forces act on the objects.',why:'It needs a condition: momentum is conserved only provided no external (unbalanced, resultant) force acts on the system, in a closed system.'},
      {text:'The total kinetic energy before a collision equals the total kinetic energy after.',why:'That is about energy, not momentum, and kinetic energy is often not conserved: some is transferred to thermal energy when objects stick together.'},
      {text:'Each object keeps the same momentum during a collision.',why:'Each object’s momentum changes in a collision. It is the total momentum of the system that stays constant.'}],
    explain:'Total momentum before (a collision) = total momentum after: the momentum of a system remains constant, provided no external resultant force acts on it.'},
  {title:'Why it is conserved',q:'Two gliders, A and B, collide on an air track. Which explains why the total momentum does not change?',
    options:[{text:'The forces on A and B are equal and opposite and act for the same time, so their changes in momentum are equal and opposite.',correct:true},
      {text:'The forces on A and B balance, so there is no resultant force on either glider.',why:'The two forces act on different gliders, so they do not cancel: each glider has a resultant force on it and accelerates. It is the changes in momentum that cancel.'},
      {text:'The heavier glider exerts the larger force, so the changes in momentum cancel.',why:'By Newton’s third law the two forces are always equal in magnitude, whatever the masses.'},
      {text:'Kinetic energy is conserved, so momentum must be conserved too.',why:'Momentum is conserved even when kinetic energy is not. It follows from Newton’s second and third laws, not from energy.'}],
    explain:'By Newton’s third law the gliders exert equal and opposite forces on each other, for the same time. By Newton’s second law (force = rate of change of momentum) their changes of momentum are the same size but in opposite directions, so the total does not change.'},
  {title:'Centre of gravity',q:'Which is the meaning of the centre of gravity of an object?',
    options:[{text:'The point where the weight of the object may be considered to act.',correct:true},
      {text:'The point where all the mass of the object is.',why:'Mass is not a force, and the mass is spread through the whole object. The centre of gravity is about where the weight may be taken to act.'},
      {text:'The only point on the object that gravity pulls on.',why:'The weight acts on every part of the object. The centre of gravity gives an average point of action.'},
      {text:'The middle of the object.',why:'Only for a uniform, symmetrical object. A hammer’s centre of gravity is close to its heavy head, for example.'}],
    explain:'The centre of gravity is the point through which the weight of the object may be considered to act. For a uniform object it is at the middle.'},
  {title:'In equilibrium',q:'A plank on a pivot carries two children and is balanced, at rest. Which row is correct?',
    options:[{text:'Resultant force on the plank: zero. Resultant moment on the plank: zero.',correct:true},
      {text:'Resultant force: zero. Resultant moment: not zero.',why:'If the resultant moment were not zero, the plank would start to turn. In equilibrium the total clockwise moment equals the total anticlockwise moment.'},
      {text:'Resultant force: equal to the total weight, upwards. Resultant moment: zero.',why:'The pivot pushes up with a force equal to the total weight, so the resultant force on the plank is zero.'},
      {text:'Resultant force: not zero. Resultant moment: not zero.',why:'The plank is balanced and at rest: both the resultant force and the resultant moment (about any point) must be zero.'}],
    explain:'An object is in equilibrium when the resultant force is zero and the resultant moment about any point is zero.'},
  {title:'A vector',q:'Which of these quantities is a vector?',
    options:[{text:'Momentum',correct:true},
      {text:'Kinetic energy',why:'Energy has size but no direction, so it is a scalar.'},
      {text:'Mass',why:'Mass has size but no direction, so it is a scalar.'},
      {text:'Power',why:'Power is energy transferred per second, which has no direction, so it is a scalar.'}],
    explain:'Momentum, p = mv, has the direction of the velocity, so it is a vector. That is why momenta in opposite directions are given opposite signs.'},
  {title:'Units of a moment',q:'What are the SI base units of the moment of a force?',
    options:[{text:'kg m² s⁻²',correct:true},
      {text:'kg m s⁻²',why:'Those are the units of a force (N). A moment is a force times a distance, so there is another metre.'},
      {text:'kg m s⁻¹',why:'Those are the units of momentum (mass × velocity).'},
      {text:'kg m⁻¹ s⁻²',why:'Those are the units of pressure, force per unit area. A moment is force × distance.'}],
    explain:'Moment = Fx, in N m. A newton is kg m s⁻², so N m = kg m s⁻² × m = kg m² s⁻².'}
]);
