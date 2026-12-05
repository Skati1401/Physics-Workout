/* ================= IA practice engine (tools/ia-gen/engine.js) =================
   One page, nine steps (the tabs). Everything about the experiment is in X (the experiment's data.js, above this).
   Every question names its step, its report section and the checklist items it covers (ck). An item is ticked when
   every question that covers it has been checked correct. iaCoverage() lists any question with no item and any item
   with no question; it runs on load (window.__iaCoverage) and must be empty.
   The page never draws a graph, a line or a conclusion for the student: it checks what they enter against their own data. */
const $=(s,r)=>(r||document).querySelector(s);
const $$=(s,r)=>Array.from((r||document).querySelectorAll(s));
const mk=(tag,cls,html)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e;};
const byId=id=>document.getElementById(id);
const FR=t=>String(t).replace(/(\d) (?=\d{3}\b)/g,'$1\u00a0').replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g,'<span class="frac"><span>$1</span><span>$2</span></span>');
const raf=f=>requestAnimationFrame(f);
const esc=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function celebrate(el){if(!el)return;el.classList.remove('celebrate');void el.offsetWidth;el.classList.add('celebrate');}
const STORE_KEY='{{STORE_KEY}}';
const TAB_IDS={{TAB_IDS}};
const XL_COLS=['F','G','H','I','J','K','L','M'];

/* ---------- numbers ---------- */
// "4.5", "4,5", "4.5e-3", "4.5×10^-3", "± 0.2" -> number; anything else -> NaN
function iaN(s){
  if(s==null)return NaN;
  s=String(s).trim().replace(/^±\s*/,'').replace(/−|–/g,'-').replace(/(\d),(\d)/,'$1.$2').replace(/\s*[×x*]\s*10\s*\^?\s*([-+]?\d+)\s*$/i,'e$1');
  return /^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(s)?parseFloat(s):NaN;
}
const iaDp=s=>{const m=String(s).trim().replace(/^±\s*/,'').match(/^[-+]?\d*\.(\d+)$/);return m?m[1].length:0;};
function iaSf(s){
  let t=String(s).trim().replace(/^±\s*/,'').replace(/^[-+]/,'').replace(/e.*$/i,'');
  const dot=t.indexOf('.')>=0;
  t=t.replace('.','').replace(/^0+/,'');
  if(!dot)t=t.replace(/0+$/,'');
  return t.length;
}
const iaClose=(a,b,rel,abs)=>Math.abs(a-b)<=Math.abs(b)*(rel||0)+(abs||0)+1e-12;
function iaUSf(u){return String(Math.abs(u).toExponential(6)).charAt(0)==='1'?2:1;}   // an uncertainty has 1 s.f., or 2 if it starts with a 1
const iaFmt=(x,sf)=>{x=+x;if(!isFinite(x))return '?';return String(+x.toPrecision(sf||3));};
const iaFix=(x,dp)=>isFinite(x)?(+x).toFixed(Math.max(0,dp)):'';
function iaNums(t){
  t=String(t).replace(/−/g,'-').replace(/(\d)\s*[×x]\s*10\s*\^?\s*([-+]?\d+)/gi,'$1e$2').replace(/(\d),(\d)/g,'$1.$2');
  return (t.match(/[-+]?\d*\.?\d+(?:e[-+]?\d+)?/gi)||[]).map(Number).filter(isFinite);
}
const iaHas=(nums,target,rel,abs)=>nums.some(v=>Math.abs(v-target)<=Math.abs(target)*(rel||0)+(abs||0)+1e-12);
const iaWords=t=>String(t||'').trim().split(/\s+/).filter(Boolean).length;
// "9.7 ± 0.3", "9.7 +/- 0.3" -> {v:'9.7', u:'0.3'}
function iaParseUnc(s){const m=String(s||'').replace(/\u2212/g,'-').match(/([-+]?\d*\.?\d+)\s*(?:±|\+\/-|\+-)\s*(\d*\.?\d+)/);return m?{v:m[1],u:m[2]}:null;}
// an uncertainty typed in a heading cell: "± 0.2", "0.2", "+/- 0.2 s" -> 0.2
function iaUnc(s){const m=String(s||'').replace(/\u2212/g,'-').replace(/\+\/-|\+-/,'±').match(/^\s*±?\s*(\d*\.?\d+)\s*[a-z]*\s*$/i);return m?parseFloat(m[1]):null;}
// a one-line column heading: "Time (± 0.2 s)", "l / m (± 0.001 m)", "T (s)", "T² / s²" -> {v: name, u: unit, e: uncertainty text or null}
function iaHead(s){
  s=String(s||'').replace(/\u2212/g,'-').replace(/\+\/-|\+-/g,'±');
  let e=null,eu='';const m=s.match(/\(?\s*±\s*(\d*\.?\d+)\s*([^\s()]*)\s*\)?/);
  if(m){e=m[1];eu=m[2];s=s.replace(m[0],' ');}
  let u='';const sl=s.match(/\/\s*([^\s()\/]+)\s*$/)||s.match(/\(\s*([^()±]+?)\s*\)\s*$/);
  if(sl){u=sl[1];s=s.replace(sl[0],' ');}
  return {v:s.replace(/\s+/g,' ').trim(),u:(u||eu).trim(),e};
}
const iaUncStr=s=>{const m=String(s||'').match(/\d*\.?\d+/);return m?m[0]:'';};
// lengths written in a sentence, in metres ("0.300 m to 1.000 m" -> [0.3, 1]); cm and mm are converted
function iaLens(t){const o=[];String(t||'').replace(/(\d*\.?\d+)\s*(mm|cm|m)\b/gi,(a,v,u)=>{o.push(parseFloat(v)/(u.toLowerCase()==='mm'?1000:u.toLowerCase()==='cm'?100:1));return a;});
  if(o.length<2)String(t||'').replace(/\d*\.\d+/g,v=>{if(o.indexOf(+v)<0&&+v>0&&+v<5)o.push(+v);return v;});return o;}
// "8 lengths", "eight values" -> 8
function iaCount(t){t=String(t||'');const W={six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,five:5,four:4,three:3};
  const m=t.match(/\b(\d+|six|seven|eight|nine|ten|eleven|twelve|five|four|three)\s*(different\s+)?(values|lengths|readings|points|data points|measurements|steps|settings)\b/i);
  if(m)return W[m[1].toLowerCase()]||parseInt(m[1],10);
  const k=t.replace(/\d*\.\d+/g,'').match(/\b(\d+)\b(?!\s*(mm|cm|m)\b)/);return k?parseInt(k[1],10):null;}
// a length uncertainty with its unit, in metres ("± 1 mm" -> 0.001, "0.001 m" -> 0.001); null if there is no unit
function iaLenU(t){const m=String(t||'').match(/(\d*\.?\d+)\s*(mm|cm|m)\b/i);if(!m)return null;const v=parseFloat(m[1]);return v/(m[2].toLowerCase()==='mm'?1000:m[2].toLowerCase()==='cm'?100:1);}
const iaPlain=t=>String(t).replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g,(a,b,c)=>(/[\s+−-]/.test(b)?'('+b+')':b)+'/'+(/[\s+−-]/.test(c)?'('+c+')':c)).replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>');

/* ---------- state ---------- */
const fresh=()=>({v:1,f:{},ok:{},okRev:{},ovr:{},tries:{},fb:{},rev:0,nctrl:X.vars.ctrl.min,para:'',xl:null,tab:TAB_IDS[0]});
const IA={S:fresh(),Q:[],QI:{},panels:{}};
const iaOk=m=>({ok:true,msg:m||''}),iaBad=m=>({ok:false,msg:m||''});
const iaGet=(q,k)=>{const v=IA.S.f[q+'.'+k];return v==null?'':String(v);};
const iaSet=(q,k,v)=>{IA.S.f[q+'.'+k]=v;};
const iaIsOk=q=>{const d=IA.QI[q];return !!(IA.S.ok[q]&&(!d||!d.own||IA.S.okRev[q]===IA.S.rev));};
function iaQ(d){IA.Q.push(d);IA.QI[d.id]=d;return d;}
const iaDraftChip=()=>X.draft?'<span class="ia-draft" title="Alex replaces this block with his own">DRAFT — replace</span>':'';
const iaSecName=id=>(X.secs.find(s=>s[0]===id)||[0,id])[1];

/* ---------- the student's own data ---------- */
const NR=X.raw.rows,NREP=X.raw.reps;
// the uncertainty in each timing from the heading row (the reaction time); 0.2 s until it is entered
function iaU(){const e=iaHead(iaGet('d.head','y0.h')).e,v=e==null?NaN:parseFloat(e);return isFinite(v)&&v>0?v:0.2;}
function iaRaw(){
  const rows=[];
  for(let i=0;i<NR;i++){
    const xs=iaGet('d.raw','x'+i).trim(),x=iaN(xs),ys=[],yss=[];
    for(let j=0;j<NREP;j++){const s=iaGet('d.raw','y'+i+'_'+j).trim(),v=iaN(s);if(s&&isFinite(v)){ys.push(v);yss.push(s);}}
    rows.push({i,x,xs,ys,yss,empty:!xs&&!ys.length});
  }
  return rows;
}
// the processed values for one complete raw row, from the column formulas in X.xl.cols
function iaCalc(r){
  const tbar=r.ys.reduce((a,b)=>a+b,0)/r.ys.length,range=Math.max.apply(null,r.ys)-Math.min.apply(null,r.ys);
  const b={x:r.x,ys:r.ys,tbar,half:range/2,range,u:iaU()},o=Object.assign({},r,b);
  X.xl.cols.forEach(c=>{o[c.k]=c.calc(b,o);});
  return o;
}
// every complete row, processed, sorted by x (the graph points)
function iaProc(){
  const rows=iaRaw().filter(r=>isFinite(r.x)&&r.ys.length===NREP).map(iaCalc);
  rows.sort((a,b)=>a.x-b.x);
  return {rows};
}
const iaPts=()=>iaProc().rows.map(p=>({x:X.graph.x(p),y:X.graph.y(p),uy:X.graph.uy(p),p}));
// which error bars the line y = m x + c passes through (tol: extra fraction of each bar, plus abs)
function iaHits(P,m,c,tol,abs){
  const miss=[];let hits=0;
  P.forEach((p,i)=>{const d=m*p.x+c-p.y;if(Math.abs(d)<=p.uy*(1+(tol||0))+(abs||0)+1e-9)hits++;else miss.push({i,p,d});});
  return {hits,miss};
}
// the most error bars any straight line can pass through, and the steepest and shallowest such lines (corners of the bars)
function iaBounds(P){
  const pts=[];P.forEach(p=>{pts.push([p.x,p.y+p.uy],[p.x,p.y-p.uy]);});
  let best=-1,lines=[];
  for(let a=0;a<pts.length;a++)for(let b=a+1;b<pts.length;b++){
    if(pts[a][0]===pts[b][0])continue;
    const m=(pts[b][1]-pts[a][1])/(pts[b][0]-pts[a][0]),c=pts[a][1]-m*pts[a][0],h=iaHits(P,m,c,1e-6).hits;
    if(h>best){best=h;lines=[];}
    if(h===best)lines.push({m,c});
  }
  if(!lines.length)return null;
  return {K:best,mMax:Math.max.apply(null,lines.map(l=>l.m)),mMin:Math.min.apply(null,lines.map(l=>l.m))};
}
// the student's own max and min lines and result (step 6)
function iaRes(){
  const n=k=>iaN(k);
  const mx=n(iaGet('an.max','m')),cx=n(iaGet('an.max','c')),mn=n(iaGet('an.min','m')),cn=n(iaGet('an.min','c'));
  const gmax=n(iaGet('an.res','hi')),gmin=n(iaGet('an.res','lo')),g=n(iaGet('an.res','v')),dg=n(iaGet('an.res','u'));
  return {mx,cx,mn,cn,gmax,gmin,g,dg};
}
const needRaw=()=>(iaIsOk('d.head')&&iaIsOk('d.raw'))?null:'Enter and check your headings and results in step 3 first.';
const needAn=()=>(iaIsOk('an.max')&&iaIsOk('an.min')&&iaIsOk('an.res'))?null:'Finish step 6 first: your max and min lines and '+X.result.sym+' are needed here.';

