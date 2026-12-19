/* IAL CP1 Determine the acceleration of a freely-falling object (spec point 11, with 1, 2 and 10).
   Built on the CP15 model (gamma-absorption), with the CP2 page (viscosity) as the nearest IAL one: from rest, s = ut + ½at²
   gives h = ½gt², so h against t² is a straight line through the origin with gradient g/2, and g = 2 × gradient.
   The papers put the height on the y-axis (WPH11 Jan 2020 Q11, Jan 2021 Q4, Jun 2023 Q6, Oct 2024 Q14, Jan 2025 Q7), so this page
   and animations/free-fall.html both plot h against t² (changed in the animation on 19 Dec 2026, TODO 5h).
   The Do the Experiment tab frames animations/free-fall.html?show=measure&method=trap, whose fixed readings must match FF_H and FF_T
   below (HS and MEAS_T in the animation; tools/CORE-PRACTICALS.md, "Measure modes").
   Written on 19 Dec 2026 (TODO 5h, Opus, school account). Question kinds and wording from the IAL Past Paper Index and these papers:
   WPH11 Jan 2020 Q11 (g from times over distances, sketch graph; MS: s = ut + ½at² with u = 0, axes for a straight line, g from it),
   Oct 2020 Q7 (the two quantities that need fewest measurements), Jan 2021 Q4 and Jun 2023 Q6 (which axes give gradient g),
   Jun 2022 Q5 and Jun 2024 Q8 (what makes g too large), Jan 2023 Q4 (condition for an accurate g), Oct 2024 Q14 (why s against t²
   is a straight line; g from its gradient; MS: "s is proportional to t² so the gradient is constant"), Jan 2025 Q7 (height against
   (time)², gradient g/2), Oct 2025 Q13 (stopwatch reaction time gives large random errors; length of the cylinder; a from two light
   gates with v² = u² + 2as); WPH13 Oct 2025 Q4(b) (g from a gradient, consistent with the accepted value?); 9PH0/03 Jun 2025 Q12
   (mean of light-gate times, half-range uncertainty, light gate rather than stopwatch). Reserved papers: wording only, never their
   scenarios or numbers. IB A.1 is in the animation only (IB has no prescribed practicals). */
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
function nm(v,n){return (+v).toPrecision(n);}
const GF=9.81;

/* ================= 1. OVERVIEW ================= */
{
  const body=act('overview','Fill in the blanks','The practical in one passage','Drag a word into each gap, or tap a word and then tap a gap. Some words are not needed.');
  const parts=[
    'An electromagnet holds a small steel ball a height h above a trapdoor. One switch turns the electromagnet off and starts an electronic ',['b1','timer'],
    ' at the same moment, so the ball falls from ',['b2','rest'],', and the ball opens the trapdoor, which stops the timer. h is measured with a vertical metre rule from the ',['b3','bottom'],
    ' of the ball to the trapdoor. With u = 0, s = ut + [[1|2]]at² becomes h = [[1|2]]gt², so a graph of h against ',['b4','t²'],
    ' is a straight line through the origin and g is twice its ',['b5','gradient'],'. A small, dense ball is used so that ',['b6','air resistance'],
    ' is negligible, each height is timed three times to reduce ',['b7','random'],' errors, and an electronic timer is used because a stopwatch adds the ',['b8','reaction time'],
    ' of the person timing.'
  ];
  const cloze=mk('div','cloze'),slots=[],chips=[];
  parts.forEach(p=>{
    if(typeof p==='string')cloze.insertAdjacentHTML('beforeend',FR(p));
    else{const s=mk('span','blank');cloze.appendChild(s);slots.push({id:p[0],el:s,answer:p[1]});chips.push({id:'c-'+p[0],text:p[1]});}
  });
  ['t','top','terminal velocity','systematic'].forEach((t,i)=>chips.push({id:'d'+i,text:t}));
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
    {id:'a',text:'Clamp the electromagnet above the trapdoor and clamp a metre rule beside them, checking it is vertical with a set square.'},
    {id:'b',text:'Switch on the electromagnet and hang the steel ball from it. Measure h from the bottom of the ball to the trapdoor, with your eye level with the bottom of the ball.'},
    {id:'c',text:'Close the trapdoor and set the timer to zero.'},
    {id:'d',text:'Press the switch: the electromagnet lets go of the ball and the timer starts. The ball opens the trapdoor and the timer stops. Record t.'},
    {id:'e',text:'Drop the ball three times from this height and find the mean time.'},
    {id:'f',text:'Move the electromagnet and repeat for at least six heights from about 0.25 m to 1.00 m.'},
    {id:'g',text:'Work out t², plot h against t², draw the line of best fit and find g = 2 × gradient.'}
  ],constraints:[['a','b'],['b','d'],['c','d'],['d','e'],['e','f'],['f','g']],
  why:'The trapdoor can be closed and the timer zeroed at any point before the drop. Each height is timed three times before the electromagnet is moved, and the graph comes last.'});
}
{
  const body=act('method','Match','What each piece of equipment is for','Pair each piece of equipment with its job. Drag one card onto the other, or tap one card and then the other.');
  createMatchGame({host:body,leftTitle:'Equipment',rightTitle:'Its job',pairs:[
    {id:'e',l:'Electromagnet',r:'Holds the ball still, then lets go of it, so it falls from rest'},
    {id:'s',l:'Switch',r:'Turns the electromagnet off and starts the timer at the same moment'},
    {id:'d',l:'Trapdoor',r:'Opens when the ball lands, which stops the timer'},
    {id:'t',l:'Electronic timer',r:'Times the fall to 0.001 s, with no reaction time'},
    {id:'r',l:'Metre rule',r:'Measures the height h that the ball falls'},
    {id:'q',l:'Set square',r:'Checks that the rule is vertical'}
  ]});
}

