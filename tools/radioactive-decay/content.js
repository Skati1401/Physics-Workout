/* ================= Radioactive decay (TODO 6d; rebuilt to the IAL/IB format, 6 Dec 2026) =================
   One source, two pages: tools/radioactive-decay/page.html + content.js are built by tools/radioactive-decay/build.py into
   radioactive-decay.html (IB E.3, the decay half, LV 'ib') and radioactive-decay-ial.html (IAL 137 to 142, LV 'ial').
   Edit the source, never the built pages. Binding energy, the strong force and the binding energy curve (the other half of
   E.3, and IAL 133 to 136) are left for 6i and binding-energy.html.
   Format (tools/handoffs/ial-workouts.md, Alex 6 Dec 2026): a tab per animation with questions that need it, Calculations
   (two generated questions per equation), then three multiple-choice tabs. No Warm Up, Sum Up, Exam or small activities.
   Frames, each with its level: animations/film-badge.html, decay-chart.html, random-decay.html and isotope-choice.html
   (?show=predict, the Which Isotope? game); IB HL adds nuclear-energy-levels.html (TODO 9ae). gamma-radiation.html is CP15's animation, so it is linked (the CP15 tab), not framed.
   random-decay.html's defaults are used in its questions: radon-220 (56 s), protactinium-234m (70 s), 100, 400 or 1600 nuclei.
   Which three MC kinds: counted in the indexes. IAL Past Paper Index, 137 to 142 MCQs (78): statements on random,
   spontaneous and background about 30, identify the radiation from absorbers or a badge about 12 (in the Alpha, Beta, Gamma
   tab), two-property rows (ionising and penetrating, range and ion pairs, α and β numbers) about 9, daughter-atom and
   rate-of-formation graphs 6, half-life calculations about 10 (Calculations). IB Physics Question Index, E.3 decay MCs (163):
   Recall and definitions 36 + Which statement is correct 22, Calculate 29 (Calculations), Pick the correct row 21, Read a
   graph or data 13, Choose the expression 12, Statement combination 11, Ratio 8. So IAL gets Explain, Which Row? and
   Pick the Graph; IB gets Explain, Which Row? and Read the Graph.
   Question kinds modelled on (scenario, numbers and wording changed; nothing copied; reserved papers for the kind only):
   Explain: IAL WPH05 Jan 2014 Q1, Jun 2017 Q3, WPH15 Oct 2022 Q5, Jun 2024 Q5 (random); 6PH05 Jan 2013 Q6, Jun 2014 Q1,
   WPH15 Jan 2024 Q5, Jan 2026 Q6 (spontaneous); 6PH05 Jun 2011 Q5, WPH05 Jan 2014 Q7 (not background); WPH05 Jun 2015 Q6,
   WPH15 Jan 2023 Q1, Jan 2026 A Q4 (a more accurate background); WPH15 Jun 2026 Q2 (which is not correct); IB P1 HL
   07 May TZ2 Q33, 05 May TZ1 Q35 (random); 13 May TZ1 Q27, 14 May TZ1 Q28 (what changes the activity); 13 May TZ2 Q28,
   13 Nov Q33, 05 May TZ1 Q39 (meaning of λ).
   Which Row?: IAL 6PH05 Jun 2017 Q2, WPH15 Jan 2021 Q3, Oct 2023 Q8, Oct 2025 Q2 (ionising and penetrating); 6PH05 Jun 2015
   Q2 (range and ion pairs); Jun 2018 Q7 (alpha decay); IB P1 HL 07 May TZ1 Q35, 26 May TZ3 Q36 (protons and neutrons after
   α); 10 May TZ1 Q32, 19 May TZ1 Q23 (β⁻ and the antineutrino); 16 May Q39 (mass 2m: half-life and activity).
   Pick the Graph (IAL): WPH05 Jun 2015 Q10, 6PH05 Jun 2012 Q9, WPH15 Jun 2022 Q9, Jun 2025 Q8 (daughter atoms against time);
   6PH05 Jan 2011 Q4 (rate of formation of the daughter); IB P1 HL 05 May TZ2 Q38 (activity against the amount).
   Read the Graph (IB): P1A HL 26 May TZ2 Q36 (half-life in other units); P1 HL 21 Nov Q20, P1A 25 Nov TZ1 Q23 (background
   from the graph and the half-life); 09 Nov Q30 (ratio of activities); P1 SL 18 Nov Q24 (extrapolate: percentage left);
   P1 HL 18 Nov Q39 (λ from the ln graph).
   Animation tabs: IAL WPH15 Jun 2023 Q10, WPH05 Jun 2019 Q4 (film badge); 6PH05 Jun 2011 Q8, WPH15 Oct 2020 Q1, Oct 2022 Q3
   (absorbers); WPH05 Jan 2015 Q1, Jun 2018 Q5 (alpha inside the body); IAL Q139 written equations (WPH15 Jan 2021 Q19,
   Oct 2021 Q19, Jan 2024 Q19); IB P1 HL 25 May TZ1 Q37, 15 May TZ1 Q27 (back to an isotope), 26 May TZ3 Q37 (inside the
   nucleus in β⁺), 05 May TZ1 Q40, 23 Nov TZ2 Q39 (the β spectrum), 04 May TZ1 Q37 (γ energies); 06 Nov Q36 (survivors);
   6PH05 Jun 2015 Q15 (repeat counts); IAL 142 and IB HL: half-life and λ from the N–t and ln N–t graphs (WPH16 Jan 2022 Q3).
   Calculations: IB P1 SL 19 Nov Q26, 17 May TZ2 Q25, 11 Nov Q32 (whole half-lives); 25 May TZ3 Q23, 24 May TZ1 Q26 (count
   rate with background); 25 Nov TZ1 Q23, 26 May TZ1 Q23 (background from two readings); IB P3 23 Nov TZ2 Q2 and P2 25 Nov TZ3
   Q4(a) (graph levelling at the background); IAL WPH15 Oct 2021 Q6, Jan 2022 Q4, Oct 2018 Q1; IB P1A 25 May TZ2 Q38 (λ from
   the activity of a mass); 13 May TZ1 Q32 (non-integer half-lives); IAL 142 log equations (derive and use).
   Model answers and feedback worded from the mark schemes: WPH15 October 2021 (Q4, Q19), January 2024 (Q5, Q19(c), Q20(a)),
   WPH05 June 2014 R Q14(b) (random, spontaneous), June 2015 Q13 (random, half-life), 6PH05 June 2015 Q15 (activity,
   background, repeat counts); IB P2 HL 19 Nov Q7(a) (random, spontaneous), 18 Nov Q6(c), (d) (decay constant,
   antineutrino), 10 May TZ2 A2 and B1 (spectra).
   IAL: ionising, t½, 1 u = 1.66 × 10⁻²⁷ kg. IB: ionizing, T½, N_A, integer half-lives at SL; λ, N = N₀e^−λt and A = λN at HL. */
