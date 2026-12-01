/* ================= Radioactive decay (TODO 6d, 1 Dec 2026) =================
   One source, two pages: tools/radioactive-decay/page.html + content.js are built by tools/radioactive-decay/build.py into
   radioactive-decay.html (IB E.3, the decay half, LV 'ib') and radioactive-decay-ial.html (IAL 137 to 142, LV 'ial').
   Edit the source, never the built pages. Frames: animations/film-badge.html, decay-chart.html, random-decay.html and
   isotope-choice.html (?show=predict), each with its level. Binding energy, the strong force and the binding energy
   curve (the other half of E.3, and IAL 133 to 136) are left for 6i and binding-energy.html.
   Question kinds from the IAL Past Paper Index (WPH15, WPH05/6PH05, WPH16) and the IB Physics Question Index (E.3):
   IAL WPH15 October 2020 Q1, Q6; January 2021 Q3, Q19; October 2021 Q4, Q6, Q19; January 2022 Q4, Q7; October 2022 Q3, Q5;
   January 2023 Q1, Q15; October 2023 Q8, Q19; January 2024 Q5, Q19, Q20(a); June 2024 Q5, Q14; October 2024 Q1;
   January 2025 Q21; January 2026 A Q5, Q18; WPH05 June 2014 R Q14(b); 6PH05 June 2015 Q15; WPH05 June 2015 Q13;
   Specimen Q20(c); WPH16 January 2022 Q3. IB P1 18 Nov Q39; 06 Nov Q36; 22 May TZ1 Q25, Q26, Q40; 22 May TZ2 Q38;
   24 Nov Q19; 25 May TZ1 Q36, Q37; 25 May TZ2 Q38; 25 May TZ3 Q23; 25 Nov TZ1 Q23; 26 May TZ2 Q22; 26 May TZ3 Q37;
   P2 19 Nov Q7(a); 18 Nov Q6(c), (d); 10 May TZ1 B3(d); 10 May TZ2 A2, B1 part 2; 23 May TZ2 Q5(e); 23 Nov TZ2 Q4(b);
   25 Nov TZ3 Q4(a); P3 23 Nov TZ2 Q2.
   Model answers worded from the mark schemes: WPH15 October 2021 (Q4, Q19), January 2024 (Q5, Q19(c), Q20(a)),
   WPH05 June 2014 R Q14(b) (random, spontaneous), June 2015 Q13 (random, half-life), 6PH05 June 2015 Q15 (activity,
   background, repeat counts); IB P2 HL 19 Nov Q7(a) (random, spontaneous), 18 Nov Q6(c), (d) (decay constant,
   antineutrino), 10 May TZ2 A2 and B1 (spectra). No question or its data is copied from a paper.
   IAL: ionising, t½, 1 u = 1.66 × 10⁻²⁷ kg. IB: ionizing, T½, N_A, integer half-lives at SL; λ, N = N₀e^−λt and A = λN at HL. */
