/* IB E.3: determine the half-life of a radioactive sample (TODO.md 5w, part 2). IB 2025 has no prescribed practicals: this is
   the experiment behind the E.3 understandings on half-life, count rate and "the effect of background radiation on count rate";
   HL adds the decay constant, N = N₀e^(−λt) and T½ = ln 2 / λ.
   Built on the CP15 model (gamma-absorption). Alex, 20 Nov 2026: SL plots the corrected count rate against time and reads the
   half-life from the curve; the ln graph and λ are HL parts, with "HL" in their titles. The page works with count rate only:
   no A = λN, so no fraction detected is needed. IB symbols: T½, λ; count rates in s⁻¹.
   No Do the Experiment tab (Alex, 9 Dec 2026: taking and plotting the readings is not required at this level; students play with the animation in Watch Experiment instead). The animation keeps its measure mode (?show=measure), no longer framed here. Question kinds modelled on the parts listed in tools/handoffs/5w-half-life.md; no past-paper data. 
   Mark scheme wording check (TODO 5ad, 21 Nov 2026, school account): against P2 SL May 2022 TZ2 Q5(a) (background count rate is
   subtracted from each reading) and P3 SL Nov 2023 TZ2 Q2 (the curve levels off because background radiation is present; read the
   background, then the half-life). Exam (a), (d), (f) already matched; one card reworded. P2 HL May 2021 TZ1 Q7(c) (compare
   methods for a short and a very long half-life) has no part on this page.
   18t (22 Dec 2026): the 6-mark "describe how" part (an IAL kind) is now three short IB parts, marked on the page: (h) why the detector must be
   close to an alpha source (P2 Nov 2025 TZ3 Q4(a)(iv), reserved, kind and wording only), (i) the test for exponential decay (P1B Nov 2025 TZ1
   Q3(b)(i), reserved, kind only) and (j) a mean with half the range as its uncertainty (P1B May 2025 TZ2 Q1(c), reserved, kind only). The old
   HL parts (i) and (j) are (k) and (l). */
