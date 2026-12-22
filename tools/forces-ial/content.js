/* ================= Forces and Newton's Laws (TODO 6n, 18 Dec 2026): IAL 8–10 and 12, in the IAL/IB format =================
   Built by tools/forces-ial/build.py into forces-newtons-laws-ial.html (LV 'ial'). Edit the source, never the built page. IAL only:
   IB A.2 is not in Alex's IB order (tools/handoffs/ial-workouts.md, Unit 1), so there is no IB twin.
   Format (tools/handoffs/ial-workouts.md, Alex 6 Dec 2026): a tab per animation (nothing under the frame), Calculations (one
   question on screen per equation, Next question cycles through its kinds), then three multiple-choice tabs.
   Frames, all at level=ial: free-body-diagrams.html (build the diagram, then Check: the page is its own activity),
   newtons-laws.html (the three laws; its old predict questions under each stage are hidden in a frame, as nothing goes under a
   framed animation) and skydiver.html (its own Questions, ?show=predict). No CP1 link yet: free-fall-practical.html is 5h.
   Which three MC kinds: counted in the IAL Past Paper Index (18 Dec 2026; 142 MCQs on spec 8–10 and 12 across WPH11, WPH01,
   6PH01, 8PH0/01, 8PH0/02, 9PH0/01 and 9PH0/02): free-body or vector diagrams, about 23; Newton's third law pairs, about 22;
   forces on objects moving through a fluid and terminal velocity, about 24, most of them "which equation" or "which statement";
   the force equation for a lift, cable, rocket or thrown ball, about 13; graphs of the motion, about 13; definitions (g, centre
   of gravity, terminal velocity, resultant force) a few. So: Pick the Diagram (free-body diagrams drawn by the page, and the
   skydiver's acceleration–time graph), Which Equation? (the force equation, fluids, lifts, rockets) and Explain (third law
   pairs, which law, definitions). The numerical MCQs (g on a planet, the acceleration of a boat) are covered by Calculations.
   Question kinds modelled on (scenario, numbers and wording changed; nothing copied; R = reserved, for the kind only):
   Pick the Diagram: 9PH0/01 Jun 2025 Q9 R, 8PH0/01 Jun 2023 Q1 R (a projectile with air resistance); WPH01 Oct 2018 Q5, Oct 2016
   Q2, 6PH01 Jun 2011 Q8 (a box on a ramp, no component drawn as an extra force); 6PH01 Jun 2014 Q7, 8PH0/01 Jun 2017 Q3, WPH11
   Jan 2024 Q15(b)(i) R (terminal velocity in a liquid, U + D = W); WPH11 Oct 2019 Q6, WPH01 Jan 2019 Q9 (a force drawn in the
   wrong position: the weight at the centre of gravity); 9PH0/02 Jun 2022 Q1, WPH11 Jun 2021 Q8 R (an acceleration–time graph).
   Which Equation?: WPH01 Jun 2017 Q4, 6PH01 Jun 2016 Q5 (a stone sinking and speeding up); 6PH01 Jun 2017 Q2, 8PH0/02 Jun 2016
   Q4 (a bubble rising at a constant velocity); 9PH0/01 Jun 2024 Q9 R, 6PH01 Jan 2010 Q6, Jun 2017 Q9 (the normal force in a
   lift); 6PH01 Jun 2014 R Q8, WPH11 Oct 2023 Q11(a) R (a rocket at lift-off); WPH11 Jan 2020 Q4 R (a ball rising with air
   resistance).
   Explain: 6PH01 Jan 2011 Q6, Jun 2016 Q1, 8PH0/01 Specimen Q6, WPH11 Jan 2021 Q9 R, Oct 2025 Q3 R (the properties of a third law
   pair); WPH01 Jun 2018 Q9, WPH11 Oct 2020 Q2 R, Jan 2026 Q7 R (the partner of a force); WPH11 Jun 2025 Q4 R, Oct 2022 Q18(b) R
   (why the weight and the normal contact force are not a pair); WPH01 Jun 2018 Q8, 6PH01 Jun 2013 Q10 (which law); WPH11 Jan 2020
   Q2 R, Jan 2023 Q2 R (gravitational field strength); WPH01 Jan 2019 Q10, 9PH0/01 Jun 2018 Q3 (at terminal velocity).
   Calculations: 6PH01 Jun 2010 Q15(b), WPH01 Jan 2016 Q5, 6PH01 Jan 2012 Q8, Jun 2016 Q12(a) (W = mg and g = F/m); WPH11 Oct 2022
   Q11(b) R, Jan 2025 Q11 R, Oct 2025 Q11 R, Jun 2024 Q10 R (ΣF = ma with two forces), 6PH01 Jun 2010 Q16(c), WPH11 Jun 2021 Q14(b) R
   (the force from a change in velocity); 6PH01 Jan 2009 Q11, WPH11 Oct 2023 Q11(a) R (a rocket at lift-off), WPH11 Jun 2023 Q20(b)(ii)
   R, WPH01 Jan 2014 Q15(b)(i), 8PH0/01 Jun 2023 Q17(b)(i) R (cables and lifts); WPH01 Specimen Q18(b), 6PH01 Jun 2013 Q18(b) (the drag
   at an instant), WPH11 Jan 2023 Q18(a)(ii) R (terminal velocity from D = kv²).
   Feedback worded from the mark schemes: WPH11 Oct 2022 (Q11(a): the resultant force is "the (vector) sum of all forces"; Q14:
   "upthrust = weight + drag", "the forces (on the balloon) are balanced"; Q18(b): a third law pair is "forces of equal magnitude
   that act in opposite directions", the "same type of force", acting on "different bodies"; the weight and the normal contact force
   both act on the same body and "one force is gravitational and the other is a contact force"); WPH11 Oct 2020 (Q14: "as velocity
   increases the air resistance increases", "resultant force decreases until it becomes zero and diver reaches terminal velocity");
   WPH11 Jun 2021 (Q18(a): terminal velocity is "the constant maximum velocity reached by an object falling (through a fluid)" when
   "the drag plus the upthrust equals the weight"); WPH11 Jan 2022 (Q14: "the reaction/contact force is the reading on the
   scales"); WPH11 Jan 2023 (Q13(a)(ii): the centre of gravity is "the point through which the weight of the object may be taken
   to act"; Q13(a)(i): equilibrium is zero resultant force and zero moment); WPH11 Oct 2024 (Q15(a): "by Newton's third law, the
   ground exerts a force equal (in magnitude) and opposite (in direction) on the athlete").
   Symbols as on the IAL formula sheet (W, R, T, D, U); g = 9.81 N kg⁻¹. */
const LV='%%LV%%';
const LQ='level=ial';
const G=9.81;

/* ---- numbers: s significant figures, written out (copied from tools/vectors-ial/content.js) ---- */
const mo_r=(x,s)=>+(x*(1+1e-12)).toPrecision(s||3);
const mo_f=(x,s)=>{s=s||3;const v=mo_r(x,s);if(v===0)return '0';const e=Math.floor(Math.log10(Math.abs(v))+1e-9);
  const t=v.toFixed(Math.max(0,s-1-e)),q=t.split('.');if(q[0].length>4)q[0]=q[0].replace(/\B(?=(\d{3})+(?!\d))/g,' ');return q.join('.');};
