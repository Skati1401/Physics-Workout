/* ================= Vectors and Projectiles (TODO 6m, 17 Dec 2026): IAL 4–7, in the IAL/IB format =================
   Built by tools/vectors-ial/build.py into vectors-projectiles-ial.html (LV 'ial'). Edit the source, never the built page. IAL only:
   IB A.1 and A.2 are not in Alex's IB order (tools/handoffs/ial-workouts.md, Unit 1), so there is no IB twin.
   Format (tools/handoffs/ial-workouts.md, Alex 6 Dec 2026): a tab per animation (nothing under the frame), Calculations (one
   question on screen per equation, Next question cycles through its kinds), then three multiple-choice tabs.
   Frames, all at level=ial: inclined-plane.html (the weight resolved along and perpendicular to a slope; no Questions mode),
   projectile-lab.html and shoot-the-monkey.html (both with their own Questions, ?show=predict).
   Which three MC kinds: counted in the IAL Past Paper Index (17 Dec 2026; 143 MCQs on spec 4–7 across WPH11, WPH01, 6PH01,
   8PH0/01, 9PH0/01 and WPH14): scalar or vector, about 75 (most as "which row", some as units); the resultant or the vector
   diagram, about 35; resolving, about 25; projectiles, about 20. So: Which Row? (scalar and vector rows, and the rows the papers
   use for projectiles and slopes), Pick the Diagram (vector diagrams, the resolved force, the velocity-component graphs and the
   path of a dropped package) and Explain (statements). The numerical MCQs (a resultant at right angles, a component) are
   covered by Calculations.
   Question kinds modelled on (scenario, numbers and wording changed; nothing copied; R = reserved, for the kind only):
   Which Row?: 6PH01 Jan 2009 Q1, Jan 2011 Q2, WPH01 Jan 2016 Q1, Jun 2018 Q1, WPH11 Jan 2024 Q2 R, Oct 2024 Q2 R, 8PH0/01 Jun
   2023 Q2 R (scalar or vector); 6PH01 Jun 2015 Q3, WPH01 Jun 2014 Q8 (velocity and acceleration at the top); WPH01 Jun 2017 Q9,
   WPH11 Oct 2025 A Q6 R (landing below the launch height); WPH01 Jan 2014 Q2, WPH11 Jun 2025 Q3 R (twice the horizontal speed,
   twice the mass); WPH01 Jun 2017 Q7, 6PH01 Jun 2012 Q7, WPH11 Oct 2024 Q5 R (the slope made steeper).
   Pick the Diagram: WPH01 Jan 2016 Q10, Jan 2019 Q7, WPH11 Oct 2020 Q5 R, Jun 2021 Q10 R, Oct 2022 Q7 R, Jan 2026 A Q2 R (the
   vector diagram for a resultant); WPH01 Jun 2019 Q7, 6PH01 Jun 2014 Q8 (resolving a force correctly); 8PH0/01 Jun 2016 Q7, Jun
   2019 Q5, 6PH01 Jan 2013 Q9–10 (which way to point in a crosswind); 6PH01 Jun 2013 Q4, WPH01 Specimen Q4, 9PH0/01 Jun 2025
   Q10 R (graphs of the horizontal and vertical velocity components); WPH01 Jan 2015 Q1, 6PH01 Jun 2015 Q8, Jun 2014 R Q17(a)(i)
   (a package dropped from a plane).
   Explain: WPH01 Jan 2015 Q4, 6PH01 Jun 2011 Q11(a), Jun 2016 Q14(b)(i) (what a vector is); 6PH01 Jun 2014 Q2, 8PH0/01 Jun 2016
   Q2 (the change in velocity of a rebound); 9PH0/01 Jun 2022 Q3, WPH01 Jun 2017 Q9 (statements about a projectile); WPH01 Jun
   2015 Q11, Oct 2016 Q4, 6PH01 Jan 2013 Q16(b) (a multiflash picture of a projectile); 6PH01 Jan 2010 Q18(b), WPH01 Jun 2016
   Q17(c) (dropped and thrown horizontally together).
   Calculations: 6PH01 Jan 2009 Q5, Jan 2010 Q15(b), Jan 2012 Q15(a)(i), WPH01 Jun 2015 Q16(a), WPH11 Oct 2019 Q5 (a component);
   WPH01 Jan 2015 Q3, Oct 2016 Q16(b)(i) (the weight along a slope); 6PH01 Jan 2011 Q16(c)(i), Jun 2011 Q12(a), WPH01 Jan 2017
   Q16(b)(ii) (pulled at an angle at a constant speed); 6PH01 Jan 2010 Q5, Jan 2011 Q14(b)(ii), WPH01 Jun 2016 Q16(a) (two
   halves of a rope or cable, 2T sin θ = W); 6PH01 Jun 2009 Q3, Jan 2011 Q4–5, Jan 2012 Q3, Jun 2014 Q14(a), Jun 2015 Q14(b)(ii),
   8PH0/01 Specimen Q5 (two vectors at right angles, magnitude and angle); WPH11 Jun 2019 Q4, WPH01 Jan 2014 Q14, 6PH01 Jun 2011
   Q18(d), Jun 2014 R Q17, Jan 2010 Q18(d), 8PH0/01 Jun 2024 Q6 R (launched horizontally); 6PH01 Jun 2009 Q18(c), Jan 2011 Q17(a),
   Jun 2016 Q17(a)(i), 9PH0/01 Jun 2017 Q12, WPH11 Oct 2025 A Q17 R (launched at an angle).
   Feedback worded from the mark schemes: WPH11 Oct 2025 A (Q6: "the horizontal component of velocity remains constant throughout
   the motion", "at maximum height the vertical velocity is 0"; Q17: "use of appropriate trigonometry to determine horizontal
   component of velocity", "use of s = ut + ½at² for horizontal motion (with a = 0)"); WPH11 Jun 2019 (Q1: units of scalars and
   vectors; Q9: "the length and direction of the line are incorrect"); WPH11 Oct 2024 (Q5: "the component of the weight parallel
   to the slope is equal to the sum of the resistive forces"; Q9: sin gives "a component perpendicular to the forwards direction").
   Symbols as on the IAL formula sheet; g = 9.81 m s⁻². */
const LV='%%LV%%';
const LQ='level=ial';
const G=9.81;

/* ---- numbers: s significant figures, written out ---- */
const mo_r=(x,s)=>+(x*(1+1e-12)).toPrecision(s||3);
const mo_f=(x,s)=>{s=s||3;const v=mo_r(x,s);if(v===0)return '0';const e=Math.floor(Math.log10(Math.abs(v))+1e-9);
  const t=v.toFixed(Math.max(0,s-1-e)),q=t.split('.');if(q[0].length>4)q[0]=q[0].replace(/\B(?=(\d{3})+(?!\d))/g,' ');return q.join('.');};
const f4=x=>mo_f(x,4),f3=x=>mo_f(x,3);
const D2R=Math.PI/180,sinD=d=>Math.sin(d*D2R),cosD=d=>Math.cos(d*D2R),atanD=x=>Math.atan(x)/D2R;