const LV='%%LV%%',IB=LV==='ib';
const LQ='level='+LV;
const NUB='<span class="nubar">ν</span>';
const HLB='<b class="ta" title="Higher level only">HL</b>',HLT=IB?HLB+' ':'';
const IZ=IB?'ionizing':'ionising',IZV=IB?'ionizes':'ionises',TH=IB?'T<sub>½</sub>':'t<sub>½</sub>';
const R3=x=>+(+x).toPrecision(3),R4=x=>+(+x).toPrecision(4);
const g2=x=>Number(x).toPrecision(2),c3=x=>calcNum(R3(x)),c4=x=>calcNum(R4(x));
const wk=(g,st)=>g.join('<br>')+'||'+st.join('<br>');
const SUP={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
// sci(x, sf): 2.40 × 10¹⁸ for a number in a question or working
const sci=(x,sf)=>{if(x===0)return '0';const p=(+x).toExponential((sf||3)-1).split('e'),e=+p[1];return e===0?p[0]:p[0]+' × 10'+String(e).split('').map(c=>SUP[c]).join('');};
// a nuclide written with its mass number over its atomic number
function N(A,Z,X){return '<span class="nuc" aria-label="'+X.replace(/<[^>]+>/g,'')+(X.indexOf('nubar')>0?' bar':'')+', mass number '+A+', atomic number '+Z+'"><span class="nuc-n" aria-hidden="true"><span>'+calcNum(A)+'</span><span>'+calcNum(Z)+'</span></span><span aria-hidden="true">'+X+'</span></span>';}
// fixed questions on what the animation shows (no New problems): {q, unit, answer, tol, hints, working}
const animCalc=(panel,title,intro,qs)=>calcAct(panel,title,intro,qs);
// Which Row?: a header row above the options; each option is one row of the table, so shuffling keeps it a table
const rowQ=o=>{const n=o.cols.length,row=c=>'<span class="row-opt" style="--nc:'+n+'">'+c.map(x=>'<span>'+x+'</span>').join('')+'</span>';
  return {title:o.title,ctx:o.ctx,q:o.q,pre:'<div class="row-head" style="--nc:'+n+'" aria-hidden="true">'+o.cols.map(x=>'<span>'+x+'</span>').join('')+'</div>',
    options:o.rows.map(r=>({text:row(r.c),correct:r.ok,why:r.why})),explain:o.explain};};
// a small sketch graph for Pick the Graph: f(u) for u from 0 to 1, values 0 to 1 (both axes start at zero)
const skPath=f=>{let d='';for(let i=0;i<=60;i++){const u=i/60,x=18+u*126,y=70-58*Math.max(-0.05,Math.min(1.05,f(u)));d+=(i?'L':'M')+x.toFixed(1)+','+y.toFixed(1);}return d;};
const skg=(f,yl,xl)=>'<svg class="sk" viewBox="0,0,150,84" aria-hidden="true"><path d="M16,4V72M14,70H146" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="'+skPath(f)+'" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round"/><text x="20" y="11" class="sk-t">'+yl+'</text><text x="'+(xl&&xl.length>1?126:139)+'" y="82" class="sk-t">'+(xl||'t')+'</text><text x="6" y="80" class="sk-t">0</text></svg>';
const sketchQs=panel=>$$('#panel-'+panel+' .qc-item').forEach(b=>{if(b.querySelector('.pred-opt svg'))b.classList.add('qc-sketch');});
const EX=u=>Math.pow(2,-u*4); // four half-lives across a sketch

/* ================= 1. ALPHA, BETA, GAMMA (frame film-badge.html) ================= */
exploreFrameQ('radiation','Which patches go dark?','Choose a source, click each patch of the film to predict whether it will be dark, faint or clear, then expose the badge. The four windows are open, thin plastic, aluminium and lead. Try a mixed source, then switch to <b>What is the source?</b> and work it out from a developed badge. Use the animation to answer the questions below.',
  'animations/film-badge.html',LQ,'Film badge animation: predict which patches of a film badge go dark for an alpha, beta, gamma or mixed source','film badge');
quickCheck('radiation','What the badge shows',[
  {title:'Beta',q:'Choose <b>β beta</b> (high energy), predict, then expose the badge. Which patches of the film are darkened?',
    options:[{text:'The open patch and the thin plastic patch',correct:true},
      {text:'Only the open patch',why:'That is what alpha does: thin plastic stops it. Beta passes through thin plastic.'},
      {text:'The open, thin plastic and aluminium patches',why:'A few millimetres of aluminium absorbs beta, so the aluminium patch stays clear.'},
      {text:'All four patches',why:'Only gamma reaches the film behind the lead. Beta is absorbed by the aluminium.'}],
    explain:'Beta particles pass through thin plastic but are absorbed by a few millimetres of aluminium, so only the open and plastic patches darken.'},
  {title:'Behind the lead',q:'Choose <b>α + γ</b> and expose the badge. Why does the patch behind the lead show that gamma is there?',
    options:[{text:'Only gamma passes through the lead: its intensity is reduced by the lead, not stopped',correct:true},
      {text:'Gamma is stopped by the lead, so that patch stays clear',why:'Look at the lead patch: it darkens, though less than the others. Lead only partly absorbs gamma.'},
      {text:'The alpha particles are slowed down by the lead and darken it',why:'Alpha is stopped by the thin plastic. Nothing but gamma gets as far as the film behind the lead.'},
      {text:'Gamma is the most strongly '+IZ+' radiation',why:'Gamma is the most weakly '+IZ+'. It reaches the film behind the lead because it is the most penetrating.'}],
    explain:'Alpha is stopped by the thin plastic and beta by the aluminium. Gamma is the most penetrating: lead reduces its intensity but does not stop it, so a darkened lead patch means gamma.'},
  {title:'Absorbers',ctx:'A GM tube is placed 3 cm from a source. The count rates below have had the background count rate subtracted.'+dataTable([['Absorber','none','paper','3 mm aluminium','2 cm lead'],['Count rate / s⁻¹','152','151','64','9']]),
    q:'Which radiations does the source emit?',
    options:[{text:'Beta and gamma',correct:true},
      {text:'Alpha and gamma',why:'Paper makes almost no difference, so there is no alpha. Alpha would be stopped by the paper and the count would drop.'},
      {text:'Beta only',why:'Beta is stopped by 3 mm of aluminium, so with beta alone the count would fall to (about) zero there. Something still gets through: gamma.'},
      {text:'Alpha, beta and gamma',why:'If there were alpha, the paper would reduce the count rate. 152 to 151 is no real change.'}],
    explain:'No change with paper, so there can’t be any alpha. The count falls with aluminium, which stops beta, so there is beta. Some still passes through the aluminium and is only reduced by the lead, so there is gamma too. These are the patches of the badge, as count rates.'},
  {title:'Inside the body',q:'Why is an alpha source virtually harmless outside the body but very dangerous if it is swallowed?',
    options:[{text:'Alpha is strongly '+IZ+' but has a short range: outside, it is absorbed by the air and the dead outer layer of skin',correct:true},
      {text:'Alpha particles only decay once they are inside the body',why:'The source emits alpha wherever it is. What changes is whether the alpha reaches living cells.'},
      {text:'Alpha is very penetrating, so it passes straight through the body from outside',why:'Alpha is the least penetrating: on the badge it does not even get through the thin plastic.'},
      {text:'Alpha is weakly '+IZ+', so it does damage only when it is close',why:'Alpha is the most strongly '+IZ+'. That is why it is so dangerous when it is next to living cells.'}],
    explain:'Alpha is very strongly '+IZ+', so it does a lot of damage to the cells it reaches. Outside the body it travels only a few centimetres in air and is stopped by the skin; inside, it is right next to living cells.'}
]);

/* ================= 2. NUCLEAR (DECAY) EQUATIONS (frame decay-chart.html) ================= */
exploreFrameQ('equations','Decay on the N–Z chart','Pick what the nucleus gives out and watch where it moves on the chart of neutron number against proton number while the equation builds beside it. Check that the top numbers balance and the bottom numbers balance. Then use the chart to answer the questions below, or press <b>Questions</b> in the animation for more.',
  'animations/decay-chart.html',LQ,'Decay chart animation: a nucleus moving on a chart of neutron number against proton number as it gives out alpha, beta-minus, beta-plus or gamma','decay chart');
const EQ_A=[[238,92,'U','Th'],[226,88,'Ra','Rn'],[222,86,'Rn','Po'],[241,95,'Am','Np'],[210,84,'Po','Pb'],[232,90,'Th','Ra'],[239,94,'Pu','U'],[225,89,'Ac','Fr']];
const EQ_BM=[[90,38,'Sr','Y'],[137,55,'Cs','Ba'],[60,27,'Co','Ni'],[40,19,'K','Ca'],[131,53,'I','Xe'],[3,1,'H','He'],[14,6,'C','N'],[147,61,'Pm','Sm'],[210,82,'Pb','Bi'],[32,15,'P','S']];
const EQ_BP=[[22,11,'Na','Ne'],[18,9,'F','O'],[11,6,'C','B'],[13,7,'N','C'],[15,8,'O','N'],[30,15,'P','Si'],[23,12,'Mg','Na']];
const PT={a:[4,2,'α'],bm:[0,-1,'β⁻'],bp:[0,1,'β⁺'],nub:[0,0,NUB],nu:[0,0,'ν'],n:[1,0,'n'],p:[1,1,'p']};
const EQ_X=[[['a',9,4,'Be'],[12,6,'C'],'n'],[['a',14,7,'N'],[17,8,'O'],'p'],[['n',14,7,'N'],[14,6,'C'],'p'],[['a',27,13,'Al'],[30,15,'P'],'n'],[['p',18,8,'O'],[18,9,'F'],'n'],[['n',6,3,'Li'],[3,1,'H'],'a']];
const XNAME={n:'a neutron',p:'a proton',a:'an alpha particle'};
const pt=(k,ask,role)=>({A:PT[k][0],Z:PT[k][1],X:PT[k][2],ask:ask,role:role});
function eqGen(rnd){
  const a=calcPick(rnd,EQ_A),b=calcPick(rnd,EQ_BM),p=calcPick(rnd,EQ_BP),x=calcPick(rnd,EQ_X);
  return [
    {k:'a',name:'Alpha decay',L:[{A:a[0],Z:a[1],X:a[2]}],R:[{A:a[0]-4,Z:a[1]-2,X:a[3],ask:true,role:'the new nucleus'},pt('a',true,'the alpha particle')]},
    {k:'bm',name:'Beta-minus (β⁻) decay',L:[{A:b[0],Z:b[1],X:b[2]}],R:[{A:b[0],Z:b[1]+1,X:b[3],ask:true,role:'the new nucleus'},pt('bm',true,'the beta-minus particle'),pt('nub',true,'the antineutrino')]},
    {k:'bp',name:'Beta-plus (β⁺) decay',L:[{A:p[0],Z:p[1],X:p[2]}],R:[{A:p[0],Z:p[1]-1,X:p[3],ask:true,role:'the new nucleus'},pt('bp',true,'the positron'),pt('nu',true,'the neutrino')]},
    {k:'x',name:'Identify particle X',xk:x[2],L:[pt(x[0][0],false,''),{A:x[0][1],Z:x[0][2],X:x[0][3]}],R:[{A:x[1][0],Z:x[1][1],X:x[1][2]},{A:PT[x[2]][0],Z:PT[x[2]][1],X:'X',ask:true,role:'particle X'}]}
  ];
}
function eqFillAct(panel,title,intro){
  const host=act(panel,'Complete the equations',title,intro);
  const wrap=mk('div','eqf-grid');host.appendChild(wrap);
  let seed=0,eqs=eqGen(calcRnd(1)),boxes=[];
  const terms=e=>e.L.concat(e.R);
  const box=(t,w,lbl)=>'<input class="eqf-in" type="text" inputmode="text" autocomplete="off" spellcheck="false" data-t="'+t+'" data-w="'+w+'" aria-label="'+lbl+'">';
  const nucIn=(x,t)=>'<span class="nuc eqf-nuc"><span class="nuc-n eqf-n">'+box(t,'A','Mass (nucleon) number of '+x.role)+box(t,'Z','Atomic (proton) number of '+x.role)+'</span><span>'+x.X+'</span></span>';
  const sg=v=>v<0?'('+calcNum(v)+')':calcNum(v);
  function draw(){
    wrap.innerHTML='';
    eqs.forEach((e,i)=>{
      const row=mk('div','calc-input-row eqf-row'),T=terms(e),nL=e.L.length;
      const html=T.map((x,t)=>x.ask?nucIn(x,t):N(x.A,x.Z,x.X));
      const side=(a,b)=>html.slice(a,b).join('<span class="eqf-op">+</span>');
      const top=T.map(x=>x.A),bot=T.map(x=>x.Z);
      row.innerHTML='<div class="eqf-q">'+(i+1)+'. '+e.name+'</div>'+
        '<div class="eqf-eq">'+side(0,nL)+'<span class="eqf-op">→</span>'+side(nL,T.length)+'</div>'+
        '<div class="calc-fb" aria-live="polite"></div>'+
        '<div class="calc-show-row"><button type="button" class="btn btn-show calc-show" hidden>Show answer</button></div>'+
        '<div class="calc-working" hidden><div class="calc-working-head">Working</div><div class="cw">'+calcWork('top: '+top.slice(0,nL).join(' + ')+' = '+top.slice(nL).join(' + ')+'<br>bottom: '+bot.slice(0,nL).map(sg).join(' + ')+' = '+bot.slice(nL).map(sg).join(' + '))+'</div></div>';
      row.querySelector('.calc-show').addEventListener('click',()=>{
        row.querySelectorAll('.eqf-in').forEach(inp=>{if(inp.disabled&&!inp.classList.contains('is-shown'))return;inp.value=want(e,inp);inp.disabled=true;inp.classList.remove('is-wrong');inp.classList.add('is-shown');});
        row.querySelector('.calc-working').hidden=false;row.querySelector('.calc-show').hidden=true;
        const fb=row.querySelector('.calc-fb');fb.textContent='Answer shown. The top numbers and the bottom numbers each balance.'+(e.k==='x'?' X is '+XNAME[e.xk]+'.':'');fb.className='calc-fb';saveSoon();
      });
      wrap.appendChild(row);
    });
    boxes=$$('.eqf-in',wrap);
  }
  const want=(e,inp)=>{const x=terms(e)[+inp.dataset.t];return calcNum(inp.dataset.w==='A'?x.A:x.Z);};
  const val=t=>{const c=t.trim().replace(/[−–]/g,'-').replace(/\s/g,'');return /^[-+]?\d+$/.test(c)?parseInt(c,10):NaN;};
  const okMsg=e=>e.k==='x'?'Correct. X is '+XNAME[e.xk]+'.':'Correct.';
  const badMsg={a:'Not quite. An alpha particle is a helium nucleus: mass number 4, atomic number 2.',bm:'Not quite. A β⁻ particle is an electron: atomic number −1. The antineutrino has 0 and 0.',bp:'Not quite. A β⁺ particle is a positron: atomic number +1, so the new nucleus has one proton fewer. The neutrino has 0 and 0.',x:'Not quite. Add up the top numbers on each side, then the bottom numbers: X makes up the difference.'};
  const b=bar(host,[{label:'Check answers',primary:true,fn:check},{label:'Clear',fn:clear}]);
  const nb=mk('button','btn','New problems');nb.type='button';b.el.insertBefore(nb,b.msg);
  nb.addEventListener('click',()=>{seed=1+Math.floor(Math.random()*2147483646);eqs=eqGen(calcRnd(seed));draw();b.say('New problems: same skills, new nuclei.','');saveSoon();});
  function check(){
    let ok=0,bad=0,blank=0;
    [...wrap.children].forEach((row,i)=>{
      const e=eqs[i],ins=[...row.querySelectorAll('.eqf-in')];let rb=0;
      ins.forEach(inp=>{
        if(inp.disabled){ok++;return;}
        if(inp.value.trim()===''){blank++;return;}
        const x=terms(e)[+inp.dataset.t],w=inp.dataset.w==='A'?x.A:x.Z;
        if(val(inp.value)===w){inp.disabled=true;inp.classList.remove('is-wrong');inp.classList.add('pop');ok++;}
        else{inp.classList.add('is-wrong');bad++;rb++;}
      });
      const fb=row.querySelector('.calc-fb');
      if(rb){row.querySelector('.calc-show').hidden=false;fb.textContent=badMsg[e.k];fb.className='calc-fb bad';}
      else if(ins.every(x=>x.disabled)){fb.textContent=okMsg(e);fb.className='calc-fb good';}
    });
    if(ok===boxes.length){b.say('All '+boxes.length+' numbers correct.','good');celebrate(b.msg);}
    else b.say(ok+' of '+boxes.length+' numbers correct'+(blank?', '+blank+' left blank':'')+'.',bad?'bad':'');
    saveSoon();
  }
  function clear(){
    boxes.forEach(inp=>{inp.value='';inp.disabled=false;inp.classList.remove('is-wrong','is-shown');});
    [...wrap.children].forEach(row=>{row.querySelector('.calc-show').hidden=true;row.querySelector('.calc-working').hidden=true;const fb=row.querySelector('.calc-fb');fb.textContent='';fb.className='calc-fb';});
    b.say('','');
  }
  wrap.addEventListener('input',e=>{if(e.target.classList.contains('eqf-in')){e.target.classList.remove('is-wrong');saveSoon();}});
  wrap.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.classList.contains('eqf-in'))check();});
  draw();
  return track(host,{reset:clear,
    getState:()=>({kind:'eqf',seed:seed,v:boxes.map(x=>x.value),ok:boxes.map(x=>x.disabled?(x.classList.contains('is-shown')?2:1):0)}),
    setState:st=>{
      if(!st||st.kind!=='eqf')return;
      seed=st.seed||0;eqs=eqGen(calcRnd(seed||1));draw();
      boxes.forEach((x,i)=>{const v=st.v&&st.v[i];if(typeof v==='string')x.value=v;const o=st.ok&&st.ok[i];if(o){x.disabled=true;if(o===2)x.classList.add('is-shown');}});
      [...wrap.children].forEach((row,i)=>{const ins=[...row.querySelectorAll('.eqf-in')];if(ins.every(x=>x.disabled)){const fb=row.querySelector('.calc-fb');fb.textContent=okMsg(eqs[i]);fb.className='calc-fb good';}});
      if(boxes.every(x=>x.disabled))b.say('All '+boxes.length+' numbers correct.','good');
    },
    isDone:()=>boxes.length>0&&boxes.every(x=>x.disabled)});
}
eqFillAct('equations',IB?'Complete the decay equations':'Complete the nuclear equations','Type the mass (nucleon) number on top and the atomic (proton) number underneath in each pair of boxes. The top numbers add up to the same on both sides, and so do the bottom numbers.');
quickCheck('equations','What changes?',IB?[
  {title:'Back to the same element',q:'A nucleus gives out three particles, one after another. Which sequence leaves an isotope of the original element? Try it on the chart.',
    options:[{text:'α, then β⁻, then β⁻',correct:true},
      {text:'α, then α, then β⁻',why:'Two alpha particles take away 4 protons; one β⁻ adds back only 1.'},
      {text:'β⁻, then β⁻, then γ',why:'Each β⁻ adds a proton and γ changes neither number, so the proton number ends 2 higher: a different element.'},
      {text:'α, then γ, then β⁻',why:'The alpha takes away 2 protons and the β⁻ adds back 1, so the proton number ends 1 lower.'}],
    explain:'An alpha particle takes away 2 protons (and 2 neutrons); each β⁻ turns a neutron into a proton. 2 − 1 − 1 = 0: the same proton number, so the same element, with a mass number 4 lower. An isotope.'},
  {title:'Inside the nucleus',q:'Choose β⁺ on the chart. What happens inside the nucleus in β⁺ decay?',
    options:[{text:'A proton changes into a neutron, and a positron and a neutrino are emitted',correct:true},
      {text:'A neutron changes into a proton, and a positron and a neutrino are emitted',why:'That would increase the proton number by 1, so charge would not be conserved with a positive particle emitted. On the chart the nucleus moves one square to the left: the proton number goes down.'},
      {text:'A proton changes into a neutron, and a positron and an antineutrino are emitted',why:'β⁺ decay comes with a neutrino ν. The antineutrino '+NUB+' comes with β⁻ decay.'},
      {text:'An electron in the atom changes into a positron',why:'The positron comes from the nucleus: p → n + e⁺ + ν.'}],
    explain:'p → n + e⁺ + ν. The proton number falls by 1 and the nucleon number stays the same: one square left and one square up on the chart.'}
]:[
  {title:'Back to the same element',q:'A nucleus gives out three particles, one after another. Which sequence leaves an isotope of the original element? Try it on the chart.',
    options:[{text:'α, then β⁻, then β⁻',correct:true},
      {text:'α, then α, then β⁻',why:'Two alpha particles take away 4 protons; one β⁻ adds back only 1.'},
      {text:'β⁻, then β⁻, then γ',why:'Each β⁻ adds a proton and γ changes neither number, so the proton number ends 2 higher.'},
      {text:'α, then γ, then β⁻',why:'The alpha takes away 2 protons and the β⁻ adds back 1, so the proton number ends 1 lower.'}],
    explain:'An alpha particle takes away 2 protons; each β⁻ turns a neutron into a proton. 2 − 1 − 1 = 0: the same proton number, so the same element, with a nucleon number 4 lower.'},
  {title:'Inside the nucleus',q:'Choose β⁺ on the chart. What happens inside the nucleus in β⁺ decay?',
    options:[{text:'A proton changes into a neutron, and a positron and a neutrino are emitted',correct:true},
      {text:'A neutron changes into a proton, and a positron and a neutrino are emitted',why:'Charge would not be conserved: the proton number would go up while a positive particle was emitted. On the chart the nucleus moves one square to the left.'},
      {text:'A proton changes into a neutron, and a positron and an antineutrino are emitted',why:'β⁺ decay comes with a neutrino ν. The antineutrino '+NUB+' comes with β⁻ decay.'},
      {text:'An electron in the atom changes into a positron',why:'The positron comes from the nucleus: p → n + β⁺ + ν.'}],
    explain:'p → n + β⁺ + ν. The proton number falls by 1 and the nucleon number stays the same: one square left and one square up on the chart.'},
  {title:'Too many neutrons',q:'Tritium, hydrogen-3, has 1 proton and 2 neutrons. Why does it decay by β⁻ emission and not by β⁺ emission?',
    options:[{text:'It has too many neutrons: β⁻ turns a neutron into a proton',correct:true},
      {text:'It has too many protons: β⁻ turns a proton into a neutron',why:'β⁻ decay turns a neutron into a proton. Tritium has more neutrons than protons.'},
      {text:'β⁺ emission would need an electron from outside the nucleus',why:'β⁺ decay turns a proton into a neutron. For tritium that would leave 0 protons and 3 neutrons, even less stable.'},
      {text:'Light nuclei can only emit beta-minus particles',why:'Light nuclei with too many protons, such as carbon-11, emit β⁺.'}],
    explain:'Tritium has more neutrons than protons: it lies above the band of stability on the chart. β⁻ decay changes a neutron into a proton (n → p + β⁻ + '+NUB+'), making helium-3. β⁺ decay would change its only proton into a neutron.'}
]);