const LV='%%LV%%',IB=LV==='ib';
const LQ='level='+LV;
const NUB='<span class="nubar">ν</span>';
const HLB='<b class="ta" title="Higher level only">HL</b>';
const IZ=IB?'ionizing':'ionising',TH=IB?'T<sub>½</sub>':'t<sub>½</sub>';
const R3=x=>+(+x).toPrecision(3),R4=x=>+(+x).toPrecision(4);
const g2=x=>Number(x).toPrecision(2),c3=x=>calcNum(R3(x)),c4=x=>calcNum(R4(x));
const wk=(g,st)=>g.join('<br>')+'||'+st.join('<br>');
const SUP={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
// sci(x, sf): 2.40 × 10¹⁸ for a number in a question or working
const sci=(x,sf)=>{if(x===0)return '0';const p=(+x).toExponential((sf||3)-1).split('e'),e=+p[1];return e===0?p[0]:p[0]+' × 10'+String(e).split('').map(c=>SUP[c]).join('');};
// a nuclide written with its mass number over its atomic number
function N(A,Z,X){return '<span class="nuc" aria-label="'+X.replace(/<[^>]+>/g,'')+(X.indexOf('nubar')>0?' bar':'')+', mass number '+A+', atomic number '+Z+'"><span class="nuc-n" aria-hidden="true"><span>'+calcNum(A)+'</span><span>'+calcNum(Z)+'</span></span><span aria-hidden="true">'+X+'</span></span>';}

/* ================= 1. WARM UP ================= */
{
  createPredict({host:act('overview','Predict','Twelve hours later','A hospital receives a sample of a medical tracer at 8 am. Its half-life is 6 hours.'),
    q:'By 8 pm, what fraction of the radioactive nuclei in the sample have decayed?',
    options:[
      {text:'[[3|4]]',correct:true},
      {text:'[[1|4]]',why:'[[1|4]] of the nuclei are left after two half-lives. The question asks how many have decayed.'},
      {text:'All of them',why:'Two half-lives do not make two halves. After one half-life half are left; in the next, half of those decay.'},
      {text:'[[1|2]]',why:'Half have decayed after one half-life (6 hours). 12 hours is two half-lives.'}
    ],
    explain:'12 hours is two half-lives. After the first, [[1|2]] of the nuclei are left; after the second, [[1|2]] of that, [[1|4]]. So [[3|4]] have decayed. Each nucleus has the same chance of decaying in each half-life, however long it has already lasted.'});
  goalsAct('overview',IB?[
    {t:'Compare the penetration and '+IZ+' ability of alpha particles, beta particles and gamma rays',sp:'E.3'},
    {t:'Write decay equations with α, β⁻, β⁺ and γ, including the neutrino ν and antineutrino '+NUB+'',sp:'E.3'},
    {t:'Explain what random and spontaneous mean for radioactive decay',sp:'E.3'},
    {t:'Find activity and count rate after whole numbers of half-lives, taking account of background',sp:'E.3'},
    {t:HLB+' Use the decay constant: N = N₀e<sup>−λt</sup>, A = λN and '+TH+' = [[ln 2|λ]]',sp:'E.3'}
  ]:[
    {t:'Relate the nature, penetration, ionising ability and range of alpha, beta and gamma radiation',sp:'138'},
    {t:'Write and complete nuclear equations, including β⁺ and the neutrino',sp:'139'},
    {t:'Explain what spontaneous and random mean for nuclear decay',sp:'141'},
    {t:'Correct count rates for background radiation and find a half-life from a graph',sp:'137, 142'},
    {t:'Use A = λN, λ = [[ln 2|t<sub>½</sub>]], N = N₀e<sup>−λt</sup>, A = A₀e<sup>−λt</sup> and the ln graphs',sp:'142'}
  ]);
  pairFirstTwo('overview');
}
$$('#panel-overview .goals li').forEach(li=>{li.innerHTML=FR(li.innerHTML);});

/* ================= 2. ALPHA, BETA, GAMMA ================= */
exploreFrameQ('radiation','Which patches go dark?','Choose a source, click each patch of the film to predict whether it will be dark, faint or clear, then expose the badge. Try a mixed source too: the patches behind the plastic, aluminium and lead tell you which radiations are there.',
  'animations/film-badge.html',LQ,'Film badge animation: predict which patches of a film badge go dark for an alpha, beta, gamma or mixed source','film badge');
createSortGame({host:act('radiation','Sort','Alpha, beta or gamma?','Drag each card into the bin for the radiation it describes.'),
  cats:[{id:'a',label:'Alpha α',color:'--good',soft:'--good-soft'},{id:'b',label:IB?'Beta β⁻':'Beta-minus β⁻',color:'--accent',soft:'--accent-soft'},{id:'g',label:'Gamma γ',color:'--bad',soft:'--bad-soft'}],
  items:[
    {id:'a1',cat:'a',text:'A helium nucleus: 2 protons and 2 neutrons'},
    {id:'a2',cat:'a',text:'Range of a few centimetres in air'},
    {id:'a3',cat:'a',text:'Stopped by a sheet of paper'},
    {id:'a4',cat:'a',text:'The most strongly '+IZ},
    {id:'b1',cat:'b',text:'A fast electron emitted from the nucleus'},
    {id:'b2',cat:'b',text:'Stopped by a few millimetres of aluminium'},
    {id:'b3',cat:'b',text:'Charge −e'},
    {id:'g1',cat:'g',text:'A high-energy photon of electromagnetic radiation'},
    {id:'g2',cat:'g',text:'Only reduced by several centimetres of lead'},
    {id:'g3',cat:'g',text:'Not deflected by electric or magnetic fields'}
  ]});
quickCheck('radiation','Which radiation, and why?',[
  {title:'Absorbers',ctx:'A GM tube is placed 3 cm from a source. The count rates below have had the background count rate subtracted.'+dataTable([['Absorber','none','paper','3 mm aluminium','2 cm lead'],['Count rate / s⁻¹','152','151','64','9']]),
    q:'Which radiations does the source emit?',
    options:[{text:'Beta and gamma',correct:true},
      {text:'Alpha and gamma',why:'Paper makes almost no difference, so there is no alpha. Alpha would be stopped by the paper and the count would drop.'},
      {text:'Beta only',why:'Beta is stopped by 3 mm of aluminium, so with beta alone the count would fall to (about) zero there. Something still gets through: gamma.'},
      {text:'Alpha, beta and gamma',why:'If there were alpha, the paper would reduce the count rate. 152 to 151 is no real change.'}],
    explain:'No change with paper, so there can’t be any alpha. The count falls with aluminium, which stops beta, so there is beta. Some still passes through the aluminium and is only reduced by the lead, so there is gamma too.'},
  {title:'Inside the body',q:'Why is an alpha source virtually harmless outside the body but very dangerous if it is swallowed?',
    options:[{text:'Alpha is strongly '+IZ+' but has a short range: outside, it is absorbed by the air and the dead outer layer of skin',correct:true},
      {text:'Alpha particles only decay once they are inside the body',why:'The source emits alpha wherever it is. What changes is whether the alpha reaches living cells.'},
      {text:'Alpha is very penetrating, so it passes straight through the body from outside',why:'Alpha is the least penetrating: a sheet of paper, or a few centimetres of air, stops it.'},
      {text:'Alpha is weakly '+IZ+', so it does damage only when it is close',why:'Alpha is the most strongly '+IZ+'. That is why it is so dangerous when it is next to living cells.'}],
    explain:'Alpha is very strongly '+IZ+', so it does a lot of damage to the cells it reaches. Outside the body it travels only a few centimetres in air and is stopped by the skin; inside, it is right next to living cells.'},
  {title:'Range in air',q:'A beta particle travels much further in air than an alpha particle with the same kinetic energy. Why?',
    options:[{text:'The alpha particle '+(IB?'ionizes':'ionises')+' far more molecules per centimetre, so it loses its energy over a shorter distance',correct:true},
      {text:'The beta particle has more energy to start with',why:'The question says they have the same kinetic energy.'},
      {text:'The alpha particle is attracted back to the source',why:'Range depends on how quickly the particle loses its energy to the air molecules it '+(IB?'ionizes':'ionises')+'.'},
      {text:'Beta particles do not '+(IB?'ionize':'ionise')+' the air',why:'Beta particles do '+(IB?'ionize':'ionise')+' the air, but less strongly than alpha, so they lose less energy per centimetre.'}],
    explain:'Each ionisation takes some energy. The alpha particle has twice the charge and moves slowly, so it '+(IB?'ionizes':'ionises')+' many more molecules per centimetre and gives up its energy in a few centimetres. The beta particle is less '+IZ+', so it goes further.'}
]);
pairActs('radiation',1,2);

/* ================= 3. NUCLEAR (DECAY) EQUATIONS ================= */
exploreFrameQ('equations','Decay on the N–Z chart','Pick what the nucleus gives out and watch where it moves on the chart of neutron number against proton number while the equation builds beside it. Check that the top numbers balance and the bottom numbers balance, then try the Questions.',
  'animations/decay-chart.html',LQ,'Decay chart animation: a nucleus moving on a chart of neutron number against proton number as it gives out alpha, beta-minus, beta-plus or gamma','decay chart');
// Whole equations, as the papers ask them (complete the top line and the bottom line): one alpha, one β⁻ with the
// antineutrino, one β⁺ with the neutrino, and one reaction where X is to be identified. New problems changes the nuclei.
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
  {title:'Back to the same element',q:'A nucleus gives out three particles, one after another. Which sequence leaves an isotope of the original element?',
    options:[{text:'α, then β⁻, then β⁻',correct:true},
      {text:'α, then α, then β⁻',why:'Two alpha particles take away 4 protons; one β⁻ adds back only 1.'},
      {text:'β⁻, then β⁻, then γ',why:'Each β⁻ adds a proton and γ changes neither number, so the proton number ends 2 higher: a different element.'},
      {text:'α, then γ, then β⁻',why:'The alpha takes away 2 protons and the β⁻ adds back 1, so the proton number ends 1 lower.'}],
    explain:'An alpha particle takes away 2 protons (and 2 neutrons); each β⁻ turns a neutron into a proton. 2 − 1 − 1 = 0: the same proton number, so the same element, with a mass number 4 lower. An isotope.'},
  {title:'Inside the nucleus',q:'What happens inside the nucleus in β⁺ decay?',
    options:[{text:'A proton changes into a neutron, and a positron and a neutrino are emitted',correct:true},
      {text:'A neutron changes into a proton, and a positron and a neutrino are emitted',why:'That would increase the proton number by 1, so charge would not be conserved with a positive particle emitted. In β⁺ decay the proton number goes down.'},
      {text:'A proton changes into a neutron, and a positron and an antineutrino are emitted',why:'β⁺ decay comes with a neutrino ν. The antineutrino '+NUB+' comes with β⁻ decay.'},
      {text:'An electron in the atom changes into a positron',why:'The positron comes from the nucleus: p → n + e⁺ + ν.'}],
    explain:'p → n + e⁺ + ν. The proton number falls by 1 and the nucleon number stays the same.'},
  {title:HLB+' The beta spectrum',q:'Beta particles from one kind of nucleus have a continuous range of kinetic energies, up to a maximum. What did this lead physicists to propose?',
    options:[{text:'A neutrino (or antineutrino) is emitted too, sharing the energy with the beta particle',correct:true},
      {text:'The nucleus has discrete energy levels',why:'Discrete energy levels give discrete energies, like the alpha and gamma spectra. A continuous spectrum shows the energy is shared with another particle.'},
      {text:'Energy is not conserved in beta decay',why:'Energy is conserved. The energy that the beta particle does not carry is carried away by the (anti)neutrino.'},
      {text:'The beta particles lose different amounts of energy leaving the source',why:'The spread is there at the moment of decay: the decay energy is shared between the beta particle and the (anti)neutrino.'}],
    explain:'Each decay releases the same energy, but it is shared between the beta particle and an (anti)neutrino in different proportions, so the beta energies form a continuous spectrum with a maximum value.'},
  {title:HLB+' Gamma energies',q:'The gamma rays from one kind of nucleus have only a few particular energies. What does this show?',
    options:[{text:'The nucleus has discrete energy levels',correct:true},
      {text:'A neutrino is emitted with each gamma ray',why:'That would spread the gamma energies out. Fixed energies show fixed differences between energy levels.'},
      {text:'Gamma rays are not '+IZ,why:'They are (weakly) '+IZ+'. The fixed energies tell us about the nucleus they came from.'},
      {text:'Gamma rays travel at the speed of light',why:'True, but that is not what the fixed energies show.'}],
    explain:'A gamma photon is emitted when the nucleus drops from one energy level to a lower one. Photons of only a few particular energies mean the nucleus has discrete energy levels.'}
]:[
  {title:'A decay chain',q:'Thorium-232 (Z = 90) decays through a chain of α and β⁻ decays to the stable isotope lead-208 (Z = 82). How many β⁻ particles are emitted?',
    options:[{text:'4',correct:true},
      {text:'6',why:'6 is the number of alpha particles: the mass number falls by 232 − 208 = 24 = 6 × 4.'},
      {text:'8',why:'Six alphas take Z down by 12, to 78. The β⁻ decays only need to bring it back up to 82.'},
      {text:'2',why:'Six alphas take Z from 90 down to 78. Each β⁻ adds 1, and 82 − 78 = 4.'}],
    explain:'Only alpha changes the mass number: 232 − 208 = 24, so 6 α. They take Z down by 12, from 90 to 78. Each β⁻ raises Z by 1, so 82 − 78 = 4 β⁻.'},
  {title:'Back to the same element',q:'A nucleus gives out three particles, one after another. Which sequence leaves an isotope of the original element?',
    options:[{text:'α, then β⁻, then β⁻',correct:true},
      {text:'α, then α, then β⁻',why:'Two alpha particles take away 4 protons; one β⁻ adds back only 1.'},
      {text:'β⁻, then β⁻, then γ',why:'Each β⁻ adds a proton and γ changes neither number, so the proton number ends 2 higher.'},
      {text:'α, then γ, then β⁻',why:'The alpha takes away 2 protons and the β⁻ adds back 1, so the proton number ends 1 lower.'}],
    explain:'An alpha particle takes away 2 protons; each β⁻ turns a neutron into a proton. 2 − 1 − 1 = 0: the same proton number, so the same element, with a nucleon number 4 lower.'},
  {title:'Inside the nucleus',q:'What happens inside the nucleus in β⁺ decay?',
    options:[{text:'A proton changes into a neutron, and a positron and a neutrino are emitted',correct:true},
      {text:'A neutron changes into a proton, and a positron and a neutrino are emitted',why:'Charge would not be conserved: the proton number would go up while a positive particle was emitted.'},
      {text:'A proton changes into a neutron, and a positron and an antineutrino are emitted',why:'β⁺ decay comes with a neutrino ν. The antineutrino '+NUB+' comes with β⁻ decay.'},
      {text:'An electron in the atom changes into a positron',why:'The positron comes from the nucleus: p → n + β⁺ + ν.'}],
    explain:'p → n + β⁺ + ν. The proton number falls by 1 and the nucleon number stays the same.'},
  {title:'Too many neutrons',q:'Tritium, hydrogen-3, has 1 proton and 2 neutrons. Why does it decay by β⁻ emission and not by β⁺ emission?',
    options:[{text:'It has too many neutrons: β⁻ turns a neutron into a proton',correct:true},
      {text:'It has too many protons: β⁻ turns a proton into a neutron',why:'β⁻ decay turns a neutron into a proton. Tritium has more neutrons than protons.'},
      {text:'β⁺ emission would need an electron from outside the nucleus',why:'β⁺ decay turns a proton into a neutron. For tritium that would leave 0 protons and 3 neutrons, even less stable.'},
      {text:'Light nuclei can only emit beta-minus particles',why:'Light nuclei with too many protons, such as carbon-11, emit β⁺.'}],
    explain:'Tritium has more neutrons than protons. β⁻ decay changes a neutron into a proton (n → p + β⁻ + '+NUB+'), making helium-3. β⁺ decay would change its only proton into a neutron.'}
]);

