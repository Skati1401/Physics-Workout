/* ================= Motion (TODO 6l, 16 Dec 2026): IAL 1–3, in the IAL/IB format =================
   Built by tools/motion-ial/build.py into motion-ial.html (LV 'ial'). Edit the source, never the built page. IAL only: IB A.1
   is not in Alex's IB order (tools/handoffs/ial-workouts.md, Unit 1), so there is no IB twin.
   Format (tools/handoffs/ial-workouts.md, Alex 6 Dec 2026): a tab per animation (nothing under the frame), Calculations (one
   question on screen per equation, Next question cycles through its kinds), then three multiple-choice tabs.
   Frame: motion-graphs.html at level=ial (displacement, velocity and acceleration against time, with its Questions mode). The
   handoff also named ramp-motion.html, but that page is IGCSE only and is core practical 1.5's animation; the IAL free-fall
   animation is core practical 1's (5h). A workout never frames a practical's animation, so neither is framed, and there is no
   practical link until free-fall-practical.html is built (5h): add it then as a tab-cp link.
   Which three MC kinds: counted in the IAL Past Paper Index (16 Dec 2026; 114 MCQs on spec 1–3 across WPH11, WPH01, 6PH01,
   8PH0/01 and 9PH0/01): choose the matching graph, about 43 (Pick the Graph); a value from a graph's gradient or area, about 17
   (Read the Graph); which quantity a gradient or area gives, how to describe the motion, free fall, about 17 (Explain). Choose
   the expression (about 13) and the plain suvat number questions (about 18) are covered by Calculations. The car journeys
   (one graph given, pick another) are left to motion-graphs.html's own Questions, so Pick the Graph here is free fall, bouncing,
   terminal velocity and a changing acceleration.
   Question kinds modelled on (scenario, numbers and wording changed; nothing copied; R = reserved, for the kind only):
   Pick the Graph: 6PH01 Jun 2010 Q6, 9PH0/01 Specimen Q4 (v–t of a ball thrown up and caught); 6PH01 Jun 2011 Q6, WPH01 Oct
   2018 Q9, 8PH0/01 Jun 2019 Q3, 9PH0/01 Nov 2021 Q3 (v–t of a dropped ball that bounces); WPH11 Jan 2021 Q3 R, Oct 2022 Q4 R,
   9PH0/01 Jun 2023 Q10 R (a–t to v–t); WPH01 Jun 2019 Q10, 8PH0/01 Jun 2023 Q3 R, WPH11 Oct 2023 Q4 R (s–t of a ball reaching
   terminal velocity); WPH11 Jan 2023 Q7 R, WPH11 Oct 2025 A Q8 R (the acceleration of a ball thrown up, at the top too).
   Read the Graph: WPH11 Jun 2022 Q8 R (areas above and below the axis); WPH01 Jan 2014 Q5, Jun 2017 Q5 (gradient of v–t);
   WPH11 Oct 2024 Q3 R, 6PH01 Jun 2014 Q9 (average velocity from s–t); WPH11 Jan 2024 Q10 R, Jan 2025 Q5 R, Jun 2026 Q6 R (area
   under a–t); 6PH01 Jun 2013 Q5, WPH01 Oct 2017 Q15(a) (velocity from the tangent to a curved s–t graph).
   Explain: 8PH0/01 Specimen Q4, Jun 2017 Q2 (the area under a–t); WPH11 Oct 2025 A Q8 R (a ball at its maximum height); WPH01
   Oct 2017 Q15(a) (average and instantaneous velocity); WPH11 Jun 2024 Q2 R (a curved v–t graph, decreasing acceleration);
   6PH01 Jun 2016 Q4 (hollow and solid spheres in a vacuum); 6PH01 Jun 2010 Q1, Jan 2011 Q1 (what a gradient or area gives).
   Calculations: 6PH01 Jan 2010 Q3, WPH01 Jun 2018 Q4, WPH01 Specimen Q16(a)(i) (v = u + at, km h⁻¹); WPH01 Jun 2015 Q18(e),
   8PH0/01 Specimen Q15(a) (time and speed of a vertical throw); WPH01 Jan 2015 Q2, Jan 2016 Q3, WPH11 Jan 2022 Q5 R (s = ½at²
   from rest); WPH01 Jan 2019 Q4 (u and a with signs); 6PH01 Jan 2011 Q7, WPH11 Jan 2021 Q1 R, Jun 2023 Q7 R (v² = u² + 2as).
   The fixed card: WPH01 Oct 2016 Q18(a)–(b), 8PH0/01 Nov 2021 Q11 (a tangent to a curved v–t graph, then the area by counting
   squares).
   Feedback worded from the mark schemes: WPH01 Oct 2017 Q15 ("20 m s⁻¹ is the average velocity", "tangent drawn onto graph",
   "the acceleration is decreasing"); WPH01 Oct 2016 Q18 ("use of area under the graph", "counting squares", "gradient of
   tangent"); 8PH0/01 Nov 2021 Q11 ("tangent drawn", "gradient of tangent determined", "displacement = area under line");
   motion-graphs.html's notes (gradient represents velocity, area below the axis negative).
   Symbols as on the IAL formula sheet: s, u, v, a, t; s = [(u + v)/2]t, v = u + at, s = ut + ½at², v² = u² + 2as; g = 9.81 m s⁻². */
const LV='%%LV%%';
const LQ='level=ial';
const G=9.81;

/* ---- numbers: s significant figures, written out, or in standard form ---- */
const mo_r=(x,s)=>+(x*(1+1e-12)).toPrecision(s||3);
const mo_f=(x,s)=>{s=s||3;const v=mo_r(x,s);if(v===0)return '0';const e=Math.floor(Math.log10(Math.abs(v))+1e-9);
  const t=v.toFixed(Math.max(0,s-1-e)),q=t.split('.');if(q[0].length>4)q[0]=q[0].replace(/\B(?=(\d{3})+(?!\d))/g,' ');return q.join('.');};
const f4=x=>mo_f(x,4),f3=x=>mo_f(x,3);

/* ---- small sketch graphs for Pick the Graph (no numbers, as in the papers) ----
   segs: a list of lines, each a list of [u, y] with u from 0 to 1 along the time axis; y from 0 to 1, or from −1 to 1 with
   mid (the time axis across the middle). A vertical step (a bounce) is two points with the same u. */