const f4=x=>mo_f(x,4),f3=x=>mo_f(x,3);
const D2R=Math.PI/180,sinD=d=>Math.sin(d*D2R),cosD=d=>Math.cos(d*D2R);
// a number in standard form for a question or working: 2.4 × 10⁷
const SUP={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
const sf=(x,s)=>{const e=Math.floor(Math.log10(Math.abs(x))+1e-9),m=mo_f(x/Math.pow(10,e),s||3);return m+' × 10'+String(e).split('').map(c=>SUP[c]).join('');};

/* ---- small sketch graphs (no numbers, as in the papers; copied from tools/vectors-ial/content.js) ---- */
const skPath=(pts,mid)=>pts.map((p,i)=>(i?'L':'M')+(18+p[0]*124).toFixed(1)+','+(mid?41-30*p[1]:70-58*p[1]).toFixed(1)).join('');
const skPanel=(segs,lab,mid)=>'<path d="M16,4V'+(mid?78:76)+'M16,'+(mid?41:70)+'H146" fill="none" stroke="currentColor" stroke-width="1.5"/>'+
  segs.map(s=>'<path d="'+skPath(s,mid)+'" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>').join('')+
  '<text x="3" y="11" class="sk-t">'+lab+'</text><text x="139" y="'+(mid?53:80)+'" class="sk-t">t</text>';
const sk1=(pts,lab,mid)=>'<svg class="sk" viewBox="0,0,150,82" aria-hidden="true">'+skPanel([pts],lab,mid)+'</svg>';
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
  const run=()=>$$('.qc-item',host).forEach(b=>{if(b.querySelector('.pred-opt svg')){b.classList.add('qc-sketch');
    $$('.pred-opt svg.sk',b).forEach(skTall);}});
  run();new MutationObserver(run).observe(host,{childList:true,subtree:true});};

/* ---- free-body diagrams: arrows with solid heads (arw copied from tools/vectors-ial/content.js) ----
   arw(x1, y1, x2, y2, label, o): o.c colour, o.w width, o.side (1 or −1: which side of the line the label goes), o.d its
   distance from the line. A force is drawn from the point where it acts, its length to scale. */
function arw(x1,y1,x2,y2,lab,o){
  o=o||{};const c=o.c||'var(--accent)',w=o.w||2.2,L=Math.hypot(x2-x1,y2-y1),ux=(x2-x1)/L,uy=(y2-y1)/L,h=8,hw=3.8;
  const bx=x2-ux*h,by=y2-uy*h,F=n=>n.toFixed(1);
  let s='<path d="M'+F(x1)+','+F(y1)+'L'+F(bx)+','+F(by)+'" stroke="'+c+'" stroke-width="'+w+'" fill="none"'+(o.dash?' stroke-dasharray="5 4"':'')+'/>'+
    '<path d="M'+F(x2)+','+F(y2)+'L'+F(bx-uy*hw)+','+F(by+ux*hw)+'L'+F(bx+uy*hw)+','+F(by-ux*hw)+'Z" fill="'+c+'"/>';
  if(lab){const sd=o.side||1,d=o.d||10,mx=(o.lx!==undefined?o.lx:(x1+x2)/2+(uy)*d*sd),my=(o.ly!==undefined?o.ly:(y1+y2)/2-(ux)*d*sd);
    s+='<text class="vd-t" x="'+F(mx)+'" y="'+F(my+4)+'" text-anchor="'+(o.a||'middle')+'">'+lab+'</text>';}
  return s;
}
const vdSvg=(inner,w,h,cls)=>'<svg class="'+(cls||'vd')+'" viewBox="0,0,'+(w||150)+','+(h||100)+'" aria-hidden="true">'+inner+'</svg>';
const vtxt=(x,y,t,a)=>'<text class="vd-t" x="'+x+'" y="'+y+'" text-anchor="'+(a||'middle')+'">'+t+'</text>';
// a force from (x, y) at angle a (degrees, 0 = right, 90 = up), length L, label lab placed beyond its head
const fArw=(x,y,a,L,lab,o)=>{o=o||{};const ex=x+L*cosD(a),ey=y-L*sinD(a),k=L+(o.lo||11);
  return arw(x,y,ex,ey,lab,Object.assign({lx:x+k*cosD(a)+(o.dx||0),ly:y-k*sinD(a)+(o.dy||0)},o));};
const dot=(x,y)=>'<circle cx="'+x+'" cy="'+y+'" r="3" fill="var(--ink)"/>';

/* ================= 1. FREE-BODY DIAGRAMS (frame: free-body-diagrams.html at level=ial) ================= */
exploreFrameQ('fbd','Draw the free-body diagram',
  'Each situation highlights one object. Add the forces that act <b>on that object</b> from <b>Add a force</b>, then drag each arrow’s tip to point it the right way and to set its length: equal forces end on the same ring, and in equilibrium the arrows must balance. Press <b>Check</b> to see what is missing, what should not be there and which lengths are wrong, or <b>Show answer</b> once you have tried. Part A is balanced forces (zero resultant force: at rest, or moving at a constant velocity); Part B is objects that are accelerating, where the arrows do not balance and the resultant force points the same way as the acceleration; Part C picks one object from a group, so only the forces on that object go on its diagram. Use the arrows beside the situation to move through all eighteen.',
  'animations/free-body-diagrams.html',LQ,'Free-body diagram builder: add the forces on the highlighted object, set their directions and sizes, then check','free-body diagrams');

/* ================= 2. NEWTON'S LAWS (frame: newtons-laws.html at level=ial) ================= */
exploreFrameQ('laws','Newton’s three laws',
  'Choose a law at the top. <b>First law:</b> push the puck and watch its velocity–time graph. On frictionless ice, once the push ends the resultant force is zero, so the puck keeps moving at a constant velocity; on rough ice, friction is a resultant force against the motion, so it decelerates. <b>Second law:</b> Freya stands on bathroom scales in a lift. Choose how the lift moves and press <b>Go</b>: the scales read the normal (contact) force R on her, and ΣF = ma gives R − W = ma. R is greater than W only while the acceleration is upwards, and equal to W whenever the velocity is constant, whichever way the lift is moving. <b>Third law:</b> Priya and Arjun push each other apart on ice. The two forces are a third law pair: equal in magnitude, opposite in direction, the same type of force (contact), and acting on different bodies, so the one with less mass has the greater acceleration.',
  'animations/newtons-laws.html',LQ,'Newton’s laws animation: a puck on ice, a person on scales in a lift, and two people pushing each other apart','Newton’s laws');

