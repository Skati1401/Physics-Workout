/* ================= E.2 Quantum Physics (IB, HL only): rebuilt to the IAL/IB format, TODO 6ad, 8 Dec 2026 =================
   Built by tools/quantum-physics/build.py into quantum-physics.html. Edit the source, never the built page.
   Format (tools/handoffs/ial-workouts.md, Alex 6 Dec 2026): a tab per animation (nothing under the frame), Calculations
   (one question on screen per equation, Next question cycles through its kinds), then three multiple-choice tabs.
   Frames: animations/photoelectric.html and animations/electron-diffraction.html, at level=ib. Neither has a Questions
   mode yet, so their intros end with what to try instead. The old Predicts, Sort, Order and Match moved to the MCQ tabs
   (reworded) or were dropped where an MCQ asks the same thing; the old Exam tab's questions are covered by the graph card
   and the Explain MCQs.
   Which three MC kinds: counted in the IB Physics Question Index, E.2 MCs (98, 8 Dec 2026): recall and definitions 12 +
   statement combinations 10 + which statement 6 (Explain, 28); what happens when 16, 11 of them two-property row tables,
   + pick the row 2 (Which Row?, 18); ratio and scaling 16 (Ratios); choose the graph 13 (fourth, so the E_max–f graph is a
   fixed Calculations card instead); choose the expression 12; calculate 4.
   Question kinds modelled on (scenario, numbers and wording changed; nothing copied; R = reserved, for the kind only):
   Explain: P1 HL Nov 2010 Q31, May 2014 TZ2 Q28, Nov 2025 TZ1 Q34 R (what wave theory cannot explain, I II III);
   P2 HL May 2017 TZ1 Q9(b)(ii), May 2013 TZ1 QB2 Part 1(a) (work function); P1 HL May 2022 TZ2 Q37 R, Nov 2019 Q39 (which
   electron behaviours show wave nature); Nov 2017 Q39 (why the kinetic energies vary); P2 HL Nov 2025 TZ3 Q10(a) R,
   P1 HL May 2017 TZ1 Q39 (Compton scattering: photons have momentum).
   Which Row?: P1 HL May 2011 TZ2 Q27, Nov 2020 Q37 (intensity); May 2006 TZ2 Q37, May 2015 TZ1 Q29, May 2019 TZ1 Q38
   (higher frequency, same intensity); May 2023 TZ2 Q37 R (frequency doubled: E_max and Φ); May 2017 TZ1 Q39, Nov 2025 TZ3
   Q35 R (Compton: energy and wavelength); Nov 2025 TZ1 Q36 R (two particles through the same p.d.).
   Ratios: P1 HL May 2011 TZ1 Q29, May 2013 TZ1 Q29, May 2015 TZ2 Q29 (λ when the p.d. changes); May 2012 TZ2 Q29 (electron
   and proton, same kinetic energy); Nov 2007 Q37, Nov 2010 Q32 (two particles, same λ); May 2025 TZ2 Q35 R, Nov 2019 Q38
   (photon rate and momentum); Nov 2022 Q37 R (E_max at a multiple of the threshold frequency).
   Pattern questions (10 Dec 2026, from the index check: the workout had none on the pattern itself): Which Row? "Raise the
   voltage" replaced "Double the frequency" (Ratios "Above the threshold" covers E_max scaling), modelled on P1 HL Nov 2024 Q38 R
   (maxima closer together) and IAL WPH12 Oct 2023 Q15(b)(iii) R; Explain "Why graphite?" added (6 questions: Alex allows more than 5 when each is different;
   "A range of energies" put back),
   modelled on P2 HL Nov 2008 QB3 Part 2(g) and IAL WPH12 Oct 2023 Q15(a) R. Wording from their mark schemes ("atoms are
   regularly arranged ... with a small separation between them"; "increase the momentum of the electrons", "(de Broglie)
   wavelength of the electrons decreases", "the diameter of the circles would decrease", "graphite acts as a diffraction
   grating", "similar to the spacing of gaps between atoms").
   Calculations: the 11 Nov 2026 generators, kept, with a new kind for λ from a particle's kinetic energy (P1A HL May 2025
   TZ3 Q34 R, Nov 2011 Q28) and the accelerated-electron kinds split into their own card. Read the graph: P2 HL May 2013
   TZ1 QB2 Part 1(c), May 2017 TZ1 Q9(b).
   Feedback worded from the mark schemes: P2 HL May 2017 TZ1 Q9 ("a single electron absorbs the energy of a single photon",
   "it would take time for the energy to build up", "minimum energy required to remove an electron from the metal
   surface"), November 2015 Q5(a) ("electrons appear instantaneously", "no electron emission below a threshold frequency"),
   November 2008 QB3 Part 2 ("a wave associated with all particles", "Planck's constant divided by the particle's momentum").
   Constants as the data booklet gives them. */
const LV='%%LV%%';
// old tab links (before 8 Dec 2026) open the tab that holds their content now
try{const to={overview:'photoelectric',photons:'calc',stopping:'calc',graph:'calc',compton:'calc',exam:'explain'}[location.hash.slice(1)];if(to)history.replaceState(null,'','#'+to);}catch(e){}
const rowQ=o=>{const n=o.cols.length,row=c=>'<span class="row-opt" style="--nc:'+n+'">'+c.map(x=>'<span>'+x+'</span>').join('')+'</span>';
  return {title:o.title,ctx:o.ctx,q:o.q,pre:(o.pre||'')+'<div class="row-head" style="--nc:'+n+'" aria-hidden="true">'+o.cols.map(x=>'<span>'+x+'</span>').join('')+'</div>',
    options:o.rows.map(r=>({text:row(r.c),correct:r.ok,why:r.why})),explain:o.explain};};
const EM='E<sub>max</sub>',VS='V<sub>s</sub>';

/* ================= 1. THE PHOTOELECTRIC EFFECT (frame) ================= */
exploreFrameQ('photoelectric','The photoelectric effect','Press <b>Switch on</b>. Lower the <b>Frequency</b> until no electrons leave, then turn the <b>Intensity</b> right up: still none. Above the threshold frequency, change the intensity and watch the current change while '+EM+' does not. Then drag the <b>Collector voltage</b> below zero until the current just stops: eV<sub>s</sub> = '+EM+'. Try each <b>Metal</b> and compare their thresholds, and use <b>Keep this curve</b> to compare two graphs',
  'animations/photoelectric.html','level=ib','Photoelectric effect animation: light on a metal plate in a vacuum tube, with the current against collector voltage graph','photoelectric effect');

/* ================= 2. MATTER WAVES (frame) ================= */
exploreFrameQ('matter','Electron diffraction','Electrons are accelerated through a voltage and pass through thin graphite. Raise the <b>Accelerating voltage</b> and watch the rings on the screen and the wavelength λ = [[h|p]]: faster electrons have more momentum, a shorter wavelength, and diffract through smaller angles. Then send them through a <b>Double slit</b> or a <b>Grating</b> and compare their pattern with a red, a green and a blue laser: a shorter wavelength gives a narrower pattern, for electrons and for light.',
  'animations/electron-diffraction.html','level=ib','Electron diffraction animation: electrons through graphite make rings on a screen, with the electron count against angle','electron diffraction');