/* ================= DO THE EXPERIMENT ================= */
// The student reads the rule and the timer in the animation's measure mode (?show=measure&method=trap).
// FF_H and FF_T must match HS and MEAS_T in animations/free-fall.html.
const FF_H=[0.25,0.40,0.55,0.70,0.85,1.00];                                              // heights, m
const FF_T=[[0.226,0.225,0.227],[0.286,0.288,0.285],[0.333,0.336,0.335],[0.379,0.378,0.376],[0.415,0.418,0.417],[0.452,0.451,0.453]];   // trapdoor timer, s
const FF_TM=FF_T.map(r=>(r[0]+r[1]+r[2])/3);                                             // 0.226, 0.286, 0.335, 0.378, 0.417, 0.452 s
const FF_T2=FF_TM.map(t=>+Math.pow(+t.toFixed(3),2).toFixed(3));                          // 0.051, 0.082, 0.112, 0.143, 0.174, 0.204 s²
let ffTable=null,ffPlotRows=()=>{};
{
  act('do','Your turn','Take your own readings','1. Drag the electromagnet to the first mark. Read h on the rule at the bottom of the ball and write it in metres. 2. Press Release and read the timer. Drop the ball three times at each of the six heights. 3. Fill in the table: the mean t and t², both to 3 decimal places.');
}
frameAct('do','animations/free-fall.html','measure&method=trap','Free-fall experiment: read the rule and the timer as a steel ball drops onto a trapdoor','free-fall',false);
{
  const body=act('do','Calculate','Your results table','Write h in metres to 3 decimal places and each time as the timer shows it, in s. Give the mean time and t² to 3 decimal places. Press Check.');
  const wrap=mk('div','table-scroll');body.appendChild(wrap);
  const cell=(c,k,lab)=>'<td><input class="calc-num-input" data-c="'+c+'" data-k="'+k+'" inputmode="decimal" autocomplete="off" aria-label="'+lab+'"></td>';
  const COLS=[['h','h (m)','Height'],['t0','t₁ (s)','First time'],['t1','t₂ (s)','Second time'],['t2','t₃ (s)','Third time'],['tm','Mean t (s)','Mean time'],['t2s','t² (s²)','Mean time squared']];
  wrap.innerHTML='<table class="units res-tbl ga-tbl ff-tbl"><thead><tr>'+COLS.map(c=>'<th>'+c[1]+'</th>').join('')+'</tr></thead><tbody>'+
    FF_H.map((x,k)=>'<tr>'+COLS.map(c=>cell(c[0],k,c[2]+', row '+(k+1))).join('')+'</tr>').join('')+'</tbody></table>';
  const inp=(c,k)=>$('input[data-c="'+c+'"][data-k="'+k+'"]',wrap), all=()=>$$('input',wrap);
  const val=e=>{const t=e.value.trim().replace(/[−–]/g,'-').replace(',','.');return t===''||!/^-?(\d+\.?\d*|\.\d+)$/.test(t)?NaN:parseFloat(t);};
  // h to the nearest millimetre; the times exactly; the mean and t² to 3 decimal places
  const want=(c,k)=>c==='h'?[FF_H[k],0.0011]:c==='tm'?[FF_TM[k],0.0006]:c==='t2s'?[FF_T2[k],0.0006]:[FF_T[k][+c[1]],0.0004];
  const show=(c,k)=>c==='h'?FF_H[k].toFixed(3):c==='tm'?FF_TM[k].toFixed(3):c==='t2s'?FF_T2[k].toFixed(3):FF_T[k][+c[1]].toFixed(3);
  const b=bar(body,[{label:'Check table',primary:true,fn:check},{label:'Clear',fn:reset}]);
  const ans=answerBtn(b,()=>{
    all().forEach(e=>{if(e.disabled)return;e.value=show(e.dataset.c,+e.dataset.k);e.disabled=true;e.classList.add('is-shown');e.classList.remove('is-wrong');});
    b.say('Answers shown (dashed). Now plot h against t² below.','');ffPlotRows();
  });
  function check(){
    let ok=0,bad=0,blank=0;
    all().forEach(e=>{
      if(e.disabled){ok++;return;}
      if(e.value.trim()===''){blank++;return;}
      const v=val(e),w=want(e.dataset.c,+e.dataset.k);
      if(isFinite(v)&&Math.abs(v-w[0])<=w[1]+1e-9){e.disabled=true;e.classList.remove('is-wrong');e.classList.add('pop');ok++;}
      else{bad++;e.classList.add('is-wrong');}
    });
    const n=all().length;
    if(ok===n){b.say('All correct. Now plot h against t².','good');celebrate(b.msg);ans.off();}
    else{b.say(ok+' of '+n+' correct'+(blank?', '+blank+' left blank':'')+'.'+(bad?' h in metres: 25.0 cm is 0.250 m. Square the mean time, then round t² to 3 decimal places.':''),bad?'bad':'');ans.on();}
    ffPlotRows();
  }
  // Show answer is always there for this table (as on CP15), so students can skip it and go on to the plot
  function reset(){all().forEach(e=>{e.value='';e.disabled=false;e.classList.remove('is-wrong','is-shown','pop');});ans.on();b.say('','');ffPlotRows();}
  all().forEach(e=>e.addEventListener('input',()=>e.classList.remove('is-wrong')));
  ans.on();
  const got=(c,k)=>{const e=inp(c,k);return e.value.trim()===''||!e.disabled?null:e.value.trim();};
  ffTable={h:k=>got('h',k),t2:k=>got('t2s',k)};
  track(body,{reset:reset,
    getState:()=>({v:all().map(e=>e.value),ok:all().map(e=>e.disabled),sh:all().map(e=>e.classList.contains('is-shown'))}),
    setState:s=>{reset();all().forEach((e,i)=>{if(!s||!s.v||typeof s.v[i]!=='string')return;e.value=s.v[i];if(s.ok&&s.ok[i]){e.disabled=true;if(s.sh&&s.sh[i])e.classList.add('is-shown');}});if(all().every(e=>e.disabled)){b.say('All correct. Now plot h against t².','good');ans.off();}ffPlotRows();},
    isDone:()=>all().every(e=>e.disabled)});
}
{
  const body=act('do','Explain','Why plot h against t²?','The ball starts from rest, so u = 0. It falls a distance s = h with acceleration a = g:');
  body.insertAdjacentHTML('beforeend',FR(
    '<div class="ln-steps"><span>s</span><span>=</span><span>ut + [[1|2]]at²</span>'+
    '<span>h</span><span>=</span><span>0 + [[1|2]]gt²</span>'+
    '<span>h</span><span>=</span><span>[[g|2]]t²</span></div>'+
    '<p class="act-intro">In the order of y = mx + c:</p>'+
    '<div class="ln-match"><span>h</span><span>=</span><span>[[g|2]]</span><span>t²</span><span>+</span><span>0</span>'+
    '<span>y</span><span>=</span><span>m</span><span>x</span><span>+</span><span>c</span></div>'+
    '<p class="act-intro">So h is directly proportional to t²: h against t² is a straight line through the origin with gradient = [[g|2]], and g = 2 × gradient. A line through six heights averages out the random errors in the times, and a straight line shows the acceleration is constant.</p>'));
}
{
  const body=act('do','Plot','Plot your results','Plot h against t² from your table as small crosses. Click the graph paper, or click it and then use the arrow keys and Enter. Click a cross to take it off.');
  // t² to 3 d.p. sits within 0.002 of a 0.005 grid line and h on a 0.05 line, so tol (half a small square) accepts a cross on the nearest line
  createPlot({host:body,next:' Now find g from the line of best fit below.',
    points:FF_H.map((h,k)=>({x:FF_T2[k],y:h})),
    rowText:p=>{const k=FF_T2.indexOf(p.x);return rowLab(k);},
    graph:{xMin:0,xMax:0.25,yMin:0,yMax:1.1,xTicks:[0,0.05,0.10,0.15,0.20,0.25],yTicks:[0,0.2,0.4,0.6,0.8,1.0],minor:[0.005,0.05],snap:[0.005,0.01],tol:[0.0025,0.012],xLabel:'t² (s²)',yLabel:'h (m)',W:560,H:340}});
  function rowLab(k){const t=ffTable&&ffTable.t2(k),h=ffTable&&ffTable.h(k);return 'Row '+(k+1)+': '+(t?'t² = '+t+' s²':'your t²')+', '+(h?'h = '+h+' m':'your h');}
  // the animation and the results table side by side, as on CP15
  {const fr=$('#panel-do .anim-wrap'),tb=$('#panel-do .ff-tbl').closest('.act'),yt=$('#panel-do .act[data-title="Take your own readings"]');
   if(fr&&tb){const sp=mk('div','hk-split'),left=mk('div','ga-left');fr.parentNode.insertBefore(sp,fr);sp.appendChild(left);if(yt)left.appendChild(yt);left.appendChild(fr);sp.appendChild(tb);}}
  ffPlotRows=()=>{$$('.plot-row',body).forEach((li,k)=>{const s=li.firstElementChild;if(s)s.textContent=rowLab(k);});};
  ffPlotRows();
}
{
  // best fit through the six points: gradient 4.897 m s⁻², intercept −0.0002 m; the line drawn through (0.050, 0.245) and (0.200, 0.980)
  const body=act('do','Calculate','g from your line','A good line of best fit through your points passes through (0.050, 0.245) and (0.200, 0.980).');
  createCalc({host:body,questions:[
    {q:'What is the gradient of the line?',unit:'m s⁻²',answer:4.90,working:'first point = (0.050, 0.245)<br>second point = (0.200, 0.980)<br>gradient = ?||gradient = [[change in h|change in t²]]<br>gradient = [[0.980 − 0.245|0.200 − 0.050]]<br>gradient = [[0.735|0.150]]<br>gradient = 4.90 m s⁻²',
     hints:['Rise over run: the change in h divided by the change in t², read from the two points.']},
    {q:'What is the acceleration of free fall, g?',unit:'m s⁻²',answer:9.80,working:'gradient = 4.90 m s⁻²<br>g = ?||gradient = [[g|2]]<br>4.90 = [[g|2]]<br>g = 2 × 4.90<br>g = 9.80 m s⁻²',
     hints:['h = [[g|2]]t², so the gradient is [[g|2]].']},
    {q:'What is the percentage difference between your value and the accepted value, 9.81 m s⁻²?',unit:'%',answer:0.10,working:'measured g = 9.80 m s⁻²<br>accepted g = 9.81 m s⁻²<br>percentage difference = ?||percentage difference = [[9.81 − 9.80|9.81]] × 100<br>percentage difference = 0.10%',
     hints:['Percentage difference = [[difference|accepted value]] × 100.']}
  ]});
}