/* ================= 3. TERMINAL VELOCITY (frame: skydiver.html at level=ial) ================= */
exploreFrameQ('skydiver','Falling to terminal velocity',
  'Astrid jumps from a plane. Her weight W stays the same, but the air resistance F<sub>D</sub> increases as her velocity increases. So the resultant force W − F<sub>D</sub> decreases, her acceleration (the gradient of the velocity–time graph, and the line on the acceleration–time graph under it) falls from g towards zero, and when F<sub>D</sub> = W the resultant force is zero and she falls at terminal velocity. When the parachute opens, F<sub>D</sub> is suddenly greater than W: the resultant force is upwards and she decelerates, until F<sub>D</sub> = W again at a lower terminal velocity. Watch the force arrows, which are drawn to scale, and the tangent whose gradient is her acceleration. When you are ready, press <b>Questions</b>: a point P is marked on the graph, and you choose the arrow that shows the air resistance or her acceleration there.',
  'animations/skydiver.html',LQ,'Skydiver animation: weight and air resistance drawn to scale, with her velocity–time and acceleration–time graphs','skydiver');

/* ================= 4. CALCULATIONS: one question on screen per card, Next question cycles its kinds ================= */
// Weight and gravitational field strength. The first kind needs a rearrangement (the mass from a weight) or g = F/m; the second
// two steps: g from a test mass, then a weight there, or a mass from an Earth weight, then the weight somewhere else.
const wg_q1=rnd=>{
  const k=calcPick(rnd,['m','m','g']);
  if(k==='m'){const P=calcPick(rnd,[['A crane can safely lift a load of weight 48 kN. The greatest mass it can lift is',48000,G,''],
      ['A Mars rover has a weight of 3340 N on Mars, where g = 3.71 N kg⁻¹. Its mass is',3340,3.71,'Mars'],
      ['A bridge has a sign saying its greatest safe load is a weight of 180 kN. The greatest mass of lorry that can cross it is',180000,G,''],
      ['A full suitcase has a weight of 226 N. Its mass is',226,G,'']]);
    const W=P[1],g=P[2],m=mo_r(W/g);
    return {q:P[0],unit:'kg',answer:m,hints:['Substitute into W = mg, then rearrange for m.'],
      working:'W = '+calcNum(W)+' N<br>g = '+(g===G?'9.81':g)+' N kg⁻¹<br>m = ?||W = mg<br>'+calcNum(W)+' = '+(g===G?'9.81':g)+'m<br>m = [['+calcNum(W)+'|'+(g===G?'9.81':g)+']]<br>m = '+f3(m)+' kg'};}
  const P=calcPick(rnd,[['A space probe on a distant moon hangs a 2.50 kg test mass from a newtonmeter, which reads 4.10 N. The gravitational field strength on the moon is',4.10,2.50],
    ['A lander on a planet hangs a 0.800 kg test mass from a force sensor, which reads 8.84 N. The gravitational field strength at the surface of the planet is',8.84,0.800]]);
  const F=P[1],m=P[2],g=mo_r(F/m);
  return {q:P[0],unit:'N kg⁻¹',answer:g,hints:['g is the force per unit mass: g = [[F|m]].'],
    working:'F = '+f3(F)+' N<br>m = '+f3(m)+' kg||g = [[F|m]]<br>g = [['+f3(F)+'|'+f3(m)+']]<br>g = '+f3(g)+' N kg⁻¹'};};
const wg_q2=rnd=>{
  const k=calcPick(rnd,['moon','earth','earth']);
  if(k==='moon'){const P=calcPick(rnd,[['An astronaut’s 1.50 kg calibration mass weighs 2.43 N on the Moon. Her spacesuit and kit have a mass of 125 kg. Their weight on the Moon is',1.50,2.43,125],
      ['A 2.00 kg test mass weighs 7.42 N on Mars. A Mars helicopter has a mass of 1.80 kg. Its weight on Mars is',2.00,7.42,1.80]]);
    const m1=P[1],W1=P[2],m2=P[3],g=W1/m1,W2=mo_r(m2*g);
    return {q:P[0],unit:'N',answer:W2,hints:['First find g there from the test mass: g = [[F|m]].','Then use W = mg for the second object, with that g.'],
      working:'test mass = '+f3(m1)+' kg<br>its weight = '+f3(W1)+' N<br>m = '+f3(m2)+' kg||g = [[F|m]]<br>g = [['+f3(W1)+'|'+f3(m1)+']]<br>g = '+f4(g)+' N kg⁻¹<br>W = mg<br>W = '+f3(m2)+' × '+f4(g)+'<br>W = '+f3(W2)+' N'};}
  const P=calcPick(rnd,[['A rock sample has a weight of 52.0 N on Earth. Its weight on Mars, where g = 3.71 N kg⁻¹, is',52.0,3.71],
    ['A space probe has a weight of 4400 N on Earth. Its weight near the Moon’s surface, where g = 1.62 N kg⁻¹, is',4400,1.62],
    ['A diver’s kit has a weight of 196 N on Earth. On a space station’s rotating ring the “gravity” is 3.30 N kg⁻¹. The kit’s weight there is',196,3.30]]);
  const W1=P[1],g2=P[2],m=W1/G,W2=mo_r(m*g2);
  return {q:P[0],unit:'N',answer:W2,hints:['The mass is the same everywhere. Find it from the weight on Earth, W = mg with g = 9.81 N kg⁻¹.','Then W = mg again, with the new g.'],
    working:'W on Earth = '+calcNum(W1)+' N<br>g on Earth = 9.81 N kg⁻¹<br>g there = '+f3(g2)+' N kg⁻¹||W = mg<br>'+calcNum(W1)+' = 9.81m<br>m = [['+calcNum(W1)+'|9.81]]<br>m = '+f4(m)+' kg<br>W = '+f4(m)+' × '+f3(g2)+'<br>W = '+f3(W2)+' N'};};

