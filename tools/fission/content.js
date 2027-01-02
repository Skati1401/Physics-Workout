/* ================= Fission (IB E.4, TODO 6x) and Binding Energy, Fission and Fusion (IAL 133 to 136, TODO 6i) =================
   One source, two pages: tools/fission/page.html + content.js are built by tools/fission/build.py into fission.html (IB E.4,
   LV 'ib') and fission-and-fusion-ial.html (IAL 133 to 136, LV 'ial'). Edit the source, never the built pages.
   The twin (Alex's 6x note: "decide in the chat"; 13 Dec 2026): the two pages share the binding energy
   frame, the energy-from-the-curve and power-station Calculations and the reactor and fission MCQs where both courses ask
   them. IB adds reactor parts, specific energy and balancing fission equations (E.4); IAL adds ΔE = c²Δm in joules, the
   atomic mass unit, mass deficit and binding energy, and fusion (133, 134, 136). IB E.3's binding energy half has no workout
   of its own: the binding-energy frame's Questions cover it on the IB page. IB fusion is E.5 (6g), not here.
   Format (tools/handoffs/ial-workouts.md, Alex 6 Dec 2026): a tab per framed animation, Calculations (one question on screen
   per equation, Next question cycles the two kinds), then three multiple-choice tabs. No Warm Up, Sum Up, Exam or small activities.
   Frames: animations/chain-reaction.html (IB only since 18r, 22 Dec 2026: 135 has fission only through the binding energy curve, so
   the IAL Chain Reaction tab went; Explore only, the optional IB rounds of TODO 4v are not built), binding-energy.html (Questions, ?show=predict switch inside), fusion-and-stars.html?show=box (IAL).
   Which three MC kinds, counted in the indexes. IB Physics Question Index, E.4 MCs (45): Recall and definitions 31 (moderator
   about 20, control rods, generator, power plant statements), Pick the correct row 4 + What happens when 2 (both tables),
   Calculate 2 + Ratio 2, Which statement 2, I/II/III 1, Choose the diagram 1. So IB gets Explain, Which Row? and Ratio.
   IAL Past Paper Index, 133 to 136 MCs (32): binding energy curve statements and readings 17 (135, 133;135), fusion conditions 7
   (136), binding energy definition and calculations 8. So IAL gets Explain, Which Row? and Read the Graph.
   Question kinds modelled on (scenario, numbers and wording changed; nothing copied; reserved papers for the kind only):
   IB Explain: P1 HL 17 May TZ2 Q23, 18 May TZ2 Q23, 19 Nov Q24, 13 May TZ1 Q35, P1A 25 May TZ2 Q39 (moderator); P1 HL 24 May TZ1
   Q24, 18 Nov Q23 (control rods); P1 HL 11 May TZ1 Q34, 20 Nov Q25 (generator); P1A 26 May TZ2 Q37, TZ3 Q39 (power plant
   statements); P1 HL 07 Nov Q39 (binding energies in a fission). Which Row?: P1 HL 18 May TZ1 Q23 (moderator and control
   atoms); P1 SL 19 May TZ2 Q28 (a neutron after the moderator); P1A 25 May TZ1 Q24 (neutrons lost for a steady reaction);
   P1 HL 11 Nov Q27 (a product's nucleon and proton numbers). Ratio: P1A 25 May TZ2 Q22 (energy per unit mass, fusion and
   fission); P2 20 Nov Q6(b) (fuel per day, specific energy against a fossil fuel).
   IAL Explain: WPH05 Jan 2019 Q3, WPH15 Jun 2026 A Q1 (binding energy); 6PH05 Jan 2011 Q1, WPH15 Jun 2026 Q1 (fission: mass
   decreases); 6PH05 Jan 2013 Q3 (not necessary for fusion); WPH05 Jun 2019 Q1 (fusion on Earth); WPH15 Jan 2023 Q3 (iron-56).
   Which Row?: 9PH0/02 Jun 2019 Q3, WPH15 Jun 2025 Q3 (binding energy per nucleon in fission and fusion); WPH15 Jun 2022 Q5,
   Oct 2023 Q1 (density and temperature in a core); 6PH05 Jan 2012 Q7 (free neutrons after fission).
   Read the Graph: WPH15 Oct 2021 Q7 (energy to split helium-4); Jan 2025 Q4 (least to most stable); Jan 2024 Q19(b) (energy
   from the curve); Oct 2020 Q2, Jan 2022 Q10 (a conclusion from the curve).
   Calculations: IB P2 HL 10 Nov B3(a), 06 May TZ2 B4(a) (energy from masses), 09 Nov B2(b)(i), 11 May TZ1 B2 Pt2(b)(ii), 15 May
   TZ2 2(b)(ii) (energy from binding energy per nucleon), 14 Nov 3(b), 10 Nov B3(c), 26 May TZ2 9(e)(i) (fuel and power), 20 Nov
   6(b) (specific energy), 15 May TZ1 6(f), 09 Nov B2(b)(ii), P1A 25 Nov TZ1 Q24 (neutrons in an equation); IAL 6PH05 Jan 2013
   Q18(b), WPH15 Jan 2023 Q6 (ΔE = c²Δm), Oct 2024 Q21(a), Jan 2025 Q21(b) (binding energy), Jun 2023 Q17(c), Jan 2024 Q19(b)
   (from the curve), 6PH05 Jun 2011 Q17(a)(iii) (fission rate for a power output), WPH05 Jan 2014 Q18(b)(ii), Jan 2017 Q15(b)(ii)
   (masses in MeV/c²), WPH15 Jun 2024 Q19(a) (fusions each second).
   Model answers and feedback in the mark schemes' words: moderator "slows down neutrons (reduces their kinetic energy) so that
   they can be absorbed by / cause fission of uranium-235"; control rods "absorb neutrons, to control the rate of fission";
   heat exchanger "transfers thermal energy from the coolant to water, making steam"; binding energy "the energy needed to
   separate a nucleus into its (individual / separate) nucleons" (not "the energy holding the nucleons together").
   IB: 1 u = 931.5 MeV c⁻² = 1.661 × 10⁻²⁷ kg. IAL: 1 u = 1.66 × 10⁻²⁷ kg, e = 1.60 × 10⁻¹⁹ C, ΔE = c²Δm. */
