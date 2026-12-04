/* ================= IA TAB: the page (steps, tables, stepper) ================= */
const IA_R={};
const iaP=(host,html,cls)=>{const p=mk('p',cls||'ia-p',FR(html));host.appendChild(p);return p;};
const iaH=(host,html)=>{const h=mk('h3','ia-h',html);host.appendChild(h);return h;};
function iaBox(host,html,cls){const b=mk('div','ia-note'+(cls?' '+cls:''),FR(html));host.appendChild(b);return b;}
function iaGate(host,msg){iaBox(host,msg,'ia-gate');}
function iaQs(host,ids){ids.forEach(id=>host.appendChild(iaQEl(IA.QI[id])));}
// a table whose rows are questions: rowDefs = [{d, head, cells:[[fieldKeys]|null,...]}]
function iaGroup(host,cols,rowDefs,checkAllLabel){
  const wrap=mk('div','table-scroll ia-tw'),t=mk('table','units ia-tbl');
  t.innerHTML='<thead><tr>'+cols.map(c=>'<th>'+c+'</th>').join('')+'</tr></thead>';
  const tb=mk('tbody');
  rowDefs.forEach(r=>{
    const tr=mk('tr','ia-r1'),h=mk('th','ia-rh',r.head);h.scope='row';tr.appendChild(h);
    r.cells.forEach(keys=>{
      const td=mk('td');
      if(!keys)td.textContent='—';
      else keys.forEach(k=>{const f=r.d.fields.find(x=>x.k===k);const w=mk('div','ia-cellf');if(f.label&&keys.length>1)w.appendChild(mk('span','iq-lab',f.label));w.appendChild(iaFieldEl(r.d,f));td.appendChild(w);});
      tr.appendChild(td);
    });
    tb.appendChild(tr);
    const tr2=mk('tr','ia-r2'),td2=mk('td');td2.colSpan=cols.length;td2.appendChild(iaQEl(r.d,{cell:true}));tr2.appendChild(td2);tb.appendChild(tr2);
  });
  t.appendChild(tb);wrap.appendChild(t);host.appendChild(wrap);
  const b=mk('div','bar');const all=mk('button','btn',checkAllLabel||'Check all rows');all.type='button';
  all.addEventListener('click',()=>rowDefs.forEach(r=>r.d._btn&&r.d._btn.click()));b.appendChild(all);host.appendChild(b);
}

/* ---------- the raw data table (step 3) ---------- */
function iaRawRender(host){
  const d=IA.QI['d.raw'],S=IA.S,wrap=mk('div','ia-raw');
  const ulv=iaN(iaGet('u.l','v')),ut=iaTheory(),hasU=iaIsOk('u.use');
  const nrow=mk('div','ia-nrow');nrow.appendChild(mk('span','','Number of oscillations timed each time, n = '));
  nrow.appendChild(iaFieldEl(d,{k:'n',t:'num',w:'70px',aria:'Number of oscillations timed, n'}));wrap.appendChild(nrow);
  const t=mk('table','units ia-tbl ia-rawt'),hd=['Length l / m'+(isFinite(ulv)?' (± '+iaFmt(ulv,2)+')':'')];
  for(let j=0;j<5;j++)hd.push('t'+['₁','₂','₃','₄','₅'][j]+' / s'+(hasU?' (± '+iaFmt(ut,2)+')':'')+(j>=3?' optional':''));
  t.innerHTML='<thead><tr><th>#</th>'+hd.map(h=>'<th>'+h+'</th>').join('')+'</tr></thead>';
  const tb=mk('tbody');
  for(let i=0;i<S.nrows;i++){
    const tr=mk('tr'),th=mk('th','',String(i+1));th.scope='row';tr.appendChild(th);
    const td=mk('td');td.appendChild(iaFieldEl(d,{k:'l'+i,t:'num',w:'92px',aria:'Row '+(i+1)+' length'}));tr.appendChild(td);
    for(let j=0;j<5;j++){const c=mk('td');c.appendChild(iaFieldEl(d,{k:'t'+i+'_'+j,t:'num',w:'92px',aria:'Row '+(i+1)+' timing '+(j+1)}));tr.appendChild(c);}
    tb.appendChild(tr);
  }
  t.appendChild(tb);const sc=mk('div','table-scroll ia-tw');sc.appendChild(t);wrap.appendChild(sc);
  const b=mk('div','bar');
  const add=mk('button','btn','Add a row');add.type='button';add.addEventListener('click',()=>{if(S.nrows<12){S.nrows++;S.ok['d.raw']=false;IA.paint();saveSoon();}});
  const rem=mk('button','btn','Remove the last row');rem.type='button';rem.addEventListener('click',()=>{if(S.nrows>6){const i=S.nrows-1;delete S.f['d.raw.l'+i];for(let j=0;j<5;j++)delete S.f['d.raw.t'+i+'_'+j];S.nrows--;S.ok['d.raw']=false;S.rev++;IA.paint();saveSoon();}});
  b.appendChild(add);b.appendChild(rem);wrap.appendChild(b);
  host.appendChild(wrap);host.appendChild(iaQEl(d,{cell:true}));
}