/* ================= 3. CALCULATIONS: every equation, one question on screen, Next question cycles its kinds ================= */
// New problems: round to s significant figures, and write a number as "4.42 × 10⁻¹⁹" (no float noise)
const ph_r=(x,s)=>+(x*(1+1e-12)).toPrecision(s||3);
const ph_s=(x,s)=>{const t=(x*(1+1e-12)).toExponential((s||3)-1).split('e');return t[0]+' × 10'+String(+t[1]).replace('-','⁻').replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);};
const ph_HC='6.63 × 10⁻³⁴ × 3.00 × 10⁸';
// Two questions (11 Nov 2026): the first rearranges E = hc/λ or E = hf (energy in J); the second has the energy in eV, or
// a laser's power in mW (photon rate). New problems changes the numbers, the source and which quantity is asked for.
const ph_q1=rnd=>{if(rnd()<0.5){const l=calcPick(rnd,[250,300,400,450,500,600,700]),E=ph_r(6.63e-34*3e8/(l*1e-9),3),lam=ph_r(6.63e-34*3e8/E);
    return {q:'A photon has an energy of '+ph_s(E)+' J. Its wavelength is',unit:'m',answer:lam,
      working:'E = '+ph_s(E)+' J<br>λ = ?||E = [[hc|λ]]<br>'+ph_s(E)+' = [['+ph_HC+'|λ]]<br>λ = [['+ph_HC+'|'+ph_s(E)+']]<br>λ = '+ph_s(lam)+' m'};}
  const E=calcPick(rnd,[2.5,3.0,3.5,4.0,5.0,6.0])*1e-19,f=ph_r(E/6.63e-34),who=calcPick(rnd,['A photon has','Each photon from a lamp has','Takumi’s light source emits photons with']);
  return {q:who+' an energy of '+ph_s(E,2)+' J. The frequency of the light is',unit:'Hz',answer:f,
    working:'E = '+ph_s(E,2)+' J<br>f = ?||E = hf<br>'+ph_s(E,2)+' = 6.63 × 10⁻³⁴ × f<br>f = [['+ph_s(E,2)+'|6.63 × 10⁻³⁴]]<br>f = '+ph_s(f)+' Hz'};};
const ph_q2=rnd=>{if(rnd()<0.5){const evs=calcPick(rnd,['1.8','2.0','2.5','3.0','3.5','4.0','5.0']),ev=+evs,J=ev*1.6e-19,nm=ph_r(6.63e-34*3e8/J/1e-9),who=calcPick(rnd,['A photon has an energy of '+evs+' eV. Its wavelength is','An atom emits a photon of energy '+evs+' eV. The wavelength of the photon is','Tariq measures the energy of a photon as '+evs+' eV. Its wavelength is']);
    return {q:who,unit:'nm',answer:nm,hints:['Change eV into joules: × 1.60 × 10⁻¹⁹.','Rearrange E = [[hc|λ]] for λ, then change metres into nm.'],
      working:'E = '+evs+' eV = '+evs+' × 1.60 × 10⁻¹⁹ = '+ph_s(J)+' J<br>λ = ?||E = [[hc|λ]]<br>'+ph_s(J)+' = [['+ph_HC+'|λ]]<br>λ = [['+ph_HC+'|'+ph_s(J)+']]<br>λ = '+ph_s(nm*1e-9)+' m = '+nm.toPrecision(3)+' nm'};}
  const P=calcPick(rnd,[1.0,2.0,3.0,5.0]),l=calcPick(rnd,[405,532,633,650]),E=ph_r(6.63e-34*3e8/(l*1e-9),4),N=ph_r(P*1e-3/E),Ps=P.toFixed(1),
    q=calcPick(rnd,['A '+Ps+' mW laser emits light of wavelength '+l+' nm. The number of photons it emits each second is','Paolo’s laser pointer has a power of '+Ps+' mW and emits light of wavelength '+l+' nm. The number of photons it emits each second is']);
  return {q:q,unit:'s⁻¹',answer:N,hints:['Find the energy of one photon: E = [[hc|λ]].','Power = number of photons per second × energy of one photon: rearrange for N.'],
    working:'P = '+Ps+' mW = '+Ps+' × 10⁻³ W<br>λ = '+l+' nm = '+l+' × 10⁻⁹ m<br>N = ?||E = [[hc|λ]]<br>E = [['+ph_HC+'|'+l+' × 10⁻⁹]]<br>E = '+ph_s(E,4)+' J<br>P = NE<br>'+Ps+' × 10⁻³ = N × '+ph_s(E,4)+'<br>N = [['+Ps+' × 10⁻³|'+ph_s(E,4)+']]<br>N = '+ph_s(N)+' s⁻¹'};};
// New problems: round to s significant figures, and write a number as "5.55 × 10¹⁴" (no float noise)
const pe_r=(x,s)=>+(x*(1+1e-12)).toPrecision(s||3);
const pe_s=(x,s)=>{const t=(x*(1+1e-12)).toExponential((s||3)-1).split('e');return t[0]+' × 10'+String(+t[1]).replace('-','⁻').replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);};
const pe_M=[['Caesium','caesium',2.10],['Sodium','sodium',2.30],['Calcium','calcium',2.90],['Magnesium','magnesium',3.70],['Aluminium','aluminium',4.10],['Zinc','zinc',4.30]];
// Two questions (11 Nov 2026): the first rearranges hf₀ = Φ or c = f₀λ₀; the second uses E_max = hf − Φ with a wavelength,
// or works back from E_max to the wavelength. New problems changes the numbers, the metal and which quantity is asked for.
const pe_q1=rnd=>{if(rnd()<0.5){const m=calcPick(rnd,pe_M),W=m[2].toFixed(2),J=pe_r(m[2]*1.6e-19,4),f=pe_r(J/6.63e-34);
    return {q:m[0]+' has a work function of '+W+' eV. Its threshold frequency is',unit:'Hz',answer:f,working:'Φ = '+W+' eV = '+W+' × 1.60 × 10⁻¹⁹ = '+pe_s(J,4)+' J<br>f₀ = ?||hf₀ = Φ<br>6.63 × 10⁻³⁴ × f₀ = '+pe_s(J,4)+'<br>f₀ = [['+pe_s(J,4)+'|6.63 × 10⁻³⁴]]<br>f₀ = '+pe_s(f)+' Hz'};}
  const f=calcPick(rnd,[4.0,5.0,6.0,7.5,8.0,10.0,12.0]),fs=f.toFixed(1),nm=pe_r(3000/f),who=calcPick(rnd,['A metal has','Imran finds that a metal plate has','The metal in a photocell has']);
  return {q:who+' a threshold frequency of '+fs+' × 10¹⁴ Hz. Its threshold wavelength (the longest wavelength that releases electrons) is',unit:'nm',answer:nm,working:'f₀ = '+fs+' × 10¹⁴ Hz<br>λ₀ = ?||c = f₀λ₀<br>3.00 × 10⁸ = '+fs+' × 10¹⁴ × λ₀<br>λ₀ = [[3.00 × 10⁸|'+fs+' × 10¹⁴]]<br>λ₀ = '+pe_s(nm*1e-9)+' m = '+nm.toPrecision(3)+' nm'};};