/* ================= WATCH: the readings plotted for you ================= */
{
  act('experiment','Your turn','Watch the readings','Press Experiment. Drag the electromagnet to each of the six marks and press Release: the ball drops three times at each height, and the table and the graph of h against t² fill in by themselves. Then choose Light gate: the time the card blocks the beam gives its speed v, and v² against h has gradient 2g. Turn Experiment off and try Lets go late: where do the points go, and why is g too small?');
}
frameAct('experiment','animations/free-fall.html','exp&level=ial','Free-fall animation: a steel ball dropped from an electromagnet onto a trapdoor, or a card through a light gate, with a timer and a graph','free-fall',false);

/* ================= 5. ANALYSIS ================= */
function lab(g0,t,x,y){return '<circle cx="'+g0.gx(x)+'" cy="'+g0.gy(y)+'" r="13" fill="var(--panel)" stroke="var(--ink)" stroke-width="2"/><text x="'+g0.gx(x)+'" y="'+(g0.gy(y)+5)+'" text-anchor="middle" font-size="14" fill="var(--ink)">'+t+'</text>';}
function minorGrid(g0,o,dx,dy){let s='';
  for(let x=o.xMin+dx;x<o.xMax-1e-9;x+=dx)s+='<line class="g-grid" style="opacity:.4" x1="'+g0.gx(x)+'" x2="'+g0.gx(x)+'" y1="'+g0.gy(o.yMax)+'" y2="'+g0.gy(o.yMin)+'"/>';
  for(let y=o.yMin+dy;y<o.yMax-1e-9;y+=dy)s+='<line class="g-grid" style="opacity:.4" y1="'+g0.gy(y)+'" y2="'+g0.gy(y)+'" x1="'+g0.gx(o.xMin)+'" x2="'+g0.gx(o.xMax)+'"/>';
  return s;}