/* ---------- the processed table (step 5): T² and its uncertainty for every length ---------- */
function iaProcRender(host){
  const d=IA.QI['p.tab'],P=iaProc().rows,wrap=mk('div','ia-raw');
  const r1=iaIsOk('p.T2')&&iaIsOk('p.uT2');
  if(r1){if(!iaGet('p.tab','t0'))iaSet('p.tab','t0',iaGet('p.T2','v'));if(!iaGet('p.tab','u0'))iaSet('p.tab','u0',iaGet('p.uT2','v'));}
  const t=mk('table','units ia-tbl ia-rawt');
  t.innerHTML='<thead><tr><th>#</th><th>l / m</th><th>T² / s²</th><th>Uncertainty in T² / s² (±)</th></tr></thead>';
  const tb=mk('tbody');
  P.forEach((r,i)=>{
    const tr=mk('tr'),th=mk('th','',String(i+1));th.scope='row';tr.appendChild(th);
    tr.appendChild(mk('td','ia-ro',r.ls));
    ['t','u'].forEach(k=>{const td=mk('td');td.appendChild(iaFieldEl(d,{k:k+i,t:'num',w:'100px',aria:'Row '+(i+1)+(k==='t'?' T squared':' uncertainty in T squared')}));tr.appendChild(td);});
    tb.appendChild(tr);
  });
  t.appendChild(tb);const sc=mk('div','table-scroll ia-tw');sc.appendChild(t);wrap.appendChild(sc);
  host.appendChild(wrap);host.appendChild(iaQEl(d,{cell:true}));
}