/* ================= 4. RANDOM DECAY ================= */
exploreFrameQ('random','Random decay','Press <b>Play</b> and watch the nuclei decay one by one. Nobody can say which one is next, yet the number left halves every half-life. Reset and play again: the pattern of decays is different, but the curve is almost the same. Try 100 nuclei, then 1600.',
  'animations/random-decay.html',LQ,'Random decay animation: nuclei decaying one by one at random, with the number left plotted against time','random decay');
createSortGame({host:act('random','Sort',IB?'Random, spontaneous or not true?':'Spontaneous, random or not true?','Each card says something about radioactive decay. Is it what random means, what spontaneous means, or is it not true? Drag each card into the right bin.'),
  cats:[{id:'r',label:'Random',color:'--good',soft:'--good-soft'},{id:'s',label:'Spontaneous',color:'--accent',soft:'--accent-soft'},{id:'n',label:'Not true',color:'--bad',soft:'--bad-soft'}],
  items:[
    {id:'r1',cat:'r',text:'We cannot predict which nucleus will decay next'},
    {id:'r2',cat:'r',text:'We cannot know when an individual nucleus will decay'},
    {id:'r3',cat:'r',text:'Each nucleus has a fixed probability of decaying in a given time'},
    {id:'s1',cat:'s',text:'The decay cannot be influenced by any external factors'},
    {id:'s2',cat:'s',text:'Heating the sample does not change its rate of decay'},
    {id:'s3',cat:'s',text:'A chemical reaction with the atoms does not change when they decay'},
    {id:'n1',cat:'n',text:'A nucleus that has not decayed for a long time is more likely to decay next'},
    {id:'n2',cat:'n',text:'Every nucleus has decayed after two half-lives'},
    {id:'n3',cat:'n',text:'Squeezing the sample to high pressure makes it decay faster'}
  ]});