const skPath=(pts,mid)=>pts.map((p,i)=>(i?'L':'M')+(18+p[0]*124).toFixed(1)+','+(mid?41-30*p[1]:70-58*p[1]).toFixed(1)).join('');
const skF=(f,a,b)=>{const o=[];for(let i=0;i<=60;i++){const u=(a||0)+((b===undefined?1:b)-(a||0))*i/60;o.push([u,f(u)]);}return o;};
const skP=(segs,lab,mid,cls)=>'<svg class="'+(cls||'sk')+'" viewBox="0,0,150,82" aria-hidden="true"><path d="M16,4V'+(mid?78:76)+'M16,'+(mid?41:70)+'H146" fill="none" stroke="currentColor" stroke-width="1.5"/>'+
  segs.map(s=>'<path d="'+skPath(s,mid)+'" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>').join('')+
  '<text x="3" y="11" class="sk-t">'+lab+'</text><text x="139" y="'+(mid?53:80)+'" class="sk-t">t</text></svg>';
// Pick the Graph sketches are drawn 150 wide; skTall() stretches each one taller (SK_TALL times) without stretching its text or
// lines (copied from tools/shm/content.js)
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

/* ---- graphs with numbers for Read the Graph and the fixed card: mgraph() with a real minus sign on the ticks, an optional
   dashed tangent and marked points ---- */
function mGraph(o,marks){
  const base=Object.assign({W:440,H:250,pl:58,pb:46},o);
  const g0=mgraph(base);let ex='';
  (marks||[]).forEach(m=>{const cx=g0.gx(m.x),cy=g0.gy(m.y);
    ex+='<circle cx="'+cx.toFixed(1)+'" cy="'+cy.toFixed(1)+'" r="4.5" fill="var(--accent)"/>'+(m.L?'<text class="g-lab2" x="'+(cx+(m.dx||0)).toFixed(1)+'" y="'+(cy+(m.dy||-11)).toFixed(1)+'" text-anchor="'+(m.a||'middle')+'">'+m.L+'</text>':'');});
  if(o.tangent){const t=o.tangent;ex+='<line x1="'+g0.gx(t[0][0]).toFixed(1)+'" y1="'+g0.gy(t[0][1]).toFixed(1)+'" x2="'+g0.gx(t[1][0]).toFixed(1)+'" y2="'+g0.gy(t[1][1]).toFixed(1)+'" stroke="var(--ink)" stroke-width="2" stroke-dasharray="7 5"/>';}
  const g=mgraph(Object.assign({},base,{extra:ex}));
  return '<span class="qc-graph">'+g.svg.replace(/>-(\d)/g,'>−$1')+'</span>';
}

/* ================= 1. MOTION GRAPHS (frame: motion-graphs.html at level=ial) ================= */
exploreFrameQ('motion','Displacement, velocity and acceleration against time',
  'A car on a straight road that runs from −100 m to +100 m, with its displacement–time, velocity–time and acceleration–time graphs drawn as it moves. Press <b>Go</b>, then change the target velocity while the car is moving: a negative velocity means it is moving backwards, so the graphs can go below the time axis. The car speeds up or slows down at 2 m s⁻². Watch how the three graphs fit together: the velocity is the gradient of the displacement–time graph, the acceleration is the gradient of the velocity–time graph, the displacement is the area under the velocity–time graph (below the axis counts as negative), and the change in velocity is the area under the acceleration–time graph. When you are ready, press <b>Questions</b>: you are given one graph of a journey and choose which sketch is another of its graphs, then Go drives the journey.',
  'animations/motion-graphs.html',LQ,'Motion graphs animation: a car on a road with its displacement–time, velocity–time and acceleration–time graphs','motion graphs');

/* ================= 2. CALCULATIONS: every equation, one question on screen, Next question cycles its kinds ================= */
// v = u + at. The first kind rearranges it for a or t; the second needs km h⁻¹ changed to m s⁻¹, or is a vertical throw (v = 0
// at the top, a = −g).
const va_q1=rnd=>{
  if(rnd()<0.6){const P=calcPick(rnd,[
      ['A sprinter starts from rest and reaches a velocity of 9.6 m s⁻¹ in 2.4 s. Her average acceleration is',0,9.6,2.4,'acceleration'],
      ['A delivery drone climbing vertically speeds up from 1.5 m s⁻¹ to 6.3 m s⁻¹ in 3.2 s. Its acceleration is',1.5,6.3,3.2,'acceleration'],
      ['A train speeds up from 12 m s⁻¹ to 28 m s⁻¹ in 40 s. Its acceleration is',12,28,40,'acceleration'],
      ['A car slows down from 24 m s⁻¹ to 9.0 m s⁻¹ in 5.0 s. Its deceleration is',24,9.0,5.0,'deceleration'],
      ['A Mars rover’s parachute slows it from 95 m s⁻¹ to 60 m s⁻¹ in 14 s. Its deceleration is',95,60,14,'deceleration']]);
    const u=P[1],v=P[2],t=P[3],a=(v-u)/t,ans=mo_r(Math.abs(a));
    return {q:P[0],unit:'m s⁻²',answer:ans,
      hints:P[4]==='deceleration'?['The velocity falls, so a comes out negative. The deceleration is the size of that negative acceleration.']:[],
      working:'u = '+f3(u)+' m s⁻¹<br>v = '+f3(v)+' m s⁻¹<br>t = '+f3(t)+' s<br>a = ?||v = u + at<br>'+f3(v)+' = '+f3(u)+' + a × '+f3(t)+'<br>a = [['+f3(v)+' − '+f3(u)+'|'+f3(t)+']]<br>a = '+(a<0?'−':'')+f3(Math.abs(a))+' m s⁻²'+(P[4]==='deceleration'?'<br>deceleration = '+f3(ans)+' m s⁻²':'')};}
  const P=calcPick(rnd,[['A rocket sled starts from rest and accelerates uniformly at 45 m s⁻². The time it takes to reach 270 m s⁻¹ is',0,270,45],
    ['A lift starts from rest and accelerates uniformly at 1.2 m s⁻². The time it takes to reach 3.0 m s⁻¹ is',0,3.0,1.2],
    ['A cyclist travelling at 4.0 m s⁻¹ accelerates uniformly at 0.80 m s⁻². The time she takes to reach 10.0 m s⁻¹ is',4.0,10.0,0.80]]);
  const u=P[1],v=P[2],a=P[3],t=mo_r((v-u)/a);
  return {q:P[0],unit:'s',answer:t,
    working:'u = '+f3(u)+' m s⁻¹<br>v = '+f3(v)+' m s⁻¹<br>a = '+f3(a)+' m s⁻²<br>t = ?||v = u + at<br>'+f3(v)+' = '+f3(u)+' + '+f3(a)+' × t<br>t = [['+f3(v)+' − '+f3(u)+'|'+f3(a)+']]<br>t = '+f3(t)+' s'};};