// ΣF = ma. The first kind: two forces along a line, then the acceleration or the mass. The second: the acceleration first from
// a change in velocity (v = u + at, or v² = u² + 2as), then the resultant force.
const fa_q1=rnd=>{
  if(rnd()<0.6){const P=calcPick(rnd,[['A motor boat of mass 1200 kg has an engine force of 3600 N forwards and a total drag of 2100 N. Its acceleration is',1200,3600,2100],
      ['A container ship of mass 2.4 × 10⁷ kg has an engine force of 1.9 × 10⁶ N and a total resistive force of 1.3 × 10⁶ N. Its acceleration is',2.4e7,1.9e6,1.3e6],
      ['An electric scooter and its rider have a total mass of 95 kg. The driving force is 310 N and the resistive forces add up to 120 N. The acceleration is',95,310,120]]);
    const m=P[1],Fd=P[2],Fr=P[3],S=Fd-Fr,a=mo_r(S/m),big=m>=1e5,N=x=>big?sf(x,2):mo_f(x,4);
    return {q:P[0],unit:'m s⁻²',answer:a,hints:['The resultant force is the forward force minus the resistive force. Substitute it into ΣF = ma, then rearrange for a.'],
      working:'m = '+N(m)+' kg<br>forward force = '+N(Fd)+' N<br>resistive force = '+N(Fr)+' N||ΣF = ma<br>'+N(Fd)+' − '+N(Fr)+' = '+N(m)+'a<br>'+N(S)+' = '+N(m)+'a<br>a = [['+N(S)+'|'+N(m)+']]<br>a = '+f3(a)+' m s⁻²'};}
  const P=calcPick(rnd,[['A delivery van has a driving force of 4.2 kN and resistive forces of 1.5 kN. It accelerates at 0.90 m s⁻². The total mass of the van and its load is',4200,1500,0.90],
    ['A taxi has a driving force of 3.6 kN and resistive forces of 0.9 kN. With its passengers it accelerates at 1.5 m s⁻². The total mass of the taxi and passengers is',3600,900,1.5]]);
  const Fd=P[1],Fr=P[2],a=P[3],S=Fd-Fr,m=mo_r(S/a);
  return {q:P[0],unit:'kg',answer:m,hints:['The resultant force is the driving force minus the resistive forces (in N, not kN). Substitute into ΣF = ma, then rearrange for m.'],
    working:'driving force = '+calcNum(Fd)+' N<br>resistive force = '+calcNum(Fr)+' N<br>a = '+f3(a)+' m s⁻²||ΣF = ma<br>'+calcNum(Fd)+' − '+calcNum(Fr)+' = '+f3(a)+'m<br>'+mo_f(S,4)+' = '+f3(a)+'m<br>m = [['+mo_f(S,4)+'|'+f3(a)+']]<br>m = '+f3(m)+' kg'};};
const fa_q2=rnd=>{
  if(rnd()<0.5){const P=calcPick(rnd,[['A delivery drone of mass 1.8 kg, flying horizontally, speeds up uniformly from 4.0 m s⁻¹ to 12.0 m s⁻¹ in 2.5 s. The resultant horizontal force on it is',1.8,4.0,12.0,2.5],
      ['A train of mass 4.0 × 10⁵ kg slows uniformly from 30 m s⁻¹ to rest in 60 s. The size of the resultant force on it is',4.0e5,30,0,60],
      ['A sprinter of mass 62 kg reaches 9.0 m s⁻¹ from rest in 2.0 s, with uniform acceleration. The resultant force on him is',62,0,9.0,2.0]]);
    const m=P[1],u=P[2],v=P[3],t=P[4],a=(v-u)/t,F=mo_r(Math.abs(m*a)),big=m>=1e5,N=x=>big?sf(x,2):mo_f(x,4);
    return {q:P[0],unit:'N',answer:F,hints:['First find the acceleration from v = u + at.','Then ΣF = ma.'],
      working:'m = '+N(m)+' kg<br>u = '+f3(u)+' m s⁻¹<br>v = '+f3(v)+' m s⁻¹<br>t = '+f3(t)+' s||v = u + at<br>'+f3(v)+' = '+f3(u)+' + '+f3(t)+'a<br>a = [['+f3(v)+' − '+f3(u)+'|'+f3(t)+']]<br>a = '+(a<0?'−':'')+f4(Math.abs(a))+' m s⁻²<br>ΣF = ma<br>ΣF = '+N(m)+' × '+(a<0?'(−'+f4(-a)+')':f4(a))+'<br>ΣF = '+(a<0?'−':'')+(big?sf(F,3):f3(F))+' N'+(a<0?'<br>size of the force = '+(big?sf(F,3):f3(F))+' N':'')};}
  const P=calcPick(rnd,[['A skier of mass 70 kg slides to a stop from 15 m s⁻¹ over 45 m of level snow. The average resistive force on her is',70,15,45],
    ['A car of mass 1350 kg brakes from 24 m s⁻¹ to rest in 48 m. The average braking force is',1350,24,48],
    ['A cyclist and bicycle of total mass 85 kg stop from 8.0 m s⁻¹ in 6.4 m. The average braking force is',85,8.0,6.4]]);
  const m=P[1],u=P[2],s=P[3],a=-(u*u)/(2*s),F=mo_r(-m*a);
  return {q:P[0],unit:'N',answer:F,hints:['No time is given, so find the acceleration from v² = u² + 2as, with v = 0.','Then ΣF = ma. A negative answer means the force acts against the motion: give its size.'],
    working:'m = '+calcNum(m)+' kg<br>u = '+f3(u)+' m s⁻¹<br>v = 0<br>s = '+f3(s)+' m||v² = u² + 2as<br>0² = '+f3(u)+'² + 2 × '+f3(s)+'a<br>'+mo_f(2*s,4)+'a = −'+mo_f(u*u,4)+'<br>a = [[−'+mo_f(u*u,4)+'|'+mo_f(2*s,4)+']]<br>a = −'+f4(-a)+' m s⁻²<br>ΣF = ma<br>ΣF = '+calcNum(m)+' × (−'+f4(-a)+')<br>ΣF = −'+f3(F)+' N<br>resistive force = '+f3(F)+' N'};};

// Up and down: an upward force against the weight. The first kind: a rocket or balloon at lift-off (the weight first, then the
// acceleration). The second: a cable or the scales in a lift, the force from a given acceleration.
const vm_q1=rnd=>{
  const P=calcPick(rnd,[['A model rocket of mass 0.85 kg has a thrust of 21 N at lift-off. Its initial acceleration is',0.85,21,'thrust','T'],
    ['A launch vehicle of mass 5.5 × 10⁵ kg has a total thrust of 7.6 × 10⁶ N at lift-off. Its initial acceleration is',5.5e5,7.6e6,'thrust','T'],
    ['A hot air balloon of total mass 650 kg is released from the ground. The upthrust on it is 7100 N. Its initial upward acceleration is',650,7100,'upthrust','U'],
    ['A heavy-lift drone of mass 24 kg takes off vertically. Its rotors give an upward force of 290 N. Its initial upward acceleration is',24,290,'upward force','F']]);
  const m=P[1],Fu=P[2],W=m*G,S=Fu-W,a=mo_r(S/m),big=m>=1e5,N=x=>big?sf(x,4):f4(x),Ng=x=>big?sf(x,2):mo_f(x,4);
  return {q:P[0],unit:'m s⁻²',answer:a,hints:['Find the weight, W = mg.','The resultant force is the upward force minus the weight. Then ΣF = ma, taking upwards as positive.'],
    working:'m = '+Ng(m)+' kg<br>'+P[3]+' = '+Ng(Fu)+' N<br>g = 9.81 N kg⁻¹||W = mg<br>W = '+Ng(m)+' × 9.81<br>W = '+N(W)+' N<br>ΣF = ma<br>'+Ng(Fu)+' − '+N(W)+' = '+Ng(m)+'a<br>'+N(S)+' = '+Ng(m)+'a<br>a = [['+N(S)+'|'+Ng(m)+']]<br>a = '+f3(a)+' m s⁻²'};};