const LV='%%LV%%',IB=LV==='ib';
const LQ='level='+LV;
const R3=x=>+(+x).toPrecision(3),R4=x=>+(+x).toPrecision(4);
const c3=x=>{const t=(+x).toPrecision(3);return /e/.test(t)?calcNum(R3(x)):t.replace('-','\u2212');},c4=x=>calcNum(R4(x));
const wk=(g,st)=>g.join('<br>')+'||'+st.join('<br>');
const SUP={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
// sci(x, sf): 2.40 × 10¹⁸ for a number in a question or working
const sci=(x,sf)=>{if(x===0)return '0';const p=(+x).toExponential((sf||3)-1).split('e'),e=+p[1];return e===0?p[0]:p[0]+' × 10'+String(e).split('').map(c=>SUP[c]).join('');};
// a nuclide written with its mass number over its atomic number
function N(A,Z,X){return '<span class="nuc" aria-label="'+X+', mass number '+A+', atomic number '+Z+'"><span class="nuc-n" aria-hidden="true"><span>'+(typeof A==='number'?calcNum(A):A)+'</span><span>'+calcNum(Z)+'</span></span><span aria-hidden="true">'+X+'</span></span>';}
const NEU=x=>(x>1?x:'')+N(1,0,'n');
// Which Row?: a header row above the options; each option is one row of the table, so shuffling keeps it a table
const rowQ=o=>{const n=o.cols.length,row=c=>'<span class="row-opt" style="--nc:'+n+'">'+c.map(x=>'<span>'+x+'</span>').join('')+'</span>';
  return {title:o.title,ctx:o.ctx,q:o.q,pre:'<div class="row-head" style="--nc:'+n+'" aria-hidden="true">'+o.cols.map(x=>'<span>'+x+'</span>').join('')+'</div>',
    options:o.rows.map(r=>({text:row(r.c),correct:r.ok,why:r.why})),explain:o.explain};};

/* ---- masses (atomic masses from the same table as animations/binding-energy.html, AME; nuclear mass = atomic mass less
   Z electrons, to 6 decimal places, so every sum can be checked by hand) ---- */
const ME=0.00054858,MNU=1.008665,MPR=1.007276;
const NU={U235:[235,92,'U',235.043930,'uranium-235'],Pu239:[239,94,'Pu',239.052163,'plutonium-239'],
  Ba141:[141,56,'Ba',140.914411,'barium-141'],Kr92:[92,36,'Kr',91.926156,'krypton-92'],Xe140:[140,54,'Xe',139.921640,'xenon-140'],
  Sr94:[94,38,'Sr',93.915360,'strontium-94'],Cs140:[140,55,'Cs',139.917283,'caesium-140'],Rb93:[93,37,'Rb',92.922039,'rubidium-93'],
  Xe134:[134,54,'Xe',133.905394,'xenon-134'],Zr103:[103,40,'Zr',102.926597,'zirconium-103'],
  He4:[4,2,'He',4.002603,'helium-4'],Fe56:[56,26,'Fe',55.934936,'iron-56'],Zr90:[90,40,'Zr',89.904698,'zirconium-90'],
  Pb208:[208,82,'Pb',207.976652,'lead-208'],U238:[238,92,'U',238.050788,'uranium-238'],O16:[16,8,'O',15.994915,'oxygen-16']};
const nm=k=>+(NU[k][3]-NU[k][1]*ME).toFixed(6);
const nucOf=k=>N(NU[k][0],NU[k][1],NU[k][2]);
// fissions: target, products, neutrons out
const FIS=[['U235',['Ba141','Kr92'],3],['U235',['Xe140','Sr94'],2],['U235',['Cs140','Rb93'],3],['Pu239',['Xe134','Zr103'],3]];
const fisEq=f=>N(1,0,'n')+' + '+nucOf(f[0])+' → '+f[1].map(nucOf).join(' + ')+' + '+NEU(f[2]);
const u6=x=>(+x).toFixed(6);

/* ================= 1. ANIMATION TABS ================= */
if(IB)exploreFrameQ('chain','Chain reactions in a reactor','Choose the fuel and the moderator, set the control rods and press <b>Play</b>. Each fission gives out two or three fast neutrons; the moderator slows them down so that they are more likely to cause another fission, and the control rods absorb some of them. The graph shows the number of fissions in each generation. Find the rod setting that keeps the chain steady (critical), then pull the rods out or take the moderator away and watch what happens.',
  'animations/chain-reaction.html',LQ,'Chain reaction animation: neutrons from each fission cause more fissions in a reactor core with a moderator and control rods','chain reaction');
exploreFrameQ('binding',IB?'Energy from fission':'Binding energy, fission and fusion',
  IB?'Press <b>Play</b> and watch uranium-235 split: the two products move up the binding energy per nucleon curve, and the mass meter shows the mass lost as energy is released. Try the other two reactions, then switch <b>Show</b> to <b>One nucleus</b> and pull a nucleus apart to see its mass defect and binding energy. Then switch to <b>Questions</b>: find the most stable nucleus, read energies off the curve and calculate the energy released from the masses.'
    :'Drag the marker along the curve and press <b>Pull apart</b>: the separate nucleons have more mass than the nucleus, and that mass deficit is its binding energy. Then switch <b>Show</b> to <b>Fission</b> and <b>Fusion</b> and watch the products move up the curve. Then switch to <b>Questions</b>: find the most stable nucleus, sketch the curve, and calculate binding energies and the energy released from the masses and from the curve.',
  'animations/binding-energy.html',LQ+(IB?'&view=fis':''),'Binding energy animation: the binding energy per nucleon curve beside the nuclei, with fission and fusion moving the products up the curve and a meter showing the mass lost','binding energy');
if(!IB){
  exploreFrameQ('fusion','Fusion in a hot, dense gas','Set the temperature and the density and press <b>Play</b>. Nuclei are positive, so they repel: only those moving fast enough get close enough to fuse. Compare 5, 15 and 30 million K, then fewer nuclei at the same temperature, and watch the close-up of the nearest collision. Then switch to <b>Questions</b> to predict each run and give the conditions for fusion in the mark schemes’ words.',
    'animations/fusion-and-stars.html',LQ+'&show=box','Fusion animation: nuclei in a hot gas repel, and only the fastest get close enough to fuse','fusion');
}

/* ================= 2. CALCULATIONS: every equation, two generated questions each, one on screen ================= */
// Energy from the change in mass. IB: masses in u, 931.5 MeV; then the mass lost in kg from E = mc².
// IAL: ΔE = c²Δm in joules (u to kg); then the decrease in mass in kg for a decay of a given energy in MeV.
const DT=[['H-2',2.014102],['H-3',3.016049],['He-4',4.002603]];
const em_a=rnd=>{
  const f=calcPick(rnd,FIS),t=f[0],p=f[1],n=f[2];
  const before=+(nm(t)+MNU).toFixed(6),after=+(nm(p[0])+nm(p[1])+n*MNU).toFixed(6),dm=+(before-after).toFixed(6);
  const data=['m('+NU[t][4]+') = '+u6(nm(t))+' u','m('+NU[p[0]][4]+') = '+u6(nm(p[0]))+' u','m('+NU[p[1]][4]+') = '+u6(nm(p[1]))+' u','m(neutron) = '+u6(MNU)+' u'];
  const sums=['before = '+u6(nm(t))+' + '+u6(MNU),'before = '+u6(before)+' u','after = '+u6(nm(p[0]))+' + '+u6(nm(p[1]))+' + '+n+' × '+u6(MNU),'after = '+u6(after)+' u','Δm = '+u6(before)+' − '+u6(after),'Δm = '+u6(dm)+' u'];
  const q='A neutron induces the fission of '+NU[t][4]+':<br>'+fisEq(f)+'<br>The nuclear masses are '+data.slice(0,3).map(x=>x.replace(/^m\(([^)]+)\) = /,'$1 ')).join(', ')+'. The mass of a neutron is '+u6(MNU)+' u. ';
  if(IB){const E=R3(dm*931.5);
    return {q:q+'Calculate the energy released, in MeV.',unit:'MeV',answer:E,
      hints:['Add up the masses before (nucleus + neutron) and after (two nuclei + '+n+' neutrons).','Energy released = Δm × 931.5 MeV.'],
      working:wk(data,sums.concat(['E = '+u6(dm)+' × 931.5','E = '+c3(E)+' MeV']))};}
  const kg=dm*1.66e-27,E=R3(kg*9e16);
  return {q:q+'Calculate the energy released, in J.',unit:'J',answer:E,
    hints:['Add up the masses before (nucleus + neutron) and after (two nuclei + '+n+' neutrons).','Change Δm into kg (× 1.66 × 10⁻²⁷), then ΔE = c²Δm.'],
    working:wk(data,sums.concat(['Δm = '+u6(dm)+' × 1.66 × 10⁻²⁷','Δm = '+sci(kg,4)+' kg','ΔE = c²Δm','ΔE = (3.00 × 10⁸)² × '+sci(kg,4),'ΔE = '+sci(E,3)+' J']))};
};
const em_b=rnd=>{
  if(IB){
    const c=calcPick(rnd,[['a reactor','uranium-235',200],['a research reactor','uranium-235',185],['a reactor on a space probe','plutonium-239',210],['a submarine reactor','uranium-235',195]]);
    const EJ=c[2]*1.60e-13,m=R3(EJ/9e16);
    return {q:'In '+c[0]+', the fission of one '+c[1]+' nucleus releases '+c[2]+' MeV on average. Calculate the mass converted into energy in one fission, in kg.',unit:'kg',answer:m,
      hints:['Change the energy into joules: 1 MeV = 1.60 × 10⁻¹³ J.','E = mc², so m = [[E|c²]].'],
      working:wk(['E = '+c[2]+' MeV','c = 3.00 × 10⁸ m s⁻¹'],['E = '+c[2]+' × 1.60 × 10⁻¹³','E = '+sci(EJ,3)+' J','E = mc²',sci(EJ,3)+' = m × (3.00 × 10⁸)²','m = [['+sci(EJ,3)+'|9.00 × 10¹⁶]]','m = '+sci(m,3)+' kg'])};
  }
  const c=calcPick(rnd,[['polonium-210','alpha',5.41],['radium-226','alpha',4.87],['americium-241','alpha',5.64],['thorium-228','alpha',5.52],['caesium-137','beta',1.18]]);
  const EJ=c[2]*1.60e-13,m=R3(EJ/9e16);
  return {q:'The '+c[1]+' decay of one '+c[0]+' nucleus releases '+c[2]+' MeV. Calculate the decrease in mass, in kg.',unit:'kg',answer:m,
    hints:['Change MeV into J: × 10⁶ × 1.60 × 10⁻¹⁹.','ΔE = c²Δm, so Δm = [[ΔE|c²]].'],
    working:wk(['ΔE = '+c[2]+' MeV','c = 3.00 × 10⁸ m s⁻¹'],['ΔE = '+c[2]+' × 10⁶ × 1.60 × 10⁻¹⁹','ΔE = '+sci(EJ,3)+' J','ΔE = c²Δm',sci(EJ,3)+' = (3.00 × 10⁸)² × Δm','Δm = [['+sci(EJ,3)+'|9.00 × 10¹⁶]]','Δm = '+sci(m,3)+' kg'])};
};