/* ---- small sketch graphs (no numbers, as in the papers) ----
   segs: a list of lines, each a list of [u, y] with u from 0 to 1 along the time axis; y from 0 to 1, or from −1 to 1 with
   mid (the time axis across the middle). */
const skPath=(pts,mid)=>pts.map((p,i)=>(i?'L':'M')+(18+p[0]*124).toFixed(1)+','+(mid?41-30*p[1]:70-58*p[1]).toFixed(1)).join('');
const skPanel=(segs,lab,mid)=>'<path d="M16,4V'+(mid?78:76)+'M16,'+(mid?41:70)+'H146" fill="none" stroke="currentColor" stroke-width="1.5"/>'+
  segs.map(s=>'<path d="'+skPath(s,mid)+'" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>').join('')+
  '<text x="3" y="11" class="sk-t">'+lab+'</text><text x="139" y="'+(mid?53:80)+'" class="sk-t">t</text>';
// two graphs side by side in one option: the horizontal and the vertical component of velocity
const VH='v<tspan dy="3" font-size="8">H</tspan>',VV='v<tspan dy="3" font-size="8">V</tspan>';
const sk2=(h,v)=>'<svg class="sk sk2" viewBox="0,0,300,82" aria-hidden="true">'+skPanel([h],VH,0)+'<g transform="translate(150,0)">'+skPanel([v],VV,1)+'</g></svg>';
// Sketches are drawn 82 high; skTall() stretches each one taller (SK_TALL times) without stretching its text or lines
// (copied from tools/motion-ial/content.js). Vector diagrams (svg.vd) are never stretched: their angles matter.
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
    if(b.querySelector('.pred-opt svg.sk2'))b.classList.add('qc-wide');$$('.pred-opt svg.sk',b).forEach(skTall);}});
  run();new MutationObserver(run).observe(host,{childList:true,subtree:true});};

/* ---- vector diagrams: arrows with solid heads, drawn to scale ----
   arw(x1, y1, x2, y2, label, o): o.c colour, o.w width, o.side (1 or −1: which side of the line the label goes), o.d its
   distance from the line, o.dash. The resultant is drawn in ink, the vectors added in the accent colour. */
function arw(x1,y1,x2,y2,lab,o){
  o=o||{};const c=o.c||'var(--accent)',w=o.w||2.2,L=Math.hypot(x2-x1,y2-y1),ux=(x2-x1)/L,uy=(y2-y1)/L,h=8,hw=3.8;
  const bx=x2-ux*h,by=y2-uy*h,F=n=>n.toFixed(1);
  let s='<path d="M'+F(x1)+','+F(y1)+'L'+F(bx)+','+F(by)+'" stroke="'+c+'" stroke-width="'+w+'" fill="none"'+(o.dash?' stroke-dasharray="5 4"':'')+'/>'+
    '<path d="M'+F(x2)+','+F(y2)+'L'+F(bx-uy*hw)+','+F(by+ux*hw)+'L'+F(bx+uy*hw)+','+F(by-ux*hw)+'Z" fill="'+c+'"/>';
  if(lab){const sd=o.side||1,d=o.d||10,mx=(x1+x2)/2+(uy)*d*sd,my=(y1+y2)/2-(ux)*d*sd;
    s+='<text class="vd-t" x="'+F(mx)+'" y="'+F(my+4)+'" text-anchor="'+(o.a||'middle')+'">'+lab+'</text>';}
  return s;
}
const RES={c:'var(--ink)',w:2.6};
const vdSvg=(inner,w,h,cls)=>'<svg class="'+(cls||'vd')+'" viewBox="0,0,'+(w||150)+','+(h||100)+'" aria-hidden="true">'+inner+'</svg>';
const vtxt=(x,y,t,a)=>'<text class="vd-t" x="'+x+'" y="'+y+'" text-anchor="'+(a||'middle')+'">'+t+'</text>';
const vline=(x1,y1,x2,y2)=>'<path d="M'+x1+','+y1+'L'+x2+','+y2+'" class="vd-g" stroke-width="1.2" stroke-dasharray="3 3"/>';

/* ================= 1. FORCES ON A SLOPE (frame: inclined-plane.html at level=ial) ================= */
exploreFrameQ('slope','Resolving the weight on a slope',
  'A block on a slope, with the forces on it drawn to scale. <b>Weight components</b> shows the weight W resolved into two components at right angles, W sin θ down the slope and W cos θ perpendicular to it. Switch <b>Axes for resolving</b> to Horizontal and vertical to see that the same forces can be resolved in any two directions at right angles; along and perpendicular to the slope is easier, because the block moves along it. Drag the top of the slope to change θ: as θ increases, W sin θ increases and the normal reaction, which balances W cos θ, decreases. Then try <b>Smooth slope</b> (the only force along the slope is W sin θ, so a = g sin θ), <b>Slides down</b> and <b>Friction just holds</b>, and press <b>Play</b>.',
  'animations/inclined-plane.html',LQ,'Inclined plane animation: a block on a slope with its weight, normal reaction and friction, and the weight resolved into components','inclined plane');

/* ================= 2. PROJECTILES (frame: projectile-lab.html at level=ial) ================= */
exploreFrameQ('projectiles','Launching a projectile',
  'A projectile launched at speed u at an angle θ above the horizontal, from a height h₀. Turn on <b>Velocity components</b> and press <b>Launch</b>: the horizontal component, u cos θ, stays the same all the way, because no horizontal force acts; the vertical component starts at u sin θ, falls to zero at the highest point and then grows downwards, because the weight gives a constant downward acceleration g. The two motions are independent, so the time of flight comes from the vertical motion alone. Try <b>30°, 45°, 60°</b> and <b>25° and 65°</b> (the same range, different heights and times), and <b>Off a 45 m cliff</b>. Keep Air resistance on None for the calculations; Some shows how drag shortens the range. When you are ready, press <b>Questions</b>: put a flag where it will land, a line at its highest point, or say whether it clears a wall, then Launch to check.',
  'animations/projectile-lab.html',LQ,'Projectile animation: a projectile launched at an angle, with its velocity components, its path and graphs','projectile');

/* ================= 3. SHOOT THE MONKEY (frame: shoot-the-monkey.html at level=ial) ================= */
exploreFrameQ('monkey','Independent horizontal and vertical motion',
  'The keeper aims a dart straight at the monkey, and the monkey lets go of the branch at the moment the dart is fired. Without gravity the dart would travel along the aim line; with gravity it falls ½gt² below that line, and in the same time the monkey falls ½gt² too. So the dart hits the monkey whatever its speed, as long as it reaches the tree before the monkey reaches the ground. Turn on <b>Strobe</b> to see the positions at equal time intervals: the horizontal gaps stay the same, while the vertical drop below the aim line grows. Change <b>Aim</b> (Horizontal shot, Above it, Too slow) and <b>Monkey</b> (Holds on), and drag the monkey or the keeper. When you are ready, press <b>Questions</b>: decide hit or miss, or how far it falls, then Fire.',
  'animations/shoot-the-monkey.html',LQ,'Shoot the monkey animation: a dart fired at a monkey that lets go of a branch as the dart is fired','shoot the monkey');

