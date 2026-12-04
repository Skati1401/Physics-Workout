/* ================= IA TAB: engine (state, number helpers, questions, checklists) ================= */
const IA={S:{step:1,f:{},ok:{},okRev:{},ovr:{},tries:{},rev:0,nrows:Math.max(6,IA_MODEL.lengths.length)},Q:[],QI:{},root:null,main:null,aside:null,steps:[]};
const iaOk=m=>({ok:true,msg:m||''}), iaBad=m=>({ok:false,msg:m||''});
const iaDraftChip=()=>IA_DRAFT?'<span class="ia-draft" title="Alex replaces this block with his own">DRAFT — replace</span>':'';
const iaPlain=t=>String(t).replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g,'($1/$2)');
const iaSecName=id=>(IA_SECS.find(s=>s[0]===id)||[0,id])[1];

/* ---------- numbers ---------- */
// "4.5", "4,5", "4.5e-3", "4.5×10^-3" -> number; anything else -> NaN
function iaN(s){
  if(s==null)return NaN;
  s=String(s).trim().replace(/−|–/g,'-').replace(/(\d),(\d)/,'$1.$2').replace(/\s*[×x*]\s*10\s*\^?\s*([-+]?\d+)\s*$/i,'e$1');
  return /^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(s)?parseFloat(s):NaN;
}
const iaDp=s=>{const m=String(s).trim().match(/^[-+]?\d*\.(\d+)/);return m?m[1].length:0;};
function iaSf(s){
  let t=String(s).trim().replace(/^[-+]/,'').replace(/e.*$/i,'');
  const dot=t.indexOf('.')>=0;
  t=t.replace('.','').replace(/^0+/,'');
  if(!dot)t=t.replace(/0+$/,'');
  return t.length;
}
const iaRound=(x,sf)=>+(+x).toPrecision(sf);
const iaClose=(a,b,rel,abs)=>Math.abs(a-b)<=Math.abs(b)*(rel||0)+(abs||0)+1e-12;
// the number of significant figures an uncertainty should have: 1, or 2 if it starts with a 1
function iaUSf(u){const d=String(Math.abs(u).toExponential(6)).charAt(0);return d==='1'?2:1;}
const iaFmt=(x,sf)=>{x=+x;if(!isFinite(x))return '?';const r=+x.toPrecision(sf||3);return String(r);};
function iaNums(t){
  t=String(t).replace(/−/g,'-').replace(/(\d)\s*[×x]\s*10\s*\^?\s*([-+]?\d+)/gi,'$1e$2').replace(/(\d),(\d)/g,'$1.$2');
  return (t.match(/[-+]?\d+(?:\.\d+)?(?:e[-+]?\d+)?/gi)||[]).map(Number);
}
const iaHas=(nums,target,rel,abs)=>nums.some(v=>Math.abs(v-target)<=Math.abs(target)*(rel||0)+(abs||0)+1e-12);
const iaWords=t=>String(t||'').trim().split(/\s+/).filter(Boolean).length;
// does the typed expression equal fn(l, g)?  "4π²l/g", "4pi^2 * l / g", "(4π²/g) l" all pass
function iaEq(str,fn){
  let s=String(str||'').toLowerCase().replace(/\s+/g,'').replace(/²/g,'^2').replace(/π/g,'pi').replace(/[×·]/g,'*').replace(/÷/g,'/').replace(/−/g,'-');
  s=s.replace(/^[a-z]+(\^2)?=/,'').replace(/pi/g,'P');
  if(!s||!/^[0-9.+\-*\/()^PlgP]+$/.test(s))return false;
  s=s.replace(/(\d|\)|[Plg])(?=[Plg(])/g,'$1*').replace(/\^/g,'**');
  try{
    const f=new Function('P','l','g','return '+s);
    return [[0.7,9.81],[1.3,8.5]].every(([l,g])=>{const v=f(Math.PI,l,g);return isFinite(v)&&Math.abs(v-fn(l,g))<=1e-6*Math.abs(fn(l,g));});
  }catch(e){return false;}
}
const IA_UNIT_G=/m\s*s\s*(\^?\s*[-−]\s*2|⁻²)|m\s*\/\s*s\s*(\^?2|²)|m\s*s-2|n\s*kg\s*(\^?\s*[-−]\s*1|⁻¹)|n\s*\/\s*kg/i;
const IA_UNIT_M=/s\s*(\^?2|²)\s*(m\s*(\^?\s*[-−]\s*1|⁻¹)|\/\s*m)|s2\s*m-1|s\^2\s*\/\s*m/i;
const IA_UNIT_S2=/s\s*(\^?2|²)|s2/i;