// IAL: mass deficit and binding energy. Q1: the binding energy in J from the nuclear mass. Q2: binding energy per nucleon in MeV.
const BN=['He4','O16','Fe56','Zr90','Pb208','U238'];
const be_a=rnd=>{
  const k=calcPick(rnd,BN),A=NU[k][0],Z=NU[k][1],Nn=A-Z,m=nm(k),parts=+(Z*MPR+Nn*MNU).toFixed(6),dm=+(parts-m).toFixed(6),kg=dm*1.66e-27,E=R3(kg*9e16);
  return {q:'The mass of a '+NU[k][4]+' nucleus ('+N(A,Z,NU[k][2])+') is '+u6(m)+' u. The mass of a proton is '+u6(MPR)+' u and the mass of a neutron is '+u6(MNU)+' u. Calculate the binding energy of the nucleus, in J.',unit:'J',answer:E,
    hints:['Find the total mass of '+Z+' separate protons and '+Nn+' separate neutrons.','Mass deficit = nucleons − nucleus. Change it into kg, then ΔE = c²Δm.'],
    working:wk(['protons = '+Z,'neutrons = '+A+' − '+Z+' = '+Nn,'nucleus = '+u6(m)+' u'],['nucleons = '+Z+' × '+u6(MPR)+' + '+Nn+' × '+u6(MNU),'nucleons = '+u6(parts)+' u','Δm = '+u6(parts)+' − '+u6(m),'Δm = '+u6(dm)+' u','Δm = '+u6(dm)+' × 1.66 × 10⁻²⁷','Δm = '+sci(kg,4)+' kg','ΔE = c²Δm','ΔE = (3.00 × 10⁸)² × '+sci(kg,4),'ΔE = '+sci(E,3)+' J'])};
};
const be_b=rnd=>{
  const c=calcPick(rnd,[['uranium-241',241,2.94e-10],['americium-241',241,2.91e-10],['promethium-145',145,1.92e-10],['iron-56',56,7.88e-11],['tin-120',120,1.63e-10]]);
  const MeV=c[2]/1.60e-13,per=R3(MeV/c[1]);
  return {q:'The binding energy of a '+c[0]+' nucleus is '+sci(c[2],3)+' J. Calculate its binding energy per nucleon, in MeV.',unit:'MeV',answer:per,
    hints:['Change J into MeV: divide by 1.60 × 10⁻¹³ (1 MeV = 10⁶ × 1.60 × 10⁻¹⁹ J).','Then divide by the number of nucleons, '+c[1]+'.'],
    working:wk(['binding energy = '+sci(c[2],3)+' J','nucleons = '+c[1]],['binding energy = [['+sci(c[2],3)+'|1.60 × 10⁻¹³]]','binding energy = '+c4(MeV)+' MeV','per nucleon = [['+c4(MeV)+'|'+c[1]+']]','per nucleon = '+c3(per)+' MeV'])};
};

// Both: energy from the binding energy per nucleon. Q1: the energy released in a fission. Q2: IB the binding energy per
// nucleon of one product (rearranging); IAL the energy released in a fusion.
const BEA={U235:7.59,Pu239:7.56,Ba141:8.33,Kr92:8.51,Xe140:8.29,Sr94:8.59,Cs140:8.32,Rb93:8.54,Xe134:8.41,Zr103:8.55};
const bc_a=rnd=>{
  const f=calcPick(rnd,FIS.slice(0,3)),t=f[0],p=f[1],A=k=>NU[k][0];
  const bt=A(t)*BEA[t],b1=A(p[0])*BEA[p[0]],b2=A(p[1])*BEA[p[1]],E=R3(b1+b2-bt);
  const L=k=>NU[k][4]+' '+BEA[k].toFixed(2)+' MeV';
  return {q:'A neutron induces the fission of uranium-235:<br>'+fisEq(f)+'<br>The binding energies per nucleon are: '+L(t)+', '+L(p[0])+', '+L(p[1])+'. Calculate the energy released, in MeV.',unit:'MeV',answer:E,
    hints:['Total binding energy = nucleons × binding energy per nucleon, for each nucleus.','Free neutrons have no binding energy. Energy released = binding energy after − binding energy before.'],
    working:wk(['A = '+A(t)+', '+A(p[0])+', '+A(p[1])],['before = '+A(t)+' × '+BEA[t].toFixed(2),'before = '+calcNum(+bt.toFixed(2))+' MeV','after = '+A(p[0])+' × '+BEA[p[0]].toFixed(2)+' + '+A(p[1])+' × '+BEA[p[1]].toFixed(2),'after = '+calcNum(+(b1+b2).toFixed(2))+' MeV','released = '+calcNum(+(b1+b2).toFixed(2))+' − '+calcNum(+bt.toFixed(2)),'released = '+c3(E)+' MeV'])};
};
const FU=[['two hydrogen-2 nuclei fuse to make helium-3 and a neutron',[['hydrogen-2',2,1.11],['hydrogen-2',2,1.11]],[['helium-3',3,2.57]],N(2,1,'H')+' + '+N(2,1,'H')+' → '+N(3,2,'He')+' + '+N(1,0,'n')],
  ['hydrogen-2 and hydrogen-3 fuse to make helium-4 and a neutron',[['hydrogen-2',2,1.11],['hydrogen-3',3,2.83]],[['helium-4',4,7.07]],N(2,1,'H')+' + '+N(3,1,'H')+' → '+N(4,2,'He')+' + '+N(1,0,'n')],
  ['helium-3 and hydrogen-2 fuse to make helium-4 and a proton',[['helium-3',3,2.57],['hydrogen-2',2,1.11]],[['helium-4',4,7.07]],N(3,2,'He')+' + '+N(2,1,'H')+' → '+N(4,2,'He')+' + '+N(1,1,'p')]];