function crosses(g0,pts){return pts.map(p=>{const x=g0.gx(p[0]),y=g0.gy(p[1]);return '<path d="M'+(x-5)+','+(y-5)+' L'+(x+5)+','+(y+5)+' M'+(x+5)+','+(y-5)+' L'+(x-5)+','+(y+5)+'" stroke="var(--accent)" stroke-width="2.2" fill="none"/>';}).join('');}
{
  // the light gate: v² = 2gh, from Lan's readings with a card 6.0 cm tall (g = 9.81, rounded as a student would)
  const GA={xMin:0,xMax:1.0,yMin:0,yMax:20,xTicks:[0,0.2,0.4,0.6,0.8,1.0],yTicks:[0,4,8,12,16,20],xLabel:'h (m)',yLabel:'v² (m² s⁻²)',W:560,H:340};
  const body=act('graphs','Calculate','A light gate: v² against h','Lan drops a card through a light gate from rest, from six heights h above the gate. She finds the speed v at the gate from v = [[length of the card|time in the beam]], and plots v² against h.');
  const split=mk('div','graph-split');body.appendChild(split);
  const g0=lineGraph(Object.assign({points:[[0,0]]},GA));
  const P=[[0.20,4.0],[0.35,6.8],[0.50,9.9],[0.65,12.7],[0.80,15.6],[0.95,18.7]];
  split.appendChild(mk('div','graph-box',lineGraph(Object.assign({label:'v² against h for a card falling through a light gate: six crosses on a straight line through the origin and (1.00, 19.6)',
    segments:[{pts:[[0,0],[1.0,19.6]]}],extra:minorGrid(g0,GA,0.05,1)+crosses(g0,P)},GA)).svg));
  const side=mk('div','graph-side');split.appendChild(side);
  createCalc({host:side,questions:[
    {q:'Read v² from the line for h = 0.40 m, and find v.',unit:'m s⁻¹',answer:2.80,working:'h = 0.40 m<br>v = ?||read up from h = 0.40 m to the line<br>v² = 7.8 m² s⁻²<br>v = √7.8<br>v = 2.8 m s⁻¹',
     hints:['Read up from h = 0.40 m to the line, then across to the v² axis.','v is the square root of v².']},
    {q:'What is the gradient of the line?',unit:'m s⁻²',answer:19.6,working:'first point = (0, 0)<br>second point = (1.00, 19.6)<br>gradient = ?||gradient = [[change in v²|change in h]]<br>gradient = [[19.6 − 0|1.00 − 0]]<br>gradient = 19.6 m s⁻²',
     hints:['Use two points far apart on the line, not two of the crosses.']},
    {q:'Use the gradient to find g.',unit:'m s⁻²',answer:9.80,working:'gradient = 19.6 m s⁻²<br>g = ?||v² = u² + 2as<br>u = 0, a = g, s = h, so v² = 2gh<br>gradient = 2g<br>19.6 = 2g<br>g = [[19.6|2]]<br>g = 9.80 m s⁻²',
     hints:['From rest, v² = u² + 2as becomes v² = 2gh.','So the gradient of v² against h is 2g.']}
  ]});
}
{
  // a systematic error in h: every height measured 4.0 cm too large, so h = 4.905t² + 0.040
  const GB={xMin:0,xMax:0.25,yMin:0,yMax:1.2,xTicks:[0,0.05,0.10,0.15,0.20,0.25],yTicks:[0,0.2,0.4,0.6,0.8,1.0,1.2],xLabel:'t² (s²)',yLabel:'h (m)',W:560,H:340};
  const body=act('graphs','Calculate','A line that misses the origin','Rohan measured each height from the bottom of the electromagnet to the trapdoor, not from the bottom of the ball. His graph of h against t² is shown.');
  const split=mk('div','graph-split');body.appendChild(split);
  const g0=lineGraph(Object.assign({points:[[0,0]]},GB));
  const P=[[0.040,0.236],[0.071,0.388],[0.101,0.536],[0.132,0.687],[0.163,0.840],[0.194,0.992]];
  split.appendChild(mk('div','graph-box',lineGraph(Object.assign({label:'h against t² for Rohan’s readings: a straight line through (0, 0.040) and (0.200, 1.020), crossing the h axis above the origin',
    segments:[{pts:[[0,0.040],[0.2,1.020]]}],extra:minorGrid(g0,GB,0.01,0.02)+crosses(g0,P)},GB)).svg));
  const side=mk('div','graph-side');split.appendChild(side);
  createCalc({host:side,questions:[
    {q:'Where does the line cross the h axis?',unit:'m',answer:0.040,working:'read the h axis where t² = 0<br>intercept = 0.040 m',
     hints:['The intercept is the value of h where the line meets the h axis, at t² = 0.']},
    {q:'What is the gradient of the line?',unit:'m s⁻²',answer:4.90,working:'first point = (0, 0.040)<br>second point = (0.200, 1.020)<br>gradient = ?||gradient = [[change in h|change in t²]]<br>gradient = [[1.020 − 0.040|0.200 − 0]]<br>gradient = [[0.980|0.200]]<br>gradient = 4.90 m s⁻²',
     hints:['Rise over run: the change in h divided by the change in t².']},
    {q:'Find g from Rohan’s graph.',unit:'m s⁻²',answer:9.80,working:'gradient = 4.90 m s⁻²<br>g = ?||gradient = [[g|2]]<br>4.90 = [[g|2]]<br>g = 2 × 4.90<br>g = 9.80 m s⁻²',
     hints:['The gradient is still [[g|2]].']}
  ]});
}
{
  const body=act('graphs','Multiple choice','What the intercept shows','Look at Rohan’s graph: the line has the right gradient but does not pass through the origin.');
  createPredict({host:body,q:'What does the intercept of 0.040 m tell you about Rohan’s readings?',options:[
    {text:'Every h is 0.040 m too large; the gradient is unchanged',correct:true},
    {text:'The ball was already moving when the timer started',why:'A ball already moving at the start would give h = ut + [[1|2]]gt², which is not a straight line against t².'},
    {text:'Every time is too short, so the value of g is too large',why:'The gradient, and so g, is the same as for correct readings. Adding the same amount to every time would also bend the line.'}
  ],explain:'Measuring from the electromagnet adds the same distance (the size of the ball) to every height: a systematic error. It moves the whole line up by 0.040 m but leaves its gradient, and so g, unchanged. Working out g = [[2h|t²]] from one drop would give too large a value.'});
}

