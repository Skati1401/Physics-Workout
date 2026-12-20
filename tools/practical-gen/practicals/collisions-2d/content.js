
/* IAL CP10 Use ICT to analyse collisions between small spheres, e.g. ball bearings on a table top (spec points 83 to 86).
   Method: ball A rolls off a ramp into ball B at rest; a camera clamped directly above the table videos the collision with a rule in
   the shot; tracking software (or the video played back frame by frame) gives each ball's position. Velocities from two positions and
   the time between frames; momentum compared in two directions; kinetic energy before and after decides elastic or inelastic.
   Question kinds and mark-scheme wording (IAL Past Paper Index, statements 83 to 86 and CP10, read 20 Dec 2026):
   WPH14 Jan 2026 Q14 (how the angle between the paths is determined: video from directly above, play back and measure with a
   protractor, or tracking software; u from equal kinetic energies; deduce whether an angle is correct), WPH14/01A Jun 2026 Q15
   (why a predicted path is wrong: momentum conserved sideways, none sideways initially; deduce an angle; deduce whether elastic with
   Ek = p²/2m), WPH14 Jun 2025 Q12 (an angle from the components), WPH14 Jun 2024 Q15 (paths at 90°? elastic?; an air table),
   WPH14 Jan 2021 Q17 (speed of a puck after an oblique collision; elastic?; the assumption: no resultant external force),
   WPH14 Jun 2022 Q12 (meaning of inelastic; a scaled vector diagram, velocities proportional to momenta for equal masses),
   WPH14 Jun 2021 Q7 and Q12(a) (identical spheres; derive Ek = p²/2m), 9PH0/01 Jun 2019 Q14(b). No question is copied: the
   scenarios and numbers here are new (several of these papers are reserved for mocks and topic tests).
   The Do the Experiment tab frames animations/collisions-2d.html?show=measure, whose fixed readings must match C2_T, C2_A and C2_B. */