const bc_b=rnd=>{
  if(IB){
    const f=calcPick(rnd,FIS.slice(0,3)),t=f[0],p=f[1],A=k=>NU[k][0],Q=calcPick(rnd,[180,185,175]);
    const bt=A(t)*BEA[t],b1=A(p[0])*BEA[p[0]],b2=R4(bt+Q-b1),b=R3(b2/A(p[1]));
    return {q:'A neutron induces the fission of uranium-235:<br>'+fisEq(f)+'<br>The energy released is '+Q+' MeV. The binding energy per nucleon of uranium-235 is '+BEA[t].toFixed(2)+' MeV and of '+NU[p[0]][4]+' is '+BEA[p[0]].toFixed(2)+' MeV. Calculate the binding energy per nucleon of '+NU[p[1]][4]+'.',unit:'MeV',answer:b,
      hints:['Energy released = binding energy after − binding energy before.','Free neutrons have no binding energy. Find the total binding energy of '+NU[p[1]][4]+', then divide by '+A(p[1])+'.'],
      working:wk(['released = '+Q+' MeV','A = '+A(t)+', '+A(p[0])+', '+A(p[1])],['released = after − before',Q+' = '+A(p[0])+' × '+BEA[p[0]].toFixed(2)+' + '+A(p[1])+'b − '+A(t)+' × '+BEA[t].toFixed(2),Q+' = '+calcNum(+b1.toFixed(2))+' + '+A(p[1])+'b − '+calcNum(+bt.toFixed(2)),A(p[1])+'b = '+Q+' + '+calcNum(+bt.toFixed(2))+' − '+calcNum(+b1.toFixed(2)),A(p[1])+'b = '+c4(b2)+' MeV','b = [['+c4(b2)+'|'+A(p[1])+']]','b = '+c3(b)+' MeV'])};
  }
  const f=calcPick(rnd,FU),tot=a=>a.reduce((s,x)=>s+x[1]*x[2],0),bin=tot(f[1]),bout=tot(f[2]),E=R3(bout-bin);
  const names=f[1].concat(f[2]).filter((x,i,a)=>a.findIndex(y=>y[0]===x[0])===i);
  return {q:'In a fusion reactor, '+f[0]+':<br>'+f[3]+'<br>The binding energies per nucleon are: '+names.map(x=>x[0]+' '+x[2].toFixed(2)+' MeV').join(', ')+'. Calculate the energy released, in MeV.',unit:'MeV',answer:E,
    hints:['Total binding energy = nucleons × binding energy per nucleon, for each nucleus.','A free neutron or proton has no binding energy. Energy released = after − before.'],
    working:wk(names.map(x=>x[0]+': A = '+x[1]),['before = '+f[1].map(x=>x[1]+' × '+x[2].toFixed(2)).join(' + '),'before = '+calcNum(+bin.toFixed(2))+' MeV','after = '+f[2].map(x=>x[1]+' × '+x[2].toFixed(2)).join(' + '),'after = '+calcNum(+bout.toFixed(2))+' MeV','released = '+calcNum(+bout.toFixed(2))+' − '+calcNum(+bin.toFixed(2)),'released = '+c3(E)+' MeV'])};
};

// Both: a nuclear power station. Q1: fissions each second from the electrical output, efficiency and energy per fission.
// Q2: the mass of uranium-235 used each day.
const PS=[['A nuclear power station',600,32,200],['A reactor powering a Mars base',2.5,25,190],['A nuclear submarine’s reactor',150,30,200],['A large nuclear power station',1200,36,195],['A reactor on a deep-space probe',0.8,20,185]];
const pwr=x=>x<1?calcNum(x*1000)+' kW':calcNum(x)+' MW';
const ps_a=rnd=>{
  const c=calcPick(rnd,PS),Pin=c[1]*1e6/(c[2]/100),EJ=c[3]*1.60e-13,n=R3(Pin/EJ);
  return {q:c[0]+' has a useful (electrical) output of '+pwr(c[1])+' and an efficiency of '+c[2]+'%. Each fission of uranium-235 releases '+c[3]+' MeV. Calculate the number of fissions each second.',unit:'s⁻¹',answer:n,
    hints:['Efficiency = [[useful power out|power in]]: find the power released by fission in the core.','Change '+c[3]+' MeV into J (1 MeV = 1.60 × 10⁻¹³ J), then fissions each second = [[power in|energy per fission]].'],
    working:wk(['P<sub>out</sub> = '+sci(c[1]*1e6,3)+' W','efficiency = '+(c[2]/100),'E = '+c[3]+' MeV'],['efficiency = [[P<sub>out</sub>|P<sub>in</sub>]]',(c[2]/100)+' = [['+sci(c[1]*1e6,3)+'|P<sub>in</sub>]]','P<sub>in</sub> = [['+sci(c[1]*1e6,3)+'|'+(c[2]/100)+']]','P<sub>in</sub> = '+sci(Pin,4)+' W','E = '+c[3]+' × 1.60 × 10⁻¹³','E = '+sci(EJ,3)+' J','fissions each second = [['+sci(Pin,4)+'|'+sci(EJ,3)+']]','fissions each second = '+sci(n,3)+' s⁻¹'])};
};
const ps_b=rnd=>{
  const c=calcPick(rnd,PS),Pin=c[1]*1e6/(c[2]/100),EJ=c[3]*1.60e-13,n=Pin/EJ,day=n*86400,m=R3(day*3.90e-25);
  const unit=m<0.1?'g':'kg',ans=unit==='g'?R3(m*1000):m;
  return {q:c[0]+' has a useful (electrical) output of '+pwr(c[1])+' and an efficiency of '+c[2]+'%. Each fission of uranium-235 releases '+c[3]+' MeV, and the mass of a uranium-235 atom is 3.90 × 10⁻²⁵ kg. Calculate the mass of uranium-235 used in one day, in '+unit+'.',unit:unit,answer:ans,
    hints:['Find the power released in the core, then the energy released in one day (1 day = 86 400 s).','Number of fissions = [[energy in a day|energy per fission]]; each fission uses one uranium-235 nucleus.'],
    working:wk(['P<sub>out</sub> = '+sci(c[1]*1e6,3)+' W','efficiency = '+(c[2]/100),'E = '+c[3]+' MeV'],['P<sub>in</sub> = [['+sci(c[1]*1e6,3)+'|'+(c[2]/100)+']]','P<sub>in</sub> = '+sci(Pin,4)+' W','energy in a day = '+sci(Pin,4)+' × 86 400','energy in a day = '+sci(Pin*86400,4)+' J','fissions = [['+sci(Pin*86400,4)+'|'+sci(EJ,3)+']]','fissions = '+sci(day,4),'mass = '+sci(day,4)+' × 3.90 × 10⁻²⁵','mass = '+c3(m)+' kg'].concat(unit==='g'?['mass = '+c3(ans)+' g']:[]))};
};

// IB: specific energy (E.4 with A.3). Q1: the specific energy of uranium-235. Q2: the mass of a fossil fuel giving the same energy.
const se_a=rnd=>{
  const E=calcPick(rnd,[180,190,200,205]),EJ=E*1.60e-13,m=235*1.661e-27,s=R3(EJ/m);
  return {q:'The fission of one uranium-235 nucleus releases '+E+' MeV. The mass of a uranium-235 nucleus is 235 u. Calculate the specific energy of uranium-235, in J kg⁻¹.',unit:'J kg⁻¹',answer:s,
    hints:['Specific energy is the energy released per kilogram of fuel.','Change MeV into J (× 1.60 × 10⁻¹³) and u into kg (× 1.661 × 10⁻²⁷).'],
    working:wk(['E = '+E+' MeV','m = 235 u'],['E = '+E+' × 1.60 × 10⁻¹³','E = '+sci(EJ,3)+' J','m = 235 × 1.661 × 10⁻²⁷','m = '+sci(m,4)+' kg','specific energy = [[E|m]]','specific energy = [['+sci(EJ,3)+'|'+sci(m,4)+']]','specific energy = '+sci(s,3)+' J kg⁻¹'])};
};
const se_b=rnd=>{
  const c=calcPick(rnd,[['coal',30],['oil',45],['natural gas',55],['wood',16]]),S=calcPick(rnd,[8.2e13,7.9e13,8.0e13]),g=calcPick(rnd,[1,5,10]),E=S*g/1000,m=R3(E/(c[1]*1e6));
  return {q:'The specific energy of uranium-235 is '+sci(S,2)+' J kg⁻¹ and the specific energy of '+c[0]+' is '+c[1]+' MJ kg⁻¹. Calculate the mass of '+c[0]+' that releases the same energy as the fission of '+g+' g of uranium-235.',unit:'kg',answer:m,
    hints:['Energy from the uranium = specific energy × mass (in kg).','Mass of '+c[0]+' = [[energy|specific energy of '+c[0]+']]; '+c[1]+' MJ kg⁻¹ = '+sci(c[1]*1e6,2)+' J kg⁻¹.'],
    working:wk(['uranium: '+sci(S,2)+' J kg⁻¹, '+g+' g',c[0]+': '+c[1]+' MJ kg⁻¹'],['E = '+sci(S,2)+' × '+sci(g/1000,1),'E = '+sci(E,3)+' J','m = [['+sci(E,3)+'|'+sci(c[1]*1e6,2)+']]','m = '+c3(m)+' kg'])};
};