/* ================= 4. CALCULATIONS: one question on screen per card, Next question cycles its kinds ================= */
// Resolving a vector. The first kind finds a component (the "show that" of the papers), or the vector from one component; the
// second needs two steps: the weight along a slope, a pull at an angle at a constant velocity, or a rope sagging under a weight.
const rv_q1=rnd=>{
  if(rnd()<0.65){const P=calcPick(rnd,[
      ['A football is kicked at 18 m s⁻¹ at 35° to the horizontal. The horizontal component of its initial velocity is','u',18,35,'h','m s⁻¹'],
      ['A javelin is thrown at 26 m s⁻¹ at 38° to the horizontal. The vertical component of its initial velocity is','u',26,38,'v','m s⁻¹'],
      ['A child pulls a sledge with a force of 85 N along a rope at 30° to the horizontal. The horizontal component of the pull is','F',85,30,'h','N'],
      ['A delivery drone climbs at 12 m s⁻¹ along a straight path at 25° above the horizontal. The vertical component of its velocity is','u',12,25,'v','m s⁻¹'],
      ['A jet of water leaves a fountain at 7.5 m s⁻¹ at 62° to the horizontal. The horizontal component of its velocity is','u',7.5,62,'h','m s⁻¹']]);
    const sym=P[1],X=P[2],th=P[3],h=P[4]==='h',ans=mo_r(X*(h?cosD(th):sinD(th)));
    return {q:P[0],unit:P[5],answer:ans,
      hints:['θ is measured from the horizontal, so the horizontal component is '+sym+' cos θ and the vertical component is '+sym+' sin θ.'],
      working:sym+' = '+f3(X)+' '+P[5]+'<br>θ = '+th+'° to the horizontal||'+(h?'horizontal component = '+sym+' cos θ':'vertical component = '+sym+' sin θ')+'<br>'+(h?'horizontal':'vertical')+' component = '+f3(X)+' × '+(h?'cos ':'sin ')+th+'°<br>'+(h?'horizontal':'vertical')+' component = '+f3(ans)+' '+P[5]};}
  const P=calcPick(rnd,[
    ['A tennis ball is moving at 12° below the horizontal. The horizontal component of its velocity is 21 m s⁻¹. The speed of the ball is','u',21,12,'h','m s⁻¹','horizontal component'],
    ['A rope pulls a canal boat along. The rope is at 40° to the direction the boat moves, and the component of the tension along that direction is 300 N. The tension in the rope is','T',300,40,'h','N','component along the motion'],
    ['A rocket leaves its launch rail at 70° to the horizontal. The vertical component of its velocity is 47 m s⁻¹. Its speed as it leaves the rail is','u',47,70,'v','m s⁻¹','vertical component']]);
  const sym=P[1],C=P[2],th=P[3],h=P[4]==='h',X=mo_r(C/(h?cosD(th):sinD(th)));
  return {q:P[0],unit:P[5],answer:X,
    hints:['The component you are given is '+sym+(h?' cos θ':' sin θ')+'. Substitute, then rearrange for '+sym+'.'],
    working:P[6]+' = '+f3(C)+' '+P[5]+'<br>θ = '+th+'°<br>'+sym+' = ?||'+P[6]+' = '+sym+(h?' cos θ':' sin θ')+'<br>'+f3(C)+' = '+sym+' × '+(h?'cos ':'sin ')+th+'°<br>'+sym+' = [['+f3(C)+'|'+(h?'cos ':'sin ')+th+'°]]<br>'+sym+' = '+f3(X)+' '+P[5]};};
const rv_q2=rnd=>{
  const k=calcPick(rnd,['slope','slope','pull','sag']);
  if(k==='slope'){const P=calcPick(rnd,[['A skier of mass 65 kg stands on a slope at 18° to the horizontal. The component of her weight parallel to the slope is',65,18,G,''],
      ['A Mars rover of mass 900 kg is parked on a slope at 15° to the horizontal. On Mars g = 3.71 N kg⁻¹. The component of its weight down the slope is',900,15,3.71,'Mars'],
      ['A lorry of mass 12 000 kg is on an escape ramp at 10° to the horizontal. The component of its weight along the ramp is',12000,10,G,'']]);
    const m=P[1],th=P[2],g=P[3],W=m*g,ans=mo_r(W*sinD(th));
    return {q:P[0],unit:'N',answer:ans,hints:['First find the weight, W = mg.','The component of the weight parallel to the slope is W sin θ (θ is the angle of the slope).'],
      working:'m = '+mo_f(m,4)+' kg<br>g = '+(P[4]?'3.71':'9.81')+' N kg⁻¹<br>θ = '+th+'°||W = mg<br>W = '+mo_f(m,4)+' × '+(P[4]?'3.71':'9.81')+'<br>W = '+f4(W)+' N<br>component parallel to the slope = W sin θ<br>component = '+f4(W)+' × sin '+th+'°<br>component = '+f3(ans)+' N'};}
  if(k==='pull'){const P=calcPick(rnd,[['A suitcase is pulled along a level floor at a constant velocity by a force of 60 N on its handle, at 50° to the horizontal. The total resistive force on the suitcase is',60,50],
      ['A child pulls a sledge across level snow at a constant velocity. The rope is at 25° to the horizontal and the tension in it is 120 N. The resistive force on the sledge is',120,25]]);
    const F=P[1],th=P[2],ans=mo_r(F*cosD(th));
    return {q:P[0],unit:'N',answer:ans,hints:['It moves at a constant velocity, so the resultant force is zero: the resistive force balances the horizontal component of the pull.'],
      working:'pull = '+f3(F)+' N at '+th+'° to the horizontal<br>constant velocity, so resultant force = 0||horizontal component of the pull = F cos θ<br>horizontal component = '+f3(F)+' × cos '+th+'°<br>horizontal component = '+f3(ans)+' N<br>resistive force = '+f3(ans)+' N'};}
  const P=calcPick(rnd,[['A tightrope walker of weight 650 N stands at the middle of the rope. Each half of the rope is at 6.0° to the horizontal. The tension in the rope is',650,6.0],
    ['A climbing rope is stretched between two trees, and a bag of weight 180 N hangs from its middle. Each half of the rope is at 15° to the horizontal. The tension in the rope is',180,15]]);
  const W=P[1],th=P[2],T=mo_r(W/(2*sinD(th)));
  return {q:P[0],unit:'N',answer:T,hints:['Resolve vertically. Each half of the rope pulls up with a vertical component T sin θ, and together they balance the weight: 2T sin θ = W.'],
    working:'W = '+f3(W)+' N<br>θ = '+f3(th)+'° to the horizontal<br>T = ?||vertically: 2T sin θ = W<br>2 × T × sin '+f3(th)+'° = '+f3(W)+'<br>T = [['+f3(W)+'|2 × sin '+f3(th)+'°]]<br>T = '+f3(T)+' N'};};