const pe_q2=rnd=>{if(rnd()<0.5){let m,l,J,ev,k=0;do{m=calcPick(rnd,pe_M);l=calcPick(rnd,[200,220,250,280,300,350,400,450]);J=pe_r(6.63e-34*3e8/(l*1e-9),4);ev=pe_r(J/1.6e-19,4);}while(ev-m[2]<0.25&&++k<80);
    const W=m[2].toFixed(2),E=pe_r(ev-m[2]),evs=ev.toPrecision(4),light=l<400?'Ultraviolet light':'Light';
    return {q:light+' of wavelength '+l+' nm falls on '+m[1]+' (Φ = '+W+' eV). The maximum kinetic energy of the photoelectrons is',unit:'eV',answer:E,hints:['Find the photon energy with E = [[hc|λ]], then change it into eV.','E<sub>max</sub> = hf − Φ.'],
      working:'λ = '+l+' nm = '+l+' × 10⁻⁹ m<br>Φ = '+W+' eV<br>E<sub>max</sub> = ?||E = [[hc|λ]]<br>E = [[6.63 × 10⁻³⁴ × 3.00 × 10⁸|'+l+' × 10⁻⁹]]<br>E = '+pe_s(J,4)+' J<br>E = [['+pe_s(J,4)+'|1.60 × 10⁻¹⁹]]<br>E = '+evs+' eV<br>E<sub>max</sub> = hf − Φ<br>E<sub>max</sub> = '+evs+' − '+W+'<br>E<sub>max</sub> = '+E.toPrecision(3)+' eV'};}
  const m=calcPick(rnd,pe_M),Em=calcPick(rnd,[0.50,0.80,1.00,1.20,1.50]),hf=+(m[2]+Em).toFixed(2),J=pe_r(hf*1.6e-19,4),nm=pe_r(6.63e-34*3e8/J/1e-9),W=m[2].toFixed(2);
  return {q:'Light falls on '+m[1]+' (Φ = '+W+' eV) and the fastest photoelectrons have E<sub>max</sub> = '+Em.toFixed(2)+' eV. The wavelength of the light is',unit:'nm',answer:nm,
    hints:['Rearrange E<sub>max</sub> = hf − Φ for the photon energy hf, in eV.','Change it into joules, then rearrange E = [[hc|λ]] for λ.'],
    working:'Φ = '+W+' eV<br>E<sub>max</sub> = '+Em.toFixed(2)+' eV<br>λ = ?||E<sub>max</sub> = hf − Φ<br>'+Em.toFixed(2)+' = hf − '+W+'<br>hf = '+Em.toFixed(2)+' + '+W+'<br>hf = '+hf.toFixed(2)+' eV<br>hf = '+hf.toFixed(2)+' × 1.60 × 10⁻¹⁹ = '+pe_s(J,4)+' J<br>E = [[hc|λ]]<br>λ = [[6.63 × 10⁻³⁴ × 3.00 × 10⁸|'+pe_s(J,4)+']]<br>λ = '+pe_s(nm*1e-9)+' m = '+nm.toPrecision(3)+' nm'};};
// New problems: round to s significant figures, and write a number as "1.077 × 10⁻¹⁹" (no float noise)
const st_r=(x,s)=>+(x*(1+1e-12)).toPrecision(s||3);
const st_s=(x,s)=>{const t=(x*(1+1e-12)).toExponential((s||3)-1).split('e');return t[0]+' × 10'+String(+t[1]).replace('-','⁻').replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);};
// Two questions (11 Nov 2026): the first rearranges eVₛ = E_max for Vₛ (E_max in J); the second goes from Vₛ to the maximum
// speed (½mv²), or to the work function or the frequency through hf − Φ. New problems changes the numbers and the unknown.
const st_q1=rnd=>{const E=calcPick(rnd,[0.45,0.62,0.80,1.25,1.60,2.10]),J=st_r(E*1.6e-19,3),V=st_r(J/1.6e-19),who=calcPick(rnd,['Light falls on a metal and the fastest photoelectrons have','Takumi shines ultraviolet light on a metal plate. The fastest photoelectrons have','In a photocell, the fastest photoelectrons have']);
  return {q:who+' E<sub>max</sub> = '+st_s(J)+' J. The stopping potential is',unit:'V',answer:V,working:'E<sub>max</sub> = '+st_s(J)+' J<br>e = 1.60 × 10⁻¹⁹ C<br>Vₛ = ?||eVₛ = E<sub>max</sub><br>1.60 × 10⁻¹⁹ × Vₛ = '+st_s(J)+'<br>Vₛ = [['+st_s(J)+'|1.60 × 10⁻¹⁹]]<br>Vₛ = '+V.toPrecision(3)+' V'};};
