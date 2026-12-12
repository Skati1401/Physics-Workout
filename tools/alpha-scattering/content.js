/* ================= Structure of the atom: alpha particle scattering (TODO 5u, 22 Nov 2026; rebuilt to the IAL/IB format, TODO 6ac, 8 Dec 2026) =================
   One source, two pages: tools/alpha-scattering/page.html + content.js are built by tools/alpha-scattering/build.py into
   alpha-scattering.html (IB E.1, the whole of E.1, LV 'ib') and alpha-scattering-ial.html (IAL 112 and 98, LV 'ial').
   Edit the source, never the built pages.
   Format (tools/handoffs/ial-workouts.md, Alex 6 Dec 2026): a tab per animation (nothing under the frame), Calculations
   (one question on screen per equation, Next question cycles through its kinds), then three multiple-choice tabs.
   Frames: animations/rutherford-scattering.html (part=foil, show=exp, part=nucleus; its Questions mode holds path, draw,
   where and, at IB, change) and, at IB only, animations/energy-levels.html (its Questions mode, TODO 9m, added 13 Dec 2026).
   Which three MC kinds: counted in the indexes (8 Dec 2026). IB Physics Question Index, E.1 MCs (118): recall and definitions
   25 + which statement 10 + statement combinations 10 (Explain); choose the diagram 16 and energy-level rows (Read the
   Diagram); calculate 14 (Calculations); choose the expression 13; ratio and scaling 7 + more in the calculate and row kinds
   (Ratios). IAL Past Paper Index, 112: the MCQs are "not a valid conclusion" (10), the path of a second alpha (in the
   animation's Questions) and where most are detected; the written kinds are observation and conclusion pairs (a table
   in Jan 2026 A Q17(a)), why a vacuum, a thin foil and alpha particles, and the sign of the charge. So IAL gets Explain,
   Which Row? (observation and conclusion) and Pick the Graph; IB gets Explain, Read the Diagram and Ratios.
   Question kinds modelled on (scenario, numbers and wording changed; nothing copied; reserved papers for the kind only):
   IB Explain: P1 HL 20 Nov Q40, 18 Nov Q20, 11 Nov Q26 (what the experiment shows, I, II, III); P1 SL 22 Nov Q26 R (the
   claim it falsified); P1 HL 09 Nov Q27 (nuclear notation); 19 May TZ2, 22 May TZ2 Q22 R (evidence for energy levels);
   P1 HL 16 May Q37, 24 May TZ1 Q38 R (deviations at high energy).
   IB Read the Diagram: P1 HL 12 Nov Q23, 25 May TZ2 Q32 R (longest wavelength); 09 May TZ1 Q28, 25 May TZ3 Q32 R (number of
   lines); 14 May TZ2 Q30, 10 May TZ2 Q29 (row: longest wavelength and highest frequency); 24 Nov Q20 R (lowest frequency
   absorbed); 06 Nov Q34, 23 May TZ1 Q21 R (the emission spectrum of a three-level atom).
   IB Ratios: P1 HL 06 May TZ1 Q35 (ratio of frequencies); 18 May TZ1 Q40 (energy and the closest approach); 14 May TZ1 Q31
   (charge and the closest approach); 25 May TZ3 Q33 R, 22 Nov Q40 R (radius and density for 8 times the nucleons);
   23 May TZ1 Q38 R (Bohr speeds, mvr = nh/2π).
   IAL Explain: WPH14 Jun 2021 Q2, Jan 2022 Q8, Jun 2023 Q8 (not a valid conclusion); Jan 2020 Q15(a) (vacuum); Oct 2021
   Q13(b) (thin foil); Oct 2022 Q15(a) (why alpha particles); Oct 2020 Q14(b) (the sign of the charge). All R.
   IAL Which Row?: Jun 2022 Q16(a), Jan 2026 A Q17(a), Jan 2024 Q14 (observations and conclusions); Jan 2020 Q15(a) and
   Oct 2021 Q13(b) (vacuum and thin foil); IB P1 HL 18 May TZ1 Q40 (more energy).
   IAL Pick the Graph: IB P1 HL 15 May TZ2 Q26, 04 Nov Q34 (number against angle); IAL 98 V = Q/4πε₀r; the closest-approach
   working in WPH14 Oct 2020 Q14(c) and Jun 2022 Q16(b)(i) (d against Eₖ and against Z).
   Calculations: IB P2 HL 16 May Q11(a)(i), 09 May TZ2 QB4 part 1(d) (closest approach); 26 May TZ3 Q7(a) R (Z from it);
   18 Nov Q6(b)(ii) (Eₖ to reach a separation); P1A HL 25 May TZ2 Q33 R (accelerated through a p.d.); P1 HL 24 Nov Q40 R,
   20 Nov Q38 (A from R); P2 HL 17 Nov Q3(d)(i) (R by ratio); 18 Nov Q6(a)(i), 20 Nov Q10(c) (density); 19 May TZ1 Q2(a)(iv)
   (R from the onset of deviations); P1 HL 12 May TZ1 Q30, 20 Nov Q21 (λ from two levels); 21 May TZ1 Q20 (frequencies
   from level spacings); 25 Nov TZ1 Q33 R, 23 May TZ2 Q40 R (E = −13.6/n² eV); 17 May TZ2 Q38 (Bohr speed). IAL WPH14 Oct 2020
   Q14(c), Jun 2022 Q16(b)(i), Oct 2023 Q15(a) (closest approach, by W = VQ and V = Q/4πε₀r).
   Model answers and feedback worded from the mark schemes: IAL WPH14 January 2020 Q15, October 2020 Q14, October 2021 Q13,
   June 2022 Q16, October 2022 Q15; IB P2 HL November 2010 A5, May 2016 Q11, May 2018 TZ2 Q9, November 2018 Q6, May 2019
   TZ1 Q2, November 2020 Q10, May 2009 TZ2 B4 ("discrete energy levels", "photon energy equals the difference in energy").
   The numbers avoid the animations' fixed ones (gold at 5.0 MeV; silver and copper at 5.0 MeV; hydrogen in energy-levels).
   Constants as the data booklets give them: k = 8.99 × 10⁹ N m² C⁻², ε₀ = 8.85 × 10⁻¹² F m⁻¹, e = 1.60 × 10⁻¹⁹ C,
   R₀ = 1.20 × 10⁻¹⁵ m, u = 1.661 × 10⁻²⁷ kg, h = 6.63 × 10⁻³⁴ J s, c = 3.00 × 10⁸ m s⁻¹, mₑ = 9.11 × 10⁻³¹ kg. */