/* ---------- the steps ---------- */
IA_R[1]=host=>{
  iaP(host,'This is the model investigation. Read all of it, then answer the questions below: each one checks that you have found something the checklist asks for. Your own report uses this method and diagram, and your own data from here on.');
  const card=mk('div','ia-given');
  const left=mk('div','ia-given-t');
  left.innerHTML='<h4>Research question '+iaDraftChip()+'</h4><p>'+FR(IA_MODEL.rq)+'</p><h4>Apparatus</h4><ul>'+IA_MODEL.apparatus.map(a=>'<li>'+a+'</li>').join('')+'</ul><h4>Method</h4><ol class="ia-method">'+IA_MODEL.steps.map(s=>'<li>'+FR(s.text)+'</li>').join('')+'</ol>';
  const right=mk('div','ia-given-f');right.innerHTML='<div class="ia-fig">'+iaDiagram()+'</div><p class="ia-figcap"><i>The caption is yours to write: see the last diagram question.</i></p>';
  card.appendChild(right);card.appendChild(left);host.appendChild(card);
  iaH(host,'Find the checklist points in the model');
  iaQs(host,['m.range','m.points','m.repeats','m.fid','m.nosc','m.diag','m.fig','m.hazard']);
};
IA_R[2]=host=>{
  iaP(host,'Now plan your own table. Complete it yourself: nothing is filled in for you, but each row is checked and you get feedback. Think about everything that could change the period besides l.');
  iaH(host,'Variables');
  iaGroup(host,['Type','Variable and unit','How it is changed, measured or kept constant','Why it must be controlled'],[
    {d:IA.QI['v.iv'],head:'Independent',cells:[['name'],['how'],null]},
    {d:IA.QI['v.dv'],head:'Dependent',cells:[['name'],['how'],null]},
    {d:IA.QI['v.c1'],head:'Control 1',cells:[['name'],['how'],['why']]},
    {d:IA.QI['v.c2'],head:'Control 2',cells:[['name'],['how'],['why']]},
    {d:IA.QI['v.c3'],head:'Control 3',cells:[['name'],['how'],['why']]}
  ],'Check all variables');
  iaH(host,'Theoretical uncertainty');
  iaP(host,'The theoretical uncertainty is what you can say about each measurement before you collect any data: from the instrument, and from you.');
  iaQs(host,['u.l','u.t','u.react','u.use']);
  const b=mk('div','bar');
  const pb=mk('button','btn primary','Print the raw data table');pb.type='button';pb.disabled=!(iaIsOk('u.use')&&iaIsOk('u.l'));
  pb.addEventListener('click',()=>iaPrintTable());b.appendChild(pb);
  b.appendChild(mk('span','fb',pb.disabled?'Available once you have answered the uncertainty questions.':'Opens your print dialog: a blank table with your units and uncertainties in the headings, to take into the lab.'));
  host.appendChild(b);
};
IA_R[3]=host=>{
  iaP(host,'Do the experiment in the lab with your printed table. Come back and type in your readings exactly as you wrote them. Record every digit your instruments show.');
  if(!(iaIsOk('u.use')&&iaIsOk('u.l')))iaGate(host,'Finish step 2 first: your uncertainties go in the column headings.');
  iaRawRender(host);
  iaH(host,'Anomalous results');
  iaQs(host,['d.anom']);
  const d=IA.QI['d.anom'];if(d&&d._fb){}
};
IA_R[4]=host=>{
  iaP(host,'The background explains why you plot T² against l. Answer in your own words. You do not need to derive T = 2π√([[l|g]]): it is in the data booklet. State what it means and how you will use it.');
  iaQs(host,['b.sym','b.cond','b.rearr','b.grad','b.int','b.why']);
};
IA_R[5]=host=>{
  const P=iaProc();
  if(needRow()){iaGate(host,needRow());return;}
  iaBox(host,'<b>How the uncertainty carries through.</b> Each timing t has the theoretical uncertainty from step 2. Your repeats show how much the timings really vary: take half the range. Use the larger of the two, and never zero.<br>T = [[t̄|n]]: dividing by n divides the absolute uncertainty by n, but the fractional uncertainty is unchanged: [[ΔT|T]] = [[Δt̄|t̄]].<br>T² = T × T: when quantities multiply, their fractional uncertainties add, so the fractional uncertainty of T² is double: [[Δ(T²)|T²]] = 2 × [[ΔT|T]].<br>The absolute uncertainty Δ(T²) is the size of the error bar on that point.');
  const r=P.rows[0];
  iaBox(host,'Work through <b>your row with the shortest length</b>: l = '+r.ls+' m, with timings '+r.tss.join(', ')+' s, and n = '+P.n+'.','ia-row');
  const qs=[['p.mean','1. Mean time'],['p.half','2. Half the range'],['p.which','3. Which uncertainty?'],['p.ut','4. Uncertainty in t'],['p.T','5. Period'],['p.uT','6. Uncertainty in T'],['p.pct','7. Percentage uncertainties'],['p.T2','8. T²'],['p.uT2','9. Error bar size'],['p.dom','10. Which error bars?']];
  qs.forEach(([id,t])=>{iaH(host,t);const q=iaQEl(IA.QI[id]);host.appendChild(q);});
  iaH(host,'Now every point');
  iaP(host,'Do the same for every length (Excel will do this in step 6, with your own formulas). Enter T² and the error bar size for each length, to the right number of decimal places and significant figures.');
  iaProcRender(host);
};
IA_R[6]=host=>{
  if(needRow()){iaGate(host,needRow());return;}
  iaP(host,'You make the graph yourself in Excel. The page does not draw it, and it does not draw your line of best fit for you. Download the file, then follow these steps.');
  const b=mk('div','bar');const x=mk('button','btn primary','Download the Excel file');x.type='button';x.addEventListener('click',()=>iaDownloadXlsx());b.appendChild(x);b.appendChild(mk('span','fb','Your raw data, with empty columns for your own working.'));host.appendChild(b);
  const ol=mk('ol','ia-steps-list');
  ['In the shaded columns, type your own formulas: the mean time, the uncertainty in t (the larger of your two), T, the uncertainty in T, T² and the uncertainty in T². Check the first row against your working in step 5.',
   'Select the l column, then (holding Ctrl) the T² column. Insert a scatter chart with markers only, with no lines joining the points.',
   'Add an axis title to each axis, with the quantity and its unit, and a chart title that begins with the figure number.',
   'Add vertical error bars to the series. In the error bar options choose Custom, and select your column of uncertainties in T² for both the positive and the negative values. Delete the horizontal error bars if they are too small to see.',
   'Add a linear trendline and tick "Display equation on chart". Leave "Set intercept" unticked.',
   'Make the graph large: at least half a page when you paste it into your report. Start both axes at zero so the intercept is visible.'
  ].forEach(s=>ol.appendChild(mk('li','',s)));host.appendChild(ol);
  iaH(host,'Check your choices');
  iaQs(host,['g.axes','g.xlab','g.ylab','g.title','g.bars','g.fit']);
};
IA_R[7]=host=>{
  if(needRow()){iaGate(host,needRow());return;}
  iaP(host,'The best-fit line is only one line the data allow. The max and min lines show how far the gradient and intercept could reasonably change. Both must go through the error bars of <b>all</b> your points, not just the first and last.');
  iaBox(host,'<b>In Excel:</b> for each of the max and min lines, put its gradient m and intercept c in two cells, work out y = m × l + c at your smallest and largest l, and add those two points to the chart as a new series with a straight line and no markers. Adjust m and c until the line goes through every error bar. The max line is the steepest one that does, and the min line is the shallowest. Then enter the values here: the page checks them against your data.');
  iaQs(host,['an.fit','an.max','an.min']);
  iaH(host,'Uncertainty in the gradient and in the intercept');
  iaP(host,'The uncertainty is half the difference between the max and min values: Δm = [[m(max) − m(min)|2]], and the same for the intercept.');
  iaQs(host,['an.dm','an.dc','an.rep','an.terms']);
};
IA_R[8]=host=>{
  if(needAn()){iaGate(host,needAn());return;}
  iaP(host,'Answer in order. Each answer is one sentence of your conclusion, and the sentences make one paragraph. Use your own numbers each time. The page checks the numbers.');
  ['c.g','c.cmp','c.int','c.strength','c.meaning'].forEach((id,i)=>{iaH(host,'Sentence '+(i+1));const q=iaQEl(IA.QI[id]);host.appendChild(q);});
  const pv=mk('div','ia-para');pv.innerHTML='<h4>Your conclusion paragraph so far</h4>';
  const body=mk('p','','');const txt=['c.g','c.cmp','c.int','c.strength','c.meaning'].filter(id=>iaIsOk(id)).map(id=>iaGet(id,'a').trim()).join(' ');
  body.textContent=txt||'Your checked sentences will collect here, in order.';pv.appendChild(body);host.appendChild(pv);
};
IA_R[9]=host=>{
  if(needAn()){iaGate(host,needAn());return;}
  iaP(host,'The evaluation is a table. Each row is one source of error, linked to a step of the method and to evidence in <b>your own</b> data: the scatter of your repeats, a non-zero intercept, or your value of g. Use the starters under each box if you are stuck.');
  const P=iaProc().rows,R=iaRes();
  const gl=mk('div','ia-glance');
  gl.innerHTML='<h4>Your data at a glance</h4><p>Range of your repeats at each length (greatest minus smallest, s): '+P.map(r=>r.ls+' m: '+iaFmt(Math.max.apply(null,r.ts)-Math.min.apply(null,r.ts),3)).join('; ')+'.</p><p>Your best-fit line has an intercept of '+iaFmt(R.c,3)+' ± '+iaFmt(R.dc,1)+' s² and a gradient of '+iaFmt(R.m,3)+' s² m⁻¹.</p>';
  host.appendChild(gl);
  iaGroup(host,['Source of error','Random or systematic','Effect on result','Improvement'],[1,2,3].map(i=>({d:IA.QI['v.e'+i],head:'Row '+i,cells:[['src','step'],['type'],['effect'],['improve']]})),'Check all rows');
  iaH(host,'Scatter and the intercept');
  iaQs(host,['e.scatter','e.int']);
  const f=mk('div','ia-finish');
  f.innerHTML='<h4>Your report</h4><p>Download your report as a Word file. Every section is in report order, with its checklist and the items you answered ticked. You add your graph where the placeholder is.</p>';
  const b=mk('div','bar');const w=mk('button','btn primary','Download the Word report');w.type='button';w.addEventListener('click',()=>iaDownloadDocx());b.appendChild(w);f.appendChild(b);host.appendChild(f);
};
const IA_STEPS=[['Given',['meth']],['Variables',['var']],['Lab data',['data']],['Background',['bg']],['Uncertainty',['data']],['Graph',['graph']],['Max and min',['an']],['Conclusion',['cc']],['Evaluation',['ev']]];

