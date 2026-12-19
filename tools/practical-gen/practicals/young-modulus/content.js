/* IAL CP3 Determine the Young modulus of a material (spec point 31, with 28, 29 and 30).
   Built on the CP15 model (gamma-absorption), copied from the CP1 page (free-fall). E = stress/strain = Fx/(AΔx), so
   F = (EA/x)Δx: a graph of F against Δx is a straight line through the origin with gradient EA/x, and E = gradient × x/A.
   The Do the Experiment tab frames animations/young-modulus.html?show=measure (always copper, 0.19 mm, x = 3.000 m), whose fixed
   readings must match YM_R, YM_D and YM_X below (MEAS_R[1] to MEAS_R[6], MEAS_D and MEAS_X in the animation; tools/CORE-PRACTICALS.md,
   "Measure modes"). The hanger (100 g) is a small starting load that makes the wire taut and straight: x and the first marker reading
   are taken with it on, F is the force added after it, and Δx is measured from that first reading (Alex, 20 Dec 2026, from 5j).
   Written on 20 Dec 2026 (TODO 5j, Opus, school account). Question kinds and wording from the IAL Past Paper Index and these
   mark schemes: WPH11 Jun 2019 Q16 (diameter: micrometer, different orientations and positions, mean; E = gradient × l/A from
   the linear section; *long and thin: larger extension, extension ∝ length and ∝ 1/area, lower percentage uncertainty),
   Jan 2020 Q18 (mean diameter, A = πd²/4; E = gradient × g × x/A from m against Δx; a shorter wire gives a greater gradient,
   the Young modulus the same), Oct 2021 Q14 (limit of proportionality: the point beyond which force is no longer proportional
   to extension; gradient from a large triangle; E = gradient × x/A; a load is safe if the stress stays below the breaking
   stress), Jan 2024 Q17 (several positions and orientations; goggles because the wire could break; a vernier has a better
   resolution, so a smaller percentage uncertainty; deduce the metal from E), Jun 2024 Q16 (*measurements and analysis, IC1 to
   IC6: original length from the clamp to the marker, extension from the marker, W = mg, area from the diameter, stress and
   strain or a graph of F against extension, E from the gradient; extension of a wire from E), Jan 2026 Q16 (a small mass makes
   the string taut, so a starting load; longer length or no parallax for a smaller uncertainty; deduce the material), Oct 2019 Q3 (mean diameter
   leaving out an anomalous reading), Oct 2020 Q19 and Jan 2021 Q16 (E from a stress–strain graph), Oct 2022 Q12 (breaking
   stress: can the wire hold the load?); 8PH0/02 Jun 2019 Q9 and Jun 2024 Q12 (derive E = gradient × x/A; a thinner wire needs
   smaller forces); 9PH0/03 Jun 2023 Q5 and Jun 2024 Q1 (long and thin; read the marker at eye level; load and unload).
   Reserved papers (IAL 2020 onwards): wording only, never their scenarios or numbers. */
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
const SUP='⁰¹²³⁴⁵⁶⁷⁸⁹';
const sup=n=>(n<0?'⁻':'')+String(Math.abs(n)).replace(/\d/g,d=>SUP[d]);
// sci(2.835e-8,4) = "2.835 × 10⁻⁸"
function sci(v,n){let e=Math.floor(Math.log10(Math.abs(v))),m=v/Math.pow(10,e);if(+Math.abs(m).toPrecision(n)>=10){m/=10;e++;}return (+m).toPrecision(n)+' × 10'+sup(e);}
const GF=9.81;

/* ================= 1. OVERVIEW ================= */
{
  const body=act('overview','Fill in the blanks','The practical in one passage','Drag a word into each gap, or tap a word and then tap a gap. Some words are not needed.');
  const parts=[
    'A long, thin copper wire is clamped at one end and passes over a ',['b1','pulley'],' to a hanger of 100 g masses. Its diameter is measured with a ',['b2','micrometer'],
    ' at several places along the wire and in different directions, and the mean is used to find the cross-sectional area A. The original length x is measured from the clamp to a ',['b3','marker'],
    ' on the wire, with the hanger already on as a small starting load to make the wire ',['b7','taut'],' and straight. Each 100 g added after it adds a force F = mg, and the extension Δx is read from the marker against a millimetre rule. Since E = [[stress|strain]] = [[Fx|AΔx]], a graph of F against Δx is a straight line through the origin with gradient [[EA|x]], so E = gradient × [[x|A]]. Only the straight part, below the limit of ',['b4','proportionality'],
    ', is used. The wire is long and thin so that the extension is large and its percentage ',['b5','uncertainty'],' is small. The masses are taken off again to check the wire returns to its original length, and ',['b6','goggles'],' are worn in case the wire snaps.'
  ];
  const cloze=mk('div','cloze'),slots=[],chips=[];
  parts.forEach(p=>{
    if(typeof p==='string')cloze.insertAdjacentHTML('beforeend',FR(p));
    else{const s=mk('span','blank');cloze.appendChild(s);slots.push({id:p[0],el:s,answer:p[1]});chips.push({id:'c-'+p[0],text:p[1]});}
  });
  ['metre rule','clamp','error','gloves','slack'].forEach((t,i)=>chips.push({id:'d'+i,text:t}));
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
    {id:'a',text:'Clamp one end of a long copper wire between wooden blocks, pass it over a pulley at the end of the bench and fix a marker on the wire above a millimetre rule.'},
    {id:'b',text:'Measure the diameter with a micrometer at three places along the wire, turning it to a different direction each time, and find the mean.'},
    {id:'h',text:'Hang the empty hanger on the wire as a small starting load, so the wire is taut and straight.'},
    {id:'c',text:'Measure the original length x from the clamp to the marker with a tape measure.'},
    {id:'d',text:'Read the marker against the rule, with your eye directly above the marker.'},
    {id:'e',text:'Add 100 g masses one at a time, waiting for the marker to settle and reading it each time.'},
    {id:'f',text:'Take the masses off one at a time and read the marker again, to check it goes back to its first reading.'},
    {id:'g',text:'Work out each force F = mg and extension Δx, plot F against Δx, and find E = gradient × [[x|A]] from the straight part.'}
  ],constraints:[['a','h'],['h','c'],['h','d'],['b','e'],['c','e'],['d','e'],['e','f'],['f','g']],
  why:'The starting load goes on before x and the first marker reading are taken, because a slack wire is not straight, so its length and the marker reading would not be true. The diameter can be measured at any point before the masses go on, and the unloading readings come after the loading ones.'});
}
{
  const body=act('method','Match','What each piece of equipment is for','Pair each piece of equipment with its job. Drag one card onto the other, or tap one card and then the other.');
  createMatchGame({host:body,leftTitle:'Equipment',rightTitle:'Its job',pairs:[
    {id:'m',l:'Micrometer',r:'Measures the diameter of the wire to 0.01 mm, so the area can be found'},
    {id:'t',l:'Tape measure',r:'Measures the original length x from the clamp to the marker'},
    {id:'r',l:'Marker and millimetre rule',r:'Show how far the wire has stretched: the extension Δx'},
    {id:'p',l:'Pulley',r:'Turns the wire downwards so the weight of the masses pulls along it'},
    {id:'h',l:'Hanger',r:'A small starting load that keeps the wire taut and straight'},
    {id:'w',l:'100 g masses',r:'Each one adds a known force, F = mg'},
    {id:'g',l:'Goggles',r:'Protect your eyes if the wire snaps'}
  ]});
}