/* ================= 6. CALCULATE ================= */
const PLANETS=[['the Moon',1.62],['Mars',3.71],['Titan',1.35]];
const fq1=rnd=>{   // h = ½gt²: g from one drop (a probe on another world), or the time to fall in the laboratory
  const kind=calcPick(rnd,['g','t']);
  if(kind==='g'){
    const p=calcPick(rnd,PLANETS),h=calcPick(rnd,[0.80,1.20,1.50,2.00]),t=+Math.sqrt(2*h/p[1]).toFixed(2),half=0.5*t*t,g=h/half;
    return {q:`A lander on ${p[0]} drops a small steel weight from rest, ${h.toFixed(2)} m above the ground. A camera shows it takes ${t.toFixed(2)} s to reach the ground. Calculate the acceleration of free fall on ${p[0]}.`,unit:'m s⁻²',answer:+g.toPrecision(3),
      hints:['It starts from rest, so u = 0.','s = ut + [[1|2]]at², with s = h and a = g.'],
      working:`s = ${h.toFixed(2)} m<br>t = ${t.toFixed(2)} s<br>u = 0<br>g = ?||s = ut + [[1|2]]at²<br>${h.toFixed(2)} = 0 + [[1|2]] × g × ${t.toFixed(2)}²<br>${h.toFixed(2)} = ${nm(half,4)}g<br>g = [[${h.toFixed(2)}|${nm(half,4)}]]<br>g = ${nm(g,3)} m s⁻²`};
  }
  const h=calcPick(rnd,[0.45,0.60,0.75,0.90,1.20]),t2=2*h/GF,t=Math.sqrt(t2);
  return {q:`A steel ball is released from rest ${h.toFixed(2)} m above a trapdoor. Calculate the time the timer should show. g = 9.81 m s⁻².`,unit:'s',answer:+t.toPrecision(3),
    hints:['From rest, s = ut + [[1|2]]at² becomes h = [[1|2]]gt².','Find t² first, then take the square root.'],
    working:`s = ${h.toFixed(2)} m<br>u = 0<br>a = 9.81 m s⁻²<br>t = ?||s = ut + [[1|2]]at²<br>${h.toFixed(2)} = 0 + [[1|2]] × 9.81 × t²<br>${h.toFixed(2)} = 4.905t²<br>t² = [[${h.toFixed(2)}|4.905]]<br>t² = ${nm(t2,4)} s²<br>t = √${nm(t2,4)}<br>t = ${nm(t,3)} s`};
};
const fq2=rnd=>{   // one light gate: v = length ÷ time in the beam, then v² = 2gh
  const kind=calcPick(rnd,['v','g']),L=calcPick(rnd,[5.0,6.0,8.0,10.0]),h=calcPick(rnd,[0.30,0.45,0.60,0.75,0.90]);
  const tms=+(L/100/Math.sqrt(2*GF*h)*1000).toPrecision(3),v=L/100/(tms/1000),g=v*v/(2*h);
  const intro=`A card ${L.toFixed(1)} cm long is dropped from rest. It falls ${h.toFixed(2)} m before its middle reaches a light gate, and it blocks the beam for ${tms} ms.`;
  const w0=`L = ${L.toFixed(1)} cm = ${(L/100).toFixed(3)} m<br>t = ${tms} ms = ${nm(tms/1000,3)} s`;
  if(kind==='v')return {q:intro+' Calculate its speed at the light gate.',unit:'m s⁻¹',answer:+v.toPrecision(3),
    hints:['Change the length to metres and the time to seconds.','v = [[length of the card|time in the beam]].'],
    working:`${w0}<br>v = ?||v = [[L|t]]<br>v = [[${(L/100).toFixed(3)}|${nm(tms/1000,3)}]]<br>v = ${nm(v,3)} m s⁻¹`};
  return {q:intro+' Calculate the acceleration of free fall.',unit:'m s⁻²',answer:+g.toPrecision(3),
    hints:['First find the speed at the gate: v = [[length of the card|time in the beam]].','From rest, v² = u² + 2as becomes v² = 2gh.'],
    working:`${w0}<br>h = ${h.toFixed(2)} m<br>g = ?||v = [[L|t]]<br>v = [[${(L/100).toFixed(3)}|${nm(tms/1000,3)}]]<br>v = ${nm(v,4)} m s⁻¹<br>v² = u² + 2as<br>${nm(v,4)}² = 0 + 2 × g × ${h.toFixed(2)}<br>${nm(v*v,4)} = ${(2*h).toFixed(2)}g<br>g = [[${nm(v*v,4)}|${(2*h).toFixed(2)}]]<br>g = ${nm(g,3)} m s⁻²`};
};
const fq3=rnd=>{   // two light gates: the speed through each, and their separation, give a from v² = u² + 2as
  const kind=calcPick(rnd,['speeds','times']),u0=calcPick(rnd,[1.2,1.5,1.8,2.1]),s=calcPick(rnd,[0.300,0.400,0.500,0.600]);
  if(kind==='speeds'){
    const u=u0,v=+Math.sqrt(u*u+2*GF*s).toPrecision(3),a=(v*v-u*u)/(2*s);
    return {q:`A metal cylinder falls down a tube through two light gates ${(s*100).toFixed(1)} cm apart. Its speed is ${u.toFixed(2)} m s⁻¹ through the top gate and ${v.toFixed(2)} m s⁻¹ through the bottom gate. Calculate its acceleration.`,unit:'m s⁻²',answer:+a.toPrecision(3),
      hints:['The speed at the top gate is u, and at the bottom gate v.','v² = u² + 2as, with s the distance between the gates in metres.'],
      working:`u = ${u.toFixed(2)} m s⁻¹<br>v = ${v.toFixed(2)} m s⁻¹<br>s = ${s.toFixed(3)} m<br>a = ?||v² = u² + 2as<br>${v.toFixed(2)}² = ${u.toFixed(2)}² + 2 × a × ${s.toFixed(3)}<br>${nm(v*v,4)} = ${nm(u*u,4)} + ${(2*s).toFixed(3)}a<br>${(2*s).toFixed(3)}a = ${nm(v*v-u*u,4)}<br>a = [[${nm(v*v-u*u,4)}|${(2*s).toFixed(3)}]]<br>a = ${nm(a,3)} m s⁻²`};
  }
  const L=calcPick(rnd,[4.0,5.0,6.0]),u=u0,v=Math.sqrt(u*u+2*GF*s),t1=+(L/100/u*1000).toPrecision(3),t2=+(L/100/v*1000).toPrecision(3);
  const uu=L/100/(t1/1000),vv=L/100/(t2/1000),a=(vv*vv-uu*uu)/(2*s);
  return {q:`A cylinder ${L.toFixed(1)} cm long falls through two light gates ${(s*100).toFixed(1)} cm apart. It blocks the top beam for ${t1} ms and the bottom beam for ${t2} ms. Calculate its acceleration.`,unit:'m s⁻²',answer:+a.toPrecision(3),
    hints:['Find the speed through each gate: v = [[length of the cylinder|time in the beam]].','Then v² = u² + 2as, with u the speed at the top gate.'],
    working:`L = ${(L/100).toFixed(3)} m<br>t₁ = ${nm(t1/1000,3)} s<br>t₂ = ${nm(t2/1000,3)} s<br>s = ${s.toFixed(3)} m<br>a = ?||u = [[${(L/100).toFixed(3)}|${nm(t1/1000,3)}]]<br>u = ${nm(uu,4)} m s⁻¹<br>v = [[${(L/100).toFixed(3)}|${nm(t2/1000,3)}]]<br>v = ${nm(vv,4)} m s⁻¹<br>v² = u² + 2as<br>${nm(vv,4)}² = ${nm(uu,4)}² + 2 × a × ${s.toFixed(3)}<br>${nm(vv*vv,4)} = ${nm(uu*uu,4)} + ${(2*s).toFixed(3)}a<br>a = [[${nm(vv*vv-uu*uu,4)}|${(2*s).toFixed(3)}]]<br>a = ${nm(a,3)} m s⁻²`};
};
const SPREAD=[[-0.002,0.003,0],[0.002,-0.003,0.001],[-0.001,0.004,0],[0.003,-0.001,0.001]];
const fq4=rnd=>{   // repeat times: half the range as the uncertainty, then the percentage uncertainty in t or in g
  const kind=calcPick(rnd,['t','g']),h=calcPick(rnd,[0.400,0.500,0.600,0.800]),d=calcPick(rnd,SPREAD),t0=+Math.sqrt(2*h/GF).toFixed(3);
  const ts=d.map(x=>+(t0+x).toFixed(3)),mean=(ts[0]+ts[1]+ts[2])/3,half=(Math.max(...ts)-Math.min(...ts))/2,pt=half/mean*100;
  const intro=`Three drops from the same height give times of ${ts.map(x=>x.toFixed(3)).join(' s, ')} s.`;
  const wt=`t₁ = ${ts[0].toFixed(3)} s<br>t₂ = ${ts[1].toFixed(3)} s<br>t₃ = ${ts[2].toFixed(3)} s`;
  const steps=`mean t = [[${ts[0].toFixed(3)} + ${ts[1].toFixed(3)} + ${ts[2].toFixed(3)}|3]]<br>mean t = ${nm(mean,4)} s<br>uncertainty = [[${Math.max(...ts).toFixed(3)} − ${Math.min(...ts).toFixed(3)}|2]]<br>uncertainty = ${half.toFixed(4)} s<br>percentage uncertainty in t = [[${half.toFixed(4)}|${nm(mean,4)}]] × 100<br>percentage uncertainty in t = ${nm(pt,3)}%`;
  if(kind==='t')return {q:intro+' Calculate the percentage uncertainty in the mean time, using half the range.',unit:'%',answer:+pt.toPrecision(3),
    hints:['The uncertainty is half the range: half of (largest − smallest).','Percentage uncertainty = [[uncertainty|mean]] × 100.'],
    working:`${wt}<br>percentage uncertainty = ?||${steps}`};
  const ph=calcPick(rnd,[0.1,0.2,0.3]),pg=ph+2*pt;
  return {q:intro+` The percentage uncertainty in h is ${ph.toFixed(1)}%. g is found from h = ½gt². Calculate the percentage uncertainty in g.`,unit:'%',answer:+pg.toPrecision(3),
    hints:['First find the percentage uncertainty in the mean time, using half the range.','t is squared, so its percentage uncertainty counts twice: add 2 × (% in t) to the % in h.'],
    working:`${wt}<br>percentage uncertainty in h = ${ph.toFixed(1)}%<br>percentage uncertainty in g = ?||${steps}<br>percentage uncertainty in g = ${ph.toFixed(1)} + 2 × ${nm(pt,3)}<br>percentage uncertainty in g = ${nm(pg,3)}%`};
};
// One question per card, with hints (Alex, 10 Dec 2026); New problem gives another version. No equation shows until Hint.
calcCards('calculate',[
  {title:'One drop',intro:'',gen:fq1,seed:3},
  {title:'One light gate',intro:'',gen:fq2,seed:2},
  {title:'Two light gates',intro:'',gen:fq3,seed:5},
  {title:'Uncertainty from repeats',intro:'',gen:fq4,seed:1}
]);