/* ---------- checklist status ---------- */
function iaItemQs(sec,code){return IA.Q.filter(q=>q.sec===sec&&q.ck.indexOf(code)>=0);}
const iaGiven=c=>(X.givenCk||[]).indexOf(c)>=0;
function iaItemDone(sec,code){if(iaGiven(code))return true;const qs=iaItemQs(sec,code);return qs.length>0&&qs.every(q=>iaIsOk(q.id));}
function iaCounts(){let d=0,t=0;X.secs.forEach(([s])=>X.ck[s].forEach(([c])=>{t++;if(iaItemDone(s,c))d++;}));return {done:d,total:t};}
function iaCoverage(){
  const errs=[];
  IA.Q.forEach(q=>{
    if(!q.ck||!q.ck.length)errs.push('question '+q.id+' maps to no checklist item');
    (q.ck||[]).forEach(c=>{if(!X.ck[q.sec]||!X.ck[q.sec].some(x=>x[0]===c))errs.push('question '+q.id+' names '+c+', which is not an item of '+q.sec);});
    if(TAB_IDS.indexOf(q.step)<0)errs.push('question '+q.id+' has no step');
  });
  X.secs.forEach(([s])=>X.ck[s].forEach(([c])=>{if(!iaGiven(c)&&!iaItemQs(s,c).length)errs.push('checklist item '+c+' ('+s+') has no question');}));
  return errs;
}

/* ---------- fields, cells and checks ---------- */
function iaEdited(d,k){
  const S=IA.S;
  S.ok[d.id]=false;
  const fb=S.fb[d.id];if(fb){fb.msg='';if(fb.cells&&k)delete fb.cells[k];if(fb.bad)fb.bad=fb.bad.filter(x=>x!==k);}
  if(d._cells&&d._cells[k]){const c=d._cells[k];c.wrap.classList.remove('is-bad','is-good');if(c.fb)c.fb.textContent='';}
  if(d._fb&&!d._fb.dataset.keep){d._fb.textContent='';d._fb.className='fb';}
  if(d.bump)S.rev++;
  iaRefresh();saveSoon();
}
function iaFieldEl(d,f){
  const val=iaGet(d.id,f.k);let el;
  if(f.t==='sel'){
    el=mk('div','iq-opts');el.setAttribute('role','radiogroup');if(f.label)el.setAttribute('aria-label',f.label);
    (typeof f.opts==='function'?f.opts():f.opts).forEach(([v,l])=>{
      const lab=mk('label','iq-opt'),r=mk('input');r.type='radio';r.name='r-'+d.id+'-'+f.k;r.value=v;r.checked=(val===v);
      r.addEventListener('change',()=>{iaSet(d.id,f.k,v);iaEdited(d,f.k);});
      lab.appendChild(r);lab.appendChild(mk('span','',FR(l)));el.appendChild(lab);
    });
    return el;
  }
  if(f.t==='drop'){
    el=mk('select','iq-sel');
    (typeof f.opts==='function'?f.opts():f.opts).forEach(([v,l])=>{const o=mk('option','',esc(l));o.value=v;if(val===v)o.selected=true;el.appendChild(o);});
    el.addEventListener('change',()=>{iaSet(d.id,f.k,el.value);iaEdited(d,f.k);});
  }else if(f.t==='area'){el=mk('textarea','iq-area');el.rows=f.rows||2;el.value=val;}
  else{el=mk('input','iq-in'+(f.t==='num'?' iq-num':''));el.type='text';el.value=val;if(f.t==='num')el.inputMode='decimal';}
  if(f.w)el.style.width=f.w;
  if(el.tagName!=='SELECT'){el.autocomplete='off';el.spellcheck=f.t==='area';el.placeholder=f.ph||'';}
  el.setAttribute('aria-label',iaPlain(f.aria||f.label||d.label||(d.prompt?d.prompt.slice(0,120):f.k)));
  if(el.tagName!=='SELECT')el.addEventListener('input',()=>{iaSet(d.id,f.k,el.value);iaEdited(d,f.k);});
  if(f.starters){
    const w=mk('div','iq-wrap'),st=mk('div','iq-starters');w.appendChild(el);
    f.starters.forEach(s=>{
      const b=mk('button','iq-starter',esc(s));b.type='button';b.setAttribute('aria-label','Add the sentence starter: '+s);
      b.addEventListener('click',()=>{
        const a=el.selectionStart==null?el.value.length:el.selectionStart,e=el.selectionEnd==null?a:el.selectionEnd;
        const pre=el.value.slice(0,a),add=(pre&&!/\s$/.test(pre)?' ':'')+s+' ';
        el.value=pre+add+el.value.slice(e);iaSet(d.id,f.k,el.value);el.focus();el.selectionStart=el.selectionEnd=pre.length+add.length;iaEdited(d,f.k);
      });
      st.appendChild(b);
    });
    w.appendChild(st);return w;
  }
  return el;
}
// a field inside a table cell, with its own feedback line under it
function iaCell(d,f){
  const wrap=mk('div','ia-cell');wrap.appendChild(iaFieldEl(d,f));
  const fb=mk('div','cell-fb');fb.setAttribute('aria-live','polite');wrap.appendChild(fb);
  d._cells=d._cells||{};d._cells[f.k]={wrap,fb};
  return wrap;
}
function iaShowFb(d){
  const r=IA.S.fb[d.id];
  if(d._cells)Object.keys(d._cells).forEach(k=>{const c=d._cells[k];c.wrap.classList.remove('is-bad','is-good');if(c.fb)c.fb.textContent='';});
  if(!r)return;
  if(r.cells&&d._cells)Object.keys(r.cells).forEach(k=>{const c=d._cells[k];if(!c)return;const m=r.cells[k];c.wrap.classList.add(m?'is-bad':'is-good');if(c.fb)c.fb.textContent=m||'';});
  if(r.bad&&d._cells)r.bad.forEach(k=>{const c=d._cells[k];if(c)c.wrap.classList.add('is-bad');});
  if(d._fb&&r.msg!=null){d._fb.innerHTML=(r.ok?'✓ ':'')+FR(esc(r.msg));d._fb.className='fb '+(r.ok?'good':'bad');}
}
function iaRunCheck(d){
  const S=IA.S;
  if(d.need){const n=d.need();if(n){S.fb[d.id]={ok:false,msg:n};S.ok[d.id]=false;iaShowFb(d);iaRefresh();return false;}}
  let r;try{r=d.check(k=>iaGet(d.id,k));}catch(e){console.error(e);r=iaBad('Something went wrong with that check. Try changing your answer.');}
  if(r.cells&&r.ok==null){const bad=Object.keys(r.cells).filter(k=>r.cells[k]);r.ok=!bad.length;}
  S.tries[d.id]=(S.tries[d.id]||0)+1;
  S.ok[d.id]=!!r.ok;S.okRev[d.id]=S.rev;if(r.ok)S.ovr[d.id]=false;
  S.fb[d.id]={ok:!!r.ok,msg:r.msg||'',cells:r.cells||null,bad:r.bad||null};
  iaShowFb(d);
  if(r.ok)celebrate(d._fb);
  if(d._ovr)d._ovr.hidden=!(d.fuzzy&&!r.ok&&S.tries[d.id]>=2);
  iaRefresh();saveSoon();
  return !!r.ok;
}
// the footer of a question: the checklist items it covers, Check, the feedback line
function iaFoot(d,label){
  const S=IA.S,foot=mk('div','iq-foot');
  const tags=mk('span','iq-tags');tags.title='Checklist items this covers';d.ck.forEach(c=>tags.appendChild(mk('span','iq-tag',c)));foot.appendChild(tags);
  const btn=mk('button','btn primary',label||'Check');btn.type='button';foot.appendChild(btn);
  const fb=mk('span','fb');fb.setAttribute('aria-live','polite');foot.appendChild(fb);d._fb=fb;
  if(d.fuzzy){
    const ov=mk('button','btn iq-ovr','My teacher has checked this');ov.type='button';ov.hidden=true;d._ovr=ov;
    ov.addEventListener('click',()=>{S.ok[d.id]=true;S.okRev[d.id]=S.rev;S.ovr[d.id]=true;S.fb[d.id]={ok:true,msg:'Marked as checked by your teacher.'};iaShowFb(d);ov.hidden=true;iaRefresh();saveSoon();});
    foot.appendChild(ov);
  }
  btn.addEventListener('click',()=>iaRunCheck(d));d._btn=btn;
  return foot;
}
function iaRestore(d){
  const S=IA.S;
  if(S.fb[d.id]&&(S.fb[d.id].ok?iaIsOk(d.id):true))iaShowFb(d);
  else if(iaIsOk(d.id)){d._fb.textContent=S.ovr[d.id]?'Marked as checked by your teacher.':'✓ Checked.';d._fb.className='fb good';}
}
// a question in a box: prompt, fields, footer
function iaQEl(d){
  const box=mk('div','iq');box.dataset.q=d.id;
  if(d.prompt)box.appendChild(mk('p','iq-prompt',FR(d.prompt)));
  const fl=mk('div','iq-fields');
  d.fields.forEach(f=>{
    const row=mk(f.t==='sel'?'div':'label','iq-fl'+(f.t==='area'||f.w==='100%'||f.t==='sel'?' iq-wide':''));
    if(f.label)row.appendChild(mk('span','iq-lab',FR(f.label)));
    const line=mk('span','iq-line');line.appendChild(iaFieldEl(d,f));if(f.unit)line.appendChild(mk('span','iq-unit',f.unit));row.appendChild(line);
    fl.appendChild(row);
  });
  box.appendChild(fl);box.appendChild(iaFoot(d));
  iaRestore(d);
  return box;
}
function iaPick(id,ck,prompt,tag,good,bad){
  const opts=()=>X.model.steps.map((s,i)=>['s'+i,'Step '+(i+1)+': '+s.text.replace(/\s+/g,' ').slice(0,90)+(s.text.length>90?'…':'')]);
  const want=()=>'s'+X.model.steps.findIndex(s=>s.tags.indexOf(tag)>=0);
  iaQ({id,step:'s1',sec:'meth',ck,prompt,fields:[{k:'a',t:'drop',label:'Step of the method',opts:()=>[['','Choose a step…']].concat(opts())}],
    check:g=>!g('a')?iaBad('Choose a step first.'):(g('a')===want()?iaOk(good):iaBad(bad))});
}