/* ================= DO THE EXPERIMENT ================= */
// The student reads the tape, the micrometer and the marker in the animation's measure mode (?show=measure).
// YM_R, YM_D and YM_X must match MEAS_R, MEAS_D and MEAS_X in animations/young-modulus.html.
const YM_X=3.000;                                         // tape at the marker: 300.0 cm
const YM_D=[0.19,0.18,0.20];                              // micrometer at places 1, 2 and 3, mm (mean 0.19 mm)
const YM_R=[21.0,22.0,22.5,23.5,24.5,25.5];              // marker with the hanger on and 0 to 500 g added, mm; the same when unloading
const YM_M=[0,100,200,300,400,500];                       // mass added after the hanger, g
const YM_F=YM_M.map(m=>+(m/1000*GF).toFixed(3));          // 0.000, 0.981, 1.962, 2.943, 3.924, 4.905 N
const YM_E=YM_R.map(r=>+(r-YM_R[0]).toFixed(1));          // extension: 0, 1.0, 1.5, 2.5, 3.5, 4.5 mm
let ymTable=null,ymPlotRows=()=>{};
{
  act('do','Your turn','Take your own readings','The hanger (100 g) is already on as a small starting load: a slack wire is not straight, so x and the marker would not be read true. 1. Read the tape at the marker, and the micrometer at each of the three places. 2. Read the marker, then press Add 100 g and read it again, up to 500 g added. Take the masses off one at a time and read it each time. 3. Fill in the table: F = mg for the mass added, with g = 9.81 N kg⁻¹, and Δx = each loading reading minus the first reading.');
}
frameAct('do','animations/young-modulus.html','measure','Young modulus experiment: read the tape, the micrometer and the marker against a millimetre rule as masses are added to a copper wire','young-modulus',false);
{
  const body=act('do','Calculate','Your results table','Give x in metres to 3 decimal places and the diameters in mm. Give F in N to 3 decimal places and the readings and Δx in mm to 1 decimal place. Press Check.');
  const cell=(c,k,lab)=>'<td><input class="calc-num-input" data-c="'+c+'" data-k="'+k+'" inputmode="decimal" autocomplete="off" aria-label="'+lab+'"></td>';
  const wire=mk('div','table-scroll ym-wire');body.appendChild(wire);
  const WC=[['x','x (m)','Original length'],['d0','d₁ (mm)','First diameter'],['d1','d₂ (mm)','Second diameter'],['d2','d₃ (mm)','Third diameter'],['dm','Mean d (mm)','Mean diameter']];
  wire.innerHTML='<table class="units res-tbl ga-tbl ym-tbl"><thead><tr>'+WC.map(c=>'<th>'+c[1]+'</th>').join('')+'</tr></thead><tbody><tr>'+WC.map(c=>cell(c[0],0,c[2])).join('')+'</tr></tbody></table>';
  const wrap=mk('div','table-scroll');body.appendChild(wrap);
  const COLS=[['F','F (N)','Force'],['rl','Loading (mm)','Marker reading, loading'],['ru','Unloading (mm)','Marker reading, unloading'],['e','Δx (mm)','Extension']];
  wrap.innerHTML='<table class="units res-tbl ga-tbl ym-tbl"><thead><tr><th>m added (g)</th>'+COLS.map(c=>'<th>'+c[1]+'</th>').join('')+'</tr></thead><tbody>'+
    YM_M.map((m,k)=>'<tr><th scope="row">'+m+'</th>'+COLS.map(c=>cell(c[0],k,c[2]+', '+m+' g')).join('')+'</tr>').join('')+'</tbody></table>';
  const inp=(c,k)=>$('input[data-c="'+c+'"][data-k="'+k+'"]',body), all=()=>$$('input',body);
  const val=e=>{const t=e.value.trim().replace(/[−–]/g,'-').replace(',','.');return t===''||!/^-?(\d+\.?\d*|\.\d+)$/.test(t)?NaN:parseFloat(t);};
  // x to the nearest millimetre, the diameters exactly, F to 3 decimal places, the marker and Δx to 0.1 mm
  const want=(c,k)=>c==='x'?[YM_X,0.0011]:c==='dm'?[0.19,0.004]:c[0]==='d'?[YM_D[+c[1]],0.004]:c==='F'?[YM_F[k],0.0011]:c==='e'?[YM_E[k],0.04]:[YM_R[k],0.04];
  const show=(c,k)=>c==='x'?YM_X.toFixed(3):c==='dm'?'0.19':c[0]==='d'?YM_D[+c[1]].toFixed(2):c==='F'?YM_F[k].toFixed(3):c==='e'?YM_E[k].toFixed(1):YM_R[k].toFixed(1);
  const b=bar(body,[{label:'Check table',primary:true,fn:check},{label:'Clear',fn:reset}]);
  const ans=answerBtn(b,()=>{
    all().forEach(e=>{if(e.disabled)return;e.value=show(e.dataset.c,+e.dataset.k);e.disabled=true;e.classList.add('is-shown');e.classList.remove('is-wrong');});
    b.say('Answers shown (dashed). Now plot F against Δx below.','');ymPlotRows();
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
    if(ok===n){b.say('All correct. The marker went back to its first reading, '+YM_R[0].toFixed(1)+' mm, so the wire stayed elastic. Now plot F against Δx.','good');celebrate(b.msg);ans.off();}
    else{b.say(ok+' of '+n+' correct'+(blank?', '+blank+' left blank':'')+'.'+(bad?' x in metres: 300.0 cm is 3.000 m. F = mg with m in kg: 100 g is 0.100 kg. Δx is each loading reading minus the first reading, '+YM_R[0].toFixed(1)+' mm.':''),bad?'bad':'');ans.on();}
    ymPlotRows();
  }
  // Show answer is always there for this table (as on CP15), so students can skip it and go on to the plot
  function reset(){all().forEach(e=>{e.value='';e.disabled=false;e.classList.remove('is-wrong','is-shown','pop');});ans.on();b.say('','');ymPlotRows();}
  all().forEach(e=>e.addEventListener('input',()=>e.classList.remove('is-wrong')));
  ans.on();
  const got=(c,k)=>{const e=inp(c,k);return e.value.trim()===''||!e.disabled?null:e.value.trim();};
  ymTable={F:k=>got('F',k),e:k=>got('e',k)};
  track(body,{reset:reset,
    getState:()=>({v:all().map(e=>e.value),ok:all().map(e=>e.disabled),sh:all().map(e=>e.classList.contains('is-shown'))}),
    setState:s=>{reset();all().forEach((e,i)=>{if(!s||!s.v||typeof s.v[i]!=='string')return;e.value=s.v[i];if(s.ok&&s.ok[i]){e.disabled=true;if(s.sh&&s.sh[i])e.classList.add('is-shown');}});if(all().every(e=>e.disabled)){b.say('All correct. Now plot F against Δx.','good');ans.off();}ymPlotRows();},
    isDone:()=>all().every(e=>e.disabled)});
}
{
  const body=act('do','Explain','Why plot F against Δx?','Start from the definitions of stress, strain and the Young modulus:');
  body.insertAdjacentHTML('beforeend',FR(
    '<div class="ln-steps"><span>σ</span><span>=</span><span>[[F|A]]</span>'+
    '<span>ε</span><span>=</span><span>[[Δx|x]]</span>'+
    '<span>E</span><span>=</span><span>[[σ|ε]]</span>'+
    '<span>E</span><span>=</span><span>[[Fx|AΔx]]</span>'+
    '<span>F</span><span>=</span><span>[[EA|x]]Δx</span></div>'+
    '<p class="act-intro">In the order of y = mx + c:</p>'+
    '<div class="ln-match"><span>F</span><span>=</span><span>[[EA|x]]</span><span>Δx</span><span>+</span><span>0</span>'+
    '<span>y</span><span>=</span><span>m</span><span>x</span><span>+</span><span>c</span></div>'+
    '<p class="act-intro">F is the force added after the starting load and Δx the extension it causes. E, A and x stay the same, so F is directly proportional to Δx: F against Δx is a straight line through the origin with gradient = [[EA|x]], and E = gradient × [[x|A]]. A line through all the readings averages out the errors in single readings, and only its straight part, below the limit of proportionality, gives E.</p>'));
}
{
  const body=act('do','Plot','Plot your results','Plot F against Δx from your table as small crosses. Click the graph paper, or click it and then use the arrow keys and Enter. Click a cross to take it off.');
  // Δx sits on a 0.1 mm snap; F to 3 d.p. is never more than 0.01 N from a 0.02 N snap, and tol 0.025 N accepts the nearest one
  createPlot({host:body,next:' Now find E from the line of best fit below.',
    points:YM_E.map((e,k)=>({x:e,y:YM_F[k]})),
    rowText:p=>{const k=YM_F.indexOf(p.y);return rowLab(k);},
    graph:{xMin:0,xMax:5,yMin:0,yMax:6,xTicks:[0,1,2,3,4,5],yTicks:[0,1,2,3,4,5,6],minor:[0.2,0.2],snap:[0.1,0.02],tol:[0.05,0.025],xLabel:'Δx (mm)',yLabel:'F (N)',W:560,H:340}});
  function rowLab(k){const f=ymTable&&ymTable.F(k),e=ymTable&&ymTable.e(k);return YM_M[k]+' g added: '+(e?'Δx = '+e+' mm':'your Δx')+', '+(f?'F = '+f+' N':'your F');}
  // the animation and the results table side by side, as on CP15
  {const fr=$('#panel-do .anim-wrap'),tb=$('#panel-do .ym-tbl').closest('.act'),yt=$('#panel-do .act[data-title="Take your own readings"]');
   if(fr&&tb){const sp=mk('div','hk-split'),left=mk('div','ga-left');fr.parentNode.insertBefore(sp,fr);sp.appendChild(left);if(yt)left.appendChild(yt);left.appendChild(fr);sp.appendChild(tb);}}
  ymPlotRows=()=>{$$('.plot-row',body).forEach((li,k)=>{const s=li.firstElementChild;if(s)s.textContent=rowLab(k);});};
  ymPlotRows();
}
{
  // best fit through the origin: gradient Σxy/Σx² = 47.09/42.00 = 1.121 N mm⁻¹; the line drawn through (1.00, 1.12) and (5.00, 5.60).
  // A = π(0.19 × 10⁻³)²/4 = 2.835 × 10⁻⁸ m², E = 1120 × 3.000/2.835 × 10⁻⁸ = 1.19 × 10¹¹ Pa (the animation's copper: 1.20 × 10¹¹ Pa)
  const body=act('do','Calculate','E from your line','A good line of best fit through your points passes through (1.00, 1.12) and (5.00, 5.60).');
  createCalc({host:body,questions:[
    {q:'Use your mean diameter to calculate the cross-sectional area of the wire.',unit:'m²',answer:2.835e-8,working:'mean d = 0.19 mm<br>d = 0.19 × 10⁻³ m<br>A = ?||A = [[πd²|4]]<br>A = [[π × (0.19 × 10⁻³)²|4]]<br>A = 2.835 × 10⁻⁸ m²',
     hints:['Change the diameter to metres first: 1 mm = 10⁻³ m.','A = [[πd²|4]], which is the same as πr².']},
    {q:'What is the gradient of the line, in N m⁻¹?',unit:'N m⁻¹',answer:1120,working:'first point = (1.00, 1.12)<br>second point = (5.00, 5.60)<br>gradient = ?||gradient = [[change in F|change in Δx]]<br>gradient = [[5.60 − 1.12|5.00 − 1.00]]<br>gradient = [[4.48|4.00]]<br>gradient = 1.12 N mm⁻¹<br>gradient = 1120 N m⁻¹',
     hints:['Rise over run: the change in F divided by the change in Δx, read from the two points.','Δx is in mm: 1.12 N mm⁻¹ is 1120 N m⁻¹.']},
    {q:'Calculate the Young modulus of the copper.',unit:'Pa',answer:1.19e11,working:'gradient = 1120 N m⁻¹<br>x = 3.000 m<br>A = 2.835 × 10⁻⁸ m²<br>E = ?||gradient = [[EA|x]]<br>1120 = [[2.835 × 10⁻⁸E|3.000]]<br>E = [[1120 × 3.000|2.835 × 10⁻⁸]]<br>E = 1.19 × 10¹¹ Pa',
     hints:['F = [[EA|x]]Δx, so the gradient is [[EA|x]].','E = gradient × [[x|A]], with the gradient in N m⁻¹ and x in m.']}
  ]});
}

/* ================= WATCH: the readings plotted for you ================= */
{
  act('experiment','Your turn','Watch the readings','The Experiment is on, with the hanger already on as a starting load to keep the wire taut. Add the masses 100 g at a time, then take them off: each marker reading goes into the table and onto the graph by itself (crosses loading, circles unloading), and the best-fit line gives E. Then go past 600 g: where does the graph stop being straight, and what is left when the masses come off? Try a steel wire, a thicker wire or a shorter one: which change the gradient, and which change E?');
}
frameAct('experiment','animations/young-modulus.html','exp&level=ial','Young modulus animation: a copper, steel or brass wire loaded over a pulley, with the marker readings, a table and the force–extension or stress–strain graph','young-modulus',false);

/* ================= 5. ANALYSIS ================= */
function lab(g0,t,x,y){return '<circle cx="'+g0.gx(x)+'" cy="'+g0.gy(y)+'" r="13" fill="var(--panel)" stroke="var(--ink)" stroke-width="2"/><text x="'+g0.gx(x)+'" y="'+(g0.gy(y)+5)+'" text-anchor="middle" font-size="14" fill="var(--ink)">'+t+'</text>';}
function minorGrid(g0,o,dx,dy){let s='';
  for(let x=o.xMin+dx;x<o.xMax-1e-9;x+=dx)s+='<line class="g-grid" style="opacity:.4" x1="'+g0.gx(x)+'" x2="'+g0.gx(x)+'" y1="'+g0.gy(o.yMax)+'" y2="'+g0.gy(o.yMin)+'"/>';
  for(let y=o.yMin+dy;y<o.yMax-1e-9;y+=dy)s+='<line class="g-grid" style="opacity:.4" y1="'+g0.gy(y)+'" y2="'+g0.gy(y)+'" x1="'+g0.gx(o.xMin)+'" x2="'+g0.gx(o.xMax)+'"/>';
  return s;}
function crosses(g0,pts){return pts.map(p=>{const x=g0.gx(p[0]),y=g0.gy(p[1]);return '<path d="M'+(x-5)+','+(y-5)+' L'+(x+5)+','+(y+5)+' M'+(x+5)+','+(y-5)+' L'+(x-5)+','+(y+5)+'" stroke="var(--accent)" stroke-width="2.2" fill="none"/>';}).join('');}
{
  // a steel sample: straight to (1.5 × 10⁻³, 300 MPa), so E = 2.0 × 10¹¹ Pa; then a curve to the breaking stress, 480 MPa
  const GA={xMin:0,xMax:8,yMin:0,yMax:500,xTicks:[0,1,2,3,4,5,6,7,8],yTicks:[0,100,200,300,400,500],xLabel:'strain / 10⁻³',yLabel:'stress (MPa)',W:560,H:340};
  const body=act('graphs','Calculate','A stress–strain graph','Mei stretches a steel wire until it breaks and plots stress against strain. The wire breaks at the end of the curve.');
  const split=mk('div','graph-split');body.appendChild(split);
  const g0=lineGraph(Object.assign({points:[[0,0]]},GA));
  const end=g0.gx(7.6),ey=g0.gy(480);
  split.appendChild(mk('div','graph-box',lineGraph(Object.assign({label:'Stress against strain for a steel wire: a straight line from the origin to (1.5, 300), then a curve that flattens off to 480 MPa at a strain of 7.6 × 10⁻³, where the wire breaks',
    segments:[{pts:[[0,0],[1.5,300]]},{pts:[[1.5,300],[2.0,345],[2.5,375],[3,398],[4,430],[5,452],[6,467],[7,477],[7.6,480]]}],
    extra:minorGrid(g0,GA,0.2,20)+'<path d="M'+(end-6)+','+(ey-6)+' L'+(end+6)+','+(ey+6)+' M'+(end+6)+','+(ey-6)+' L'+(end-6)+','+(ey+6)+'" stroke="var(--ink)" stroke-width="2.2" fill="none"/>'},GA)).svg));
  const side=mk('div','graph-side');split.appendChild(side);
  createCalc({host:side,questions:[
    {q:'Use the straight part of the graph to find the Young modulus of the steel.',unit:'Pa',answer:2.0e11,working:'first point = (0, 0)<br>second point = (1.5 × 10⁻³, 300 × 10⁶ Pa)<br>E = ?||E = [[σ|ε]]<br>E = [[300 × 10⁶|1.5 × 10⁻³]]<br>E = 2.0 × 10¹¹ Pa',
     hints:['The Young modulus is the gradient of the straight part of a stress–strain graph.','Read the strain as 10⁻³ times the number on the axis, and the stress in MPa (10⁶ Pa).']},
    {q:'What is the stress at the limit of proportionality?',unit:'MPa',answer:300,working:'the line stops being straight at a strain of 1.5 × 10⁻³<br>stress at the limit of proportionality = 300 MPa',
     hints:['The limit of proportionality is where the graph stops being a straight line.']},
    {q:'A wire of this steel has a diameter of 0.40 mm. Calculate the largest force it can hold before it breaks.',unit:'N',answer:60.3,working:'breaking stress = 480 MPa = 480 × 10⁶ Pa<br>d = 0.40 × 10⁻³ m<br>F = ?||A = [[πd²|4]]<br>A = [[π × (0.40 × 10⁻³)²|4]]<br>A = 1.257 × 10⁻⁷ m²<br>σ = [[F|A]]<br>480 × 10⁶ = [[F|1.257 × 10⁻⁷]]<br>F = 480 × 10⁶ × 1.257 × 10⁻⁷<br>F = 60.3 N',
     hints:['The breaking stress is the stress where the wire breaks: the end of the curve.','σ = [[F|A]], with A = [[πd²|4]].']}
  ]});
}
{
  // two copper wires, d = 0.25 mm (A = 4.909 × 10⁻⁸ m²), E = 1.20 × 10¹¹ Pa: A is 2.00 m long (gradient 2.95 N mm⁻¹), B 1.00 m (5.90 N mm⁻¹)
  const GB={xMin:0,xMax:5,yMin:0,yMax:14,xTicks:[0,1,2,3,4,5],yTicks:[0,2,4,6,8,10,12,14],xLabel:'Δx (mm)',yLabel:'F (N)',W:560,H:340};
  const body=act('graphs','Calculate','Two lengths of the same wire','Arjun loads two copper wires of diameter 0.25 mm. Wire A is 2.00 m long and wire B is 1.00 m long. His graphs of F against Δx are shown.');
  const split=mk('div','graph-split');body.appendChild(split);
  const g0=lineGraph(Object.assign({points:[[0,0]]},GB));
  const PA=[[0.69,2],[1.35,4],[2.05,6],[2.70,8],[3.40,10]],PB=[[0.33,2],[0.69,4],[1.01,6],[1.37,8],[1.70,10]];
  split.appendChild(mk('div','graph-box',lineGraph(Object.assign({label:'F against Δx for two copper wires: line A, for the 2.00 m wire, goes through the origin and (4.00, 11.8); line B, for the 1.00 m wire, goes through the origin and (2.00, 11.8)',
    segments:[{pts:[[0,0],[4.0,11.8]]},{pts:[[0,0],[2.0,11.8]]}],extra:minorGrid(g0,GB,0.2,0.4)+crosses(g0,PA)+crosses(g0,PB)+lab(g0,'A',4.35,11.2)+lab(g0,'B',2.4,12.9)},GB)).svg));
  const side=mk('div','graph-side');split.appendChild(side);
  createCalc({host:side,questions:[
    {q:'What is the gradient of line A, in N m⁻¹?',unit:'N m⁻¹',answer:2950,working:'first point = (0, 0)<br>second point = (4.00 mm, 11.8 N)<br>gradient = ?||gradient = [[change in F|change in Δx]]<br>gradient = [[11.8 − 0|4.00 − 0]]<br>gradient = 2.95 N mm⁻¹<br>gradient = 2950 N m⁻¹',
     hints:['Use two points far apart on the line, not two of the crosses.','1 N mm⁻¹ = 1000 N m⁻¹.']},
    {q:'Use line A to calculate the Young modulus of the copper.',unit:'Pa',answer:1.20e11,working:'gradient = 2950 N m⁻¹<br>x = 2.00 m<br>d = 0.25 × 10⁻³ m<br>E = ?||A = [[πd²|4]]<br>A = [[π × (0.25 × 10⁻³)²|4]]<br>A = 4.909 × 10⁻⁸ m²<br>gradient = [[EA|x]]<br>2950 = [[4.909 × 10⁻⁸E|2.00]]<br>E = [[2950 × 2.00|4.909 × 10⁻⁸]]<br>E = 1.20 × 10¹¹ Pa',
     hints:['First find the cross-sectional area: A = [[πd²|4]].','The gradient of F against Δx is [[EA|x]].']}
  ]});
}
{
  const body=act('graphs','Multiple choice','The shorter wire','Look at line B, for the wire of the same copper that is half as long.');
  createPredict({host:body,q:'How do the gradient and the Young modulus from line B compare with those from line A?',options:[
    {text:'The gradient is twice as large; the Young modulus is the same',correct:true},
    {text:'The gradient is twice as large, so the Young modulus is twice as large',why:'E = gradient × [[x|A]]: the gradient doubles but x halves, so E is the same.'},
    {text:'The gradient is half as large; the Young modulus is the same',why:'Line B is steeper. Each newton stretches a shorter wire less, so the gradient is larger.'},
    {text:'The gradient and the Young modulus are both the same',why:'The extension is proportional to the original length, so the shorter wire stretches half as much and its line is twice as steep.'}
  ],explain:'A shorter wire gives a greater gradient, because the extension for each newton is proportional to the original length. The Young modulus is a property of the material, so it is the same: E = gradient × [[x|A]], and doubling the gradient while halving x leaves E unchanged.'});
}

/* ================= 6. CALCULATE ================= */
// A = πd²/4 and the working lines shared by the generators
const area=d=>Math.PI*Math.pow(d/1000,2)/4;                  // d in mm, A in m²
const wA=d=>`A = [[πd²|4]]<br>A = [[π × (${d} × 10⁻³)²|4]]<br>A = ${sci(area(d),4)} m²`;
const MATS=[['steel',2.0e11],['copper',1.2e11],['brass',1.0e11],['titanium',1.1e11],['aluminium',7.0e10],['nylon',3.0e9]];
const yq1=rnd=>{   // the extension of a wire from E (WPH11 Jun 2024 Q16(b), Oct 2020 Q15(c)(i), Jun 2026 Q19(b)): σ = F/A, ε = σ/E, Δx = εx
  const c=calcPick(rnd,[
    {who:'A steel cable lowers a Mars rover, whose weight on Mars is 930 N, from a hovering sky crane.',E:2.0e11,ds:[3.0,3.5,4.0],xs:[6.0,7.5,8.0],F:930,mat:'steel'},
    {who:'A nylon fishing line holds a fish of weight 18 N.',E:3.0e9,ds:[0.60,0.70,0.80],xs:[1.50,2.00,2.50],F:18,mat:'nylon'},
    {who:'A copper wire holds a lamp of weight 12 N from the ceiling.',E:1.2e11,ds:[0.50,0.60,0.80],xs:[1.20,1.50,1.80],F:12,mat:'copper'},
    {who:'A steel guitar string is tightened to a tension of 40 N.',E:2.0e11,ds:[0.40,0.45,0.50],xs:[0.640,0.650,0.660],F:40,mat:'steel'},
    {who:'A titanium tendon in a robot arm pulls with a force of 150 N.',E:1.1e11,ds:[0.80,1.0,1.2],xs:[0.30,0.40,0.50],F:150,mat:'titanium'}]);
  const d=calcPick(rnd,c.ds),x=calcPick(rnd,c.xs),F=+c.F.toPrecision(3),A=area(d),s=F/A,e=s/c.E,dx=e*x*1000;
  return {q:`${c.who} The ${c.mat} has a Young modulus of ${sci(c.E,2)} Pa. It is ${x.toFixed(x<1?3:2)} m long and ${d.toFixed(2)} mm in diameter. Calculate its extension in mm.`,unit:'mm',answer:+dx.toPrecision(3),
    hints:['Find the area, then the stress σ = [[F|A]].','Then the strain from E = [[σ|ε]], and the extension from ε = [[Δx|x]].'],
    working:`F = ${F} N<br>d = ${d.toFixed(2)} × 10⁻³ m<br>x = ${x} m<br>E = ${sci(c.E,2)} Pa<br>Δx = ?||${wA(d.toFixed(2))}<br>σ = [[F|A]]<br>σ = [[${F}|${sci(A,4)}]]<br>σ = ${sci(s,4)} Pa<br>E = [[σ|ε]]<br>${sci(c.E,2)} = [[${sci(s,4)}|ε]]<br>ε = ${sci(e,4)}<br>ε = [[Δx|x]]<br>${sci(e,4)} = [[Δx|${x}]]<br>Δx = ${sci(e*x,3)} m<br>Δx = ${nm(dx,3)} mm`};
};
const yq2=rnd=>{   // E from one loading (WPH11 Jun 2025 Q17(b), Jan 2026 Q16(c), 8PH0/02 Jun 2019 Q9(a)), then which material
  const m=calcPick(rnd,[MATS[0],MATS[1],MATS[2],MATS[4]]),d=calcPick(rnd,[0.40,0.50,0.60]),x=calcPick(rnd,[1.50,2.00,2.40,2.80]),F=calcPick(rnd,[8,10,12,15]);
  const dx=+(F/area(d)/m[1]*x*1000).toPrecision(3),A=area(d),s=F/A,e=dx/1000/x,E=s/e;
  return {q:`A wire ${x.toFixed(2)} m long and ${d.toFixed(2)} mm in diameter stretches by ${dx} mm when a force of ${F} N is applied. Calculate the Young modulus of the wire, and say which metal it is: steel 2.0 × 10¹¹ Pa, copper 1.2 × 10¹¹ Pa, brass 1.0 × 10¹¹ Pa, aluminium 7.0 × 10¹⁰ Pa.`,unit:'Pa',answer:+E.toPrecision(3),
    hints:['Stress σ = [[F|A]] and strain ε = [[Δx|x]], both in SI units.','E = [[σ|ε]]. Then pick the metal whose Young modulus is closest.'],
    working:`F = ${F} N<br>d = ${d.toFixed(2)} × 10⁻³ m<br>x = ${x.toFixed(2)} m<br>Δx = ${dx} × 10⁻³ m<br>E = ?||${wA(d.toFixed(2))}<br>σ = [[F|A]]<br>σ = [[${F}|${sci(A,4)}]]<br>σ = ${sci(s,4)} Pa<br>ε = [[Δx|x]]<br>ε = [[${dx} × 10⁻³|${x.toFixed(2)}]]<br>ε = ${sci(e,4)}<br>E = [[σ|ε]]<br>E = [[${sci(s,4)}|${sci(e,4)}]]<br>E = ${sci(E,3)} Pa, so the wire is ${m[0]}`};
};
const yq3=rnd=>{   // the area from repeat micrometer readings (WPH11 Jan 2020 Q18(b)(i), Oct 2025 A Q15(b)(i)); sometimes one is anomalous (Oct 2019 Q3)
  const base=calcPick(rnd,[0.22,0.25,0.28,0.32,0.36]),sp=calcPick(rnd,[[0,0.01,-0.01,0],[0.01,0,0,-0.01],[-0.01,0.01,0,0]]),anom=rnd()<0.5;
  const ds=sp.map(v=>+(base+v).toFixed(2)),k=Math.floor(rnd()*4);
  if(anom)ds[k]=+(base+0.09).toFixed(2);
  const use=anom?ds.filter((v,i)=>i!==k):ds,mean=use.reduce((a,v)=>a+v,0)/use.length,A=area(mean);
  return {q:`A student measures the diameter of a wire with a micrometer at four places: ${ds.map(v=>v.toFixed(2)).join(' mm, ')} mm. Calculate the cross-sectional area of the wire.`,unit:'m²',answer:+A.toPrecision(3),
    hints:[anom?'One reading does not fit the others: leave it out of the mean.':'Find the mean diameter first.','Change the mean to metres, then A = [[πd²|4]].'],
    working:`d = ${ds.map(v=>v.toFixed(2)).join(', ')} mm<br>A = ?||${anom?ds[k].toFixed(2)+' mm is anomalous, so leave it out<br>':''}mean d = [[${use.map(v=>v.toFixed(2)).join(' + ')}|${use.length}]]<br>mean d = ${nm(mean,3)} mm<br>${wA(nm(mean,3))}`};
};
const yq4=rnd=>{   // the breaking stress (WPH11 Oct 2021 Q14(c), Oct 2022 Q12(a)): the largest load, or the thinnest wire for a load
  const kind=calcPick(rnd,['F','d']),m=calcPick(rnd,[['steel',480e6],['copper',220e6],['aluminium',90e6],['titanium',900e6]]);
  if(kind==='F'){
    const d=calcPick(rnd,[0.30,0.50,0.80,1.0]),A=area(d),F=m[1]*A;
    return {q:`The breaking stress of ${m[0]} is ${m[1]/1e6} MPa. Calculate the largest force a ${m[0]} wire of diameter ${d.toFixed(2)} mm can hold without breaking.`,unit:'N',answer:+F.toPrecision(3),
      hints:['At the breaking stress, σ = [[F|A]].','Find A = [[πd²|4]] with d in metres.'],
      working:`breaking stress = ${m[1]/1e6} × 10⁶ Pa<br>d = ${d.toFixed(2)} × 10⁻³ m<br>F = ?||${wA(d.toFixed(2))}<br>σ = [[F|A]]<br>${m[1]/1e6} × 10⁶ = [[F|${sci(A,4)}]]<br>F = ${m[1]/1e6} × 10⁶ × ${sci(A,4)}<br>F = ${nm(F,3)} N`};
  }
  const W=calcPick(rnd,[50,80,120,200]),A=W/m[1],d=Math.sqrt(4*A/Math.PI)*1000;
  return {q:`A ${m[0]} wire must hold a load of ${W} N. The breaking stress of ${m[0]} is ${m[1]/1e6} MPa. Calculate the smallest diameter the wire can have, in mm.`,unit:'mm',answer:+d.toPrecision(3),
    hints:['At the breaking stress, σ = [[F|A]]: find the smallest area first.','Then A = [[πd²|4]] gives d.'],
    working:`F = ${W} N<br>breaking stress = ${m[1]/1e6} × 10⁶ Pa<br>d = ?||σ = [[F|A]]<br>${m[1]/1e6} × 10⁶ = [[${W}|A]]<br>A = [[${W}|${m[1]/1e6} × 10⁶]]<br>A = ${sci(A,4)} m²<br>A = [[πd²|4]]<br>${sci(A,4)} = [[πd²|4]]<br>d² = [[4 × ${sci(A,4)}|π]]<br>d = ${sci(d/1000,3)} m<br>d = ${nm(d,3)} mm`};
};
// One question per card, with hints (Alex, 10 Dec 2026); New problem gives another version. No equation shows until Hint.
calcCards('calculate',[
  {title:'Extension from the Young modulus',intro:'',gen:yq1,seed:3},
  {title:'Which metal?',intro:'',gen:yq2,seed:2},
  {title:'Area from the micrometer',intro:'',gen:yq3,seed:5},
  {title:'Breaking stress',intro:'',gen:yq4,seed:1}
]);

/* ================= 7. ACCURACY AND SAFETY ================= */
{
  const body=act('accuracy','Sort','Why each step is done','Sort each card into the right bin, then press Check.');
  createSortGame({host:body,cats:[
    {id:'a',label:'Better results',hint:'Cuts the error or uncertainty in d, x, Δx or E',color:'--c1',soft:'--c1-soft'},
    {id:'s',label:'Keeps people safe',hint:'Stops an accident',color:'--c3',soft:'--c3-soft'}
  ],items:[
    {id:'0',text:'Hang a small starting load on first, so the wire is taut and straight before x and the first reading are taken',cat:'a'},
    {id:'1',text:'Use a long wire, so the extension is larger and its percentage uncertainty smaller',cat:'a'},
    {id:'2',text:'Use a thin wire, so a small load gives a large stress and a large extension',cat:'a'},
    {id:'3',text:'Measure the diameter at several places and in different directions, and use the mean',cat:'a'},
    {id:'4',text:'Read the marker with your eye directly above it, to avoid parallax',cat:'a'},
    {id:'5',text:'Use only the straight part of the graph, below the limit of proportionality',cat:'a'},
    {id:'6',text:'Read the extension on a vernier scale, which has a better resolution than a millimetre rule',cat:'a'},
    {id:'7',text:'Wear goggles, in case the wire snaps',cat:'s'},
    {id:'8',text:'Put a box of sand or a tray under the masses, and keep your feet away from them',cat:'s'},
    {id:'9',text:'Clamp the wire and the pulley firmly to the bench, so nothing can fall',cat:'s'}
  ]});
}
{
  const body=act('accuracy','Multiple choice','A diameter that is too small','Leon measures the diameter at one place only, where the wire happens to be thinner: 0.18 mm instead of the true 0.20 mm.');
  createPredict({host:body,q:'What does this do to his value of the Young modulus?',options:[
    {text:'It is too large, because his area is too small',correct:true},
    {text:'It is too small, because his area is too small',why:'E = gradient × [[x|A]]: a smaller A gives a larger E, not a smaller one.'},
    {text:'It is unchanged, because the diameter does not affect the gradient',why:'The gradient is unchanged, but E = gradient × [[x|A]] still uses his area, which is too small.'},
    {text:'It is about 10% too large, because the diameter is 10% too small',why:'A depends on d², so a diameter 10% too small gives an area about 19% too small, and E about 23% too large.'}
  ],explain:'E = gradient × [[x|A]] and A = [[πd²|4]]. A diameter that is too small gives an area that is too small (by more, as d is squared), so E comes out too large. Measuring at several places and in different directions, and using the mean, cuts this error.'});
}

/* ================= EXAM PRACTICE ================= */
{
  // brass, E = 1.0 × 10¹¹ Pa, x = 2.80 m, d = 0.25 mm: gradient 1.753 N mm⁻¹, so Δx = 1.12 mm for each 0.20 kg
  const body=act('exam','Exam style','The Young modulus of a brass wire','Sofia hangs masses on a brass wire 2.80 m long, passing over a pulley. She first hangs a small starting load on the wire, then adds masses m and reads the extension Δx on a vernier scale, to 0.1 mm.');
  body.appendChild(resTable(['m (kg)','0','0.20','0.40','0.60','0.80'],[['F (N)','0','1.96','3.92','5.89','7.85'],['Δx (mm)','0','1.1','2.2',null,'4.5']]));
  body.appendChild(mk('p','sub','(a) 1 mark'));
  createCalc({host:body,questions:[
    {q:'Predict the missing extension for 0.60 kg.',unit:'mm',answer:3.36,working:'Δx for 0.80 kg = 4.5 mm<br>Δx for 0.60 kg = ?||Δx is proportional to F<br>Δx = [[0.60|0.80]] × 4.5<br>Δx = 3.4 mm',
     hints:['Below the limit of proportionality, Δx is proportional to F.']}
  ]});
  examPart(body,'(b) 2 marks','Show that the gradient of a graph of F against Δx is [[EA|x]], where A is the cross-sectional area of the wire.',[
    'E = [[σ|ε]], with σ = [[F|A]] and ε = [[Δx|x]], so E = [[Fx|AΔx]].',
    'Rearranged, F = [[EA|x]]Δx: compare with y = mx, so the gradient = [[EA|x]].'
  ]);
  body.appendChild(mk('p','sub','(c) 4 marks'));
  createCalc({host:body,questions:[
    {q:'The gradient of Sofia’s line is 1.75 N mm⁻¹, and the mean diameter of the wire is 0.25 mm. Calculate the Young modulus of brass.',unit:'Pa',answer:9.98e10,working:'gradient = 1.75 N mm⁻¹ = 1750 N m⁻¹<br>x = 2.80 m<br>d = 0.25 × 10⁻³ m<br>E = ?||A = [[πd²|4]]<br>A = [[π × (0.25 × 10⁻³)²|4]]<br>A = 4.909 × 10⁻⁸ m²<br>gradient = [[EA|x]]<br>1750 = [[4.909 × 10⁻⁸E|2.80]]<br>E = [[1750 × 2.80|4.909 × 10⁻⁸]]<br>E = 9.98 × 10¹⁰ Pa',
     hints:['Change the gradient to N m⁻¹ and the diameter to m.','E = gradient × [[x|A]].']}
  ]});
  examPart(body,'(d) 3 marks','Describe how Sofia should measure the diameter of the wire.',[
    'Use a micrometer (screw gauge).',
    'Measure at several positions along the wire, and in different orientations (turn the micrometer round the wire).',
    'Calculate the mean diameter.'
  ]);
  examPart(body,'(e) 2 marks','Explain why Sofia reads the extension on a vernier scale rather than a metre rule.',[
    'The vernier scale has a better resolution (0.1 mm instead of 1 mm).',
    'So the (percentage) uncertainty in each extension is smaller.'
  ]);
  examPart(body,'(f) 1 mark','Explain why Sofia hangs a small starting load on the wire before she measures its length.',[
    'To make the wire taut (straight), so its length and the first reading are measured accurately.'
  ]);
  examPart(body,'(g) 2 marks','After the last reading, Sofia takes the masses off one at a time and reads the scale again. Explain why.',[
    'To check the scale goes back to its first reading (zero extension).',
    'This shows the wire has not gone past its elastic limit, so the readings used are in the straight, elastic part.'
  ]);
  examPart(body,'(h) 6 marks','Describe the measurements Sofia makes, and how she uses them, to determine the Young modulus of the brass. Include one safety precaution.',[
    'Hang a small starting load on first so the wire is taut, then measure the original length x, from the clamp to the marker, with a tape measure.',
    'Measure the diameter with a micrometer at several places and orientations, find the mean and calculate the cross-sectional area, A = [[πd²|4]].',
    'Add masses one at a time and calculate each force (weight) from W = mg.',
    'Measure the distance the marker moves from its original position to find each extension Δx.',
    'Plot a graph of F against Δx (or stress against strain) and find the gradient of the straight section.',
    'E = gradient × [[x|A]] (or E = gradient of the stress–strain graph). Safety: wear goggles in case the wire breaks.'
  ]);
}