/* ================= 2b. NUCLEAR ENERGY LEVELS (IB HL only: frame nuclear-energy-levels.html, TODO 9ae) ================= */
if(IB){
  exploreFrameQ('levels','Discrete levels, discrete spectra','Run 100 decays and watch the α and γ spectra build up as separate lines beside the level diagram: click a line to light up its transition. Then switch <b>Decay</b> to β⁻ and compare its continuous spectrum with the single line two bodies would give. Press <b>Questions</b> in the animation for seven kinds of exam question, then answer the two below.',
    'animations/nuclear-energy-levels.html',LQ,'Nuclear energy levels animation: alpha and gamma decays on a level diagram build discrete spectra; beta-minus decay gives a continuous spectrum','nuclear energy levels');
  quickCheck('levels','What the spectra show',[
  {title:'The beta spectrum',q:'Beta particles from one kind of nucleus have a continuous range of kinetic energies, up to a maximum. What did this lead physicists to propose?',
    options:[{text:'A neutrino (or antineutrino) is emitted too, sharing the energy with the beta particle',correct:true},
      {text:'The nucleus has discrete energy levels',why:'Discrete energy levels give discrete energies, like the alpha and gamma spectra. A continuous spectrum shows the energy is shared with another particle.'},
      {text:'Energy is not conserved in beta decay',why:'Energy is conserved. The energy that the beta particle does not carry is carried away by the (anti)neutrino.'},
      {text:'The beta particles lose different amounts of energy leaving the source',why:'The spread is there at the moment of decay: the decay energy is shared between the beta particle and the (anti)neutrino.'}],
    explain:'Each decay releases the same energy, but it is shared between the beta particle and an (anti)neutrino in different proportions, so the beta energies form a continuous spectrum with a maximum value.'},
  {title:'Gamma energies',q:'The gamma rays from one kind of nucleus have only a few particular energies. What does this show?',
    options:[{text:'The nucleus has discrete energy levels',correct:true},
      {text:'A neutrino is emitted with each gamma ray',why:'That would spread the gamma energies out. Fixed energies show fixed differences between energy levels.'},
      {text:'Gamma rays are not '+IZ,why:'They are (weakly) '+IZ+'. The fixed energies tell us about the nucleus they came from.'},
      {text:'Gamma rays travel at the speed of light',why:'True, but that is not what the fixed energies show.'}],
    explain:'A gamma photon is emitted when the nucleus drops from one energy level to a lower one: on the chart the nucleus does not move. Photons of only a few particular energies mean the nucleus has discrete energy levels.'}
  ]);
}