quickCheck('random','What can we predict?',[
  {title:'A known half-life',q:'The half-life of a radioactive isotope is known. Which of these can be predicted?',
    options:[{text:'The fraction of a large sample that will decay in the next second',correct:true},
      {text:'Which nucleus will decay next',why:'That is exactly what random means we cannot know.'},
      {text:'When a particular nucleus will decay',why:'Decay is random: we cannot know when an individual nucleus will decay, only its probability of decaying.'},
      {text:'The exact number of nuclei that will decay in the next second',why:'The count varies at random about an average. We can predict the fraction on average, not the exact number.'}],
    explain:'Decay is random, so we cannot say which nucleus will decay or when. But every nucleus has the same fixed probability of decaying in a given time, so for a large number of nuclei the fraction that decays each second is predictable.'},
  {title:'Repeat the count',q:'Anna counts the decays from a source for 1 minute, three times, and takes the mean. Why does she repeat the count?',
    options:[{text:'Radioactive decay is random, so the count in a fixed time varies',correct:true},
      {text:'To take away the background count',why:'Background is dealt with by measuring it separately and subtracting it. Repeating is because the counts vary at random.'},
      {text:'Because the activity falls during the minute',why:'For a long-lived source the activity is almost constant over a few minutes. The counts still vary, because decay is random.'},
      {text:'Because the GM tube needs to warm up',why:'Decay is random, so the count for a fixed time varies; repeating lets her calculate a mean.'}],
    explain:'Radioactive decay is a random process, so the count for a fixed period varies. Repeating it lets her calculate a mean value. (Counting for longer helps in the same way.)'},
  {title:'Survivors',q:'A nucleus has not decayed during one half-life. What is the probability that it decays during the next half-life?',
    options:[{text:'[[1|2]]',correct:true},
      {text:'1: it is overdue',why:'A nucleus does not age. Its chance of decaying in a given time is the same however long it has survived.'},
      {text:'[[1|4]]',why:'[[1|4]] is the chance that a nucleus decays during the second half-life, judged from the start. This one has already survived the first.'},
      {text:'0: it is one of the stable ones',why:'All the nuclei of the isotope are the same. Surviving tells us nothing about the future.'}],
    explain:'The probability of decay in a given time is fixed and does not depend on how long the nucleus has already existed. In any half-life, a nucleus has a [[1|2]] chance of decaying.'}
]);
pairActs('random',1,2);

/* ================= 5. HALF-LIFE AND BACKGROUND ================= */
exploreFrameQ('halflife','Which isotope?','Pick the isotope for each job: the right radiation and the right half-life. Press <b>Check</b> to watch it work, or go wrong, then choose the reasons that score marks.',
  'animations/isotope-choice.html',LQ+'&show=predict','Which Isotope? game: pick the radioactive isotope for a job, watch it work, then give the reasons','Which Isotope?');
// A count rate against time that levels off at the background, as in IB P3 23 Nov TZ2 Q2 and P2 25 Nov TZ3 Q4(a) (both
// reserved: the kind of question only). B = 20 s⁻¹, corrected count rate 160 s⁻¹ at t = 0, half-life 30 min.
const HL_B=20,HL_C0=160,HL_T=30;
const hlPts=[];for(let t=0;t<=300;t+=3)hlPts.push([t,HL_B+HL_C0*Math.pow(2,-t/HL_T)]);
const hlFig=lineGraph({xMin:0,xMax:300,yMin:0,yMax:200,W:520,H:330,points:hlPts,xTicks:[0,30,60,90,120,150,180,210,240,270,300],yTicks:[0,20,40,60,80,100,120,140,160,180,200],
  xLabel:'time / min',yLabel:'count rate / s⁻¹',label:'Graph of measured count rate against time: it starts at 180 per second and falls, levelling off at 20 per second'}).svg;