// Two vectors at right angles. The first kind finds the magnitude of the resultant (or one vector from the resultant); the
// second the angle, with tan.
const ad_q1=rnd=>{
  if(rnd()<0.7){const P=calcPick(rnd,[['Two forces of 36 N and 15 N act on the same point, at right angles to each other. The magnitude of their resultant is',36,15,'N','F'],
      ['A boat is steered straight across a river at 2.4 m s⁻¹ relative to the water. The river flows at 1.0 m s⁻¹. The speed of the boat relative to the bank is',2.4,1.0,'m s⁻¹','v'],
      ['A hiker walks 6.0 km due north, then 8.0 km due west. The magnitude of her displacement from where she started is',6.0,8.0,'km','s'],
      ['A spacecraft’s main engine gives a thrust of 4800 N and a side thruster gives 1400 N at right angles to it. The magnitude of the resultant force from the two is',4800,1400,'N','F']]);
    const a=P[1],b=P[2],R=mo_r(Math.hypot(a,b));
    return {q:P[0],unit:P[3],answer:R,hints:['The two vectors are at right angles, so the resultant is the hypotenuse of a right-angled triangle: use Pythagoras.'],
      working:'first vector = '+mo_f(a,4)+' '+P[3]+'<br>second vector = '+mo_f(b,4)+' '+P[3]+', at right angles||R² = '+mo_f(a,4)+'² + '+mo_f(b,4)+'²<br>R² = '+mo_f(a*a+b*b,4)+'<br>R = '+f3(R)+' '+P[3]};}
  const P=calcPick(rnd,[['Two forces at right angles have a resultant of 50 N. One of the forces is 30 N. The other force is',50,30,'N'],
    ['A drone points due north and flies through the air. A wind blows it towards the east at 5.0 m s⁻¹, and its velocity relative to the ground is 13 m s⁻¹. Its speed relative to the air is',13,5.0,'m s⁻¹']]);
  const R=P[1],a=P[2],b=mo_r(Math.sqrt(R*R-a*a));
  return {q:P[0],unit:P[3],answer:b,hints:['The resultant is the hypotenuse: R² = a² + b². Substitute, then rearrange for the unknown side.'],
    working:'resultant R = '+f3(R)+' '+P[3]+'<br>one vector = '+f3(a)+' '+P[3]+'<br>other vector b = ?||R² = a² + b²<br>'+f3(R)+'² = '+f3(a)+'² + b²<br>b² = '+mo_f(R*R,4)+' − '+mo_f(a*a,4)+' = '+mo_f(R*R-a*a,4)+'<br>b = '+f3(b)+' '+P[3]};};
const ad_q2=rnd=>{const P=calcPick(rnd,[
    ['A plane points due north and flies at 85 m s⁻¹ relative to the air. A wind blows towards the east at 20 m s⁻¹. The angle between the plane’s path over the ground and north is',20,85,'the wind speed','the plane’s speed'],
    ['A swimmer swims straight across a river at 1.2 m s⁻¹ relative to the water. The current flows parallel to the banks at 0.80 m s⁻¹. The angle between her path and the bank is',1.2,0.80,'her swimming speed','the current'],
    ['A spacecraft’s main engine gives a thrust of 4800 N towards the east and a side thruster gives 1400 N towards the north. The angle between the resultant force and east is',1400,4800,'the northward thrust','the eastward thrust'],
    ['A ball leaves a slide with a horizontal velocity of 3.5 m s⁻¹ and a vertical velocity of 2.0 m s⁻¹ downwards. The angle of its velocity below the horizontal is',2.0,3.5,'the vertical component','the horizontal component']]);
  const o=P[1],a=P[2],th=mo_r(atanD(o/a));
  return {q:P[0],unit:'°',answer:th,hints:['Draw the right-angled triangle. The angle you want is next to (adjacent to) '+P[4]+', and opposite '+P[3]+'.','tan θ = [[opposite|adjacent]]'],
    working:'opposite = '+mo_f(o,4)+'<br>adjacent = '+mo_f(a,4)+'||tan θ = [[opposite|adjacent]]<br>tan θ = [['+mo_f(o,4)+'|'+mo_f(a,4)+']] = '+f4(o/a)+'<br>θ = tan⁻¹ '+f4(o/a)+'<br>θ = '+f3(th)+'°'};};

// Launched horizontally. The first kind finds how far it goes (or falls); the second the speed or angle on landing, or the
// launch speed from the range. The time always comes from the vertical motion, with u = 0 vertically.
const ph_q1=rnd=>{
  if(rnd()<0.75){const P=calcPick(rnd,[['A ball rolls off a horizontal table 0.90 m high at 2.4 m s⁻¹. Ignoring air resistance, the horizontal distance from the edge of the table to where it lands is',0.90,2.4,G,''],
      ['A drone flying horizontally at 15 m s⁻¹, 40 m above level ground, releases a parcel. Ignoring air resistance, the horizontal distance the parcel travels before it lands is',40,15,G,''],
      ['On Mars, where g = 3.71 m s⁻², a rover fires a sample capsule horizontally at 8.0 m s⁻¹ from 1.5 m above the ground. The horizontal distance the capsule travels before it lands is',1.5,8.0,3.71,'Mars']]);
    const h=P[1],u=P[2],g=P[3],t=Math.sqrt(2*h/g),x=mo_r(u*t),gs=P[4]?'3.71':'9.81';
    return {q:P[0],unit:'m',answer:x,hints:['Find the time from the vertical motion: u = 0 vertically, a = '+gs+' m s⁻² and s = '+f3(h)+' m.','Horizontally there is no force, so the velocity stays '+f3(u)+' m s⁻¹: horizontal distance = velocity × time.'],
      working:'vertically: u = 0, a = '+gs+' m s⁻², s = '+f3(h)+' m<br>horizontally: u = '+f3(u)+' m s⁻¹, a = 0||vertically: s = ut + ½at²<br>'+f3(h)+' = 0 + ½ × '+gs+' × t²<br>t = '+f4(t)+' s<br>horizontally: s = ut<br>s = '+f3(u)+' × '+f4(t)+'<br>s = '+f3(x)+' m'};}
  const u=45,d=18,t=d/u,y=mo_r(0.5*G*t*t);
  return {q:'An archer fires an arrow horizontally at 45 m s⁻¹, aimed at the centre of a target 18 m away. Ignoring air resistance, how far below the centre does the arrow hit the target?',unit:'m',answer:y,
    hints:['Find the time from the horizontal motion: there is no horizontal force, so t = [[distance|horizontal velocity]].','In that time it falls from rest vertically: s = ½gt².'],
    working:'horizontally: u = 45 m s⁻¹, a = 0, s = 18 m<br>vertically: u = 0, a = 9.81 m s⁻²||horizontally: s = ut<br>18 = 45t<br>t = 0.400 s<br>vertically: s = ut + ½at²<br>s = 0 + ½ × 9.81 × 0.400²<br>s = '+f3(y)+' m'};};