const va_q2=rnd=>{
  if(rnd()<0.5){const P=calcPick(rnd,[['An electric car accelerates uniformly from rest to 100 km h⁻¹ in 3.2 s. Its acceleration is',0,100,3.2,0],
      ['A high-speed train accelerates uniformly from rest to 180 km h⁻¹ in 75 s. Its acceleration is',0,180,75,0],
      ['A racing car brakes from 216 km h⁻¹ to 72 km h⁻¹ in 2.5 s. Its deceleration is',216,72,2.5,1]]);
    const U=P[1]/3.6,V=P[2]/3.6,t=P[3],a=(V-U)/t,ans=mo_r(Math.abs(a));
    return {q:P[0],unit:'m s⁻²',answer:ans,
      hints:['Change km h⁻¹ into m s⁻¹ first: 1 km h⁻¹ = [[1000 m|3600 s]], so divide by 3.6.'],
      working:(P[1]?'u = '+P[1]+' km h⁻¹ = [['+P[1]+' × 1000|3600]] = '+f4(U)+' m s⁻¹':'u = 0')+'<br>v = '+P[2]+' km h⁻¹ = [['+P[2]+' × 1000|3600]] = '+f4(V)+' m s⁻¹<br>t = '+f3(t)+' s<br>a = ?||v = u + at<br>a = [[v − u|t]]<br>a = [['+f4(V)+' − '+f4(U)+'|'+f3(t)+']]<br>a = '+(a<0?'−':'')+f3(Math.abs(a))+' m s⁻²'+(P[4]?'<br>deceleration = '+f3(ans)+' m s⁻²':'')};}
  const P=calcPick(rnd,[['A ball is thrown vertically upwards at 14.7 m s⁻¹. The time it takes to reach its maximum height is',14.7,G,''],
    ['A basketball player jumps vertically, leaving the ground at 3.4 m s⁻¹. The time he takes to reach the top of his jump is',3.4,G,''],
    ['On Mars, where g = 3.71 m s⁻², a rover’s arm flicks a pebble vertically upwards at 6.0 m s⁻¹. The time the pebble takes to reach its maximum height is',6.0,3.71,'Mars']]);
  const u=P[1],g=P[2],t=mo_r(u/g);
  return {q:P[0],unit:'s',answer:t,
    hints:['Take upwards as positive. At the maximum height v = 0, and the acceleration is −'+(P[3]?'3.71':'9.81')+' m s⁻² all the way up.'],
    working:'u = +'+f3(u)+' m s⁻¹<br>v = 0 (at the top)<br>a = −'+(P[3]?'3.71':'9.81')+' m s⁻²<br>t = ?||v = u + at<br>0 = '+f3(u)+' − '+(P[3]?'3.71':'9.81')+' × t<br>t = [['+f3(u)+'|'+(P[3]?'3.71':'9.81')+']]<br>t = '+f3(t)+' s'};};

// s = [(u + v)/2]t. The first kind finds s; the second rearranges for t or u.
const sa_q1=rnd=>{const P=calcPick(rnd,[['A lorry slows down uniformly from 22 m s⁻¹ to 8.0 m s⁻¹ in 6.0 s. The distance it travels in this time is',22,8.0,6.0],
    ['A drone speeds up uniformly from 2.0 m s⁻¹ to 14 m s⁻¹ in 5.0 s. The distance it travels in this time is',2.0,14,5.0],
    ['A sprinter starts from rest and reaches 10.5 m s⁻¹ in 4.2 s, accelerating uniformly. The distance she runs in this time is',0,10.5,4.2],
    ['A deep-sea submersible slows uniformly from 1.6 m s⁻¹ to rest in 25 s as it reaches the sea bed. The distance it moves in this time is',1.6,0,25]]);
  const u=P[1],v=P[2],t=P[3],s=mo_r((u+v)/2*t);
  return {q:P[0],unit:'m',answer:s,
    working:'u = '+f3(u)+' m s⁻¹<br>v = '+f3(v)+' m s⁻¹<br>t = '+f3(t)+' s<br>s = ?||s = [[u + v|2]] × t<br>s = [['+f3(u)+' + '+f3(v)+'|2]] × '+f3(t)+'<br>s = '+f3(s)+' m'};};
const sa_q2=rnd=>{
  if(rnd()<0.5){const P=calcPick(rnd,[['An aircraft lands at 72 m s⁻¹ and slows uniformly to rest in a distance of 1.2 km. The time it takes to stop is',72,0,1200],
      ['A car travelling at 31 m s⁻¹ brakes uniformly to 13 m s⁻¹ over a distance of 110 m. The time this takes is',31,13,110]]);
    const u=P[1],v=P[2],s=P[3],t=mo_r(2*s/(u+v));
    return {q:P[0],unit:'s',answer:t,hints:s>=1000?['Change km into m first.']:[],
      working:'u = '+f3(u)+' m s⁻¹<br>v = '+f3(v)+' m s⁻¹<br>s = '+mo_f(s,4)+' m<br>t = ?||s = [[u + v|2]] × t<br>t = [[2s|u + v]]<br>t = [[2 × '+mo_f(s,4)+'|'+f3(u)+' + '+f3(v)+']]<br>t = '+f3(t)+' s'};}
  const P=calcPick(rnd,[['A cyclist speeds up uniformly and travels 60 m in 8.0 s, reaching 9.0 m s⁻¹ at the end. Her velocity at the start was',60,8.0,9.0],
    ['A bobsleigh speeds up uniformly and covers 120 m in 5.0 s, reaching 30 m s⁻¹ at the end. Its velocity at the start was',120,5.0,30]]);
  const s=P[1],t=P[2],v=P[3],u=mo_r(2*s/t-v);
  return {q:P[0],unit:'m s⁻¹',answer:u,
    hints:['Rearrange s = [[u + v|2]] × t: first u + v = [[2s|t]].'],
    working:'s = '+f3(s)+' m<br>t = '+f3(t)+' s<br>v = '+f3(v)+' m s⁻¹<br>u = ?||s = [[u + v|2]] × t<br>u + v = [[2s|t]] = [[2 × '+f3(s)+'|'+f3(t)+']] = '+f3(2*s/t)+' m s⁻¹<br>u = '+f3(2*s/t)+' − '+f3(v)+'<br>u = '+f3(u)+' m s⁻¹'};};