calcAct('halflife','Half-life from a graph','The graph shows the count rate measured near a sample of a radioactive isotope. It includes the background count rate.',[
  {q:'Use the graph to find the background count rate.',unit:'s⁻¹',answer:20,tol:2,
    hints:['After many half-lives almost none of the isotope is left. What is still counted?','Read where the curve levels off.'],
    working:'The curve levels off when the isotope has almost all decayed.<br>background count rate = 20 s⁻¹'},
  {q:'Use the graph to find the half-life of the isotope.',unit:'min',answer:30,tol:2.5,
    hints:['Subtract the background first: at t = 0 the count rate from the isotope is 180 − 20.','Halve that, add the background back on, and read the time at that count rate.'],
    working:'at t = 0: count rate from the isotope = 180 − 20 = 160 s⁻¹<br>half of it = 80 s⁻¹<br>measured count rate then = 80 + 20 = 100 s⁻¹<br>read at 100 s⁻¹: t = 30 min<br>half-life = 30 min'}
],hlFig);
// Q1: whole numbers of half-lives: a half-life from a fall, or the time for a fraction to decay.
const hl_q1=rnd=>{
  if(rnd()<0.5){
    const c=calcPick(rnd,[['a sample of rock brought back by a Mars rover','min⁻¹'],['a tracer in a hospital laboratory','min⁻¹'],['a sealed source in a deep-sea probe','s⁻¹'],['a sample in a school laboratory','min⁻¹']]);
    const n=calcPick(rnd,[3,4,5]),T=calcPick(rnd,[2.5,4.0,6.0,8.0]),C=calcPick(rnd,[150,200,240,300]),C0=C*Math.pow(2,n),t=n*T;
    return {q:'The corrected count rate from '+c[0]+' falls from '+calcNum(C0)+' '+c[1]+' to '+calcNum(C)+' '+c[1]+' in '+calcNum(t)+' hours. Calculate the half-life.',unit:'hours',answer:T,
      hints:['How many times do you halve '+calcNum(C0)+' to get '+calcNum(C)+'?','Each halving takes one half-life.'],
      working:wk(['count rate falls from '+calcNum(C0)+' to '+calcNum(C),'time = '+calcNum(t)+' hours'],
        ['[['+calcNum(C0)+'|'+calcNum(C)+']] = '+calcNum(Math.pow(2,n))+' = 2<sup>'+n+'</sup>','number of half-lives = '+n,'half-life = [['+calcNum(t)+' hours|'+n+']]','half-life = '+calcNum(T)+' hours'])};
  }
  const f=calcPick(rnd,[[3,4,2],[7,8,3],[15,16,4]]),c=calcPick(rnd,[['iodine-131',8.0,'days'],['a technetium tracer',6.0,'hours'],['radon-222',3.8,'days'],['a phosphorus isotope',14,'days']]);
  return {q:FR('The half-life of '+c[0]+' is '+calcNum(c[1])+' '+c[2]+'. How long does it take for [['+f[0]+'|'+f[1]+']] of the nuclei in a sample to decay?'),unit:c[2],answer:R3(f[2]*c[1]),
    hints:['If [['+f[0]+'|'+f[1]+']] have decayed, what fraction is left?','Count the halvings to reach that fraction.'],
    working:wk(['decayed = [['+f[0]+'|'+f[1]+']]',TH+' = '+calcNum(c[1])+' '+c[2]],
      ['fraction left = 1 − [['+f[0]+'|'+f[1]+']] = [[1|'+f[1]+']]','[[1|'+f[1]+']] = ([[1|2]])<sup>'+f[2]+'</sup>, so '+f[2]+' half-lives','time = '+f[2]+' × '+calcNum(c[1]),'time = '+c3(f[2]*c[1])+' '+c[2]])};
};
// Q2: with background: the measured count rate after whole half-lives, or the background from two readings a half-life apart.
const hl_q2=rnd=>{
  if(rnd()<0.5){
    const B=calcPick(rnd,[12,16,20,24]),S=calcPick(rnd,[240,320,400,480]),n=calcPick(rnd,[2,3,4]),T=calcPick(rnd,[2.0,5.0,8.0]),R0=S+B,R=R3(S/Math.pow(2,n)+B);
    return {q:'Rohan measures a count rate of '+R0+' s⁻¹ near a source. The background count rate is '+B+' s⁻¹. The half-life of the source is '+calcNum(T)+' hours. What count rate will he measure '+calcNum(n*T)+' hours later?',unit:'s⁻¹',answer:R,
      hints:['Take off the background first: only the count rate from the source halves.','After the halvings, add the background back on: the detector still counts it.'],
      working:wk(['measured = '+R0+' s⁻¹','background = '+B+' s⁻¹','time = '+calcNum(n*T)+' h = '+n+' half-lives'],
        ['from the source = '+R0+' − '+B,'from the source = '+S+' s⁻¹','after '+n+' half-lives = [['+S+'|2<sup>'+n+'</sup>]]','after '+n+' half-lives = '+calcNum(S/Math.pow(2,n))+' s⁻¹','measured = '+calcNum(S/Math.pow(2,n))+' + '+B,'measured = '+calcNum(R)+' s⁻¹'])};
  }
  const B=calcPick(rnd,[10,14,18,24]),S=calcPick(rnd,[120,160,200,240]),R1=S+B,R2=S/2+B;
  return {q:'Mei measures the count rate from a sample as '+R1+' s⁻¹. Exactly one half-life later she measures '+R2+' s⁻¹. Both readings include the background count rate. Calculate the background count rate.',unit:'s⁻¹',answer:B,
    hints:['Call the background B. The count rate from the sample is '+R1+' − B at the start.','One half-life later that has halved: '+R2+' − B = [[1|2]]('+R1+' − B).'],
    working:wk(['first reading = '+R1+' s⁻¹','one half-life later = '+R2+' s⁻¹','B = ?'],
      [R1+' − B = 2('+R2+' − B)',R1+' − B = '+(2*R2)+' − 2B','2B − B = '+(2*R2)+' − '+R1,'B = '+B+' s⁻¹'])};
};
calcAct('halflife','Whole numbers of half-lives','Press New problems for another pair.',[calcFix(hl_q1,61),calcFix(hl_q2,62)]);