const ph_q2=rnd=>{
  const k=calcPick(rnd,['speed','angle','launch']);
  if(k==='speed'){const h=25,u=12,vy=Math.sqrt(2*G*h),v=mo_r(Math.hypot(u,vy));
    return {q:'A stone is thrown horizontally at 12 m s⁻¹ from the top of a cliff 25 m above the sea. Ignoring air resistance, its speed as it hits the sea is',unit:'m s⁻¹',answer:v,
      hints:['The horizontal component stays 12 m s⁻¹. Find the vertical component from v² = u² + 2as, with u = 0 vertically.','The speed is the resultant of the two components, at right angles: use Pythagoras.'],
      working:'horizontally: v<sub>H</sub> = 12 m s⁻¹ (no horizontal force)<br>vertically: u = 0, a = 9.81 m s⁻², s = 25 m||v<sub>V</sub>² = u² + 2as<br>v<sub>V</sub>² = 0 + 2 × 9.81 × 25<br>v<sub>V</sub> = '+f4(vy)+' m s⁻¹<br>v² = 12² + '+f4(vy)+'²<br>v = '+f3(v)+' m s⁻¹'};}
  if(k==='angle'){const h=10,u=3.0,vy=Math.sqrt(2*G*h),th=mo_r(atanD(vy/u));
    return {q:'A diver runs horizontally off a 10 m platform at 3.0 m s⁻¹. Ignoring air resistance, the angle of her velocity below the horizontal as she reaches the water is',unit:'°',answer:th,
      hints:['The horizontal component stays 3.0 m s⁻¹. Find the vertical component from v² = u² + 2as, with u = 0 vertically.','tan θ = [[vertical component|horizontal component]]'],
      working:'horizontally: v<sub>H</sub> = 3.0 m s⁻¹<br>vertically: u = 0, a = 9.81 m s⁻², s = 10 m||v<sub>V</sub>² = u² + 2as<br>v<sub>V</sub>² = 0 + 2 × 9.81 × 10<br>v<sub>V</sub> = '+f4(vy)+' m s⁻¹<br>tan θ = [['+f4(vy)+'|3.0]]<br>θ = '+f3(th)+'°'};}
  const h=2.2,x=16,t=Math.sqrt(2*h/G),u=mo_r(x/t);
  return {q:'A tennis ball is hit horizontally from 2.2 m above the court and lands 16 m away, measured horizontally. Ignoring air resistance, the speed at which it was hit is',unit:'m s⁻¹',answer:u,
    hints:['The time comes from the vertical motion: u = 0 vertically, a = 9.81 m s⁻², s = 2.2 m.','Horizontally: s = ut, so u = [[s|t]].'],
    working:'vertically: u = 0, a = 9.81 m s⁻², s = 2.2 m<br>horizontally: s = 16 m, a = 0||vertically: s = ut + ½at²<br>2.2 = 0 + ½ × 9.81 × t²<br>t = '+f4(t)+' s<br>horizontally: s = ut<br>16 = u × '+f4(t)+'<br>u = [[16|'+f4(t)+']]<br>u = '+f3(u)+' m s⁻¹'};};

// Launched at an angle. The first kind uses the vertical motion only (the greatest height, or the time to it); the second both
// (the range on level ground, or the time of flight).
const pa_q1=rnd=>{
  if(rnd()<0.7){const P=calcPick(rnd,[['A football is kicked from the ground at 20 m s⁻¹ at 40° above the horizontal. Ignoring air resistance, the greatest height it reaches is',20,40],
      ['A jet of water leaves a nozzle at 9.0 m s⁻¹ at 60° above the horizontal. Ignoring air resistance, the greatest height the water rises above the nozzle is',9.0,60],
      ['A basketball is thrown at 8.5 m s⁻¹ at 52° above the horizontal. Ignoring air resistance, the greatest height it rises above the point of release is',8.5,52]]);
    const u=P[1],th=P[2],uv=u*sinD(th),h=mo_r(uv*uv/(2*G));
    return {q:P[0],unit:'m',answer:h,hints:['Use the vertical motion only: u<sub>V</sub> = u sin θ, a = −9.81 m s⁻², and v<sub>V</sub> = 0 at the highest point.'],
      working:'u = '+f3(u)+' m s⁻¹ at '+th+'°<br>vertically: a = −9.81 m s⁻², v = 0 at the top||u<sub>V</sub> = u sin θ<br>u<sub>V</sub> = '+f3(u)+' × sin '+th+'° = '+f4(uv)+' m s⁻¹<br>v² = u² + 2as<br>0 = '+f4(uv)+'² + 2 × (−9.81) × s<br>s = [['+f4(uv)+'²|2 × 9.81]]<br>s = '+f3(h)+' m'};}
  const u=24,th=35,uv=u*sinD(th),t=mo_r(uv/G);
  return {q:'A javelin is thrown at 24 m s⁻¹ at 35° above the horizontal. Ignoring air resistance, the time it takes to reach its greatest height is',unit:'s',answer:t,
    hints:['Use the vertical motion only: u<sub>V</sub> = u sin θ, a = −9.81 m s⁻², and v<sub>V</sub> = 0 at the highest point.'],
    working:'u = 24 m s⁻¹ at 35°<br>vertically: a = −9.81 m s⁻², v = 0 at the top||u<sub>V</sub> = u sin θ<br>u<sub>V</sub> = 24 × sin 35° = '+f4(uv)+' m s⁻¹<br>v = u + at<br>0 = '+f4(uv)+' − 9.81t<br>t = [['+f4(uv)+'|9.81]]<br>t = '+f3(t)+' s'};};
const pa_q2=rnd=>{
  if(rnd()<0.75){const P=calcPick(rnd,[['A golf ball is hit from level ground at 30 m s⁻¹ at 25° above the horizontal. Ignoring air resistance, the horizontal distance to where it lands is',30,25,G,''],
      ['A grasshopper jumps from level ground at 3.2 m s⁻¹ at 50° above the horizontal. Ignoring air resistance, the horizontal distance it jumps is',3.2,50,G,''],
      ['On Mars, where g = 3.71 m s⁻², a rover launches a small probe across level ground at 12 m s⁻¹ at 45° above the horizontal. The horizontal distance to where the probe lands is',12,45,3.71,'Mars']]);
    const u=P[1],th=P[2],g=P[3],gs=P[4]?'3.71':'9.81',uv=u*sinD(th),uh=u*cosD(th),t=2*uv/g,x=mo_r(uh*t);
    return {q:P[0],unit:'m',answer:x,hints:['Vertically: it lands at the height it started, so s = 0. Use s = ut + ½at² with u<sub>V</sub> = u sin θ and a = −'+gs+' m s⁻² to find the time of flight.','Horizontally there is no force: distance = u cos θ × time.'],
      working:'u = '+f3(u)+' m s⁻¹ at '+th+'°<br>vertically: a = −'+gs+' m s⁻², s = 0 on landing<br>horizontally: a = 0||u<sub>V</sub> = '+f3(u)+' × sin '+th+'° = '+f4(uv)+' m s⁻¹<br>u<sub>H</sub> = '+f3(u)+' × cos '+th+'° = '+f4(uh)+' m s⁻¹<br>vertically: s = ut + ½at²<br>0 = '+f4(uv)+'t − ½ × '+gs+' × t²<br>t = [[2 × '+f4(uv)+'|'+gs+']] = '+f4(t)+' s<br>horizontally: s = '+f4(uh)+' × '+f4(t)+'<br>s = '+f3(x)+' m'};}
  const u=16,th=30,uv=u*sinD(th),t=mo_r(2*uv/G);
  return {q:'A ball is kicked from level ground at 16 m s⁻¹ at 30° above the horizontal. Ignoring air resistance, the time it is in the air is',unit:'s',answer:t,
    hints:['It lands at the height it started, so its vertical displacement is zero. Use s = ut + ½at² with u<sub>V</sub> = u sin θ and a = −9.81 m s⁻².'],
    working:'u = 16 m s⁻¹ at 30°<br>vertically: a = −9.81 m s⁻², s = 0 on landing||u<sub>V</sub> = 16 × sin 30° = 8.000 m s⁻¹<br>s = ut + ½at²<br>0 = 8.000t − ½ × 9.81 × t²<br>t = [[2 × 8.000|9.81]]<br>t = '+f3(t)+' s'};};