/* ================= 3. RANDOM DECAY (frame random-decay.html) ================= */
exploreFrameQ('random','Random decay','Press <b>Play</b> and watch the nuclei decay one by one. Nobody can say which one is next, yet the number left halves every half-life. Reset and play again: the pattern of decays is different, but the curve is almost the same. Try 100 nuclei, then 1600, and use <b>Jump to</b> to stop at each half-life.'+(IB?' At HL, use the ln N graph as well.':' Use the ln N graph as well.')+' Then answer the questions below.',
  'animations/random-decay.html',LQ,'Random decay animation: nuclei decaying one by one at random, with the number left plotted against time','random decay');
quickCheck('random','What can we predict?',[
  {title:'A known half-life',q:'The half-life of a radioactive isotope is known. Which of these can be predicted?',
    options:[{text:'The fraction of a large sample that will decay in the next second',correct:true},
      {text:'Which nucleus will decay next',why:'That is exactly what random means we cannot know. Watch the tray: no pattern tells you which dot goes next.'},
      {text:'When a particular nucleus will decay',why:'Decay is random: we cannot know when an individual nucleus will decay, only its probability of decaying.'},
      {text:'The exact number of nuclei that will decay in the next second',why:'Run it twice with 100 nuclei: the count varies at random about an average. We can predict the fraction on average, not the exact number.'}],
    explain:'Decay is random, so we cannot say which nucleus will decay or when. But every nucleus has the same fixed probability of decaying in a given time, so for a large number of nuclei the fraction that decays each second is predictable.'},
  {title:'Repeat the count',q:'Anna counts the decays from a source for 1 minute, three times, and takes the mean. Why does she repeat the count?',
    options:[{text:'Radioactive decay is random, so the count in a fixed time varies',correct:true},
      {text:'To take away the background count',why:'Background is dealt with by measuring it separately and subtracting it. Repeating is because the counts vary at random.'},
      {text:'Because the activity falls during the minute',why:'For a long-lived source the activity is almost constant over a few minutes. The counts still vary, because decay is random.'},
      {text:'Because the GM tube needs to warm up',why:'Decay is random, so the count for a fixed time varies; repeating lets her calculate a mean.'}],
    explain:'Radioactive decay is a random process, so the count for a fixed period varies. Repeating it lets her calculate a mean value. (Counting for longer helps in the same way.)'},
  {title:'Survivors',q:'Jump to <b>1 half-life</b>. A nucleus that is still there has not decayed during one half-life. What is the probability that it decays during the next half-life?',
    options:[{text:'[[1|2]]',correct:true},
      {text:'1: it is overdue',why:'A nucleus does not age. Its chance of decaying in a given time is the same however long it has survived.'},
      {text:'[[1|4]]',why:'[[1|4]] is the chance that a nucleus decays during the second half-life, judged from the start. This one has already survived the first.'},
      {text:'0: it is one of the stable ones',why:'All the nuclei of the isotope are the same. Surviving tells us nothing about the future.'}],
    explain:'The probability of decay in a given time is fixed and does not depend on how long the nucleus has already existed. In any half-life, a nucleus has a [[1|2]] chance of decaying, so about half the survivors go in the next half-life.'}
]);
// Radon-220 in the animation: half-life 56 s, so λ = ln 2 / 56 = 0.01238 s⁻¹ and A = λN = 19.80 Bq for 1600 nuclei.
animCalc('random','Read the animation','Readings vary from run to run, because decay is random: an answer close to the true value is marked correct.',[
  {q:'Choose radon-220 and 1600 nuclei. Press <b>Play</b> and let the run finish. Read the half-life off the N–t graph.',unit:'s',answer:56,tol:5,
    hints:['Start with 1600 nuclei. Half of them is 800.','Read the time when the curve passes 800.'],
    working:wk(['N₀ = 1600'],['half of N₀ = [[1600|2]] = 800',TH+' = time for N to fall to 800',TH+' ≈ 56 s (the true value for radon-220)'])},
  IB?{q:'Choose protactinium-234m (half-life 70 s) and 400 nuclei. How many nuclei do you expect to be left after 210 s? Jump to 3 to check.',unit:'',answer:50,
    hints:['How many half-lives is 210 s?','Halve 400 that many times.'],
    working:wk([TH+' = 70 s','t = 210 s'],['number of half-lives = [[210|70]] = 3','N = 400 × ([[1|2]])³','N = [[400|8]]','N = 50'])}:null,
  {q:HLT+'Read the gradient of the ln N–t graph for radon-220 and use it to find the decay constant.',unit:'s⁻¹',answer:0.0124,tol:0.0012,
    hints:['ln N = ln N₀ − λt: the gradient of the line is −λ.','Read two points far apart on the line: gradient = [[change in ln N|change in t]].'],
    working:wk(['ln N = ln N₀ − λt'],['gradient = −λ','ln N₀ = ln 1600 = 7.378','after 4 half-lives (224 s): ln 100 = 4.605','gradient = [[4.605 − 7.378|224]]','gradient = −0.0124 s⁻¹','λ = 0.0124 s⁻¹'])},
  {q:HLT+'Calculate the activity of the 1600 radon-220 nuclei at the start of the run.',unit:'Bq',answer:19.8,
    hints:['λ = [[ln 2|'+TH+']] with '+TH+' = 56 s.','A = λN.'],
    working:wk([TH+' = 56 s','N = 1600','A = ?'],['λ = [[ln 2|'+TH+']]','λ = [[0.6931|56]]','λ = 0.01238 s⁻¹','A = λN','A = 0.01238 × 1600','A = 19.8 Bq'])}
].filter(Boolean));
pairActs('random',1,2);

/* ================= 4. WHICH ISOTOPE? (the game: frame isotope-choice.html?show=predict) ================= */
exploreFrameQ('isotope','Which isotope?','Pick the isotope for each job: the right radiation and the right half-life. Press <b>Check</b> to watch it work, or go wrong, then choose the reasons that score marks. Some rounds end with a calculation.',
  'animations/isotope-choice.html',LQ+'&show=predict','Which Isotope? game: pick the radioactive isotope for a job, watch it work, then give the reasons','Which Isotope?');