const vm_q2=rnd=>{
  const k=calcPick(rnd,['cable','scales','slow']);
  if(k==='cable'){const P=calcPick(rnd,[['A stage cable lifts an actor of mass 72 kg upwards with an acceleration of 1.8 m s⁻². The tension in the cable is',72,1.8],
      ['A crane lifts a steel beam of mass 850 kg, speeding up as it rises with an acceleration of 0.60 m s⁻². The tension in the crane’s cable is',850,0.60]]);
    const m=P[1],a=P[2],W=m*G,ma=m*a,T=mo_r(W+ma);
    return {q:P[0],unit:'N',answer:T,hints:['Two forces act: the tension T upwards and the weight mg downwards. The acceleration is upwards, so take upwards as positive: T − mg = ma.'],
      working:'m = '+calcNum(m)+' kg<br>a = '+f3(a)+' m s⁻² upwards<br>g = 9.81 N kg⁻¹||ΣF = ma<br>T − '+calcNum(m)+' × 9.81 = '+calcNum(m)+' × '+f3(a)+'<br>T − '+f4(W)+' = '+f4(ma)+'<br>T = '+f4(W)+' + '+f4(ma)+'<br>T = '+f3(T)+' N'};}
  if(k==='scales'){const P=calcPick(rnd,[['Mei, of mass 54 kg, stands on bathroom scales in a lift. The lift starts to move down with an acceleration of 1.6 m s⁻². The normal force of the scales on her is',54,1.6],
      ['Kabir, of mass 68 kg, stands on bathroom scales in a lift that is moving up and slowing down, with a deceleration of 1.2 m s⁻². The normal force of the scales on him is',68,1.2]]);
    const m=P[1],a=P[2],W=m*G,ma=m*a,R=mo_r(W-ma);
    return {q:P[0],unit:'N',answer:R,hints:['The acceleration is downwards (speeding up on the way down, or slowing down on the way up). Take downwards as positive: mg − R = ma.'],
      working:'m = '+calcNum(m)+' kg<br>a = '+f3(a)+' m s⁻² downwards<br>g = 9.81 N kg⁻¹||ΣF = ma<br>'+calcNum(m)+' × 9.81 − R = '+calcNum(m)+' × '+f3(a)+'<br>'+f4(W)+' − R = '+f4(ma)+'<br>R = '+f4(W)+' − '+f4(ma)+'<br>R = '+f3(R)+' N'};}
  const P=calcPick(rnd,[['A lift and its passengers have a total mass of 1100 kg. It is moving up and slowing down with a deceleration of 1.2 m s⁻². The tension in its cable is',1100,1.2]]);
  const m=P[1],a=P[2],W=m*G,ma=m*a,T=mo_r(W-ma);
  return {q:P[0],unit:'N',answer:T,hints:['It is slowing down on the way up, so its acceleration is downwards. Take downwards as positive: mg − T = ma.'],
    working:'m = '+calcNum(m)+' kg<br>a = '+f3(a)+' m s⁻² downwards<br>g = 9.81 N kg⁻¹||ΣF = ma<br>'+calcNum(m)+' × 9.81 − T = '+calcNum(m)+' × '+f3(a)+'<br>'+f4(W)+' − T = '+f4(ma)+'<br>T = '+f4(W)+' − '+f4(ma)+'<br>T = '+f3(T)+' N'};};

// Falling with drag. The first kind: the forces at one instant (the drag from the acceleration, or the acceleration from the
// forces). The second: terminal velocity, when the drag F<sub>D</sub> = kv² equals the weight.
const fd_q1=rnd=>{
  if(rnd()<0.5){const P=calcPick(rnd,[['Astrid, a skydiver of mass 75 kg, is falling with an acceleration of 3.2 m s⁻². The air resistance on her is',75,3.2],
      ['A parcel of mass 4.0 kg dropped from a drone is falling with an acceleration of 6.5 m s⁻². The air resistance on it is',4.0,6.5]]);
    const m=P[1],a=P[2],W=m*G,ma=m*a,D=mo_r(W-ma);
    return {q:P[0],unit:'N',answer:D,hints:['Weight acts down and air resistance up. Take downwards as positive: mg − F<sub>D</sub> = ma.'],
      working:'m = '+f3(m)+' kg<br>a = '+f3(a)+' m s⁻² downwards<br>g = 9.81 N kg⁻¹||ΣF = ma<br>'+f3(m)+' × 9.81 − F<sub>D</sub> = '+f3(m)+' × '+f3(a)+'<br>'+f4(W)+' − F<sub>D</sub> = '+f4(ma)+'<br>F<sub>D</sub> = '+f4(W)+' − '+f4(ma)+'<br>F<sub>D</sub> = '+f3(D)+' N'};}
  const P=calcPick(rnd,[['A steel ball of mass 0.032 kg is falling through oil. The upthrust on it is 0.041 N and the viscous drag is 0.12 N. Its acceleration at that moment is',0.032,0.041,0.12],
    ['A pebble of mass 0.0150 kg sinks in a pond. The upthrust on it is 0.0560 N and the drag is 0.0420 N. Its acceleration at that moment is',0.0150,0.0560,0.0420]]);
  const m=P[1],U=P[2],D=P[3],W=m*G,S=W-U-D,a=mo_r(S/m);
  return {q:P[0],unit:'m s⁻²',answer:a,hints:['Weight acts down; upthrust and drag act up. Take downwards as positive: W − U − F<sub>D</sub> = ma.'],
    working:'m = '+calcNum(m)+' kg<br>U = '+calcNum(U)+' N<br>F<sub>D</sub> = '+calcNum(D)+' N||W = mg = '+calcNum(m)+' × 9.81 = '+f4(W)+' N<br>ΣF = ma<br>'+f4(W)+' − '+calcNum(U)+' − '+calcNum(D)+' = '+calcNum(m)+'a<br>'+f4(S)+' = '+calcNum(m)+'a<br>a = [['+f4(S)+'|'+calcNum(m)+']]<br>a = '+f3(a)+' m s⁻²'};};
const fd_q2=rnd=>{
  const P=calcPick(rnd,[['The air resistance on a skydiver is F<sub>D</sub> = kv², where k = 0.24 kg m⁻¹. Her mass is 68 kg. Her terminal velocity is',68,0.24,'68'],
    ['A parachutist and parachute have a total mass of 92 kg. With the parachute open, the air resistance is F<sub>D</sub> = kv², where k = 32 kg m⁻¹. Their terminal velocity is',92,32,'92'],
    ['A large raindrop of mass 3.4 × 10⁻⁵ kg falls with air resistance F<sub>D</sub> = kv², where k = 4.1 × 10⁻⁶ kg m⁻¹. Its terminal velocity is',3.4e-5,4.1e-6,'3.4 × 10⁻⁵']]);
  const m=P[1],k=P[2],W=m*G,v2=W/k,v=mo_r(Math.sqrt(v2)),small=m<1e-3,N=x=>small?sf(x,4):f4(x),K=small?sf(k,2):f3(k);
  return {q:P[0],unit:'m s⁻¹',answer:v,hints:['At terminal velocity the resultant force is zero, so the air resistance equals the weight: kv² = mg.','Then rearrange for v², and take the square root.'],
    working:'m = '+P[3]+' kg<br>k = '+K+' kg m⁻¹<br>g = 9.81 N kg⁻¹||at terminal velocity, F<sub>D</sub> = W<br>kv² = mg<br>'+K+'v² = '+P[3]+' × 9.81<br>'+K+'v² = '+N(W)+'<br>v² = [['+N(W)+'|'+K+']]<br>v² = '+f4(v2)+'<br>v = '+f3(v)+' m s⁻¹'};};