{
  $('#panel-calc .acts').insertAdjacentHTML('beforebegin','<p class="consts"><b>Data:</b> g = 9.81 m s⁻² (on Earth). Ignore air resistance.<br>Give answers to 3 s.f., and angles in degrees.</p>');
  calcAct('calc','Resolving a vector','',Object.assign([calcFix(rv_q1,1)],{cycle:[rv_q1,rv_q2]}),null,'horizontal component = F cos θ and vertical component = F sin θ');
  calcAct('calc','Two vectors at right angles','',Object.assign([calcFix(ad_q1,2)],{cycle:[ad_q1,ad_q2]}),null,'R² = a² + b² (Pythagoras) and tan θ = [[opposite|adjacent]]');
  calcAct('calc','Launched horizontally','',Object.assign([calcFix(ph_q1,3)],{cycle:[ph_q1,ph_q2]}),null,'s = ut + ½at² vertically (u = 0) and s = ut horizontally (a = 0)');
  calcAct('calc','Launched at an angle','',Object.assign([calcFix(pa_q1,4)],{cycle:[pa_q1,pa_q2]}),null,'u<sub>H</sub> = u cos θ and u<sub>V</sub> = u sin θ, then the equations of motion');
  for(let i=2;i>0;i--)pairActs('calc',0,1);   // each pair leaves the next two cards first
}

/* ================= 5. WHICH ROW? ================= */
// Which Row?: a header row above the options; each option is one row of the table, so shuffling keeps it a table
// (copied from tools/radioactive-decay/content.js)
const rowQ=o=>{const n=o.cols.length,row=c=>'<span class="row-opt" style="--nc:'+n+'">'+c.map(x=>'<span>'+x+'</span>').join('')+'</span>';
  return {title:o.title,ctx:o.ctx,q:o.q,pre:'<div class="row-head" style="--nc:'+n+'" aria-hidden="true">'+o.cols.map(x=>'<span>'+x+'</span>').join('')+'</div>',
    options:o.rows.map(r=>({text:row(r.c),correct:r.ok,why:r.why})),explain:o.explain};};
quickCheck('whichrow','Which row is correct?',[
  rowQ({title:'Scalar or vector',q:'Which row is correct?',cols:['Momentum','Kinetic energy','Weight'],
    rows:[{c:['vector','scalar','vector'],ok:true},
      {c:['scalar','scalar','vector'],why:'Momentum = mv, and velocity is a vector, so momentum has a direction too: it is a vector.'},
      {c:['vector','vector','vector'],why:'Kinetic energy is an energy: it has magnitude only, so it is a scalar.'},
      {c:['vector','scalar','scalar'],why:'Weight is a force: it has a direction (downwards, towards the centre of the Earth), so it is a vector.'}],
    explain:'A vector quantity has magnitude and direction; a scalar has magnitude only. Momentum and weight (a force) are vectors; kinetic energy, like all energies and work done, is a scalar.'}),
  rowQ({title:'At the highest point',ctx:'A ball is kicked at speed u at an angle θ above the horizontal. Air resistance is negligible.',q:'Which row describes the ball at its highest point?',cols:['Horizontal component of velocity','Vertical component of velocity','Acceleration'],
    rows:[{c:['u cos θ','0','g downwards'],ok:true},
      {c:['0','0','g downwards'],why:'No horizontal force acts, so the horizontal component of velocity remains constant throughout the motion: it is still u cos θ at the top.'},
      {c:['u cos θ','u sin θ','g downwards'],why:'u sin θ is the vertical component at the start. It decreases as the ball rises: at the maximum height the vertical velocity is 0.'},
      {c:['u cos θ','0','0'],why:'The ball’s weight still acts at the top, so its acceleration is g downwards there too, even though its vertical velocity is zero for an instant.'}],
    explain:'At the highest point the vertical velocity is 0, but the horizontal velocity is still u cos θ (no horizontal force), and the only force, the weight, gives an acceleration of g downwards all the time.'}),
  rowQ({title:'Landing lower down',ctx:'A stone is thrown at an angle above the horizontal from the top of a cliff. It lands on the beach below. Air resistance is negligible.',q:'Which row compares its velocity just before it lands with its velocity at the moment it was thrown?',cols:['Horizontal component','Size of the vertical component'],
    rows:[{c:['the same','greater'],ok:true},
      {c:['smaller','greater'],why:'No horizontal force acts on the stone, so the horizontal component of its velocity remains constant throughout the motion.'},
      {c:['the same','the same'],why:'That is true only if it lands at the height it was thrown from. It falls further than it rose, so it is moving downwards faster when it lands.'},
      {c:['the same','smaller'],why:'Coming down from the top, the stone accelerates at g. It falls further than it rose, so the vertical component on landing is greater than at the start.'}],
    explain:'The horizontal component stays the same. The stone falls back to the height it was thrown from with the same vertical speed it started with, then keeps accelerating down to the beach, so the vertical component is greater on landing.'}),
  rowQ({title:'Twice as fast',ctx:'Two drones fly horizontally at the same height. Each releases a parcel. Drone Y is flying at twice the speed of drone X, and Y’s parcel has twice the mass of X’s. Air resistance is negligible.',q:'Which row compares Y’s parcel with X’s?',cols:['Time to reach the ground','Horizontal distance travelled'],
    rows:[{c:['the same','twice as far'],ok:true},
      {c:['half as long','twice as far'],why:'The vertical motion does not depend on the horizontal velocity: both parcels start with no vertical velocity and accelerate at g, so they take the same time to fall.'},
      {c:['twice as long','twice as far'],why:'A greater mass does not change the time: every falling object accelerates at g when air resistance is negligible.'},
      {c:['the same','four times as far'],why:'Horizontally s = ut with no acceleration. The time is the same, so twice the horizontal velocity gives twice the distance, not four times.'}],
    explain:'Horizontal and vertical motion are independent. Both parcels fall from the same height with no initial vertical velocity, so they take the same time; in that time Y’s parcel, moving horizontally twice as fast, travels twice as far.'}),
  rowQ({title:'A steeper slope',ctx:'A box rests on a ramp without sliding. The angle θ between the ramp and the horizontal is increased, and the box still does not slide.',q:'Which row is correct?',cols:['Component of the weight parallel to the slope','Normal contact force'],
    rows:[{c:['increases','decreases'],ok:true},
      {c:['decreases','decreases'],why:'The component of the weight parallel to the slope is W sin θ. As θ increases, sin θ increases, so this component increases.'},
      {c:['increases','increases'],why:'The normal contact force balances the component of the weight perpendicular to the slope, W cos θ. As θ increases, cos θ decreases.'},
      {c:['increases','stays the same'],why:'The normal contact force equals W cos θ, which decreases as θ increases (on a level floor it is W; on a vertical wall it would be zero).'}],
    explain:'Resolve the weight along and perpendicular to the slope: W sin θ along it (increasing with θ) and W cos θ perpendicular to it, balanced by the normal contact force (decreasing with θ).'})
]);