// s = ut + ½at². The first kind starts from rest (a drop, or a from s and t); the second has u as well (a sled, a throw up).
const su_q1=rnd=>{
  if(rnd()<0.6){const P=calcPick(rnd,[['A stone is dropped from rest down a well and hits the water 2.4 s later. Ignoring air resistance, the depth of the water below the top of the well is',2.4,G,''],
      ['A drone hovering above a field drops a parcel from rest. The parcel hits the ground 1.8 s later. Ignoring air resistance, the height of the drone is',1.8,G,''],
      ['A bungee jumper falls freely from rest for 2.2 s before the cord starts to stretch. The distance she falls in this time is',2.2,G,''],
      ['An astronaut on the Moon, where g = 1.62 m s⁻², drops a hammer from rest. It reaches the ground 1.1 s later. The height it fell from is',1.1,1.62,'Moon']]);
    const t=P[1],g=P[2],s=mo_r(0.5*g*t*t),gs=P[3]?'1.62':'9.81';
    return {q:P[0],unit:'m',answer:s,hints:['Dropped from rest: u = 0, and a = g = '+gs+' m s⁻².'],
      working:'u = 0<br>a = '+gs+' m s⁻²<br>t = '+f3(t)+' s<br>s = ?||s = ut + ½at²<br>s = 0 + ½ × '+gs+' × '+f3(t)+'²<br>s = '+f3(s)+' m'};}
  const P=calcPick(rnd,[['A trolley is released from rest at the top of a ramp and travels 1.20 m down it in 1.6 s. Its acceleration is',1.20,1.6],
    ['A ball bearing is released from rest and falls 0.800 m in 0.405 s. The acceleration of free fall found from these readings is',0.800,0.405],
    ['A space probe starts from rest and, firing its engine, travels 450 m in 30 s with uniform acceleration. Its acceleration is',450,30]]);
  const s=P[1],t=P[2],a=mo_r(2*s/(t*t));
  return {q:P[0],unit:'m s⁻²',answer:a,hints:['From rest u = 0, so s = ½at². Rearrange for a.'],
    working:'u = 0<br>s = '+f3(s)+' m<br>t = '+f3(t)+' s<br>a = ?||s = ut + ½at²<br>s = ½at²<br>a = [[2s|t²]]<br>a = [[2 × '+f3(s)+'|'+f3(t)+'²]]<br>a = '+f3(a)+' m s⁻²'};};
const su_q2=rnd=>{
  if(rnd()<0.5){const P=calcPick(rnd,[['A rocket sled moving at 60 m s⁻¹ accelerates uniformly at 25 m s⁻² for 4.0 s. The distance it travels in this time is',60,25,4.0],
      ['A car moving at 12 m s⁻¹ accelerates uniformly at 1.5 m s⁻² for 6.0 s. The distance it travels in this time is',12,1.5,6.0],
      ['A train moving at 30 m s⁻¹ slows down with a uniform deceleration of 0.40 m s⁻² for 20 s. The distance it travels in this time is',30,-0.40,20]]);
    const u=P[1],a=P[2],t=P[3],s=mo_r(u*t+0.5*a*t*t);
    return {q:P[0],unit:'m',answer:s,hints:a<0?['A deceleration means the acceleration is negative: a = '+f3(a).replace('-','−')+' m s⁻².']:[],
      working:'u = '+f3(u)+' m s⁻¹<br>a = '+f3(a).replace('-','−')+' m s⁻²<br>t = '+f3(t)+' s<br>s = ?||s = ut + ½at²<br>s = '+f3(u)+' × '+f3(t)+' + ½ × '+(a<0?'(−'+f3(-a)+')':f3(a))+' × '+f3(t)+'²<br>s = '+f3(s)+' m'};}
  const P=calcPick(rnd,[['A ball is thrown vertically upwards at 12.0 m s⁻¹. Its height above the point where it was released, 0.80 s later, is',12.0,0.80],
    ['A football is kicked vertically upwards at 15.0 m s⁻¹. Its height above the point where it was kicked, 1.2 s later, is',15.0,1.2],
    ['A model rocket’s motor cuts out when it is moving vertically upwards at 20.0 m s⁻¹. How much higher is it 1.5 s later?',20.0,1.5]]);
  const u=P[1],t=P[2],s=mo_r(u*t-0.5*G*t*t);
  return {q:P[0],unit:'m',answer:s,hints:['Take upwards as positive: u is positive and a = −9.81 m s⁻², all the way up and down.'],
    working:'u = +'+f3(u)+' m s⁻¹<br>a = −9.81 m s⁻²<br>t = '+f3(t)+' s<br>s = ?||s = ut + ½at²<br>s = '+f3(u)+' × '+f3(t)+' + ½ × (−9.81) × '+f3(t)+'²<br>s = '+f4(u*t)+' − '+f4(0.5*G*t*t)+'<br>s = '+f3(s)+' m'};};

// v² = u² + 2as. The first kind finds v (a fall, or a car speeding up); the second rearranges for a (braking) or u (a jump, a throw).
const vs_q1=rnd=>{
  if(rnd()<0.6){const h=calcPick(rnd,[1.8,5.0,12.0,35.0,0.60]),who={1.8:'A ball is dropped from rest from a height of 1.8 m',5.0:'A diver steps off a 5.0 m board',12.0:'A camera falls from rest from a drone 12.0 m above the ground',35.0:'A stone is dropped from rest from the top of a 35.0 m cliff',0.60:'A ball bearing is released from rest 0.60 m above a trapdoor'}[h],v=mo_r(Math.sqrt(2*G*h));
    return {q:who+'. Ignoring air resistance, the speed just before it '+(h===5.0?'reaches the water':h===0.60?'reaches the trapdoor':'hits the ground')+' is',unit:'m s⁻¹',answer:v,
      hints:['u = 0 and a = g = 9.81 m s⁻²; s is the height it falls.'],
      working:'u = 0<br>a = 9.81 m s⁻²<br>s = '+f3(h)+' m<br>v = ?||v² = u² + 2as<br>v² = 0 + 2 × 9.81 × '+f3(h)+'<br>v² = '+f4(2*G*h)+' m² s⁻²<br>v = '+f3(v)+' m s⁻¹'};}
  const P=calcPick(rnd,[['A car travelling at 8.0 m s⁻¹ accelerates uniformly at 2.5 m s⁻² over a distance of 50 m. Its final speed is',8.0,2.5,50],
    ['A rocket sled moving at 40 m s⁻¹ accelerates uniformly at 30 m s⁻² over 200 m. Its final speed is',40,30,200]]);
  const u=P[1],a=P[2],s=P[3],v=mo_r(Math.sqrt(u*u+2*a*s));
  return {q:P[0],unit:'m s⁻¹',answer:v,
    working:'u = '+f3(u)+' m s⁻¹<br>a = '+f3(a)+' m s⁻²<br>s = '+f3(s)+' m<br>v = ?||v² = u² + 2as<br>v² = '+f3(u)+'² + 2 × '+f3(a)+' × '+f3(s)+'<br>v² = '+f4(u*u+2*a*s)+' m² s⁻²<br>v = '+f3(v)+' m s⁻¹'};};