/* ================= 6. THE DECAY LAW (IB HL) / THE DECAY EQUATIONS (IAL) ================= */
quickCheck('law',IB?'The decay constant':'Activity and the decay constant',[
  {title:'A straight line',q:'A graph of ln A against t for a radioactive sample is a straight line. What is its gradient?',
    options:[{text:'−λ',correct:true},
      {text:'−'+TH,why:'ln A = ln A₀ − λt has the form y = c + mx with x = t, so the gradient is −λ.'},
      {text:'−[[1|λ]]',why:'ln A = ln A₀ − λt: the gradient is −λ itself.'},
      {text:'ln A₀',why:'ln A₀ is the intercept on the ln A axis, at t = 0.'}],
    explain:'A = A₀e<sup>−λt</sup>, so ln A = ln A₀ − λt. Plotted against t this is a straight line of gradient −λ and intercept ln A₀. Then '+TH+' = [[ln 2|λ]].'},
  {title:'Which is more active?',q:FR('Sample X has half as many nuclei as sample Y, and its half-life is twice as long. What is the ratio [[activity of X|activity of Y]]?'),
    options:[{text:'[[1|4]]',correct:true},
      {text:'[[1|2]]',why:'A = λN. X has half the number of nuclei, and λ = [[ln 2|'+TH+']] is halved too by the longer half-life.'},
      {text:'1',why:'The two changes do not cancel: both make X less active. A = λN.'},
      {text:'4',why:'A longer half-life means a smaller decay constant, so a smaller activity, not a larger one.'}],
    explain:'A = λN with λ = [[ln 2|'+TH+']]. X has [[1|2]] the nuclei and [[1|2]] the decay constant, so [[1|2]] × [[1|2]] = [[1|4]] of the activity.'},
  IB?{title:'Meaning of λ',q:'What does the decay constant λ of a nuclide represent?',
    options:[{text:'The probability of decay of a nucleus per unit time',correct:true},
      {text:'The time for half the nuclei to decay',why:'That is the half-life, '+TH+' = [[ln 2|λ]].'},
      {text:'The number of nuclei that decay per second',why:'That is the activity, A = λN.'},
      {text:'The fraction of the nuclei left after one second',why:'λ is (approximately, for small λt) the fraction that decays in one second, not the fraction left.'}],
    explain:'λ is the probability of decay of a nucleus per unit time (the fraction of the nuclei that decay per second, when λt is small). Its unit is s⁻¹.'}
  :{title:'Nearly constant',q:'Kenji measures the activity of a radium-226 source (half-life 1600 years) every day for a week. Why can he treat its activity as constant?',
    options:[{text:'λ is tiny, so e<sup>−λt</sup> is very close to 1 over a week',correct:true},
      {text:'Its nuclei do not decay until 1600 years have passed',why:'Some nuclei decay every second; that is its activity. The fraction that decays in a week is tiny.'},
      {text:'Radioactive decay is spontaneous',why:'Spontaneous means it cannot be influenced. Why it is nearly constant is how small λt is.'},
      {text:'The background count rate keeps it constant',why:'Background adds to the count; it does not stop the source decaying.'}],
    explain:'λ = [[ln 2|t<sub>½</sub>]] is tiny for a half-life of 1600 years, so in a week λt is about 10⁻⁵ and A = A₀e<sup>−λt</sup> is almost exactly A₀.'}
]);
// Q1: a rearrangement: activity from the number of nuclei and the half-life, or the number of nuclei from the activity.
const LT=[['iodine-131',8.0,'days',86400],['technetium-99m',6.0,'hours',3600],['caesium-137',30,'years',3.15e7],['fluorine-18',110,'minutes',60],['radon-222',3.8,'days',86400]];
const de_q1=rnd=>{
  const c=calcPick(rnd,LT),ts=c[1]*c[3],lam=R4(Math.LN2/ts);
  const tl=TH+' = '+calcNum(c[1])+' '+c[2]+' = '+sci(ts,4)+' s';
  if(rnd()<0.5){
    const Nn=calcPick(rnd,[2.4e18,5.0e19,8.6e16,3.2e20,1.5e17]),A=R3(lam*Nn);
    return {q:'A sample of '+c[0]+' (half-life '+calcNum(c[1])+' '+c[2]+') contains '+sci(Nn,2)+' nuclei. Calculate its activity.',unit:'Bq',answer:A,
      hints:['Put the half-life into seconds, then λ = [[ln 2|'+TH+']].','A = λN.'],
      working:wk([tl,'N = '+sci(Nn,2),'A = ?'],['λ = [[ln 2|'+TH+']]','λ = [[0.693|'+sci(ts,4)+' s]]','λ = '+sci(lam,4)+' s⁻¹','A = λN','A = '+sci(lam,4)+' × '+sci(Nn,2),'A = '+sci(A,3)+' Bq'])};
  }
  const A=calcPick(rnd,[4.0e6,7.4e5,1.2e9,3.7e10,2.5e8]),Nn=R3(A/lam);
  return {q:'A '+c[0]+' source (half-life '+calcNum(c[1])+' '+c[2]+') has an activity of '+sci(A,2)+' Bq. Calculate the number of '+c[0]+' nuclei in the source.',unit:'',answer:Nn,
    hints:['Put the half-life into seconds, then λ = [[ln 2|'+TH+']].','A = λN, so N = [[A|λ]].'],
    working:wk([tl,'A = '+sci(A,2)+' Bq','N = ?'],['λ = [[ln 2|'+TH+']]','λ = [[0.693|'+sci(ts,4)+' s]]','λ = '+sci(lam,4)+' s⁻¹','A = λN',sci(A,2)+' = '+sci(lam,4)+' × N','N = [['+sci(A,2)+'|'+sci(lam,4)+']]','N = '+sci(Nn,3)])};
};
// Q2: harder: the time for an activity to fall to a fraction (A = A₀e^−λt, logs), or the mass of a source from its activity.
const de_q2=rnd=>{
  if(rnd()<0.5){
    const c=calcPick(rnd,[['A strontium-90 source powering a deep-sea beacon',28.8,'years',60],['A cobalt-60 source in a food irradiation plant',5.27,'years',35],['An iridium-192 source for checking welds on a rocket',74,'days',25],['A fluorine-18 tracer for a hospital scan',110,'minutes',15]]);
    const p=c[3],lam=R4(Math.LN2/c[1]),t=R3(Math.log(100/p)/lam);
    return {q:c[0]+' has a half-life of '+calcNum(c[1])+' '+c[2]+'. It must be replaced when its activity has fallen to '+p+'% of its starting value. How long after it was made must it be replaced?',unit:c[2],answer:t,
      hints:['λ = [['+'ln 2|'+TH+']]: keep the time in '+c[2]+', so λ is in '+c[2]+'⁻¹.','A = A₀e<sup>−λt</sup> with [[A|A₀]] = '+calcNum(p/100)+'. Take ln of both sides.'],
      working:wk([TH+' = '+calcNum(c[1])+' '+c[2],'[[A|A₀]] = '+calcNum(p/100),'t = ?'],['λ = [[ln 2|'+TH+']]','λ = [[0.693|'+calcNum(c[1])+']]','λ = '+c4(lam)+' '+c[2]+'⁻¹','A = A₀e<sup>−λt</sup>',calcNum(p/100)+' = e<sup>−'+c4(lam)+'t</sup>','ln '+calcNum(p/100)+' = −'+c4(lam)+'t','t = [[−ln '+calcNum(p/100)+'|'+c4(lam)+']]','t = '+c3(t)+' '+c[2]])};
  }
  const c=calcPick(rnd,[['cobalt-60',5.27,'years',3.15e7,60],['caesium-137',30.0,'years',3.15e7,137],['iodine-131',8.02,'days',86400,131],['strontium-90',28.8,'years',3.15e7,90]]);
  const A=calcPick(rnd,[3.7e9,1.9e10,7.4e8,5.0e11]),ts=c[1]*c[3],lam=R4(Math.LN2/ts),Nn=R4(A/lam);
  if(IB){
    const g=R4(Nn/6.02e23*c[4]),mg=R3(g*1000);
    return {q:HLB+' A sealed '+c[0]+' source (half-life '+calcNum(c[1])+' '+c[2]+', molar mass '+c[4]+' g mol⁻¹) has an activity of '+sci(A,2)+' Bq. Calculate the mass of '+c[0]+' in the source, in mg.',unit:'mg',answer:mg,
      hints:['λ = [[ln 2|'+TH+']] with '+TH+' in seconds; N = [[A|λ]].','Number of moles = [[N|N<sub>A</sub>]] with N<sub>A</sub> = 6.02 × 10²³ mol⁻¹; mass = moles × molar mass.'],
      working:wk([TH+' = '+sci(ts,4)+' s','A = '+sci(A,2)+' Bq','M = '+c[4]+' g mol⁻¹'],['λ = [[ln 2|'+TH+']]','λ = '+sci(lam,4)+' s⁻¹','N = [[A|λ]]','N = [['+sci(A,2)+'|'+sci(lam,4)+']]','N = '+sci(Nn,4),'n = [['+sci(Nn,4)+'|6.02 × 10²³]]','n = '+sci(Nn/6.02e23,4)+' mol','m = '+sci(Nn/6.02e23,4)+' × '+c[4],'m = '+sci(g,3)+' g','m = '+c3(mg)+' mg'])};
  }
  const kg=R4(Nn*c[4]*1.66e-27),mg=R3(kg*1e6);
  return {q:'A sealed '+c[0]+' source (half-life '+calcNum(c[1])+' '+c[2]+') has an activity of '+sci(A,2)+' Bq. Calculate the mass of '+c[0]+' in the source, in mg. The mass of one '+c[0]+' atom is '+c[4]+' u.',unit:'mg',answer:mg,
    hints:['λ = [[ln 2|'+TH+']] with '+TH+' in seconds; N = [[A|λ]].','mass = N × '+c[4]+' × 1.66 × 10⁻²⁷ kg, then 1 kg = 10⁶ mg.'],
    working:wk([TH+' = '+sci(ts,4)+' s','A = '+sci(A,2)+' Bq','mass of an atom = '+c[4]+' u'],['λ = [[ln 2|'+TH+']]','λ = '+sci(lam,4)+' s⁻¹','A = λN','N = [['+sci(A,2)+'|'+sci(lam,4)+']]','N = '+sci(Nn,4),'m = '+sci(Nn,4)+' × '+c[4]+' × 1.66 × 10⁻²⁷','m = '+sci(kg,3)+' kg','m = '+c3(mg)+' mg'])};
};
calcAct('law',IB?HLB+' The decay law':'The decay equations',IB?'HL only. Give answers to 3 significant figures. Press New problems for another pair.':'Give answers to 3 significant figures. Press New problems for another pair.',[calcFix(de_q1,71),calcFix(de_q2,72)]);
pairActs('law',0,1);