/* ---------- state helpers ---------- */
const iaGet=(q,k)=>{const v=IA.S.f[q+'.'+k];return v==null?'':String(v);};
const iaSet=(q,k,v)=>{IA.S.f[q+'.'+k]=v;};
const iaIsOk=q=>{const d=IA.QI[q];return !!(IA.S.ok[q]&&(!d||!d.own||IA.S.okRev[q]===IA.S.rev));};
function iaQ(d){IA.Q.push(d);IA.QI[d.id]=d;return d;}

/* ---------- the student's own data ---------- */
function iaTheory(){   // theoretical uncertainty in t (s): the larger of the stopwatch resolution and the reaction time, from step 2
  const a=iaN(iaGet('u.t','v')),b=iaN(iaGet('u.react','v'));
  return (isFinite(a)&&isFinite(b))?Math.max(a,b):0.2;
}
function iaRaw(){
  const n=iaN(iaGet('d.raw','n')),rows=[];
  for(let i=0;i<IA.S.nrows;i++){
    const ls=iaGet('d.raw','l'+i),l=iaN(ls),ts=[],tss=[];
    for(let j=0;j<5;j++){const s=iaGet('d.raw','t'+i+'_'+j),v=iaN(s);if(isFinite(v)){ts.push(v);tss.push(s);}}
    if(isFinite(l)||ts.length)rows.push({i,l,ls,ts,tss});
  }
  return {n,rows};
}
// processed values for every complete row, by the rules of step 5; sorted by l
function iaProc(){
  const {n,rows}=iaRaw(),ut=iaTheory(),out=[];
  rows.forEach(r=>{
    if(!isFinite(r.l)||r.ts.length<2)return;
    const tbar=r.ts.reduce((a,b)=>a+b,0)/r.ts.length,half=(Math.max.apply(null,r.ts)-Math.min.apply(null,r.ts))/2;
    const u=Math.max(ut,half),T=tbar/n,uT=u/n;
    out.push(Object.assign({},r,{tbar,half,ut:u,T,uT,T2:T*T,uT2:2*T*uT,pT:uT/T*100,pT2:2*uT/T*100}));
  });
  out.sort((a,b)=>a.l-b.l);
  return {n,rows:out};
}
function iaFit(P){   // unweighted least-squares line T2 = m l + c
  const x=P.map(p=>p.l),y=P.map(p=>p.T2),k=x.length,mx=x.reduce((a,b)=>a+b,0)/k,my=y.reduce((a,b)=>a+b,0)/k;
  let sxy=0,sxx=0;for(let i=0;i<k;i++){sxy+=(x[i]-mx)*(y[i]-my);sxx+=(x[i]-mx)*(x[i]-mx);}
  const m=sxy/sxx;return {m,c:my-m*mx};
}
// which error bars a line y = m x + c passes through
function iaHits(P,m,c,tol){
  const miss=[];let hits=0;
  P.forEach((p,i)=>{const y=m*p.l+c,d=y-p.T2;if(Math.abs(d)<=p.uT2*(1+(tol==null?0.05:tol))+1e-9)hits++;else miss.push({i,p,d});});
  return {hits,miss};
}
// the steepest and shallowest lines that pass through the most error bars (brute force over the corners of the bars)
function iaBounds(P){
  const pts=[];P.forEach(p=>{pts.push([p.l,p.T2+p.uT2],[p.l,p.T2-p.uT2]);});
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

/* ---------- checklist status ---------- */
function iaItemQs(sec,code){return IA.Q.filter(q=>q.sec===sec&&q.ck.indexOf(code)>=0);}
function iaItemDone(sec,code){const qs=iaItemQs(sec,code);return qs.length>0&&qs.every(q=>iaIsOk(q.id));}
function iaCounts(){let d=0,t=0;IA_SECS.forEach(([s])=>IA_CK[s].forEach(([c])=>{t++;if(iaItemDone(s,c))d++;}));return {done:d,total:t};}
// every question must name a real checklist item, and every item must be asked about
function iaCoverage(){
  const errs=[];
  IA.Q.forEach(q=>{
    if(!q.ck||!q.ck.length)errs.push('question '+q.id+' maps to no checklist item');
    (q.ck||[]).forEach(c=>{if(!IA_CK[q.sec]||!IA_CK[q.sec].some(x=>x[0]===c))errs.push('question '+q.id+' names '+c+', which is not an item of '+q.sec);});
  });
  IA_SECS.forEach(([s])=>IA_CK[s].forEach(([c])=>{if(!iaItemQs(s,c).length)errs.push('checklist item '+c+' ('+s+') has no question');}));
  return errs;
}

/* ---------- drawing ---------- */
function iaFieldEl(d,f){
  const key=d.id+'.'+f.k,val=iaGet(d.id,f.k);let el;
  const edit=()=>iaEdited(d,f);
  if(f.t==='sel'){
    el=mk('div','iq-opts');el.setAttribute('role','radiogroup');
    (typeof f.opts==='function'?f.opts():f.opts).forEach(([v,l],i)=>{
      const lab=mk('label','iq-opt'),r=mk('input');r.type='radio';r.name='r-'+key;r.value=v;r.checked=(val===v);
      r.addEventListener('change',()=>{iaSet(d.id,f.k,v);edit();});
      lab.appendChild(r);lab.appendChild(mk('span','',FR(l)));el.appendChild(lab);
    });
    return el;
  }
  if(f.t==='area'){
    el=mk('textarea','iq-area');el.rows=f.rows||2;el.value=val;
  }else{
    el=mk('input','iq-in'+(f.t==='num'?' iq-num':''));el.type='text';el.value=val;
    if(f.t==='num')el.inputMode='decimal';
    if(f.w)el.style.width=f.w;
  }
  el.autocomplete='off';el.spellcheck=false;el.placeholder=f.ph||'';el.setAttribute('aria-label',f.aria||f.label||d.label||f.k);
  el.addEventListener('input',()=>{iaSet(d.id,f.k,el.value);edit();});
  if(f.starters){
    const w=mk('div','iq-wrap'),st=mk('div','iq-starters');
    w.appendChild(el);
    f.starters.forEach(s=>{
      const b=mk('button','iq-starter',s);b.type='button';
      b.addEventListener('click',()=>{
        const a=el.selectionStart==null?el.value.length:el.selectionStart,e=el.selectionEnd==null?a:el.selectionEnd;
        const pre=el.value.slice(0,a),add=(pre&&!/\s$/.test(pre)?' ':'')+s+' ';
        el.value=pre+add+el.value.slice(e);iaSet(d.id,f.k,el.value);el.focus();el.selectionStart=el.selectionEnd=pre.length+add.length;edit();
      });
      st.appendChild(b);
    });
    w.appendChild(st);return w;
  }
  return el;
}
// an answer was typed or picked: it no longer counts as checked until the student presses Check again
function iaEdited(d,f){
  const S=IA.S;
  if(S.ok[d.id]){S.ok[d.id]=false;}
  if(d.bump||f.bump)S.rev++;
  iaRefresh();saveSoon();
}
function iaRunCheck(d,fbEl,btn){
  const S=IA.S;
  if(d.need){const n=d.need();if(n){fbEl.textContent=n;fbEl.className='fb bad';return;}}
  let r;try{r=d.check(k=>iaGet(d.id,k));}catch(e){console.error(e);r=iaBad('Something went wrong with that check. Try changing your answer.');}
  S.tries[d.id]=(S.tries[d.id]||0)+1;
  S.ok[d.id]=!!r.ok;S.okRev[d.id]=S.rev;if(r.ok)S.ovr[d.id]=false;
  fbEl.textContent=(r.ok?'✓ ':'')+(r.msg||'');fbEl.className='fb '+(r.ok?'good':'bad');
  if(r.ok)celebrate(fbEl);
  const ov=fbEl.parentNode.querySelector('.iq-ovr');
  if(ov)ov.hidden=!(d.fuzzy&&!r.ok&&S.tries[d.id]>=2);
  iaRefresh();saveSoon();
}
function iaQEl(d,opts){
  opts=opts||{};
  const S=IA.S,box=mk('div','iq'+(opts.cell?' iq-cell':''));box.dataset.q=d.id;
  if(!opts.cell){
    const head=mk('div','iq-head');
    head.innerHTML='<p class="iq-prompt">'+FR(d.prompt)+'</p>';
    box.appendChild(head);
    const fl=mk('div','iq-fields');d.fields.forEach(f=>{
      const row=mk('label','iq-fl');if(f.label)row.appendChild(mk('span','iq-lab',FR(f.label)));
      row.appendChild(iaFieldEl(d,f));if(f.unit)row.appendChild(mk('span','iq-unit',f.unit));fl.appendChild(row);
    });
    box.appendChild(fl);
  }
  const foot=mk('div','iq-foot');
  const tags=mk('span','iq-tags');d.ck.forEach(c=>tags.appendChild(mk('span','iq-tag',c)));tags.title='Checklist items this question covers';foot.appendChild(tags);
  const btn=mk('button','btn primary','Check');btn.type='button';foot.appendChild(btn);
  const fb=mk('span','fb');fb.setAttribute('aria-live','polite');foot.appendChild(fb);
  if(d.fuzzy){
    const ov=mk('button','btn iq-ovr','My teacher has checked this');ov.type='button';ov.hidden=true;
    ov.addEventListener('click',()=>{S.ok[d.id]=true;S.okRev[d.id]=S.rev;S.ovr[d.id]=true;fb.textContent='Marked as checked by your teacher.';fb.className='fb good';ov.hidden=true;iaRefresh();saveSoon();});
    foot.appendChild(ov);
  }
  btn.addEventListener('click',()=>iaRunCheck(d,fb,btn));d._btn=btn;
  box.appendChild(foot);
  if(iaIsOk(d.id)){fb.textContent=S.ovr[d.id]?'Marked as checked by your teacher.':'✓ Checked.';fb.className='fb good';}
  d._fb=fb;
  return box;
}

/* ---------- the checklist beside each section ---------- */
function iaChecklistEl(sec,title){
  const box=mk('section','ia-ck');box.dataset.sec=sec;
  const done=IA_CK[sec].filter(([c])=>iaItemDone(sec,c)).length;
  box.innerHTML='<h4>'+(title||'Checklist: '+iaSecName(sec))+' <span class="ia-ck-n">'+done+' of '+IA_CK[sec].length+'</span></h4>'+iaDraftChip();
  const ul=mk('ul','');
  IA_CK[sec].forEach(([c,t])=>{
    const ok=iaItemDone(sec,c),li=mk('li',ok?'is-done':'');
    li.innerHTML='<span class="ia-box" aria-hidden="true">'+(ok?'✓':'')+'</span><span class="ia-ck-t"><b>'+c+'</b> '+FR(t)+'</span><span class="sr-only">'+(ok?' (done)':' (not done yet)')+'</span>';
    ul.appendChild(li);
  });
  box.appendChild(ul);return box;
}
function iaStepDone(n){const qs=IA.Q.filter(q=>q.step===n);return qs.length>0&&qs.every(q=>iaIsOk(q.id));}
function iaRefresh(){
  if(!IA.root)return;
  $$('.ia-step',IA.root).forEach(b=>{const n=+b.dataset.n;b.classList.toggle('is-done',iaStepDone(n));});
  const st=IA.steps[IA.S.step-1];
  if(IA.aside&&st){
    IA.aside.innerHTML='';
    st.secs.forEach(s=>IA.aside.appendChild(iaChecklistEl(s)));
  }
  const c=iaCounts(),p=$('.ia-progress',IA.root);
  if(p)p.textContent=c.done+' of '+c.total+' checklist items ticked';
  $$('.iq',IA.root).forEach(b=>{const d=IA.QI[b.dataset.q];if(!d||!d._fb)return;if(!iaIsOk(d.id)&&d._fb.classList.contains('good')&&!d._fb.dataset.keep){d._fb.textContent='';d._fb.className='fb';}});
  try{showProgress(false);}catch(e){}
}