/* ================= 5. CALCULATIONS: every equation, two generated questions each ================= */
// Whole numbers of half-lives. Q1: a half-life from a fall in count rate. Q2: the time for a fraction to decay.
const hl_a=rnd=>{
  const c=calcPick(rnd,[['a sample of rock brought back by a Mars rover','min⁻¹'],['a tracer in a hospital laboratory','min⁻¹'],['a sealed source in a deep-sea probe','s⁻¹'],['a sample in a school laboratory','min⁻¹']]);
  const n=calcPick(rnd,[3,4,5]),T=calcPick(rnd,[2.5,4.0,6.0,8.0]),C=calcPick(rnd,[150,200,240,300]),C0=C*Math.pow(2,n),t=n*T;
  return {q:'The corrected count rate from '+c[0]+' falls from '+calcNum(C0)+' '+c[1]+' to '+calcNum(C)+' '+c[1]+' in '+calcNum(t)+' hours. Calculate the half-life.',unit:'hours',answer:T,
    hints:['How many times do you halve '+calcNum(C0)+' to get '+calcNum(C)+'?','Each halving takes one half-life.'],
    working:wk(['count rate falls from '+calcNum(C0)+' to '+calcNum(C),'time = '+calcNum(t)+' hours'],
      ['[['+calcNum(C0)+'|'+calcNum(C)+']] = '+calcNum(Math.pow(2,n))+' = 2<sup>'+n+'</sup>','number of half-lives = '+n,'half-life = [['+calcNum(t)+' hours|'+n+']]','half-life = '+calcNum(T)+' hours'])};
};
const hl_b=rnd=>{
  const f=calcPick(rnd,[[3,4,2],[7,8,3],[15,16,4]]),c=calcPick(rnd,[['iodine-131',8.0,'days'],['a technetium tracer',6.0,'hours'],['radon-222',3.8,'days'],['a phosphorus isotope',14,'days']]);
  return {q:FR('The half-life of '+c[0]+' is '+calcNum(c[1])+' '+c[2]+'. How long does it take for [['+f[0]+'|'+f[1]+']] of the nuclei in a sample to decay?'),unit:c[2],answer:R3(f[2]*c[1]),
    hints:['If [['+f[0]+'|'+f[1]+']] have decayed, what fraction is left?','Count the halvings to reach that fraction.'],
    working:wk(['decayed = [['+f[0]+'|'+f[1]+']]',TH+' = '+calcNum(c[1])+' '+c[2]],
      ['fraction left = 1 − [['+f[0]+'|'+f[1]+']] = [[1|'+f[1]+']]','[[1|'+f[1]+']] = ([[1|2]])<sup>'+f[2]+'</sup>, so '+f[2]+' half-lives','time = '+f[2]+' × '+calcNum(c[1]),'time = '+c3(f[2]*c[1])+' '+c[2]])};
};
// Background. Q1: the measured count rate after whole half-lives. Q2: the background from two readings a half-life apart.
const bg_a=rnd=>{
  const B=calcPick(rnd,[12,16,20,24]),S=calcPick(rnd,[240,320,400,480]),n=calcPick(rnd,[2,3,4]),T=calcPick(rnd,[2.0,5.0,8.0]),R0=S+B,R=R3(S/Math.pow(2,n)+B);
  return {q:'Rohan measures a count rate of '+R0+' s⁻¹ near a source. The background count rate is '+B+' s⁻¹. The half-life of the source is '+calcNum(T)+' hours. What count rate will he measure '+calcNum(n*T)+' hours later?',unit:'s⁻¹',answer:R,
    hints:['Take off the background first: only the count rate from the source halves.','After the halvings, add the background back on: the detector still counts it.'],
    working:wk(['measured = '+R0+' s⁻¹','background = '+B+' s⁻¹','time = '+calcNum(n*T)+' h = '+n+' half-lives'],
      ['from the source = '+R0+' − '+B,'from the source = '+S+' s⁻¹','after '+n+' half-lives = [['+S+'|2<sup>'+n+'</sup>]]','after '+n+' half-lives = '+calcNum(S/Math.pow(2,n))+' s⁻¹','measured = '+calcNum(S/Math.pow(2,n))+' + '+B,'measured = '+calcNum(R)+' s⁻¹'])};
};
const bg_b=rnd=>{
  const B=calcPick(rnd,[10,14,18,24]),S=calcPick(rnd,[120,160,200,240]),n=calcPick(rnd,[1,2]),R1=S+B,R2=S/Math.pow(2,n)+B,k=Math.pow(2,n);
  return {q:'Mei measures the count rate from a sample as '+R1+' s⁻¹. Exactly '+(n===1?'one half-life':'two half-lives')+' later she measures '+R2+' s⁻¹. Both readings include the background count rate. Calculate the background count rate.',unit:'s⁻¹',answer:B,
    hints:['Call the background B. The count rate from the sample is '+R1+' − B at the start.',(n===1?'One half-life later that has halved: '+R2+' − B = [[1|2]]('+R1+' − B).':'Two half-lives later it is a quarter: '+R2+' − B = [[1|4]]('+R1+' − B).')],
    working:wk(['first reading = '+R1+' s⁻¹',(n===1?'one half-life':'two half-lives')+' later = '+R2+' s⁻¹','B = ?'],
      [R1+' − B = '+k+'('+R2+' − B)',R1+' − B = '+(k*R2)+' − '+k+'B',k+'B − B = '+(k*R2)+' − '+R1].concat(k===2?['B = '+B+' s⁻¹']:[(k-1)+'B = '+(k*R2-R1),'B = [['+(k*R2-R1)+'|'+(k-1)+']]','B = '+B+' s⁻¹']))};
};
// λ and A = λN. Q1: the activity of N nuclei (half-life into seconds). Q2: the mass of a source from its activity.
const LT=[['iodine-131',8.0,'days',86400],['technetium-99m',6.0,'hours',3600],['caesium-137',30,'years',3.15e7],['fluorine-18',110,'minutes',60],['radon-222',3.8,'days',86400]];
const de_a=rnd=>{
  const c=calcPick(rnd,LT),ts=c[1]*c[3],lam=R4(Math.LN2/ts),Nn=calcPick(rnd,[2.4e18,5.0e19,8.6e16,3.2e20,1.5e17]),A=R3(lam*Nn);
  return {q:'A sample of '+c[0]+' (half-life '+calcNum(c[1])+' '+c[2]+') contains '+sci(Nn,2)+' nuclei. Calculate its activity.',unit:'Bq',answer:A,
    hints:['Put the half-life into seconds, then λ = [[ln 2|'+TH+']].','A = λN.'],
    working:wk([TH+' = '+calcNum(c[1])+' '+c[2]+' = '+sci(ts,4)+' s','N = '+sci(Nn,2),'A = ?'],['λ = [[ln 2|'+TH+']]','λ = [[0.693|'+sci(ts,4)+' s]]','λ = '+sci(lam,4)+' s⁻¹','A = λN','A = '+sci(lam,4)+' × '+sci(Nn,2),'A = '+sci(A,3)+' Bq'])};
};
const de_b=rnd=>{
  const c=calcPick(rnd,[['cobalt-60',5.27,'years',3.15e7,60],['caesium-137',30.0,'years',3.15e7,137],['iodine-131',8.02,'days',86400,131],['strontium-90',28.8,'years',3.15e7,90]]);
  const A=calcPick(rnd,[3.7e9,1.9e10,7.4e8,5.0e11]),ts=c[1]*c[3],lam=R4(Math.LN2/ts),Nn=R4(A/lam);
  if(IB){
    const g=R4(Nn/6.02e23*c[4]),mg=R3(g*1000);
    return {q:'A sealed '+c[0]+' source (half-life '+calcNum(c[1])+' '+c[2]+', molar mass '+c[4]+' g mol⁻¹) has an activity of '+sci(A,2)+' Bq. Calculate the mass of '+c[0]+' in the source, in mg.',unit:'mg',answer:mg,
      hints:['λ = [[ln 2|'+TH+']] with '+TH+' in seconds; N = [[A|λ]].','Number of moles = [[N|N<sub>A</sub>]] with N<sub>A</sub> = 6.02 × 10²³ mol⁻¹; mass = moles × molar mass.'],
      working:wk([TH+' = '+sci(ts,4)+' s','A = '+sci(A,2)+' Bq','M = '+c[4]+' g mol⁻¹'],['λ = [[ln 2|'+TH+']]','λ = '+sci(lam,4)+' s⁻¹','A = λN',sci(A,2)+' = '+sci(lam,4)+' × N','N = [['+sci(A,2)+'|'+sci(lam,4)+']]','N = '+sci(Nn,4),'n = [['+sci(Nn,4)+'|6.02 × 10²³]]','n = '+sci(Nn/6.02e23,4)+' mol','m = '+sci(Nn/6.02e23,4)+' × '+c[4],'m = '+sci(g,3)+' g','m = '+c3(mg)+' mg'])};
  }
  const kg=R4(Nn*c[4]*1.66e-27),mg=R3(kg*1e6);
  return {q:'A sealed '+c[0]+' source (half-life '+calcNum(c[1])+' '+c[2]+') has an activity of '+sci(A,2)+' Bq. Calculate the mass of '+c[0]+' in the source, in mg. The mass of one '+c[0]+' atom is '+c[4]+' u.',unit:'mg',answer:mg,
    hints:['λ = [[ln 2|'+TH+']] with '+TH+' in seconds; N = [[A|λ]].','mass = N × '+c[4]+' × 1.66 × 10⁻²⁷ kg, then 1 kg = 10⁶ mg.'],
    working:wk([TH+' = '+sci(ts,4)+' s','A = '+sci(A,2)+' Bq','mass of an atom = '+c[4]+' u'],['λ = [[ln 2|'+TH+']]','λ = '+sci(lam,4)+' s⁻¹','A = λN',sci(A,2)+' = '+sci(lam,4)+' × N','N = [['+sci(A,2)+'|'+sci(lam,4)+']]','N = '+sci(Nn,4),'m = '+sci(Nn,4)+' × '+c[4]+' × 1.66 × 10⁻²⁷','m = '+sci(kg,3)+' kg','m = '+c3(mg)+' mg'])};
};
// The exponential. Q1: IAL the activity after a time that is not a whole number of half-lives; IB the percentage of nuclei left.
// Q2: the time for an activity to fall to a percentage (logs).
const ex_a=rnd=>{
  const c=calcPick(rnd,[['a fluorine-18 tracer',110,'minutes'],['an iodine-131 capsule',8.02,'days'],['a technetium-99m tracer',6.01,'hours'],['a sodium-24 source',15.0,'hours']]);
  const T=c[1],t=+(calcPick(rnd,[0.4,1.3,1.7,2.6])*T).toPrecision(2),lam=R4(Math.LN2/T),e=Math.exp(-lam*t);
  if(IB){
    const p=R3(100*e);
    return {q:'The half-life of '+c[0]+' is '+calcNum(T)+' '+c[2]+'. What percentage of its nuclei is still undecayed '+calcNum(t)+' '+c[2]+' after it is made?',unit:'%',answer:p,
      hints:['λ = [[ln 2|'+TH+']]: keep the time in '+c[2]+', so λ is in '+c[2]+'⁻¹.','N = N₀e<sup>−λt</sup>, so [[N|N₀]] = e<sup>−λt</sup>.'],
      working:wk([TH+' = '+calcNum(T)+' '+c[2],'t = '+calcNum(t)+' '+c[2]],['λ = [[ln 2|'+TH+']]','λ = [[0.693|'+calcNum(T)+']]','λ = '+c4(lam)+' '+c[2]+'⁻¹','N = N₀e<sup>−λt</sup>','[[N|N₀]] = e<sup>−'+c4(lam)+' × '+calcNum(t)+'</sup>','[[N|N₀]] = '+c4(e),'percentage left = '+c3(p)+'%'])};
  }
  const A0=calcPick(rnd,[400,600,750,900]),A=R3(A0*e);
  return {q:'The activity of '+c[0]+' is '+A0+' MBq when it is made. Its half-life is '+calcNum(T)+' '+c[2]+'. Calculate its activity '+calcNum(t)+' '+c[2]+' later.',unit:'MBq',answer:A,
    hints:['λ = [[ln 2|'+TH+']]: keep the time in '+c[2]+', so λ is in '+c[2]+'⁻¹.','A = A₀e<sup>−λt</sup>.'],
    working:wk(['A₀ = '+A0+' MBq',TH+' = '+calcNum(T)+' '+c[2],'t = '+calcNum(t)+' '+c[2]],['λ = [[ln 2|'+TH+']]','λ = [[0.693|'+calcNum(T)+']]','λ = '+c4(lam)+' '+c[2]+'⁻¹','A = A₀e<sup>−λt</sup>','A = '+A0+' × e<sup>−'+c4(lam)+' × '+calcNum(t)+'</sup>','A = '+c3(A)+' MBq'])};
};
const ex_b=rnd=>{
  const c=calcPick(rnd,[['A strontium-90 source powering a deep-sea beacon',28.8,'years',60],['A cobalt-60 source in a food irradiation plant',5.27,'years',35],['An iridium-192 source for checking welds on a rocket',74,'days',25],['A fluorine-18 tracer for a hospital scan',110,'minutes',15]]);
  const p=c[3],lam=R4(Math.LN2/c[1]),t=R3(Math.log(100/p)/lam);
  return {q:c[0]+' has a half-life of '+calcNum(c[1])+' '+c[2]+'. It must be replaced when its activity has fallen to '+p+'% of its starting value. How long after it was made must it be replaced?',unit:c[2],answer:t,
    hints:['λ = [[ln 2|'+TH+']]: keep the time in '+c[2]+', so λ is in '+c[2]+'⁻¹.','A = A₀e<sup>−λt</sup> with [[A|A₀]] = '+calcNum(p/100)+'. Take ln of both sides.'],
    working:wk([TH+' = '+calcNum(c[1])+' '+c[2],'[[A|A₀]] = '+calcNum(p/100),'t = ?'],['λ = [[ln 2|'+TH+']]','λ = [[0.693|'+calcNum(c[1])+']]','λ = '+c4(lam)+' '+c[2]+'⁻¹','A = A₀e<sup>−λt</sup>',calcNum(p/100)+' = e<sup>−'+c4(lam)+'t</sup>','ln '+calcNum(p/100)+' = −'+c4(lam)+'t','t = [[−ln '+calcNum(p/100)+'|'+c4(lam)+']]','t = '+c3(t)+' '+c[2]])};
};
// The log equation ln A = ln A₀ − λt. Q1: the half-life from two points on a straight-line ln graph. Q2: a count rate from
// the intercept and the gradient.
const ln_a=rnd=>{
  const lam=calcPick(rnd,[0.0350,0.0462,0.0866,0.1155]),y1=calcPick(rnd,[10.50,11.20,12.60]),t2=calcPick(rnd,[20,30,40]);
  const y2=+(y1-lam*t2).toFixed(2),m=R4((y2-y1)/t2),L=-m,T=R3(Math.LN2/L);
  return {q:'Sana plots ln (A / Bq) against t / hours for a radioactive sample and draws a straight line. It passes through (0, '+y1.toFixed(2)+') and ('+t2+', '+y2.toFixed(2)+'). Calculate the half-life of the sample.',unit:'hours',answer:T,
    hints:['ln A = ln A₀ − λt: the gradient is −λ.',TH+' = [[ln 2|λ]].'],
    working:wk(['(0, '+y1.toFixed(2)+')','('+t2+', '+y2.toFixed(2)+')',TH+' = ?'],['ln A = ln A₀ − λt','gradient = [['+y2.toFixed(2)+' − '+y1.toFixed(2)+'|'+t2+' − 0]]','gradient = '+(m<0?'−'+c4(-m):c4(m))+' h⁻¹','λ = '+c4(L)+' h⁻¹',TH+' = [[ln 2|λ]]',TH+' = [[0.693|'+c4(L)+']]',TH+' = '+c3(T)+' hours'])};
};
const ln_b=rnd=>{
  const b=calcPick(rnd,[5.80,6.20,6.90]),lam=calcPick(rnd,[0.0300,0.0450,0.0600]),t=calcPick(rnd,[15,25,40]),y=R4(b-lam*t),C=R3(Math.exp(b-lam*t));
  return {q:'For a radioactive source, a graph of ln (C / s⁻¹) against t / min, where C is the corrected count rate, is a straight line. Its intercept is '+b.toFixed(2)+' and its gradient is −'+lam.toFixed(4)+' min⁻¹. Calculate the corrected count rate at t = '+t+' min.',unit:'s⁻¹',answer:C,
    hints:['ln C = ln C₀ − λt: put the intercept and the gradient in.','Then C = e<sup>ln C</sup>.'],
    working:wk(['ln C₀ = '+b.toFixed(2),'λ = '+lam.toFixed(4)+' min⁻¹','t = '+t+' min'],['ln C = ln C₀ − λt','ln C = '+b.toFixed(2)+' − '+lam.toFixed(4)+' × '+t,'ln C = '+c4(y),'C = e<sup>'+c4(y)+'</sup>','C = '+c3(C)+' s⁻¹'])};
};
// The half-life graph: a count rate that levels off at the background, as in IB P3 23 Nov TZ2 Q2 and P2 25 Nov TZ3 Q4(a)
// (both reserved: the kind of question only). B = 20 s⁻¹, corrected count rate 160 s⁻¹ at t = 0, half-life 30 min.
const HL_B=20,HL_C0=160;
const hlPts=[];for(let t=0;t<=300;t+=3)hlPts.push([t,HL_B+HL_C0*Math.pow(2,-t/30)]);
const hlFig=lineGraph({xMin:0,xMax:300,yMin:0,yMax:200,W:520,H:330,points:hlPts,xTicks:[0,30,60,90,120,150,180,210,240,270,300],yTicks:[0,20,40,60,80,100,120,140,160,180,200],
  xLabel:'time / min',yLabel:'count rate / s⁻¹',label:'Graph of measured count rate against time: it starts at 180 per second and falls, levelling off at 20 per second'}).svg;
{
  const NP=' Give answers to 3 significant figures. Press New problems for another pair.';
  calcAct('calc','Whole numbers of half-lives','Press New problems for another pair.',[calcFix(hl_a,61),calcFix(hl_b,62)]);
  calcAct('calc','Background count rate','Only the count rate from the source halves each half-life; the background stays the same. Press New problems for another pair.',[calcFix(bg_a,63),calcFix(bg_b,64)]);
  calcAct('calc','Half-life from a graph','The graph shows the count rate measured near a sample of a radioactive isotope. It includes the background count rate.',[
    {q:'Use the graph to find the background count rate.',unit:'s⁻¹',answer:20,tol:2,
      hints:['After many half-lives almost none of the isotope is left. What is still counted?','Read where the curve levels off.'],
      working:'The curve levels off when the isotope has almost all decayed.<br>background count rate = 20 s⁻¹'},
    {q:'Use the graph to find the half-life of the isotope.',unit:'min',answer:30,tol:2.5,
      hints:['Subtract the background first: at t = 0 the count rate from the isotope is 180 − 20.','Halve that, add the background back on, and read the time at that count rate.'],
      working:'at t = 0: count rate from the isotope = 180 − 20 = 160 s⁻¹<br>half of it = 80 s⁻¹<br>measured count rate then = 80 + 20 = 100 s⁻¹<br>read at 100 s⁻¹: t = 30 min<br>half-life = 30 min'}
  ],hlFig);
  calcAct('calc',HLT+'λ = [[ln 2|'+TH+']] and A = λN',(IB?'HL only. N<sub>A</sub> = 6.02 × 10²³ mol⁻¹.':'1 u = 1.66 × 10⁻²⁷ kg.')+NP,[calcFix(de_a,65),calcFix(de_b,66)]);
  calcAct('calc',IB?HLB+' N = N₀e<sup>−λt</sup>':'A = A₀e<sup>−λt</sup> and N = N₀e<sup>−λt</sup>',(IB?'HL only.':'')+NP,[calcFix(ex_a,67),calcFix(ex_b,68)]);
  calcAct('calc',HLT+'ln A = ln A₀ − λt',(IB?'HL only. ':'')+'Take logs of A = A₀e<sup>−λt</sup>: a graph of ln A against t is a straight line of gradient −λ.'+NP,[calcFix(ln_a,69),calcFix(ln_b,70)]);
  pairActs('calc',0,1);   // the two whole-half-life cards
  pairActs('calc',1,2);   // λ and the exponential (the graph card is now 0)
}