{
  $('#panel-calc .acts').insertAdjacentHTML('beforebegin','<p class="consts"><b>Data:</b> g = 9.81 N kg⁻¹ on Earth (elsewhere, the question gives it).<br>Give answers to 3 s.f.</p>');
  calcAct('calc','Weight and gravitational field strength','',Object.assign([calcFix(wg_q1,1)],{cycle:[wg_q1,wg_q2]}),null,'W = mg and g = [[F|m]]');
  calcAct('calc','Resultant force and acceleration','',Object.assign([calcFix(fa_q1,2)],{cycle:[fa_q1,fa_q2]}),null,'ΣF = ma');
  calcAct('calc','Up and down: rockets, cables and lifts','',Object.assign([calcFix(vm_q1,3)],{cycle:[vm_q1,vm_q2]}),null,'ΣF = ma and W = mg');
  calcAct('calc','Falling through air or a liquid','',Object.assign([calcFix(fd_q1,4)],{cycle:[fd_q1,fd_q2]}),null,'ΣF = ma, with W = mg');
  for(let i=2;i>0;i--)pairActs('calc',0,1);   // each pair leaves the next two cards first
}

/* ================= 5. PICK THE DIAGRAM ================= */
sketchQs('diagram');
{
  // (1) a ball at the top of its flight, moving to the right, air resistance not negligible
  const ball=(x,y)=>'<circle cx="'+x+'" cy="'+y+'" r="9" fill="var(--panel)" stroke="var(--ink-soft)" stroke-width="1.5"/>';
  const top=fs=>vdSvg(ball(75,40)+fs.join('')+dot(75,40),150,100);
  const Wd=fArw(75,40,270,38,'W'),Dl=fArw(75,40,180,26,'D'),Dr=fArw(75,40,0,26,'D'),Pf=fArw(75,40,0,30,'F');
  // (2) a box pulled up a rough ramp at a constant speed by a rope parallel to the ramp
  const th=25,rx=12,ry=92,rl=140,bx=rx+78*cosD(th),by=ry-78*sinD(th);   // the box's centre sits 11 above the slope
  const cx=bx-11*sinD(th),cy=by-11*cosD(th);
  const ramp='<path d="M'+rx+','+ry+'L'+(rx+rl*cosD(th)).toFixed(1)+','+(ry-rl*sinD(th)).toFixed(1)+'L'+(rx+rl*cosD(th)).toFixed(1)+','+ry+'Z" fill="var(--bg)" stroke="var(--ink-faint)" stroke-width="1.2"/>'+
    '<rect x="-12" y="-11" width="24" height="22" fill="var(--panel)" stroke="var(--ink-soft)" stroke-width="1.5" transform="translate('+cx.toFixed(1)+','+cy.toFixed(1)+') rotate('+(-th)+')"/>';
  const rp=fs=>vdSvg(ramp+fs.join('')+dot(cx.toFixed(1),cy.toFixed(1)),160,100);
  const Wr=fArw(cx,cy,270,30,'W',{lo:-4,dx:9}),Rp=fArw(cx,cy,90+th,26,'R',{lo:9}),Rv=fArw(cx,cy,90,26,'R',{lo:9}),
    Tu=fArw(cx,cy,th,34,'T',{lo:9}),Fd=fArw(cx,cy,180+th,20,'F',{lo:9,dy:-4}),Fu=fArw(cx,cy,th,20,'F',{lo:-6,dx:9,dy:15}),Tu2=fArw(cx,cy,th,46,'T',{lo:9}),
    Wc=fArw(cx,cy,180+th,26,'W sin θ',{lo:10,dy:8,dx:-6});
  // (3) a ball bearing falling at terminal velocity in oil: W down, U and D up, U + D = W (lengths to scale)
  const oil='<rect x="40" y="3" width="70" height="94" rx="4" fill="var(--bg)" stroke="var(--ink-faint)" stroke-width="1.2"/>'+ball(75,46);
  const tv=fs=>vdSvg(oil+fs.join('')+dot(75,46),150,100);
  const W40=arw(75,46,75,84,'W',{lx:85,ly:82}),U12=arw(68,46,68,35,'U',{lx:58,ly:35}),D28=arw(82,46,82,19,'D',{lx:92,ly:23}),
    D40=arw(82,46,82,8,'D',{lx:92,ly:12}),Ddn=arw(84,46,84,73,'D',{lx:94,ly:69}),U28=arw(68,46,68,19,'U',{lx:58,ly:23});
  // (4) a uniform plank resting on two supports, each a fifth of its length from an end
  const pl='<rect x="15" y="42" width="120" height="10" fill="var(--panel)" stroke="var(--ink-soft)" stroke-width="1.5"/>'+
    '<path d="M39,52L33,66H45Z M111,52L105,66H117Z" fill="var(--bg)" stroke="var(--ink-faint)" stroke-width="1.2"/><path d="M8,66H142" stroke="var(--ink-faint)" stroke-width="1.2"/>';
  const pk=fs=>vdSvg(pl+fs.join(''),150,100);
  const Wm=arw(75,47,75,90,'W',{lx:85,ly:86}),We=arw(20,47,20,90,'W',{lx:30,ly:86}),
    Rs=arw(39,42,39,22,'R',{lx:30,ly:24})+arw(111,42,111,22,'R',{lx:120,ly:24}),Re=arw(18,42,18,22,'R',{lx:10,ly:24})+arw(132,42,132,22,'R',{lx:141,ly:24}),
    Rbig=arw(39,42,39,6,'R',{lx:30,ly:10})+arw(111,42,111,6,'R',{lx:120,ly:10});
  // (5) Astrid's acceleration from leaving the plane until she reaches terminal velocity (before her parachute opens)
  const aCurve=[[0,0.88],[0.08,0.7],[0.16,0.54],[0.26,0.38],[0.38,0.24],[0.52,0.13],[0.68,0.06],[0.84,0.025],[1,0.01]];
  quickCheck('diagram','Which diagram or graph is correct?',[
    {title:'At the top of its flight',ctx:'A shuttlecock has been hit high into the air. At its highest point it is moving horizontally to the right. Air resistance is not negligible.',
      q:'Which is the free-body force diagram for the shuttlecock at its highest point?',
      options:[{text:top([Wd,Dl]),correct:true},
        {text:top([Wd,Dl,Pf]),why:'Nothing pushes it forwards once it has left the racket: it keeps moving because it already has a velocity. Only its weight and the air resistance act.'},
        {text:top([Wd]),why:'Air resistance is not negligible here, and the shuttlecock is still moving, so air resistance acts on it, opposite to its velocity.'},
        {text:top([Wd,Dr]),why:'Air resistance always acts against the velocity. The shuttlecock moves to the right, so the air resistance acts to the left.'}],
      explain:'Two forces: the weight acting down, and air resistance acting against the velocity, which at the highest point is horizontal, so the air resistance is horizontal and backwards.'},
    {title:'Pulled up a ramp',ctx:'A box is pulled up a rough ramp at a constant speed by a rope parallel to the ramp.',
      q:'Which is the free-body force diagram for the box?',
      options:[{text:rp([Wr,Rp,Tu,Fd]),correct:true},
        {text:rp([Wr,Rp,Tu,Fu]),why:'Friction acts against the motion of the box along the surface. The box moves up the ramp, so friction acts down the ramp.'},
        {text:rp([Wr,Rv,Tu,Fd]),why:'The normal contact force acts at right angles to the surface it comes from, not vertically.'},
        {text:rp([Wr,Rp,Tu2,Fd,Wc]),why:'W sin θ is a component of the weight, not an extra force. A free-body diagram shows each force once: the weight is already drawn.'}],
      explain:'Four forces act on the box: its weight (vertically down), the normal contact force (perpendicular to the ramp), the tension (up the ramp, along the rope) and friction (down the ramp, against the motion). At a constant speed the resultant force is zero.'},
    {title:'Terminal velocity in oil',ctx:'A ball bearing falls through oil at its terminal velocity. The arrows are drawn to scale.',
      q:'Which is the free-body force diagram for the ball bearing?',
      options:[{text:tv([W40,U12,D28]),correct:true},
        {text:tv([W40,D40]),why:'An object in a fluid always has an upthrust on it, as well as drag. Weight = upthrust + drag.'},
        {text:tv([W40,U12,Ddn]),why:'Drag acts against the velocity. The ball bearing is moving down, so the drag acts up.'},
        {text:tv([W40,U28,D28]),why:'Upthrust + drag is greater than the weight here, so there would be a resultant upward force and the ball bearing would decelerate. At terminal velocity the forces are balanced.'}],
      explain:'At terminal velocity the resultant force is zero: the weight acts down, and the upthrust and the drag act up, with upthrust + drag = weight.'},
    {title:'A plank on two supports',ctx:'A uniform plank rests on two supports, each the same distance from one end.',
      q:'Which free-body force diagram shows the forces on the plank correctly?',
      options:[{text:pk([Wm,Rs]),correct:true},
        {text:pk([We,Rs]),why:'The weight acts at the centre of gravity, the point through which the weight of the object may be taken to act. For a uniform plank that is its middle.'},
        {text:pk([Wm,Re]),why:'Each support pushes on the plank where they touch, so the forces from the supports act at the supports, not at the ends of the plank.'},
        {text:pk([Wm,Rbig]),why:'The plank is in equilibrium, so the resultant force is zero: the two upward forces together must equal the weight. These add up to more than the weight.'}],
      explain:'The weight acts down at the centre of gravity (the middle of a uniform plank); each support pushes up where it touches the plank. With the supports placed symmetrically, each force is half the weight, so the resultant force is zero.'},
    {title:'Falling to terminal velocity',ctx:'Astrid jumps from a hovering helicopter and falls until she reaches terminal velocity. She has not opened her parachute.',
      q:'Which graph shows how the size of her acceleration a changes with time t?',
      options:[{text:sk1(aCurve,'a'),correct:true},
        {text:sk1([[0,0.88],[0.55,0.88],[0.62,0.01],[1,0.01]],'a'),why:'The air resistance increases gradually as her velocity increases, so the resultant force, and her acceleration, decrease gradually from the start.'},
        {text:sk1([[0,0.01],[0.1,0.3],[0.24,0.56],[0.42,0.74],[0.64,0.84],[1,0.88]],'a'),why:'That is the shape of her velocity–time graph. Her acceleration is greatest (g) at the start, when there is no air resistance.'},
        {text:sk1([[0,0.88],[0.7,0.01],[1,0.01]],'a'),why:'The acceleration does fall to zero, but not at a steady rate: it decreases quickly at first and more and more slowly as she approaches terminal velocity, so the graph is a curve.'}],
      explain:'At the start the only force is her weight, so a = g. As her velocity increases the air resistance increases, so the resultant force decreases, and her acceleration decreases, more and more slowly, until it reaches zero at terminal velocity.'}
  ]);
}