/* ---------- the questions the engine builds from X ---------- */
// step 2, table 1: one question per row; every cell is checked and gets its own feedback
X.vars.rows.forEach(r=>iaQ({id:r.id,step:'s2',sec:'var',ck:r.ck,fuzzy:true,label:r.head+' variable',fields:X.vars.cols.map(([k,l])=>({k,t:'area',rows:2,label:r.head+' variable: '+l})),
  check:g=>{const c={};X.vars.cols.forEach(([k])=>c[k]=g(k));
    const empty=X.vars.cols.filter(([k])=>!c[k].trim()).map(([k])=>k),o=r.check(c);
    empty.forEach(k=>o[k]='Fill in this cell.');
    const n=Object.keys(o).filter(k=>o[k]).length;
    return {cells:o,msg:n?r.head+' row: '+n+' cell'+(n>1?'s':'')+' to improve.':r.head+' row: every cell is complete.'};}}));
// step 2, table 2: the controlled variables (the student adds rows; at least X.vars.ctrl.min)
const CT=X.vars.ctrl;
iaQ({id:'v.ctrl',step:'s2',sec:'var',ck:CT.ck,fuzzy:true,label:'Controlled variables',fields:[],
  check:g=>{
    const o={},cats=[];let good=0;
    for(let i=0;i<IA.S.nctrl;i++){
      const nm=g('c'+i+'.name'),why=g('c'+i+'.why'),how=g('c'+i+'.how');
      if(!nm.trim()&&!why.trim()&&!how.trim()){if(i<CT.min){o['c'+i+'.name']='Fill in this row: you need at least '+CT.min+' controlled variables.';}continue;}
      const cat=CT.cats.find(c=>c.name.test(nm));
      if(!nm.trim())o['c'+i+'.name']='Name the variable.';
      else if(!cat)o['c'+i+'.name']='That is not something that changes the period or how you measure it. Think about the bob, the thread, the angle, the pivot, the timing.';
      else if(cats.indexOf(cat.id)>=0)o['c'+i+'.name']='You already have this one in another row. Choose a different variable.';
      else o['c'+i+'.name']='';
      if(cat)cats.push(cat.id);
      o['c'+i+'.why']=!why.trim()?'Fill in this cell.':(cat&&(iaWords(why)<4||!cat.why.test(why))?'Say what would go wrong, for T or for measuring l, if it changed.':'');
      o['c'+i+'.how']=!how.trim()?'Fill in this cell.':(cat&&(iaWords(how)<3||!cat.how.test(how))?'Say what you actually do to keep it the same, and how you check it.':'');
      if(cat&&!o['c'+i+'.name']&&!o['c'+i+'.why']&&!o['c'+i+'.how'])good++;
    }
    const n=Object.keys(o).filter(k=>o[k]).length;
    return {cells:o,ok:!n&&good>=CT.min,msg:n?n+' cell'+(n>1?'s':'')+' to improve.':(good<CT.min?'You need at least '+CT.min+' complete rows.':good+' controlled variables, each with why and how.')};}});
// step 3: one heading per raw column, Name (± uncertainty unit)
const RAWCOLS=[{k:'x',title:X.raw.x.title,h:X.raw.head.x}].concat(Array.from({length:NREP},(_,j)=>({k:'y'+j,title:X.raw.y.title+(j+1),h:X.raw.head.y,j})));
iaQ({id:'d.head',step:'s3',sec:'raw',ck:['R1'],bump:true,fields:[],
  check:g=>{
    const o={};
    RAWCOLS.forEach(c=>{
      const t=g(c.k+'.h');if(!t.trim()){o[c.k+'.h']='Fill in this cell.';return;}
      const p=iaHead(t),m=[],vm=c.h.v(p.v,c.j);if(vm)m.push(vm);
      if(p.e==null)m.push('Add the uncertainty in brackets after the name, with its unit: Name (± … unit).');else{const em=c.h.e(p.e);if(em)m.push(em);}
      if(p.e!=null){const um=p.u?c.h.u(p.u):'Add the unit after the uncertainty.';if(um)m.push(um);}
      o[c.k+'.h']=m.join(' ');});
    const us=RAWCOLS.filter(c=>c.k!=='x').map(c=>{const e=iaHead(g(c.k+'.h')).e;return e==null?null:parseFloat(e);});
    if(us.every(v=>v!=null)&&us.some(v=>Math.abs(v-us[0])>1e-9))RAWCOLS.filter(c=>c.k!=='x').forEach(c=>{if(!o[c.k+'.h'])o[c.k+'.h']='Use the same uncertainty in every timing column.';});
    const n=Object.keys(o).filter(k=>o[k]).length;
    return {cells:o,msg:n?n+' heading'+(n>1?'s':'')+' to fix.':'Every column has its variable, uncertainty and unit.'};}});
// step 3: the results
iaQ({id:'d.raw',step:'s3',sec:'raw',ck:['R2','R3','R4'],bump:true,fields:[],need:()=>iaIsOk('d.head')?null:'Check your headings first: the uncertainty of the timings is used to check your repeats.',
  check:()=>{
    const rows=iaRaw(),m=[],bad=[],u=iaU(),xdp=X.raw.xdp,ydp=X.raw.ydp,yl=k=>X.raw.y.title+(k+1);
    const inc=rows.filter(r=>!(isFinite(r.x)&&r.ys.length===NREP&&r.xs));
    inc.forEach(r=>{if(!r.xs||!isFinite(r.x))bad.push('x'+r.i);for(let j=0;j<NREP;j++){const s=iaGet('d.raw','y'+r.i+'_'+j).trim();if(!s||!isFinite(iaN(s)))bad.push('y'+r.i+'_'+j);}});
    if(inc.length)m.push('Fill in every row with a number in each cell: row'+(inc.length>1?'s ':' ')+inc.map(r=>r.i+1).join(', ')+(inc.length>1?' are':' is')+' not complete.');
    const full=rows.filter(r=>inc.indexOf(r)<0);
    const bx=full.filter(r=>iaDp(r.xs)!==xdp);bx.forEach(r=>bad.push('x'+r.i));
    if(bx.length)m.push('Record '+X.raw.x.title+' to '+xdp+' decimal places (to 0.001 m), e.g. 0.700: row'+(bx.length>1?'s ':' ')+bx.map(r=>r.i+1).join(', ')+'.');
    const big=full.filter(r=>r.x<=0||r.x>3);big.forEach(r=>bad.push('x'+r.i));
    if(big.length)m.push('Row'+(big.length>1?'s ':' ')+big.map(r=>r.i+1).join(', ')+': lengths are in metres (between 0 and 3 m).');
    const by=[];full.forEach(r=>r.yss.forEach((s,j)=>{if(iaDp(s)!==ydp){by.push('row '+(r.i+1)+' '+yl(j));bad.push('y'+r.i+'_'+j);}}));
    if(by.length)m.push('Record every timing to '+ydp+' decimal places (to 0.01 s), as the stopwatch shows: '+by.slice(0,4).join(', ')+(by.length>4?' and '+(by.length-4)+' more':'')+'.');
    const dup=full.filter((r,i)=>full.findIndex(q=>Math.abs(q.x-r.x)<1e-9)!==i);dup.forEach(r=>bad.push('x'+r.i));
    if(dup.length)m.push('Each row needs a different length: row'+(dup.length>1?'s ':' ')+dup.map(r=>r.i+1).join(', ')+' repeat'+(dup.length>1?'':'s')+' a length.');
    if(!m.length){
      const xs=full.map(r=>r.x);if(Math.max.apply(null,xs)<2*Math.min.apply(null,xs))m.push('Your longest length is less than twice your shortest: spread the lengths over a wider range, as the method does.');
      full.forEach(r=>r.ys.forEach((t,j)=>{const oth=r.ys.filter((_,k)=>k!==j),mo=oth.reduce((a,b)=>a+b,0)/oth.length;
        if(Math.abs(t-mo)>X.raw.agree*u+1e-9){m.push('Row '+(r.i+1)+': '+yl(j)+' ('+r.yss[j]+' s) is '+Math.abs(t-mo).toFixed(2)+' s from the mean of the other two, more than '+X.raw.agree+' × your ± '+iaFmt(u,2)+' s. Time it again in the lab.');bad.push('y'+r.i+'_'+j);}}));
      full.forEach(r=>{const tb=r.ys.reduce((a,b)=>a+b,0)/r.ys.length,p=X.raw.plausible(r.x,tb);if(p){m.push('Row '+(r.i+1)+': '+p);bad.push('x'+r.i);}});
    }
    return {ok:!m.length,bad,msg:m.length?m.slice(0,5).join(' '):'Eight lengths, three timings each, recorded to the resolution of the instruments, and the repeats agree.'};}});
// step 4: the uploaded Excel file (the page reads only the shaded columns)
iaQ({id:'x.upload',step:'s4',sec:'proc',ck:['P1','P2','P3','P4'],own:true,fields:[],need:()=>needRaw()||(IA.S.xl?null:'Upload your Excel file first.'),
  check:()=>iaCheckXl()});
iaQ({id:'x.sample',step:'s4',sec:'proc',ck:['P5'],own:true,need:needRaw,
  prompt:'Sample calculation for your report: Δ(T²) = 2 × T × ΔT for your <b>shortest</b> length. Type T and ΔT from that row, then Δ(T²) to 1 significant figure.',
  fields:[{k:'T',t:'num',w:'100px',label:'T',unit:'s'},{k:'dT',t:'num',w:'100px',label:'ΔT',unit:'± s'},{k:'v',t:'num',w:'100px',label:'Δ(T²) = 2 × T × ΔT',unit:'± s²'}],
  check:g=>{const P=iaProc().rows;if(!P.length)return iaBad('Enter your results in step 3 first.');const r=P[0],T=iaN(g('T')),dT=iaN(g('dT')),v=iaN(g('v'));
    if(!isFinite(T)||!isFinite(dT)||!isFinite(v))return iaBad('Fill in all three numbers.');
    if(!iaClose(T,r.T,0.002,0.0006))return iaBad('That is not T for your shortest length ('+r.xs+' m): the average time divided by 10.');
    if(!iaClose(dT,r.dT,0.05,0.0006))return iaBad('That is not ΔT for your shortest length: Δt divided by 10.');
    if(!iaClose(v,r.dT2,0.15,0.0051))return iaBad(iaClose(v,2*r.dT,0.1,0.0006)?'You have 2 × ΔT. Multiply by T as well.':'Work it out again: 2 × T × ΔT.');
    if(iaSf(g('v'))!==iaUSf(v))return iaBad('Right size. Round an uncertainty to 1 significant figure (2 if it starts with a 1).');
    return iaOk('Sample calculation: Δ(T²) = 2 × '+g('T')+' × '+g('dT')+' = '+g('v')+' s².');}});