/* ================= 6. EXPLAIN (MC: definitions and statements) ================= */
quickCheck('explain','Which statement?',[
  {title:'Random',q:'Which statement describes the random nature of radioactive decay?',
    options:[{text:'It is not possible to predict which nucleus in a sample will decay next',correct:true},
      {text:'The decay of a nucleus cannot be affected by external factors such as temperature',why:'True, but that is what spontaneous means.'},
      {text:'A nucleus that has existed for a long time is more likely to decay next',why:'Not true: the probability of decay of a nucleus in a given time is fixed. It does not depend on how long the nucleus has existed.'},
      {text:'All the nuclei in a sample decay at the end of two half-lives',why:'Not true: half of those left decay in each half-life, on average, and we cannot say when any one nucleus will decay.'}],
    explain:'Random: we cannot predict which nucleus will decay next, or when a particular nucleus will decay. Each nucleus has a constant probability of decaying per unit time.'},
  {title:'Spontaneous',q:'Which statement describes the spontaneous nature of radioactive decay?',
    options:[{text:'The decay of a nucleus is not affected by external factors',correct:true},
      {text:'We cannot predict which nucleus will decay next',why:'True, but that is what random means.'},
      {text:'Nuclei decay one at a time, at regular intervals',why:'Not true: the decays happen at random times, so the count in a fixed time varies.'},
      {text:'A nucleus decays when it is struck by a particle from outside',why:'Spontaneous means the decay happens with no outside cause: nothing outside the nucleus starts it.'}],
    explain:'Spontaneous: the decay is not affected by external factors such as temperature, pressure or chemical reactions.'},
  {title:'Less active',q:'Which change would decrease the activity of a sample of a radioactive nuclide?',
    options:[{text:'Using a sample of smaller mass',correct:true},
      {text:'Keeping the sample in a closed lead box',why:'The lead absorbs the radiation, but the nuclei still decay at the same rate. Activity is the number of nuclei that decay per second.'},
      {text:'Cooling the sample to a very low temperature',why:'Decay is spontaneous: temperature does not affect it.'},
      {text:'Combining the nuclide with oxygen in a chemical compound',why:'Chemical reactions involve the electrons, not the nucleus. Decay is spontaneous.'}],
    explain:'The activity is the number of decays per second. Fewer nuclei means fewer decays per second'+(IB?'.':': A = λN.')+' Temperature, pressure, chemical changes and shielding make no difference.'},
  {title:'A better background',q:'Ines wants a more accurate value for the background count rate in her laboratory. What should she do?',
    options:[{text:'Remove the source and count for a longer time',correct:true},
      {text:'Count for 10 s with the source in place and subtract it',why:'With the source in place, the count is not background. Background is measured with the source removed (or in its lead box).'},
      {text:'Move the GM tube closer to where the source will be',why:'The distance from the source does not matter: the source is not there. A longer count gives a more accurate mean.'},
      {text:'Put a sheet of paper over the GM tube',why:'Paper would stop any alpha in the background and make the count too low. Count for longer instead.'}],
    explain:'Radioactive decay is random, so a short count varies a lot. Counting for longer (or repeating and taking a mean) with the source removed gives a more accurate background count rate.'},
  {title:'Not correct',q:'Which statement about radioactive decay is <b>not</b> correct?',
    options:[{text:'If the half-life is known, we can predict which nucleus will decay next',correct:true},
      {text:'Each nucleus has a constant probability of decaying per unit time',why:'This is correct: it is what random means for a single nucleus.'},
      {text:'Heating the sample does not change its rate of decay',why:'This is correct: decay is spontaneous.'},
      {text:'On average, half of the nuclei present decay in each half-life',why:'This is correct: that is what half-life means.'}],
    explain:'A known half-life tells us the fraction of a large sample that decays in a given time. It cannot tell us which nucleus will decay next: decay is random.'},
  IB?{title:HLB+' Meaning of λ',q:'What does the decay constant λ of a nuclide represent?',
    options:[{text:'The probability of decay of a nucleus per unit time',correct:true},
      {text:'The time for half the nuclei to decay',why:'That is the half-life, '+TH+' = [[ln 2|λ]].'},
      {text:'The number of nuclei that decay per second',why:'That is the activity, A = λN.'},
      {text:'The fraction of the nuclei left after one second',why:'λ is (approximately, for small λt) the fraction that decays in one second, not the fraction left.'}],
    explain:'λ is the probability of decay of a nucleus per unit time (the fraction of the nuclei that decay per second, when λt is small). Its unit is s⁻¹.'}
  :{title:'Not background',q:'Which of these does not contribute to the background radiation counted by a GM tube?',
    options:[{text:'Microwaves from mobile phones',correct:true},
      {text:'Radon gas from the ground',why:'Radon gas, from rocks and soil, is the largest natural source of background radiation.'},
      {text:'Cosmic rays',why:'Cosmic rays from space, and the particles they produce in the atmosphere, are part of the background.'},
      {text:'Food and drink',why:'Food contains radioactive isotopes such as potassium-40, so it is part of the background.'}],
    explain:'Background radiation is the ionising radiation that is always present: radon, rocks, cosmic rays, food and medical sources. Microwaves are not nuclear radiation and are not ionising.'}
]);