/* ================= 7. ACCURACY AND SAFETY ================= */
{
  const body=act('accuracy','Sort','Why each step is done','Sort each card into the right bin, then press Check.');
  createSortGame({host:body,cats:[
    {id:'a',label:'Better results',hint:'Cuts the error or uncertainty in h, t or g',color:'--c1',soft:'--c1-soft'},
    {id:'s',label:'Keeps people safe',hint:'Stops an accident',color:'--c3',soft:'--c3-soft'}
  ],items:[
    {id:'1',text:'Use an electronic timer started by the switch, not a stopwatch, so there is no reaction time',cat:'a'},
    {id:'2',text:'Measure h from the bottom of the ball, with your eye level with it',cat:'a'},
    {id:'3',text:'Check the rule is vertical with a set square',cat:'a'},
    {id:'4',text:'Use a small, dense steel ball, so air resistance is negligible',cat:'a'},
    {id:'5',text:'Drop the ball three times from each height and use the mean time',cat:'a'},
    {id:'6',text:'Use at least six heights over a wide range and find g from the gradient',cat:'a'},
    {id:'7',text:'Clamp the stand to the bench, or weight its base, so it cannot topple',cat:'s'},
    {id:'8',text:'Catch the ball in a tray of sand, so it cannot roll onto the floor and trip someone',cat:'s'},
    {id:'9',text:'Switch off the electromagnet between drops, as its coil gets hot',cat:'s'}
  ]});
}
{
  const body=act('accuracy','Multiple choice','A value that is too large','Priya works out g = [[2h|t²]] from one drop and gets 10.4 m s⁻².');
  createPredict({host:body,q:'Which of these could explain why her value is greater than 9.81 m s⁻²?',options:[
    {text:'She measured h from the top of the ball instead of the bottom',correct:true},
    {text:'The electromagnet let go of the ball a moment after the timer started',why:'Then the timer runs before the ball falls, so t is too long and g = [[2h|t²]] comes out too small.'},
    {text:'Air resistance on the ball was not negligible',why:'Air resistance makes the ball take longer to fall, so g comes out too small.'},
    {text:'The trapdoor took a moment to open after the ball reached it',why:'The timer stops late, so t is too long and g comes out too small.'}
  ],explain:'Measuring to the top of the ball makes h larger than the distance the ball really falls, so [[2h|t²]] is too large. Every other option makes the measured time too long, which gives a value that is too small.'});
}