/* ================= 6. WHICH EQUATION? ================= */
quickCheck('equation','Which equation is correct?',[
  {title:'Sinking and speeding up',ctx:'A stone of mass m is sinking through water and is still speeding up, with acceleration a. W is its weight, U the upthrust and D the drag.',
    q:'Which equation is correct?',
    options:[{text:'W − U − D = ma',correct:true},
      {text:'W + U − D = ma',why:'Upthrust always acts upwards, against the weight, so it is subtracted from W.'},
      {text:'W − U + D = ma',why:'Drag acts against the velocity. The stone moves down, so the drag acts up and is subtracted from W.'},
      {text:'W − U − D = 0',why:'That is only true at terminal velocity. The stone is still speeding up, so there is a resultant force: W − U − D = ma.'}],
    explain:'Taking downwards as positive: the weight acts down, and the upthrust and the drag act up. The resultant force W − U − D gives the acceleration: W − U − D = ma.'},
  {title:'Rising at a constant velocity',ctx:'An air bubble rises through a fizzy drink at a constant velocity. W is its weight, U the upthrust and D the viscous drag.',
    q:'Which equation is correct?',
    options:[{text:'U = W + D',correct:true},
      {text:'U + D = W',why:'Drag acts against the velocity. The bubble moves up, so the drag acts down, with the weight.'},
      {text:'U = W',why:'The bubble is moving through the liquid, so there is a drag force on it as well.'},
      {text:'U − W − D = ma',why:'At a constant velocity the acceleration is zero, so the forces are balanced: the resultant force is zero.'}],
    explain:'At a constant velocity the resultant force is zero. The upthrust acts up; the weight and the drag (against the upward velocity) act down, so U = W + D.'},
  {title:'In a lift',ctx:'Ji-woo, of mass m, stands on bathroom scales in a lift. The lift starts to move downwards with acceleration a. R is the normal force of the scales on her, which is the reading on the scales.',
    q:'Which equation gives R?',
    options:[{text:'R = m(g − a)',correct:true},
      {text:'R = m(g + a)',why:'R is greater than mg only when the acceleration is upwards (speeding up going up, or slowing down going down). Here the acceleration is downwards.'},
      {text:'R = mg',why:'R equals her weight only when the acceleration is zero: at rest or at a constant velocity.'},
      {text:'R = ma',why:'Two forces act on her, R and her weight mg. The resultant force mg − R gives her acceleration, not R alone.'}],
    explain:'Taking downwards as positive, the resultant force is mg − R, so mg − R = ma and R = m(g − a). The scales read less than her weight while she accelerates downwards.'},
  {title:'Lift-off',ctx:'A rocket of mass m has a thrust T at lift-off. Air resistance is negligible at that moment.',
    q:'Which expression gives its initial acceleration a?',
    options:[{text:'a = [[T − mg|m]]',correct:true},
      {text:'a = [[T|m]]',why:'The weight acts on the rocket too. The resultant force is the thrust minus the weight.'},
      {text:'a = [[T + mg|m]]',why:'The weight acts downwards, against the thrust, so it is subtracted from T.'},
      {text:'a = [[T − mg|g]]',why:'ΣF = ma, so the resultant force is divided by the mass m, not by g.'}],
    explain:'Two forces act: the thrust up and the weight mg down. Taking upwards as positive, ΣF = ma gives T − mg = ma, so a = [[T − mg|m]].'},
  {title:'Thrown upwards',ctx:'A ball of mass m is thrown straight up. While it is still rising, the air resistance on it is D. Take upwards as positive.',
    q:'Which equation gives its acceleration a while it rises?',
    options:[{text:'−(mg + D) = ma',correct:true},
      {text:'−(mg − D) = ma',why:'While the ball rises, the air resistance acts against its velocity, which is downwards, the same way as the weight. So D adds to mg.'},
      {text:'mg + D = ma',why:'Both forces act downwards. With upwards positive, the resultant force is negative, so the acceleration is downwards.'},
      {text:'−mg = ma',why:'That ignores the air resistance. Here D acts on the ball too, so its deceleration is greater than g.'}],
    explain:'On the way up, both the weight and the air resistance act downwards. With upwards positive, ΣF = −(mg + D) = ma, so the ball decelerates at more than g.'}
]);