function examPart(body,head,q,bullets){
  body.appendChild(mk('p','sub',head));
  body.appendChild(mk('p','',FR(q)));
  const d=mk('details','');
  d.innerHTML='<summary>Check your answer</summary><div><ul>'+bullets.map(b=>'<li>'+FR(b)+'</li>').join('')+'</ul></div>';
  body.appendChild(d);
}
function resTable(head,rows){
  const t=mk('div','table-scroll');
  t.innerHTML='<table class="units res-tbl"><thead><tr>'+head.map(h=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody>'+
    rows.map(r=>'<tr>'+r.map(c=>'<td>'+(c==null?'<b>?</b>':c)+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
  return t;
}
// a marked table: inputs with data-c (column) and data-k (row); want(c,k) gives [value, tolerance] and show(c,k) the answer as typed
function markedTable(body,o){
  const wrap=mk('div','table-scroll');body.appendChild(wrap);
  const cell=(c,k,lab)=>'<td><input class="calc-num-input" data-c="'+c+'" data-k="'+k+'" inputmode="text" autocomplete="off" aria-label="'+lab+'"></td>';
  wrap.innerHTML='<table class="units res-tbl c2-tbl"><thead><tr>'+o.head.map(h=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody>'+
    o.rows.map((r,k)=>'<tr><td class="given">'+r.label+'</td>'+(r.given?r.given.map(g=>'<td class="given">'+g+'</td>').join(''):o.cols.map(c=>cell(c.id,k,c.lab(r))).join(''))+'</tr>').join('')+'</tbody></table>';
  const all=()=>$$('input',wrap);
  const val=e=>{const t=e.value.trim().replace(/[−–]/g,'-').replace(',','.');return t===''||!/^[-+]?(\d+\.?\d*|\.\d+)$/.test(t)?NaN:parseFloat(t);};
  const b=bar(body,[{label:'Check table',primary:true,fn:check},{label:'Clear',fn:reset}]);
  const ans=answerBtn(b,()=>{
    all().forEach(e=>{if(e.disabled)return;e.value=o.show(e.dataset.c,+e.dataset.k);e.disabled=true;e.classList.add('is-shown');e.classList.remove('is-wrong');});
    b.say(o.shown,'');
  });
  function check(){
    let ok=0,bad=0,blank=0;
    all().forEach(e=>{
      if(e.disabled){ok++;return;}
      if(e.value.trim()===''){blank++;return;}
      const v=val(e),w=o.want(e.dataset.c,+e.dataset.k);
      if(isFinite(v)&&Math.abs(v-w[0])<=w[1]+1e-9){e.disabled=true;e.classList.remove('is-wrong');e.classList.add('pop');ok++;}
      else{bad++;e.classList.add('is-wrong');}
    });
    const n=all().length;
    if(ok===n){b.say(o.done,'good');celebrate(b.msg);ans.off();}
    else{b.say(ok+' of '+n+' correct'+(blank?', '+blank+' left blank':'')+'.'+(bad?' '+o.hint:''),bad?'bad':'');ans.on();}
  }
  function reset(){all().forEach(e=>{e.value='';e.disabled=false;e.classList.remove('is-wrong','is-shown','pop');});ans.on();b.say('','');}
  all().forEach(e=>e.addEventListener('input',()=>e.classList.remove('is-wrong')));
  ans.on();
  track(body,{reset:reset,
    getState:()=>({v:all().map(e=>e.value),ok:all().map(e=>e.disabled),sh:all().map(e=>e.classList.contains('is-shown'))}),
    setState:s=>{reset();all().forEach((e,i)=>{if(!s||!s.v||typeof s.v[i]!=='string')return;e.value=s.v[i];if(s.ok&&s.ok[i]){e.disabled=true;if(s.sh&&s.sh[i])e.classList.add('is-shown');}});if(all().every(e=>e.disabled)){b.say(o.done,'good');ans.off();}},
    isDone:()=>all().every(e=>e.disabled)});
  return wrap;
}
const mn=s=>String(s).replace(/-/g,'−');

/* ================= 1. OVERVIEW ================= */
{
  const body=act('overview','Fill in the blanks','The practical in one passage','Drag a word into each gap, or tap a word and then tap a gap. Some words are not needed.');
  const parts=[
    'Ball A, a steel ball bearing, rolls down a ',['b1','ramp'],' onto a level table and hits ball B, which is at ',['b2','rest'],'. A ',['b3','camera'],
    ' clamped directly above the table videos the collision, with a ',['b4','rule'],' in the shot to give the scale. ',['b5','Tracking software'],
    ' (or the video played back frame by frame) gives the position of each ball’s centre in each frame, and the ',['b6','frame rate'],
    ' gives the time between frames: each velocity is a change of position divided by that time. Momentum is a ',['b7','vector'],
    ', so it is conserved in two directions: along A’s original direction and ',['b8','at right angles'],' to it, as long as no resultant ',
    ['b9','external force'],' acts. If the total ',['b10','kinetic energy'],' is also the same before and after, the collision is ',['b11','elastic'],'.'
  ];
  const cloze=mk('div','cloze'),slots=[],chips=[];
  parts.forEach(p=>{
    if(typeof p==='string')cloze.appendChild(document.createTextNode(p));
    else{const s=mk('span','blank');cloze.appendChild(s);slots.push({id:p[0],el:s,answer:p[1]});chips.push({id:'c-'+p[0],text:p[1]});}
  });
  ['stopwatch','scalar','light gate','inelastic'].forEach((t,i)=>chips.push({id:'d'+i,text:t}));
  body.appendChild(cloze);
  body.appendChild(mk('div','pool-label','Word bank'));
  const pool=mk('div','chip-pool');body.appendChild(pool);
  const g={};
  const b=bar(body,[{label:'Check answers',primary:true,fn:()=>g.check()},{label:'Shuffle again',fn:()=>g.reset()}]);
  const score=mk('span','score');b.el.insertBefore(score,b.msg);
  Object.assign(g,createBlankGame({fill:true,slots,pool,chips,msg:b,score,isCorrect:(c,s)=>c.text===s.answer}));
}

/* ================= 2. METHOD ================= */
{
  const body=act('method','Order','Carry out the practical','Put the steps in the order you would do them. Drag the ≡ handle, or use the ▲▼ buttons.');
  createReorder({host:body,steps:[
    {id:'m',text:'Measure the mass of each ball bearing with a balance.'},
    {id:'a',text:'Clamp the camera directly above the level table, looking straight down, with a rule on the table in the shot.'},
    {id:'b',text:'Put ball B at rest on the table, a little to one side of the line ball A will roll along.'},
    {id:'c',text:'Start the video, then release ball A from a marked point on the ramp so that it hits ball B off-centre.'},
    {id:'d',text:'Play the video back frame by frame (or use tracking software) and record the x and y positions of each ball’s centre in two frames before the collision and two after it.'},
    {id:'e',text:'Use the frame rate to find the time between the frames, then calculate the components of each ball’s velocity.'},
    {id:'f',text:'Calculate the components of momentum before and after, and compare the totals in each direction. Compare the total kinetic energy before and after.'}
  ],constraints:[['a','c'],['b','c'],['c','d'],['d','e'],['e','f'],['m','f']],
  why:'The masses can be measured at any time before the momenta are worked out, and the camera and ball B can be set up in either order, as long as both are ready before A is released.'});
}
{
  const body=act('method','Match','What each piece of equipment is for','Pair each piece of equipment with its job. Drag one card onto the other, or tap one card and then the other.');
  createMatchGame({host:body,leftTitle:'Equipment',rightTitle:'Its job',pairs:[
    {id:'c',l:'Camera clamped directly above',r:'Videos the paths from vertically above, so the angles and distances are not distorted'},
    {id:'r',l:'Rule in the shot',r:'Gives the scale, so positions on the video can be turned into distances'},
    {id:'t',l:'Tracking software',r:'Marks the centre of each ball in each frame and gives its x and y position'},
    {id:'f',l:'Frame rate of the video',r:'Gives the time between two frames, to find each velocity'},
    {id:'p',l:'Ramp with a marked starting point',r:'Gives ball A the same velocity each time it is released'},
    {id:'b',l:'Balance',r:'Measures the mass of each ball, to work out its momentum'}
  ]});
}

/* ================= DO THE EXPERIMENT ================= */
// The student reads the software's displays in the animation's measure mode (?show=measure) and fills in the two tables.
// C2_T, C2_A and C2_B must match MEAS_T, MEAS_A and MEAS_B in animations/collisions-2d.html (positions of each ball's centre in cm).
const C2_T=[0,0.20,0.40,0.60], C2_A=[[3.0,14.0],[13.0,14.0],[21.3,12.6],[28.2,9.9]], C2_B=[[19.0,15.2],[19.0,15.2],[22.4,18.1],[28.5,23.4]];
const C2_MA=0.040, C2_MB=0.020;
// velocity components in m s⁻¹: before from the frames at 0.00 and 0.20 s, after from 0.40 and 0.60 s (the collision is at 0.29 s)
const c2v=(P,i,j,c)=>Math.round((P[j][c]-P[i][c])/(C2_T[j]-C2_T[i])/100*1e4)/1e4;
const C2_V={A0:[c2v(C2_A,0,1,0),c2v(C2_A,0,1,1)],A1:[c2v(C2_A,2,3,0),c2v(C2_A,2,3,1)],B1:[c2v(C2_B,2,3,0),c2v(C2_B,2,3,1)]};
{
  act('do','Your turn','Take your own readings','1. Step the video to each time and click each ball: write down x and y for both balls at all four times. 2. Ball A is 40 g and ball B is 20 g. Work out each velocity component from two positions 0.20 s apart, then each momentum component, p = mv.');
}
frameAct('do','animations/collisions-2d.html','measure','Collision experiment: step the video and read the position of each ball from the tracking software','collisions in two dimensions',false);
{
  const body=act('do','Calculate','Your results table','Write each position exactly as the software shows it, in cm. Press Check.');
  markedTable(body,{
    head:['t (s)','A: x (cm)','A: y (cm)','B: x (cm)','B: y (cm)'],
    rows:C2_T.map(t=>({label:t.toFixed(2)})),
    cols:[{id:'ax',lab:r=>'x of ball A at t = '+r.label+' s'},{id:'ay',lab:r=>'y of ball A at t = '+r.label+' s'},{id:'bx',lab:r=>'x of ball B at t = '+r.label+' s'},{id:'by',lab:r=>'y of ball B at t = '+r.label+' s'}],
    want:(c,k)=>[(c[0]==='a'?C2_A:C2_B)[k][c[1]==='x'?0:1],0.05],
    show:(c,k)=>(c[0]==='a'?C2_A:C2_B)[k][c[1]==='x'?0:1].toFixed(1),
    hint:'Step the video to that time, click the ball and copy the display: x across, y up, to 0.1 cm.',
    shown:'Answers shown (dashed). Now work out the velocities and momenta below.',
    done:'All correct. Now work out the velocities and momenta below.'});
  // the Your turn card sits above the animation in the left column, so the results table starts at the top on the right
  {const fr=$('#panel-do .anim-wrap'),tb=body.closest('.act')||body,yt=$('#panel-do .act[data-title="Take your own readings"]');
   if(fr&&tb){const sp=mk('div','hk-split'),left=mk('div','ga-left');fr.parentNode.insertBefore(sp,fr);sp.appendChild(left);if(yt)left.appendChild(yt);left.appendChild(fr);sp.appendChild(tb);}}
}
{
  const body=act('do','Explain','Why two directions?','Momentum is a vector, so the total momentum is conserved along A’s original direction (x) and at right angles to it (y), separately:');
  body.insertAdjacentHTML('beforeend',
    '<div class="ln-steps"><span>total momentum before</span><span>=</span><span>total momentum after</span>'+
    '<span>along x: m<sub>A</sub>u</span><span>=</span><span>m<sub>A</sub>v<sub>Ax</sub> + m<sub>B</sub>v<sub>Bx</sub></span>'+
    '<span>along y: 0</span><span>=</span><span>m<sub>A</sub>v<sub>Ay</sub> + m<sub>B</sub>v<sub>By</sub></span></div>'+
    '<p class="act-intro">Ball B starts at rest and A moves along x, so before the collision the momentum along y is zero. After it, A and B must have equal and opposite components of momentum along y. To see whether the collision is elastic as well, compare the total kinetic energy before and after: E<sub>k</sub> = ½mv² = '+FR('[[p²|2m]]')+'.</p>');
}
{
  const body=act('do','Calculate','Velocities and momenta','Work out each component from your table: v = [[change in position|time between the frames]], in m s⁻¹, then p = mv in units of 10⁻³ kg m s⁻¹. Up (y increasing) is positive, so a component downwards is negative. Give v to 3 decimal places and p to 1 decimal place.');
  const R=[{label:'A before (0.00 to 0.20 s)',m:C2_MA,v:C2_V.A0},{label:'B before',given:['0','0','0','0']},{label:'A after (0.40 to 0.60 s)',m:C2_MA,v:C2_V.A1},{label:'B after (0.40 to 0.60 s)',m:C2_MB,v:C2_V.B1}];
  const P=(r,i)=>Math.round(r.m*r.v[i]*1e3*100)/100;
  markedTable(body,{
    head:['','v<sub>x</sub> (m s⁻¹)','v<sub>y</sub> (m s⁻¹)','p<sub>x</sub> (10⁻³ kg m s⁻¹)','p<sub>y</sub> (10⁻³ kg m s⁻¹)'],
    rows:R,
    cols:[{id:'vx',lab:r=>'v x for '+r.label},{id:'vy',lab:r=>'v y for '+r.label},{id:'px',lab:r=>'p x for '+r.label},{id:'py',lab:r=>'p y for '+r.label}],
    want:(c,k)=>{const r=R[k],i=c[1]==='x'?0:1;return c[0]==='v'?[r.v[i],0.0015]:[P(r,i),0.06];},
    show:(c,k)=>{const r=R[k],i=c[1]==='x'?0:1;return r.v[i]===0?'0':mn(c[0]==='v'?r.v[i].toFixed(3):P(r,i).toFixed(1));},
    hint:'Each velocity uses two frames 0.20 s apart and changes cm to m: (13.0 − 3.0) cm in 0.20 s is 50 cm s⁻¹, or 0.500 m s⁻¹. p = mv with m in kg (0.040 kg and 0.020 kg); 0.040 × 0.500 = 0.0200 kg m s⁻¹, which is 20.0 in units of 10⁻³ kg m s⁻¹. Watch the signs: A moves down after the collision.',
    shown:'Answers shown (dashed). Now compare the totals below.',
    done:'All correct. Now compare the totals below.'});
}
{
  const body=act('do','Calculate','Is momentum conserved? Is kinetic energy?','Use your table. Momentum is in units of 10⁻³ kg m s⁻¹.');
  createCalc({host:body,questions:[
    {q:'What is the total momentum along x after the collision?',unit:'× 10⁻³ kg m s⁻¹',answer:19.9,working:'A after: p<sub>x</sub> = 13.8<br>B after: p<sub>x</sub> = 6.1<br>total = ?||total = 13.8 + 6.1<br>total = 19.9 × 10⁻³ kg m s⁻¹<br>before = 20.0 × 10⁻³ kg m s⁻¹'},
    {q:'What is the total momentum along y after the collision?',unit:'× 10⁻³ kg m s⁻¹',answer:-0.1,working:'A after: p<sub>y</sub> = −5.4<br>B after: p<sub>y</sub> = 5.3<br>total = ?||total = −5.4 + 5.3<br>total = −0.1 × 10⁻³ kg m s⁻¹<br>before = 0<br>both totals agree with the momentum before to within the uncertainty: momentum is conserved in both directions'},
    {q:'What is the kinetic energy of ball A before the collision, in mJ?',unit:'mJ',answer:5,working:'m = 0.040 kg<br>u = 0.500 m s⁻¹<br>E<sub>k</sub> = ?||E<sub>k</sub> = ½mu²<br>E<sub>k</sub> = ½ × 0.040 × 0.500²<br>E<sub>k</sub> = 0.00500 J<br>E<sub>k</sub> = 5.00 mJ'},
    {q:'What is the total kinetic energy of the two balls after the collision, in mJ?',unit:'mJ',answer:4.38,hints:['Use E<sub>k</sub> = '+FR('[[p²|2m]]')+' for each ball, with p² = p<sub>x</sub>² + p<sub>y</sub>².'],working:'A: p<sub>x</sub> = 0.0138, p<sub>y</sub> = −0.0054 kg m s⁻¹, m = 0.040 kg<br>B: p<sub>x</sub> = 0.0061, p<sub>y</sub> = 0.0053 kg m s⁻¹, m = 0.020 kg<br>E<sub>k</sub> = ?||E<sub>k</sub> = [[p²|2m]]<br>E<sub>k</sub> of A = [[0.0138² + 0.0054²|2 × 0.040]]<br>E<sub>k</sub> of A = 0.002745 J<br>E<sub>k</sub> of B = [[0.0061² + 0.0053²|2 × 0.020]]<br>E<sub>k</sub> of B = 0.001633 J<br>total = 0.002745 + 0.001633<br>total = 0.00438 J = 4.38 mJ<br>before = 5.00 mJ: kinetic energy is not conserved (12% is transferred to other stores), so the collision is inelastic'}
  ]});
  body.appendChild(mk('p','act-intro','Each position is read to 0.1 cm, so each total momentum is uncertain by about 0.5 × 10⁻³ kg m s⁻¹. Compare your totals with the momentum before in each direction, and the kinetic energies before and after: is momentum conserved? Is the collision elastic? The working under each answer says.'));
}

/* ================= WATCH: the readings taken for you ================= */
{
  act('experiment','Your turn','Watch the readings','Press Play the video: the software marks both balls in every frame, plots x and y against time and puts four frames into the table, and the momenta and kinetic energies come from those readings. Then switch Experiment off. Drag ball B up or down: when do the balls move apart at 90°? What changes when you choose Inelastic? Then try the Questions.');
}
frameAct('experiment','animations/collisions-2d.html','exp&level=ial','Collisions in two dimensions animation: a ball bearing rolls into another on a table, videoed from above, with the momentum vector diagram','collisions in two dimensions',false);

/* ================= 5. ANALYSIS ================= */
// a momentum vector diagram drawn to scale on squared paper: 1 square = 0.010 kg m s⁻¹
function vecDiagram(){
  const S=30,ox=40,oy=170,X=i=>ox+i*S,Y=j=>oy-j*S;
  let s='<svg viewBox="0 0 470 320" role="img" aria-label="Momentum vector diagram on squared paper, one square for 0.010 kilogram metres per second. The momentum before is an arrow 12 squares to the right. Puck A after is an arrow from the start, 8 squares right and 4 squares up. Puck B after is an arrow from the tip of A’s to the tip of the before arrow.">';
  for(let i=0;i<=13;i++)s+='<line x1="'+X(i)+'" y1="'+Y(5)+'" x2="'+X(i)+'" y2="'+Y(-2)+'" stroke="var(--panel-border)" stroke-width="1"/>';
  for(let j=-2;j<=5;j++)s+='<line x1="'+X(0)+'" y1="'+Y(j)+'" x2="'+X(13)+'" y2="'+Y(j)+'" stroke="var(--panel-border)" stroke-width="1"/>';
  const arr=(x0,y0,x1,y1,c)=>{const a=Math.atan2(Y(y1)-Y(y0),X(x1)-X(x0)),h=12,w=6,ex=X(x1),ey=Y(y1),bx=ex-h*Math.cos(a),by=ey-h*Math.sin(a);
    return '<line x1="'+X(x0)+'" y1="'+Y(y0)+'" x2="'+bx.toFixed(1)+'" y2="'+by.toFixed(1)+'" stroke="'+c+'" stroke-width="3.2"/><polygon points="'+ex+','+ey+' '+(bx-w*Math.sin(a)).toFixed(1)+','+(by+w*Math.cos(a)).toFixed(1)+' '+(bx+w*Math.sin(a)).toFixed(1)+','+(by-w*Math.cos(a)).toFixed(1)+'" fill="'+c+'"/>';};
  s+=arr(0,0,12,0,'var(--ink)')+arr(0,0,8,4,'var(--c1)')+arr(8,4,12,0,'var(--c2)');
  s+='<text x="'+(X(0)-8)+'" y="'+(Y(0)+5)+'" text-anchor="end" fill="var(--ink-soft)" font-size="14">O</text>';
  const key=(y,c,t)=>'<line x1="40" y1="'+y+'" x2="70" y2="'+y+'" stroke="'+c+'" stroke-width="3.2"/><text x="80" y="'+(y+5)+'" fill="var(--ink)" font-size="14">'+t+'</text>';
  s+=key(Y(-2)+26,'var(--ink)','momentum before (A)')+key(Y(-2)+48,'var(--c1)','A after')+key(Y(-2)+70,'var(--c2)','B after');
  s+='<text x="460" y="'+(Y(-2)+48)+'" text-anchor="end" fill="var(--ink-soft)" font-size="13">1 square = 0.010 kg m s⁻¹</text>';
  return s+'</svg>';
}
{
  const body=act('graphs','Calculate','A momentum vector diagram','Two identical pucks, each of mass 0.150 kg, collide on an air table. Puck A moves at 0.80 m s⁻¹ and hits puck B, which is at rest. The diagram, drawn to scale, shows the momentum of A before and the momenta of A and B after, tip to tail.');
  const split=mk('div','graph-split');body.appendChild(split);
  split.appendChild(mk('div','graph-box vec-box',vecDiagram()));
  const side=mk('div','graph-side');split.appendChild(side);
  createCalc({host:side,questions:[
    {q:'What is the size of the momentum of puck B after the collision?',unit:'kg m s⁻¹',answer:0.0566,hints:['Count the squares along and down for B’s arrow: each is 0.010 kg m s⁻¹.'],working:'along x = 4 squares = 0.040 kg m s⁻¹<br>at right angles = 4 squares = 0.040 kg m s⁻¹<br>p = ?||p² = 0.040² + 0.040²<br>p = √0.0032<br>p = 0.0566 kg m s⁻¹'},
    {q:'At what angle to A’s original direction does puck B move off?',unit:'°',answer:45,working:'along x = 0.040 kg m s⁻¹<br>at right angles = 0.040 kg m s⁻¹<br>φ = ?||tan φ = [[0.040|0.040]]<br>tan φ = 1<br>φ = 45°'},
    {q:'What is the total kinetic energy of the two pucks after the collision?',unit:'J',answer:0.0373,hints:['A’s arrow is 8 squares along and 4 up.','E<sub>k</sub> = '+FR('[[p²|2m]]')+' for each puck.'],working:'p of A after: p² = 0.080² + 0.040² = 0.0080<br>p of B after: p² = 0.040² + 0.040² = 0.0032<br>m = 0.150 kg<br>E<sub>k</sub> = ?||E<sub>k</sub> = [[p²|2m]]<br>E<sub>k</sub> of A = [[0.0080|2 × 0.150]] = 0.02667 J<br>E<sub>k</sub> of B = [[0.0032|2 × 0.150]] = 0.01067 J<br>total = 0.02667 + 0.01067<br>total = 0.0373 J'}
  ]});
  side.appendChild(mk('p','act-intro',FR('Before: E<sub>k</sub> = [[0.120²|2 × 0.150]] = 0.0480 J, so kinetic energy is not conserved and the collision is inelastic. The arrows still close: momentum is conserved. For equal masses, p = mv makes each velocity proportional to its momentum, so a scaled diagram of the velocities closes in the same way.')));
}
{
  const body=act('graphs','Calculate','Position against time from tracking software','Tracking software follows ball B (20 g) in a video taken from above. B is at rest until A hits it at 0.30 s. Line P is B’s x position and line Q is its y position.');
  const split=mk('div','graph-split');body.appendChild(split);
  const g=lineGraph({label:'Position of ball B against time: x (line P) is 19 centimetres until 0.3 seconds, then rises steadily to 34 centimetres at 0.8 seconds; y (line Q) is 15 centimetres until 0.3 seconds, then rises steadily to 27.5 centimetres at 0.8 seconds',
    segments:[{pts:[[0,19],[0.3,19],[0.8,34]]},{pts:[[0,15],[0.3,15],[0.8,27.5]],cls:'g-line-b'}],
    xMin:0,xMax:0.8,yMin:0,yMax:40,xTicks:[0,0.1,0.2,0.3,0.4,0.5,0.6,0.7,0.8],yTicks:[0,5,10,15,20,25,30,35,40],xLabel:'t (s)',yLabel:'position (cm)',W:560,H:360,
    extra:'<text x="466" y="72" class="g-tick">P</text><text x="466" y="150" class="g-tick">Q</text>'});
  split.appendChild(mk('div','graph-box',g.svg||g));
  const side=mk('div','graph-side');split.appendChild(side);
  createCalc({host:side,questions:[
    {q:'What is the component of B’s velocity along x after the collision?',unit:'m s⁻¹',answer:0.3,hints:['The gradient of line P after 0.30 s: rise over run, [[Δx|Δt]].'],working:'first point = (0.30, 19)<br>second point = (0.80, 34)<br>v<sub>x</sub> = ?||v<sub>x</sub> = [[Δx|Δt]]<br>v<sub>x</sub> = [[34 − 19|0.80 − 0.30]]<br>v<sub>x</sub> = [[15|0.50]]<br>v<sub>x</sub> = 30 cm s⁻¹ = 0.30 m s⁻¹'},
    {q:'What is the component of B’s velocity along y after the collision?',unit:'m s⁻¹',answer:0.25,working:'first point = (0.30, 15)<br>second point = (0.80, 27.5)<br>v<sub>y</sub> = ?||v<sub>y</sub> = [[Δy|Δt]]<br>v<sub>y</sub> = [[27.5 − 15|0.80 − 0.30]]<br>v<sub>y</sub> = [[12.5|0.50]]<br>v<sub>y</sub> = 25 cm s⁻¹ = 0.25 m s⁻¹'},
    {q:'What is the size of B’s momentum after the collision?',unit:'kg m s⁻¹',answer:0.00781,working:'v<sub>x</sub> = 0.30 m s⁻¹<br>v<sub>y</sub> = 0.25 m s⁻¹<br>m = 0.020 kg<br>p = ?||v² = 0.30² + 0.25²<br>v = 0.3905 m s⁻¹<br>p = mv<br>p = 0.020 × 0.3905<br>p = 0.00781 kg m s⁻¹'},
    {q:'At what angle to the x direction does B move?',unit:'°',answer:39.8,working:'v<sub>x</sub> = 0.30 m s⁻¹<br>v<sub>y</sub> = 0.25 m s⁻¹<br>φ = ?||tan φ = [[0.25|0.30]]<br>tan φ = 0.8333<br>φ = 39.8°'}
  ]});
}

/* ================= 6. CALCULATE ================= */
const p3=v=>(+v).toPrecision(3), p4=v=>String(+(+v).toPrecision(4));
const SUP={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
const sci=(x,sf)=>{const e=Math.floor(Math.log10(Math.abs(x))),m=x/Math.pow(10,e);return (+m.toPrecision(sf)).toFixed(sf-1)+' × 10'+String(e).split('').map(c=>SUP[c]).join('');};
const kg3=g=>(g/1000).toFixed(3);
// a glancing collision of smooth spheres: B at rest, impulse along the line of centres at angle al to A's direction, e = 1 (elastic) or less
function glance(mA,mB,u,al,e){const c=Math.cos(al*Math.PI/180),s=Math.sin(al*Math.PI/180),J=(1+e)*mA*mB/(mA+mB)*u*c;
  const ax=u-J/mA*c,ay=-J/mA*s,bx=J/mB*c,by=J/mB*s;return {vA:Math.hypot(ax,ay),vB:Math.hypot(bx,by),th:Math.abs(Math.atan2(ay,ax))*180/Math.PI,ph:Math.atan2(by,bx)*180/Math.PI};}
// One question per card, with hints (Alex, 10 Dec 2026); New problem gives another version. Every collision dealt is one that can happen.
calcCards('calculate',[
  {title:'The angle of B’s path',eq:'p = mv; momentum is conserved along x and along y',intro:'B is at rest before the collision. Take A’s original direction as x.',
   hints:['Along x: m<sub>A</sub>u = m<sub>A</sub>v<sub>A</sub> cos θ + p<sub>Bx</sub>.','At right angles: B’s component of momentum is equal and opposite to A’s, m<sub>A</sub>v<sub>A</sub> sin θ.','tan φ = '+FR('[[p<sub>By</sub>|p<sub>Bx</sub>]]')+'.'],
   q:{q:'A ball bearing of mass 40 g moving at 0.50 m s⁻¹ hits a ball bearing of mass 20 g at rest. Afterwards the first moves at 0.356 m s⁻¹ at 25° to its original direction. At what angle φ to that direction does the second ball move?',unit:'°',answer:40.3,
     working:'m<sub>A</sub> = 0.040 kg<br>u = 0.50 m s⁻¹<br>v<sub>A</sub> = 0.356 m s⁻¹<br>θ = 25°<br>φ = ?||along x: m<sub>A</sub>u = m<sub>A</sub>v<sub>A</sub> cos θ + p<sub>Bx</sub><br>0.040 × 0.50 = 0.040 × 0.356 × cos 25° + p<sub>Bx</sub><br>0.0200 = 0.01291 + p<sub>Bx</sub><br>p<sub>Bx</sub> = 0.007094 kg m s⁻¹<br>at right angles: p<sub>By</sub> = m<sub>A</sub>v<sub>A</sub> sin θ<br>p<sub>By</sub> = 0.040 × 0.356 × sin 25°<br>p<sub>By</sub> = 0.006018 kg m s⁻¹<br>tan φ = [[0.006018|0.007094]]<br>φ = 40.3°',
     make:rnd=>{let d,mA,mB,u,n=0;
       do{mA=calcPick(rnd,[40,50,60]);mB=calcPick(rnd,[20,30,40]);u=calcPick(rnd,[0.40,0.50,0.60]);d=glance(mA,mB,u,calcPick(rnd,[30,35,40,45,50]),calcPick(rnd,[1,0.8,0.6]));}while((d.th<8||d.vA<0.05)&&++n<40);
       const what=calcPick(rnd,['ball bearing','puck on an air table','glass marble']),one=what.split(' ')[0]==='puck'?'puck':what==='glass marble'?'marble':'ball';
       const vAs=p3(d.vA),vA=+vAs,th=Math.round(d.th),M=mA/1000,px0=M*u,pAx=M*vA*Math.cos(th*Math.PI/180),pAy=M*vA*Math.sin(th*Math.PI/180),pBx=px0-pAx,ph=Math.atan(pAy/pBx)*180/Math.PI;
       return {q:`A ${what} of mass ${mA} g moving at ${u.toFixed(2)} m s⁻¹ hits a ${what} of mass ${mB} g at rest. Afterwards the first moves at ${vAs} m s⁻¹ at ${th}° to its original direction. At what angle φ to that direction does the second ${one} move?`,unit:'°',answer:+ph.toPrecision(3),
         working:`m<sub>A</sub> = ${kg3(mA)} kg<br>u = ${u.toFixed(2)} m s⁻¹<br>v<sub>A</sub> = ${vAs} m s⁻¹<br>θ = ${th}°<br>φ = ?||along x: m<sub>A</sub>u = m<sub>A</sub>v<sub>A</sub> cos θ + p<sub>Bx</sub><br>${kg3(mA)} × ${u.toFixed(2)} = ${kg3(mA)} × ${vAs} × cos ${th}° + p<sub>Bx</sub><br>${p4(px0)} = ${p4(pAx)} + p<sub>Bx</sub><br>p<sub>Bx</sub> = ${p4(pBx)} kg m s⁻¹<br>at right angles: p<sub>By</sub> = m<sub>A</sub>v<sub>A</sub> sin θ<br>p<sub>By</sub> = ${kg3(mA)} × ${vAs} × sin ${th}°<br>p<sub>By</sub> = ${p4(pAy)} kg m s⁻¹<br>tan φ = [[${p4(pAy)}|${p4(pBx)}]]<br>φ = ${p3(ph)}°`};}}},
  {title:'The speed of B',eq:'p = mv; momentum is conserved along x and along y',intro:'B is at rest before the collision. Take A’s original direction as x.',
   hints:['Use the direction at right angles to A’s original direction: there is no momentum that way before.','m<sub>B</sub>v<sub>B</sub> sin φ = m<sub>A</sub>v<sub>A</sub> sin θ.'],
   q:{q:'A puck of mass 0.160 kg moving at 0.60 m s⁻¹ hits a puck of mass 0.120 kg at rest. Afterwards the first moves at 0.400 m s⁻¹ at 35° to its original direction and the second at 40° to it, on the other side. What is the speed of the second puck?',unit:'m s⁻¹',answer:0.476,
     working:'m<sub>A</sub> = 0.160 kg<br>m<sub>B</sub> = 0.120 kg<br>v<sub>A</sub> = 0.400 m s⁻¹<br>θ = 35°<br>φ = 40°<br>v<sub>B</sub> = ?||at right angles: m<sub>B</sub>v<sub>B</sub> sin φ = m<sub>A</sub>v<sub>A</sub> sin θ<br>0.120 × v<sub>B</sub> × sin 40° = 0.160 × 0.400 × sin 35°<br>0.07713v<sub>B</sub> = 0.03671<br>v<sub>B</sub> = [[0.03671|0.07713]]<br>v<sub>B</sub> = 0.476 m s⁻¹',
     make:rnd=>{let d,mA,mB,u,n=0;
       do{mA=calcPick(rnd,[0.120,0.160,0.200]);mB=calcPick(rnd,[0.080,0.120,0.160]);u=calcPick(rnd,[0.40,0.50,0.60]);d=glance(mA,mB,u,calcPick(rnd,[30,35,40,45,50,55]),calcPick(rnd,[1,0.8,0.6]));}while((d.th<8||d.vA<0.05)&&++n<40);
       // the same collision at a larger scale: masses and speeds scaled together, so the angles stay the same and it can still happen
       const c=calcPick(rnd,[['puck',1,1,3],['curling stone',100,3,1],['dodgem car',1500,4,0]]),M=x=>(x*c[1]).toFixed(c[3]),mAs=M(mA),mBs=M(mB),uu=u*c[2];
       const vAs=p3(d.vA*c[2]),vA=+vAs,th=Math.round(d.th),ph=Math.round(d.ph),lhs=+mBs*Math.sin(ph*Math.PI/180),rhs=+mAs*vA*Math.sin(th*Math.PI/180),vB=rhs/lhs;
       return {q:`A ${c[0]} of mass ${mAs} kg moving at ${p3(uu)} m s⁻¹ hits a ${c[0]} of mass ${mBs} kg at rest. Afterwards the first moves at ${vAs} m s⁻¹ at ${th}° to its original direction and the second at ${ph}° to it, on the other side. What is the speed of the second ${c[0]}?`,unit:'m s⁻¹',answer:+vB.toPrecision(3),
         working:`m<sub>A</sub> = ${mAs} kg<br>m<sub>B</sub> = ${mBs} kg<br>v<sub>A</sub> = ${vAs} m s⁻¹<br>θ = ${th}°<br>φ = ${ph}°<br>v<sub>B</sub> = ?||at right angles: m<sub>B</sub>v<sub>B</sub> sin φ = m<sub>A</sub>v<sub>A</sub> sin θ<br>${mBs} × v<sub>B</sub> × sin ${ph}° = ${mAs} × ${vAs} × sin ${th}°<br>${p4(lhs)}v<sub>B</sub> = ${p4(rhs)}<br>v<sub>B</sub> = [[${p4(rhs)}|${p4(lhs)}]]<br>v<sub>B</sub> = ${p3(vB)} m s⁻¹`};}}},
  {title:'Elastic or inelastic?',eq:'E<sub>k</sub> = ½mv²',intro:'Work out the total kinetic energy after the collision, then compare it with the kinetic energy before.',
   hints:['Add the kinetic energies of both balls after the collision.','Compare with ½m<sub>A</sub>u² before: the same means elastic.'],
   q:{q:'A 50 g ball bearing moving at 0.40 m s⁻¹ hits a 30 g ball bearing at rest. Afterwards they move at 0.264 m s⁻¹ and 0.328 m s⁻¹. What is the total kinetic energy after the collision, in mJ?',unit:'mJ',answer:3.36,
     working:'m<sub>A</sub> = 0.050 kg<br>m<sub>B</sub> = 0.030 kg<br>v<sub>A</sub> = 0.264 m s⁻¹<br>v<sub>B</sub> = 0.328 m s⁻¹<br>E<sub>k</sub> = ?||E<sub>k</sub> after = ½m<sub>A</sub>v<sub>A</sub>² + ½m<sub>B</sub>v<sub>B</sub>²<br>E<sub>k</sub> after = ½ × 0.050 × 0.264² + ½ × 0.030 × 0.328²<br>E<sub>k</sub> after = 0.001742 + 0.001614<br>E<sub>k</sub> after = 0.00336 J = 3.36 mJ<br>E<sub>k</sub> before = ½ × 0.050 × 0.40² = 4.00 mJ<br>kinetic energy is not conserved: inelastic',
     make:rnd=>{let d,mA,mB,u,n=0;
       do{mA=calcPick(rnd,[40,50,60]);mB=calcPick(rnd,[20,30,40,50]);u=calcPick(rnd,[0.40,0.50,0.60]);d=glance(mA,mB,u,calcPick(rnd,[25,35,45,55]),calcPick(rnd,[1,1,0.6,0.5]));}while(d.vA<0.05&&++n<40);
       const vAs=p3(d.vA),vBs=p3(d.vB),vA=+vAs,vB=+vBs,EA=0.5*mA/1000*vA*vA,EB=0.5*mB/1000*vB*vB,E1=EA+EB,E0=0.5*mA/1000*u*u,el=Math.abs(E1-E0)/E0<0.01;
       return {q:`A ${mA} g ball bearing moving at ${u.toFixed(2)} m s⁻¹ hits a ${mB} g ball bearing at rest. Afterwards they move at ${vAs} m s⁻¹ and ${vBs} m s⁻¹. What is the total kinetic energy after the collision, in mJ?`,unit:'mJ',answer:+(E1*1000).toPrecision(3),
         working:`m<sub>A</sub> = ${kg3(mA)} kg<br>m<sub>B</sub> = ${kg3(mB)} kg<br>v<sub>A</sub> = ${vAs} m s⁻¹<br>v<sub>B</sub> = ${vBs} m s⁻¹<br>E<sub>k</sub> = ?||E<sub>k</sub> after = ½m<sub>A</sub>v<sub>A</sub>² + ½m<sub>B</sub>v<sub>B</sub>²<br>E<sub>k</sub> after = ½ × ${kg3(mA)} × ${vAs}² + ½ × ${kg3(mB)} × ${vBs}²<br>E<sub>k</sub> after = ${p4(EA)} + ${p4(EB)}<br>E<sub>k</sub> after = ${p3(E1)} J = ${p3(E1*1000)} mJ<br>E<sub>k</sub> before = ½ × ${kg3(mA)} × ${u.toFixed(2)}² = ${p3(E0*1000)} mJ<br>${el?'the same, allowing for rounding: kinetic energy is conserved, elastic':'kinetic energy is not conserved: inelastic'}`};}}},
  {title:'Momentum from kinetic energy',eq:'E<sub>k</sub> = '+FR('[[p²|2m]]'),intro:'This comes from E<sub>k</sub> = ½mv² and p = mv.',
   hints:['Substitute into E<sub>k</sub> = '+FR('[[p²|2m]]')+', then rearrange for p.','p² = 2mE<sub>k</sub>, so take the square root.'],
   q:{q:'A neutron of mass 1.67 × 10⁻²⁷ kg has a kinetic energy of 3.2 × 10⁻¹³ J. What is its momentum?',unit:'kg m s⁻¹',answer:3.27e-20,
     working:'m = 1.67 × 10⁻²⁷ kg<br>E<sub>k</sub> = 3.2 × 10⁻¹³ J<br>p = ?||E<sub>k</sub> = [[p²|2m]]<br>3.2 × 10⁻¹³ = [[p²|2 × 1.67 × 10⁻²⁷]]<br>p² = 1.069 × 10⁻³⁹<br>p = √(1.069 × 10⁻³⁹)<br>p = 3.27 × 10⁻²⁰ kg m s⁻¹',
     make:rnd=>{const c=calcPick(rnd,[['neutron',1.67e-27,[2.4e-13,3.2e-13,4.8e-13,8.0e-14]],['proton',1.67e-27,[1.6e-13,6.4e-13,9.6e-13]],['ball bearing',0.040,[0.0018,0.0032,0.0050]],['space probe',850,[2.4e9,3.6e9,5.4e9]]]),
       m=c[1],E=calcPick(rnd,c[2]),p2=2*m*E,p=Math.sqrt(p2),f=x=>(Math.abs(x)<0.01||Math.abs(x)>=1e5)?sci(x,x===E||x===m?2:4):p4(x);
       const mT=m<1e-3?sci(m,3):m<1?m.toFixed(3):String(m),ET=E<1e-3||E>=1e5?sci(E,2):String(E);
       return {q:`A ${c[0]} of mass ${mT} kg has a kinetic energy of ${ET} J. What is its momentum?`,unit:'kg m s⁻¹',answer:+p.toPrecision(3),
         working:`m = ${mT} kg<br>E<sub>k</sub> = ${ET} J<br>p = ?||E<sub>k</sub> = [[p²|2m]]<br>${ET} = [[p²|2 × ${mT}]]<br>p² = ${f(p2)}<br>p = √(${f(p2)})<br>p = ${Math.abs(p)<0.01||p>=1e5?sci(p,3):p3(p)} kg m s⁻¹`};}}}
]);

/* ================= 7. ACCURACY AND SAFETY ================= */
{
  const body=act('accuracy','Sort','Better results or safer?','Sort each card into the right bin, then press Check.');
  createSortGame({host:body,cats:[
    {id:'a',label:'Better results',hint:'More accurate or more reliable readings',color:'--c1',soft:'--c1-soft'},
    {id:'s',label:'Keeps people safe',hint:'Stops someone being hurt',color:'--c3',soft:'--c3-soft'}
  ],items:[
    {id:'1',text:'Clamp the camera directly above the table, so the angles and distances on the video are not distorted',cat:'a'},
    {id:'2',text:'Put the rule flat on the table, level with the balls, so the scale is right for them',cat:'a'},
    {id:'3',text:'Check the table is level with a spirit level, so gravity does not speed the balls up or curve their paths',cat:'a'},
    {id:'4',text:'Use smooth, hard balls on a smooth table, so friction (an external force) is negligible',cat:'a'},
    {id:'5',text:'Use frames well before and well after the collision, not while the balls are touching',cat:'a'},
    {id:'6',text:'Use tracking software to find each ball’s centre, rather than judging it by eye',cat:'a'},
    {id:'7',text:'Put a box or a raised edge round the table to catch the ball bearings, so they do not roll onto the floor and make someone slip',cat:'s'},
    {id:'8',text:'Clamp the stand holding the camera to the bench, so it cannot topple onto anyone',cat:'s'}
  ]});
}

/* ================= EXAM PRACTICE ================= */
{
  const body=act('exam','Exam style','A collision between two ball bearings','Mei investigates a collision between two identical steel ball bearings, each of mass 30 g. Ball A rolls along a level table and hits ball B, which is at rest. A camera directly above the table videos the collision, and Mei uses tracking software to record the position of each ball’s centre. The collision happens at 0.15 s. One reading is missing.');
  body.appendChild(resTable(['t (s)','A: x (cm)','A: y (cm)','B: x (cm)','B: y (cm)'],[['0.00','2.1','10.0','9.0','8.2'],['0.10','6.1','10.0','9.0','8.2'],['0.30','12.9','12.4','10.2','5.8'],['0.40','16.1','14.0','11.0','4.2'],['0.50',null,'15.6','11.8','2.6']]));
  body.appendChild(mk('p','sub','(a) 2 marks'));
  createCalc({host:body,questions:[
    {q:'Calculate the speed u of ball A before the collision.',unit:'m s⁻¹',answer:0.4,working:'x at 0.00 s = 2.1 cm<br>x at 0.10 s = 6.1 cm<br>u = ?||u = [[change in position|time]]<br>u = [[6.1 − 2.1|0.10]]<br>u = 40 cm s⁻¹ = 0.40 m s⁻¹'}
  ]});
  body.appendChild(mk('p','sub','(b) 1 mark'));
  createCalc({host:body,questions:[
    {q:'Predict the missing reading: the x position of ball A at 0.50 s.',unit:'cm',answer:19.3,working:'x at 0.30 s = 12.9 cm<br>x at 0.40 s = 16.1 cm<br>x at 0.50 s = ?||change in 0.10 s = 16.1 − 12.9 = 3.2 cm<br>x at 0.50 s = 16.1 + 3.2<br>x at 0.50 s = 19.3 cm'}
  ]});
  body.appendChild(mk('p','sub','(c) 4 marks'));
  createCalc({host:body,questions:[
    {q:'Show that momentum is conserved along A’s original direction: calculate the total momentum along x after the collision.',unit:'kg m s⁻¹',answer:0.012,working:'A: v<sub>x</sub> = [[16.1 − 12.9|0.10]] = 32 cm s⁻¹ = 0.32 m s⁻¹<br>B: v<sub>x</sub> = [[11.0 − 10.2|0.10]] = 8 cm s⁻¹ = 0.08 m s⁻¹<br>m = 0.030 kg<br>p after = ?||p after = m<sub>A</sub>v<sub>Ax</sub> + m<sub>B</sub>v<sub>Bx</sub><br>p after = 0.030 × 0.32 + 0.030 × 0.08<br>p after = 0.012 kg m s⁻¹<br>p before = 0.030 × 0.40 = 0.012 kg m s⁻¹, the same'},
    {q:'Calculate the total momentum at right angles to A’s original direction after the collision.',unit:'kg m s⁻¹',answer:0,working:'A: v<sub>y</sub> = [[14.0 − 12.4|0.10]] = 16 cm s⁻¹ = 0.16 m s⁻¹<br>B: v<sub>y</sub> = [[4.2 − 5.8|0.10]] = −16 cm s⁻¹ = −0.16 m s⁻¹<br>p after = ?||p after = 0.030 × 0.16 + 0.030 × (−0.16)<br>p after = 0, as before the collision'}
  ]});
  body.appendChild(mk('p','sub','(d) 3 marks'));
  createCalc({host:body,questions:[
    {q:'Deduce whether the collision is elastic: calculate the total kinetic energy after the collision, in mJ.',unit:'mJ',answer:2.4,working:'A after: v² = 0.32² + 0.16² = 0.128<br>B after: v² = 0.08² + 0.16² = 0.032<br>m = 0.030 kg<br>E<sub>k</sub> = ?||E<sub>k</sub> after = ½ × 0.030 × 0.128 + ½ × 0.030 × 0.032<br>E<sub>k</sub> after = 0.00192 + 0.00048<br>E<sub>k</sub> after = 0.00240 J = 2.40 mJ<br>E<sub>k</sub> before = ½ × 0.030 × 0.40² = 2.40 mJ<br>kinetic energy is conserved, so the collision is elastic'}
  ]});
  examPart(body,'(e) 2 marks','Mei says that the two balls move apart at 90° to each other. Explain why.',[
    'The masses are equal, so (p = mv) each velocity is proportional to its momentum: the velocities after add (tip to tail) to the velocity before, forming a triangle.',
    'The collision is elastic, so ½mu² = ½mv<sub>A</sub>² + ½mv<sub>B</sub>², giving u² = v<sub>A</sub>² + v<sub>B</sub>²: by Pythagoras the triangle has a right angle between v<sub>A</sub> and v<sub>B</sub>.'
  ]);
  examPart(body,'(f) 2 marks','Describe how the angle between the paths of the two balls after the collision can be determined experimentally.',[
    'Use a phone or video camera directly vertically above the table.',
    'Play back the video and measure the angle with a protractor, or analyse the video with motion tracking software to determine the angle (or use carbon paper under the balls to show their tracks, and measure the angle with a protractor).'
  ]);
  examPart(body,'(g) 6 marks','Describe how Mei should carry out this investigation to obtain accurate results. Include how she should use her results and one safety precaution.',[
    'Measure the mass of each ball with a balance.',
    'Check the table is level (spirit level) and smooth; clamp the camera directly above it, with a rule on the table in the shot for the scale.',
    'Place ball B at rest; release ball A from a marked point on a ramp so it hits B off-centre, and video the collision.',
    'Use tracking software (or play the video back frame by frame) to find the position of each ball’s centre in frames before and after the collision; the frame rate gives the time between frames.',
    'Calculate the components of each velocity, v = [[change in position|time]], and of each momentum, p = mv, along the original direction and at right angles to it.',
    'Compare the total momentum before and after in each direction; compare the total kinetic energy before and after to decide whether the collision is elastic.',
    'Repeat from the same point on the ramp, with B in different places.',
    'Safety: put a box or raised edge round the table to catch the balls, so no one slips on them.'
  ]);
  examPart(body,'(h) 2 marks','Explain the assumption made when applying the principle of conservation of momentum to this collision.',[
    'The assumption is that no (resultant) external force acts on the balls (friction is negligible and the table is level).',
    'If an external force acted, there would be an (additional) impulse, so the total momentum after would be different from the total before.'
  ]);
}