const st_q2=rnd=>{const k=calcPick(rnd,['v','phi','f']);
  if(k==='v'){const Vs=calcPick(rnd,[0.50,0.75,1.00,1.20,1.50,2.00,2.50]),Vt=Vs.toFixed(2),J=st_r(Vs*1.6e-19,4),v2=st_r(2*J/9.11e-31,4),v=st_r(Math.sqrt(v2));
    return {q:'The stopping potential for the photoelectrons from a metal is '+Vt+' V. The maximum speed of the photoelectrons is',unit:'m s⁻¹',answer:v,hints:['E<sub>max</sub> = eVₛ, in joules.','Then E<sub>max</sub> = ½mv²: rearrange for v² and take the square root.'],
      working:'Vₛ = '+Vt+' V<br>m = 9.11 × 10⁻³¹ kg<br>v = ?||E<sub>max</sub> = eVₛ<br>E<sub>max</sub> = 1.60 × 10⁻¹⁹ × '+Vt+'<br>E<sub>max</sub> = '+st_s(J,4)+' J<br>E<sub>max</sub> = ½mv²<br>'+st_s(J,4)+' = ½ × 9.11 × 10⁻³¹ × v²<br>v² = [[2 × '+st_s(J,4)+'|9.11 × 10⁻³¹]]<br>v² = '+st_s(v2,4)+'<br>v = √('+st_s(v2,4)+')<br>v = '+st_s(v)+' m s⁻¹'};}
  if(k==='phi'){let f,V,J,ev,n=0;do{f=calcPick(rnd,[6.0,7.0,7.5,8.0,9.0,10.0]);V=calcPick(rnd,[0.40,0.65,0.80,1.20,1.50,1.85]);J=st_r(6.63e-34*f*1e14,4);ev=st_r(J/1.6e-19,4);}while((ev-V<1.8||ev-V>4.5)&&++n<80);
    const fs=f.toFixed(1),Vs=V.toFixed(2),W=st_r(ev-V),evs=ev.toPrecision(4),who=calcPick(rnd,['Light of frequency '+fs+' × 10¹⁴ Hz falls on a metal and the stopping potential is '+Vs+' V.','Clara shines light of frequency '+fs+' × 10¹⁴ Hz on a metal and measures a stopping potential of '+Vs+' V.']);
    return {q:who+' The work function of the metal is',unit:'eV',answer:W,hints:['Work out hf in joules, then change it into eV.','eVₛ = hf − Φ, and eVₛ in eV is just Vₛ: rearrange for Φ.'],
      working:'f = '+fs+' × 10¹⁴ Hz<br>Vₛ = '+Vs+' V<br>Φ = ?||hf = 6.63 × 10⁻³⁴ × '+fs+' × 10¹⁴<br>hf = '+st_s(J,4)+' J<br>hf = [['+st_s(J,4)+'|1.60 × 10⁻¹⁹]]<br>hf = '+evs+' eV<br>eVₛ = hf − Φ<br>'+Vs+' = '+evs+' − Φ<br>Φ = '+evs+' − '+Vs+'<br>Φ = '+W.toPrecision(3)+' eV'};}
  const m=calcPick(rnd,pe_M),V=calcPick(rnd,[0.40,0.60,0.80,1.20,1.50]),hfev=+(m[2]+V).toFixed(2),J=st_r(hfev*1.6e-19,4),f=st_r(J/6.63e-34);
  return {q:'Light falls on '+m[1]+' (Φ = '+m[2].toFixed(2)+' eV) and the stopping potential is '+V.toFixed(2)+' V. The frequency of the light is',unit:'Hz',answer:f,hints:['eVₛ = hf − Φ: in eV, hf = Vₛ + Φ.','Change hf into joules, then rearrange E = hf for f.'],
    working:'Φ = '+m[2].toFixed(2)+' eV<br>Vₛ = '+V.toFixed(2)+' V<br>f = ?||eVₛ = hf − Φ<br>'+V.toFixed(2)+' = hf − '+m[2].toFixed(2)+'<br>hf = '+hfev.toFixed(2)+' eV<br>hf = '+hfev.toFixed(2)+' × 1.60 × 10⁻¹⁹ = '+st_s(J,4)+' J<br>6.63 × 10⁻³⁴ × f = '+st_s(J,4)+'<br>f = [['+st_s(J,4)+'|6.63 × 10⁻³⁴]]<br>f = '+st_s(f)+' Hz'};};
// New problems: round to s significant figures, and write a number as "2.43 × 10⁻¹²" (no float noise)
const co_r=(x,s)=>+(x*(1+1e-12)).toPrecision(s||3);
const co_s=(x,s)=>{const t=(x*(1+1e-12)).toExponential((s||3)-1).split('e');return t[0]+' × 10'+String(+t[1]).replace('-','⁻').replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);};
const co_cos=d=>co_r(Math.cos(d*Math.PI/180),4),co_n=x=>x<0?'(−'+(-x)+')':String(x);
const co_C='[[6.63 × 10⁻³⁴|9.11 × 10⁻³¹ × 3.00 × 10⁸]]';
// Two questions (11 Nov 2026): the first rearranges Δλ = (h/mₑc)(1 − cos θ) for θ; the second finds the energy given to the
// electron (scattered wavelength, then the two photon energies). New problems changes the X-rays and the angle.
const cm_q1=rnd=>{const t=calcPick(rnd,[30,45,60,75,100,120,135,150]),d=co_r(2.426e-12*(1-Math.cos(t*Math.PI/180))),o=co_r(d/2.426e-12,4),c=co_r(1-o,4),a=Math.round(Math.acos(c)*180/Math.PI);
  return {q:'X-ray photons scatter off electrons. Photons are found with a shift of '+co_s(d)+' m. The angle they were scattered through is',unit:'°',answer:a,
    working:'Δλ = '+co_s(d)+' m<br>θ = ?||Δλ = [[h|mₑc]](1 − cos θ)<br>'+co_s(d)+' = '+co_C+' × (1 − cos θ)<br>'+co_s(d)+' = 2.426 × 10⁻¹² × (1 − cos θ)<br>1 − cos θ = [['+co_s(d)+'|2.426 × 10⁻¹²]]<br>1 − cos θ = '+o+'<br>cos θ = 1 − '+o+'<br>cos θ = '+(c<0?'−'+(-c):c)+'<br>θ = cos⁻¹ '+co_n(c)+'<br>θ = '+a+'°'};};
const cm_q2=rnd=>{const li=calcPick(rnd,[5.0,6.0,7.1,8.0,10.0])*1e-11,t=calcPick(rnd,[60,90,120,180]),c=co_cos(t),o=co_r(1-c,4),d=co_r(2.426e-12*o,4),lf=co_r(li+d,5),Ei=co_r(6.63e-34*3e8/li,5),Ef=co_r(6.63e-34*3e8/lf,5),Ek=co_r(Ei-Ef,4),ev=co_r(Ek/1.6e-19);
  return {q:'X-rays of wavelength '+co_s(li,3)+' m scatter off electrons. For a photon scattered through '+t+'°, the kinetic energy given to the electron is',unit:'eV',answer:ev,
    hints:['Find Δλ, then the scattered wavelength λ<sub>f</sub> = λ<sub>i</sub> + Δλ.','Find the photon energy before and after with E = [[hc|λ]].','The electron gets the difference; change it into eV.'],
    working:'λ<sub>i</sub> = '+co_s(li,3)+' m<br>θ = '+t+'°<br>E<sub>k</sub> = ?||Δλ = 2.426 × 10⁻¹² × (1 − '+co_n(c)+')<br>Δλ = '+co_s(d,4)+' m<br>λ<sub>f</sub> = '+co_s(li,3)+' + '+co_s(d,4)+'<br>λ<sub>f</sub> = '+co_s(lf,5)+' m<br>E<sub>i</sub> = [['+'6.63 × 10⁻³⁴ × 3.00 × 10⁸|'+co_s(li,3)+']] = '+co_s(Ei,5)+' J<br>E<sub>f</sub> = [['+'6.63 × 10⁻³⁴ × 3.00 × 10⁸|'+co_s(lf,5)+']] = '+co_s(Ef,5)+' J<br>E<sub>k</sub> = E<sub>i</sub> − E<sub>f</sub><br>E<sub>k</sub> = '+co_s(Ek,4)+' J<br>E<sub>k</sub> = [['+co_s(Ek,4)+'|1.60 × 10⁻¹⁹]]<br>E<sub>k</sub> = '+calcNum(ev)+' eV'};};