/* ================= 7. WHICH ROW? (MC: two properties in a table) ================= */
quickCheck('whichrow','Which row is correct?',[
  rowQ({title:'Gamma',q:'Which row describes gamma radiation, compared with alpha and beta?',cols:[IB?'Ionizing ability':'Ionising ability','Penetrating ability'],
    rows:[{c:['lowest','greatest'],ok:true},
      {c:['greatest','greatest'],why:'Gamma is the most penetrating, but it is the most weakly '+IZ+': a photon has no charge, so it '+IZV+' few atoms along its path.'},
      {c:['lowest','lowest'],why:'Gamma is the most weakly '+IZ+', but it is the most penetrating: it is only reduced by several centimetres of lead.'},
      {c:['greatest','lowest'],why:'That row describes alpha.'}],
    explain:'Gamma is the most weakly '+IZ+' and the most penetrating. The two go together: radiation that '+IZV+' few atoms loses its energy slowly, so it travels further through a material.'}),
  rowQ({title:'Alpha decay',q:'Polonium-210 (proton number 84) decays by emitting an alpha particle. Which row gives the numbers of protons and neutrons in the new nucleus?',cols:['Protons','Neutrons'],
    rows:[{c:['82','124'],ok:true},
      {c:['82','126'],why:'126 is the number of neutrons in polonium-210 (210 − 84). The alpha particle takes 2 neutrons away.'},
      {c:['80','124'],why:'The alpha particle has 2 protons, not 4: 4 is its nucleon number.'},
      {c:['82','206'],why:'206 is the nucleon number of the new nucleus. Neutrons = 206 − 82 = 124.'}],
    explain:'An alpha particle is 2 protons and 2 neutrons. 84 − 2 = 82 protons; polonium-210 has 210 − 84 = 126 neutrons, and 126 − 2 = 124. The new nucleus is lead-206.'}),
  rowQ({title:'Beta-minus decay',q:'Strontium-90 decays by β⁻ emission. Which row gives the change in its nucleon number and the other particle emitted with the electron?',cols:['Nucleon number','Also emitted'],
    rows:[{c:['stays the same','antineutrino'],ok:true},
      {c:['decreases by 1','antineutrino'],why:'The electron has a nucleon number of 0: a neutron turns into a proton, so the number of nucleons does not change.'},
      {c:['stays the same','neutrino'],why:'The neutrino comes with β⁺ decay. β⁻ decay emits an antineutrino.'},
      {c:['increases by 1','antineutrino'],why:'The proton number increases by 1. The nucleon number stays the same.'}],
    explain:'n → p + β⁻ + '+NUB+'. A neutron becomes a proton, so the proton number rises by 1 and the nucleon number stays the same; an antineutrino is emitted with the electron.'}),
  rowQ({title:'Twice the mass',q:'Sample P is a pure sample of a radioactive nuclide with mass m. Sample Q is the same nuclide with mass 2m. Which row compares Q with P?',cols:['Half-life of Q','Initial activity of Q'],
    rows:[{c:['the same','double'],ok:true},
      {c:['double','double'],why:'The half-life is a property of the nuclide. It does not depend on how much of it there is.'},
      {c:['the same','the same'],why:'Q has twice as many nuclei, so twice as many decay each second.'},
      {c:['half','double'],why:'The half-life does not depend on the mass: both samples halve in the same time.'}],
    explain:'Every nucleus has the same probability of decaying per second, so twice as many nuclei give twice the activity'+(IB?'':' (A = λN)')+'. The half-life is the same for any amount of the nuclide.'}),
  rowQ({title:'Range in air',q:'An alpha particle and a beta particle have the same kinetic energy. Which row compares the beta particle with the alpha particle in air?',cols:['Ion pairs per cm','Range'],
    rows:[{c:['fewer','longer'],ok:true},
      {c:['more','longer'],why:'The alpha particle '+IZV+' far more strongly: it has twice the charge and moves more slowly.'},
      {c:['fewer','shorter'],why:'Fewer ion pairs per cm means less energy lost per cm, so the beta particle goes further.'},
      {c:['more','shorter'],why:'That row describes the alpha particle compared with the beta particle.'}],
    explain:'Each ionisation takes some energy. The alpha particle '+IZV+' many more molecules per centimetre and gives up its energy in a few centimetres. The beta particle produces fewer ion pairs per centimetre, so it travels further.'})
]);