// step 6: the max and min lines, read off the student's own graph
function iaCheckLine(g,kind){
  const P=iaPts(),G=X.graph;
  const x1=iaN(g('x1')),y1=iaN(g('y1')),x2=iaN(g('x2')),y2=iaN(g('y2')),m=iaN(g('m')),c=iaN(g('c'));
  if([x1,y1,x2,y2].some(v=>!isFinite(v)))return iaBad('Read two points off your '+kind+' line and type both coordinates of each.');
  const xs=P.map(p=>p.x),span=Math.max.apply(null,xs)-Math.min.apply(null,xs);
  if(Math.abs(x2-x1)<0.5*span)return iaBad('Your two points are too close together. Choose points near the two ends of the line, at least '+iaFmt(0.5*span,2)+' '+G.xUnit+' apart.');
  const B=iaBounds(P),need=B?B.K:P.length,ms=(y2-y1)/(x2-x1),cs=y1-ms*x1,h=iaHits(P,ms,cs,0.1,0.004);
  if(h.hits<need){
    const lst=h.miss.slice(0,3).map(q=>G.xName+' = '+q.p.p.xs+' '+G.xUnit+' (the line is '+(q.d>0?'above':'below')+' its error bar)');
    return iaBad('A straight line through your two points misses '+h.miss.length+' error bar'+(h.miss.length>1?'s':'')+': '+lst.join('; ')+'. Redraw the line so it goes through the error bars of every point, then read the points again.');
  }
  if(!isFinite(m))return iaBad('Now calculate the gradient from your two points.');
  if(!iaClose(m,ms,0.01,1e-6))return iaBad(iaClose(m,1/ms,0.02)?'You have Δx ÷ Δy. The gradient is [[change in '+G.yName+'|change in '+G.xName+']].':'Work out the gradient again: [[y₂ − y₁|x₂ − x₁]] from your two points.');
  if(iaSf(g('m'))<3)return iaBad('Right size. Give the gradient to 3 significant figures.');
  if(!isFinite(c))return iaBad('Now find the intercept: c = y₁ − m x₁.');
  if(!iaClose(c,cs,0,Math.max(0.006,Math.abs(cs)*0.02)+Math.abs(m-ms)*Math.abs(x1)))return iaBad('Work out the intercept again: c = y₁ − m × x₁, with your gradient and one of your points.');
  if(kind==='min'&&iaIsOk('an.max')&&!(m<iaN(iaGet('an.max','m'))))return iaBad('Your min line must be shallower than your max line.');
  if(kind==='max'&&iaIsOk('an.min')&&!(m>iaN(iaGet('an.min','m'))))return iaBad('Your max line must be steeper than your min line.');
  return iaOk('This line can pass through the error bars of '+(need===P.length?'all your points':'as many points as any straight line can (the scatter is bigger than your error bars: say so in the evaluation)')+', and the gradient and intercept match your points.');
}
['max','min'].forEach(kind=>iaQ({id:'an.'+kind,step:'s6',sec:'an',ck:['A1','A2','A3'],own:true,need:needRaw,label:kind+' line',
  fields:[{k:'x1',t:'num',w:'90px',label:'Point 1: '+X.graph.xName,unit:X.graph.xUnit},{k:'y1',t:'num',w:'90px',label:'Point 1: '+X.graph.yName,unit:X.graph.yUnit},
    {k:'x2',t:'num',w:'90px',label:'Point 2: '+X.graph.xName,unit:X.graph.xUnit},{k:'y2',t:'num',w:'90px',label:'Point 2: '+X.graph.yName,unit:X.graph.yUnit},
    {k:'m',t:'num',w:'110px',label:'Gradient m',unit:X.graph.mUnit},{k:'c',t:'num',w:'110px',label:'Intercept c',unit:X.graph.yUnit}],
  check:g=>iaCheckLine(g,kind)}));
iaQ({id:'an.res',step:'s6',sec:'an',ck:['A4'],own:true,need:()=>(iaIsOk('an.max')&&iaIsOk('an.min'))?null:'Check your max and min lines first.',
  fields:[{k:'lo',t:'num',w:'100px',label:X.result.sym+' from the max line',unit:X.result.unit},{k:'hi',t:'num',w:'100px',label:X.result.sym+' from the min line',unit:X.result.unit},
    {k:'v',t:'num',w:'100px',label:X.result.sym,unit:X.result.unit},{k:'u',t:'num',w:'100px',label:'Δ'+X.result.sym,unit:X.result.unit}],
  check:g=>{const R=iaRes(),hi=iaN(g('hi')),lo=iaN(g('lo')),v=iaN(g('v')),u=iaN(g('u'));
    if([hi,lo,v,u].some(x=>!isFinite(x)))return iaBad('Fill in all four numbers.');
    const wHi=X.result.fromM(X.result.maxFrom==='min'?R.mn:R.mx),wLo=X.result.fromM(X.result.maxFrom==='min'?R.mx:R.mn);
    if(!iaClose(hi,wHi,0.004,0.006))return iaBad(iaClose(hi,wLo,0.004,0.006)?'You have swapped the two lines.':'Work out '+X.result.sym+' from the gradient of your min line again ('+X.result.formula+').');
    if(!iaClose(lo,wLo,0.004,0.006))return iaBad('Work out '+X.result.sym+' from the gradient of your max line again ('+X.result.formula+').');
    if(!iaClose(v,(hi+lo)/2,0.002,0.006))return iaBad('The mean is [['+X.result.sym+'<sub>max</sub> + '+X.result.sym+'<sub>min</sub>|2]], using your two values.');
    if(iaClose(u,hi-lo,0.03,0.006)&&!iaClose(u,(hi-lo)/2,0.03,0.006))return iaBad('That is the whole difference. Δ'+X.result.sym+' is half of it.');
    if(!iaClose(u,(hi-lo)/2,0.05,0.006))return iaBad('Δ'+X.result.sym+' = [['+X.result.sym+'<sub>max</sub> − '+X.result.sym+'<sub>min</sub>|2]], using your two values.');
    return iaOk(X.result.sym+' = '+g('v')+' ± '+g('u')+' '+X.result.unit+' from your own lines. Round it in step 7.');}});
// step 8: the evaluation table (three rows)
// the student's own words for a source, matched to one of X.sources (in X.srcOrder)
const iaSrcOf=t=>{if(!t||!t.trim())return null;const ord=X.srcOrder||X.sources.map(s=>s.id);for(const id of ord){const s=X.sources.find(x=>x.id===id);if(s&&s.name&&s.name.test(t))return s;}return null;};
const IA_HOW=/reduc|decreas|improv|lower|minimi|eliminat|so that|because|more (precise|accurate)|avoid|prevent|remov|smaller|less|closer/i;
const IA_EFF={R:/scatter|spread|vary|varies|differ|random|uncertaint|error bar|precision|range|repeat/i,S:/intercept|shift|offset|systematic|too (long|short|large|small|big|high|low)|bigger|smaller|higher|lower|larger|increase|decrease|\bg\b|gradient|every/i};
['e.r1','e.r2','e.r3'].forEach((id,ix)=>iaQ({id,step:'s8',sec:'ev',ck:['E3','E4','E5'],own:true,fuzzy:true,need:needAn,label:'Row '+(ix+1),
  fields:[{k:'src',t:'area',rows:2,label:'Row '+(ix+1)+': source of error',ph:'Source of error'},{k:'type',t:'text',w:'100%',label:'Row '+(ix+1)+': random or systematic',ph:'Random or systematic?'},
    {k:'impact',t:'area',rows:4,label:'Row '+(ix+1)+': impact on results',starters:['In my data,','This made my error bars','This shifted my intercept','so my value of g']},
    {k:'imp',t:'area',rows:4,label:'Row '+(ix+1)+': improvement',starters:['This could be reduced by','This would reduce the error because']}],
  check:g=>{
    const o={src:'',type:'',impact:'',imp:''},src=iaSrcOf(g('src')),rows=['e.r1','e.r2','e.r3'];
    if(!g('src').trim())o.src='Name a source of error.';
    else if(!src||iaWords(g('src'))<3)o.src='Name a specific source of error in your method, and say what goes wrong.';
    else if(rows.filter(x=>x!==id).some(x=>(iaSrcOf(iaGet(x,'src'))||{}).id===src.id))o.src='You have this source in another row. Choose a different one.';
    else{const types=rows.map(x=>(iaSrcOf(iaGet(x,'src'))||{}).t);if(types.every(Boolean)&&types.every(t=>t===types[0]))o.src='Your three rows need at least one random and one systematic source.';}
    const ty=g('type'),tR=/random/i.test(ty),tS=/systematic/i.test(ty),tv=tR&&!tS?'R':(tS&&!tR?'S':'');
    if(!tv)o.type='Is it random or systematic?';else if(src&&tv!==src.t)o.type='Think again: '+X.why[src.t];
    const imp=g('impact'),nums=iaNums(imp);
    if(src){
      const P=iaProc().rows,R=iaRes(),ev=X.evidence(src.ev,P,R),has=ev.some(v=>isFinite(v)&&nums.some(x=>Math.abs(x-v)<=Math.abs(v)*0.06+0.0061));
      if(iaWords(imp)<8||!IA_EFF[src.t].test(imp))o.impact=src.t==='R'?'Explain what it does to your results: the spread of your repeats, your error bars, the uncertainty in g.':'Explain which way it shifts your results: the intercept, the gradient or g.';
      else if(!has)o.impact='Link it to your own data: quote a number from '+(src.ev==='scatter'?'the spread of your repeats or your error bars.':src.ev==='intercept'?'your intercepts.':'your intercepts or your value of g.');
      const im=g('imp');
      if(iaWords(im)<6||!src.imp.test(im))o.imp='Give a specific improvement for this error that a school laboratory could carry out.';
      else if(!IA_HOW.test(im))o.imp='Say how the improvement reduces the error.';
    }else{if(!imp.trim())o.impact='Fill in this cell.';if(!g('imp').trim())o.imp='Fill in this cell.';}
    const n=Object.keys(o).filter(k=>o[k]).length;
    return {cells:o,msg:'Row '+(ix+1)+': '+(n?n+' cell'+(n>1?'s':'')+' to improve.':'source, impact with your evidence, and an improvement.')};}}));
X.questions();