/* ================= 7. EXPLAIN ================= */
quickCheck('explain','Which statement is correct?',[
  {title:'A third law pair',q:'Which statement is always true for a pair of forces that obey Newton’s third law?',
    options:[{text:'The two forces act on different bodies.',correct:true},
      {text:'The two forces act on the same body, so they cancel.',why:'The two forces of a third law pair act on different bodies, so they can never cancel each other out.'},
      {text:'One force is a contact force and the other is gravitational.',why:'The two forces are always the same type of force: both gravitational, both contact, both magnetic, and so on.'},
      {text:'The two forces are equal only when the bodies are at rest.',why:'The two forces are always equal in magnitude and opposite in direction, whatever the bodies are doing, even while they accelerate.'}],
    explain:'A Newton’s third law pair: forces of equal magnitude that act in opposite directions, the same type of force, acting on different bodies.'},
  {title:'The partner force',q:'A drone hovers above the ground. The Earth pulls down on the drone with a gravitational force W. What is the Newton’s third law partner of this force?',
    options:[{text:'The gravitational force of the drone pulling up on the Earth.',correct:true},
      {text:'The force of the air pushing up on the drone’s rotors.',why:'That force also acts on the drone, and it is a contact force. It balances W (by the first law), but a third law pair acts on two different bodies and is the same type of force.'},
      {text:'The force of the rotors pushing down on the air.',why:'That is the partner of the air pushing up on the rotors. It is a contact force between the rotors and the air, not part of the gravitational interaction.'},
      {text:'The contact force of the ground pushing up on the drone.',why:'The drone is hovering, so it is not touching the ground. The partner of a gravitational force is a gravitational force.'}],
    explain:'Swap the two bodies: the Earth pulls the drone down, so the drone pulls the Earth up, with a gravitational force equal in magnitude and opposite in direction.'},
  {title:'Not a pair',q:'A parcel rests on a shelf. Its weight is equal in magnitude and opposite in direction to the normal contact force from the shelf. Why are these two forces not a Newton’s third law pair?',
    options:[{text:'They act on the same body, and they are different types of force.',correct:true},
      {text:'They are not equal in magnitude.',why:'Here they are equal in magnitude. Being equal and opposite is not enough: a third law pair also acts on different bodies and is the same type of force.'},
      {text:'They act in the same direction.',why:'The weight acts down and the normal contact force acts up, so they are opposite in direction.'},
      {text:'The normal contact force is a reaction, so it only acts after the weight.',why:'The two forces of a pair act at the same time. And these two are not a pair: both act on the parcel, and one is gravitational while the other is a contact force.'}],
    explain:'Both forces act on the parcel, and one force is gravitational while the other is a contact force. They are equal because the parcel is in equilibrium (Newton’s first law), not because of the third law.'},
  {title:'Which law?',q:'A parcel rests on a shelf. Which law explains why the normal contact force on the parcel is equal in magnitude to its weight?',
    options:[{text:'Newton’s first law: the parcel is at rest, so the resultant force on it is zero.',correct:true},
      {text:'Newton’s third law: every force has an equal and opposite force.',why:'Both forces act on the parcel, so they are not a third law pair. The partner of the weight is the parcel pulling up on the Earth.'},
      {text:'The principle of moments.',why:'The principle of moments is about turning effects. Here the question is why the forces are equal: the resultant force on a body at rest is zero.'},
      {text:'The principle of conservation of momentum.',why:'Nothing is colliding or exploding here. The parcel stays at rest, so the resultant force on it is zero (ΣF = ma with a = 0).'}],
    explain:'Newton’s first law (ΣF = ma with a = 0): an object at rest or moving at a constant velocity has zero resultant force, so the forces on it balance.'},
  {title:'Gravitational field strength',q:'Which is the meaning of the gravitational field strength g at a point?',
    options:[{text:'The gravitational force per unit mass on a mass at that point.',correct:true},
      {text:'The weight of an object at that point.',why:'Weight is a force, in N, and depends on the mass. g is the force per unit mass, in N kg⁻¹: g = [[F|m]].'},
      {text:'The acceleration of any object at that point.',why:'An object accelerates at g only in free fall, when its weight is the only force on it. g itself is the force per unit mass.'},
      {text:'The mass of an object divided by its weight.',why:'That is upside down. g = [[F|m]]: the force divided by the mass.'}],
    explain:'Gravitational field strength is the force per unit mass, g = [[F|m]], in N kg⁻¹. On Earth it is 9.81 N kg⁻¹, so an object’s weight is W = mg.'},
  {title:'At terminal velocity',q:'A grain of sand sinks through still water at its terminal velocity. Which statement is correct?',
    options:[{text:'The resultant force on it is zero, so its acceleration is zero.',correct:true},
      {text:'The drag on it equals its weight.',why:'An upthrust acts on it too. At terminal velocity the drag plus the upthrust equals the weight.'},
      {text:'No forces act on it.',why:'Its weight, the upthrust and the drag all act on it. They are balanced, so the resultant force is zero.'},
      {text:'Its weight has decreased until it equals the drag.',why:'Its weight stays the same (W = mg). It is the drag that increased as its velocity increased, until the forces balanced.'}],
    explain:'Terminal velocity is the constant maximum velocity reached by an object falling through a fluid, when the resultant force is zero: drag + upthrust = weight.'}
]);