const vs_q2=rnd=>{
  if(rnd()<0.5){const P=calcPick(rnd,[['A car travelling at 25 m s⁻¹ brakes and stops in a distance of 32 m. Its deceleration is',25,32],
      ['A train travelling at 45 m s⁻¹ brakes uniformly and stops in 1.5 km. Its deceleration is',45,1500],
      ['A drone flying at 18 m s⁻¹ is slowed uniformly to rest in 27 m. Its deceleration is',18,27]]);
    const u=P[1],s=P[2],a=mo_r(u*u/(2*s));
    return {q:P[0],unit:'m s⁻²',answer:a,hints:['It stops, so v = 0. The acceleration comes out negative; the deceleration is its size.'].concat(s>=1000?['Change km into m first.']:[]),
      working:'u = '+f3(u)+' m s⁻¹<br>v = 0<br>s = '+mo_f(s,4)+' m<br>a = ?||v² = u² + 2as<br>0 = '+f3(u)+'² + 2 × a × '+mo_f(s,4)+'<br>a = −[['+f3(u)+'²|2 × '+mo_f(s,4)+']]<br>a = −'+f3(a)+' m s⁻²<br>deceleration = '+f3(a)+' m s⁻²'};}
  const P=calcPick(rnd,[['An athlete jumps vertically. Her centre of mass rises 0.55 m after her feet leave the ground. Her speed as she leaves the ground is',0.55,'u'],
    ['A flea jumps vertically and rises 0.20 m. Ignoring air resistance, its speed as it leaves the ground is',0.20,'u'],
    ['A ball is thrown vertically upwards at 8.5 m s⁻¹. Ignoring air resistance, the maximum height it rises above the point of release is',8.5,'h']]);
  if(P[2]==='h'){const u=P[1],h=mo_r(u*u/(2*G));
    return {q:P[0],unit:'m',answer:h,hints:['Take upwards as positive. At the top v = 0, and a = −9.81 m s⁻².'],
      working:'u = +'+f3(u)+' m s⁻¹<br>v = 0 (at the top)<br>a = −9.81 m s⁻²<br>s = ?||v² = u² + 2as<br>0 = '+f3(u)+'² + 2 × (−9.81) × s<br>s = [['+f3(u)+'²|2 × 9.81]]<br>s = '+f3(h)+' m'};}
  const h=P[1],u=mo_r(Math.sqrt(2*G*h));
  return {q:P[0],unit:'m s⁻¹',answer:u,hints:['Take upwards as positive. At the top v = 0, and a = −9.81 m s⁻². Find u.'],
    working:'v = 0 (at the top)<br>a = −9.81 m s⁻²<br>s = '+f3(h)+' m<br>u = ?||v² = u² + 2as<br>0 = u² + 2 × (−9.81) × '+f3(h)+'<br>u² = 2 × 9.81 × '+f3(h)+' = '+f4(2*G*h)+' m² s⁻²<br>u = '+f3(u)+' m s⁻¹'};};

// The fixed card: a car's curved velocity–time graph, v = 30(1 − e^(−t/6)). The tangent at t = 6.0 s is drawn: it passes through
// (0, 7.9) and (12, 30.0), gradient 1.84 m s⁻². The area from 0 to 12 s is 204 m (squares of 2 s × 5 m s⁻¹ = 10 m).
const CV=t=>30*(1-Math.exp(-t/6));
const cvFig=mGraph({xMin:0,xMax:14,yMin:0,yMax:35,W:520,H:330,pts:skF(u=>CV(u*14)).map(p=>[p[0]*14,p[1]]),
  xTicks:[0,2,4,6,8,10,12,14],yTicks:[0,5,10,15,20,25,30,35],xLabel:'t / s',yLabel:'v / m s⁻¹',
  tangent:[[0,CV(6)-6*5*Math.exp(-1)],[12,CV(6)+6*5*Math.exp(-1)]],
  label:'Graph of velocity against time for a car starting from rest: a curve that rises steeply at first and then less steeply, reaching about 27 metres per second at 14 seconds. A dashed tangent touches the curve at 6 seconds, passing through 7.9 metres per second at 0 seconds and 30 metres per second at 12 seconds.'},
  [{x:6,y:CV(6),L:'P',dx:-12,dy:-8}]);

{
  $('#panel-calc .acts').insertAdjacentHTML('beforebegin','<p class="consts"><b>Data:</b> g = 9.81 m s⁻². Ignore air resistance unless the question says otherwise.<br>Give answers to 3 s.f.</p>');
  calcAct('calc','Velocity and time','',Object.assign([calcFix(va_q1,1)],{cycle:[va_q1,va_q2]}),null,'v = u + at');
  calcAct('calc','Average velocity','',Object.assign([calcFix(sa_q1,2)],{cycle:[sa_q1,sa_q2]}),null,'s = [[u + v|2]] × t');
  calcAct('calc','Displacement and time','',Object.assign([calcFix(su_q1,3)],{cycle:[su_q1,su_q2]}),null,'s = ut + ½at²');
  calcAct('calc','Velocity and displacement','',Object.assign([calcFix(vs_q1,4)],{cycle:[vs_q1,vs_q2]}),null,'v² = u² + 2as');
  for(let i=2;i>0;i--)pairActs('calc',0,1);   // each pair leaves the next two cards first; the graph card below is full width
  calcAct('calc','A curved velocity–time graph','An electric car starts from rest on a straight road. The graph shows its velocity v against time t. The tangent to the curve at P, where t = 6.0 s, has been drawn.',[
    {q:'Use the tangent to find the acceleration of the car at t = 6.0 s.',unit:'m s⁻²',answer:1.84,tol:0.12,
      hints:['The acceleration is the gradient of the velocity–time graph. On a curve, that is the gradient of the tangent.','Read two points far apart on the tangent, not on the curve: for example where it crosses t = 0 and t = 12 s.'],
      working:'acceleration = gradient of the tangent at P<br>two points on the tangent: (0, 7.9) and (12.0, 30.0)||gradient = [[Δv|Δt]]<br>gradient = [[30.0 − 7.9|12.0 − 0]]<br>a = 1.84 m s⁻² (1.72 to 1.96 is fine)'},
    {q:'Estimate the displacement of the car in the first 12 s.',unit:'m',answer:204,tol:12,
      hints:['The displacement is the area under the velocity–time graph, from t = 0 to t = 12 s.','Count the squares under the curve: each square is 2 s × 5 m s⁻¹ = 10 m. Count a square that is half or more under the curve as one, and leave out the rest. (Or split the area into a triangle and rectangles.)'],
      working:'displacement = area under the graph from 0 to 12 s<br>1 square = 2 s × 5 m s⁻¹ = 10 m||about 20 squares under the curve (the part squares add up to about 20.4)<br>s = 20.4 × 10 m<br>s ≈ 204 m (192 to 216 m is fine)'}
  ],cvFig);
}