/* ---------- the Excel file: download ---------- */
const IA_LIBS={};
function iaLoad(src,global){
  if(window[global])return Promise.resolve(window[global]);
  if(IA_LIBS[src])return IA_LIBS[src];
  return IA_LIBS[src]=new Promise((res,rej)=>{const s=document.createElement('script');s.src=src;s.onload=()=>window[global]?res(window[global]):rej(new Error(global+' did not load'));s.onerror=()=>{delete IA_LIBS[src];rej(new Error('Could not load '+src+'. Check your internet connection.'));};document.head.appendChild(s);});
}
function iaSave(blob,name){const a=document.createElement('a'),u=URL.createObjectURL(blob);a.href=u;a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(u);a.remove();},1500);}
function iaMsg(t,el){if(el){el.textContent=t;el.className='fb';}}
const XL={first:5,head:4,u:'C3'};   // fixed layout: the timing uncertainty in C3, one heading row (4), data rows 5 to 4 + rows; raw columns B (x) and C, D, E (repeats); shaded F onwards
const xlCol=i=>String.fromCharCode(66+i);   // 0 -> B
async function iaDownloadXlsx(fb){
  try{
    iaMsg('Preparing the Excel file…',fb);
    const E=await iaLoad('vendor/exceljs-4.4.0.bare.min.js','ExcelJS');
    const wb=new E.Workbook(),ws=wb.addWorksheet(X.xl.sheet,{views:[{state:'frozen',ySplit:XL.head}]});
    const thin={style:'thin',color:{argb:'FF888888'}},box={top:thin,bottom:thin,left:thin,right:thin},shade={type:'pattern',pattern:'solid',fgColor:{argb:'FFFFF2CC'}};
    ws.getCell('A1').value=X.xl.title;ws.getCell('A1').font={bold:true,size:14};
    ws.getCell('A2').value=X.xl.note;ws.getCell('A2').font={italic:true};
    ws.mergeCells('A3:B3');const ul=ws.getCell('A3');ul.value=X.xl.uLabel;ul.font={bold:true};ul.alignment={horizontal:'right'};
    const uc=ws.getCell(XL.u),ue=iaHead(iaGet('d.head','y0.h')).e;uc.value=iaU();uc.numFmt=ue&&iaDp(ue)?'0.'+'0'.repeat(iaDp(ue)):'0.0';uc.border=box;uc.font={bold:true};
    const a4=ws.getCell('A'+XL.head);a4.value='Row';a4.font={bold:true};a4.border=box;
    RAWCOLS.forEach((c,ci)=>{const h=ws.getCell(xlCol(ci)+XL.head);h.value=iaGet('d.head',c.k+'.h').trim();h.font={bold:true};h.alignment={horizontal:'center',vertical:'middle',wrapText:true};h.border=box;});
    const raw=iaRaw();
    raw.forEach((r,i)=>{
      const row=XL.first+i;ws.getCell('A'+row).value=i+1;ws.getCell('A'+row).border=box;
      const cx=ws.getCell('B'+row);if(isFinite(r.x)){cx.value=r.x;cx.numFmt='0.'+'0'.repeat(X.raw.xdp);}cx.border=box;
      for(let j=0;j<NREP;j++){const s=iaGet('d.raw','y'+i+'_'+j).trim(),v=iaN(s),c=ws.getCell(xlCol(1+j)+row);if(s&&isFinite(v)){c.value=v;c.numFmt='0.'+'0'.repeat(X.raw.ydp);}c.border=box;}
    });
    X.xl.cols.forEach((c,ci)=>{const L=XL_COLS[ci];for(let r=XL.head;r<XL.first+NR;r++){const cell=ws.getCell(L+r);cell.fill=shade;cell.border=box;cell.alignment={horizontal:'center',vertical:'middle',wrapText:r<XL.first};if(r===XL.head)cell.font={bold:true};}});
    ws.getColumn(1).width=15;for(let i=2;i<=1+NREP+1+X.xl.cols.length;i++)ws.getColumn(i).width=12;
    ws.getRow(XL.head).height=45;
    const buf=await wb.xlsx.writeBuffer();
    iaSave(new Blob([buf],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}),X.file+' results.xlsx');
    iaMsg('Downloaded "'+X.file+' results.xlsx". Open it in Excel and follow the steps.',fb);
  }catch(e){console.error(e);iaMsg('Could not make the Excel file: '+e.message,fb);}
}

/* ---------- the Excel file: upload (reads only the shaded columns) ---------- */
const xlText=v=>{if(v==null)return '';if(typeof v==='object'){if(v.richText)return v.richText.map(t=>t.text).join('');if(v.text!=null)return String(v.text);if('result' in v)return v.result==null?'':String(v.result);}return String(v);};
const xlDp=f=>{if(!f||/general/i.test(f))return null;const m=String(f).split(';')[0].match(/0\.(0+)/);return m?m[1].length:(/0/.test(f)?0:null);};
async function iaReadXlsx(file,fb){
  try{
    iaMsg('Reading '+file.name+'…',fb);
    const E=await iaLoad('vendor/exceljs-4.4.0.bare.min.js','ExcelJS');
    const wb=new E.Workbook();await wb.xlsx.load(await file.arrayBuffer());
    const ws=wb.getWorksheet(X.xl.sheet)||wb.worksheets[0];
    if(!ws)throw new Error('the file has no sheet');
    const xl={name:file.name,head:{},rows:[]};
    X.xl.cols.forEach((c,ci)=>{const t=xlText(ws.getCell(XL_COLS[ci]+XL.head).value).trim();xl.head[c.k]=Object.assign({t},iaHead(t));});
    for(let i=0;i<NR;i++){
      const row={};
      X.xl.cols.forEach((c,ci)=>{
        const cell=ws.getCell(XL_COLS[ci]+(XL.first+i)),v=cell.value;let val=null,formula=false,err='';
        if(v&&typeof v==='object'&&('formula' in v||'sharedFormula' in v)){formula=true;val=v.result;if(val&&typeof val==='object'&&val.error)err=val.error;}
        else if(v&&typeof v==='object'&&v.error)err=v.error;
        else val=v;
        row[c.k]={v:typeof val==='number'?val:(val==null||val===''?null:iaN(val)),f:formula,dp:xlDp(cell.numFmt),err,empty:v==null||v===''};
      });
      xl.rows.push(row);
    }
    IA.S.xl=xl;IA.S.ok['x.upload']=false;
    iaMsg('',fb);
    iaRunCheck(IA.QI['x.upload']);
  }catch(e){console.error(e);iaMsg('Could not read that file: '+e.message+'. Upload the .xlsx file you saved from Excel.',fb);}
}
function iaCheckXl(){
  const xl=IA.S.xl,m=[],raw=iaRaw(),C=X.xl.cols,unitOk=(s,u)=>{const a=String(s).replace(/\s+/g,'').replace(/\^2|2$/,'²').replace(/[()]/g,'').toLowerCase(),b=u.toLowerCase();return a===b||a==='/'+b;};
  // headings (row 4)
  const hb=[];C.forEach((c,ci)=>{const h=xl.head[c.k]||{},at=XL_COLS[ci]+XL.head;if(!h.t)hb.push(at+' is empty');else if(!h.v||!c.v.test(h.v))hb.push(at+' needs the name '+c.name);else if(!h.u||!unitOk(h.u,c.unit))hb.push(at+' needs its unit');});
  if(hb.length)m.push('Headings: '+hb.slice(0,4).join('; ')+(hb.length>4?' and '+(hb.length-4)+' more':'')+' (the headings step of the instructions).');
  // every data cell, checked against its formula applied to the student's own values in the cells before it (error carried forward)
  const typed=[],nores=[],errs=[],bycol={};
  raw.forEach((r,i)=>{
    if(!(isFinite(r.x)&&r.ys.length===NREP))return;
    const e=iaCalc(r),row=xl.rows[i],sv={};
    C.forEach((c,ci)=>{
      const cell=row[c.k],at=XL_COLS[ci]+(XL.first+i),want=c.calc(e,sv);
      sv[c.k]=want;
      const add=msg=>{(bycol[ci]=bycol[ci]||[]).push({i,r,msg});};
      if(cell.empty){add('empty: fill it with a formula.');return;}
      if(cell.err){errs.push(c.name+' ('+at+'): Excel shows '+cell.err+'. Check the formula.');return;}
      if(!cell.f)typed.push(at);
      if(cell.v==null||!isFinite(cell.v)){nores.push(at);return;}
      const v=cell.v,step=cell.dp!=null?0.5*Math.pow(10,-cell.dp):0;
      sv[c.k]=v;
      if(iaClose(v,want,0.002,1e-6)||Math.abs(v-want)<=step+1e-9)return;
      const s=(X.xl.slips||[]).find(([k,t])=>k===c.k&&t(v,e,want,sv));
      add(s?s[2]:'you have '+iaFmt(v,4)+', but it should be '+iaFmt(want,4)+'.');
    });
  });
  const wrong=Object.keys(bycol).map(ci=>{const L=bycol[ci],f=L[0];
    return C[ci].name+' (column '+XL_COLS[ci]+'), row '+(f.i+1)+' ('+X.graph.xName+' = '+f.r.xs+' '+X.graph.xUnit+'): '+f.msg+(L.length>1?' Also wrong: row'+(L.length>2?'s ':' ')+L.slice(1).map(x=>x.i+1).join(', ')+'.':'');});
  if(wrong.length)m.push(wrong.join(' '));
  if(errs.length)m.push(errs.slice(0,2).join(' '));
  if(typed.length)m.push('These cells hold a typed number, not a formula: '+typed.slice(0,5).join(', ')+(typed.length>5?' and '+(typed.length-5)+' more':'')+'. Type a formula so that Excel does the working.');
  if(nores.length)m.push('Excel has not saved a value in '+nores.slice(0,3).join(', ')+'. Open the file in Excel, press Ctrl+S and upload it again.');
  // decimal places
  if(!m.length){
    C.forEach((c,ci)=>{
      if(c.dp!=null){const bad=xl.rows.filter(r=>r[c.k].dp!==c.dp);if(bad.length)m.push('Show '+c.name+' (column '+XL_COLS[ci]+') to '+c.dp+' decimal places'+(c.k==='tbar'?', the same as your timings':'')+': step 9 of the instructions.');}
      if(c.sameDpAs){const o=C.find(x=>x.k===c.sameDpAs),oi=C.indexOf(o),bad=xl.rows.filter(r=>r[c.k].dp==null||r[c.k].dp!==r[o.k].dp);if(bad.length)m.push('Give '+c.name+' (column '+XL_COLS[ci]+') the same number of decimal places as its uncertainty '+o.name+' (column '+XL_COLS[oi]+').');}
    });
  }
  return m.length?iaBad(m.join(' ')):iaOk('Every shaded cell is a formula and every value matches your results, with headings and decimal places right.');
}

/* ---------- step pages ---------- */
const R={};
const P_=(host,html,cls)=>{const p=mk('p',cls||'ia-p',FR(html));host.appendChild(p);return p;};
const H_=(host,html)=>{const h=mk('h3','ia-h',html);host.appendChild(h);return h;};
const NOTE=(host,html,cls)=>{const b=mk('div','ia-note'+(cls?' '+cls:''),FR(html));host.appendChild(b);return b;};
const GATE=(host,msg)=>{if(msg)NOTE(host,msg,'ia-gate');};
const QS=(host,ids)=>ids.forEach(id=>host.appendChild(iaQEl(IA.QI[id])));
// numbered steps; a step {q, t} shows its question first and its text only once the question is checked
function iaUnlocks(){$$('[data-unlock]').forEach(e=>{e.hidden=!iaIsOk(e.dataset.unlock);});$$('[data-lockfor]').forEach(e=>{e.hidden=iaIsOk(e.dataset.lockfor);});}
const OLQ=(host,items)=>{const ol=mk('ol','ia-steps-list');items.forEach(s=>{const li=mk('li');
    if(typeof s==='string')li.innerHTML=s;
    else{li.appendChild(iaQEl(IA.QI[s.q]));const lk=mk('p','ia-locked','Answer the question to see this step.');lk.dataset.lockfor=s.q;const b=mk('div','ia-unlock',s.t);b.dataset.unlock=s.q;li.appendChild(lk);li.appendChild(b);}
    ol.appendChild(li);});host.appendChild(ol);iaUnlocks();return ol;};