// New problems: round to s significant figures, and write a number as "3.64 × 10⁻¹⁰" (no float noise)
const mw_r=(x,s)=>+(x*(1+1e-12)).toPrecision(s||3);
const mw_s=(x,s)=>{const t=(x*(1+1e-12)).toExponential((s||3)-1).split('e');return t[0]+' × 10'+String(+t[1]).replace('-','⁻').replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);};
// Two questions (11 Nov 2026): the first rearranges λ = h/p for the speed of an electron or the momentum of a photon; the
// second goes through an accelerating voltage (E_k = eV, then p), either way. New problems changes the numbers and unknown.
const mw_q1=rnd=>{if(rnd()<0.6){const ls=calcPick(rnd,['0.10','0.20','0.25','0.40','0.50','1.0']),v=mw_r(6.63e-34/(9.11e-31*ls*1e-9));
    return {q:'An electron has a de Broglie wavelength of '+ls+' nm. Its speed is',unit:'m s⁻¹',answer:v,working:'λ = '+ls+' nm = '+ls+' × 10⁻⁹ m<br>m = 9.11 × 10⁻³¹ kg<br>v = ?||λ = [[h|mv]]<br>'+ls+' × 10⁻⁹ = [[6.63 × 10⁻³⁴|9.11 × 10⁻³¹ × v]]<br>v = [[6.63 × 10⁻³⁴|9.11 × 10⁻³¹ × '+ls+' × 10⁻⁹]]<br>v = '+mw_s(v)+' m s⁻¹'};}
  const c=calcPick(rnd,[['A photon of wavelength ',' nm has a momentum of',[400,450,500,600,700]],['Each photon in Clara’s laser beam has a wavelength of ',' nm. Its momentum is',[405,532,650]]]),l=calcPick(rnd,c[2]),p=mw_r(6.63e-34/(l*1e-9));
  return {q:c[0]+l+c[1],unit:'kg m s⁻¹',answer:p,working:'λ = '+l+' nm = '+l+' × 10⁻⁹ m<br>p = ?||λ = [[h|p]]<br>'+l+' × 10⁻⁹ = [[6.63 × 10⁻³⁴|p]]<br>p = [[6.63 × 10⁻³⁴|'+l+' × 10⁻⁹]]<br>p = '+mw_s(p)+' kg m s⁻¹'};};
const mw_q2=(rnd,k)=>{if(k===undefined?rnd()<0.5:k){const V=calcPick(rnd,[50,100,200,250,500,1000,2000]),Ek=mw_r(1.6e-19*V,4),p2=mw_r(2*9.11e-31*Ek,4),p=mw_r(Math.sqrt(p2),4),l=mw_r(6.63e-34/p);
    return {q:'An electron is accelerated from rest through '+V+' V. Its de Broglie wavelength is',unit:'m',answer:l,hints:['Find the kinetic energy gained, in J.','E<sub>k</sub> = [[p²|2m]]: rearrange for p.','Then λ = [[h|p]].'],
      working:'V = '+V+' V<br>m = 9.11 × 10⁻³¹ kg<br>λ = ?||E<sub>k</sub> = eV<br>E<sub>k</sub> = 1.60 × 10⁻¹⁹ × '+V+'<br>E<sub>k</sub> = '+mw_s(Ek,4)+' J<br>E<sub>k</sub> = [[p²|2m]]<br>'+mw_s(Ek,4)+' = [[p²|2 × 9.11 × 10⁻³¹]]<br>p² = 2 × 9.11 × 10⁻³¹ × '+mw_s(Ek,4)+'<br>p² = '+mw_s(p2,4)+'<br>p = √('+mw_s(p2,4)+')<br>p = '+mw_s(p,4)+' kg m s⁻¹<br>λ = [[h|p]]<br>λ = [[6.63 × 10⁻³⁴|'+mw_s(p,4)+']]<br>λ = '+mw_s(l)+' m'};}
  const ls=calcPick(rnd,['0.050','0.10','0.12','0.20','0.25']),l=+ls*1e-9,p=mw_r(6.63e-34/l,4),Ek=mw_r(p*p/(2*9.11e-31),4),V=mw_r(Ek/1.6e-19);
  return {q:'Electrons are to have a de Broglie wavelength of '+ls+' nm, about the spacing of atoms in a crystal. The accelerating voltage needed is',unit:'V',answer:V,hints:['Find the momentum: p = [[h|λ]].','Then E<sub>k</sub> = [[p²|2m]].','Then rearrange for V.'],
    working:'λ = '+ls+' nm = '+mw_s(l,2)+' m<br>m = 9.11 × 10⁻³¹ kg<br>V = ?||λ = [[h|p]]<br>p = [[6.63 × 10⁻³⁴|'+mw_s(l,2)+']]<br>p = '+mw_s(p,4)+' kg m s⁻¹<br>E<sub>k</sub> = [[p²|2m]]<br>E<sub>k</sub> = [[('+mw_s(p,4)+')²|2 × 9.11 × 10⁻³¹]]<br>E<sub>k</sub> = '+mw_s(Ek,4)+' J<br>E<sub>k</sub> = eV<br>'+mw_s(Ek,4)+' = 1.60 × 10⁻¹⁹ × V<br>V = [['+mw_s(Ek,4)+'|1.60 × 10⁻¹⁹]]<br>V = '+V.toPrecision(3)+' V'};};

// A particle's de Broglie wavelength from its kinetic energy: λ = h/p with E_k = p²/2m (new, 8 Dec 2026)
const MP=[['A neutron','neutron',1.675e-27,'1.675 × 10⁻²⁷',[0.025,0.040,0.060,0.10]],['A proton','proton',1.673e-27,'1.673 × 10⁻²⁷',[20,50,100,200]],['An electron','electron',9.11e-31,'9.11 × 10⁻³¹',[5.0,10,20,50]]];
const mw_k=rnd=>{const P=calcPick(rnd,MP),E=calcPick(rnd,P[4]),Es=String(E),J=mw_r(E*1.6e-19,4),p2=mw_r(2*P[2]*J,4),p=mw_r(Math.sqrt(p2),4),l=mw_r(6.63e-34/p);
  return {q:P[0]+' has a kinetic energy of '+Es+' eV. Its de Broglie wavelength is',unit:'m',answer:l,hints:['Change the kinetic energy into joules: × 1.60 × 10⁻¹⁹.','E<sub>k</sub> = [[p²|2m]]: rearrange for p, then λ = [[h|p]].'],
    working:'E<sub>k</sub> = '+Es+' eV<br>m = '+P[3]+' kg<br>λ = ?||E<sub>k</sub> = '+Es+' × 1.60 × 10⁻¹⁹<br>E<sub>k</sub> = '+mw_s(J,4)+' J<br>E<sub>k</sub> = [[p²|2m]]<br>p² = 2 × '+P[3]+' × '+mw_s(J,4)+'<br>p² = '+mw_s(p2,4)+'<br>p = √('+mw_s(p2,4)+')<br>p = '+mw_s(p,4)+' kg m s⁻¹<br>λ = [[h|p]]<br>λ = [[6.63 × 10⁻³⁴|'+mw_s(p,4)+']]<br>λ = '+mw_s(l)+' m'};};