/* ================= 3. PICK THE GRAPH (MC: graph options) ================= */
sketchQs('pickgraph');
quickCheck('pickgraph','Pick the graph',[
  {title:'Thrown up and caught',q:'A ball is thrown vertically upwards and caught at the height it was thrown from. Air resistance is negligible, and upwards is positive. Which graph shows its velocity v against time t?',
    options:[{text:skP([[[0,0.85],[1,-0.85]]],'v',1),correct:true},
      {text:skP([[[0,0.85],[0.5,0],[1,0.85]]],'v',1),why:'That is the speed. On the way down the ball moves downwards, so its velocity is negative: the line carries on below the axis.'},
      {text:skP([[[0,-0.85],[1,0.85]]],'v',1),why:'The ball starts moving upwards, so its velocity starts positive. The gradient is the acceleration, −g, so the line slopes down.'},
      {text:skP([skF(u=>{const x=1-2*u;return 0.85*Math.sign(x)*Math.pow(Math.abs(x),2.2);})],'v',1),why:'The line flattens at the top, which would mean zero acceleration there. The acceleration is g all the time, so the gradient never changes.'}],
    explain:'The only force is its weight, so the acceleration is −g throughout: a straight line with a constant negative gradient. The velocity falls from +u to zero at the top, then becomes negative as the ball falls back down, reaching −u when it is caught.'},
  {title:'Dropped and bouncing',q:'A ball is dropped from rest onto a hard floor. It bounces back up to a lower height. Upwards is positive. Which graph shows its velocity v against time t, from release until it reaches the top of its first bounce?',
    options:[{text:skP([[[0,0],[0.45,-0.9],[0.45,0.72],[0.81,0]]],'v',1),correct:true},
      {text:skP([[[0,0],[0.45,0.9],[0.45,0.72],[0.81,0]]],'v',1),why:'That is the speed. Falling, the ball moves downwards, so its velocity is negative; after the bounce it moves upwards, so its velocity is positive.'},
      {text:skP([[[0,0],[0.45,-0.9],[0.45,0.9],[0.9,0]]],'v',1),why:'This ball leaves the floor as fast as it hit it, so it would rise to the same height. It bounces to a lower height, so it leaves the floor more slowly.'},
      {text:skP([[[0,0],[0.45,-0.9],[0.45,0.72],[1,0.32]]],'v',1),why:'The gradient after the bounce should be the same as before it: the acceleration is g both falling and rising.'}],
    explain:'Falling: the velocity becomes more negative at a constant rate (gradient −g). At the bounce the velocity changes direction almost at once, to a smaller positive value. Rising: it falls to zero at the top, with the same gradient −g.'},
  {title:'From an acceleration–time graph',ctx:'A car starts from rest. Its acceleration–time graph is:'+skP([[[0,0],[1,0.85]]],'a',0,'sk sk-in'),q:'Which graph shows its velocity v against time t?',
    options:[{text:skP([skF(u=>0.9*u*u)],'v'),correct:true},
      {text:skP([[[0,0],[1,0.9]]],'v'),why:'A straight line has a constant gradient, so a constant acceleration. Here the acceleration increases, so the velocity–time graph gets steeper.'},
      {text:skP([skF(u=>0.9*(1-(1-u)*(1-u)))],'v'),why:'This curve gets less steep, so its acceleration decreases. The acceleration here increases.'},
      {text:skP([[[0,0.6],[1,0.6]]],'v'),why:'A horizontal line means a constant velocity: zero acceleration. The car starts from rest and its acceleration is not zero.'}],
    explain:'The gradient of the velocity–time graph is the acceleration. The acceleration starts at zero and increases, so the graph starts flat and gets steeper. (The area under the acceleration–time graph, the change in velocity, grows as t².)'},
  {title:'Falling to terminal velocity',q:'A steel ball is released from rest in a tall tube of oil. It reaches terminal velocity part of the way down. Downwards is positive. Which graph shows its displacement s against time t?',
    options:[{text:skP([skF(u=>0.95*(u-0.12*(1-Math.exp(-u/0.12)))/(1-0.12*(1-Math.exp(-1/0.12))))],'s'),correct:true},
      {text:skP([skF(u=>0.95*u*u)],'s'),why:'This keeps getting steeper, so the velocity keeps increasing: no terminal velocity. In oil the drag rises until the velocity is constant.'},
      {text:skP([[[0,0],[1,0.9]]],'s'),why:'A straight line from the start means a constant velocity from the moment of release. It starts from rest, so the graph starts with zero gradient.'},
      {text:skP([skF(u=>0.9*(1-Math.exp(-u/0.22)))],'s'),why:'This curve becomes horizontal, which would mean the ball stops. That is the shape of the velocity–time graph, not the displacement–time graph.'}],
    explain:'The gradient of the displacement–time graph is the velocity. It starts at zero (released from rest), increases while the ball speeds up, then stays constant once it reaches terminal velocity: a curve that becomes a straight line.'},
  {title:'Acceleration of a thrown ball',q:'A ball is thrown vertically upwards and caught at the height it was thrown from. Air resistance is negligible, and upwards is positive. Which graph shows its acceleration a against time t?',
    options:[{text:skP([[[0,-0.7],[1,-0.7]]],'a',1),correct:true},
      {text:skP([[[0,-0.7],[0.47,-0.7],[0.47,0],[0.53,0],[0.53,-0.7],[1,-0.7]]],'a',1),why:'At the top the velocity is zero, but it is still changing: the acceleration is g, downwards, even at the top.'},
      {text:skP([[[0,0.7],[1,0.7]]],'a',1),why:'With upwards positive, the acceleration due to gravity is downwards, so it is negative.'},
      {text:skP([[[0,-0.7],[0.5,-0.7],[0.5,0.7],[1,0.7]]],'a',1),why:'The ball changes direction at the top, but the force on it, its weight, does not: the acceleration stays downwards all the time.'}],
    explain:'The only force on the ball is its weight, so the acceleration is g downwards the whole time, going up, at the top and coming down: a horizontal line at −g (−9.81 m s⁻²).'}
]);