const OL=(host,items)=>{const ol=mk('ol','ia-steps-list');items.forEach(s=>ol.appendChild(mk('li','',s)));host.appendChild(ol);return ol;};
function iaTableQs(host,cols,rows,label){   // rows: [{d, head, cells:[fieldKey,...]}]
  const sc=mk('div','table-scroll ia-tw'),t=mk('table','units ia-tbl');
  t.innerHTML='<thead><tr><th scope="col"></th>'+cols.map(c=>'<th scope="col">'+c+'</th>').join('')+'</tr></thead>';
  const tb=mk('tbody');
  rows.forEach(r=>{
    const tr=mk('tr'),th=mk('th','ia-rh',r.head);th.scope='row';tr.appendChild(th);
    r.cells.forEach(ks=>{const td=mk('td');[].concat(ks).forEach(k=>{const f=(r.d.fields.find(x=>x.k===k))||{k,t:'area',rows:2,label:r.head+': '+k};td.appendChild(iaCell(r.d,f));});tr.appendChild(td);});
    tb.appendChild(tr);
  });
  t.appendChild(tb);sc.appendChild(t);host.appendChild(sc);
  const foot=mk('div','iq-foot'),tags=mk('span','iq-tags');
  const ck=[];rows.forEach(r=>r.d.ck.forEach(c=>{if(ck.indexOf(c)<0)ck.push(c);}));ck.forEach(c=>tags.appendChild(mk('span','iq-tag',c)));tags.title='Checklist items this covers';foot.appendChild(tags);
  const btn=mk('button','btn primary',label||'Check');btn.type='button';foot.appendChild(btn);
  const fb=mk('span','fb');fb.setAttribute('aria-live','polite');foot.appendChild(fb);
  const ds=[];rows.forEach(r=>{if(ds.indexOf(r.d)<0)ds.push(r.d);});
  let ovr=null;
  if(ds.some(d=>d.fuzzy)){ovr=mk('button','btn iq-ovr','My teacher has checked this');ovr.type='button';ovr.hidden=true;foot.appendChild(ovr);
    ovr.addEventListener('click',()=>{ds.forEach(d=>{IA.S.ok[d.id]=true;IA.S.okRev[d.id]=IA.S.rev;IA.S.ovr[d.id]=true;IA.S.fb[d.id]={ok:true,msg:''};iaShowFb(d);});fb.textContent='Marked as checked by your teacher.';fb.className='fb good';ovr.hidden=true;iaRefresh();saveSoon();});}
  // each row question writes its message into a hidden span; the table's line joins them
  ds.forEach(d=>{d._fb=mk('span','');d._fb.dataset.keep='1';d._ovr=null;});
  const sum=()=>{const bad=ds.filter(d=>!iaIsOk(d.id)&&IA.S.fb[d.id]&&IA.S.fb[d.id].msg);const all=ds.every(d=>iaIsOk(d.id));
    fb.className='fb '+(all?'good':bad.length?'bad':'');fb.textContent=all?'✓ '+ds.map(d=>(IA.S.fb[d.id]||{}).msg||'Checked.').join(' '):bad.map(d=>IA.S.fb[d.id].msg).join(' ');
    if(ovr)ovr.hidden=!(ds.some(d=>!iaIsOk(d.id))&&ds.some(d=>(IA.S.tries[d.id]||0)>=2));};
  btn.addEventListener('click',()=>{ds.forEach(d=>iaRunCheck(d));sum();if(ds.every(d=>iaIsOk(d.id)))celebrate(fb);});
  ds.forEach(d=>{if(IA.S.fb[d.id])iaShowFb(d);});sum();
  host.appendChild(foot);
}

R.s1=host=>{
  P_(host,'This is the model method and diagram. Read it all: your own report uses them with your own data. Then write the caption for the diagram.');
  const card=mk('div','ia-given');
  const left=mk('div','ia-given-t');
  left.innerHTML='<h4>Research question '+iaDraftChip()+'</h4><p>'+FR(X.model.rq)+'</p><h4>Apparatus</h4><ul>'+X.model.apparatus.map(a=>'<li>'+a+'</li>').join('')+'</ul><h4>Method</h4><ol class="ia-method">'+X.model.steps.map(s=>'<li>'+FR(s.text)+'</li>').join('')+'</ol>';
  const right=mk('div','ia-given-f');right.innerHTML='<div class="ia-fig">'+X.diagram()+'</div><p class="ia-figcap">'+iaDraftChip()+' The caption is yours: see the question below.</p>';
  card.appendChild(right);card.appendChild(left);host.appendChild(card);
  H_(host,'Figure caption');
  QS(host,IA.Q.filter(q=>q.step==='s1').map(q=>q.id));
};
R.s2=host=>{
  P_(host,'Fill in both tables yourself. Nothing is filled in for you: press Check and every cell gets its own feedback.');
  H_(host,'Table 1: independent and dependent variables');
  iaTableQs(host,X.vars.cols.map(c=>c[1]),X.vars.rows.map(r=>({d:IA.QI[r.id],head:r.head,cells:X.vars.cols.map(c=>c[0])})),'Check table 1');
  H_(host,'Table 2: controlled variables');
  P_(host,'Think about everything besides '+X.graph.xName+' that could change the period, or change how you measure it. You need at least '+CT.min+' rows.');
  const d=IA.QI['v.ctrl'];d.fields=[];
  for(let i=0;i<IA.S.nctrl;i++)CT.cols.forEach(([k,l])=>d.fields.push({k:'c'+i+'.'+k,t:'area',rows:2,label:'Controlled variable '+(i+1)+': '+l}));
  iaTableQs(host,CT.cols.map(c=>c[1]),Array.from({length:IA.S.nctrl},(_,i)=>({d,head:String(i+1),cells:CT.cols.map(c=>'c'+i+'.'+c[0])})),'Check table 2');
  const b=mk('div','bar'),add=mk('button','btn','Add a row'),rem=mk('button','btn','Remove the last row');add.type=rem.type='button';
  add.disabled=IA.S.nctrl>=CT.max;rem.disabled=IA.S.nctrl<=CT.min;
  add.addEventListener('click',()=>{if(IA.S.nctrl<CT.max){IA.S.nctrl++;IA.S.ok['v.ctrl']=false;paint();saveSoon();raf(()=>{const a=$$('#panel-s2 tbody')[1];const t=a&&a.lastElementChild&&a.lastElementChild.querySelector('textarea');if(t)t.focus();});}});
  rem.addEventListener('click',()=>{if(IA.S.nctrl>CT.min){const i=IA.S.nctrl-1;CT.cols.forEach(([k])=>delete IA.S.f['v.ctrl.c'+i+'.'+k]);IA.S.nctrl--;IA.S.ok['v.ctrl']=false;if(IA.S.fb['v.ctrl'])IA.S.fb['v.ctrl']=null;paint();saveSoon();}});
  b.appendChild(add);b.appendChild(rem);host.appendChild(b);
};
R.s3=host=>{
  P_(host,'Type your results straight into the table in the lab. First write a heading for each column, in the form <b>Name (± uncertainty unit)</b>, and check them; then type each reading as you take it, with every digit the instrument shows. t is the time for '+X.raw.n+' oscillations. The last two columns stay empty here: you work them out in Excel in step 4.');
  const dh=IA.QI['d.head'],dr=IA.QI['d.raw'];dh._cells={};dr._cells={};
  const sc=mk('div','table-scroll ia-tw'),t=mk('table','units ia-tbl ia-rawt');
  const cols=RAWCOLS.map(c=>c.title).concat(X.raw.after);
  t.innerHTML='<thead><tr><th scope="col"></th>'+cols.map(c=>'<th scope="col">'+c+'</th>').join('')+'</tr></thead>';
  const tb=mk('tbody');
  {const tr=mk('tr','ia-hrow'),th=mk('th','ia-rh','Heading');th.scope='row';tr.appendChild(th);
    RAWCOLS.forEach(c=>{const td=mk('td');td.appendChild(iaCell(dh,{k:c.k+'.h',t:'text',ph:'Name (± … unit)',label:'Heading of the '+c.title+' column'}));tr.appendChild(td);});
    X.raw.after.forEach(()=>tr.appendChild(mk('td','ia-later','')));
    tb.appendChild(tr);}
  for(let i=0;i<NR;i++){
    const tr=mk('tr'),th=mk('th','ia-rh',String(i+1));th.scope='row';tr.appendChild(th);
    const td=mk('td');td.appendChild(iaCell(dr,{k:'x'+i,t:'num',label:'Row '+(i+1)+': '+X.raw.x.title}));tr.appendChild(td);
    for(let j=0;j<NREP;j++){const c=mk('td');c.appendChild(iaCell(dr,{k:'y'+i+'_'+j,t:'num',label:'Row '+(i+1)+': '+X.raw.y.title+(j+1)}));tr.appendChild(c);}
    X.raw.after.forEach(a=>{const c=mk('td','ia-later');c.innerHTML='<span class="sr-only">'+a+': worked out in Excel</span>';tr.appendChild(c);});
    tb.appendChild(tr);
  }
  t.appendChild(tb);sc.appendChild(t);host.appendChild(sc);
  const hf=iaFoot(dh,'Check the headings'),rf=iaFoot(dr,'Check the results');
  const wrap=mk('div','ia-two');wrap.appendChild(hf);wrap.appendChild(rf);host.appendChild(wrap);
  iaRestore(dh);iaRestore(dr);
  NOTE(host,'<b>The checks:</b> every length to 0.001 m and every timing to 0.01 s; the three timings at each length agree to within '+X.raw.agree+' × your uncertainty; and the times are what '+X.raw.n+' swings of that length should take. Feedback names the rows to fix. Time a row again rather than change a number.');
};
R.s4=host=>{
  const gate=needRaw();GATE(host,gate);
  P_(host,'You process your results in Excel, on a school PC (desktop Excel for Windows). Download the file: your results are always in the same cells, with your headings as titles. Answer each question to open the step under it, fill in the shaded columns with formulas, then upload the file here to check it.');
  const b=mk('div','bar'),x=mk('button','btn primary','Download the Excel file');x.type='button';x.disabled=!!gate;const xf=mk('span','fb');xf.setAttribute('aria-live','polite');
  x.addEventListener('click',()=>iaDownloadXlsx(xf));b.appendChild(x);b.appendChild(xf);host.appendChild(b);
  H_(host,'Steps in Excel');
  OLQ(host,X.xl.steps);
  H_(host,'Upload your file');
  const d=IA.QI['x.upload'],box=mk('div','iq');box.dataset.q=d.id;
  const lab=mk('label','ia-upload');lab.innerHTML='<span>Choose your saved Excel file (.xlsx)</span>';
  const inp=mk('input');inp.type='file';inp.accept='.xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';inp.disabled=!!gate;lab.appendChild(inp);box.appendChild(lab);
  const uf=mk('p','fb ia-upfb');uf.setAttribute('aria-live','polite');
  if(IA.S.xl)uf.textContent='Last file checked: '+IA.S.xl.name+'. Upload it again after any change.';
  box.appendChild(uf);
  inp.addEventListener('change',()=>{const f=inp.files&&inp.files[0];if(f)iaReadXlsx(f,uf);inp.value='';});
  box.appendChild(iaFoot(d,'Check again'));host.appendChild(box);iaRestore(d);
  H_(host,'Sample calculation');
  QS(host,['x.sample']);
};
R.s5=host=>{
  P_(host,'You draw the graph yourself in Excel, then draw the max and min lines by hand in Word. Answer each question to open the step under it. The page does not check your graph itself: check it against the checklist.');
  OLQ(host,X.graphSteps);
};
R.s6=host=>{
  GATE(host,needRaw());
  OL(host,['Use your graph in Word with its max and min lines.','On the max line, choose two points far apart, near its two ends. Read them off the <b>line</b>, not your data points.','Type both points, then the gradient and the intercept of the line.','Do the same for the min line.','Find '+X.result.sym+' from each gradient, then '+X.result.sym+' and Δ'+X.result.sym+'.']);
  H_(host,'Max line (the steepest)');QS(host,['an.max']);
  H_(host,'Min line (the shallowest)');QS(host,['an.min']);
  H_(host,'Your value of '+X.result.sym);QS(host,['an.res']);
};
R.s7=host=>{
  GATE(host,needAn());
  P_(host,'Answer each question in a sentence, with your own numbers. The page checks the numbers. When all four are checked, they are joined into a draft paragraph for you to edit.');
  const ids=IA.Q.filter(q=>q.step==='s7').map(q=>q.id);
  ids.forEach((id,i)=>{H_(host,'Sentence '+(i+1));QS(host,[id]);});
  const box=mk('div','ia-para');box.innerHTML='<h4>Your conclusion paragraph</h4>';
  const all=ids.every(iaIsOk),joined=()=>ids.map(id=>iaGet(id,'a').trim()).join(' ');
  if(all&&!IA.S.para)IA.S.para=joined();
  const ta=mk('textarea','iq-area ia-para-t');ta.rows=7;ta.value=IA.S.para;ta.disabled=!all;ta.setAttribute('aria-label','Your conclusion paragraph');
  ta.placeholder='Your four checked sentences are joined here. Then edit them into one paragraph: link the sentences and refer back to the research question.';
  ta.addEventListener('input',()=>{IA.S.para=ta.value;saveSoon();});
  box.appendChild(ta);
  const b=mk('div','bar'),again=mk('button','btn','Join my sentences again');again.type='button';again.disabled=!all;
  again.addEventListener('click',()=>{IA.S.para=joined();ta.value=IA.S.para;saveSoon();});
  b.appendChild(again);b.appendChild(mk('span','fb',all?'Edit it here: it goes into your Word report as you leave it.':'Available when all four sentences are checked.'));box.appendChild(b);
  host.appendChild(box);
};
R.s8=host=>{
  GATE(host,needAn());
  NOTE(host,'<b>How to evaluate.</b> Look for the biggest sources of random error and say how to reduce them. Then: does your graph go through the origin? If not, think about possible causes of systematic error. Link every point to evidence in your own data: the spread of your repeats, your intercepts.');
  QS(host,['e.rand','e.origin']);
  H_(host,'Evaluation table');
  P_(host,'Three rows: at least one random and one systematic source. In the impact, quote a number from your own data. Use the sentence starters if you are stuck.');
  iaTableQs(host,['Source of error','Impact on results','Improvement'],['e.r1','e.r2','e.r3'].map((id,i)=>({d:IA.QI[id],head:String(i+1),cells:[['src','type'],'impact','imp']})),'Check the table');
};
R.s9=host=>{
  P_(host,'Download your report as a Word file. It is in report order: method and diagram, variables, raw data, processed data, a box to paste your graph into, the max and min analysis and '+X.result.sym+', your conclusion paragraph and your evaluation table. Each section ends with its checklist, with the items you have done ticked. Keep it as your model IA.');
  const c=iaCounts(),ul=mk('ul','ia-sum');
  X.secs.forEach(([s])=>{const n=X.ck[s].filter(([k])=>iaItemDone(s,k)).length;ul.appendChild(mk('li',n===X.ck[s].length?'is-done':'',esc(iaSecName(s))+': '+n+' of '+X.ck[s].length));});
  host.appendChild(mk('p','ia-p','<b>'+c.done+' of '+c.total+'</b> checklist items ticked so far.'));host.appendChild(ul);
  const b=mk('div','bar'),w=mk('button','btn primary','Download the Word report');w.type='button';const f=mk('span','fb');f.setAttribute('aria-live','polite');
  w.addEventListener('click',()=>iaDownloadDocx(f));b.appendChild(w);b.appendChild(f);host.appendChild(b);
  NOTE(host,'In Word: paste your grouped graph (with its max and min lines) into the box in section 5, delete the checklists once you have used them, then save your final version as a PDF.');
};