/* ================= 7. EXAM ================= */
// One original structured question for each level (not from a paper): an americium-241 power source on a deep-space
// probe. t½ = 432 years, 1 year = 3.15 × 10⁷ s: λ = 5.09 × 10⁻¹¹ s⁻¹. 2.0 kg: N = 5.00 × 10²⁴ (IAL, 241 u;
// IB, 241 g mol⁻¹ gives 4.996 × 10²⁴), A = 2.55 × 10¹⁴ Bq (IB 2.54 × 10¹⁴ Bq); 5.5 MeV per decay: P = 224 W; after 20 years,
// λt = 0.0321, P = 217 W. IB SL: 1296 years is 3 half-lives, [[1|8]] left.
if(IB){
  explainAct('exam','A power source for a deep-space probe','A deep-space probe is heated by a source containing 2.0 kg of americium-241, an alpha emitter with a half-life of 432 years. Each decay releases 5.5 MeV. Take 1 year = 3.15 × 10⁷ s. Write your answer to each part, then open the model answer.',[
    {n:'(a)',q:'Americium-241 (Z = 95) decays to neptunium (Np) by alpha emission. Write the decay equation.',m:2,a:[N(241,95,'Am')+' → '+N(237,93,'Np')+' + '+N(4,2,'α'),'nucleon numbers 241 = 237 + 4 and proton numbers 95 = 93 + 2 (charge and nucleon number conserved)']},
    {n:'(b)',q:'The source is inside a thin metal case. Explain why the alpha particles are not a hazard to the probe’s instruments.',m:2,a:['alpha particles have a very short range / low penetration','they are absorbed by the case (they are strongly '+IZ+' and lose their energy quickly)']},
    {n:'(c)',q:'Radioactive decay is random and spontaneous. State what is meant by random and by spontaneous.',m:2,a:['random: it cannot be predicted which nucleus will decay (or when a nucleus will decay)','spontaneous: the decay cannot be influenced/modified in any way (by external conditions)']},
    {n:'(d)',q:'Calculate the fraction of the americium-241 that is left after 1296 years.',m:2,a:['1296 years = 3 half-lives','fraction left = ([[1|2]])³ = [[1|8]]']},
    {n:'(e)',q:HLB+' Show that the decay constant of americium-241 is about 5 × 10⁻¹¹ s⁻¹.',m:2,a:['λ = [[ln 2|'+TH+']] = [[0.693|432 × 3.15 × 10⁷ s]]','λ = 5.09 × 10⁻¹¹ s⁻¹']},
    {n:'(f)',q:HLB+' The molar mass of americium-241 is 241 g mol⁻¹. Calculate the initial activity of the source.',m:3,a:['N = [[2000|241]] × 6.02 × 10²³ = 5.00 × 10²⁴','A = λN = 5.09 × 10⁻¹¹ × 5.00 × 10²⁴','A = 2.54 × 10¹⁴ Bq']},
    {n:'(g)',q:HLB+' The probe needs at least 200 W. Determine whether the source still supplies it 20 years after launch.',m:3,a:['P₀ = A × E = 2.54 × 10¹⁴ × 5.5 × 10⁶ × 1.60 × 10⁻¹⁹ = 224 W','P = P₀e<sup>−λt</sup> = 224 × e<sup>−5.09 × 10⁻¹¹ × 20 × 3.15 × 10⁷</sup> = 217 W','217 W > 200 W, so yes']}
  ]);
}else{
  explainAct('exam','A power source for a deep-space probe','A deep-space probe is heated by a source containing 2.0 kg of americium-241, an alpha emitter with a half-life of 432 years. Each decay releases 5.5 MeV. Take 1 year = 3.15 × 10⁷ s. Write your answer to each part, then open the model answer.',[
    {n:'(a)',q:'Complete the nuclear equation for the alpha decay of americium-241: '+N(241,95,'Am')+' → Np + α',m:2,a:['Top line correct: 241 → 237 + 4','Bottom line correct: 95 → 93 + 2, so '+N(241,95,'Am')+' → '+N(237,93,'Np')+' + '+N(4,2,'α')]},
    {n:'(b)',q:'The source is inside a thin metal case. Explain why the alpha particles are not a hazard to the probe’s instruments.',m:2,a:['alpha particles are strongly ionising (and lose energy quickly)','so they have a short range and are absorbed by the case']},
    {n:'(c)',q:'Radioactive decay is spontaneous and random. State what is meant by spontaneous and by random.',m:2,a:['spontaneous: the decay cannot be influenced by any (external) factors','random: we cannot identify which nucleus will be the next to decay, or when an individual nucleus will decay']},
    {n:'(d)',q:'Show that the decay constant of americium-241 is about 5 × 10⁻¹¹ s⁻¹.',m:2,a:['use of λ = [[ln 2|t<sub>½</sub>]] with t<sub>½</sub> in seconds: λ = [[0.693|432 × 3.15 × 10⁷ s]]','λ = 5.09 × 10⁻¹¹ s⁻¹']},
    {n:'(e)',q:'The mass of an americium-241 atom is 241 u. Calculate the initial activity of the source.',m:3,a:['N = [[2.0 kg|241 × 1.66 × 10⁻²⁷ kg]] = 5.00 × 10²⁴','use of A = λN: A = 5.09 × 10⁻¹¹ s⁻¹ × 5.00 × 10²⁴','A = 2.55 × 10¹⁴ Bq']},
    {n:'(f)',q:'Calculate the power produced by the source when the probe is launched.',m:3,a:['energy per decay = 5.5 × 10⁶ eV × 1.60 × 10⁻¹⁹ J eV⁻¹ = 8.8 × 10⁻¹³ J','P = activity × energy per decay = 2.55 × 10¹⁴ s⁻¹ × 8.8 × 10⁻¹³ J','P = 224 W (220 W)']},
    {n:'(g)',q:'The probe needs at least 200 W. Deduce whether the source can still supply this 20 years after launch.',m:3,a:['use of A = A₀e<sup>−λt</sup> (P is proportional to A): λt = 5.09 × 10⁻¹¹ × 20 × 3.15 × 10⁷ = 0.0321','P = 224 W × e<sup>−0.0321</sup> = 217 W','217 W > 200 W, so it can']}
  ]);
}