// IB: balancing fission equations. Q1: the number of neutrons released. Q2: the nucleon number of a product.
const BAL=[[235,92,'U',140,54,'Xe',94,38,'Sr'],[235,92,'U',144,56,'Ba',89,36,'Kr'],[235,92,'U',137,55,'Cs',96,37,'Rb'],[235,92,'U',146,58,'Ce',86,34,'Se'],[239,94,'Pu',146,56,'Ba',91,38,'Sr'],[239,94,'Pu',134,54,'Xe',103,40,'Zr']];
const ba_a=rnd=>{
  const b=calcPick(rnd,BAL),x=b[0]+1-b[3]-b[6];
  return {q:'Complete the fission equation: how many neutrons are released?<br>'+N(1,0,'n')+' + '+N(b[0],b[1],b[2])+' → '+N(b[3],b[4],b[5])+' + '+N(b[6],b[7],b[8])+' + x'+N(1,0,'n'),unit:'neutrons',answer:x,tol:0.01,
    hints:['The nucleon (top) numbers add up to the same on both sides.','Don’t forget the neutron that is absorbed on the left.'],
    working:wk(['left: 1 + '+b[0],'right: '+b[3]+' + '+b[6]+' + x'],['1 + '+b[0]+' = '+b[3]+' + '+b[6]+' + x',(b[0]+1)+' = '+(b[3]+b[6])+' + x','x = '+x])};
};
const ba_b=rnd=>{
  const b=calcPick(rnd,BAL),x=b[0]+1-b[3]-b[6];
  return {q:'Find the nucleon number A of the '+b[8]+' nucleus in this fission:<br>'+N(1,0,'n')+' + '+N(b[0],b[1],b[2])+' → '+N(b[3],b[4],b[5])+' + '+N('A',b[7],b[8])+' + '+NEU(x),unit:'',answer:b[6],tol:0.01,
    hints:['The nucleon (top) numbers add up to the same on both sides.','Count every neutron: the one absorbed and the '+x+' released.'],
    working:wk(['left: 1 + '+b[0],'right: '+b[3]+' + A + '+x+' × 1'],['1 + '+b[0]+' = '+b[3]+' + A + '+x,(b[0]+1)+' = '+(b[3]+x)+' + A','A = '+b[6]])};
};

// IAL: fusion with masses in MeV/c². Q1: the energy released in J. Q2: the number of fusions each second for a power output.
const FM=[['hydrogen-2 and hydrogen-3 fuse to make helium-4 and a neutron',N(2,1,'H')+' + '+N(3,1,'H')+' → '+N(4,2,'He')+' + '+N(1,0,'n'),[['hydrogen-2',1875.613],['hydrogen-3',2808.921]],[['helium-4',3727.379],['neutron',939.565]]],
  ['two hydrogen-2 nuclei fuse to make helium-3 and a neutron',N(2,1,'H')+' + '+N(2,1,'H')+' → '+N(3,2,'He')+' + '+N(1,0,'n'),[['hydrogen-2',1875.613],['hydrogen-2',1875.613]],[['helium-3',2808.391],['neutron',939.565]]],
  ['a proton and hydrogen-2 fuse to make helium-3',N(1,1,'p')+' + '+N(2,1,'H')+' → '+N(3,2,'He')+' + γ',[['proton',938.272],['hydrogen-2',1875.613]],[['helium-3',2808.391]]]];
const fmData=f=>f[2].concat(f[3]).filter((x,i,a)=>a.findIndex(y=>y[0]===x[0])===i).map(x=>x[0]+' '+x[1].toFixed(3)+' MeV/c²').join(', ');
const fmQ=f=>{const s=a=>a.reduce((t,x)=>t+x[1],0),i=s(f[2]),o=s(f[3]);return {i:+i.toFixed(3),o:+o.toFixed(3),d:+(i-o).toFixed(3)};};
const fm_a=rnd=>{
  const f=calcPick(rnd,FM),r=fmQ(f),EJ=R3(r.d*1.60e-13);
  return {q:'In a fusion experiment, '+f[0]+':<br>'+f[1]+'<br>The masses are '+fmData(f)+'. Calculate the energy released, in J.',unit:'J',answer:EJ,
    hints:['Find the decrease in mass in MeV/c²: the energy released is that many MeV.','1 MeV = 10⁶ × 1.60 × 10⁻¹⁹ J.'],
    working:wk(['masses in MeV/c²'],['before = '+f[2].map(x=>x[1].toFixed(3)).join(' + '),'before = '+r.i.toFixed(3)+' MeV/c²','after = '+f[3].map(x=>x[1].toFixed(3)).join(' + '),'after = '+r.o.toFixed(3)+' MeV/c²','Δm = '+r.d.toFixed(3)+' MeV/c²','ΔE = '+r.d.toFixed(3)+' MeV','ΔE = '+r.d.toFixed(3)+' × 10⁶ × 1.60 × 10⁻¹⁹','ΔE = '+sci(EJ,3)+' J'])};
};
const fm_b=rnd=>{
  const c=calcPick(rnd,[['A fusion reactor',500,'MW'],['An experimental fusion reactor',50,'MW'],['A fusion power plant',2.0,'GW']]),E=calcPick(rnd,[17.6,3.27,18.3]);
  const P=c[1]*(c[2]==='GW'?1e9:1e6),EJ=E*1.60e-13,n=R3(P/EJ);
  return {q:c[0]+' releases energy at a rate of '+calcNum(c[1])+' '+c[2]+'. Each fusion releases '+E+' MeV. Calculate the number of fusions each second.',unit:'s⁻¹',answer:n,
    hints:['Change '+E+' MeV into J: × 10⁶ × 1.60 × 10⁻¹⁹.','Fusions each second = [[energy released each second|energy per fusion]].'],
    working:wk(['P = '+sci(P,2)+' W','E = '+E+' MeV'],['E = '+E+' × 10⁶ × 1.60 × 10⁻¹⁹','E = '+sci(EJ,3)+' J','fusions each second = [[P|E]]','fusions each second = [['+sci(P,2)+'|'+sci(EJ,3)+']]','fusions each second = '+sci(n,3)+' s⁻¹'])};
};

{
  $('#panel-calc .acts').insertAdjacentHTML('beforebegin','<p class="consts">'+(IB
    ?'<b>Constants:</b> 1 u = 931.5 MeV c⁻² = 1.661 × 10⁻²⁷ kg, c = 3.00 × 10⁸ m s⁻¹, 1 MeV = 1.60 × 10⁻¹³ J.<br>'
    :'<b>Constants:</b> 1 u = 1.66 × 10⁻²⁷ kg, c = 3.00 × 10⁸ m s⁻¹, e = 1.60 × 10⁻¹⁹ C.<br>')+'Give answers to 3 s.f.</p>');
  calcAct('calc',IB?'Energy from the change in mass':'ΔE = c²Δm','',Object.assign([calcFix(em_a,71)],{cycle:[em_a,em_b]}),null,IB?'E = mc² (1 u = 931.5 MeV c⁻²)':'ΔE = c²Δm');
  if(!IB)calcAct('calc','Mass deficit and binding energy','',Object.assign([calcFix(be_a,73)],{cycle:[be_a,be_b]}),null,'ΔE = c²Δm',['Binding energy is the energy needed to separate a nucleus into its nucleons. The separate nucleons have more mass than the nucleus: the difference is the mass deficit.']);
  calcAct('calc','Energy from binding energy per nucleon','',Object.assign([calcFix(bc_a,75)],{cycle:[bc_a,bc_b]}),null,null,['Binding energy of a nucleus = nucleon number × binding energy per nucleon. Free neutrons and protons have none.']);
  calcAct('calc','A nuclear power station','',Object.assign([calcFix(ps_a,77)],{cycle:[ps_a,ps_b]}),null,'efficiency = [[useful power out|power in]]');
  if(IB){
    calcAct('calc','Specific energy','',Object.assign([calcFix(se_a,79)],{cycle:[se_a,se_b]}),null,'specific energy = [[energy released|mass of fuel]]');
    calcAct('calc','Balancing fission equations','',Object.assign([calcFix(ba_a,81)],{cycle:[ba_a,ba_b]}),null,null,['The nucleon (top) numbers and the proton (bottom) numbers each add up to the same on both sides.']);
  }else{
    calcAct('calc','Fusion: masses in MeV/c²','',Object.assign([calcFix(fm_a,83)],{cycle:[fm_a,fm_b]}),null,'ΔE = c²Δm: a mass of 1 MeV/c² is equivalent to 1 MeV');
  }
  pairActs('calc',0,1);pairActs('calc',0,1);
}