/* ---------- the shell: tabs, checklists, progress, saving ---------- */
let activeTab=TAB_IDS[0],saveTimer=null,saveReady=false;
function writeSave(){if(!saveReady)return;IA.S.tab=activeTab;try{localStorage.setItem(STORE_KEY,JSON.stringify(IA.S));}catch(e){}}
function saveSoon(){if(!saveReady)return;clearTimeout(saveTimer);saveTimer=setTimeout(writeSave,600);}
window.addEventListener('pagehide',()=>{clearTimeout(saveTimer);writeSave();});
function iaChecklistEl(sec){
  const box=mk('section','ia-ck');box.dataset.sec=sec;
  const done=X.ck[sec].filter(([c])=>iaItemDone(sec,c)).length;
  box.innerHTML='<h4>Checklist: '+esc(iaSecName(sec))+' <span class="ia-ck-n">'+done+' of '+X.ck[sec].length+'</span></h4>'+iaDraftChip();
  const ul=mk('ul','');
  X.ck[sec].forEach(([c,t])=>{const ok=iaItemDone(sec,c),li=mk('li',ok?'is-done':'');
    li.innerHTML='<span class="ia-box" aria-hidden="true">'+(ok?'✓':'')+'</span><span class="ia-ck-t"><b>'+c+'</b> '+FR(t)+'</span><span class="sr-only">'+(ok?' (done)':' (not done yet)')+'</span>';ul.appendChild(li);});
  box.appendChild(ul);return box;
}
const stepQs=s=>IA.Q.filter(q=>q.step===s);
const stepDone=s=>{const qs=stepQs(s);return qs.length>0&&qs.every(q=>iaIsOk(q.id));};
function iaRefresh(){
  iaUnlocks();
  const panel=byId('panel-'+activeTab);if(!panel)return;
  const aside=$('.ia-aside',panel);aside.innerHTML='';
  const sec=X.stepSecs[activeTab];
  if(sec)aside.appendChild(iaChecklistEl(sec));
  else{const box=mk('section','ia-ck','<h4>All checklists</h4>'+iaDraftChip());const ul=mk('ul','');X.secs.forEach(([s])=>{const n=X.ck[s].filter(([k])=>iaItemDone(s,k)).length,ok=n===X.ck[s].length,li=mk('li',ok?'is-done':'');li.innerHTML='<span class="ia-box" aria-hidden="true">'+(ok?'✓':'')+'</span><span class="ia-ck-t">'+esc(iaSecName(s))+': '+n+' of '+X.ck[s].length+'</span>';ul.appendChild(li);});box.appendChild(ul);aside.appendChild(box);}
  let n=0;const graded=TAB_IDS.filter(t=>stepQs(t).length);
  graded.forEach(t=>{const d=stepDone(t),btn=byId('tab-'+t);if(d)n++;let tk=btn.querySelector('.tab-tick');
    if(d&&!tk){tk=mk('span','tab-tick','<span aria-hidden="true">✓</span><span class="sr-only"> (done)</span>');btn.appendChild(tk);}if(!d&&tk)tk.remove();btn.classList.toggle('is-done',d);});
  const c=iaCounts(),p=$('.ia-progress');if(p)p.textContent=n+' of '+graded.length+' steps done · '+c.done+' of '+c.total+' checklist items ticked';
}
function paint(){
  const panel=byId('panel-'+activeTab),main=$('.ia-main',panel);
  IA.Q.forEach(q=>{q._cells=null;q._fb=null;q._btn=null;q._ovr=null;});
  main.innerHTML='';R[activeTab](main);
  const nav=$('.ia-nav',panel);nav.innerHTML='';const i=TAB_IDS.indexOf(activeTab);
  const bk=mk('button','btn','← Back'),nx=mk('button','btn primary','Next step →');bk.type=nx.type='button';bk.disabled=i===0;nx.disabled=i===TAB_IDS.length-1;
  bk.addEventListener('click',()=>{applyTab(TAB_IDS[i-1]);byId('tab-'+activeTab).scrollIntoView({block:'nearest'});window.scrollTo(0,0);});
  nx.addEventListener('click',()=>{applyTab(TAB_IDS[i+1]);window.scrollTo(0,0);});
  nav.appendChild(bk);nav.appendChild(nx);
  iaRefresh();
}
function applyTab(tab){
  activeTab=tab;
  TAB_IDS.forEach(id=>{const p=byId('panel-'+id);if(p)p.hidden=(id!==tab);});
  $$('.tab-btn').forEach(b=>{const on=b.dataset.tab===tab;b.classList.toggle('is-active',on);b.setAttribute('aria-selected',on?'true':'false');b.tabIndex=on?0:-1;});
  try{const b=byId('tab-'+tab),r=b&&b.parentNode;if(r&&r.scrollWidth>r.clientWidth)r.scrollLeft=b.offsetLeft-r.offsetLeft-32;}catch(e){}
  paint();
  try{history.replaceState(null,'','#'+tab);}catch(e){}
  writeSave();
  try{const b=byId('tab-'+tab);window.pwCountTab&&pwCountTab(tab,b&&b.firstChild?b.firstChild.textContent.trim():tab);}catch(e){}
}
$$('.tab-btn').forEach(b=>b.addEventListener('click',()=>applyTab(b.dataset.tab)));
byId('tab-'+TAB_IDS[0]).parentNode.addEventListener('keydown',e=>{
  if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;
  const i=TAB_IDS.indexOf(activeTab),n=(i+(e.key==='ArrowRight'?1:-1)+TAB_IDS.length)%TAB_IDS.length;
  applyTab(TAB_IDS[n]);byId('tab-'+TAB_IDS[n]).focus();
});