/* ================= 4. READ THE GRAPH (MC: a value from a gradient or an area) ================= */
{
  const R1=mGraph({xMin:0,xMax:16,yMin:-4,yMax:5,pts:[[0,0],[2,4],[6,4],[8,0],[10,-3],[14,-3],[16,0]],xTicks:[0,2,4,6,8,10,12,14,16],yTicks:[-4,-3,-2,-1,0,1,2,3,4,5],
      xLabel:'t / s',yLabel:'v / m s⁻¹',label:'Velocity against time for a drone: up to 4 metres per second between 2 and 6 seconds, back to zero at 8 seconds, then down to minus 3 metres per second between 10 and 14 seconds, back to zero at 16 seconds'}),
    R2=mGraph({xMin:0,xMax:16,yMin:0,yMax:10,pts:[[0,0],[4,8],[12,8],[16,0]],xTicks:[0,2,4,6,8,10,12,14,16],yTicks:[0,2,4,6,8,10],
      xLabel:'t / s',yLabel:'v / m s⁻¹',label:'Velocity against time for a scooter: rising to 8 metres per second at 4 seconds, steady until 12 seconds, then falling to zero at 16 seconds'}),
    R3=mGraph({xMin:0,xMax:45,yMin:0,yMax:120,pts:[[0,0],[20,100],[25,100],[45,40]],xTicks:[0,5,10,15,20,25,30,35,40,45],yTicks:[0,20,40,60,80,100,120],
      xLabel:'t / s',yLabel:'s / m',label:'Displacement against time for a runner: rising to 100 metres at 20 seconds, steady until 25 seconds, then falling to 40 metres at 45 seconds'}),
    R4=mGraph({xMin:0,xMax:8,yMin:0,yMax:7,pts:[[0,6],[8,2]],xTicks:[0,1,2,3,4,5,6,7,8],yTicks:[0,1,2,3,4,5,6,7],
      xLabel:'t / s',yLabel:'a / m s⁻²',label:'Acceleration against time for a car: a straight line falling from 6 metres per second squared at 0 seconds to 2 at 8 seconds'}),
    R5=mGraph({xMin:0,xMax:10,yMin:0,yMax:80,pts:skF(u=>0.75*100*u*u).map(p=>[p[0]*10,p[1]]),xTicks:[0,1,2,3,4,5,6,7,8,9,10],yTicks:[0,10,20,30,40,50,60,70,80],
      tangent:[[3,0],[10,63]],xLabel:'t / s',yLabel:'s / m',label:'Displacement against time for a car starting from rest: a curve getting steeper. A dashed tangent touches it at 6 seconds and 27 metres, passing through 3 seconds and 0 metres and through 10 seconds and 63 metres.'},
      [{x:6,y:27,L:'Q',dx:-12,dy:-6}]);
  quickCheck('readgraph','Read the graph',[
    {title:'Up and down',ctx:'A drone moves vertically. The graph shows its velocity against time; upwards is positive. It starts on the ground.',pre:R1,
      q:'What is the displacement of the drone from its starting point at t = 16 s?',
      options:[{text:'6 m above the start',correct:true},
        {text:'42 m above the start',why:'That adds the two areas, which gives the distance travelled. The area below the axis is a displacement downwards, so it is subtracted.'},
        {text:'24 m above the start',why:'That is the area above the axis only: its greatest height, at t = 8 s. After 8 s the velocity is negative and the drone comes down 18 m.'},
        {text:'0',why:'It would be back at the start only if the two areas were equal. The area above the axis is 24 m, the area below is 18 m.'}],
      explain:'Displacement = area under the velocity–time graph. Above the axis: ½ × 2 × 4 + 4 × 4 + ½ × 2 × 4 = 24 m up. Below the axis: ½ × 2 × 3 + 4 × 3 + ½ × 2 × 3 = 18 m down. Displacement = 24 − 18 = 6 m above the start.'},
    {title:'Slowing down',ctx:'The graph shows the velocity of an electric scooter against time.',pre:R2,
      q:'What is the acceleration of the scooter between t = 12 s and t = 16 s?',
      options:[{text:'−2.0 m s⁻²',correct:true},
        {text:'+2.0 m s⁻²',why:'The velocity decreases, so the gradient is negative: the acceleration is −2.0 m s⁻² (a deceleration of 2.0 m s⁻²).'},
        {text:'−0.50 m s⁻²',why:'That divides by the whole 16 s. The gradient of this part uses only its own change in time, 16 − 12 = 4 s.'},
        {text:'−0.67 m s⁻²',why:'That divides by 12 s, the time at the start of this part. Use the change in time, Δt = 4 s.'}],
      explain:'Acceleration = gradient of the velocity–time graph = [[Δv|Δt]] = [[0 − 8|16 − 12]] = −2.0 m s⁻².'},
    {title:'Out and back',ctx:'A runner runs along a straight track and then turns back. The graph shows her displacement from the start against time.',pre:R3,
      q:'What is her average velocity for the whole 45 s?',
      options:[{text:'0.89 m s⁻¹',correct:true},
        {text:'3.6 m s⁻¹',why:'That is her average speed: the total distance, 100 m + 60 m, divided by the time. Average velocity uses the displacement at the end.'},
        {text:'5.0 m s⁻¹',why:'That is her velocity for the first 20 s only. The average velocity is for the whole 45 s.'},
        {text:'2.2 m s⁻¹',why:'That uses her greatest displacement, 100 m. At 45 s she is only 40 m from the start.'}],
      explain:'Average velocity = [[displacement|time]] = [[40 m|45 s]] = 0.89 m s⁻¹, in the direction she first ran.'},
    {title:'Area under an acceleration–time graph',ctx:'A car starts from rest. The graph shows its acceleration against time for the first 8.0 s.',pre:R4,
      q:'What is the velocity of the car at t = 8.0 s?',
      options:[{text:'32 m s⁻¹',correct:true},
        {text:'2.0 m s⁻¹',why:'That is the acceleration at 8.0 s, read off the graph. The change in velocity is the area under the acceleration–time graph.'},
        {text:'16 m s⁻¹',why:'That is only the triangle above 2 m s⁻². The rectangle under it, 2 × 8 = 16 m s⁻¹, is part of the area too.'},
        {text:'64 m s⁻¹',why:'The area of a trapezium is the mean of the two parallel sides × the width: [[6 + 2|2]] × 8, not (6 + 2) × 8.'}],
      explain:'Change in velocity = area under the acceleration–time graph = [[6.0 + 2.0|2]] × 8.0 = 32 m s⁻¹. It started from rest, so v = 32 m s⁻¹.'},
    {title:'A tangent to a curve',ctx:'The graph shows the displacement of a car against time. The tangent to the curve at Q, t = 6.0 s, has been drawn.',pre:R5,
      q:'What is the velocity of the car at t = 6.0 s?',
      options:[{text:'9.0 m s⁻¹',correct:true},
        {text:'4.5 m s⁻¹',why:'That is [[27 m|6.0 s]], the average velocity over the first 6.0 s. The car is speeding up, so its velocity at 6.0 s is greater: use the gradient of the tangent.'},
        {text:'27 m s⁻¹',why:'27 m is the displacement at 6.0 s, not the velocity. The velocity is the gradient of the tangent.'},
        {text:'6.3 m s⁻¹',why:'That divides 63 m by 10 s. The gradient of the tangent is [[Δs|Δt]], and the tangent starts at t = 3 s, not 0: [[63 − 0|10 − 3]].'}],
      explain:'The velocity at an instant is the gradient of the tangent to the displacement–time graph: [[Δs|Δt]] = [[63 − 0|10 − 3]] = 9.0 m s⁻¹.'}
  ]);
}