/* ================= 3. MULTIPLE-CHOICE TABS ================= */
if(IB){
  quickCheck('explain','Which statement?',[
    {title:'The moderator',q:'What is the role of the moderator in a nuclear power station?',
      options:[{text:'To reduce the kinetic energy of the neutrons so that they are more likely to cause fission',correct:true},
        {text:'To absorb neutrons so that the rate of fission stays constant',why:'That is the job of the control rods. A good moderator absorbs very few neutrons.'},
        {text:'To absorb the radiation from the core so that the workers are protected',why:'That is the shielding (thick steel and concrete).'},
        {text:'To transfer thermal energy from the core to the water that makes steam',why:'That is the coolant and the heat exchanger.'}],
      explain:'Fission gives out fast neutrons. They collide with the moderator nuclei (water or graphite) and lose kinetic energy each time; slow (thermal) neutrons are much more likely to be absorbed by uranium-235 and cause fission.'},
    {title:'Control rods',q:'The control rods are lowered further into the core of a reactor. Why?',
      options:[{text:'To absorb more neutrons, so that the rate of fission decreases',correct:true},
        {text:'To slow down more neutrons, so that more fissions happen',why:'Slowing neutrons is the moderator’s job, and it would increase the rate of fission.'},
        {text:'To absorb more of the thermal energy released in the core',why:'The coolant carries the thermal energy away. The rods absorb neutrons.'},
        {text:'To stop the gamma radiation from leaving the core',why:'That is the shielding. The control rods absorb neutrons.'}],
      explain:'Control rods (boron or cadmium) absorb neutrons. Lowering them absorbs more, so fewer neutrons go on to cause fission and the rate of fission (and the power) falls.'},
    {title:'The generator',q:'Which energy transfer takes place in the generator of a nuclear power station?',
      options:[{text:'Kinetic energy to electrical energy',correct:true},
        {text:'Internal (thermal) energy to kinetic energy',why:'That happens in the turbine, where the steam turns the blades.'},
        {text:'Nuclear energy to internal (thermal) energy',why:'That happens in the core, where the fission products are slowed down by collisions.'},
        {text:'Electrical energy to kinetic energy',why:'That is a motor, the other way round.'}],
      explain:'Core: nuclear energy → kinetic energy of the fission products → internal energy of the fuel and coolant. Heat exchanger: water → steam. Turbine: internal energy → kinetic energy. Generator: kinetic energy → electrical energy.'},
    {title:'A nuclear power station',q:'Which statement about a nuclear power station is correct?',
      options:[{text:'Spent fuel contains fission products that stay radioactive for a long time, so it must be stored safely',correct:true},
        {text:'Uranium-235 nuclei only split when they absorb a neutron',why:'Not true: uranium-235 can also split by spontaneous fission, though rarely. In a reactor most fissions are neutron-induced.'},
        {text:'The shielding slows the neutrons down so that they can cause fission',why:'That is the moderator. The shielding absorbs the radiation (and neutrons) that leave the core.'},
        {text:'The heat exchanger keeps the chain reaction steady by absorbing neutrons',why:'The control rods do that. The heat exchanger transfers thermal energy from the coolant to water, making steam.'}],
      explain:'Fission products are neutron-rich, so they are radioactive, many with long half-lives. Spent fuel is first cooled under water, then stored for a very long time where it cannot reach people or water supplies.'},
    {title:'Binding energies',ctx:'One possible fission of uranium-236 is '+N(236,92,'U')+' → '+N(140,54,'Xe')+' + '+N(94,38,'Sr')+' + 2'+N(1,0,'n')+'. E<sub>U</sub>, E<sub>Xe</sub> and E<sub>Sr</sub> are the binding energies of the three nuclei.',
      q:'What can be deduced?',
      options:[{text:'E<sub>U</sub> < E<sub>Xe</sub> + E<sub>Sr</sub>',correct:true},
        {text:'E<sub>U</sub> > E<sub>Xe</sub> + E<sub>Sr</sub>',why:'Energy is released, so the products are more tightly bound: their total binding energy is greater.'},
        {text:'E<sub>U</sub> = E<sub>Xe</sub> + E<sub>Sr</sub>',why:'Then no energy would be released. Fission releases energy.'},
        {text:'E<sub>U</sub> = E<sub>Xe</sub> − E<sub>Sr</sub>',why:'Binding energies of the products add. Free neutrons have no binding energy.'}],
      explain:'The products are higher up the binding energy per nucleon curve. Energy released = (E<sub>Xe</sub> + E<sub>Sr</sub>) − E<sub>U</sub>, which is positive.'}
  ]);
  quickCheck('whichrow','Which row is correct?',[
    rowQ({title:'Moderator and control rods',q:'A reactor contains atoms used as the moderator and atoms used in the control rods. Which row describes ideal atoms for each?',cols:['Moderator atom','Control rod atom'],
      rows:[{c:['poor absorber of neutrons','good absorber of neutrons'],ok:true},
        {c:['good absorber of neutrons','good absorber of neutrons'],why:'A moderator that absorbed neutrons would stop the chain. It must slow them down and let them go.'},
        {c:['poor absorber of neutrons','poor absorber of neutrons'],why:'Control rods work by absorbing neutrons.'},
        {c:['good absorber of neutrons','poor absorber of neutrons'],why:'That is the wrong way round.'}],
      explain:'The moderator slows neutrons down (by collisions with light nuclei) without absorbing them. The control rods absorb neutrons to control the rate of fission.'}),
    rowQ({title:'After the moderator',q:'A fast neutron from a fission makes many collisions with nuclei in the moderator. Which row describes the neutron afterwards?',cols:['Kinetic energy','Probability of causing fission'],
      rows:[{c:['lower','higher'],ok:true},
        {c:['higher','higher'],why:'The neutron loses kinetic energy in each collision with a moderator nucleus.'},
        {c:['lower','lower'],why:'Slow (thermal) neutrons are much more likely to be absorbed by uranium-235. That is why there is a moderator.'},
        {c:['higher','lower'],why:'Both are the wrong way round.'}],
      explain:'In each collision the neutron gives some of its kinetic energy to a moderator nucleus. Slow neutrons are far more likely to be absorbed by uranium-235 and cause fission.'}),
    rowQ({title:'A steady chain',ctx:'In a simple model of a reactor, three neutrons are released per fission on average. On average, N<sub>c</sub> neutrons per fission are absorbed by the control rods and N<sub>w</sub> are lost through the walls of the core. Every other neutron causes another fission.',
      q:'Which values keep the reaction steady?',cols:['N<sub>c</sub>','N<sub>w</sub>'],
      rows:[{c:['1','1'],ok:true},
        {c:['2','1'],why:'That leaves no neutrons per fission to cause another fission: the chain dies out.'},
        {c:['1','0'],why:'That leaves 2 neutrons per fission to cause more fissions: the chain grows.'},
        {c:['0.5','1'],why:'That leaves 1.5 neutrons per fission: the chain grows.'}],
      explain:'For a steady (critical) chain each fission must cause exactly one more fission: 3 − N<sub>c</sub> − N<sub>w</sub> = 1, so N<sub>c</sub> + N<sub>w</sub> = 2.'}),
    rowQ({title:'A product nucleus',ctx:'A neutron induces this fission: '+N(1,0,'n')+' + '+N(235,92,'U')+' → '+N(144,56,'Ba')+' + Kr + 2'+N(1,0,'n'),
      q:'Which row gives the nucleon number and the proton number of the krypton nucleus?',cols:['Nucleon number','Proton number'],
      rows:[{c:['90','36'],ok:true},
        {c:['89','36'],why:'Count the neutron that is absorbed: 1 + 235 = 236 on the left.'},
        {c:['92','36'],why:'The two neutrons released carry 2 nucleons: 236 − 144 − 2 = 90.'},
        {c:['90','54'],why:'54 is the number of neutrons in krypton-90 (90 − 36). The proton number is 92 − 56 = 36.'}],
      explain:'Nucleon numbers: 1 + 235 = 144 + A + 2, so A = 90. Proton numbers: 0 + 92 = 56 + Z + 0, so Z = 36.'})
  ]);
  quickCheck('ratio','Ratios',[
    {title:'Fusion and fission',ctx:'The fusion of hydrogen-2 and hydrogen-3 converts a mass of 0.0189 u into energy. The fission of uranium-235 converts a mass of 0.19 u into energy. Take the masses of the fuel as 5 u for the fusion and 235 u for the fission.',
      q:FR('E<sub>H</sub> is the energy released per unit mass of hydrogen and E<sub>U</sub> the energy released per unit mass of uranium. What is [[E<sub>H</sub>|E<sub>U</sub>]]?'),
      options:[{text:'4.7',correct:true},
        {text:'0.0995',why:'That compares the energy per reaction. Divide each by the mass of fuel that reacts.'},
        {text:'0.21',why:'That is the ratio upside down: uranium over hydrogen.'},
        {text:'23',why:'That divides the fusion energy by 1 u, the mass of one nucleon. Both hydrogen nuclei react: 5 u.'}],
      explain:FR('[[0.0189 / 5|0.19 / 235]] = [[3.78 × 10⁻³|8.09 × 10⁻⁴]] = 4.7. Fusion releases less energy per reaction but about five times as much per kilogram of fuel.')},
    {title:'More power',q:'The electrical output of a nuclear power station is increased from 600 MW to 900 MW. The efficiency stays the same. By what factor does the mass of uranium-235 used each day change?',
      options:[{text:'× 1.5',correct:true},
        {text:'× 2.25',why:'The mass of fuel is proportional to the power, not to the power squared.'},
        {text:'× 0.67',why:'More power needs more fissions each second, so more fuel.'},
        {text:'× 1.0',why:'Each fission releases a fixed energy, so more energy each second needs more fissions.'}],
      explain:FR('Energy each day ∝ power, and each fission releases the same energy, so the mass of fuel ∝ power: [[900|600]] = 1.5.')},
    {title:'Better efficiency',q:'A power station’s efficiency rises from 30% to 40%, with the same electrical output. By what factor does the mass of uranium-235 used each day change?',
      options:[{text:'× 0.75',correct:true},
        {text:'× 1.33',why:'A higher efficiency means less power is needed from fission for the same output, so less fuel.'},
        {text:'× 0.10',why:'The efficiency changes by a factor, [[40|30]], not by 10 percentage points.'},
        {text:'× 1.0',why:'The output is the same, but less of the energy released is wasted, so fewer fissions are needed.'}],
      explain:FR('Power in = [[power out|efficiency]], so the fuel used ∝ [[1|efficiency]]: [[30|40]] = 0.75.')},
    {title:'Nuclear and chemical',ctx:'The fission of one uranium-235 nucleus (mass 235 u) releases 200 MeV. Burning one carbon atom (mass 12 u) in oxygen releases about 4 eV.',
      q:FR('E<sub>U</sub> is the energy released per kilogram of uranium-235 and E<sub>C</sub> per kilogram of carbon. What is [[E<sub>U</sub>|E<sub>C</sub>]]?'),
      options:[{text:'2.6 × 10⁶',correct:true},
        {text:'5.0 × 10⁷',why:'That compares one fission with one carbon atom. Divide each by the mass of the atom first.'},
        {text:'1.0 × 10⁹',why:'That multiplies by [[235|12]]. A uranium atom is heavier, so per kilogram there are fewer of them: divide by [[235|12]].'},
        {text:'3.9 × 10⁻⁷',why:'That is the ratio upside down.'}],
      explain:FR('Per atom: [[200 × 10⁶ eV|4 eV]] = 5.0 × 10⁷. Per kilogram: 5.0 × 10⁷ × [[12|235]] = 2.6 × 10⁶. Nuclear fuel has a far greater specific energy than any chemical fuel.')}
  ]);
}else{
  quickCheck('explain','Which statement?',[
    {title:'Binding energy',q:'Which is the binding energy of a nucleus?',
      options:[{text:'The energy needed to separate the nucleus into its individual nucleons',correct:true},
        {text:'The energy that holds the nucleons together in the nucleus',why:'Mark schemes do not accept this: binding energy is not a force or an energy stored in the nucleus. It is the energy needed to pull it apart.'},
        {text:'The energy released when the nucleus splits by fission',why:'Fission makes smaller nuclei, not separate nucleons; the energy released is the increase in total binding energy.'},
        {text:'The difference between the mass of the nucleus and the mass of its nucleons',why:'That is the mass deficit. The binding energy is the energy equivalent of it, ΔE = c²Δm.'}],
      explain:'Binding energy is the energy needed to separate a nucleus into its individual nucleons (or the energy released when it forms from them). It is c² × the mass deficit.'},
    {title:'Fission',q:'Which statement about the fission of a uranium-235 nucleus is correct?',
      options:[{text:'The total mass of the products is less than the mass of the uranium nucleus and the neutron',correct:true},
        {text:'The binding energy per nucleon of the products is less than that of uranium-235',why:'The products are nearer the peak of the curve: their binding energy per nucleon is greater.'},
        {text:'The number of free neutrons decreases',why:'One neutron is absorbed, but two or three are released: the number of free neutrons goes up.'},
        {text:'Energy must be supplied to split the nucleus, so the products have more mass',why:'Fission releases energy, so mass is lost: ΔE = c²Δm.'}],
      explain:'The products have a greater binding energy per nucleon, so the total mass decreases. The lost mass is released as energy (ΔE = c²Δm), mostly as kinetic energy of the fission products.'},
    {title:'Conditions for fusion',q:'Which condition is not necessary for hydrogen fusion to take place in the core of a star?',
      options:[{text:'A mass at least ten times the mass of the Sun',correct:true},
        {text:'A very high temperature',why:'This is necessary: the nuclei need a very high kinetic energy to overcome the electrostatic repulsion.'},
        {text:'A very high density',why:'This is necessary: the collision rate must be high enough to keep fusion going.'},
        {text:'Nuclei moving fast enough to get within range of the strong force',why:'This is necessary: they must get close enough for the strong force to act.'}],
      explain:'Fusion needs a very high temperature (so the nuclei can overcome their electrostatic repulsion and get close enough for the strong force) and a very high density (so collisions are frequent enough). The Sun has both.'},
    {title:'Fusion on Earth',q:'Why is it difficult to produce energy from controlled fusion on Earth?',
      options:[{text:'The fuel must be kept at a very high temperature and density without touching the walls of the container',correct:true},
        {text:'Hydrogen-2 is too rare to collect',why:'Hydrogen-2 (deuterium) can be extracted from sea water in large amounts.'},
        {text:'Fusion releases less energy per kilogram of fuel than fission',why:'Fusion releases more energy per kilogram of fuel than fission.'},
        {text:'Fusion makes large amounts of long-lived radioactive waste',why:'Fusion makes helium, which is not radioactive; the waste is far less of a problem than from fission.'}],
      explain:'A fusion plasma must be over 10⁸ K and dense enough for frequent collisions. No material can touch it, so it is held by magnetic fields, and keeping it hot and dense for long enough is very hard.'},
    {title:'Iron-56',q:'Why does the fusion of two iron-56 nuclei not release energy?',
      options:[{text:'Iron-56 is at the peak of the curve, so the product would have a lower binding energy per nucleon',correct:true},
        {text:'Iron-56 nuclei repel each other too strongly to fuse',why:'They repel strongly, but that is about the temperature needed, not whether energy is released.'},
        {text:'Iron-56 has the lowest binding energy per nucleon',why:'Iron-56 has (nearly) the greatest binding energy per nucleon: it is the most stable nucleus.'},
        {text:'The total mass would decrease',why:'If the mass decreased, energy would be released. Here the mass would increase.'}],
      explain:'Energy is released only if the binding energy per nucleon increases. Iron-56 is at the peak, so fusing it (or splitting it) lowers the binding energy per nucleon: energy would have to be supplied.'}
  ]);
  quickCheck('whichrow','Which row is correct?',[
    rowQ({title:'Fission and fusion',q:'Which row shows how the binding energy per nucleon changes in fission and in fusion?',cols:['Fission','Fusion'],
      rows:[{c:['increases','increases'],ok:true},
        {c:['decreases','increases'],why:'In fission the products are nearer the peak of the curve, so their binding energy per nucleon is greater.'},
        {c:['increases','decreases'],why:'In fusion the product is nearer the peak, so its binding energy per nucleon is greater.'},
        {c:['decreases','decreases'],why:'Both release energy, so both increase the binding energy per nucleon.'}],
      explain:'Both release energy: fission moves heavy nuclei and fusion moves light nuclei towards the peak at iron-56, so in both the binding energy per nucleon increases and mass is lost.'}),
    rowQ({title:'A star’s core',q:'Which row describes the conditions needed in the core of a star for fusion to be sustained?',cols:['Density','Temperature'],
      rows:[{c:['very high','very high'],ok:true},
        {c:['very low','very high'],why:'A low density makes collisions too rare to keep fusion going.'},
        {c:['very high','very low'],why:'At a low temperature the nuclei are too slow to overcome the electrostatic repulsion.'},
        {c:['very low','very low'],why:'Both must be very high.'}],
      explain:'A very high temperature gives the nuclei enough kinetic energy to overcome the electrostatic repulsion and get close enough for the strong force; a very high density makes collisions frequent enough to sustain fusion.'}),
    rowQ({title:'Straight after fission',q:'A uranium-235 nucleus absorbs a neutron and undergoes fission. Which row describes the change straight after the fission?',cols:['Number of free neutrons','Total mass'],
      rows:[{c:['increases','decreases'],ok:true},
        {c:['decreases','decreases'],why:'One neutron is absorbed but two or three are released.'},
        {c:['increases','increases'],why:'Energy is released, so mass is lost.'},
        {c:['stays the same','decreases'],why:'Two or three neutrons come out for the one absorbed.'}],
      explain:'One neutron in, two or three out: the extra neutrons can cause further fissions (a chain reaction). The products have less mass, and the mass lost is released as energy.'})
  ]);
  // Read the Graph: one binding energy per nucleon curve, values from the binding-energy.html table
  const CURVE=[[2,1.11],[3,2.83],[4,7.07],[6,5.33],[7,5.61],[9,6.46],[12,7.68],[16,7.98],[20,8.03],[24,8.26],[28,8.45],[40,8.60],[56,8.79],[62,8.79],[90,8.71],[120,8.50],[144,8.33],[184,8.01],[208,7.87],[238,7.57]];
  const curve=extra=>lineGraph({xMin:0,xMax:250,yMin:0,yMax:10,W:520,H:320,points:CURVE,xTicks:[0,50,100,150,200,250],yTicks:[0,1,2,3,4,5,6,7,8,9,10],
    xLabel:'nucleon number A',yLabel:'binding energy per nucleon / MeV',label:'Graph of binding energy per nucleon against nucleon number: it rises steeply to a peak of about 8.8 MeV near A = 56, then falls slowly to about 7.6 MeV at A = 238',extra:extra||''});
  const dot=(g,A,v,t,dx,dy)=>'<circle cx="'+g.gx(A)+'" cy="'+g.gy(v)+'" r="5" fill="var(--accent)"/><text class="g-lab2" x="'+(g.gx(A)+(dx||8))+'" y="'+(g.gy(v)+(dy||-8))+'">'+t+'</text>';
  const G=s=>'<span class="qc-graph">'+s+'</span>';
  const g0=curve();
  const gHe=curve(dot(g0,4,7.07,'helium-4',26,18));
  const gOrd=curve(dot(g0,7,5.61,'P',8,14)+dot(g0,238,7.57,'Q',-6,-12)+dot(g0,16,7.98,'R',6,-10)+dot(g0,56,8.79,'S',0,-12));
  quickCheck('readgraph','Read the graph',[
    {title:'Pulling helium-4 apart',ctx:'The graph shows how the binding energy per nucleon varies with nucleon number.',pre:G(gHe.svg),q:'Use the graph to find the energy needed to separate a helium-4 nucleus into its nucleons.',
      options:[{text:'28 MeV',correct:true},
        {text:'7.1 MeV',why:'That is the binding energy per nucleon. Helium-4 has 4 nucleons.'},
        {text:'1.8 MeV',why:'Multiply by the number of nucleons, do not divide.'},
        {text:'14 MeV',why:'Helium-4 has 4 nucleons (2 protons and 2 neutrons), not 2.'}],
      explain:'Read the binding energy per nucleon of helium-4: about 7.1 MeV. Binding energy = 4 × 7.1 = 28 MeV, the energy needed to separate it into 2 protons and 2 neutrons.'},
    {title:'Most stable',ctx:'Four nuclei, P, Q, R and S, are marked on the graph.',pre:G(gOrd.svg),q:'Which list puts them in order from least stable to most stable?',
      options:[{text:'P, Q, R, S',correct:true},
        {text:'S, R, Q, P',why:'That is from most stable to least stable.'},
        {text:'P, R, S, Q',why:'That is in order of nucleon number (and of total binding energy). Stability goes with binding energy per nucleon.'},
        {text:'Q, P, R, S',why:'Q (uranium-238) has a lower binding energy per nucleon than R and S, but much higher than P.'}],
      explain:'The higher a nucleus is on the curve, the more energy per nucleon is needed to separate it, so the more stable it is: P (5.6 MeV), Q (7.6 MeV), R (8.0 MeV), S (8.8 MeV, near iron-56).'},
    {title:'Energy from fission',ctx:'The graph shows how the binding energy per nucleon varies with nucleon number.',pre:G(g0.svg),q:'A uranium-235 nucleus splits into two nuclei, each with a nucleon number of about 117. Use the graph to estimate the energy released.',
      options:[{text:'About 200 MeV',correct:true},
        {text:'About 0.9 MeV',why:'That is the increase in binding energy per nucleon. Multiply by the number of nucleons, about 235.'},
        {text:'About 2000 MeV',why:'That is the total binding energy of the products. The energy released is the increase in total binding energy.'},
        {text:'About 8.5 MeV',why:'That is the binding energy per nucleon of the products.'}],
      explain:'Uranium-235: about 7.6 MeV per nucleon; products with A ≈ 117: about 8.5 MeV per nucleon. Energy released ≈ 234 × 8.5 − 235 × 7.6 ≈ 1990 − 1790 ≈ 200 MeV.'},
    {title:'What the curve shows',ctx:'The graph shows how the binding energy per nucleon varies with nucleon number.',pre:G(g0.svg),q:'Which conclusion is supported by the graph?',
      options:[{text:'Light nuclei can release energy by fusion and heavy nuclei by fission',correct:true},
        {text:'Uranium-238 is the most stable nucleus because it has the most nucleons',why:'It has the greatest total binding energy, but stability goes with binding energy per nucleon, which peaks near iron-56.'},
        {text:'Two iron-56 nuclei release energy when they fuse',why:'Iron-56 is at the peak: a heavier product has a lower binding energy per nucleon, so energy would have to be supplied.'},
        {text:'The binding energy per nucleon increases steadily with nucleon number',why:'It rises to a peak near A = 56, then falls slowly.'}],
      explain:'The curve peaks near iron-56. Moving towards the peak increases the binding energy per nucleon and releases energy: fusion for nuclei lighter than iron, fission for heavier ones.'}
  ]);
}