/* ================= EXAM PRACTICE ================= */
{
  const body=act('exam','Exam style','Free fall with a light gate','Nadia drops a card 8.0 cm long from rest through a light gate. She measures the height h that the card falls before its middle reaches the beam, and the time t that the card blocks the beam. She repeats this for five heights.');
  body.appendChild(resTable(['h (m)','0.20','0.35','0.50','0.65','0.80'],[['t (ms)','40.4','30.5','25.5','22.4','20.2'],['v (m s⁻¹)','1.98','2.62',null,'3.57','3.96']]));
  body.appendChild(mk('p','sub','(a) 1 mark'));
  createCalc({host:body,questions:[
    {q:'Calculate the missing speed v for h = 0.50 m.',unit:'m s⁻¹',answer:3.14,working:'L = 0.080 m<br>t = 25.5 ms = 0.0255 s<br>v = ?||v = [[L|t]]<br>v = [[0.080|0.0255]]<br>v = 3.14 m s⁻¹'}
  ]});
  examPart(body,'(b) 2 marks','Explain why a graph of v² against h should be a straight line through the origin.',[
    'v² = u² + 2as with u = 0 (released from rest), s = h and a = g, so v² = 2gh.',
    'g is constant, so v² is (directly) proportional to h: compare with y = mx, gradient 2g (and no intercept).'
  ]);
  body.appendChild(mk('p','sub','(c) 3 marks'));
  createCalc({host:body,questions:[
    {q:'Use the readings for h = 0.20 m and h = 0.80 m to calculate a value for g.',unit:'m s⁻²',answer:9.80,working:'v at 0.20 m = 1.98 m s⁻¹<br>v at 0.80 m = 3.96 m s⁻¹<br>g = ?||gradient = [[3.96² − 1.98²|0.80 − 0.20]]<br>gradient = [[15.68 − 3.920|0.60]]<br>gradient = 19.60 m s⁻²<br>gradient = 2g<br>g = [[19.60|2]]<br>g = 9.80 m s⁻²',
     hints:['Work out v² for each row.','The gradient of v² against h is 2g.']}
  ]});
  examPart(body,'(d) 2 marks','Explain why Nadia uses a light gate and timer rather than a stopwatch to measure t.',[
    't is only about 20–40 ms, much shorter than a human reaction time (about 0.2 s).',
    'A stopwatch would give large (random) errors, so the light gate gives a much smaller uncertainty in t.'
  ]);
  examPart(body,'(e) 2 marks','Explain why Nadia measures h to the middle of the card, not to its bottom edge.',[
    '[[L|t]] is the mean speed of the card while it blocks the beam.',
    'The card is speeding up, so this is (very close to) its speed when its middle passes the beam, which is the speed after it has fallen h.'
  ]);
  examPart(body,'(f) 6 marks','Nadia’s teacher suggests a second method, with an electromagnet, a steel ball, a trapdoor switch and an electronic timer. Describe how she could use it to obtain an accurate value for g.',[
    'Clamp the electromagnet above the trapdoor; clamp a metre rule beside them and check it is vertical with a set square.',
    'Measure h from the bottom of the ball to the trapdoor, with the eye level with the bottom of the ball (to avoid parallax).',
    'Press the switch: the electromagnet releases the ball and starts the timer at the same moment; the ball opens the trapdoor, which stops the timer; record t.',
    'Repeat three times for each height and find the mean t; use at least six heights over a wide range.',
    'Plot h against t²: a straight line through the origin with gradient [[g|2]], so g = 2 × gradient.',
    'Safety: clamp the stand so it cannot topple, and catch the ball (e.g. in a tray of sand) so it cannot roll onto the floor.'
  ]);
}