/* ---------- the Word report ---------- */
function iaSvgPng(svg,w,h){
  return new Promise((res,rej)=>{
    const img=new Image(),u=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'}));
    img.onload=()=>{const c=document.createElement('canvas');c.width=w*2;c.height=h*2;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(u);
      c.toBlob(b=>b.arrayBuffer().then(a=>res(new Uint8Array(a))),'image/png');};
    img.onerror=()=>{URL.revokeObjectURL(u);rej(new Error('Could not draw the diagram'));};
    img.src=u;
  });
}
const iaHeadText=k=>iaGet('d.head',k+'.h').trim()||'?';
async function iaDownloadDocx(fb){
  try{
    iaMsg('Preparing the Word report…',fb);
    const D=await iaLoad('vendor/docx-9.5.1.iife.js','docx');
    const {Document,Packer,Paragraph,TextRun,Table,TableRow,TableCell,WidthType,ImageRun,Footer,PageNumber,AlignmentType,ShadingType,BorderStyle}=D;
    const FONT='Arial',SZ=24;
    const run=(t,o)=>new TextRun(Object.assign({text:String(t),font:FONT,size:SZ},o||{}));
    const para=(t,o)=>new Paragraph(Object.assign({children:[run(t,o&&o.run)],spacing:{after:120,line:276}},o&&o.p));
    const head=t=>new Paragraph({children:[run(t,{bold:true,size:28})],spacing:{before:320,after:140},keepNext:true});
    const sub=t=>new Paragraph({children:[run(t,{bold:true})],spacing:{before:160,after:80},keepNext:true});
    const cap=t=>new Paragraph({children:[run(t,{italics:true,size:22})],spacing:{before:80,after:120},keepNext:true});
    const todo=t=>para(t,{run:{italics:true,color:'777777'}});
    const bord={style:BorderStyle.SINGLE,size:4,color:'888888'},B={top:bord,bottom:bord,left:bord,right:bord};
    const cell=(t,o)=>new TableCell({borders:B,margins:{top:60,bottom:60,left:90,right:90},width:{size:o&&o.w||1500,type:WidthType.DXA},shading:o&&o.fill?{type:ShadingType.CLEAR,fill:o.fill,color:'auto'}:undefined,
      children:String(t==null?'':t).split('\n').map(x=>new Paragraph({children:[run(x,{size:20,bold:!!(o&&o.b)})]}))});
    const table=(hd,rows,widths)=>{const w=widths||hd.map(()=>Math.floor(9600/hd.length));
      return new Table({width:{size:w.reduce((a,b)=>a+b,0),type:WidthType.DXA},columnWidths:w,
        rows:[new TableRow({tableHeader:true,children:hd.map((h,i)=>cell(h,{w:w[i],b:true,fill:'E8E8E8'}))})].concat(rows.map(r=>new TableRow({cantSplit:true,children:r.map((c,i)=>cell(c,{w:w[i]}))})))});};
    const ck=sec=>{
      const sh={type:ShadingType.CLEAR,fill:'EDEDED',color:'auto'},kids=[new Paragraph({children:[run('Checklist: '+iaSecName(sec),{bold:true,size:20})],spacing:{before:200,after:60},shading:sh,keepNext:true})];
      if(X.draft)kids.push(new Paragraph({children:[run('DRAFT checklist, to be replaced by your teacher.',{italics:true,size:18})],shading:sh,keepNext:true}));
      X.ck[sec].forEach(([c,t])=>kids.push(new Paragraph({children:[run((iaItemDone(sec,c)?'☑ ':'☐ ')+c+' '+iaPlain(t),{size:20})],spacing:{after:40},shading:sh,keepLines:true,keepNext:c!==X.ck[sec][X.ck[sec].length-1][0]})));
      return kids;};
    const out=[],add=x=>Array.isArray(x)?x.forEach(y=>out.push(y)):out.push(x);
    const png=await iaSvgPng(X.diagram(),560,400);
    let tn=0;const tcap=t=>cap('Table '+(++tn)+': '+t);

    // title
    add(new Paragraph({children:[run(X.model.title,{bold:true,size:36})],spacing:{after:240}}));
    add(para('Research question: '+iaPlain(X.model.rq)));
    add(para('Candidate code: __________     Word count: __________'));
    if(X.draft)add(todo('The method, diagram and checklists are a DRAFT model from your teacher.'));

    // 1 method and diagram
    add(head('1. Method and diagram'));
    add(sub('Apparatus'));X.model.apparatus.forEach(a=>add(para('• '+iaPlain(a),{p:{indent:{left:360}}})));
    add(sub('Method'));X.model.steps.forEach((s,i)=>add(para((i+1)+'. '+iaPlain(s.text),{p:{indent:{left:360,hanging:360}}})));
    add(new Paragraph({alignment:AlignmentType.CENTER,spacing:{before:160},keepNext:true,children:[new ImageRun({type:'png',data:png,transformation:{width:448,height:320},altText:{title:'Figure 1',description:'Diagram of the apparatus',name:'Figure 1'}})]}));
    add(cap(iaGet('m.fig','a').trim()||'Figure 1: (write your caption)'));
    add(ck('meth'));

    // 2 variables
    add(head('2. Variables'));
    add(tcap('Independent and dependent variables'));
    add(table([''].concat(X.vars.cols.map(c=>c[1])),X.vars.rows.map(r=>[r.head].concat(X.vars.cols.map(([k])=>iaGet(r.id,k).trim()))),[1300,2000,2500,2000,1800]));
    add(tcap('Controlled variables'));
    const cr=[];for(let i=0;i<IA.S.nctrl;i++){const row=CT.cols.map(([k])=>iaGet('v.ctrl','c'+i+'.'+k).trim());if(row.some(Boolean))cr.push(row);}
    add(table(CT.cols.map(c=>c[1]),cr.length?cr:[['','','']],[2400,3600,3600]));
    add(ck('var'));

    // 3 raw data
    add(head('3. Raw data'));
    const raw=iaRaw();
    add(tcap('Raw data: '+X.raw.y.title+' is the time for '+X.raw.n+' oscillations'));
    add(table(RAWCOLS.map(c=>iaHeadText(c.k)),raw.filter(r=>!r.empty).map(r=>[r.xs].concat(Array.from({length:NREP},(_,j)=>iaGet('d.raw','y'+r.i+'_'+j).trim())))));
    add(ck('raw'));

    // 4 processed data
    add(head('4. Processed data'));
    const xl=IA.S.xl;
    if(xl&&iaIsOk('x.upload')){
      add(tcap('Processed data (from my spreadsheet)'));
      const hd=[iaHeadText('x')].concat(X.xl.cols.map(c=>{const h=xl.head[c.k]||{};return h.t||(c.name+' ('+c.unit+')');}));
      add(table(hd,raw.map((r,i)=>r.empty?null:[r.xs].concat(X.xl.cols.map(c=>{const v=xl.rows[i][c.k];return v&&v.v!=null?(v.dp!=null?iaFix(v.v,v.dp):iaFmt(v.v,4)):'';}))).filter(Boolean)));
    }else add(todo('(Upload your Excel file in step 4 to fill in this table, or paste the table from your spreadsheet here.)'));
    if(iaIsOk('x.sample')){const P=iaProc().rows;add(sub('Sample calculation ('+X.graph.xName+' = '+(P[0]?P[0].xs:'?')+' '+X.graph.xUnit+')'));
      add(para('Δ(T²) = 2 × T × ΔT = 2 × '+iaGet('x.sample','T')+' × '+iaGet('x.sample','dT')+' = '+iaGet('x.sample','v')+' s²'));}
    add(ck('proc'));

    // 5 graph
    add(head('5. Graph'));
    add(new Table({width:{size:9600,type:WidthType.DXA},columnWidths:[9600],rows:[new TableRow({height:{value:6800,rule:'atLeast'},children:[new TableCell({borders:B,width:{size:9600,type:WidthType.DXA},children:[new Paragraph({alignment:AlignmentType.CENTER,spacing:{before:2800},children:[run('Paste your graph here (made in Excel), grouped with your max and min lines.',{italics:true,color:'777777'})]}),new Paragraph({alignment:AlignmentType.CENTER,children:[run('At least half a page; × markers, error bars, no trendline.',{italics:true,color:'777777',size:20})]})]})]})]}));
    add(cap(iaGet('g.title','a').trim()||'Figure 2: (write your title)'));
    add(ck('graph'));

    // 6 max and min
    add(head('6. Max and min lines'));
    if(iaIsOk('an.max')&&iaIsOk('an.min')){
      const G=X.graph,pt=(id,n)=>'('+iaGet(id,'x'+n)+' '+G.xUnit+', '+iaGet(id,'y'+n)+' '+G.yUnit+')';
      add(tcap('Max and min lines'));
      add(table(['Line','Point 1','Point 2','Gradient / '+G.mUnit,'Intercept / '+G.yUnit],[['Max',pt('an.max',1),pt('an.max',2),iaGet('an.max','m'),iaGet('an.max','c')],['Min',pt('an.min',1),pt('an.min',2),iaGet('an.min','m'),iaGet('an.min','c')]],[1200,2300,2300,1900,1900]));
      add(para('Gradient = (y₂ − y₁)/(x₂ − x₁); intercept c = y₁ − m x₁.',{p:{spacing:{before:120,after:120}}}));
      if(iaIsOk('an.res')){const s=X.result.sym,u=X.result.unit;
        add(para(s+'max = 4π² / (gradient of the min line) = 4π² / '+iaGet('an.min','m')+' = '+iaGet('an.res','hi')+' '+u));
        add(para(s+'min = 4π² / (gradient of the max line) = 4π² / '+iaGet('an.max','m')+' = '+iaGet('an.res','lo')+' '+u));
        add(para(s+' = ('+s+'max + '+s+'min) / 2 = '+iaGet('an.res','v')+' '+u+';   Δ'+s+' = ('+s+'max − '+s+'min) / 2 = '+iaGet('an.res','u')+' '+u));}
    }else add(todo('(Complete step 6 to fill this in.)'));
    add(ck('an'));

    // 7 conclusion
    add(head('7. Conclusion'));
    const cc=IA.S.para.trim()||IA.Q.filter(q=>q.step==='s7'&&iaIsOk(q.id)).map(q=>iaGet(q.id,'a').trim()).join(' ');
    add(cc?para(cc):todo('(Complete step 7 to fill this in.)'));
    add(ck('cc'));

    // 8 evaluation
    add(head('8. Evaluation'));
    if(iaIsOk('e.rand'))add(para('The largest spread of repeats was at '+X.graph.xName+' = '+iaGet('e.rand','l')+' '+X.graph.xUnit+', a range of '+iaGet('e.rand','r')+' s. '+iaGet('e.rand','c').trim()));
    if(iaIsOk('e.origin'))add(para(iaGet('e.origin','a').trim()+' '+iaGet('e.origin','b').trim()));
    add(tcap('Sources of error and improvements'));
    const er=['e.r1','e.r2','e.r3'].map(id=>{const t=iaGet(id,'src').trim();return t?[t+(iaGet(id,'type').trim()?' ('+iaGet(id,'type').trim()+')':''),iaGet(id,'impact').trim(),iaGet(id,'imp').trim()]:null;}).filter(Boolean);
    add(table(['Source of error','Impact on results','Improvement'],er.length?er:[['','','']],[2600,3600,3400]));
    add(ck('ev'));

    const doc=new Document({creator:'',title:X.model.title,styles:{default:{document:{run:{font:FONT,size:SZ}}}},
      sections:[{properties:{page:{size:{width:11906,height:16838},margin:{top:1134,bottom:1134,left:1134,right:1134}}},
        footers:{default:new Footer({children:[new Paragraph({alignment:AlignmentType.CENTER,children:[new TextRun({children:[PageNumber.CURRENT],font:FONT,size:20})]})]})},
        children:out}]});
    iaSave(await Packer.toBlob(doc),X.file+' report.docx');
    iaMsg('Downloaded "'+X.file+' report.docx".',fb);
  }catch(e){console.error(e);iaMsg('Could not make the Word report: '+e.message,fb);}
}

/* ---------- start ---------- */
(function(){
  const errs=iaCoverage();window.__iaCoverage=errs;if(errs.length)console.warn('IA checklist coverage problems:\n'+errs.join('\n'));
  try{const s=JSON.parse(localStorage.getItem(STORE_KEY)||'null');if(s&&typeof s==='object')IA.S=Object.assign(fresh(),s);}catch(e){}
  saveReady=true;
  let t='';try{t=location.hash.slice(1);}catch(e){}
  if(TAB_IDS.indexOf(t)<0)t=IA.S.tab;
  if(TAB_IDS.indexOf(t)<0)t=TAB_IDS[0];
  applyTab(t);
  window.__IA=IA;window.__iaFns={iaIsOk,iaGet,iaSet,iaRes,iaProc,iaRaw,iaBounds,iaPts,iaCalc,iaCheckXl,iaU,paint,applyTab,iaRunCheck,iaCoverage};
})();