const LV='%%LV%%',IB=LV==='ib';
const ANIM='animations/rutherford-scattering.html',LQ='level='+LV;
const HLB='<b class="ta" title="Higher level only">HL</b>',HLT=IB?HLB+' ':'';
const K=8.99e9,EC=1.60e-19,QA=3.20e-19,FPE=4*Math.PI*8.85e-12,R0=1.20e-15,UM=1.661e-27,HP=6.63e-34,CL=3.00e8,ME=9.11e-31;
const R3=x=>+(+x).toPrecision(3),R4=x=>+(+x).toPrecision(4);
const SUP={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
// sci(x, sf): 1.29 × 10⁻¹⁴ for a number in a question or working (default 3 significant figures)
const sci=(x,sf)=>{if(x===0)return '0';const p=(+x).toExponential((sf||3)-1).split('e'),e=+p[1];return e===0?p[0]:p[0]+' × 10'+String(e).split('').map(c=>SUP[c]).join('');};
const s4=x=>sci(x,4);
const wk=(g,st)=>g.join('<br>')+'||'+st.join('<br>');
const EK='E<sub>k</sub>',KS='8.99 × 10⁹',ES='1.60 × 10⁻¹⁹',QAS='3.20 × 10⁻¹⁹',P4='4π × 8.85 × 10⁻¹²',THIRD='<sup>⅓</sup>',HS='6.63 × 10⁻³⁴',CS='3.00 × 10⁸';
const mev=e=>e.toFixed(1);
const eV=x=>(x<0?'−':'')+Math.abs(x).toFixed(2);
// a nuclide written with its mass number over its atomic number
function N(A,Z,X){return '<span class="nuc" aria-label="'+X+', mass number '+A+', atomic number '+Z+'"><span class="nuc-n" aria-hidden="true"><span>'+A+'</span><span>'+Z+'</span></span><span aria-hidden="true">'+X+'</span></span>';}
// Which Row?: a header row above the options; each option is one row of the table, so shuffling keeps it a table
const rowQ=o=>{const n=o.cols.length,row=c=>'<span class="row-opt" style="--nc:'+n+'">'+c.map(x=>'<span>'+x+'</span>').join('')+'</span>';
  return {title:o.title,ctx:o.ctx,q:o.q,pre:(o.pre||'')+'<div class="row-head" style="--nc:'+n+'" aria-hidden="true">'+o.cols.map(x=>'<span>'+x+'</span>').join('')+'</div>',
    options:o.rows.map(r=>({text:row(r.c),correct:r.ok,why:r.why})),explain:o.explain};};
// Pick the Graph sketches are drawn 150 wide; skTall() stretches each one taller (SK_TALL times) without stretching its text or lines
const SK_TALL=1.7;
function skTall(svg){
  if(svg.dataset.tall)return;const vb=(svg.getAttribute('viewBox')||'').split(/[ ,]+/).map(Number);if(vb.length<4||vb[3]<80)return;
  const k=SK_TALL,Y=v=>+(v*k).toFixed(1);svg.dataset.tall='1';svg.classList.add('sk-tall');
  svg.setAttribute('viewBox',vb[0]+','+vb[1]+','+vb[2]+','+Y(vb[3]));
  const ys={M:[1],L:[1],T:[1],V:[0],H:[],C:[1,3,5],S:[1,3],Q:[1,3],A:[1,6],Z:[]};
  svg.querySelectorAll('path').forEach(p=>{let cmd='',i=0;
    p.setAttribute('d',(p.getAttribute('d')||'').replace(/[A-Za-z]|-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?/g,t=>{
      if(/[A-Za-z]/.test(t)){cmd=t.toUpperCase();i=0;return t;}
      const ix=ys[cmd]||[],n=({M:2,L:2,T:2,V:1,H:1,C:6,S:4,Q:4,A:7})[cmd]||2,j=i%n;i++;return ix.includes(j)?String(Y(+t)):t;}));});
  svg.querySelectorAll('line').forEach(l=>['y1','y2'].forEach(a=>{if(l.hasAttribute(a))l.setAttribute(a,Y(+l.getAttribute(a)));}));
  svg.querySelectorAll('circle,ellipse').forEach(c=>{if(c.hasAttribute('cy'))c.setAttribute('cy',Y(+c.getAttribute('cy')));if(c.hasAttribute('ry'))c.setAttribute('ry',Y(+c.getAttribute('ry')));});
  svg.querySelectorAll('rect').forEach(r=>['y','height'].forEach(a=>{if(r.hasAttribute(a))r.setAttribute(a,Y(+r.getAttribute(a)));}));
  svg.querySelectorAll('text').forEach(t=>{if(t.hasAttribute('y'))t.setAttribute('y',((+t.getAttribute('y')-8)*k+8).toFixed(1));});
}
const sketchQs=panel=>{const host=document.getElementById('panel-'+panel);if(!host)return;
  const run=()=>$$('.qc-item',host).forEach(b=>{if(b.querySelector('.pred-opt svg')){b.classList.add('qc-sketch');$$('.pred-opt svg.sk',b).forEach(skTall);}});
  run();new MutationObserver(run).observe(host,{childList:true,subtree:true});};

// kinetic energy in MeV → J, two lines
const ekLines=E=>{const j=R4(E*1e6*EC);return {j:j,lines:[EK+' = '+mev(E)+' × 10⁶ × '+ES,EK+' = '+s4(j)+' J']};};
// distance of closest approach head-on, from E_k in J and the proton number Z: the lines of working at this level
// (IB by E_k = kq₁q₂/d, IAL by W = VQ then V = Q/4πε₀r, as each board's mark schemes do)
function closest(j,Z){
  if(IB){
    const qq=R4(QA*Z*EC),d=R4(K*qq/j);
    return {d:d,lines:['q₁q₂ = '+QAS+' × '+Z+' × '+ES,'q₁q₂ = '+s4(qq)+' C²',EK+' = [[kq₁q₂|d]]',s4(j)+' = [['+KS+' × '+s4(qq)+'|d]]','d = [['+KS+' × '+s4(qq)+'|'+s4(j)+']]','d = '+sci(d)+' m']};
  }
  const V=R4(j/QA),Q=R4(Z*EC),r=R4(Q/(FPE*V));
  return {d:r,lines:['W = VQ',s4(j)+' = '+QAS+'V','V = [['+s4(j)+'|'+QAS+']]','V = '+s4(V)+' V','V = [[Q|4πε₀r]]',s4(V)+' = [['+s4(Q)+'|'+P4+'r]]','r = [['+s4(Q)+'|'+P4+' × '+s4(V)+']]','r = '+sci(r)+' m']};
}
const DS=IB?'d':'r';
const KH=IB?'At the closest point all the kinetic energy has become electric potential energy: '+EK+' = [[kq₁q₂|d]], with q₁ = 2e for the alpha particle and q₂ = Ze for the nucleus.'
  :'At the closest point all the kinetic energy has been transferred: '+EK+' = VQ with Q = 2e, and V = [[Q|4πε₀r]] with Q = Ze for the nucleus.';

/* ---- small pictures (SVG numbers written with commas: FR() would join "0 150") ---- */
// number detected against angle, for Pick the Graph
const angSk=d=>'<svg class="sk" viewBox="0,0,150,82" aria-hidden="true"><path d="M16,6 V70 H146" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="'+d+'" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round"/><text x="6" y="12" class="sk-t">N</text><text x="14" y="80" class="sk-t">0</text><text x="128" y="80" class="sk-t">180°</text></svg>';
// a sketch graph: f(u) for u from 0 to 1, values 0 to 1 (both axes start at zero)
const skPath=f=>{let d='';for(let i=0;i<=60;i++){const u=i/60,x=18+u*126,y=70-58*Math.max(-0.05,Math.min(1.05,f(u)));d+=(i?'L':'M')+x.toFixed(1)+','+y.toFixed(1);}return d;};
const skg=(f,yl,xl)=>'<svg class="sk" viewBox="0,0,150,84" aria-hidden="true"><path d="M16,4V72M14,70H146" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="'+skPath(f)+'" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round"/><text x="20" y="11" class="sk-t">'+yl+'</text><text x="126" y="82" class="sk-t">'+xl+'</text><text x="6" y="80" class="sk-t">0</text></svg>';
// an energy-level diagram: levels in eV (ground state first), drawn to scale from 0 down to lo, except that levels are
// kept at least 20 units apart so their labels never overlap (as exam diagrams do)
function levelDiag(E,name,lo){
  const W=300,top=12,H=170,lin=e=>top+(e/lo)*(H-top-12),ys=[];
  E.forEach((e,i)=>{ys.push(i?Math.min(lin(e),ys[i-1]-20):lin(e));});
  const y0=Math.min(top,ys[ys.length-1]-18),f=v=>v.toFixed(1);
  let s='<svg class="lvl" viewBox="0,'+f(Math.min(0,y0-8))+','+W+','+f(H-Math.min(0,y0-8))+'" role="img" aria-label="Energy level diagram of '+name+': '+E.map((e,i)=>'n = '+(i+1)+' at '+eV(e)+' electronvolts').join(', ')+'">';
  s+='<line x1="70" x2="230" y1="'+f(y0)+'" y2="'+f(y0)+'" stroke="currentColor" stroke-width="1" stroke-dasharray="4,4"/><text x="238" y="'+f(y0+4)+'" class="lv-t">0 eV</text>';
  E.forEach((e,i)=>{s+='<line x1="70" x2="230" y1="'+f(ys[i])+'" y2="'+f(ys[i])+'" stroke="var(--accent)" stroke-width="2.5"/><text x="10" y="'+f(ys[i]+4)+'" class="lv-t">n = '+(i+1)+'</text><text x="238" y="'+f(ys[i]+4)+'" class="lv-t">'+eV(e)+' eV</text>';});
  return s+'</svg>';
}
// a line spectrum on a wavelength scale: positions from 0 (short) to 1 (long)
const specSk=xs=>'<svg class="sk" viewBox="0,0,150,62" aria-hidden="true"><rect x="10" y="8" width="132" height="30" fill="currentColor" opacity=".08"/>'+xs.map(x=>'<line x1="'+(10+132*x).toFixed(1)+'" x2="'+(10+132*x).toFixed(1)+'" y1="8" y2="38" stroke="var(--accent)" stroke-width="3"/>').join('')+'<path d="M10,46 H142 M136,42 L142,46 L136,50" fill="none" stroke="currentColor" stroke-width="1.2"/><text x="44" y="60" class="sk-t">wavelength</text></svg>';
// a made-up atom X with four levels, and a three-level atom Y (not hydrogen, which the animation uses)
const LX=[-7.2,-3.0,-1.6,-1.0],LY=[-4.5,-1.5,-0.5];
const DX=levelDiag(LX,'atom X',-8),DY=levelDiag(LY,'atom Y',-5);

/* ================= 1. THE EXPERIMENT (frame part=foil) ================= */
exploreFrameQ('experiment','The Geiger–Marsden experiment','Drag the detector round the gold foil and press <b>Play</b>. Watch the counts under 10°, from 10° to 90° and over 90°, and read the observation and conclusion for each place. Then switch the model of the atom to <b>Plum pudding</b> to see what Thomson’s model predicts. Then press <b>Questions</b> in the animation for questions on the paths and where the detector counts most.',
  ANIM,'part=foil&'+LQ,'Alpha scattering animation: alpha particles fired at a thin gold foil in a vacuum chamber, with a detector moved round the foil','alpha scattering');

/* ================= 3. NEAR A NUCLEUS (frame part=nucleus) ================= */
exploreFrameQ('nucleus','One alpha particle, one nucleus','Aim an alpha particle past the nucleus (drag it or use the slider) and press <b>Fire</b>. The closer to the centre you aim, the more it is deflected; head-on it stops at the distance of closest approach and comes straight back. Watch kinetic energy become electric potential energy on the graph.'+(IB?' At HL, raise the energy until the alpha particle reaches the nucleus, where the strong nuclear force acts.':'')+' Then press <b>Questions</b> in the animation: pick or draw the path of a second alpha particle'+(IB?', and say how the deflection changes.':'.'),
  ANIM,'part=nucleus&'+LQ,'Alpha particles fired past one nucleus, drawn to scale in femtometres, with a graph of kinetic and potential energy against distance','alpha scattering');

/* ================= 4. ENERGY LEVELS AND SPECTRA (IB only: frame energy-levels.html) ================= */
if(IB){
  exploreFrameQ('spectra','Energy levels and line spectra','Click a level to move the electron up, then press <b>Play</b>: each photon it gives out on the way down makes one line in the emission spectrum, with E = hf equal to the difference in energy between the levels. Switch <b>Spectrum</b> to Absorption to see the dark lines at the same wavelengths. Then switch <b>Picture</b> to Three spectra and press <b>Play</b>: one lamp gives a continuous, an absorption and an emission spectrum. Switch the lamp off or take the gas away and predict what changes.'+(IB?' At HL, switch <b>Picture</b> to the Bohr atom.':'')+' Then press <b>Questions</b>.',
    'animations/energy-levels.html',LQ,'Energy levels animation: an atom’s energy levels beside a gas, prism and screen, with the emission and absorption spectra','energy levels');
  // Star Spectra (Alex, 10 Dec 2026): the animation's second part, which elements are in a star (it replaced the Star spectrum button)
  exploreFrameQ('star','Which elements are in this star?','Light from a star has dark lines where atoms in its outer layers absorbed photons. Move the ruler across to compare the dark lines with each element’s emission spectrum, tick the elements in the star and press <b>Check</b>. An element is there only if <b>every</b> one of its lines is dark. Then press <b>New star</b>.',
    'animations/energy-levels.html','show=star&'+LQ,'A star’s spectrum with dark lines above the emission spectra of hydrogen, helium, sodium, magnesium and calcium','energy levels');
}

/* ================= 5. CALCULATIONS: every equation, one question on screen, Next question cycles its kinds ================= */
// Closest approach. Q1: d from E_k for a given nucleus (a rearrangement). Q2: turned round (Z from d; E_k to reach a
// separation) or alphas accelerated through a p.d.
const NUC=[['platinum',78],['lead',82],['tin',50],['uranium',92],['nickel',28],['tantalum',73]];
const ca_q1=rnd=>{
  if(rnd()<0.35){
    const j=ekLines(5.8),c=closest(j.j,26);
    return {q:'A Mars rover’s alpha particle spectrometer fires 5.8 MeV alpha particles at a rock. Calculate the distance of closest approach of an alpha particle heading straight for an iron nucleus (Z = 26).',unit:'m',answer:R3(c.d),hints:[KH],
      working:wk([EK+' = 5.8 MeV','Z = 26',DS+' = ?'],j.lines.concat(c.lines))};}
  const n=calcPick(rnd,NUC),E=calcPick(rnd,[4.2,5.5,6.0,7.7,8.8]),j=ekLines(E),c=closest(j.j,n[1]);
  return {q:'An alpha particle with kinetic energy '+mev(E)+' MeV is fired head-on at a '+n[0]+' nucleus (Z = '+n[1]+'). Calculate the distance of closest approach.',unit:'m',answer:R3(c.d),hints:[KH],
    working:wk([EK+' = '+mev(E)+' MeV','Z = '+n[1],DS+' = ?'],j.lines.concat(c.lines))};};
const ca_q2=rnd=>{
  const v=rnd();
  if(v<0.34){
    const n=calcPick(rnd,[['tin',50],['tantalum',73],['platinum',78],['lead',82],['uranium',92]]),E=calcPick(rnd,[6.2,7.7,8.4]),j=ekLines(E);
    const d=R3(IB?K*QA*n[1]*EC/j.j:n[1]*EC/(FPE*j.j/QA)),ds=sci(d);let L;
    if(IB){const q2=R4(j.j*d/(K*QA));
      L=[EK+' = [[kq₁q₂|d]]',s4(j.j)+' = [['+KS+' × '+QAS+' × q₂|'+ds+']]','q₂ = [['+s4(j.j)+' × '+ds+'|'+KS+' × '+QAS+']]','q₂ = '+s4(q2)+' C','Z = [['+s4(q2)+'|'+ES+']]','Z = '+(q2/EC).toFixed(1),'Z = '+n[1]];}
    else{const V=R4(j.j/QA),Q=R4(FPE*d*V);
      L=['W = VQ',s4(j.j)+' = '+QAS+'V','V = '+s4(V)+' V','V = [[Q|4πε₀r]]',s4(V)+' = [[Q|'+P4+' × '+ds+']]','Q = '+P4+' × '+ds+' × '+s4(V),'Q = '+s4(Q)+' C','Z = [['+s4(Q)+'|'+ES+']]','Z = '+(Q/EC).toFixed(1),'Z = '+n[1]];}
    return {q:'Alpha particles with kinetic energy '+mev(E)+' MeV are fired at a thin metal foil. Head-on, they get no closer than '+ds+' m to the centre of a nucleus. Determine the proton number of the metal.',unit:'',answer:n[1],
      hints:[KH,'The charge on the nucleus is Ze: divide it by e to find Z.'],working:wk([EK+' = '+mev(E)+' MeV',DS+' = '+ds+' m','Z = ?'],j.lines.concat(L))};}
  if(v<0.67){
    const n=calcPick(rnd,[['lead',82,9.0],['tin',50,8.0],['calcium',20,6.0],['aluminium',13,5.0]]),s=n[2]*1e-15,ss=n[2].toFixed(1)+' × 10⁻¹⁵';let L,j;
    if(IB){const qq=R4(QA*n[1]*EC);j=R4(K*qq/s);
      L=['q₁q₂ = '+QAS+' × '+n[1]+' × '+ES,'q₁q₂ = '+s4(qq)+' C²',EK+' = [[kq₁q₂|d]]',EK+' = [['+KS+' × '+s4(qq)+'|'+ss+']]',EK+' = '+s4(j)+' J'];}
    else{const Q=R4(n[1]*EC),V=R4(Q/(FPE*s));j=R4(V*QA);
      L=['V = [[Q|4πε₀r]]','V = [['+s4(Q)+'|'+P4+' × '+ss+']]','V = '+s4(V)+' V','W = VQ','W = '+s4(V)+' × '+QAS,'W = '+s4(j)+' J'];}
    const M=R3(j/(1e6*EC));
    return {q:'What kinetic energy, in MeV, must an alpha particle have to get within '+ss+' m of the centre of a '+n[0]+' nucleus (Z = '+n[1]+') in a head-on collision?',unit:'MeV',answer:M,
      hints:[KH,'Change joules to MeV: 1 MeV = 1.60 × 10⁻¹³ J.'],working:wk([DS+' = '+ss+' m','Z = '+n[1],EK+' = ?'],L.concat([EK+' = [['+s4(j)+'|1.60 × 10⁻¹³]]',EK+' = '+M+' MeV']))};}
  const n=calcPick(rnd,NUC),U=calcPick(rnd,[2.0,3.0,3.5,4.0]),j=R4(QA*U*1e6),c=closest(j,n[1]);
  return {q:'Alpha particles are accelerated from rest through a potential difference of '+U.toFixed(1)+' MV, then fired head-on at '+n[0]+' nuclei (Z = '+n[1]+'). Calculate the distance of closest approach.',unit:'m',answer:R3(c.d),
    hints:['The alpha particle has charge 2e, so it gains '+EK+' = '+(IB?'qV':'VQ')+'.',KH],
    working:wk(['V = '+U.toFixed(1)+' × 10⁶ V','Z = '+n[1],DS+' = ?'],[(IB?EK+' = qV':EK+' = VQ'),EK+' = '+QAS+' × '+U.toFixed(1)+' × 10⁶',EK+' = '+s4(j)+' J'].concat(c.lines))};};

// IB SL: photons from energy levels. Q1: the wavelength for a transition between two levels. Q2: a level from a line.
const ATOMS=[['atom X',LX],['a sodium-like atom',[-5.14,-3.04,-1.95,-1.39]],['a mercury-like atom',[-10.4,-5.5,-3.7,-2.7]],['a helium ion',[-54.4,-13.6,-6.04,-3.40]]];
const pl_a=rnd=>{
  const a=calcPick(rnd,ATOMS),pr=calcPick(rnd,[[4,1],[3,1],[2,1],[3,2],[4,2],[4,3]]),Eu=a[1][pr[0]-1],El=a[1][pr[1]-1];
  const dE=R4(Eu-El),J=R4(dE*EC),f=R4(J/HP),lam=R4(CL/f),nm=R3(lam*1e9);
  return {q:'In '+a[0]+', an electron falls from the level at '+eV(Eu)+' eV to the level at '+eV(El)+' eV. Calculate the wavelength of the photon emitted, in nm.',unit:'nm',answer:nm,
    hints:['The photon energy equals the difference in energy between the levels. Change it from eV to J: × 1.60 × 10⁻¹⁹.','E = hf, then c = fλ.'],
    working:wk(['upper level = '+eV(Eu)+' eV','lower level = '+eV(El)+' eV','λ = ?'],['E = '+eV(Eu)+' − ('+eV(El)+')','E = '+dE.toFixed(2)+' eV','E = '+dE.toFixed(2)+' × '+ES,'E = '+s4(J)+' J','E = hf',s4(J)+' = '+HS+' × f','f = [['+s4(J)+'|'+HS+']]','f = '+s4(f)+' Hz','c = fλ',CS+' = '+s4(f)+' × λ','λ = [['+CS+'|'+s4(f)+']]','λ = '+s4(lam)+' m','λ = '+nm+' nm'])};
};
const pl_b=rnd=>{
  const El=calcPick(rnd,[-3.40,-5.14,-4.20,-6.00]),nm=calcPick(rnd,[410,486,589,656,700]),lam=nm*1e-9,f=R4(CL/lam),J=R4(HP*f),dE=R4(J/EC),Eu=R3(El+dE);
  return {q:'A line in the emission spectrum of a gas has a wavelength of '+nm+' nm. It is emitted when an electron falls to the level at '+eV(El)+' eV. Determine the energy of the level the electron fell from, in eV.',unit:'eV',answer:Eu,
    hints:['c = fλ gives the frequency, then E = hf gives the photon energy in J. Divide by 1.60 × 10⁻¹⁹ for eV.','The upper level is higher (less negative) than '+eV(El)+' eV by the photon energy.'],
    working:wk(['λ = '+nm+' × 10⁻⁹ m','lower level = '+eV(El)+' eV','upper level = ?'],['c = fλ',CS+' = f × '+nm+' × 10⁻⁹','f = [['+CS+'|'+nm+' × 10⁻⁹]]','f = '+s4(f)+' Hz','E = hf','E = '+HS+' × '+s4(f),'E = '+s4(J)+' J','E = [['+s4(J)+'|'+ES+']]','E = '+dE.toFixed(3)+' eV','upper level = '+eV(El)+' + '+dE.toFixed(3),'upper level = '+(Eu<0?'−':'')+Math.abs(Eu)+' eV'])};
};
// IB HL: the Bohr model. Q1: a hydrogen transition from E = −13.6/n² eV. Q2: the speed of the electron from mvr = nh/2π.
const bo_a=rnd=>{
  const pr=calcPick(rnd,[[5,2],[6,2],[3,1],[4,3],[5,3],[2,1]]),Eu=R4(-13.6/(pr[0]*pr[0])),El=R4(-13.6/(pr[1]*pr[1])),dE=R4(Eu-El),J=R4(dE*EC),lam=R4(HP*CL/J),nm=R3(lam*1e9);
  return {q:FR('In the Bohr model of hydrogen, calculate the wavelength of the photon emitted when the electron moves from n = '+pr[0]+' to n = '+pr[1]+', in nm.'),unit:'nm',answer:nm,
    hints:['Find the energy of each level, then the difference.','E = hf and c = fλ give λ = [[hc|E]] with E in joules.'],
    working:wk(['n = '+pr[0]+' to n = '+pr[1],'λ = ?'],['E<sub>'+pr[0]+'</sub> = −[[13.6|'+pr[0]+'²]]','E<sub>'+pr[0]+'</sub> = '+eV(Eu)+' eV','E<sub>'+pr[1]+'</sub> = −[[13.6|'+pr[1]+'²]]','E<sub>'+pr[1]+'</sub> = '+eV(El)+' eV','E = '+eV(Eu)+' − ('+eV(El)+')','E = '+dE.toFixed(3)+' eV','E = '+dE.toFixed(3)+' × '+ES,'E = '+s4(J)+' J','λ = [[hc|E]]','λ = [['+HS+' × '+CS+'|'+s4(J)+']]','λ = '+s4(lam)+' m','λ = '+nm+' nm'])};
};
const bo_b=rnd=>{
  const n=calcPick(rnd,[1,2,3,4]),r=R3(5.29e-11*n*n),v=R3(n*HP/(2*Math.PI*ME*r));
  return {q:'In the Bohr model of hydrogen, the electron in level n = '+n+' orbits at a radius of '+sci(r)+' m. Calculate the speed of the electron. The mass of an electron is 9.11 × 10⁻³¹ kg.',unit:'m s⁻¹',answer:v,
    hints:['The angular momentum mvr is quantized.','Rearrange for v.'],
    working:wk(['n = '+n,'r = '+sci(r)+' m','m = 9.11 × 10⁻³¹ kg','v = ?'],['mvr = [[nh|2π]]','9.11 × 10⁻³¹ × v × '+sci(r)+' = [['+n+' × '+HS+'|2π]]','v = [['+n+' × '+HS+'|2π × 9.11 × 10⁻³¹ × '+sci(r)+']]','v = '+sci(v)+' m s⁻¹'])};
};
// IB HL: R = R₀A⅓ and nuclear density. Q1: A from R, or R by ratio. Q2: density, or R from the onset of deviations.
const nr_q1=rnd=>{
  if(rnd()<0.5){
    const A=calcPick(rnd,[27,64,125,216]),c=Math.round(Math.cbrt(A)),R=(1.2*c).toFixed(2);
    return {q:'A nucleus has a radius of '+R+' × 10⁻¹⁵ m. Determine its nucleon number.',unit:'',answer:A,hints:['R = R₀A'+THIRD+', with R₀ = 1.20 × 10⁻¹⁵ m. Find A'+THIRD+' first, then cube it.'],
      working:wk(['R = '+R+' × 10⁻¹⁵ m','A = ?'],['R = R₀A'+THIRD,R+' × 10⁻¹⁵ = 1.20 × 10⁻¹⁵ × A'+THIRD,'A'+THIRD+' = [['+R+' × 10⁻¹⁵|1.20 × 10⁻¹⁵]]','A'+THIRD+' = '+c.toFixed(3),'A = '+c.toFixed(3)+'³','A = '+A])};}
  const n=calcPick(rnd,[['zinc-64',64],['tin-120',120],['barium-138',138],['lead-208',208]]),q=R4(Math.cbrt(n[1]/16)),R=R3(3.02*q);
  return {q:'The radius of an oxygen-16 nucleus is 3.02 fm. Find the radius of a '+n[0]+' nucleus, without using the value of R₀.',unit:'fm',answer:R,hints:['Divide R = R₀A'+THIRD+' for one nucleus by the same equation for the other: R₀ cancels.'],
    working:wk(['R₁ = 3.02 fm','A₁ = 16','A₂ = '+n[1],'R₂ = ?'],['[[R₂|R₁]] = ([[A₂|A₁]])'+THIRD,'[[R₂|3.02]] = ([['+n[1]+'|16]])'+THIRD,'[[R₂|3.02]] = '+q.toFixed(3),'R₂ = 3.02 × '+q.toFixed(3),'R₂ = '+R+' fm'])};};
const nr_q2=rnd=>{
  if(rnd()<0.5){
    const n=calcPick(rnd,[['iron-56',56],['tin-120',120],['lead-208',208],['calcium-40',40]]),R=R4(R0*Math.cbrt(n[1])),m=R4(n[1]*UM),V=R4(4/3*Math.PI*R*R*R),rho=R3(m/V);
    return {q:'Estimate the density of a '+n[0]+' nucleus. The mass of a nucleon is about 1.661 × 10⁻²⁷ kg.',unit:'kg m⁻³',answer:rho,hints:['Find R from R = R₀A'+THIRD+', then the volume of a sphere, [[4|3]]πR³.','The mass is about A × 1.661 × 10⁻²⁷ kg.'],
      working:wk(['A = '+n[1],'R₀ = 1.20 × 10⁻¹⁵ m','ρ = ?'],['R = R₀A'+THIRD,'R = 1.20 × 10⁻¹⁵ × '+n[1]+THIRD,'R = '+s4(R)+' m','m = '+n[1]+' × 1.661 × 10⁻²⁷','m = '+s4(m)+' kg','V = [[4|3]]πR³','V = [[4|3]]π × ('+s4(R)+')³','V = '+s4(V)+' m³','ρ = [[m|V]]','ρ = [['+s4(m)+'|'+s4(V)+']]','ρ = '+sci(rho)+' kg m⁻³'])};}
  const n=calcPick(rnd,[['aluminium-27',13,27],['calcium-40',20,40],['iron-56',26,56],['tin-120',50,120]]),Rt=R0*Math.cbrt(n[2]),E=R3(K*QA*n[1]*EC/Rt/(1e6*EC)),j=ekLines(E),c=closest(j.j,n[1]);
  c.lines[c.lines.length-1]='R ≈ d = '+sci(c.d)+' m';
  return {q:'Alpha particles are scattered by '+n[0]+' nuclei (Z = '+n[1]+'). Deviations from Rutherford scattering are first seen when the kinetic energy of the alpha particles reaches '+E+' MeV. Estimate the radius of the nucleus.',unit:'m',answer:R3(c.d),
    hints:['Deviations start when the distance of closest approach head-on is about the radius of the nucleus, as the strong force then acts.',KH],
    working:wk([EK+' = '+E+' MeV','Z = '+n[1],'R = ?'],j.lines.concat(c.lines))};};
{
  const NP='';
  $('#panel-calc .acts').insertAdjacentHTML('beforebegin','<p class="consts"><b>Constants:</b> '+(IB?'h = 6.63 × 10⁻³⁴ J s, c = 3.00 × 10⁸ m s⁻¹, e = 1.60 × 10⁻¹⁹ C, k = 8.99 × 10⁹ N m² C⁻², R₀ = 1.20 × 10⁻¹⁵ m. 1 fm = 10⁻¹⁵ m.':'k = 8.99 × 10⁹ N m² C⁻², ε₀ = 8.85 × 10⁻¹² F m⁻¹, e = 1.60 × 10⁻¹⁹ C.')+'<br>Where an answer has a × 10 box, type the power of ten in it. Give answers to 3 s.f.</p>');
  if(IB){
    calcAct('calc','Photons from energy levels','',Object.assign([calcFix(pl_a,41)],{cycle:[pl_a,pl_b]}),null,null,['The photon energy equals the difference in energy between the levels.']);
    calcAct('calc',HLB+' The Bohr model of hydrogen','HL only.',Object.assign([calcFix(bo_a,43)],{cycle:[bo_a,bo_b]}),null,'E = −[[13.6|n²]] eV and mvr = [[nh|2π]]');
  }
  calcAct('calc',HLT+'Distance of closest approach',(IB?'HL only.':''),Object.assign([calcFix(ca_q1,21)],{cycle:[ca_q1,ca_q2]}));
  if(IB){
    calcAct('calc',HLB+' Nuclear radius and density','HL only.',Object.assign([calcFix(nr_q1,31)],{cycle:[nr_q1,nr_q2]}));
    pairActs('calc',0,1);   // the two energy-level cards
    pairActs('calc',0,1);   // closest approach and nuclear size (the first two cards are now one pair, so these are 0 and 1)
  }
}

/* ================= 6. EXPLAIN (MC: definitions and statements) ================= */
quickCheck('explain','Which statement?',IB?[
  {title:'Statements',ctx:'I. The nucleus is very small compared with the atom.<br>II. The nucleus is positively charged.<br>III. The nucleus contains protons and neutrons.',
    q:'Which of these did the Geiger–Marsden–Rutherford experiment show?',
    options:[{text:'I and II only',correct:true},
      {text:'I only',why:'The alpha particles that come straight back are repelled by the nucleus, so the experiment also shows that the nucleus is positively charged.'},
      {text:'II and III only',why:'The experiment shows the nucleus is very small, so I is right. It says nothing about what the nucleus is made of.'},
      {text:'I, II and III',why:'Scattering alpha particles says nothing about what the nucleus is made of: the neutron was found about twenty years later.'}],
    explain:'Most alpha particles pass straight through and very few come back, so the nucleus is tiny, dense and positively charged. Nothing in the experiment shows protons or neutrons.'},
  {title:'Thomson’s model',q:'Which claim of the plum pudding model did the experiment show to be wrong?',
    options:[{text:'The positive charge fills the whole atom',correct:true},
      {text:'Atoms contain electrons',why:'Both models have electrons: Thomson had discovered them. What the experiment ruled out was positive charge spread through the whole atom.'},
      {text:'Atoms are electrically neutral',why:'Both models have neutral atoms. It is where the positive charge sits that changed.'},
      {text:'Most of the atom is empty space',why:'That is the nuclear model’s claim, not Thomson’s: his atom was filled with positive charge.'}],
    explain:'Charge spread through the whole atom could only deflect an alpha particle by a tiny angle. The large deflections showed that the positive charge is concentrated in a very small nucleus.'},
  {title:'Nuclear notation',q:FR('An ion of iron has 26 protons, 30 neutrons and 23 electrons. Which is the ion?'),
    options:[{text:N(56,26,'Fe')+'<sup>3+</sup>',correct:true},
      {text:N(30,26,'Fe')+'<sup>3+</sup>',why:'The top number is the nucleon number: protons + neutrons = 26 + 30 = 56.'},
      {text:N(56,26,'Fe')+'<sup>3−</sup>',why:'It has 3 fewer electrons than protons, so its charge is positive: +3.'},
      {text:N(56,23,'Fe')+'<sup>3+</sup>',why:'The bottom number is the proton number, 26. Electrons are not counted in it.'}],
    explain:'Nucleon number A = 26 + 30 = 56 on top, proton number Z = 26 underneath. 26 protons and 23 electrons leave a charge of +3e.'},
  {title:'Energy levels',q:'Which observation is evidence that an electron in an atom can only have discrete energies?',
    options:[{text:'A gas gives an emission spectrum of separate lines at particular wavelengths',correct:true},
      {text:'A hot solid gives a continuous spectrum',why:'A continuous spectrum has every wavelength, so it shows no discrete energy levels.'},
      {text:'Ultraviolet light releases electrons from a metal surface',why:'That is the photoelectric effect: evidence that light comes in photons, not for the levels in an atom.'},
      {text:'Alpha particles are scattered by a thin gold foil',why:'That is evidence for the nucleus, not for the energy levels of the electrons.'}],
    explain:'Each line is a photon whose energy equals the difference in energy between two levels (E = hf). Only certain wavelengths appear, in emission and in absorption, so the energy levels are discrete.'},
  {title:HLB+' High energies',q:'Alpha particles of higher and higher energy are fired at a thin foil. Above a certain energy, fewer are scattered through large angles than Rutherford’s model predicts. Why?',
    options:[{text:'They get close enough to the nucleus for the strong nuclear force to act',correct:true},
      {text:'Faster alpha particles are not repelled by the nucleus',why:'The electric repulsion at a given distance does not depend on speed. Faster alpha particles just get closer before they turn.'},
      {text:'The electrons start to deflect them',why:'Electrons are far too light to deflect an alpha particle much, at any energy.'},
      {text:'They go too fast to be deflected at all',why:'Rutherford’s model already allows for the energy. It fails only when the alpha particle reaches the nucleus, where a second force acts.'}],
    explain:'At closest approach the alpha particle is now within range of the strong nuclear force, so the electric force is no longer the only force and the scattering deviates from Rutherford’s. The energy at which this starts gives the nuclear radius, as the distance of closest approach.'}
]:[
  {title:'Not a conclusion',q:'Which of these is not a valid conclusion from the alpha particle scattering experiment?',
    options:[{text:'The nucleus contains protons and neutrons',correct:true},
      {text:'Most of the atom is empty space',why:'That is a valid conclusion: most alpha particles pass straight through, undeviated.'},
      {text:'Most of the mass is in a very small region',why:'That is a valid conclusion: a very few alpha particles are deviated by more than 90°.'},
      {text:'There is a concentration of charge in the atom',why:'That is a valid conclusion: alpha particles are deflected, so there is charge to repel them.'}],
    explain:'Scattering alpha particles shows a tiny, massive, charged nucleus. It says nothing about what the nucleus is made of: the neutron was found about twenty years later.'},
  {title:'The vacuum',q:'Why is the apparatus kept in a vacuum?',
    options:[{text:'So the air does not stop the alpha particles reaching the detector',correct:true},
      {text:'So the gold foil does not react with the air',why:'Gold does not react with air. The vacuum is there for the alpha particles: they travel only a few centimetres in air.'},
      {text:'To keep the radioactive source safe to handle',why:'The lead block round the source does that. The vacuum is there because alpha particles are stopped by a few centimetres of air.'},
      {text:'So that the alpha particles speed up',why:'Nothing speeds them up in the chamber. Without a vacuum, collisions with air molecules would absorb or scatter them before they reached the detector.'}],
    explain:'Alpha particles are strongly ionising, so their range in air is only a few centimetres. In a vacuum there are no collisions with air molecules, so the air does not stop them reaching the foil and the detector.'},
  {title:'The foil',q:'Why must the gold foil be very thin?',
    options:[{text:'So each alpha particle is unlikely to be deflected more than once',correct:true},
      {text:'So that more light reaches the detector',why:'The detector counts flashes made by alpha particles hitting it, not light coming through the foil.'},
      {text:'So that the gold nuclei are further apart',why:'The spacing of the nuclei is set by gold itself, not by the thickness of the foil. A thick foil just has more layers of atoms.'},
      {text:'So that the foil does not get hot',why:'Heating is not the problem. A thick foil has many layers of atoms, so alpha particles could be deflected several times or absorbed.'}],
    explain:'A thin foil is only a few layers of atoms thick, so an alpha particle is less likely to undergo multiple deflections, or to be absorbed. A large deflection then comes from one close approach to one nucleus.'},
  {title:'Why alpha particles?',q:'Why are alpha particles used, rather than beta particles or gamma rays?',
    options:[{text:'They are massive and charged, so only the nucleus can deflect them much',correct:true},
      {text:'They are the most penetrating radiation',why:'It is the other way round: alpha particles are the least penetrating, which is why the experiment needs a vacuum and a thin foil.'},
      {text:'Gamma rays would be deflected too much by the nucleus',why:'Gamma rays have no charge, so the nucleus would not deflect them at all.'},
      {text:'Beta particles are too heavy',why:'Beta particles are electrons: so light that the atom’s electrons would deflect them too.'}],
    explain:'An alpha particle is about 7000 times as massive as an electron, with charge +2e, so it is deflected only by the electrostatic force from the nucleus. Beta particles are light enough to be deflected by the electrons, and gamma rays have no charge, so they would not be deflected at all.'},
  {title:'The sign of the charge',q:'A student says the results cannot show whether the charge on the nucleus is positive or negative. Is she right?',
    options:[{text:'Yes: a nucleus of either sign explains every observed path',correct:true},
      {text:'No: alpha particles that come straight back must have been repelled',why:'A negative nucleus could swing an alpha particle that passes very close right round it and back again, so coming back does not prove repulsion.'},
      {text:'No: small deflections show that the force is a repulsion',why:'A negative nucleus would pull a passing alpha particle towards it: that is a small deflection too, just towards the nucleus instead of away.'},
      {text:'Yes: alpha particles have no charge',why:'Alpha particles have charge +2e. The point is that attraction and repulsion both give the paths that were observed.'}],
    explain:'Close to a positive nucleus an alpha particle is repelled and deviated slightly; close to a negative one it is attracted and deviated slightly. Head-on, a positive nucleus sends it straight back; very close to a negative one it is swung right round and back. Every observed path fits both.'}
]);

if(IB){
/* ================= 7. READ THE DIAGRAM (IB: energy-level diagrams) ================= */
  const lvAx='The diagram shows four energy levels of atom X.';
  quickCheck('readdiagram','Read the diagram',[
    {title:'Longest wavelength',ctx:lvAx,pre:DX,q:'Electrons in atom X fall between these levels. Which transition emits the photon of longest wavelength?',
      options:[{text:'n = 4 to n = 3',correct:true},
        {text:'n = 4 to n = 1',why:'That is the largest difference in energy, so the photon has the highest frequency and the shortest wavelength.'},
        {text:'n = 2 to n = 1',why:'That gap is 4.2 eV, one of the largest: a short wavelength.'},
        {text:'n = 3 to n = 2',why:'1.4 eV is a small gap, but the gap from n = 4 to n = 3 is smaller still, 0.6 eV.'}],
      explain:'The photon energy equals the difference in energy between the levels, and λ = [[hc|E]]: the smallest gap gives the longest wavelength. The smallest gap is n = 4 to n = 3, 0.6 eV.'},
    {title:'How many lines?',ctx:lvAx,pre:DX,q:'The electrons in a gas of atom X are all raised to n = 4. How many different wavelengths can be emitted as they return to the ground state?',
      options:[{text:'6',correct:true},
        {text:'3',why:'That counts only the steps one level at a time (4 to 3, 3 to 2, 2 to 1). An electron can also jump more than one level: 4 to 2, 4 to 1 and 3 to 1.'},
        {text:'4',why:'There are four levels, but the lines come from pairs of levels: 4 to 3, 4 to 2, 4 to 1, 3 to 2, 3 to 1 and 2 to 1.'},
        {text:'10',why:'Count each pair of levels once: 4 to 3, 4 to 2, 4 to 1, 3 to 2, 3 to 1, 2 to 1. That is 6.'}],
      explain:'Every pair of levels gives one line: 3 + 2 + 1 = 6 different photon energies, so 6 wavelengths.'},
    rowQ({title:'Which row?',ctx:lvAx,pre:DX,q:'Which row gives the transition that emits the photon of shortest wavelength and the transition that emits the photon of lowest frequency?',cols:['Shortest wavelength','Lowest frequency'],
      rows:[{c:['n = 4 to n = 1','n = 4 to n = 3'],ok:true},
        {c:['n = 2 to n = 1','n = 4 to n = 3'],why:'n = 2 to n = 1 is a big step, 4.2 eV, but n = 4 to n = 1 is bigger, 6.2 eV: the shortest wavelength.'},
        {c:['n = 4 to n = 1','n = 3 to n = 2'],why:'The lowest frequency needs the smallest gap: n = 4 to n = 3 (0.6 eV) is smaller than n = 3 to n = 2 (1.4 eV).'},
        {c:['n = 4 to n = 3','n = 4 to n = 1'],why:'That is the wrong way round: the largest gap gives the shortest wavelength and the highest frequency.'}],
      explain:'E = hf = [[hc|λ]]. The largest gap, n = 4 to n = 1 (6.2 eV), gives the shortest wavelength; the smallest gap, n = 4 to n = 3 (0.6 eV), gives the lowest frequency.'}),
    {title:'Absorption',ctx:'The atoms of a cold gas of atom X are all in the ground state, n = 1. White light passes through the gas.',pre:DX,q:'Which photon energy can the gas absorb?',
      options:[{text:'4.2 eV',correct:true},
        {text:'3.0 eV',why:'3.0 eV is the size of the n = 2 level’s energy, not a difference between two levels. A photon is absorbed only if its energy equals a difference.'},
        {text:'1.4 eV',why:'That is the gap from n = 2 to n = 3, but the electrons are all in n = 1, so they cannot use it.'},
        {text:'5.0 eV',why:'No level is 5.0 eV above the ground state (the gaps from n = 1 are 4.2, 5.6 and 6.2 eV), so this photon passes through.'}],
      explain:'An electron in n = 1 absorbs a photon only if the photon energy equals the difference between n = 1 and a higher level: 4.2, 5.6 or 6.2 eV. 4.2 eV takes it to n = 2.'},
    {title:'Which spectrum?',ctx:'Atom Y has three energy levels. Electrons fall from every level to every lower level.',pre:DY,q:'Which is the emission spectrum of atom Y, with wavelength increasing to the right?',
      options:[{text:specSk([0.227,0.303,0.909]),correct:true},
        {text:specSk([0.227,0.682,0.909]),why:'These lines are spaced like the photon energies (1, 3 and 4 eV). Wavelength is proportional to [[1|E]], so the two large energies give two short wavelengths close together.'},
        {text:specSk([0.303,0.909]),why:'Three levels give three lines: 3 to 2, 2 to 1 and 3 to 1.'},
        {text:specSk([0.3,0.6,0.9]),why:'The lines are not evenly spaced: λ = [[hc|E]] with E = 1.0, 3.0 and 4.0 eV, so the wavelengths are in the ratio 1 : [[1|3]] : [[1|4]].'}],
      explain:'The photon energies are 1.0 eV (3 to 2), 3.0 eV (2 to 1) and 4.0 eV (3 to 1). λ = [[hc|E]], so one long wavelength and two short ones close together.'}
  ]);
  sketchQs('readdiagram');

/* ================= 8. RATIOS (IB) ================= */
  quickCheck('ratio','Ratios',[
    {title:'Two photons',ctx:lvAx,pre:DX,q:'What is [[frequency of the photon from n\u00a0=\u00a03 to n\u00a0=\u00a01|frequency of the photon from n\u00a0=\u00a02 to n\u00a0=\u00a01]]?',
      options:[{text:FR('[[4|3]]'),correct:true},
        {text:FR('[[3|4]]'),why:'That is upside down: n = 3 to n = 1 is the bigger gap, so its photon has the higher frequency.'},
        {text:FR('[[1.6|3.0]]'),why:'Those are the levels’ energies. f = [[E|h]] uses the difference in energy: 5.6 eV and 4.2 eV.'},
        {text:'2',why:'The frequency depends on the energy gap, not on the number n of the level.'}],
      explain:'E = hf, so f is proportional to the gap: [[5.6|4.2]] = [[4|3]].'},
    {title:HLB+' More energy',q:'The kinetic energy of the alpha particles is doubled. What happens to the distance of closest approach in a head-on collision?',
      options:[{text:'It halves',correct:true},
        {text:'It doubles',why:'A faster alpha particle gets closer before it stops, not further away.'},
        {text:'It falls to a quarter',why:'The potential energy is [[kq₁q₂|d]], which depends on [[1|d]], not [[1|d²]]: doubling the energy halves d.'},
        {text:'It stays the same',why:'More kinetic energy has to be turned into more potential energy, so the alpha particle must get closer.'}],
      explain:'At closest approach '+EK+' = [[kq₁q₂|d]], so d is proportional to [[1|'+EK+']]: twice the energy, half the distance.'},
    {title:HLB+' Fewer protons',q:'Gold (79 protons) is replaced by tin (50 protons), with the same kinetic energy. What is the distance of closest approach now?',
      options:[{text:FR('[[50|79]] of the distance for gold'),correct:true},
        {text:FR('[[79|50]] of the distance for gold'),why:'A smaller charge repels less strongly, so the alpha particle gets closer: the distance goes down.'},
        {text:'The same as for gold',why:'The potential energy at a given distance depends on the charge of the nucleus: less charge, so the alpha gets closer.'},
        {text:FR('([[50|79]])² of the distance for gold'),why:'d = [[kq₁q₂|'+EK+']] is proportional to the charge q₂ = Ze, not to its square.'}],
      explain:'d = [[kq₁q₂|'+EK+']], so d is proportional to the nuclear charge: [[50|79]] of the distance for gold.'},
    rowQ({title:HLB+' Eight times the nucleons',q:'Nucleus P has radius R and density ρ. Nucleus Q has 8 times as many nucleons. Which row is correct for Q?',cols:['Radius','Density'],
      rows:[{c:['2R','ρ'],ok:true},
        {c:['8R','ρ'],why:'R = R₀A'+THIRD+': the radius grows as the cube root of A, and the cube root of 8 is 2.'},
        {c:['2R','8ρ'],why:'The mass is 8 times as much, but so is the volume ((2R)³ = 8R³), so the density is the same.'},
        {c:['2R',FR('[[ρ|4]]')],why:'The volume goes up 8 times, but so does the mass. Mass and volume are both proportional to A.'}],
      explain:'R = R₀A'+THIRD+' = R₀ × 8'+THIRD+' × A'+THIRD+' for Q: 2R. Mass ∝ A and volume ∝ R³ ∝ A, so the density is the same for all nuclei.'}),
    {title:HLB+' Bohr orbits',q:'In the Bohr model of hydrogen, the radius of the n = 2 orbit is 4 times the radius of the n = 1 orbit. What is [[speed of the electron in n = 2|speed of the electron in n = 1]]?',
      options:[{text:FR('[[1|2]]'),correct:true},
        {text:'2',why:'mvr = [[nh|2π]], so v is proportional to [[n|r]]: n doubles but r is 4 times as big, so v halves.'},
        {text:FR('[[1|4]]'),why:'That allows for the radius only. n also doubles, so v = [[2|4]] = [[1|2]] of its value.'},
        {text:'1',why:'The angular momentum mvr changes with n, so the speed is not the same in every orbit.'}],
      explain:'mvr = [[nh|2π]], so v = [[nh|2πmr]] ∝ [[n|r]]: [[2|4]] ÷ [[1|1]] = [[1|2]].'}
  ]);
  $$('#panel-ratio .qc-item .pred-q').forEach(p=>{p.innerHTML=FR(p.innerHTML);});
}else{
/* ================= 7. WHICH ROW? (IAL: observations and conclusions) ================= */
  const OB='Observation',CO='Conclusion';
  quickCheck('whichrow','Which row is correct?',[
    rowQ({title:'Straight through',q:'Which row pairs the observation with the conclusion drawn from it?',cols:[OB,CO],
      rows:[{c:['Most alpha particles pass straight through, undeviated','Most of the atom is empty space'],ok:true},
        {c:['Most alpha particles pass straight through, undeviated','Most of the mass is in a very small nucleus'],why:'That conclusion comes from the very few deflected by more than 90°. Passing straight through shows there is nothing in the way: empty space.'},
        {c:['Very few are deflected by more than 90°','Most of the atom is empty space'],why:'Large deflections show a concentration of mass and charge. It is the many undeviated ones that show empty space.'},
        {c:['Most alpha particles are absorbed by the foil','Most of the atom is empty space'],why:'Most are not absorbed: they pass straight through the thin foil.'}],
      explain:'Most alpha particles were undeviated, so most of the atom is empty space.'}),
    rowQ({title:'Small angles',q:'Which row pairs the observation with the conclusion drawn from it?',cols:[OB,CO],
      rows:[{c:['A few are deflected through small angles','There is a concentration of charge in the atom'],ok:true},
        {c:['A few are deflected through small angles','The nucleus contains protons and neutrons'],why:'Scattering says nothing about what the nucleus is made of. A deflection shows a force from a concentration of charge.'},
        {c:['Most pass straight through, undeviated','There is a concentration of charge in the atom'],why:'Passing straight through shows empty space. It is the deflections that show there is charge to repel them.'},
        {c:['A few are deflected through small angles','The atom’s electrons deflect them'],why:'Electrons are far too light to deflect an alpha particle. The deflection comes from a concentration of charge.'}],
      explain:'A few alpha particles were deflected through small angles, so there is a concentration of charge in the atom.'}),
    rowQ({title:'Large angles',q:'Which row pairs the observation with the conclusion drawn from it?',cols:[OB,CO],
      rows:[{c:['Very few are deflected by more than 90°','Most of the mass is concentrated in a small region, the nucleus'],ok:true},
        {c:['Very few are deflected by more than 90°','The positive charge is spread through the whole atom'],why:'Spread-out charge could only give small deflections: that is the plum pudding model, which this result ruled out.'},
        {c:['Many are deflected by more than 90°','Most of the mass is concentrated in a small region, the nucleus'],why:'Very few are deflected that far (about 1 in 8000): the nucleus is tiny, so few alpha particles pass close to one.'},
        {c:['Very few are deflected by more than 90°','The nucleus is negatively charged'],why:'The results cannot show the sign of the charge: a nucleus of either sign explains every path.'}],
      explain:'Very few were deviated by more than 90°, so most of the mass is concentrated in a very small region: the nucleus.'}),
    rowQ({title:'The apparatus',q:'Which row gives the reasons for the vacuum and for the very thin foil?',cols:['Vacuum','Thin foil'],
      rows:[{c:['So the air does not stop the alpha particles','So an alpha particle is unlikely to be deflected more than once'],ok:true},
        {c:['So the foil does not react with the air','So an alpha particle is unlikely to be deflected more than once'],why:'Gold does not react with air. Alpha particles have a range of only a few centimetres in air.'},
        {c:['So the air does not stop the alpha particles','So the gold nuclei are further apart'],why:'The spacing of the nuclei is set by gold itself. A thin foil has few layers of atoms, so multiple deflections are unlikely.'},
        {c:['So the air does not stop the alpha particles','So more light reaches the detector'],why:'The detector counts flashes made by alpha particles, not light through the foil.'}],
      explain:'In a vacuum there are no collisions with air molecules, so the alpha particles reach the foil and the detector. A thin foil has few layers of atoms, so less chance of multiple deflections or of absorption.'}),
    rowQ({title:'More energy',q:'The alpha particles are given more kinetic energy. Which row is correct?',cols:['Number deflected by more than 90°','Distance of closest approach'],
      rows:[{c:['fewer','smaller'],ok:true},
        {c:['more','smaller'],why:'A faster alpha particle passing a nucleus is deflected less, so fewer are turned through large angles.'},
        {c:['fewer','larger'],why:'More kinetic energy must become more electric potential energy, so a head-on alpha particle gets closer.'},
        {c:['fewer','the same'],why:'The closest approach depends on the energy: '+EK+' = VQ with V = [[Q|4πε₀r]], so r is proportional to [[1|'+EK+']].'}],
      explain:'A faster alpha particle is deflected less as it passes a nucleus, so fewer come back; head-on it gets closer before it stops, as r ∝ [[1|'+EK+']].'})
  ]);

/* ================= 8. PICK THE GRAPH (IAL) ================= */
  const EKs='E<tspan font-size="7" dy="2">k</tspan>';
  quickCheck('pickgraph','Pick the graph',[
    {title:'Number against angle',q:'Which sketch shows the number of alpha particles detected against the angle of scattering?',
      options:[{text:angSk('M18,8 C22,52,30,64,50,67 S120,69,144,69'),correct:true},
        {text:angSk('M18,69 C50,69,60,20,80,20 S110,69,144,69'),why:'Most alpha particles are hardly deflected, so the count is largest at small angles, not near 90°.'},
        {text:angSk('M18,10 L144,69'),why:'The count falls much faster than a straight line: by 30° it is already a tiny fraction of the count at 10°, and it stays small all the way out.'},
        {text:angSk('M18,66 C70,66,110,50,144,12'),why:'Very few alpha particles come back, so the count near 180° is the smallest, not the largest.'}],
      explain:'The count is very large at small angles and falls steeply, so that very few are detected beyond 90°: most alpha particles pass far from every nucleus.'},
    {title:'Potential near a nucleus',q:'Which sketch shows the electric potential V against the distance r from the centre of a nucleus?',
      options:[{text:skg(u=>0.05/(u+0.03),'V','r'),correct:true},
        {text:skg(u=>1-u,'V','r'),why:'V = [[Q|4πε₀r]] never reaches zero at a finite distance: it falls as [[1|r]], steeply close in and slowly far out.'},
        {text:skg(u=>0.05+0.9*u,'V','r'),why:'The potential is largest close to the charge and gets smaller further away.'},
        {text:skg(u=>0.5,'V','r'),why:'V depends on r: V = [[Q|4πε₀r]].'}],
      explain:'V = [[Q|4πε₀r]], so V ∝ [[1|r]]: halve the distance and the potential doubles. That is why the alpha particle slows more and more sharply as it nears the nucleus.'},
    {title:'Closest approach and energy',q:'Alpha particles are fired head-on at gold nuclei. Which sketch shows the distance of closest approach r against the kinetic energy of the alpha particles?',
      options:[{text:skg(u=>0.05/(u+0.03),'r',EKs),correct:true},
        {text:skg(u=>u,'r',EKs),why:'More energy takes the alpha particle closer, so r falls as the energy rises.'},
        {text:skg(u=>1-u,'r',EKs),why:'r falls, but not in a straight line: r ∝ [[1|'+EK+']], so doubling the energy halves r and r never reaches zero.'},
        {text:skg(u=>0.5,'r',EKs),why:'At closest approach '+EK+' = VQ, so a different energy gives a different r.'}],
      explain:EK+' = VQ with V = [[Q|4πε₀r]] gives r = [[Q<sub>nucleus</sub>Q<sub>α</sub>|4πε₀'+EK+']]: r ∝ [[1|'+EK+']].'},
    {title:'Closest approach and charge',q:'Alpha particles with the same kinetic energy are fired head-on at nuclei of different proton numbers Z. Which sketch shows the distance of closest approach r against Z?',
      options:[{text:skg(u=>0.05+0.9*u,'r','Z'),correct:true},
        {text:skg(u=>0.05/(u+0.03),'r','Z'),why:'A larger charge repels more strongly, so the alpha particle stops further away: r rises with Z.'},
        {text:skg(u=>Math.sqrt(u),'r','Z'),why:'r is proportional to Z itself, not to its square root: a straight line through the origin.'},
        {text:skg(u=>0.5,'r','Z'),why:'The charge of the nucleus is Ze, so the potential at each distance, and the closest approach, depends on Z.'}],
      explain:'r = [[Q<sub>nucleus</sub>Q<sub>α</sub>|4πε₀'+EK+']] with Q<sub>nucleus</sub> = Ze, so r ∝ Z: a straight line through the origin.'}
  ]);
  sketchQs('pickgraph');
}