const mw_a=rnd=>mw_q2(rnd,true),mw_b=rnd=>mw_q2(rnd,false);
{
  const NX='Next question gives the other kind.';
  // Constants once, at the top of the tab (Alex, 11 Dec 2026), not in every card.
  $('#panel-calc .acts').insertAdjacentHTML('beforebegin','<p class="consts"><b>Constants:</b> h = 6.63 × 10⁻³⁴ J s, c = 3.00 × 10⁸ m s⁻¹, e = 1.60 × 10⁻¹⁹ C, mₑ = 9.11 × 10⁻³¹ kg, m<sub>p</sub> = 1.673 × 10⁻²⁷ kg, m<sub>n</sub> = 1.675 × 10⁻²⁷ kg.<br>Where an answer has a × 10 box, type the power of ten in it. Give answers to 3 significant figures.</p>');
  calcAct('calc','Photon energy and photon rate',NX,Object.assign([calcFix(ph_q1,1)],{cycle:[ph_q1,ph_q2]}));
  calcAct('calc','The photoelectric equation',NX,Object.assign([calcFix(pe_q1,3)],{cycle:[pe_q1,pe_q2]}),null,EM+' = hf − Φ');
  calcAct('calc','Stopping potential',NX,Object.assign([calcFix(st_q1,5)],{cycle:[st_q1,st_q2]}),null,'eV<sub>s</sub> = '+EM);
  calcAct('calc','The Compton shift',NX,Object.assign([calcFix(cm_q1,7)],{cycle:[cm_q1,cm_q2]}),null,'Δλ = [[h|mₑc]](1 − cos θ)');
  calcAct('calc','de Broglie wavelength',NX,Object.assign([calcFix(mw_q1,9)],{cycle:[mw_q1,mw_k]}),null,'λ = [[h|p]]');
  calcAct('calc','Electrons through a potential difference',NX,Object.assign([calcFix(mw_a,11)],{cycle:[mw_a,mw_b]}),null,'E<sub>k</sub> = eV and λ = [[h|p]]');
  pairActs('calc',0,1);pairActs('calc',0,1);pairActs('calc',0,1);   // each pair leaves the next two cards first
}
// Readings: Emax = 0.42 f − 2.1 (f in 10¹⁴ Hz, Emax in eV), rounded to 0.1 eV as a student would record them.
const EF_PTS=[{x:6,y:0.4},{x:7,y:0.8},{x:8,y:1.3},{x:9,y:1.7},{x:10,y:2.1}];
{
  const G={xMin:0,xMax:12,yMin:-2.5,yMax:3,xTicks:[0,2,4,6,8,10,12],yTicks:[-2,-1,0,1,2,3],xLabel:'frequency f (× 10¹⁴ Hz)',yLabel:'Eₘₐₓ (eV)',W:520,H:340,pl:56,pb:48,
    label:'Line of best fit for E max against frequency, extended back to the vertical axis'};
  const g0=lineGraph(Object.assign({},G,{points:[[0,0],[0,0]]}));
  let ex='<line class="g-zero" x1="'+g0.gx(0)+'" x2="'+g0.gx(12)+'" y1="'+g0.gy(0)+'" y2="'+g0.gy(0)+'"/>';
  ex+='<polyline class="g-dash" points="'+g0.gx(0)+','+g0.gy(-2.1)+' '+g0.gx(5)+','+g0.gy(0)+'"/>';
  EF_PTS.forEach(p=>{const cx=g0.gx(p.x),cy=g0.gy(p.y);ex+='<path d="M'+(cx-5)+','+(cy-5)+' L'+(cx+5)+','+(cy+5)+' M'+(cx+5)+','+(cy-5)+' L'+(cx-5)+','+(cy+5)+'" stroke="var(--ink)" stroke-width="2"/>';});
  const fig=lineGraph(Object.assign({},G,{points:[[5,0],[12,2.94]],extra:ex})).svg;
  calcAct('calc','Read the E<sub>max</sub>–f graph','A student shines light of five frequencies on a metal and finds E<sub>max</sub> each time from the stopping potential. The line of best fit is drawn through the readings, and extended back (dashed) to the vertical axis.',[
    {q:'The threshold frequency is',unit:'Hz',answer:5.0e14,working:'the line crosses the f axis at 5.0 × 10¹⁴ Hz<br>f₀ = ?||E<sub>max</sub> = 0 at f = f₀<br>f₀ = 5.00 × 10¹⁴ Hz'},
    {q:'The work function of the metal is',unit:'eV',answer:2.1,working:'the line meets the vertical axis at −2.1 eV<br>Φ = ?||E<sub>max</sub> = hf − Φ<br>at f = 0, E<sub>max</sub> = −Φ<br>−Φ = −2.1 eV<br>Φ = 2.1 eV'},
    {q:'The value of h from the gradient of the line is',unit:'J s',answer:6.72e-34,
     working:'ΔE<sub>max</sub> = 2.1 − 0 = 2.1 eV<br>Δf = (10 − 5.0) × 10¹⁴ = 5.0 × 10¹⁴ Hz<br>h = ?||gradient = [[ΔE<sub>max</sub>|Δf]]<br>gradient = [[2.1|5.0 × 10¹⁴]]<br>gradient = 4.2 × 10⁻¹⁵ eV s<br>h = 4.2 × 10⁻¹⁵ × 1.60 × 10⁻¹⁹<br>h = 6.72 × 10⁻³⁴ J s (close to the accepted 6.63 × 10⁻³⁴ J s)'},
    {q:'The threshold wavelength for this metal is',unit:'nm',answer:600,working:'f₀ = 5.0 × 10¹⁴ Hz (from the graph)<br>λ₀ = ?||c = f₀λ₀<br>3.00 × 10⁸ = 5.0 × 10¹⁴ × λ₀<br>λ₀ = [[3.00 × 10⁸|5.0 × 10¹⁴]]<br>λ₀ = 6.0 × 10⁻⁷ m = 600 nm'}
  ],fig,'E<sub>max</sub> = hf − Φ. This is a straight line, y = mx + c, with gradient h and intercept −Φ');
}