function examPart(body,head,q,bullets){
  body.appendChild(mk('p','sub',head));
  body.appendChild(mk('p','',FR(q)));
  const d=mk('details','');
  d.innerHTML='<summary>Check your answer</summary><div><ul>'+bullets.map(b=>'<li>'+FR(b)+'</li>').join('')+'</ul></div>';
  body.appendChild(d);
}
// one short multiple-choice exam part, marked on the page (18t: no free writing)
function examPick(body,head,o){body.appendChild(mk('p','sub',head));createPredict(Object.assign({host:body},o));}
function resTable(head,rows){
  const t=mk('div','table-scroll');
  t.innerHTML='<table class="units res-tbl"><thead><tr>'+head.map(h=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody>'+
    rows.map(r=>'<tr>'+r.map(c=>'<td>'+(c==null?'<b>?</b>':c)+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
  return t;
}
const g3=v=>String(+(+v).toPrecision(3)), g4=v=>String(+(+v).toPrecision(4));
// The half-life animation, framed at IB level (frameAct cannot add &level).
function hlFrame(panel,show,title){
  const q='level=ib'+(show?'&show='+show:''),w=mk('div','anim-wrap');
  w.innerHTML='<iframe class="anim-frame" src="animations/random-decay.html?embed&'+q+'" title="'+title+'"></iframe><p class="anim-open"><a href="animations/random-decay.html?'+q+'">Open the half-life animation full screen &rarr;</a></p>';
  $('#panel-'+panel+' .acts').appendChild(w);
}
/* A marked table of typed boxes (the CP15 pattern). Each input in wrap has data-c (its column) and data-k (its row);
   o.want(c,k) gives [answer, how close it must be] and o.show(c,k) the text Show answer puts in. Show answer is always
   there (Alex, 5 Nov 2026), so a student can skip the table and go on to the plot. o.onChange runs after every change. */
function markedTable(body,wrap,o){
  const all=()=>$$('input',wrap);
  const val=e=>{const t=e.value.trim().replace(/[−–]/g,'-').replace(',','.');return t===''||!/^-?(\d+\.?\d*|\.\d+)$/.test(t)?NaN:parseFloat(t);};
  const changed=()=>{if(o.onChange)o.onChange();};
  const b=bar(body,[{label:'Check table',primary:true,fn:check},{label:'Clear',fn:reset}]);
  const ans=answerBtn(b,()=>{
    all().forEach(e=>{if(e.disabled)return;e.value=o.show(e.dataset.c,+e.dataset.k);e.disabled=true;e.classList.add('is-shown');e.classList.remove('is-wrong');});
    b.say('Answers shown (dashed). '+o.next,'');changed();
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
    if(ok===n){b.say('All correct. '+o.next,'good');celebrate(b.msg);ans.off();}
    else{b.say(ok+' of '+n+' correct'+(blank?', '+blank+' left blank':'')+'.'+(bad?' '+o.hint:''),bad?'bad':'');ans.on();}
    changed();
  }
  function reset(){all().forEach(e=>{e.value='';e.disabled=false;e.classList.remove('is-wrong','is-shown','pop');});ans.on();b.say('','');changed();}
  all().forEach(e=>e.addEventListener('input',()=>e.classList.remove('is-wrong')));
  ans.on();
  track(body,{reset:reset,
    getState:()=>({v:all().map(e=>e.value),ok:all().map(e=>e.disabled),sh:all().map(e=>e.classList.contains('is-shown'))}),
    setState:s=>{reset();all().forEach((e,i)=>{if(!s||!s.v||typeof s.v[i]!=='string')return;e.value=s.v[i];if(s.ok&&s.ok[i]){e.disabled=true;if(s.sh&&s.sh[i])e.classList.add('is-shown');}});if(all().every(e=>e.disabled)){b.say('All correct. '+o.next,'good');ans.off();}changed();},
    isDone:()=>all().every(e=>e.disabled)});
  // what the student has in a box once it is right (or shown), as typed; null until then
  return {got:(c,k)=>{const e=$('input[data-c="'+c+'"][data-k="'+k+'"]',wrap);return !e||e.value.trim()===''||!e.disabled?null:e.value.trim();}};
}
const cellBox=(c,k,lab)=>'<td><input class="calc-num-input" data-c="'+c+'" data-k="'+k+'" inputmode="decimal" autocomplete="off" aria-label="'+lab+'"></td>';

/* ================= 1. OVERVIEW ================= */
{
  const body=act('overview','Fill in the blanks','The practical in one passage','Drag a word into each gap, or tap a word and then tap a gap. Some words are not needed.');
  const parts=[
    'A radioactive sample with a short half-life is fixed in front of a ',['b1','GM tube'],' connected to a counter, which counts for 10 s at regular times as the sample decays. The ',['b2','background'],
    ' count rate, measured with the sample shut in its lead box, is subtracted from every reading to give the ',['b3','corrected'],' count rate. Nobody can say which nucleus will decay next, because decay is ',['b4','random'],
    '. But the sample holds a very large number of nuclei, so the corrected count rate falls along a smooth ',['b5','curve'],', and takes the same time to halve wherever you start. This time is the ',['b6','half-life'],
    '. After two half-lives the corrected count rate is one ',['b7','quarter'],' of its first value, and after three it is one ',['b8','eighth'],'. The counter’s own reading never falls to zero: it levels off above it, because of the background.'
  ];
  const cloze=mk('div','cloze'),slots=[],chips=[];
  parts.forEach(p=>{
    if(typeof p==='string')cloze.appendChild(document.createTextNode(p));
    else{const s=mk('span','blank');cloze.appendChild(s);slots.push({id:p[0],el:s,answer:p[1]});chips.push({id:'c-'+p[0],text:p[1]});}
  });
  ['straight line','third','sixth','activity'].forEach((t,i)=>chips.push({id:'d'+i,text:t}));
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
    {id:'a',text:'With the sample shut in its lead box, count for 2 minutes and work out the background count rate per second.'},
    {id:'b',text:'Using tongs, fix the sample in its holder close to the window of the GM tube, and start the stopwatch.'},
    {id:'c',text:'Count for 10 s straight away, and record the count against the time the count started.'},
    {id:'d',text:'Without moving the sample or the tube, take another 10 s count every 40 s until the count is close to background.'},
    {id:'e',text:'Divide each count by 10 s and subtract the background count rate to get the corrected count rate.'},
    {id:'f',text:'Plot the corrected count rate against time and draw a smooth curve of best fit.'},
    {id:'g',text:'Read off the time for the count rate to halve at several places on the curve, and take the mean.'}
  ],constraints:[['a','e'],['b','c'],['c','d'],['d','e'],['e','f'],['f','g']],
  why:'The background can be measured before the sample goes in or after it is put away, as long as it is before you correct the counts. The first count starts as soon as the sample is in place, the sample and tube then stay where they are, and the graph comes once every count is corrected.'});
}
{
  const body=act('method','Match','What each piece of equipment is for','Pair each piece of equipment with its job. Drag one card onto the other, or tap one card and then the other.');
  createMatchGame({host:body,leftTitle:'Equipment',rightTitle:'Its job',pairs:[
    {id:'g',l:'Geiger–Müller tube',r:'Detects the radiation that reaches its window'},
    {id:'c',l:'Counter',r:'Counts the pulses from the tube in a set time'},
    {id:'s',l:'Stopwatch',r:'Shows the time since the sample was put in place'},
    {id:'b',l:'Lead box',r:'Shields the sample while the background is counted'},
    {id:'h',l:'Fixed holders',r:'Keep the sample and tube the same distance apart'},
    {id:'t',l:'Tongs',r:'Hold the sample well away from your hand'}
  ]});
}

/* ================= WATCH: the readings taken for you ================= */
{
  act('experiment','Your turn','Watch the readings','Here the picture shows the nuclei themselves, so the graph is of the number left, N, and there is no background to subtract. Press Play: N is plotted as the sample decays. How long does N take to halve from 400 to 200, and from 200 to 100? Run it again: why are the readings a little different each time? Then try 100 nuclei and 1600 nuclei: which gives the smoother curve, and why? HL: the ln N points lie close to a straight line, and when the run ends the note gives λ from its gradient.');
}
hlFrame('experiment','exp','Random decay animation: a grid of nuclei decaying at random, with graphs of N and ln N against time');

/* ================= 5. ANALYSIS ================= */
function lab(g0,t,x,y){return '<circle cx="'+g0.gx(x)+'" cy="'+g0.gy(y)+'" r="13" fill="var(--panel)" stroke="var(--ink)" stroke-width="2"/><text x="'+g0.gx(x)+'" y="'+(g0.gy(y)+5)+'" text-anchor="middle" font-size="14" fill="var(--ink)">'+t+'</text>';}
const GB={xMin:0,xMax:320,yMin:0,yMax:90,xTicks:[0,40,80,120,160,200,240,280,320],yTicks:[0,10,20,30,40,50,60,70,80,90],xLabel:'t (s)',yLabel:'Count rate (s⁻¹)',W:560,H:340};
{
  const body=act('graphs','Calculate','With the background still in','The graph shows the count rate read from a counter near a sample. The background has not been subtracted. Read your answers off the graph.');
  const split=mk('div','graph-split');body.appendChild(split);
  const pts=[];for(let t=0;t<=320;t+=4)pts.push([t,10+80*Math.pow(0.5,t/40)]);
  split.appendChild(mk('div','graph-box',lineGraph(Object.assign({label:'Count rate against time: a curve falling from 90 per second and levelling off at 10 per second',segments:[{pts:pts}]},GB)).svg));
  const side=mk('div','graph-side');split.appendChild(side);
  createCalc({host:side,questions:[
    {q:'The curve levels off. What is the background count rate?',unit:'s⁻¹',answer:10,working:'After many half-lives almost none of the sample is left to decay, so the counter reads the background alone.<br>background count rate = 10 s⁻¹'},
    {q:'What is the corrected count rate at t = 0?',unit:'s⁻¹',answer:80,working:'reading at t = 0 = 90 s⁻¹<br>corrected count rate = 90 − 10<br>corrected count rate = 80 s⁻¹'},
    {q:'What does the counter read when the corrected count rate has halved?',unit:'s⁻¹',answer:50,working:'half of 80 s⁻¹ = 40 s⁻¹<br>reading = 40 + 10<br>reading = 50 s⁻¹'},
    {q:'What is the half-life of the sample?',unit:'s',answer:40,working:'Read across from 50 to the curve, then down.<br>T<sub>½</sub> = 40 s'}
  ]});
}
{
  const body=act('graphs','Multiple choice','Without the correction','A quick question about the same graph.');
  createPredict({host:body,q:'Kenji forgets the background. He reads the time for the counter’s reading to fall from 90 s⁻¹ to 45 s⁻¹ and calls it the half-life. How does his value compare with the true half-life?',options:[
    {text:'It is too long',correct:true},
    {text:'It is too short',why:'The background does not decay, so the reading falls more slowly than the sample’s own count rate. The reading takes longer to halve.'},
    {text:'It is still right',why:'It would be right only with no background. Here 10 s⁻¹ of every reading does not decay, so the reading takes longer to halve.'}
  ],explain:'The reading is 45 s⁻¹ when the corrected count rate is 35 s⁻¹, which is less than half of 80 s⁻¹. That takes about 48 s, not 40 s. Subtract the background first: 80 s⁻¹ halves to 40 s⁻¹ when the counter reads 50 s⁻¹.'});
}
const GL={xMin:0,xMax:240,yMin:1,yMax:5,xTicks:[0,40,80,120,160,200,240],yTicks:[1,1.5,2,2.5,3,3.5,4,4.5,5],xLabel:'t (s)',yLabel:'ln (count rate / s⁻¹)',W:560,H:340};
{
  const body=act('graphs','Calculate','HL: two nuclides','The graph shows ln (corrected count rate) against t for samples of two nuclides, P and Q, in front of the same GM tube. Use two points on each line.');
  const split=mk('div','graph-split');body.appendChild(split);
  const g0=lineGraph(Object.assign({points:[[0,1]]},GL));
  split.appendChild(mk('div','graph-box',lineGraph(Object.assign({label:'ln of count rate against time for two nuclides: line P falls steeply, line Q falls gently, both from 4.8',segments:[{pts:[[0,4.8],[240,1.2]]},{pts:[[0,4.8],[240,3.6]],cls:'g-line-b'}],
    extra:lab(g0,'P',200,1.8-0.4)+lab(g0,'Q',200,3.8+0.4)},GL)).svg));
  const side=mk('div','graph-side');split.appendChild(side);
  createCalc({host:side,questions:[
    {q:'Line P: what is λ?',unit:'s⁻¹',answer:0.015,working:'first point = (0, 4.8)<br>second point = (240, 1.2)<br>λ = ?||gradient = [[change in ln (count rate)|change in t]]<br>gradient = [[1.2 − 4.8|240 − 0]]<br>gradient = −0.0150 s⁻¹<br>gradient = −λ<br>λ = 0.0150 s⁻¹'},
    {q:'Line Q: what is λ?',unit:'s⁻¹',answer:0.005,working:'first point = (0, 4.8)<br>second point = (240, 3.6)<br>λ = ?||gradient = [[change in ln (count rate)|change in t]]<br>gradient = [[3.6 − 4.8|240 − 0]]<br>gradient = −0.00500 s⁻¹<br>gradient = −λ<br>λ = 0.00500 s⁻¹'},
    {q:'What is the half-life of Q?',unit:'s',answer:139,working:'λ = 0.00500 s⁻¹<br>T<sub>½</sub> = ?||T<sub>½</sub> = [[ln 2|λ]]<br>T<sub>½</sub> = [[0.6931|0.00500]]<br>T<sub>½</sub> = 139 s'}
  ]});
}

/* ================= 6. CALCULATE ================= */
// One question per card, with hints (Alex, 10 Dec 2026); New problem gives another version
calcCards('calculate',[
  {title:'Count rate after whole half-lives',hints:['Number of half-lives = [[time|half-life]].','Halve the corrected count rate that many times.'],q:{q:'A nuclide has a half-life of 80 s. The corrected count rate from a sample of it is 320 s⁻¹. What is it 240 s later?',unit:'s⁻¹',answer:40,working:'T<sub>½</sub> = 80 s<br>time = 240 s<br>count rate = ?||number of half-lives = [[240|80]]<br>number of half-lives = 3<br>320 → 160 → 80 → 40<br>count rate = 40 s⁻¹',
     make:rnd=>{const T=calcPick(rnd,[20,30,40,60,80]),n=calcPick(rnd,[2,3,4]),C0=calcPick(rnd,[160,240,320,400,480]),ch=[C0];for(let i=0;i<n;i++)ch.push(ch[i]/2);
       return {q:`A nuclide has a half-life of ${T} s. The corrected count rate from a sample of it is ${C0} s⁻¹. What is it ${T*n} s later?`,unit:'s⁻¹',answer:ch[n],
         working:`T<sub>½</sub> = ${T} s<br>time = ${T*n} s<br>count rate = ?||number of half-lives = [[${T*n}|${T}]]<br>number of half-lives = ${n}<br>${ch.join(' → ')}<br>count rate = ${ch[n]} s⁻¹`};}}},
  {title:'What the counter reads',hints:['Take the background off first.','Halve the corrected count rate once for each half-life.','Add the background back on: that is what the counter reads.'],q:{q:'A counter near a sample reads 250 s⁻¹. The background count rate is 10 s⁻¹. What does the counter read after 3 half-lives?',unit:'s⁻¹',answer:40,working:'reading = 250 s⁻¹<br>background = 10 s⁻¹<br>reading after 3 half-lives = ?||corrected count rate = 250 − 10<br>corrected count rate = 240 s⁻¹<br>240 → 120 → 60 → 30<br>reading = 30 + 10<br>reading = 40 s⁻¹',
     make:rnd=>{const B=calcPick(rnd,[5,10,20]),n=calcPick(rnd,[2,3]),C0=calcPick(rnd,[160,240,320,400,480]),ch=[C0];for(let i=0;i<n;i++)ch.push(ch[i]/2);
       return {q:`A counter near a sample reads ${C0+B} s⁻¹. The background count rate is ${B} s⁻¹. What does the counter read after ${n} half-lives?`,unit:'s⁻¹',answer:ch[n]+B,
         working:`reading = ${C0+B} s⁻¹<br>background = ${B} s⁻¹<br>reading after ${n} half-lives = ?||corrected count rate = ${C0+B} − ${B}<br>corrected count rate = ${C0} s⁻¹<br>${ch.join(' → ')}<br>reading = ${ch[n]} + ${B}<br>reading = ${ch[n]+B} s⁻¹`};}}},
  {title:'Finding the background',hints:['Call the background B. The corrected count rates are (first reading − B) and (second reading − B).','One half-life halves the corrected count rate: (second − B) = [[first − B|2]]. Solve for B.'],q:{q:'A counter near a sample reads 130 s⁻¹. One half-life later it reads 70 s⁻¹. What is the background count rate?',unit:'s⁻¹',answer:10,working:'first reading = 130 s⁻¹<br>reading one half-life later = 70 s⁻¹<br>background count rate = B||The corrected count rate halves in one half-life.<br>70 − B = [[130 − B|2]]<br>140 − 2B = 130 − B<br>140 − 130 = 2B − B<br>B = 10 s⁻¹',
     make:rnd=>{const B=calcPick(rnd,[5,10,15,20]),C=calcPick(rnd,[80,120,160,200]),r1=C+B,r2=C/2+B;
       return {q:`A counter near a sample reads ${r1} s⁻¹. One half-life later it reads ${r2} s⁻¹. What is the background count rate?`,unit:'s⁻¹',answer:B,
         working:`first reading = ${r1} s⁻¹<br>reading one half-life later = ${r2} s⁻¹<br>background count rate = B||The corrected count rate halves in one half-life.<br>${r2} − B = [[${r1} − B|2]]<br>${2*r2} − 2B = ${r1} − B<br>${2*r2} − ${r1} = 2B − B<br>B = ${B} s⁻¹`};}}},
  {title:'HL: λ from the half-life',eq:'T<sub>½</sub> = [[ln 2|λ]] and C = C<sub>0</sub>e<sup>−λt</sup> (the count rate is proportional to N, and N = N<sub>0</sub>e<sup>−λt</sup>)',intro:'C is the corrected count rate.',hints:['Rearrange for λ: λ = [[ln 2|T<sub>½</sub>]].','ln 2 = 0.693, and λ is in s⁻¹.'],q:{q:'A nuclide has a half-life of 36 s. What is its decay constant?',unit:'s⁻¹',answer:0.0193,working:'T<sub>½</sub> = 36 s<br>λ = ?||T<sub>½</sub> = [[ln 2|λ]]<br>36 = [[0.6931|λ]]<br>λ = [[0.6931|36]]<br>λ = 0.0193 s⁻¹',
     make:rnd=>{const h=calcPick(rnd,[24,36,42,55,62,72,85,98]),lam=Math.LN2/h;
       return {q:`A nuclide has a half-life of ${h} s. What is its decay constant?`,unit:'s⁻¹',answer:+lam.toPrecision(3),
         working:`T<sub>½</sub> = ${h} s<br>λ = ?||T<sub>½</sub> = [[ln 2|λ]]<br>${h} = [[0.6931|λ]]<br>λ = [[0.6931|${h}]]<br>λ = ${g3(lam)} s⁻¹`};}}},
  {title:'HL: count rate after a time',eq:'T<sub>½</sub> = [[ln 2|λ]] and C = C<sub>0</sub>e<sup>−λt</sup> (the count rate is proportional to N, and N = N<sub>0</sub>e<sup>−λt</sup>)',intro:'C is the corrected count rate.',hints:['Work out λt first.','Use the eˣ key with −λt.'],q:{q:'C₀ = 120 s⁻¹ and λ = 0.015 s⁻¹. What is C after 50 s?',unit:'s⁻¹',answer:56.7,working:'C<sub>0</sub> = 120 s⁻¹<br>λ = 0.015 s⁻¹<br>t = 50 s<br>C = ?||C = C<sub>0</sub>e<sup>−λt</sup><br>C = 120 × e<sup>−0.015 × 50</sup><br>C = 120 × e<sup>−0.75</sup><br>C = 120 × 0.4724<br>C = 56.7 s⁻¹',
     make:rnd=>{const C0=calcPick(rnd,[60,75,90,120,140,160]),lam=calcPick(rnd,[0.008,0.01,0.012,0.015,0.02]),t=calcPick(rnd,[30,50,70,100,130]),p=g4(lam*t),f=Math.exp(-lam*t),C=C0*f;
       return {q:`C₀ = ${C0} s⁻¹ and λ = ${lam} s⁻¹. What is C after ${t} s?`,unit:'s⁻¹',answer:+C.toPrecision(3),
         working:`C<sub>0</sub> = ${C0} s⁻¹<br>λ = ${lam} s⁻¹<br>t = ${t} s<br>C = ?||C = C<sub>0</sub>e<sup>−λt</sup><br>C = ${C0} × e<sup>−${lam} × ${t}</sup><br>C = ${C0} × e<sup>−${p}</sup><br>C = ${C0} × ${g4(f)}<br>C = ${g3(C)} s⁻¹`};}}},
  {title:'HL: λ from two count rates',eq:'T<sub>½</sub> = [[ln 2|λ]] and C = C<sub>0</sub>e<sup>−λt</sup> (the count rate is proportional to N, and N = N<sub>0</sub>e<sup>−λt</sup>)',intro:'C is the corrected count rate.',hints:['Divide by C<sub>0</sub>: [[C|C<sub>0</sub>]] = e<sup>−λt</sup>.','Take ln of both sides, then divide by −t.'],q:{q:'C falls from 150 s⁻¹ to 30 s⁻¹ in 200 s. What is λ?',unit:'s⁻¹',answer:0.00805,working:'C<sub>0</sub> = 150 s⁻¹<br>C = 30 s⁻¹<br>t = 200 s<br>λ = ?||C = C<sub>0</sub>e<sup>−λt</sup><br>30 = 150 × e<sup>−200λ</sup><br>[[30|150]] = e<sup>−200λ</sup><br>ln 0.2 = −200λ<br>−1.609 = −200λ<br>λ = [[1.609|200]]<br>λ = 0.00805 s⁻¹',
     make:rnd=>{const C0=calcPick(rnd,[60,120,180,240,300]),r=calcPick(rnd,[3,4,5,6]),t=calcPick(rnd,[60,90,120,150,200]),C=C0/r,ln=Math.log(r),lam=ln/t;
       return {q:`C falls from ${C0} s⁻¹ to ${C} s⁻¹ in ${t} s. What is λ?`,unit:'s⁻¹',answer:+lam.toPrecision(3),
         working:`C<sub>0</sub> = ${C0} s⁻¹<br>C = ${C} s⁻¹<br>t = ${t} s<br>λ = ?||C = C<sub>0</sub>e<sup>−λt</sup><br>${C} = ${C0} × e<sup>−${t}λ</sup><br>[[${C}|${C0}]] = e<sup>−${t}λ</sup><br>ln ${g4(1/r)} = −${t}λ<br>−${g4(ln)} = −${t}λ<br>λ = [[${g4(ln)}|${t}]]<br>λ = ${g3(lam)} s⁻¹`};}}}
]);

/* ================= 7. ACCURACY AND SAFETY ================= */
{
  const body=act('accuracy','Sort','Better results or safer?','Sort each card into the right bin, then press Check.');
  createSortGame({host:body,cats:[
    {id:'a',label:'Better results',hint:'More accurate or more reliable readings',color:'--c1',soft:'--c1-soft'},
    {id:'s',label:'Keeps people safe',hint:'Cuts the dose people receive',color:'--c3',soft:'--c3-soft'}
  ],items:[
    {id:'1',text:'Count the background for a long time, such as 2 minutes or more',cat:'a'},
    {id:'2',text:'Subtract the background count rate from each reading',cat:'a'},
    {id:'3',text:'Fix the sample and the tube in holders so the distance cannot change',cat:'a'},
    {id:'4',text:'Put the sample close to the tube, so each count is large compared with background',cat:'a'},
    {id:'5',text:'Read the half-life at several places on the curve and take the mean',cat:'a'},
    {id:'6',text:'Start each count at exactly the planned time on the stopwatch',cat:'a'},
    {id:'7',text:'Move the sample with tongs, never with your fingers',cat:'s'},
    {id:'8',text:'Keep the sample in its lead box when it is not being counted',cat:'s'},
    {id:'9',text:'Never point the sample at anyone',cat:'s'},
    {id:'10',text:'Stand well back from the sample while the counter is running',cat:'s'}
  ]});
}

/* ================= EXAM PRACTICE ================= */
{
  const body=act('exam','Exam style','The half-life of a radioactive sample','Leon measures the background as 150 counts in 300 s. He then fixes a radioactive sample in front of a GM tube and counts for 10 s, starting a count every 50 s. One reading is missing. Parts (k) and (l) are for HL.');
  body.appendChild(resTable(['t (s)','0','50','100','150'],[['Count in 10 s','645','326',null,'86']]));
  examPart(body,'(a) 2 marks','Outline how Leon should correct his count rates for background radiation.',[
    'Measure the count with the sample removed (shut in its lead box, or far away) for a long time, and work out the background count rate.',
    'Subtract the background count rate from each measured count rate.'
  ]);
  body.appendChild(mk('p','sub','(b) 2 marks'));
  createCalc({host:body,questions:[
    {q:'Calculate the corrected count rate at t = 0.',unit:'s⁻¹',answer:64,working:'background = 150 counts in 300 s<br>count at 0 s = 645 in 10 s<br>corrected count rate = ?||background count rate = [[150|300]]<br>background count rate = 0.50 s⁻¹<br>count rate = [[645|10]]<br>count rate = 64.5 s⁻¹<br>corrected count rate = 64.5 − 0.50<br>corrected count rate = 64.0 s⁻¹'}
  ]});
  body.appendChild(mk('p','sub','(c) 3 marks'));
  createCalc({host:body,questions:[
    {q:'Predict the missing count at 100 s.',unit:'counts',answer:166,working:'background count rate = 0.50 s⁻¹<br>corrected count rate at 0 s = 64.0 s⁻¹<br>count at 50 s = 326<br>count at 100 s = ?||corrected count rate (50 s) = [[326|10]] − 0.50<br>corrected count rate (50 s) = 32.1 s⁻¹<br>factor per 50 s = [[32.1|64.0]]<br>factor per 50 s = 0.5016<br>corrected count rate (100 s) = 32.1 × 0.5016<br>corrected count rate (100 s) = 16.10 s⁻¹<br>count = (16.10 + 0.50) × 10<br>count = 166'}
  ]});
  examPart(body,'(d) 2 marks','Show that the half-life of the sample is about 50 s.',[
    'The corrected count rate falls from 64.0 s⁻¹ at 0 s to 32.1 s⁻¹ at 50 s, which is very nearly half.',
    'It halves again in the next 50 s (to about 16 s⁻¹ at 100 s) and again by 150 s ([[86|10]] − 0.50 = 8.1 s⁻¹): equal times for each halving, so T<sub>½</sub> is about 50 s.'
  ]);
  body.appendChild(mk('p','sub','(e) 1 mark'));
  createCalc({host:body,questions:[
    {q:'Predict the corrected count rate at t = 250 s, five half-lives after the start.',unit:'s⁻¹',answer:2,working:'corrected count rate at 0 s = 64.0 s⁻¹<br>number of half-lives = 5<br>count rate = ?||64 → 32 → 16 → 8 → 4 → 2<br>count rate = 2.0 s⁻¹'}
  ]});
  examPart(body,'(f) 2 marks','Leon leaves the counter running for an hour. State and explain the count rate it shows at the end.',[
    'About 0.50 s⁻¹: the background count rate.',
    'An hour is 72 half-lives, so almost no undecayed nuclei of the sample are left. The background does not decay away, so the reading levels off at the background and never reaches zero.'
  ]);
  examPart(body,'(g) 2 marks','Leon’s points do not lie exactly on a smooth curve. Explain why, and state how the scatter could be made smaller.',[
    'Radioactive decay is random: nobody can say which nucleus will decay next, or when, so each count is a little above or below the expected value.',
    'Use a sample that gives larger counts (a more active sample, or the tube closer to it): the random variation is then a smaller fraction of each count.'
  ]);
  examPick(body,'(h) 1 mark',{q:'Leon repeats the experiment with a sample that gives out only alpha particles. Why must the GM tube be within a few centimetres of this sample?',options:[
    {text:'Alpha particles are absorbed by a few centimetres of air',correct:true},
    {text:'The sample decays more slowly when the tube is further away',why:'Decay is spontaneous: nothing outside the nucleus changes it, so the distance to the tube makes no difference.'},
    {text:'The background count rate is greater further from the sample',why:'The background comes from the surroundings. It does not depend on the distance to the sample.'},
    {text:'Alpha particles have no charge, so they are hard to detect',why:'An alpha particle has a charge of +2e and is strongly ionizing. Once it is inside the tube it is easily detected.'}
  ],explain:'Alpha particles have a short range: they ionize so many atoms along their path that a few centimetres of air absorbs them. Further away, the tube would count only the background.'});
  examPick(body,'(i) 1 mark',{q:'Leon plots the corrected count rate against time. Which feature of his graph shows that the decay is exponential?',options:[
    {text:'The count rate takes the same time to halve wherever he starts on the curve',correct:true},
    {text:'The count rate falls by the same amount every 50 s',why:'That would be a straight line. In an exponential decay the count rate falls by the same fraction in equal times.'},
    {text:'The curve levels off at the background count rate',why:'The background has already been subtracted, so the corrected count rate falls towards zero.'},
    {text:'The curve is steepest at the start',why:'That is true, but it is true of many other curves as well. The test is whether the half-life is constant.'}
  ],explain:'A constant half-life is the test for exponential decay: the count rate takes the same time to fall to half from any starting value.'});
  body.appendChild(mk('p','sub','(j) 2 marks'));
  createCalc({host:body,questions:[
    {q:'Leon reads the half-life from four places on his curve: 48 s, 53 s, 47 s and 52 s. Calculate the mean half-life.',unit:'s',answer:50,working:'readings = 48 s, 53 s, 47 s, 52 s<br>mean T<sub>½</sub> = ?||mean T<sub>½</sub> = [[48 + 53 + 47 + 52|4]]<br>mean T<sub>½</sub> = [[200|4]]<br>mean T<sub>½</sub> = 50 s'},
    {q:'Use the range of the readings to find the absolute uncertainty in the half-life.',unit:'s',answer:3,working:'largest reading = 53 s<br>smallest reading = 47 s<br>absolute uncertainty = ?||range = 53 − 47 = 6 s<br>absolute uncertainty = [[range|2]]<br>absolute uncertainty = [[6|2]]<br>absolute uncertainty = 3 s<br>T<sub>½</sub> = 50 ± 3 s',
     hints:['Range = largest reading − smallest reading.','The absolute uncertainty is half the range.']}
  ]});
  // (k) and (l) sit in their own box, so the SL | HL switch can hide them and an SL student can still finish the tab
  const hlx=mk('div','act-body hl-only');body.appendChild(hlx);
  hlx.appendChild(mk('p','sub','(k) HL, 2 marks'));
  createCalc({host:hlx,questions:[
    {q:'Calculate the decay constant of the sample. Use a half-life of 50 s.',unit:'s⁻¹',answer:0.0139,working:'T<sub>½</sub> = 50 s<br>λ = ?||T<sub>½</sub> = [[ln 2|λ]]<br>50 = [[0.6931|λ]]<br>λ = [[0.6931|50]]<br>λ = 0.0139 s⁻¹'}
  ]});
  examPart(hlx,'(l) HL, 3 marks','Explain how Leon could use a straight-line graph of his results to find the decay constant.',[
    'Plot ln (corrected count rate) against t.',
    'The count rate is proportional to N, and N = N<sub>0</sub>e<sup>−λt</sup>, so ln (count rate) = ln (initial count rate) − λt: a straight line.',
    'λ = −gradient of the line of best fit. The line uses every reading, so the random scatter is averaged out.'
  ]);
}

/* ================= SL | HL switch (Alex, 20 Nov 2026) =================
   SL hides every HL card (titles starting "HL:") and the HL exam parts, so an SL student can tick every tab: the engine
   does not count an activity that is hidden inside its tab. ?level=sl or ?level=hl in the link sets it; otherwise the
   choice is remembered in this browser. HL (everything shown) is the default. */
{
  const KEY='ib-e3-half-life-level';
  const parts=$$('.act').filter(a=>/^HL:/.test(a.dataset.title||'')).concat($$('.hl-only'));
  const sw=mk('div','seg lvl-seg');sw.setAttribute('role','group');sw.setAttribute('aria-label','Level: SL or HL');
  ['SL','HL'].forEach(v=>{const b=mk('button','',v);b.type='button';b.dataset.v=v.toLowerCase();sw.appendChild(b);});
  const h1=$('.page-head h1');h1.insertAdjacentElement('afterend',sw);
  function setLevel(v,save){
    parts.forEach(e=>{e.hidden=(v==='sl');});
    $$('button',sw).forEach(b=>{const on=b.dataset.v===v;b.classList.toggle('is-on',on);b.setAttribute('aria-pressed',String(on));});
    if(save){try{localStorage.setItem(KEY,v);}catch(e){}}
    if(saveReady)showProgress(false);
  }
  sw.addEventListener('click',e=>{const b=e.target.closest('button');if(b)setLevel(b.dataset.v,true);});
  let v=(location.search.match(/[?&]level=(sl|hl)\b/i)||[])[1];
  if(v)v=v.toLowerCase();else{try{v=localStorage.getItem(KEY);}catch(e){}}
  setLevel(v==='sl'?'sl':'hl',false);
}