/* ================= 6. PICK THE DIAGRAM ================= */
sketchQs('diagram');
{
  // forces P (horizontal) and Q (60° above the horizontal) acting at one point, then four diagrams for P + Q
  const Px=60,Qx=44*cosD(60),Qy=44*sinD(60);
  const given=vdSvg(arw(20,66,20+Px,66,'P',{side:-1,d:11})+arw(20,66,20+Qx,66-Qy,'Q',{side:1,d:10})+'<path d="M34,66A14,14 0 0 0 27,53.9" class="vd-g" stroke-width="1.2"/>'+vtxt(42,58,'60°','start'),160,86,'vd-in');
  const tri=(o)=>{const x0=24,y0=84,x1=x0+Px,qx=o.qAng!==undefined?44*cosD(o.qAng):Qx,qy=o.qAng!==undefined?44*sinD(o.qAng):Qy;
    let s='';
    if(o.tail){s+=arw(x0,y0,x1,y0,'P',{side:-1,d:11})+arw(x0,y0,x0+qx,y0-qy,'Q',{side:1,d:10})+arw(x1,y0,x0+qx,y0-qy,'R',Object.assign({side:-1,d:10},RES));}
    else{s+=arw(x0,y0,x1,y0,'P',{side:-1,d:11})+arw(x1,y0,x1+qx,y0-qy,'Q',{side:-1,d:10});
      s+=o.back?arw(x1+qx,y0-qy,x0,y0,'R',Object.assign({side:-1,d:10},RES)):arw(x0,y0,x1+qx,y0-qy,'R',Object.assign({side:1,d:10},RES));}
    return vdSvg(s);};
  // a force F at 35° above the horizontal, resolved four ways
  const res=(hl,vl,o)=>{o=o||{};const x0=58,y0=82,L=88,th=35,ex=x0+L*cosD(th),ey=y0-L*sinD(th);
    let s=vline(ex,ey,ex,y0)+vline(ex,ey,x0,ey)+'<path d="M'+(x0+20)+','+y0+'A20,20 0 0 0 '+(x0+20*cosD(th)).toFixed(1)+','+(y0-20*sinD(th)).toFixed(1)+'" class="vd-g" stroke-width="1.2"/>'+vtxt(x0+24,y0-5,'θ','start');
    s+=arw(x0,y0,ex,ey,'F',Object.assign({side:1,d:10},RES));
    s+=arw(x0,y0,ex,y0,hl,{side:-1,d:12});
    s+=o.skew?arw(x0,y0,x0+22,ey,vl,{side:1,d:6,a:'end'}):arw(x0,y0,x0,ey,vl,{side:1,d:6,a:'end'});
    return vdSvg(s);};
  // the drone that must fly due north in a wind blowing towards the east: d (through the air) + w (the wind) = R
  const N=vtxt(10,12,'N')+arw(10,40,10,18,'',{c:'var(--ink-faint)',w:1.5});
  const dr=(x0,dx,wdir)=>{const x1=x0+dx,y0=88,y1=26,wx=x1+wdir*34,k=wdir>0?1:-1;
    return vdSvg(N+arw(x0,y0,x1,y1,'d',{side:k,d:10})+arw(x1,y1,wx,y1,'w',{side:k,d:9})+arw(x0,y0,wx,y1,'R',Object.assign({side:-k,d:10},RES)));};
  // a package released from a plane flying horizontally: four planes at equal time intervals, the package below
  const PX=[22,57,92,127];
  const plane=x=>'<path d="M'+(x-11)+',12h18l5,-4h3l-2,6h-24z" fill="var(--ink-faint)"/>';
  const drop=pts=>vdSvg('<path d="M4,118H146" stroke="var(--ink-faint)" stroke-width="1.5"/>'+PX.map(plane).join('')+pts.map(p=>'<rect x="'+(p[0]-3.5)+'" y="'+(p[1]-3.5)+'" width="7" height="7" rx="1.5" fill="var(--accent)"/>').join(''),150,122);
  const fall=[22,32,62,112];
  quickCheck('diagram','Pick the diagram',[
    {title:'The resultant of two forces',ctx:'Two forces P and Q act on the same point:'+given,q:'Which vector diagram shows their resultant R?',
      options:[{text:tri({}),correct:true},
        {text:tri({back:true}),why:'R points the wrong way. In this triangle the three arrows go round in one direction, so P + Q + R = 0: this R would balance P and Q, not replace them.'},
        {text:tri({tail:true}),why:'P and Q are drawn tail to tail here, and R joins their heads: that line gives the difference of P and Q, not their sum. Draw them tip to tail.'},
        {text:tri({qAng:30}),why:'Q is drawn at 30° to the horizontal, but it acts at 60°. A vector keeps its length and direction when it is moved, so the length and direction of the line are incorrect.'}],
      explain:'Draw the vectors tip to tail, each with its own length and direction: Q starts where P ends. The resultant R goes from the tail of the first (the start of P) to the tip of the last (the end of Q).'},
    {title:'Resolving a force',q:'A force F acts at an angle θ above the horizontal. Which diagram shows F correctly resolved into two components at right angles?',
      options:[{text:res('F cos θ','F sin θ'),correct:true},
        {text:res('F sin θ','F cos θ'),why:'The labels are swapped. θ is measured from the horizontal, so the horizontal component is the side next to θ: F cos θ. The vertical component is F sin θ.'},
        {text:res('F cos θ','F sin θ',{skew:true}),why:'The two components must be at right angles to each other. The second one here is not vertical, so these are not the components of F.'},
        {text:res('F cos θ','F tan θ'),why:'F is the hypotenuse of the right-angled triangle, so both components are smaller than F. The vertical component is the side opposite θ: F sin θ. F tan θ can be bigger than F.'}],
      explain:'Resolving replaces F by two components at right angles that have the same effect: F cos θ along the direction θ is measured from, and F sin θ at right angles to it. F is the diagonal of the rectangle they make.'},
    {title:'Flying in a crosswind',q:'A drone must fly due north over the ground. A steady wind blows towards the east. d is the drone’s velocity relative to the air, w the wind velocity and R the resultant velocity. Which vector diagram is correct?',
      options:[{text:dr(98,-34,1),correct:true},
        {text:dr(62,0,1),why:'Pointing due north, the drone is blown east as well: R is north-east, not north. It must point partly into the wind, west of north.'},
        {text:dr(40,34,1),why:'Pointing east of north, the drone adds its own eastward motion to the wind’s, so it drifts even further east.'},
        {text:dr(98,-34,-1),why:'The wind blows towards the east, so its arrow w must point east. With w pointing west, R would not be due north either.'}],
      explain:'The resultant is R = d + w, drawn tip to tail. For R to point due north, the eastward wind must be cancelled by a westward component of d: the drone points west of north, into the wind.'},
    {title:'The velocity components',q:'A ball is thrown at an angle above the horizontal and lands at the height it was thrown from. Air resistance is negligible; upwards is positive. Which pair of graphs shows the horizontal component v<sub>H</sub> and the vertical component v<sub>V</sub> of its velocity against time t?',
      options:[{text:sk2([[0,0.6],[1,0.6]],[[0,0.8],[1,-0.8]]),correct:true},
        {text:sk2([[0,0.6],[0.5,0.12],[1,0.6]],[[0,0.8],[1,-0.8]]),why:'No horizontal force acts, so the horizontal component of velocity remains constant throughout the motion: v<sub>H</sub> is a horizontal line.'},
        {text:sk2([[0,0.6],[1,0.6]],[[0,0.8],[0.5,0],[1,0.8]]),why:'After the highest point the ball moves downwards, so with upwards positive, v<sub>V</sub> is negative: the line carries on below the time axis.'},
        {text:sk2([[0,0.6],[1,0.6]],[[0,-0.8],[1,0.8]]),why:'The ball starts moving upwards, so v<sub>V</sub> starts positive. Its gradient is the acceleration, −g, so the line slopes down.'}],
      explain:'Horizontally there is no force, so v<sub>H</sub> stays constant. Vertically the weight gives a constant acceleration −g: v<sub>V</sub> falls in a straight line from +u sin θ through zero at the top to −u sin θ when it lands.'},
    {title:'A package from a plane',q:'A plane flies horizontally at a constant velocity and releases a package. Air resistance is negligible. The diagrams show the plane and the package at equal time intervals, seen from the ground. Which diagram is correct?',
      options:[{text:drop(PX.map((x,i)=>[x,fall[i]])),correct:true},
        {text:drop(PX.map((x,i)=>[22,fall[i]])),why:'At release the package has the plane’s horizontal velocity, and no horizontal force acts on it afterwards, so it keeps moving forwards at that velocity.'},
        {text:drop(PX.map((x,i)=>[x,22+30*i])),why:'The package accelerates downwards at g, so it falls further in each time interval: the vertical gaps grow.'},
        {text:drop([[22,22],[50,32],[72,62],[89,112]]),why:'With no air resistance there is no horizontal force on the package, so it does not slow down horizontally and does not fall behind the plane.'}],
      explain:'Horizontally the package keeps the plane’s velocity, so it stays directly below the plane. Vertically it accelerates at g, falling further in each interval: its path, seen from the ground, is a parabola.'}
  ]);
}