/* ================= 4. EXPLAIN (MC: definitions and statements) ================= */
quickCheck('explain','Which statement?',[
  {title:'The wave theory',ctx:'I. Electrons leave the metal as soon as the light is switched on, even when it is very dim.<br>II. The maximum kinetic energy of the electrons does not depend on the intensity of the light.<br>III. Brighter light releases more electrons per second.',
    q:'Which of these observations of the photoelectric effect cannot be explained by the wave theory of light?',
    options:[{text:'I and II only',correct:true},
      {text:'I, II and III',why:'A wave carrying more energy each second could release more electrons each second, so III fits both models. It is not evidence for photons.'},
      {text:'II and III only',why:'I cannot be explained by waves either: a wave spreads its energy out, so in dim light it would take time for the energy to build up to eject an electron.'},
      {text:'I only',why:'II cannot be explained by waves either: a more intense wave carries more energy, so it would give the electrons more kinetic energy.'}],
    explain:'A single electron absorbs the energy of a single photon, so electrons appear instantaneously, and '+EM+' = hf − Φ depends on the frequency, not the intensity. The wave model requires a time delay to build up enough energy, and gives more energy to each electron in brighter light.'},
  {title:'Work function',q:'Which statement defines the work function of a metal?',
    options:[{text:'The minimum energy required to remove an electron from the metal surface',correct:true},
      {text:'The minimum frequency of light that releases electrons from the metal',why:'That is the threshold frequency, f₀ = [[Φ|h]]. The work function is an energy, in J or eV.'},
      {text:'The maximum kinetic energy of an electron released from the metal',why:'That is '+EM+' = hf − Φ: what is left of the photon’s energy after the work function has been supplied.'},
      {text:'The energy one photon gives to an electron in the metal',why:'That is hf. The work function is the part of it needed just to get the electron out of the surface.'}],
    explain:'The work function Φ is the minimum energy required to remove an electron from the metal surface: the energy needed by the least tightly bound electrons.'},
  {title:'Electrons as waves',ctx:'I. A beam of electrons passing through thin graphite makes rings on a screen.<br>II. A beam of electrons is deflected by a magnetic field.<br>III. Electrons passing through two narrow slits build up a pattern of bright and dark fringes.',
    q:'Which of these show that electrons behave as waves?',
    options:[{text:'I and III only',correct:true},
      {text:'I only',why:'III shows it too: bright and dark fringes are an interference pattern, and interference is a wave property.'},
      {text:'II and III only',why:'II is the force on a moving charge in a magnetic field: particle behaviour. I, the diffraction rings, does show wave behaviour.'},
      {text:'I, II and III',why:'A deflection in a magnetic field is the force on a moving charged particle. It shows nothing of a wavelength.'}],
    explain:'Diffraction and interference are wave properties. The rings and fringes fit the de Broglie wavelength λ = [[h|p]]: there is a wave associated with all particles.'},
  {title:'Why graphite?',ctx:'I. The carbon atoms are regularly arranged.<br>II. The gap between the carbon atoms is similar to the de Broglie wavelength of the electrons.<br>III. The electrons are attracted by the carbon nuclei.',
    q:'Electrons accelerated through a few thousand volts make diffraction rings when they pass through a thin layer of graphite. Which properties of the graphite make the rings possible?',
    options:[{text:'I and II only',correct:true},
      {text:'II only',why:'I matters too: the structure of graphite must be regular, so that the same angle gives the same path difference at every gap. Atoms at random places would give no clear rings.'},
      {text:'I, II and III',why:'Attraction by the nuclei does not make rings: the rings come from diffraction, and their size depends on the wavelength λ = [[h|p]].'},
      {text:'I and III only',why:'Diffraction is only noticeable when the gap is similar to the wavelength. The gap between the carbon atoms, about 10⁻¹⁰ m, is close to λ for these electrons.'}],
    explain:'Graphite acts as a diffraction grating: the atoms are regularly arranged, with a small separation between them, similar to the de Broglie wavelength of the electrons. Light, with a wavelength thousands of times larger, is not diffracted by graphite.'},
  {title:'A range of energies',q:'Light of one frequency releases photoelectrons from a metal. Why do the photoelectrons have a range of kinetic energies, from zero up to '+EM+'?',
    options:[{text:'Many electrons need more energy than the work function to leave the metal',correct:true},
      {text:'The photons in the light have a range of energies',why:'Light of one frequency is made of photons that all have the same energy, hf.'},
      {text:'Some electrons absorb more than one photon',why:'A single electron absorbs the energy of a single photon. That is why there is a threshold frequency.'},
      {text:'The intensity of the light is not the same all over the plate',why:'The intensity sets how many photons arrive, not the energy of each one, so it cannot change an electron’s kinetic energy.'}],
    explain:'Every electron gets the same energy, hf. The work function is the minimum energy needed to remove an electron, so only the least tightly bound electrons leave with '+EM+' = hf − Φ. Electrons from deeper in the metal use more energy getting out and leave more slowly.'},
  {title:'Compton scattering',q:'X-rays scattered by the electrons in a block of graphite have a longer wavelength than the X-rays that went in, and the increase is larger at larger angles. What does this show?',
    options:[{text:'Photons carry momentum and collide with electrons like particles',correct:true},
      {text:'X-rays are diffracted by the atoms in the graphite',why:'Diffraction spreads a wave out but does not change its wavelength. The change of wavelength needs a collision.'},
      {text:'Electrons have a de Broglie wavelength',why:'That is shown by electron diffraction. Here it is the X-ray photons whose wavelength changes.'},
      {text:'X-rays are only scattered above a threshold frequency',why:'Compton scattering has no threshold frequency: that is a feature of the photoelectric effect.'}],
    explain:'A photon of momentum [[h|λ]] gives some of its energy and momentum to an electron, both conserved as in a collision of two particles. Its energy E = [[hc|λ]] falls, so its wavelength increases: Δλ = [[h|mₑc]](1 − cos θ). The wave theory predicts no change of wavelength.'}
]);