/* ================= 5. EXPLAIN ================= */
quickCheck('explain','Which statement is correct?',[
  {title:'Areas and gradients',q:'Which quantity is given by the area under an acceleration–time graph?',
    options:[{text:'The change in velocity',correct:true},
      {text:'The displacement',why:'The displacement is the area under the velocity–time graph. The area under the acceleration–time graph is a × t, which is a change in velocity.'},
      {text:'The distance travelled',why:'a × t has the unit m s⁻² × s = m s⁻¹: a velocity, not a distance.'},
      {text:'The rate of change of acceleration',why:'That would be the gradient of the acceleration–time graph, not the area under it.'}],
    explain:'Area under a–t = change in velocity. Area under v–t = displacement. Gradient of s–t = velocity. Gradient of v–t = acceleration.'},
  {title:'At the top',q:'A ball is thrown vertically upwards. Air resistance is negligible. Which statement is correct when the ball is at its maximum height?',
    options:[{text:'Its velocity is zero and its acceleration is 9.81 m s⁻² downwards.',correct:true},
      {text:'Its velocity is zero and its acceleration is zero.',why:'At that instant it is not moving, but its velocity is changing from upwards to downwards, so it is still accelerating at g.'},
      {text:'Its velocity is 9.81 m s⁻¹ downwards and its acceleration is zero.',why:'At the top the ball is momentarily at rest. Its weight still acts, so it accelerates at g.'},
      {text:'Its velocity is zero and its acceleration is changing from upwards to downwards.',why:'The acceleration is downwards all the time, going up and coming down: the only force is its weight.'}],
    explain:'At the maximum height the velocity is zero for an instant. The only force is the ball’s weight, so the acceleration is g, 9.81 m s⁻² downwards, all the time, at the top as well.'},
  {title:'Average or instantaneous?',ctx:'A car accelerates from rest. Its displacement–time graph is a curve. After 15 s its displacement is 300 m.',q:'A student divides 300 m by 15 s and says that the velocity of the car at 15 s is 20 m s⁻¹. Why is this wrong?',
    options:[{text:'20 m s⁻¹ is the average velocity over the 15 s. The velocity at 15 s is the gradient of the tangent to the curve at 15 s.',correct:true},
      {text:'The velocity is the area under the displacement–time graph, not displacement divided by time.',why:'The area under a displacement–time graph has no useful meaning. The velocity is the gradient, of the tangent at that instant.'},
      {text:'The gradient of a displacement–time graph gives the acceleration, not the velocity.',why:'The gradient of a displacement–time graph is the velocity; the gradient of a velocity–time graph is the acceleration.'},
      {text:'The displacement should be divided by t², because the car is accelerating.',why:'s/t² is not a velocity (its unit is m s⁻²). The velocity at an instant is the gradient of the tangent.'}],
    explain:'The car is accelerating, so its velocity is not constant: 20 m s⁻¹ is the average velocity. The velocity at 15 s is greater; it is found by drawing the tangent at 15 s and finding its gradient.'},
  {title:'A curved velocity–time graph',ctx:'A cyclist’s velocity–time graph rises, but its gradient gets smaller as time goes on.',q:'Which describes her motion?',
    options:[{text:'Her velocity is increasing and her acceleration is decreasing.',correct:true},
      {text:'Her velocity is increasing and her acceleration is increasing.',why:'The gradient of the velocity–time graph is the acceleration. It is getting smaller, so the acceleration is decreasing.'},
      {text:'Her velocity is decreasing and her acceleration is decreasing.',why:'The graph is still rising, so the velocity is still increasing, just more slowly.'},
      {text:'Her velocity is constant and her acceleration is decreasing.',why:'A constant velocity would be a horizontal line. This graph is still rising.'}],
    explain:'The line is rising, so the velocity increases. Its gradient, the acceleration, gets smaller: the rate of change of velocity is decreasing.'},
  {title:'In a vacuum',q:'A hollow ball and a solid ball of the same diameter are released together from rest in a vacuum. Which is the same for both balls at any time as they fall?',
    options:[{text:'Their velocity',correct:true},
      {text:'Their weight',why:'The solid ball has more mass, so a greater weight. In a vacuum both still accelerate at g, so their velocities stay equal.'},
      {text:'Their momentum',why:'Momentum is mv. Their velocities are equal, but the solid ball has more mass, so more momentum.'},
      {text:'Their kinetic energy',why:'½mv²: the same v, but the solid ball has more mass, so more kinetic energy.'}],
    explain:'With no air resistance the only force on each ball is its weight, so both accelerate at g. They start from rest together, so v = gt is the same for both at every instant, and they land together.'},
  {title:'When suvat works',q:'The equations s = ut + ½at², v = u + at and v² = u² + 2as can be used only when',
    options:[{text:'the acceleration is uniform (constant) and in a straight line.',correct:true},
      {text:'the velocity is constant.',why:'They are for uniformly accelerated motion. A constant velocity is the special case a = 0.'},
      {text:'the object starts from rest.',why:'u can have any value: it is in every equation. What must not change is the acceleration.'},
      {text:'there is no resultant force on the object.',why:'With no resultant force there is no acceleration. These equations are for a constant resultant force, so a constant acceleration.'}],
    explain:'The equations of motion are for uniformly accelerated motion in one dimension. Where the acceleration changes (a curved velocity–time graph), use the graph: gradients and areas.'}
]);