/* ================= 7. EXPLAIN ================= */
quickCheck('explain','Which statement is correct?',[
  {title:'A vector quantity',q:'Which statement fully describes a vector quantity?',
    options:[{text:'It has both magnitude and direction.',correct:true},
      {text:'It has a direction.',why:'That is only half of it: a vector also has a magnitude (size).'},
      {text:'It can have a negative value.',why:'Some scalars can be negative too, such as a temperature in °C. A minus sign on a vector only shows its direction along a line.'},
      {text:'Its unit includes metres.',why:'Energy (J = kg m² s⁻²) and distance (m) are scalars. The unit does not decide it: a vector has magnitude and direction.'}],
    explain:'A vector quantity has magnitude and direction (displacement, velocity, acceleration, force, momentum). A scalar quantity has magnitude only (distance, speed, mass, energy, time).'},
  {title:'A rebound',q:'A ball moving at 6.0 m s⁻¹ hits a wall at right angles and rebounds along the same line at 4.0 m s⁻¹. What is the change in its velocity?',
    options:[{text:'10 m s⁻¹ away from the wall',correct:true},
      {text:'2.0 m s⁻¹ towards the wall',why:'That subtracts the speeds. Velocity is a vector: take away from the wall as positive, then Δv = (+4.0) − (−6.0).'},
      {text:'2.0 m s⁻¹ away from the wall',why:'The ball reverses direction, so its velocity changes from −6.0 m s⁻¹ to +4.0 m s⁻¹ (away from the wall positive): a change of 10 m s⁻¹.'},
      {text:'10 m s⁻¹ towards the wall',why:'The size is right, but the change is final − initial = (+4.0) − (−6.0) = +10 m s⁻¹, which is away from the wall: the direction of the force from the wall.'}],
    explain:'With away from the wall as positive: initial velocity = −6.0 m s⁻¹, final velocity = +4.0 m s⁻¹. Change in velocity = final − initial = 4.0 − (−6.0) = 10 m s⁻¹ away from the wall.'},
  {title:'A projectile',q:'A ball is thrown at an angle above the horizontal. Air resistance is negligible. Which statement about its motion is correct?',
    options:[{text:'The horizontal component of its velocity is the same throughout the flight.',correct:true},
      {text:'Its velocity is zero at its highest point.',why:'Only the vertical component is zero at the top. The horizontal component is still u cos θ, so the ball is still moving.'},
      {text:'Its acceleration is zero at its highest point.',why:'The weight acts all the time, so the acceleration is g downwards, at the top as well.'},
      {text:'The horizontal component of its velocity decreases as it rises.',why:'No horizontal force acts (air resistance is negligible), so the horizontal component does not change.'}],
    explain:'The only force is the weight, which is vertical. So the horizontal component of velocity remains constant throughout the motion, and the vertical component changes at g: it is 0 at the maximum height.'},
  {title:'A multiflash picture',q:'A multiflash photograph of a ball thrown horizontally shows equal horizontal gaps between the images, but vertical gaps that get larger. Which explains this?',
    options:[{text:'No horizontal force acts, so the horizontal velocity is constant; the weight gives a constant downward acceleration, so the vertical velocity increases.',correct:true},
      {text:'The horizontal velocity decreases while the vertical velocity increases, so the speed stays the same.',why:'Equal horizontal gaps in equal times mean the horizontal velocity is constant. The speed increases as the ball falls.'},
      {text:'The weight of the ball increases as it falls, so it speeds up downwards.',why:'The weight (mg) stays the same. A constant force gives a constant acceleration, which makes the vertical velocity increase steadily.'},
      {text:'The vertical acceleration increases as the ball falls.',why:'The vertical acceleration is g all the time. A constant acceleration already makes each vertical gap larger than the one before.'}],
    explain:'The flashes are at equal time intervals. Horizontally: no force, constant velocity, equal gaps. Vertically: constant acceleration g, so the velocity increases and each gap is larger than the last.'},
  {title:'Dropped and thrown',q:'At the same moment, one ball is dropped from rest and another is thrown horizontally from the same height. Air resistance is negligible. Which statement is correct?',
    options:[{text:'They reach the ground at the same time, because their vertical motions are the same.',correct:true},
      {text:'The thrown ball lands later, because it travels further.',why:'The horizontal motion does not affect the vertical motion. Both start with zero vertical velocity and accelerate at g, so both fall for the same time.'},
      {text:'The thrown ball lands first, because it is moving faster.',why:'Its extra velocity is horizontal, so it does not help it fall: the time to fall depends only on the vertical motion.'},
      {text:'The dropped ball lands first, because all of its velocity is downwards.',why:'Both start with zero vertical velocity, and both accelerate downwards at g. Their vertical velocities stay equal all the way down.'}],
    explain:'Horizontal and vertical motion are independent. Vertically both balls start from rest and accelerate at g, so they fall the same height in the same time; the thrown ball also moves sideways at a constant velocity.'}
]);