/* ================= 8. SUM UP ================= */
{
  wordBox('sumup','Alpha, beta and gamma',['Alpha particles are the most strongly ',['a1',IZ],' and are stopped by a sheet of ',['a2','paper'],'. Gamma rays are the most ',['a3','penetrating'],
    '. Every count rate must be corrected by subtracting the ',['a4','background'],' count rate.'],['aluminium','dangerous',IB?'radioactive':'random']);
  wordBox('sumup','Random decay and half-life',[IB?'Radioactive decay is random: it cannot be predicted ':'Radioactive decay is random: we cannot identify ',['b1','which'],' nucleus will decay next. It is spontaneous: it cannot be ',['b2','influenced'],
    ' by external factors. After three half-lives, ',['b3','one eighth'],' of the nuclei are left.'],['when','one third','measured']);
  if(IB)wordBox('sumup','The decay law (HL)',['The decay constant is the ',['c1','probability'],' of decay of a nucleus per unit time. The activity A = λN, so a sample with more nuclei is ',['c2','more'],
    ' active. A graph of ln A against t is a straight line with gradient ',['c3','−λ'],'.'],['less','−'+TH.replace(/<[^>]+>/g,''),'time']);
  else wordBox('sumup','The decay equations',['Activity is the rate of ',['c1','decay'],' of the nuclei: A = λN. The decay constant and the half-life are linked by λt½ = ln 2, so a long half-life means a ',['c2','small'],
    ' decay constant. A graph of ln A against t is a straight line with gradient ',['c3','−λ'],'.'],['large','−t½','count']);
  pairFirstTwo('sumup');
}