/* ================= 8. PICK THE GRAPH (IAL) / READ THE GRAPH (IB) ================= */
if(!IB){
  quickCheck('pickgraph','Pick the graph',[
    {title:'Daughter atoms',q:'A sample is a pure radioactive nuclide that decays to a stable daughter nuclide. Which graph shows the number of daughter atoms against time?',
      options:[{text:skg(u=>1-EX(u),'N'),correct:true},
        {text:skg(EX,'N'),why:'That is the number of parent nuclei left, which falls as they decay.'},
        {text:skg(u=>0.95*u,'N'),why:'The daughter atoms are made fastest at the start. As fewer parent nuclei are left, they are made more slowly, so the graph curves and levels off.'},
        {text:skg(u=>3.2*u*Math.exp(-3*u)*1.25,'N'),why:'The daughter is stable, so its atoms do not decay: the number never falls.'}],
      explain:'Each parent nucleus that decays makes one daughter atom. The number of daughter atoms rises quickly at first, then more slowly, and levels off at the number of parent nuclei there were at the start.'},
    {title:'Rate of formation',q:'For the same sample, which graph shows the rate at which daughter atoms are formed against time?',
      options:[{text:skg(EX,'rate'),correct:true},
        {text:skg(()=>0.6,'rate'),why:'The rate depends on how many parent nuclei are left, so it falls as they decay.'},
        {text:skg(u=>1-EX(u),'rate'),why:'That shape is the number of daughter atoms. The rate at which they are formed is the activity of the parent.'},
        {text:skg(u=>1-u,'rate'),why:'The rate does not fall in a straight line: it halves every half-life, so it is an exponential decay curve.'}],
      explain:'The rate of formation of the daughter is the activity of the parent, A = λN, which falls exponentially with the same half-life.'},
    {title:'A log graph',q:'Which graph shows ln A against t for a radioactive sample?',
      options:[{text:skg(u=>0.85-0.65*u,'ln A'),correct:true},
        {text:skg(EX,'ln A'),why:'That curve is A against t. Taking logs of A = A₀e<sup>−λt</sup> gives a straight line.'},
        {text:skg(u=>0.25+0.6*EX(u),'ln A'),why:'Taking logs straightens the exponential: ln A falls by the same amount, ln 2, in every half-life, so the graph is a straight line.'},
        {text:skg(u=>0.2+0.65*u,'ln A'),why:'The activity falls, so ln A falls too: the gradient is −λ.'}],
      explain:'A = A₀e<sup>−λt</sup>, so ln A = ln A₀ − λt: a straight line with intercept ln A₀ and gradient −λ.'},
    {title:'With background',q:'The count rate near a source, including the background, is measured for many half-lives. Which graph shows the measured count rate against time?',
      options:[{text:skg(u=>0.18+0.78*EX(u),'C'),correct:true},
        {text:skg(EX,'C'),why:'The detector counts the background too, so the measured count rate does not fall to zero.'},
        {text:skg(u=>Math.max(0.18,0.96-0.9*u),'C'),why:'The count rate from the source falls exponentially, halving each half-life, not in a straight line.'},
        {text:skg(u=>0.18+0.78*EX(u)+0.5*u,'C'),why:'Once the source has nearly all decayed, only the background is left: the count rate levels off and does not rise again.'}],
      explain:'The count rate from the source falls exponentially; the background stays constant. So the measured count rate falls and levels off at the background count rate.'},
    {title:'Activity and nuclei',q:'Several samples of the same nuclide are made, each with a different number N of undecayed nuclei. Which graph shows their activity A against N?',
      options:[{text:skg(u=>0.9*u,'A','N'),correct:true},
        {text:skg(u=>1-EX(u),'A','N'),why:'A = λN, and λ is the same for every sample of the nuclide, so A is proportional to N: a straight line.'},
        {text:skg(u=>0.25+0.65*u,'A','N'),why:'With no nuclei there are no decays, so the line must pass through the origin.'},
        {text:skg(()=>0.55,'A','N'),why:'More nuclei give more decays per second: A = λN.'}],
      explain:'A = λN with λ fixed for the nuclide, so a graph of A against N is a straight line through the origin with gradient λ.'}
  ]);
  sketchQs('pickgraph');
}else{
  const sm={W:440,H:280,pl:54,pb:46};
  const g1=lineGraph(Object.assign({xMin:0,xMax:600,yMin:0,yMax:9,points:Array.from({length:61},(_,i)=>[i*10,8*Math.pow(2,-i*10/150)]),xTicks:[0,100,200,300,400,500,600],yTicks:[0,1,2,3,4,5,6,7,8,9],
    xLabel:'t / s',yLabel:'N / 10¹⁸',label:'Graph of the number of undecayed nuclei against time: 8.0 × 10¹⁸ at the start, halving every 150 s'},sm)).svg;
  const g2b=lineGraph(Object.assign({xMin:0,xMax:60,yMin:0,yMax:150,points:Array.from({length:61},(_,i)=>[i,15+120*Math.pow(2,-i/20)]),xTicks:[0,10,20,30,40,50,60],yTicks:[0,15,30,45,60,75,90,105,120,135,150],
    xLabel:'t / s',yLabel:'count rate / s⁻¹',label:'Graph of measured count rate against time: 135 per second at the start, 75 at 20 s, 45 at 40 s and 30 at 60 s'},sm)).svg;
  const g3=lineGraph(Object.assign({xMin:0,xMax:12,yMin:0,yMax:700,points:Array.from({length:61},(_,i)=>[i/5,640*Math.pow(2,-i/5/3)]),xTicks:[0,2,4,6,8,10,12],yTicks:[0,100,200,300,400,500,600,700],
    xLabel:'t / h',yLabel:'A / Bq',label:'Graph of activity against time: 640 becquerels at the start, halving every 3 hours'},sm)).svg;
  const g4=lineGraph(Object.assign({xMin:0,xMax:20,yMin:0,yMax:100,points:Array.from({length:41},(_,i)=>[i/2,100*Math.pow(2,-i/2/10)]),xTicks:[0,5,10,15,20],yTicks:[0,20,40,60,80,100],
    xLabel:'t / days',yLabel:'nuclide left / %',label:'Graph of the percentage of a nuclide left against time for 20 days: 100% at the start, 50% at 10 days, 25% at 20 days'},sm)).svg;
  const g5=lineGraph(Object.assign({xMin:0,xMax:25,yMin:4,yMax:9,points:[[0,8],[25,5]],xTicks:[0,5,10,15,20,25],yTicks:[4,5,6,7,8,9],
    xLabel:'t / h',yLabel:'ln (A / Bq)',label:'Graph of ln A against time: a straight line from 8.0 at t = 0 to 5.0 at 25 hours'},sm)).svg;
  const G=s=>'<span class="qc-graph">'+s+'</span>';
  quickCheck('readgraph','Read the graph',[
    {title:'Half-life',ctx:'The graph shows the number N of undecayed nuclei in a sample against time t.',pre:G(g1),q:'What is the half-life of the nuclide, in minutes?',
      options:[{text:'2.5 minutes',correct:true},
        {text:'150 minutes',why:'The time axis is in seconds: 150 s is 2.5 minutes.'},
        {text:'5.0 minutes',why:'In 300 s, N falls to a quarter (2.0 × 10¹⁸): that is two half-lives.'},
        {text:'1.25 minutes',why:'Read the time for N to fall from 8.0 to 4.0 × 10¹⁸: 150 s.'}],
      explain:'N falls from 8.0 × 10¹⁸ to 4.0 × 10¹⁸ in 150 s, so '+TH+' = 150 s = [[150|60]] = 2.5 minutes.'},
    {title:'Background',ctx:'The graph shows the count rate measured near a radioactive source. It includes the background count rate. The half-life of the source is 20 s.',pre:G(g2b),q:'What is the average background count rate?',
      options:[{text:'15 s⁻¹',correct:true},
        {text:'30 s⁻¹',why:'That is the count rate at 60 s. It has not levelled off yet: the source is still decaying.'},
        {text:'0',why:'With no background the count rate would halve, from 135 to 67.5 s⁻¹, in 20 s. It only falls to 75 s⁻¹.'},
        {text:'60 s⁻¹',why:'135 − 75 = 60 s⁻¹ is the fall in the first half-life. Only the count rate from the source halves: 135 − B = 2(75 − B).'}],
      explain:'At t = 0 the count rate is 135 s⁻¹; one half-life later it is 75 s⁻¹. 135 − B = 2(75 − B), so B = 15 s⁻¹. (Check: 45 s⁻¹ at 40 s is 15 + 30.)'},
    {title:'Ratio of activities',ctx:'The graph shows the activity A of a sample of nuclide X against time t.',pre:G(g3),q:FR('What is [[activity at 9 h|activity at 3 h]]?'),
      options:[{text:'[[1|4]]',correct:true},
        {text:'[[1|3]]',why:'The activity does not fall in proportion to the time: it halves every half-life.'},
        {text:'[[1|8]]',why:'From the start to 9 h is three half-lives, but from 3 h to 9 h is only two.'},
        {text:'[[1|2]]',why:'That is one half-life, 3 h. From 3 h to 9 h is 6 h: two half-lives.'}],
      explain:'Read the half-life: 640 Bq falls to 320 Bq in 3 h. From 3 h to 9 h is two half-lives, so the activity falls to ([[1|2]])² = [[1|4]].'},
    {title:'Extrapolate',ctx:'The graph shows the percentage of a nuclide that remains in a sample, for the first 20 days.',pre:G(g4),q:'What percentage will remain after 50 days?',
      options:[{text:'3.1%',correct:true},
        {text:'6.3%',why:'That is after 40 days: four half-lives.'},
        {text:'0%',why:'The curve does not reach zero: what is left halves every 10 days.'},
        {text:'20%',why:'100 divided by 5 treats each half-life as taking away the same amount. Each half-life halves what is left: ([[1|2]])⁵.'}],
      explain:'The half-life is 10 days (100% to 50%). 50 days is 5 half-lives: ([[1|2]])⁵ = [[1|32]], about 3.1%.'},
    {title:HLB+' Decay constant',ctx:'The graph shows ln A against t for a radioactive sample, where A is its activity in Bq.',pre:G(g5),q:'What is the decay constant λ?',
      options:[{text:'0.12 h⁻¹',correct:true},
        {text:'−0.12 h⁻¹',why:'The gradient is −λ, so λ is positive: −(−0.12) = 0.12 h⁻¹.'},
        {text:'5.8 h',why:'That is the half-life, [[ln 2|λ]]. The question asks for λ.'},
        {text:'0.32 h⁻¹',why:'8.0 divided by 25 uses the intercept. The gradient is the change in ln A, 5.0 − 8.0, divided by the change in t, 25 h.'}],
      explain:'ln A = ln A₀ − λt, so the gradient is −λ. Gradient = [[5.0 − 8.0|25]] = −0.12 h⁻¹, so λ = 0.12 h⁻¹.'}
  ]);
}