/* ---------- build the tab ---------- */
(function(){
  const errs=iaCoverage();window.__iaCoverage=errs;if(errs.length)console.warn('IA checklist coverage problems:\n'+errs.join('\n'));
  const acts=$('#panel-ia .acts'),root=mk('div','ia');IA.root=root;
  const top=mk('div','ia-top');
  top.innerHTML='<p class="ia-intro">Build a complete IA-style report on the simple pendulum, one section at a time, with your own data. You will mark yourself against a checklist at every step. At the end you download a Word report to keep as a model. Your answers are saved in this browser.</p>';
  const tools=mk('div','ia-tools');
  tools.innerHTML='<span class="ia-progress" aria-live="polite"></span>';
  const bx=mk('button','btn','Excel file');bx.type='button';bx.title='Your raw data with empty columns for your own working';bx.addEventListener('click',()=>iaDownloadXlsx());
  const bw=mk('button','btn','Word report');bw.type='button';bw.title='The report so far, in report order';bw.addEventListener('click',()=>iaDownloadDocx());
  tools.appendChild(bx);tools.appendChild(bw);top.appendChild(tools);root.appendChild(top);
  const nav=mk('nav','ia-stepper');nav.setAttribute('aria-label','Steps');
  IA_STEPS.forEach(([t],i)=>{const b=mk('button','ia-step',(i+1)+' '+t);b.type='button';b.dataset.n=i+1;b.addEventListener('click',()=>{IA.S.step=i+1;IA.paint();saveSoon();});nav.appendChild(b);});
  root.appendChild(nav);
  const split=mk('div','ia-split');IA.main=mk('div','ia-main');IA.aside=mk('aside','ia-aside');IA.aside.setAttribute('aria-label','Checklist');
  split.appendChild(IA.main);split.appendChild(IA.aside);root.appendChild(split);
  const foot=mk('div','ia-nav');const bk=mk('button','btn','← Back'),nx=mk('button','btn primary','Next →');bk.type=nx.type='button';
  bk.addEventListener('click',()=>{if(IA.S.step>1){IA.S.step--;IA.paint();saveSoon();}});nx.addEventListener('click',()=>{if(IA.S.step<9){IA.S.step++;IA.paint();saveSoon();}});
  foot.appendChild(bk);foot.appendChild(nx);root.appendChild(foot);
  acts.appendChild(root);
  IA.steps=IA_STEPS.map(([t,secs],i)=>({n:i+1,t,secs}));
  IA.paint=function(scroll){
    const n=IA.S.step;
    IA.main.innerHTML='';
    const h=mk('h3','ia-stepname',n+'. '+IA_STEPS[n-1][0]);IA.main.appendChild(h);
    IA_R[n](IA.main);
    $$('.ia-step',root).forEach(b=>{const on=+b.dataset.n===n;b.classList.toggle('is-on',on);b.setAttribute('aria-current',on?'step':'false');});
    bk.disabled=n===1;nx.disabled=n===9;
    iaRefresh();
    if(scroll)root.scrollIntoView({block:'start'});
  };
  const fresh=()=>JSON.parse(JSON.stringify({step:1,f:{},ok:{},okRev:{},ovr:{},tries:{},rev:0,nrows:Math.max(6,IA_MODEL.lengths.length)}));
  track(root,{
    getState:()=>JSON.parse(JSON.stringify(IA.S)),
    setState:st=>{IA.S=Object.assign(fresh(),st||{});IA.paint();},
    isDone:()=>IA.Q.length>0&&IA.Q.every(q=>iaIsOk(q.id))
  });
  IA.paint();
  window.__IA=IA;window.__iaFns={iaIsOk,iaSet,iaGet,iaRes,iaProc,iaFit,iaBounds,iaHits,iaFmt};
})();