/* ================= 5. WHICH ROW? (what happens when…) ================= */
quickCheck('whichrow','Which row is correct?',[
  rowQ({title:'Brighter light',q:'Light above the threshold frequency falls on a metal. The intensity is doubled at the same frequency. Which row is correct?',cols:['Photoelectrons per second',EM],
    rows:[{c:['doubles','unchanged'],ok:true},
      {c:['doubles','doubles'],why:'That is the wave-theory prediction. '+EM+' = hf − Φ depends on the energy of one photon, which depends only on the frequency.'},
      {c:['unchanged','doubles'],why:'It is the other way round: twice the intensity at the same frequency means twice as many photons each second, each with the same energy.'},
      {c:['unchanged','unchanged'],why:'Twice as many photons arrive each second, and each releases one electron, so twice as many electrons leave.'}],
    explain:'The intensity sets the number of photons per second, so the number of electrons. The frequency sets the energy of each photon, so '+EM+' = hf − Φ.'}),
  rowQ({title:'Higher frequency, same intensity',q:'The light falling on a photocell is changed from red to blue, of the same intensity. Both release photoelectrons. Which row is correct for the blue light?',cols:['Photoelectric current',EM],
    rows:[{c:['smaller','larger'],ok:true},
      {c:['larger','larger'],why:'Each blue photon carries more energy, so the same intensity (energy per second) is shared between fewer photons, and fewer electrons are released.'},
      {c:['the same','larger'],why:'The same intensity is not the same number of photons: each blue photon has more energy, so fewer arrive each second.'},
      {c:['smaller','the same'],why:EM+' = hf − Φ rises with the frequency, so the blue light gives faster electrons.'}],
    explain:'A blue photon has a higher frequency, so more energy hf: '+EM+' is larger. The same energy per second then means fewer photons per second, so fewer electrons and a smaller current.'}),
  rowQ({title:'Raise the voltage',q:'Electrons are accelerated through a potential difference and pass through a thin layer of graphite, making rings on a screen. The potential difference is increased. Which row is correct?',cols:['de Broglie wavelength','Diameter of the rings'],
    rows:[{c:['decreases','decreases'],ok:true},
      {c:['increases','increases'],why:'A larger p.d. increases the momentum of the electrons, so λ = [[h|p]] decreases.'},
      {c:['decreases','increases'],why:'A shorter wavelength is diffracted through smaller angles (sin θ ∝ λ), so the rings get smaller, not larger.'},
      {c:['increases','decreases'],why:'The rings do get smaller, but because λ = [[h|p]] decreases: the faster electrons have more momentum.'}],
    explain:'Increasing the accelerating p.d. increases the momentum of the electrons, so their de Broglie wavelength λ = [[h|p]] decreases. They are diffracted through smaller angles, so the diameter of the rings decreases: the maxima are closer together.'}),
  rowQ({title:'Compton scattering',q:'An X-ray photon is scattered by a free electron. Which row describes the scattered photon, compared with the photon before?',cols:['Energy','Wavelength'],
    rows:[{c:['smaller','longer'],ok:true},
      {c:['larger','shorter'],why:'The electron recoils, so it gains energy from the photon. The photon can only lose energy.'},
      {c:['the same','longer'],why:'E = [[hc|λ]]: a longer wavelength means less energy, so they cannot be the same.'},
      {c:['smaller','the same'],why:'A photon with less energy has a lower frequency and so a longer wavelength: E = [[hc|λ]].'}],
    explain:'The electron gains kinetic energy and momentum from the photon, so the photon’s energy E = [[hc|λ]] falls and its wavelength increases by Δλ = [[h|mₑc]](1 − cos θ).'}),
  rowQ({title:'A proton and an electron',q:'A proton and an electron are each accelerated from rest through the same potential difference. Which row is correct for the proton, compared with the electron?',cols:['Kinetic energy','de Broglie wavelength'],
    rows:[{c:['the same','shorter'],ok:true},
      {c:['larger','shorter'],why:'Both have charge of size e, so each gains E<sub>k</sub> = eV: the same kinetic energy, whatever the mass.'},
      {c:['the same','longer'],why:'With the same kinetic energy, the heavier proton has more momentum, p = √(2mE<sub>k</sub>), so a shorter wavelength.'},
      {c:['the same','the same'],why:'λ = [[h|p]] and p = √(2mE<sub>k</sub>): the same energy with more mass gives more momentum and a shorter wavelength.'}],
    explain:'E<sub>k</sub> = eV is the same for both. λ = [[h|√(2mE<sub>k</sub>)]], so the proton, about 1840 times as massive, has a wavelength about √1840 ≈ 43 times shorter.'})
]);

/* ================= 6. RATIOS ================= */
quickCheck('ratio','Ratios',[
  {title:'Double the voltage',q:'Electrons accelerated from rest through a potential difference V have a de Broglie wavelength λ. The potential difference is increased to 2V. What is the new wavelength?',
    options:[{text:FR('[[λ|√2]]'),correct:true},
      {text:FR('[[λ|2]]'),why:'Doubling V doubles the kinetic energy, but the momentum goes up only by √2: p = √(2meV).'},
      {text:FR('[[λ|4]]'),why:'λ ∝ [[1|√V]], so a quarter of the wavelength would need 16 times the potential difference.'},
      {text:'√2 λ',why:'More energy means more momentum, so the wavelength gets shorter, not longer.'}],
    explain:'eV = [[p²|2m]] gives p = √(2meV), so λ = [[h|√(2meV)]] ∝ [[1|√V]]: twice the voltage divides λ by √2.'},
  {title:'Same kinetic energy',q:'An electron and a proton have the same kinetic energy. What is [[de Broglie wavelength of the electron|de Broglie wavelength of the proton]]?',
    options:[{text:FR('√([[m<sub>p</sub>|m<sub>e</sub>]])'),correct:true},
      {text:FR('[[m<sub>p</sub>|m<sub>e</sub>]]'),why:'That would be the ratio at the same speed, where p = mv. At the same kinetic energy, p = √(2mE<sub>k</sub>).'},
      {text:FR('√([[m<sub>e</sub>|m<sub>p</sub>]])'),why:'That is upside down: the lighter electron has less momentum, so the longer wavelength.'},
      {text:'1',why:'The same kinetic energy is not the same momentum: p = √(2mE<sub>k</sub>) depends on the mass.'}],
    explain:'λ = [[h|p]] = [[h|√(2mE<sub>k</sub>)]] ∝ [[1|√m]], so the ratio is √([[m<sub>p</sub>|m<sub>e</sub>]]), about 43.'},
  {title:'Same wavelength',q:'Particle X has twice the mass of particle Y. They have the same de Broglie wavelength. What is [[kinetic energy of X|kinetic energy of Y]]?',
    options:[{text:FR('[[1|2]]'),correct:true},
      {text:'2',why:'That is upside down. The same wavelength means the same momentum, and E<sub>k</sub> = [[p²|2m]] is smaller for the larger mass.'},
      {text:FR('[[1|4]]'),why:'X moves at half the speed, but E<sub>k</sub> = ½mv² also has twice the mass: 2 × [[1|4]] = [[1|2]].'},
      {text:'1',why:'The same wavelength gives the same momentum, not the same kinetic energy.'}],
    explain:'λ = [[h|p]], so the momenta are equal. E<sub>k</sub> = [[p²|2m]] ∝ [[1|m]]: twice the mass, half the kinetic energy.'},
  {title:'A shorter wavelength',q:'The wavelength of a laser is halved and its power is kept the same. What happens to the number of photons it emits per second?',
    options:[{text:'It halves',correct:true},
      {text:'It doubles',why:'Each photon now has twice the energy, E = [[hc|λ]], so the same power needs fewer of them, not more.'},
      {text:'It stays the same',why:'The same power is the same energy per second, not the same number of photons: each photon now carries twice the energy.'},
      {text:'It falls to a quarter',why:'E = [[hc|λ]] has λ to the power one, so each photon has twice the energy, not four times.'}],
    explain:'Power = number of photons per second × [[hc|λ]]. Halving λ doubles the energy of each photon, so half as many photons carry the same power.'},
  {title:'Above the threshold',q:'A metal has threshold frequency f₀. Light of frequency 3f₀ releases photoelectrons with maximum kinetic energy K. What is the maximum kinetic energy for light of frequency 5f₀?',
    options:[{text:'2K',correct:true},
      {text:FR('[[5K|3]]'),why:EM+' is not proportional to f: the work function hf₀ is taken off first, '+EM+' = h(f − f₀).'},
      {text:'K',why:'The energy of each photon is larger, so the electrons leave with more kinetic energy.'},
      {text:FR('[[4K|3]]'),why:'Take hf₀ off both: '+EM+' = h(3f₀ − f₀) = 2hf₀ and h(5f₀ − f₀) = 4hf₀.'}],
    explain:EM+' = hf − Φ = h(f − f₀). At 3f₀ it is 2hf₀ = K; at 5f₀ it is 4hf₀ = 2K.'}
]);
$$('.qc-item .pred-q').forEach(p=>{p.innerHTML=FR(p.innerHTML);});
