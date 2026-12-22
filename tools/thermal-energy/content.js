/* ================= Thermal Energy (TODO 6j, 13 Dec 2026): IAL 125, 128, 129 and its IB B.1 twin, in the IAL/IB format =================
   Built by tools/thermal-energy/build.py into thermal-energy-ial.html (LV 'ial') and thermal-energy.html (LV 'ib'). Edit the
   source, never the built pages. Format (tools/handoffs/ial-workouts.md, Alex 6 Dec 2026): a tab per animation (nothing under
   the frame), Calculations (one question on screen per equation, Next question cycles through its kinds), then three
   multiple-choice tabs.
   Frames: IAL specific-heat.html and heating-curve.html (level=ial); IB those two (level=ib), heat-transfer.html (level=ib, its
   Conduction part is the rate ΔQ/Δt = kAΔT/Δx) and wiens-law.html (level=ib). latent-heat.html (CP13) and thermistor.html (CP12)
   are IAL core practicals, so they are links on the tab row, never frames. specific-heat.html and heating-curve.html are IGCSE
   practicals (5.14P, 5.11P) but not IAL or IB ones, as the 6j plan says. Only heating-curve.html has a Questions mode.
   Kept out for 6k (Ideal Gases, built at the same time): KE ∝ T, ½m⟨c²⟩ = 3/2 kT, rms speed and the gas laws (IAL 129 to 132,
   IB B.3). This page has 129 only as absolute zero and the kelvin scale.
   Which three MC kinds: IAL Past Paper Index (13 Dec 2026; 41 MCQs on 125, 128, 129 without the gas rows): which row (KE and PE
   on a change of state, internal energy) most; definitions and explanations (internal energy, absolute zero, why a measured c
   differs) next; reading heating and cooling curves next. IB Physics Question Index, B.1 MCs (166): ratios and choose the
   expression most, then which statement or explain, then choose or read a graph; so the IB page has Explain, Ratios and
   Expressions, and Read the Graph (the heating-curve kinds that both courses ask).
   Question kinds modelled on (scenario, numbers and wording changed; nothing copied; R = reserved, for the kind only):
   Which Row? (IAL): 6PH05R Jun 2014 Q7, WPH05 Jan 2017 Q6, Jun 2017 Q4, Jun 2018 Q9, WPH15 Oct 2020 Q8 R, Jan 2024 Q1 R (KE and
   PE on melting, boiling and condensing); IB P2 May 2024 TZ2 Q2(b) R, May 2023 TZ1 Q2(c) R (water and steam at 100 °C).
   Explain (IAL): 6PH05 Jan 2013 Q5, WPH05 Jun 2014 Q5 (internal energy); WPH05 Jan 2014 Q6, Jan 2018 Q1, Jun 2019 Q3, 6PH05R
   Jun 2013 Q10, 6PH05 Jun 2015 Q8 (absolute zero); WPH05 Jan 2015 Q2, WPH15 Jan 2022 Q2 R (why a measured c differs).
   Explain (IB): P2 Nov 2011 QA2(a), Nov 2016 Q3(a) (internal energy); P1 May 2019 TZ2 Q10, Nov 2025 TZ3 Q14 R, May 2026 TZ2
   Q10 R, P2 May 2021 TZ1 Q3(b)(ii) (a change of state); P1 Nov 2007 Q14, May 2014 TZ2 Q9 (thermal equilibrium); P1 Nov 2022 Q29
   R, P2 May 2025 TZ2 Q2(a) R (conduction).
   Ratios and expressions (IB): P1 May 2010 TZ2 Q7, Nov 2021 Q9, May 2023 TZ1 Q10, Q13 R (ratios); May 2025 TZ1 Q10 R, Nov 2013
   Q7, May 2017 TZ2 Q11, Nov 2021 Q11, May 2026 TZ3 Q11 R (choose the expression); P2 May 2015 TZ1 Q7, May 2014 TZ1 Q9 (ice
   melting in water).
   Read the Graph: IAL WPH05 Jan 2016 Q8, WPH15 Jan 2025 Q10 R, Jan 2023 Q4 R, WPH15/01A Jan 2026 Q6 R; IB P1 Nov 2023 TZ2 Q8 R,
   Nov 2016 Q9, May 2016 Q10, Nov 2012 Q9 (heating and cooling curves).
   Calculations: IAL 9PH0/02 Specimen Q17, Nov 2021 Q12 (steam heating a drink), Jun 2023 Q12 R (a metal by mixing), WPH05 Jun 2016
   Q11 (a shower), Jan 2019 Q13(b) (a flow), WPH15 Jan 2021 Q12 R, Oct 2021 Q12 R (a kettle boiling away), Jan 2022 Q12 R (ice in
   a drink), Oct 2024 Q12 R (a metal by mixing), Jun 2025 Q16(a) R (freeze and cool), Oct 2023 Q16 R; IB P2 May 2017 TZ1 Q4(c)
   (a flow), Nov 2018 Q7(b)(i) (boiling a cold liquid), May 2015 TZ2 Q3(b)(i), May 2021 TZ1 Q3(b)(i) (L from a kettle), May 2011
   TZ2, May 2012 TZ1, May 2021 TZ1 Q3(c) (mixing), May 2025 TZ3 Q7(e) R, May 2026 TZ1 Q8(d)(ii) R, May 2025 TZ2 Q2(b) R
   (conduction), Nov 2018, Nov 2017, May 2024 TZ2 Q5(c)(ii) R (L = σAT⁴ and Wien). The fixed cards: 9PH0/03 Jun 2019 Q2(b)(i),
   Oct 2020 Q6(b) R, IB P2 Nov 2023 TZ2 Q1(d) R (c from the gradient of a θ–t graph); IB P2 May 2023 TZ1 Q2 R, May 2024 TZ2 Q2 R
   (c and L from a heating curve).
   Feedback worded from the mark schemes: 6PH05 Jun 2014 Q13 ("(total) kinetic energy and potential energy of molecules"; "no
   energy transferred to surroundings"); 6PH05 Jan 2011 Q14(b) (heating to the melting point "energy supplied is (mainly)
   transformed into K.E. of atoms/molecules"; at the melting point "no change in K.E. ... energy supplied is transformed into
   P.E."); 6PH05 Jun 2012 Q14(b) (internal energy is the sum of molecular kinetic and potential energies; at absolute zero the
   kinetic energy of the molecules is zero); 9PH0/02 Jun 2025 Q21(a) R (absolute zero: "the temperature at which the (mean)
   molecular kinetic energy is zero"); IB P2 Nov 2016 Q3(a) (internal energy is the total intermolecular potential energy plus the
   random kinetic energy); May 2024 TZ2 Q2(b) R, May 2023 TZ1 Q2(c) R (same molecular KE, the steam has greater intermolecular
   PE); Nov 2020 Q3(b) (freezing: bonds form, PE falls, mean KE unchanged); May 2025 TZ2 Q2 R (conduction: "kinetic energy
   transferred via collisions between adjacent particles"; in metals "electrons that collide with atoms/ions").
   Symbols: IAL ΔE = mcΔθ and ΔE = LΔm, θ in °C; IB Q = mcΔT and Q = mL, T in °C or K, ΔQ/Δt = kAΔT/Δx, L = σAT⁴ and
   λ<sub>max</sub>T = 2.9 × 10⁻³ m K. */
const LV='%%LV%%',IB=LV==='ib';
const LQ='level='+LV;
const EE=IB?'Q':'ΔE',TH=IB?'T':'θ',DT=IB?'ΔT':'Δθ',DM=IB?'m':'Δm';
const EQC=EE+' = mc'+DT,EQL=IB?'Q = mL':'ΔE = LΔm';
const LM='λ<sub>max</sub>',WB=2.9e-3,WBS='2.9 × 10⁻³';
const CU='J kg⁻¹ K⁻¹',LU='J kg⁻¹';
const rowQ=o=>{const n=o.cols.length,row=c=>'<span class="row-opt" style="--nc:'+n+'">'+c.map(x=>'<span>'+x+'</span>').join('')+'</span>';
  return {title:o.title,ctx:o.ctx,q:o.q,pre:(o.pre||'')+'<div class="row-head" style="--nc:'+n+'" aria-hidden="true">'+o.cols.map(x=>'<span>'+x+'</span>').join('')+'</div>',
    options:o.rows.map(r=>({text:row(r.c),correct:r.ok,why:r.why})),explain:o.explain};};

/* ================= 1. HEATING (frame: specific-heat.html) ================= */
exploreFrameQ('heating','Specific heat capacity',
  'An immersion heater warms a block of metal or a beaker of water. Choose the material and the mass m and press <b>Play</b>. The energy supplied comes from the ammeter and voltmeter ('+EE+' = VIt), and the temperature rise follows '+EQC+': a material with a large specific heat capacity c needs more energy for each kilogram and each kelvin, so it warms more slowly. Try <b>No lagging</b>: energy is transferred to the surroundings, so the temperature rises less than '+EQC+' predicts, and a value of c found this way is too large. <b>Experiment</b> plots '+TH+' against t as it runs; the gradient of the straight part is '+DT+'/Δt, so c = [[VI|m × gradient]].',
  'animations/specific-heat.html',LQ,'Specific heat capacity animation: an immersion heater in a block or a beaker of water, with an ammeter, a voltmeter and a thermometer, beside the temperature–time graph','specific heat capacity');

/* ================= 2. CHANGING STATE (frame: heating-curve.html) ================= */
exploreFrameQ('state','Changing state and internal energy',
  'Heat crushed ice until it becomes steam, and watch the molecules beside the temperature–time graph, or press <b>Experiment</b> and choose <b>Stearic acid, cooling</b>. While the solid or the liquid warms, the energy supplied is mainly transformed into the kinetic energy of the molecules, so the temperature rises. While it melts or boils, the temperature stays constant: the mean kinetic energy of the molecules does not change, and the energy supplied increases their '+(IB?'intermolecular ':'')+'potential energy instead ('+EQL+'). The internal energy, the sum of the random kinetic and potential energies of the molecules, increases at every stage. When you are ready, press <b>Questions</b>: what happens to the kinetic, potential and internal energy on each part of a curve, and L or c worked out from the graph'+(IB?', or sketch the curve':'')+'.',
  'animations/heating-curve.html',LQ,'Heating curve animation: a beaker on a hot plate and its molecules beside the temperature–time graph','heating curve');

/* ================= 3. HEAT TRANSFER (IB only; frame: heat-transfer.html) ================= */
if(IB)exploreFrameQ('transfer','Conduction, convection and radiation',
  'Choose <b>Conduction</b>: a slab between hot and cold water. Change the material, the area A, the thickness Δx and the temperature difference ΔT, and watch the rate of conduction ΔQ/Δt = kAΔT/Δx and the temperature–distance graph across the slab; <b>Keep this</b> leaves a line to compare with. In any solid, the particles vibrate and pass kinetic energy to adjacent particles in collisions; in a metal, free electrons also move through it and collide with the ions, so metals have a large thermal conductivity k. Then try <b>Convection</b>, where warmer fluid rises because it is less dense, and <b>Radiation</b>, where a matt black surface emits and absorbs infrared better than a shiny one.',
  'animations/heat-transfer.html',LQ,'Heat transfer animation: thermal conduction through a slab between hot and cold water, with convection and radiation as the other parts','heat transfer');

/* ================= 4. BLACK BODIES (IB only; frame: wiens-law.html) ================= */
if(IB)exploreFrameQ('blackbody','Black-body radiation',
  'A black body absorbs all the radiation that falls on it, and gives out radiation with a spectrum that depends only on its temperature. Choose a star or drag the peak of the curve. A hotter body gives out more at every wavelength, so the power it radiates, L = σAT⁴, rises steeply; and its peak moves to a shorter wavelength, so '+LM+'T stays the same (Wien’s displacement law). <b>Keep this curve</b> leaves a curve to compare with. When you are ready, press <b>Questions</b>: where a hotter or cooler body’s peak lies, the temperature from a curve, and '+LM+' from a temperature.',
  'animations/wiens-law.html',LQ,'Wien’s law animation: a star seen through a telescope beside its black-body radiation curve, intensity against wavelength','black-body radiation');

/* ================= 5. CALCULATIONS: every equation, one question on screen, Next question cycles its kinds ================= */
// A number to s significant figures, written out, and in standard form.
const st_r=(x,s)=>+(x*(1+1e-12)).toPrecision(s||3);
const st_f=(x,s)=>{s=s||3;const v=st_r(x,s);if(v===0)return '0';const e=Math.floor(Math.log10(Math.abs(v))+1e-9);
  const t=v.toFixed(Math.max(0,s-1-e)),q=t.split('.');if(q[0].replace('-','').length>4)q[0]=q[0].replace(/\B(?=(\d{3})+(?!\d))/g,' ');return q.join('.').replace('-','−');};
const st_s=(x,s)=>{const t=(x*(1+1e-12)).toExponential((s||3)-1).split('e');return t[0]+' × 10'+String(+t[1]).replace('-','⁻').replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);};
// Written out between 0.001 and 99 999, otherwise in standard form (for a reading in the working).
const st_n=(x,s)=>{const a=Math.abs(x);return a!==0&&(a>=1e5||a<1e-3)?st_s(x,s):st_f(x,s);};
// A temperature in °C to one decimal place, with a proper minus sign.
const st_t=x=>x.toFixed(1).replace('-','−');
const CW=4180,CI=2100,LF=3.34e5,LVAP=2.26e6,SIG=5.67e-8,SIGS='5.67 × 10⁻⁸';
const MET=[['aluminium',900],['copper',385],['iron',450],['brass',380]];

// EE = mc DT. The first kind finds c (an unknown metal) or a final temperature; the second gets the energy from a power and a time,
// or finds the mass flowing each second through a heater.
const mc_q1=rnd=>{
  if(rnd()<0.5){const c=calcPick(rnd,MET)[1],m=calcPick(rnd,[0.500,0.750,1.20,1.50]),d=calcPick(rnd,[8.0,12.5,15.0,18.4,24.0]),E=st_r(m*c*d),ans=st_r(E/(m*d));
    return {q:'A '+st_f(m)+' kg block of an unknown metal is heated. Its temperature rises by '+st_f(d)+' K when '+st_n(E)+' J of energy is transferred to it. The specific heat capacity of the metal is',unit:CU,answer:ans,
      working:'m = '+st_f(m)+' kg<br>'+EE+' = '+st_n(E)+' J<br>'+DT+' = '+st_f(d)+' K<br>c = ?||'+EQC+'<br>c = [['+EE+'|m'+DT+']]<br>c = [['+st_n(E)+'|'+st_f(m)+' × '+st_f(d)+']]<br>c = '+st_f(ans)+' '+CU};}
  const P=calcPick(rnd,[['The battery pack of a Mars rover',[12.0,15.0],1100,[-35.0,-28.0],[2.6e5,3.1e5]],
    ['The water in a diver’s heated suit',[1.50,2.00],CW,[8.0,10.5],[1.8e5,2.4e5]],
    ['The water in a robot lawnmower’s cooling tank',[0.800,1.20],CW,[14.0,17.5],[6.0e4,8.5e4]]]);
  const m=calcPick(rnd,P[1]),c=P[2],t0=calcPick(rnd,P[3]),E=calcPick(rnd,P[4]),d=E/(m*c),fin=st_r(t0+d);
  return {q:P[0]+' has a mass of '+st_f(m)+' kg and a specific heat capacity of '+c+' '+CU+'. It starts at '+st_t(t0)+' °C, and a heater transfers '+st_s(E,2)+' J to it. Its final temperature is',unit:'°C',answer:fin,
    hints:['Find the temperature rise '+DT+' first, then add it to the starting temperature.'],
    working:'m = '+st_f(m)+' kg<br>c = '+c+' '+CU+'<br>'+EE+' = '+st_s(E,2)+' J<br>'+TH+' at the start = '+st_t(t0)+' °C<br>final '+TH+' = ?||'+EQC+'<br>'+DT+' = [['+EE+'|mc]] = [['+st_s(E,2)+'|'+st_f(m)+' × '+c+']]<br>'+DT+' = '+st_f(d,4)+' K<br>final '+TH+' = '+st_t(t0)+' + '+st_f(d,4)+'<br>final '+TH+' = '+st_f(fin)+' °C'};};
const mc_q2=rnd=>{const k=calcPick(rnd,['pt','vi','flow']);
  if(k==='pt'){const mt=calcPick(rnd,MET.slice(0,3)),P=calcPick(rnd,[24.0,36.0,48.0]),t=calcPick(rnd,[4.00,5.00,8.00]),m=calcPick(rnd,[0.800,1.00,1.50]),E=P*t*60,d=st_r(E/(m*mt[1]));
    return {q:'A '+st_f(P)+' W heater warms a '+st_f(m)+' kg block of '+mt[0]+' (specific heat capacity '+mt[1]+' '+CU+') for '+st_f(t)+' minutes. Assume all the energy heats the block. The temperature rise of the block is',unit:'K',answer:d,
      hints:['The energy supplied is power × time, with the time in seconds.'],
      working:'P = '+st_f(P)+' W<br>t = '+st_f(t)+' min = '+st_g0(t*60)+' s<br>m = '+st_f(m)+' kg<br>c = '+mt[1]+' '+CU+'<br>'+DT+' = ?||'+EE+' = Pt = '+st_f(P)+' × '+st_g0(t*60)+'<br>'+EE+' = '+st_n(E)+' J<br>'+EQC+'<br>'+DT+' = [['+EE+'|mc]] = [['+st_n(E)+'|'+st_f(m)+' × '+mt[1]+']]<br>'+DT+' = '+st_f(d)+' K'};}
  if(k==='vi'){const I=calcPick(rnd,[3.50,4.20,5.00]),t=calcPick(rnd,[300,420,600]),c0=calcPick(rnd,[1800,1950,2100]),m=0.400,E=12.0*I*t,d=Math.round(E/(m*c0)*10)/10,c=st_r(E/(m*d));
    return {q:'A heater in 0.400 kg of cooking oil has a potential difference of 12.0 V across it and a current of '+st_f(I)+' A in it. In '+t+' s the temperature of the oil rises by '+d.toFixed(1)+' K. Assume all the energy heats the oil. The specific heat capacity of the oil is',unit:CU,answer:c,
      hints:['The energy supplied is VIt.'],
      working:'V = 12.0 V<br>I = '+st_f(I)+' A<br>t = '+t+' s<br>m = 0.400 kg<br>'+DT+' = '+d.toFixed(1)+' K<br>c = ?||'+EE+' = VIt = 12.0 × '+st_f(I)+' × '+t+'<br>'+EE+' = '+st_n(E)+' J<br>'+EQC+'<br>c = [['+EE+'|m'+DT+']] = [['+st_n(E)+'|0.400 × '+d.toFixed(1)+']]<br>c = '+st_f(c)+' '+CU};}
  const P=calcPick(rnd,[8.50,9.50,10.5]),a=calcPick(rnd,[10.0,12.0,15.0]),b=calcPick(rnd,[38.0,40.0,42.0]),r=st_r(P*1000/(CW*(b-a)));
  return {q:'An electric shower has a power of '+st_f(P)+' kW. Water enters it at '+st_f(a)+' °C and leaves at '+st_f(b)+' °C. The specific heat capacity of water is '+CW+' '+CU+'. Assume all the energy heats the water. The mass of water flowing through the shower each second is',unit:'kg s⁻¹',answer:r,
    hints:['In one second the heater transfers '+st_f(P*1000,3)+' J.','So the mass heated each second is [[energy each second|c'+DT+']].'],
    working:'P = '+st_f(P)+' kW = '+st_g0(P*1000)+' W<br>'+DT+' = '+st_f(b)+' − '+st_f(a)+' = '+st_f(b-a)+' K<br>c = '+CW+' '+CU+'<br>mass each second = ?||'+EQC+', and in one second '+EE+' = '+st_g0(P*1000)+' J<br>m = [['+EE+'|c'+DT+']] = [['+st_g0(P*1000)+'|'+CW+' × '+st_f(b-a)+']]<br>m = '+st_f(r)+' kg, so '+st_f(r)+' kg s⁻¹'};};
// A whole number written as it is, with a space in numbers of 10 000 and over.
function st_g0(x){return Math.abs(x)>=1e4?Math.round(x).toLocaleString('en-GB').replace(/,/g,' '):String(+x.toFixed(6));}

// EE = L DM. The first kind finds the energy, the mass or L; the second boils water away with a kettle, freezes water in a
// freezer, or boils liquid oxygen in a rocket's tank.
const ml_q1=rnd=>{const k=calcPick(rnd,['E','m','L']);
  if(k==='E'){const m=calcPick(rnd,[0.250,0.420,0.0850]),E=st_r(m*LF);
    return {q:'The specific latent heat of fusion of ice is 3.34 × 10⁵ '+LU+'. The energy needed to melt '+st_f(m)+' kg of ice at 0 °C is',unit:'J',answer:E,
      working:DM+' = '+st_f(m)+' kg<br>L = 3.34 × 10⁵ '+LU+'<br>'+EE+' = ?||'+EQL+'<br>'+EE+' = 3.34 × 10⁵ × '+st_f(m)+'<br>'+EE+' = '+st_s(E)+' J'};}
  if(k==='m'){const E=calcPick(rnd,[1.50e5,4.80e5,9.00e4]),m=st_r(E/LVAP);
    return {q:'A heater supplies '+st_s(E,3)+' J to water at 100 °C. The specific latent heat of vaporisation of water is 2.26 × 10⁶ '+LU+'. The mass of water that boils away is',unit:'kg',answer:m,
      working:EE+' = '+st_s(E,3)+' J<br>L = 2.26 × 10⁶ '+LU+'<br>'+DM+' = ?||'+EQL+'<br>'+DM+' = [['+EE+'|L]] = [['+st_s(E,3)+'|2.26 × 10⁶]]<br>'+DM+' = '+st_n(m)+' kg'};}
  const S=calcPick(rnd,[['solid paraffin wax',2.1e5],['tin',5.9e4],['frozen ethanol',1.09e5]]),m=calcPick(rnd,[0.0600,0.150,0.240]),E=st_r(m*S[1]),L=st_r(E/m);
  return {q:st_n(E)+' J is needed to melt '+st_f(m)+' kg of '+S[0]+' at its melting point. The specific latent heat of fusion of '+S[0].replace('solid ','')+' is',unit:LU,answer:L,
    working:EE+' = '+st_n(E)+' J<br>'+DM+' = '+st_f(m)+' kg<br>L = ?||'+EQL+'<br>L = [['+EE+'|'+DM+']] = [['+st_n(E)+'|'+st_f(m)+']]<br>L = '+st_s(L)+' '+LU};};
const ml_q2=rnd=>{const k=calcPick(rnd,['kettle','freeze','lox']);
  if(k==='kettle'){const P=calcPick(rnd,[1.80,2.20,2.80]),t=calcPick(rnd,[2.00,3.00,4.00]),E=P*1000*t*60,m=st_r(E*0.95/LVAP),L=st_r(E/m);
    return {q:'A kettle of power '+st_f(P)+' kW is left switched on after the water in it boils. In '+st_f(t)+' minutes the mass of water in the kettle falls by '+st_f(m)+' kg. Assuming all the energy boils the water, the specific latent heat of vaporisation of water is',unit:LU,answer:L,
      hints:['The energy supplied is power × time, with the power in W and the time in s.'],
      working:'P = '+st_f(P)+' kW = '+st_g0(P*1000)+' W<br>t = '+st_f(t)+' min = '+st_g0(t*60)+' s<br>'+DM+' = '+st_f(m)+' kg<br>L = ?||'+EE+' = Pt = '+st_g0(P*1000)+' × '+st_g0(t*60)+'<br>'+EE+' = '+st_s(E)+' J<br>'+EQL+'<br>L = [['+EE+'|'+DM+']] = [['+st_s(E)+'|'+st_f(m)+']]<br>L = '+st_s(L)+' '+LU};}
  if(k==='freeze'){const m=calcPick(rnd,[0.240,0.300,0.180]),P=calcPick(rnd,[45.0,55.0,60.0]),E=m*LF,t=st_r(E/P);
    return {q:'An ice-cube tray holds '+st_f(m)+' kg of water at 0 °C. The freezer removes energy from it at a rate of '+st_f(P)+' W. The specific latent heat of fusion of ice is 3.34 × 10⁵ '+LU+'. The time it takes for all the water to freeze is',unit:'s',answer:t,
      hints:['First find the energy that must be removed to freeze the water.','A power of '+st_f(P)+' W removes '+st_f(P)+' J each second.'],
      working:DM+' = '+st_f(m)+' kg<br>L = 3.34 × 10⁵ '+LU+'<br>P = '+st_f(P)+' W<br>t = ?||'+EQL+'<br>'+EE+' = 3.34 × 10⁵ × '+st_f(m)+'<br>'+EE+' = '+st_s(E)+' J<br>t = [['+EE+'|P]] = [['+st_s(E)+'|'+st_f(P)+']]<br>t = '+st_n(t)+' s'};}
  const P=calcPick(rnd,[350,480,620]),m=st_r(P*60/2.13e5);
  return {q:'Energy leaks into a rocket’s tank of liquid oxygen, at its boiling point, at a rate of '+P+' W. The specific latent heat of vaporisation of oxygen is 2.13 × 10⁵ '+LU+'. The mass of oxygen that boils off each minute is',unit:'kg',answer:m,
    hints:['In one minute the energy that leaks in is '+P+' × 60 J.'],
    working:'P = '+P+' W<br>t = 60 s<br>L = 2.13 × 10⁵ '+LU+'<br>'+DM+' = ?||'+EE+' = Pt = '+P+' × 60<br>'+EE+' = '+st_n(P*60)+' J<br>'+EQL+'<br>'+DM+' = [['+EE+'|L]] = [['+st_n(P*60)+'|2.13 × 10⁵]]<br>'+DM+' = '+st_n(m)+' kg'};};

// Two or three stages, one body: warm the ice then melt it; condense steam then cool the water; cool water, freeze it, cool the ice.
const tw_q=rnd=>{const k=calcPick(rnd,['ice','steam','freezer']);
  if(k==='ice'){const m=calcPick(rnd,[0.150,0.0800,0.250]),a=calcPick(rnd,[-12.0,-18.0,-6.0]),E1=m*CI*(-a),E2=m*LF,E=st_r(E1+E2);
    return {q:'A '+st_f(m)+' kg block of ice at '+st_t(a)+' °C is taken from a freezer. The specific heat capacity of ice is '+CI+' '+CU+' and its specific latent heat of fusion is 3.34 × 10⁵ '+LU+'. The energy needed to turn it into water at 0 °C is',unit:'J',answer:E,
      hints:['There are two stages: warm the ice to 0 °C, then melt it. Find the energy for each and add them.'],
      working:'m = '+st_f(m)+' kg<br>c of ice = '+CI+' '+CU+'<br>L = 3.34 × 10⁵ '+LU+'<br>'+EE+' = ?||warm the ice: '+EE+'₁ = mc'+DT+' = '+st_f(m)+' × '+CI+' × '+st_f(-a)+'<br>'+EE+'₁ = '+st_n(E1,4)+' J<br>melt it: '+EE+'₂ = mL = '+st_f(m)+' × 3.34 × 10⁵<br>'+EE+'₂ = '+st_n(E2,4)+' J<br>'+EE+' = '+st_n(E1,4)+' + '+st_n(E2,4)+'<br>'+EE+' = '+st_s(E)+' J'};}
  if(k==='steam'){const m=calcPick(rnd,[0.0200,0.0150,0.0350]),b=calcPick(rnd,[45.0,60.0,37.0]),E1=m*LVAP,E2=m*CW*(100-b),E=st_r(E1+E2);
    return {q:'Steam at 100 °C is bubbled into a cold drink. '+st_f(m)+' kg of steam condenses, and the water it forms cools to '+st_f(b)+' °C. The specific latent heat of vaporisation of water is 2.26 × 10⁶ '+LU+' and its specific heat capacity is '+CW+' '+CU+'. The energy given out to the drink is',unit:'J',answer:E,
      hints:['There are two stages: the steam condenses at 100 °C, then the water it forms cools. Find the energy for each and add them.'],
      working:'m = '+st_f(m)+' kg<br>L = 2.26 × 10⁶ '+LU+'<br>c = '+CW+' '+CU+'<br>'+EE+' = ?||condense: '+EE+'₁ = mL = '+st_f(m)+' × 2.26 × 10⁶<br>'+EE+'₁ = '+st_n(E1,4)+' J<br>cool: '+EE+'₂ = mc'+DT+' = '+st_f(m)+' × '+CW+' × '+st_f(100-b)+'<br>'+EE+'₂ = '+st_n(E2,4)+' J<br>'+EE+' = '+st_n(E1,4)+' + '+st_n(E2,4)+'<br>'+EE+' = '+st_s(E)+' J'};}
  const m=calcPick(rnd,[0.400,0.250,0.600]),a=calcPick(rnd,[15.0,20.0,12.0]),b=calcPick(rnd,[-18.0,-12.0,-20.0]),E1=m*CW*a,E2=m*LF,E3=m*CI*(-b),E=st_r(E1+E2+E3);
  return {q:'A freezer turns '+st_f(m)+' kg of water at '+st_f(a)+' °C into ice at '+st_t(b)+' °C. For water c = '+CW+' '+CU+'; for ice c = '+CI+' '+CU+' and the specific latent heat of fusion is 3.34 × 10⁵ '+LU+'. The energy the freezer must remove is',unit:'J',answer:E,
    hints:['There are three stages: cool the water to 0 °C, freeze it, then cool the ice. Find the energy for each and add them.'],
    working:'m = '+st_f(m)+' kg<br>'+EE+' = ?||cool the water: '+EE+'₁ = '+st_f(m)+' × '+CW+' × '+st_f(a)+' = '+st_n(E1,4)+' J<br>freeze it: '+EE+'₂ = '+st_f(m)+' × 3.34 × 10⁵ = '+st_n(E2,4)+' J<br>cool the ice: '+EE+'₃ = '+st_f(m)+' × '+CI+' × '+st_f(-b)+' = '+st_n(E3,4)+' J<br>'+EE+' = '+st_n(E1,4)+' + '+st_n(E2,4)+' + '+st_n(E3,4)+'<br>'+EE+' = '+st_s(E)+' J'};};

// Mixing: the energy lost by the hot object = the energy gained by the cold one. c of a metal; the final temperature of a bath;
// ice melting in a drink.
const mx_q=rnd=>{const k=calcPick(rnd,['c','bath','ice']);
  if(k==='c'){const mt=calcPick(rnd,MET.slice(0,3)),mm=calcPick(rnd,[0.200,0.150,0.250]),mw=calcPick(rnd,[0.300,0.250,0.400]),tw=calcPick(rnd,[18.0,20.0,16.0]),
      tf=Math.round((mm*mt[1]*100+mw*CW*tw)/(mm*mt[1]+mw*CW)*10)/10,gain=mw*CW*(tf-tw),c=st_r(gain/(mm*(100-tf)));
    return {q:'A '+st_f(mm)+' kg block of an unknown metal is heated in boiling water to 100.0 °C, then put into '+st_f(mw)+' kg of water at '+st_f(tw)+' °C in an insulated cup. The block and the water end at '+tf.toFixed(1)+' °C. The specific heat capacity of water is '+CW+' '+CU+'. Assume no energy goes to the cup or the surroundings. The specific heat capacity of the metal is',unit:CU,answer:c,
      hints:['The energy lost by the block = the energy gained by the water.','The block cools by 100.0 − '+tf.toFixed(1)+' K; the water warms by '+tf.toFixed(1)+' − '+st_f(tw)+' K.'],
      working:'block: m = '+st_f(mm)+' kg, '+DT+' = 100.0 − '+tf.toFixed(1)+' = '+(100-tf).toFixed(1)+' K<br>water: m = '+st_f(mw)+' kg, '+DT+' = '+tf.toFixed(1)+' − '+st_f(tw)+' = '+(tf-tw).toFixed(1)+' K<br>c of the metal = ?||energy gained by the water = '+st_f(mw)+' × '+CW+' × '+(tf-tw).toFixed(1)+'<br>energy gained by the water = '+st_n(gain,4)+' J<br>energy lost by the block = energy gained by the water<br>'+st_f(mm)+' × c × '+(100-tf).toFixed(1)+' = '+st_n(gain,4)+'<br>c = [['+st_n(gain,4)+'|'+st_f(mm)+' × '+(100-tf).toFixed(1)+']]<br>c = '+st_f(c)+' '+CU};}
  if(k==='bath'){const P=calcPick(rnd,[[80.0,45.0,20.0,12.0],[60.0,48.0,25.0,14.0],[90.0,42.0,15.0,10.0]]),tf=st_r((P[0]*P[1]+P[2]*P[3])/(P[0]+P[2]));
    return {q:'A bath holds '+st_f(P[0])+' kg of water at '+st_f(P[1])+' °C. '+st_f(P[2])+' kg of cold water at '+st_f(P[3])+' °C is added and mixed in. Assume no energy goes to the bath or the surroundings. The final temperature of the water is',unit:'°C',answer:tf,
      hints:['The energy lost by the hot water = the energy gained by the cold water.','c is the same on both sides, so it cancels.'],
      working:'hot: m = '+st_f(P[0])+' kg at '+st_f(P[1])+' °C<br>cold: m = '+st_f(P[2])+' kg at '+st_f(P[3])+' °C<br>final '+TH+' = ?||energy lost by the hot water = energy gained by the cold water<br>'+st_f(P[0])+' × c × ('+st_f(P[1])+' − '+TH+') = '+st_f(P[2])+' × c × ('+TH+' − '+st_f(P[3])+')<br>'+st_g0(P[0]*P[1])+' − '+st_f(P[0])+TH+' = '+st_f(P[2])+TH+' − '+st_g0(P[2]*P[3])+'<br>'+st_f(P[0]+P[2])+TH+' = '+st_g0(P[0]*P[1]+P[2]*P[3])+'<br>'+TH+' = [['+st_g0(P[0]*P[1]+P[2]*P[3])+'|'+st_f(P[0]+P[2])+']]<br>'+TH+' = '+st_f(tf)+' °C'};}
  const P=calcPick(rnd,[[0.0300,0.250,22.0],[0.0400,0.300,25.0],[0.0200,0.200,18.0]]),mi=P[0],md=P[1],td=P[2],
    A=md*CW*td,B=mi*LF,tf=st_r((A-B)/(CW*(md+mi)));
  return {q:st_f(mi)+' kg of ice at 0 °C is put into '+st_f(md)+' kg of lemonade at '+st_f(td)+' °C. All the ice melts. The specific heat capacity of the lemonade and of water is '+CW+' '+CU+', and the specific latent heat of fusion of ice is 3.34 × 10⁵ '+LU+'. Assume no energy goes to the glass or the surroundings. The final temperature of the drink is',unit:'°C',answer:tf,
    hints:['The ice gains energy in two stages: it melts, then the water it forms warms from 0 °C to the final temperature.','Energy gained by the ice = energy lost by the lemonade.'],
    working:'ice: m = '+st_f(mi)+' kg at 0 °C<br>lemonade: m = '+st_f(md)+' kg at '+st_f(td)+' °C<br>final '+TH+' = ?||gained by the ice = lost by the lemonade<br>mL + mc('+TH+' − 0) = m<sub>lemonade</sub>c('+st_f(td)+' − '+TH+')<br>gained = '+st_f(mi)+' × 3.34 × 10⁵ + '+st_f(mi)+' × '+CW+' × '+TH+'<br>gained = '+st_g0(B)+' + '+st_g0(mi*CW)+TH+'<br>lost = '+st_f(md)+' × '+CW+' × ('+st_f(td)+' − '+TH+')<br>lost = '+st_g0(A)+' − '+st_g0(md*CW)+TH+'<br>'+st_g0(B)+' + '+st_g0(mi*CW)+TH+' = '+st_g0(A)+' − '+st_g0(md*CW)+TH+'<br>'+st_g0(CW*(md+mi))+TH+' = '+st_g0(A-B)+'<br>'+TH+' = [['+st_g0(A-B)+'|'+st_g0(CW*(md+mi))+']]<br>'+TH+' = '+st_f(tf)+' °C'};};

// IB: conduction, ΔQ/Δt = kAΔT/Δx. The first kind finds the rate; the second rearranges for the thickness or for k.
const cd_q1=rnd=>{const P=calcPick(rnd,[['A glass window pane','glass',0.96,0.960,'1.20 m × 0.800 m',0.00400,'4.00 mm',18.0,4.0],
    ['A brick wall','brick',0.60,12.0,'12.0 m²',0.200,'0.200 m',19.0,3.0],
    ['The polystyrene wall of a cool box','polystyrene',0.033,0.600,'0.600 m²',0.0250,'2.50 cm',25.0,3.0],
    ['The steel hull of a deep-sea submersible','steel',50,0.0800,'0.0800 m²',0.0450,'4.50 cm',14.0,4.0]]),
    dT=P[7]-P[8],r=st_r(P[2]*P[3]*dT/P[5]);
  return {q:P[0]+' has an area of '+P[4]+' and a thickness of '+P[6]+'. The thermal conductivity of '+P[1]+' is '+P[2]+' W m⁻¹ K⁻¹, and the temperatures of its two faces are '+st_f(P[7])+' °C and '+st_f(P[8])+' °C. The rate at which thermal energy is conducted through it is',unit:'W',answer:r,
    hints:['Write the thickness in metres.'+(P[4].indexOf('×')>0?' The area is length × width.':'')],
    working:'k = '+P[2]+' W m⁻¹ K⁻¹<br>A = '+P[4]+(P[4].indexOf('×')>0?' = '+st_f(P[3])+' m²':'')+'<br>Δx = '+P[6]+' = '+st_n(P[5])+' m<br>ΔT = '+st_f(P[7])+' − '+st_f(P[8])+' = '+st_f(dT)+' K<br>[[ΔQ|Δt]] = ?||[[ΔQ|Δt]] = kA[[ΔT|Δx]]<br>[[ΔQ|Δt]] = '+P[2]+' × '+st_f(P[3])+' × [['+st_f(dT)+'|'+st_n(P[5])+']]<br>[[ΔQ|Δt]] = '+st_n(r)+' W'};};
const cd_q2=rnd=>{
  if(rnd()<0.5){const P=calcPick(rnd,[6.00,9.00,12.0]),dx=st_r(0.0300*0.250*75/P);
    return {q:'A heater keeps the batteries inside the insulated battery box of a Mars rover at 15.0 °C when the outside is at −60.0 °C. The insulation has a total area of 0.250 m² and a thermal conductivity of 0.0300 W m⁻¹ K⁻¹. With the temperatures steady, the heater supplies '+st_f(P)+' W, all of which is conducted out through the insulation. The thickness of the insulation is',unit:'m',answer:dx,
      hints:['With the temperatures steady, [[ΔQ|Δt]] is the power of the heater.','ΔT = 15.0 − (−60.0) K. Rearrange for Δx.'],
      working:'[[ΔQ|Δt]] = '+st_f(P)+' W<br>k = 0.0300 W m⁻¹ K⁻¹<br>A = 0.250 m²<br>ΔT = 15.0 − (−60.0) = 75.0 K<br>Δx = ?||[[ΔQ|Δt]] = kA[[ΔT|Δx]]<br>Δx = [[kAΔT|ΔQ/Δt]] = [[0.0300 × 0.250 × 75.0|'+st_f(P)+']]<br>Δx = '+st_n(dx)+' m'};}
  const P=calcPick(rnd,[3.00,2.40,3.60]),k=st_r(P*0.00800/(0.0400*15.0));
  return {q:'A sheet of cork is 8.00 mm thick and has an area of 0.0400 m². One face is kept at 35.0 °C and the other at 20.0 °C, and thermal energy is conducted through it at '+st_f(P)+' W. The thermal conductivity of cork is',unit:'W m⁻¹ K⁻¹',answer:k,
    hints:['Write the thickness in metres, then rearrange [[ΔQ|Δt]] = kA[[ΔT|Δx]] for k.'],
    working:'[[ΔQ|Δt]] = '+st_f(P)+' W<br>A = 0.0400 m²<br>Δx = 8.00 mm = 8.00 × 10⁻³ m<br>ΔT = 35.0 − 20.0 = 15.0 K<br>k = ?||[[ΔQ|Δt]] = kA[[ΔT|Δx]]<br>k = [[(ΔQ/Δt) × Δx|AΔT]] = [['+st_f(P)+' × 8.00 × 10⁻³|0.0400 × 15.0]]<br>k = '+st_n(k)+' W m⁻¹ K⁻¹'};};

// IB: black-body radiation. The first kind is L = σAT⁴ (the power, or the temperature from the power); the second is Wien's
// displacement law (λmax from T, or T from λmax).
const bb_q1=rnd=>{
  if(rnd()<0.5){const P=calcPick(rnd,[['A hot plate on a cooker',0.0180,'0.0180 m²',650],['A spacecraft’s radiator panel',12.0,'12.0 m²',320],['The glowing end of a steel rod in a forge',4.50e-3,'4.50 × 10⁻³ m²',1250]]),L=st_r(SIG*P[1]*Math.pow(P[3],4));
    return {q:P[0]+' has a surface area of '+P[2]+' and is at '+P[3]+' K. Treating it as a black body, the power it radiates is',unit:'W',answer:L,
      working:'A = '+P[2]+'<br>T = '+P[3]+' K<br>σ = '+SIGS+' W m⁻² K⁻⁴<br>L = ?||L = σAT⁴<br>L = '+SIGS+' × '+P[2].replace(' m²','')+' × '+P[3]+'⁴<br>L = '+st_n(L)+' W'};}
  const P=calcPick(rnd,[['The filament of a lamp radiates 60.0 W from a surface area of 6.00 × 10⁻⁵ m²',60.0,6.00e-5,'6.00 × 10⁻⁵'],['A spacecraft must radiate 4.50 kW from radiator panels of total area 15.0 m²',4500,15.0,'15.0']]),T=st_r(Math.pow(P[1]/(SIG*P[2]),0.25));
  return {q:P[0]+'. Treating it as a black body, its temperature is',unit:'K',answer:T,
    hints:['Rearrange L = σAT⁴ for T⁴, then take the fourth root.'],
    working:'L = '+st_n(P[1])+' W<br>A = '+P[3]+' m²<br>σ = '+SIGS+' W m⁻² K⁻⁴<br>T = ?||L = σAT⁴<br>T⁴ = [[L|σA]] = [['+st_n(P[1])+'|'+SIGS+' × '+P[3]+']]<br>T⁴ = '+st_s(P[1]/(SIG*P[2]))+' K⁴<br>T = '+st_n(T)+' K'};};
const bb_q2=rnd=>{
  if(rnd()<0.5){const P=calcPick(rnd,[['Lava flowing from a volcano',1400],['A red-hot iron bar',1100],['Human skin',306]]),l=st_r(WB/P[1]*1e6);
    return {q:P[0]+' is at '+P[1]+' K. Treating it as a black body, the wavelength at the peak of its spectrum is',unit:'μm',answer:l,
      working:'T = '+P[1]+' K<br>'+LM+' = ?||'+LM+'T = '+WBS+' m K<br>'+LM+' = [['+WBS+'|'+P[1]+']]<br>'+LM+' = '+st_s(l*1e-6)+' m = '+st_f(l)+' μm'};}
  const P=calcPick(rnd,[['The radiation from the Moon’s sunlit surface peaks at 7.40 μm',7.40e-6,'7.40 × 10⁻⁶'],['The cosmic microwave background radiation peaks at a wavelength of 1.06 mm',1.06e-3,'1.06 × 10⁻³'],['The radiation from the glowing ring of an electric hob peaks at 3.20 μm',3.20e-6,'3.20 × 10⁻⁶']]),T=st_r(WB/P[1]);
  return {q:P[0]+'. Treating the source as a black body, its temperature is',unit:'K',answer:T,
    working:LM+' = '+P[2]+' m<br>T = ?||'+LM+'T = '+WBS+' m K<br>T = [['+WBS+'|'+P[2]+']]<br>T = '+st_n(T)+' K'};};
{
  $('#panel-calc .acts').insertAdjacentHTML('beforebegin','<p class="consts">Each question gives the specific heat capacities and specific latent heats it needs'+(IB?'. σ = '+SIGS+' W m⁻² K⁻⁴; '+LM+'T = '+WBS+' m K':'')+'.<br>Where an answer has a × 10 box, type the power of ten in it. Give answers to 3 s.f.</p>');
  calcAct('calc','Specific heat capacity','',Object.assign([calcFix(mc_q1,1)],{cycle:[mc_q1,mc_q2]}),null,EQC);
  calcAct('calc','Specific latent heat','',Object.assign([calcFix(ml_q1,2)],{cycle:[ml_q1,ml_q2]}),null,EQL);
  calcAct('calc','Two or three stages','',Object.assign([calcFix(tw_q,3)],{cycle:[tw_q]}),null,EQC+' and '+EQL);
  calcAct('calc','Mixing','',Object.assign([calcFix(mx_q,4)],{cycle:[mx_q]}),null,'energy lost = energy gained');
  if(IB){
    calcAct('calc','Thermal conduction','',Object.assign([calcFix(cd_q1,5)],{cycle:[cd_q1,cd_q2]}),null,'[[ΔQ|Δt]] = kA[[ΔT|Δx]]');
    calcAct('calc','Black-body radiation','',Object.assign([calcFix(bb_q1,6)],{cycle:[bb_q1,bb_q2]}),null,'L = σAT⁴ and '+LM+'T = '+WBS+' m K');
  }
}
// The heating graph of a block: 1.00 kg, 36.0 W; the straight part has a gradient of 0.0400 K s⁻¹, so c = 900 J kg⁻¹ K⁻¹.
// The start is curved because the heater and the thermometer take time to warm up.
{
  const th=t=>18+0.04*(t-40*(1-Math.exp(-t/40))),pts=Array.from({length:61},(_,i)=>[i*10,th(i*10)]);
  const g=mgraph({xMin:0,xMax:600,yMin:15,yMax:45,pts:pts,xTicks:[0,100,200,300,400,500,600],yTicks:[15,20,25,30,35,40,45],W:440,H:270,pl:56,
    xLabel:'t / s',yLabel:(IB?'T':'θ')+' / °C',label:'The temperature of the block against time: it curves upwards for the first minute or so, then rises in a straight line from about 24 °C at 200 s to about 40 °C at 600 s'});
  calcAct('calc','Heating a block','A 1.00 kg block of an unknown metal is heated by a 36.0 W heater placed in a hole in the block. The graph shows how its temperature '+TH+' changes with time t. Assume all the energy heats the block.',[
    {q:'The gradient of the straight part of the graph is',unit:'K s⁻¹',answer:0.0400,tol:0.002,working:'two points on the straight part: (200 s, 24.4 °C) and (600 s, 40.4 °C)<br>gradient = ?||gradient = [['+DT+'|Δt]]<br>gradient = [[40.4 − 24.4|600 − 200]] = [[16.0|400]]<br>gradient = 0.0400 K s⁻¹'},
    {q:'The specific heat capacity of the metal is',unit:CU,answer:900,tol:50,working:'P = 36.0 W<br>m = 1.00 kg<br>gradient = 0.0400 K s⁻¹<br>c = ?||'+EQC+', so in one second P = mc × gradient<br>c = [[P|m × gradient]] = [[36.0|1.00 × 0.0400]]<br>c = 900 '+CU}
  ],g.svg,null,['Use the straight part of the graph: the start is curved because the heater and the thermometer take time to warm up.','In one second the heater supplies 36.0 J, and the temperature rises by the gradient.']);
}
// A heating curve: 0.200 kg of wax, a 40.0 W heater. Solid 20 → 55 °C in 400 s (c = 2290); melting 400 → 1400 s (L = 2.00 × 10⁵);
// liquid 55 → 80 °C in 400 s (c = 3200).
{
  const g=mgraph({xMin:0,xMax:1800,yMin:0,yMax:100,pts:[[0,20],[400,55],[1400,55],[1800,80]],xTicks:[0,200,400,600,800,1000,1200,1400,1600,1800],yTicks:[0,20,40,60,80,100],W:440,H:270,pl:56,
    xLabel:'t / s',yLabel:(IB?'T':'θ')+' / °C',label:'Heating curve of the wax: a straight rise from 20 °C at 0 s to 55 °C at 400 s, flat at 55 °C until 1400 s, then a straight rise to 80 °C at 1800 s'});
  calcAct('calc','A heating curve','0.200 kg of solid wax is heated by a 40.0 W heater. The graph shows how its temperature changes with time. Assume all the energy heats the wax.',[
    {q:'The specific heat capacity of the solid wax is',unit:CU,answer:2290,tol:60,working:'solid: 20 °C to 55 °C from 0 to 400 s<br>c = ?||'+EE+' = Pt = 40.0 × 400 = 16 000 J<br>'+EQC+'<br>c = [['+EE+'|m'+DT+']] = [[16 000|0.200 × 35]]<br>c = 2290 '+CU},
    {q:'The specific latent heat of fusion of the wax is',unit:LU,answer:2.00e5,tol:0.06e5,working:'melting: the flat part, from 400 s to 1400 s<br>L = ?||'+EE+' = Pt = 40.0 × 1000 = 40 000 J<br>'+EQL+'<br>L = [['+EE+'|'+DM+']] = [[40 000|0.200]]<br>L = 2.00 × 10⁵ '+LU},
    {q:'The specific heat capacity of the liquid wax is',unit:CU,answer:3200,tol:90,working:'liquid: 55 °C to 80 °C from 1400 to 1800 s<br>c = ?||'+EE+' = Pt = 40.0 × 400 = 16 000 J<br>c = [['+EE+'|m'+DT+']] = [[16 000|0.200 × 25]]<br>c = 3200 '+CU}
  ],g.svg,null,['The energy supplied in a time t is Pt.','The flat part is where the wax melts: there '+EQL+'.']);
}
for(let i=IB?4:3;i>0;i--)pairActs('calc',0,1);   // each call pairs the next two cards that are not yet paired

/* ================= 6. WHICH ROW? (IAL) ================= */
if(!IB)quickCheck('whichrow','Which row is correct?',[
  rowQ({title:'Ice melting',ctx:'Ice at 0 °C is melting. Energy is supplied to it at a steady rate.',q:'Which row describes the molecules of the ice?',cols:['Mean kinetic energy','Potential energy','Internal energy'],
    rows:[{c:['stays the same','increases','increases'],ok:true},
      {c:['increases','increases','increases'],why:'The temperature stays at 0 °C while the ice melts, so the mean kinetic energy of the molecules does not change.'},
      {c:['stays the same','stays the same','increases'],why:'The energy supplied has to go somewhere: it is transformed into the potential energy of the molecules as they separate.'},
      {c:['stays the same','increases','stays the same'],why:'Internal energy is the sum of the kinetic and potential energies of the molecules, so if the potential energy increases, so does the internal energy.'}],
    explain:'At the melting point there is no change in the kinetic energy of the molecules, so the temperature is constant; the energy supplied is transformed into their potential energy. Internal energy is the sum of the random kinetic and potential energies, so it increases.'}),
  rowQ({title:'Steam condensing',ctx:'Steam at 100 °C condenses to water at 100 °C.',q:'Which row is correct?',cols:['Temperature','Potential energy of the molecules','Energy is'],
    rows:[{c:['stays the same','decreases','given out'],ok:true},
      {c:['decreases','decreases','given out'],why:'A change of state happens at a constant temperature: the steam condenses at 100 °C and the water it forms is at 100 °C.'},
      {c:['stays the same','increases','given out'],why:'As the steam condenses, the molecules come closer together and bonds form between them, so their potential energy decreases.'},
      {c:['stays the same','decreases','taken in'],why:'Condensing gives out the latent heat that boiling took in. That is why a scald from steam is worse than one from water at the same temperature.'}],
    explain:'The mean kinetic energy of the molecules does not change, so the temperature stays at 100 °C. The molecules come together, their potential energy decreases, and the latent heat is given out.'}),
  rowQ({title:'Water and steam',ctx:'A container holds 1 kg of water at 100 °C, and another holds 1 kg of steam at 100 °C.',q:'Which row compares the steam with the water?',cols:['Mean kinetic energy of the molecules','Internal energy'],
    rows:[{c:['the same','greater'],ok:true},
      {c:['greater','greater'],why:'They are at the same temperature, so the mean kinetic energy of their molecules is the same.'},
      {c:['the same','the same'],why:'Turning the water into steam took in the latent heat of vaporisation, which increased the potential energy of the molecules, so the steam has more internal energy.'},
      {c:['greater','the same'],why:'The same temperature means the same mean kinetic energy; the difference is in the potential energy of the molecules.'}],
    explain:'Same temperature, so the same mean kinetic energy. The steam’s molecules are far apart, so they have greater potential energy, and the internal energy (kinetic plus potential) of the steam is greater by the latent heat.'}),
  rowQ({title:'Two blocks',ctx:'Blocks X and Y have the same mass and are given the same amount of energy. The specific heat capacity of X is twice that of Y.',q:'Which row is correct?',cols:['Temperature rise of X','Energy needed to warm X by 1 K'],
    rows:[{c:['half of Y’s','twice Y’s'],ok:true},
      {c:['twice Y’s','twice Y’s'],why:'Δθ = [[ΔE|mc]]: with the same ΔE and m, the larger c gives the smaller rise.'},
      {c:['half of Y’s','half of Y’s'],why:'c is the energy needed to warm 1 kg by 1 K, so X, with twice the c, needs twice the energy for each kelvin.'},
      {c:['the same as Y’s','twice Y’s'],why:'The same energy gives the same rise only for the same mass and the same c. X’s c is twice Y’s.'}],
    explain:'ΔE = mcΔθ. X needs twice the energy for each kelvin, so the same energy warms it by half as much.'}),
  rowQ({title:'Water warming',ctx:'A beaker of water is heated from 20 °C to 60 °C.',q:'Which row is correct?',cols:['Mean kinetic energy of the molecules','Internal energy','Change in temperature'],
    rows:[{c:['increases','increases','40 K'],ok:true},
      {c:['increases','stays the same','40 K'],why:'Internal energy includes the kinetic energy of the molecules, so when that increases, so does the internal energy.'},
      {c:['increases','increases','313 K'],why:'A kelvin is the same size as a degree Celsius, so a rise of 40 °C is a rise of 40 K. 313 K is the final temperature, not the change.'},
      {c:['stays the same','increases','40 K'],why:'The temperature rises, so the mean kinetic energy of the molecules increases. It stays the same only during a change of state.'}],
    explain:'While a liquid warms, the energy supplied is mainly transformed into the kinetic energy of the molecules, so the temperature rises and the internal energy increases. A change of 40 °C is a change of 40 K.'})
]);

/* ================= 7. EXPLAIN (both levels) ================= */
quickCheck('explain','Which statement is correct?',IB?[
  {title:'Internal energy',q:'Which is the internal energy of a substance?',
    options:[{text:'The total intermolecular potential energy plus the total random kinetic energy of its particles.',correct:true},
      {text:'The total random kinetic energy of its particles.',why:'That leaves out the potential energy between the particles, which changes when the substance melts or boils.'},
      {text:'The average random kinetic energy of its particles.',why:'That is what the temperature measures. Internal energy is a total, of kinetic and potential energy, over all the particles.'},
      {text:'The energy needed to raise the temperature of 1 kg of it by 1 K.',why:'That is the specific heat capacity.'}],
    explain:'Internal energy is the total intermolecular potential energy plus the total random kinetic energy of the particles. Temperature is a measure of the average random kinetic energy of a particle.'},
  {title:'Boiling',q:'Water is boiling at a constant temperature. What happens to the energy supplied to it?',
    options:[{text:'It increases the intermolecular potential energy of the particles, while their average kinetic energy stays the same.',correct:true},
      {text:'It increases the average kinetic energy of the particles, so they can escape.',why:'The temperature is constant, so the average kinetic energy of the particles does not change.'},
      {text:'It is all transferred to the surroundings, so the temperature cannot rise.',why:'The water turns into steam, which takes energy: the specific latent heat of vaporisation.'},
      {text:'It decreases the potential energy of the particles as bonds form between them.',why:'Bonds form and potential energy falls when a gas condenses. When a liquid boils, the particles separate and their potential energy rises.'}],
    explain:'During a change of state the temperature, and so the average kinetic energy, is constant. The energy supplied (Q = mL) does work against the intermolecular forces and increases the potential energy of the particles.'},
  {title:'Temperature',q:'What does the temperature of a substance, in kelvin, measure?',
    options:[{text:'The average random kinetic energy of its particles',correct:true},
      {text:'Its internal energy',why:'Internal energy also depends on the mass and on the potential energy of the particles: 1 kg of steam at 373 K has more than 1 kg of water at 373 K.'},
      {text:'The total kinetic energy of its particles',why:'The total depends on how many particles there are. A bath and a cup at the same temperature have particles of the same average kinetic energy.'},
      {text:'The energy it can transfer to a colder object',why:'That depends on the mass and the specific heat capacity too, not on the temperature alone.'}],
    explain:'The kelvin temperature is a measure of the average random kinetic energy of the particles; at 0 K it is a minimum. Two objects at the same temperature have particles with the same average kinetic energy, whatever their size.'},
  {title:'Thermal equilibrium',q:'A hot metal block is placed in a beaker of cold water and left for a long time. Which statement is correct when they reach thermal equilibrium?',
    options:[{text:'They are at the same temperature, and there is no net transfer of thermal energy between them.',correct:true},
      {text:'They have the same internal energy.',why:'Internal energy depends on the mass and the material. At equilibrium what is the same is the temperature.'},
      {text:'No energy moves between the block and the water at all.',why:'Particles still collide at the boundary and pass energy both ways; at equilibrium the transfers balance, so there is no net transfer.'},
      {text:'The energy lost by the block equals the energy gained by the water, so both changed temperature by the same amount.',why:'The energies are equal, but the temperature changes depend on mc for each: the water, with its large mass and c, changes much less.'}],
    explain:'Thermal energy flows from the hotter to the colder object until they are at the same temperature. Then the net transfer is zero, though their internal energies are different.'},
  {title:'Conduction in metals',q:'Why are metals better thermal conductors than non-metals?',
    options:[{text:'As well as vibrating ions passing kinetic energy to adjacent ions in collisions, metals have free electrons that move through the metal and collide with the ions.',correct:true},
      {text:'The atoms in a metal vibrate faster at the same temperature.',why:'At the same temperature the particles have the same average kinetic energy. The difference is the free electrons, which carry energy quickly through the metal.'},
      {text:'Metals have a lower specific heat capacity.',why:'c says how much a metal warms up for the energy it takes in, not how fast energy is conducted through it.'},
      {text:'In a metal, the hotter part becomes less dense and rises.',why:'That is convection, which happens only in fluids. A solid cannot flow.'}],
    explain:'In every solid, particles vibrate and pass kinetic energy to adjacent particles in collisions. In a metal, free electrons also move through it and collide with ions, so energy is transferred much faster.'}
]:[
  {title:'Internal energy',q:'Which is the internal energy of a substance?',
    options:[{text:'The sum of the random kinetic and potential energies of its molecules',correct:true},
      {text:'The total kinetic energy of its molecules',why:'That leaves out the potential energy of the molecules, which changes when the substance melts or boils.'},
      {text:'The mean kinetic energy of its molecules',why:'That is linked to the temperature. Internal energy is a total over all the molecules, of kinetic and potential energy.'},
      {text:'The energy needed to raise the temperature of 1 kg of it by 1 K',why:'That is the specific heat capacity.'}],
    explain:'Internal energy is the sum of the random kinetic and potential energies of the molecules. Heating a solid or a liquid mainly increases the kinetic energy; melting or boiling increases the potential energy.'},
  {title:'Absolute zero',q:'Which statement about absolute zero is correct?',
    options:[{text:'It is the temperature at which the mean kinetic energy of the molecules is zero.',correct:true},
      {text:'It is the temperature at which the internal energy of every substance is zero.',why:'At absolute zero the kinetic energy of the molecules is zero, but in a real substance they still have potential energy.'},
      {text:'It is −273 K.',why:'Absolute zero is 0 K, which is −273 °C.'},
      {text:'It is the temperature at which water freezes.',why:'Water freezes at 0 °C, which is 273 K. Absolute zero is 273 K colder.'}],
    explain:'Absolute zero (0 K, −273 °C) is the lowest temperature possible: the temperature at which the mean kinetic energy of the molecules is zero.'},
  {title:'Melting',q:'Why does the temperature of a solid stay the same while it melts, although energy is still being supplied?',
    options:[{text:'The energy supplied increases the potential energy of the molecules, not their kinetic energy.',correct:true},
      {text:'The energy supplied is transferred to the surroundings as fast as it arrives.',why:'If that were so, the solid would not melt. The energy is used to melt it: ΔE = LΔm.'},
      {text:'The kinetic energy of the molecules increases, but their potential energy decreases by the same amount.',why:'As the solid melts, the molecules separate, so their potential energy increases. Their kinetic energy does not change.'},
      {text:'The molecules stop vibrating while the bonds between them break.',why:'The molecules keep moving with the same mean kinetic energy, which is why the temperature stays the same.'}],
    explain:'At the melting point there is no change in the kinetic energy of the molecules, so the temperature is constant. The energy supplied is transformed into the potential energy of the molecules.'},
  {title:'A value of c too large',ctx:'A student heats an unlagged metal block with an electric heater and calculates c = [[VIt|mΔθ]].',q:'Why is the value of c larger than the true value?',
    options:[{text:'Some of the energy supplied is transferred to the surroundings, so less than VIt heats the block.',correct:true},
      {text:'Energy is transferred from the surroundings into the block.',why:'The block is warmer than the surroundings, so energy goes out of it, not in. Energy coming in would make Δθ larger and c smaller.'},
      {text:'Some of the energy supplied increases the potential energy of the molecules instead of their kinetic energy.',why:'The block does not change state, so this does not explain the error. c counts all the energy that goes into the block.'},
      {text:'The mass of the block increases as it is heated.',why:'Heating does not change the mass of the block.'}],
    explain:'Not all of the energy supplied heats the block: some is transferred to the surroundings. The temperature rise is smaller than expected, so c = [[VIt|mΔθ]] comes out too large. Lagging the block reduces this.'}
]);

/* ================= 8. RATIOS AND EXPRESSIONS (IB) ================= */
// The question line is not passed through FR() by quickCheck, so its fractions are drawn here.
const fq=qs=>qs.map(q=>Object.assign(q,{q:FR(q.q)}));
if(IB)quickCheck('ratio','Ratios and expressions',fq([
  {title:'Two blocks',q:'Blocks P and Q are made of the same material. P has twice the mass of Q and is given three times as much energy. What is [[temperature rise of P|temperature rise of Q]]?',
    options:[{text:'[[3|2]]',correct:true},
      {text:'6',why:'ΔT = [[Q|mc]]: the energy goes on the top and the mass on the bottom, so the ratio is [[3|2]], not 3 × 2.'},
      {text:'[[2|3]]',why:'That is upside down. P is given more energy for each kilogram, so it warms more.'},
      {text:'[[1|6]]',why:'ΔT = [[Q|mc]], so three times the energy triples ΔT and twice the mass halves it: [[3|2]].'}],
    explain:'ΔT = [[Q|mc]] with c the same, so ΔT ∝ [[Q|m]]: [[3|2]] = 1.5.'},
  {title:'Melting and boiling',ctx:'The specific latent heat of fusion of ice is 3.3 × 10⁵ J kg⁻¹ and the specific latent heat of vaporisation of water is 2.3 × 10⁶ J kg⁻¹.',q:'A heater melts 1.0 kg of ice at 0 °C in a time t. How long does the same heater take to boil away 1.0 kg of water at 100 °C?',
    options:[{text:'7t',correct:true},
      {text:'[[t|7]]',why:'Boiling the water needs more energy than melting the ice, so it takes longer, not less time.'},
      {text:'t',why:'The masses are the same, but the latent heats are not: Q = mL.'},
      {text:'70t',why:'Check the powers of ten: [[2.3 × 10⁶|3.3 × 10⁵]] = 7, not 70.'}],
    explain:'Q = mL and the heater’s power is constant, so the time is proportional to L: [[2.3 × 10⁶|3.3 × 10⁵]] ≈ 7.'},
  {title:'Two slabs',ctx:'Slab X has an area A and a thickness Δx. Slab Y is made of the same material, has three times the area and is twice as thick. There is the same temperature difference across each.',q:'What is [[rate of conduction through Y|rate of conduction through X]]?',
    options:[{text:'[[3|2]]',correct:true},
      {text:'6',why:'[[ΔQ|Δt]] = kA[[ΔT|Δx]]: the thickness is on the bottom, so a thicker slab conducts less: the ratio is [[3|2]], not 3 × 2.'},
      {text:'[[2|3]]',why:'That is upside down: the area triples the rate and the thickness halves it.'},
      {text:'[[3|4]]',why:'The thickness is not squared: [[ΔQ|Δt]] ∝ [[A|Δx]].'}],
    explain:'[[ΔQ|Δt]] = kA[[ΔT|Δx]] with k and ΔT the same, so the rate ∝ [[A|Δx]] = [[3|2]].'},
  {title:'A flow heater',q:'Water flows through a heater of power P. In a time t a mass m of water flows through, and its temperature rises by ΔT. All the energy heats the water. Which expression gives the specific heat capacity of water?',
    options:[{text:'[[Pt|mΔT]]',correct:true},
      {text:'[[P|mΔT]]',why:'P is the energy each second. The energy that heats the mass m is Pt.'},
      {text:'[[mΔT|Pt]]',why:'That is upside down. Q = mcΔT, so c = [[Q|mΔT]] with Q = Pt.'},
      {text:'[[PtΔT|m]]',why:'Rearrange Pt = mcΔT for c: divide by both m and ΔT.'}],
    explain:'The energy supplied in time t is Q = Pt, and Q = mcΔT, so c = [[Pt|mΔT]].'},
  {title:'Ice in water',q:'A mass m of ice at 0 °C is put into a mass M of water at a temperature T (in °C). All the ice melts and the final temperature is T<sub>f</sub>. The specific heat capacity of water is c and the specific latent heat of fusion of ice is L. No energy goes to the surroundings. Which equation is correct?',
    options:[{text:'mL + mcT<sub>f</sub> = Mc(T − T<sub>f</sub>)',correct:true},
      {text:'mL = Mc(T − T<sub>f</sub>)',why:'This leaves out the second stage: once the ice has melted, the water it forms warms from 0 °C to T<sub>f</sub>, which needs mcT<sub>f</sub>.'},
      {text:'mL + mcT<sub>f</sub> = McT<sub>f</sub>',why:'The warm water cools from T to T<sub>f</sub>, so the energy it gives out is Mc(T − T<sub>f</sub>).'},
      {text:'mL + Mc(T − T<sub>f</sub>) = mcT<sub>f</sub>',why:'The energy the warm water loses must equal the energy the ice gains, so the two go on opposite sides.'}],
    explain:'Energy gained by the ice (melting, mL, then warming from 0 °C to T<sub>f</sub>, mcT<sub>f</sub>) = energy lost by the warm water, Mc(T − T<sub>f</sub>).'}
]));

/* ================= 9. READ THE GRAPH (both levels): heating and cooling curves ================= */
{
  const hc=mgraph({xMin:0,xMax:22,yMin:0,yMax:160,pts:[[0,20],[2,60],[4,60],[12,140],[20,140],[22,160]],xTicks:[0,2,4,6,8,10,12,14,16,18,20,22],yTicks:[0,20,40,60,80,100,120,140,160],W:440,H:260,pl:56,
    xLabel:'time / min',yLabel:'temperature / °C',label:'Heating curve: from 20 °C at 0 minutes up to 60 °C at 2 minutes, flat until 4 minutes, up to 140 °C at 12 minutes, flat until 20 minutes, then rising again'});
  const hcSvg='<span class="qc-graph">'+hc.svg+'</span>';
  const cl=(()=>{const pts=[[0,90],[1,83],[2,76.5],[3,70],[9,70]];for(let t=10;t<=16;t++)pts.push([t,20+50*Math.exp(-(t-9)/3.2)]);
    const g0=mgraph({xMin:0,xMax:16,yMin:0,yMax:100,pts:pts,xTicks:[0,2,4,6,8,10,12,14,16],yTicks:[0,20,40,60,80,100],W:440,H:250,pl:56});
    const lab=(x,y,t)=>'<text x="'+g0.gx(x).toFixed(1)+'" y="'+g0.gy(y).toFixed(1)+'" text-anchor="middle" font-size="18" font-weight="700" fill="var(--ink)" stroke="var(--panel)" stroke-width="4" paint-order="stroke">'+t+'</text>';
    return '<span class="qc-graph">'+mgraph({xMin:0,xMax:16,yMin:0,yMax:100,pts:pts,xTicks:[0,2,4,6,8,10,12,14,16],yTicks:[0,20,40,60,80,100],W:440,H:250,pl:56,
      extra:lab(1.4,92,'P')+lab(6,78,'Q')+lab(12.5,44,'R'),xLabel:'time / min',yLabel:'temperature / °C',label:'Cooling curve: P, falling from 90 °C to 70 °C in the first 3 minutes; Q, flat at 70 °C from 3 to 9 minutes; R, falling and levelling off towards 20 °C'}).svg+'</span>';})();
  const pc=mgraph({xMin:0,xMax:7,yMin:0,yMax:140,pts:[[0,20],[3,80],[5.5,80],[7,125]],xTicks:[0,1,2,3,4,5,6,7],yTicks:[0,20,40,60,80,100,120,140],W:440,H:250,pl:56,
    xLabel:'time / min',yLabel:'temperature / °C',label:'Heating curve: from 20 °C at 0 minutes up to 80 °C at 3 minutes, flat until 5.5 minutes, then rising to 125 °C at 7 minutes'});
  const pcSvg='<span class="qc-graph">'+pc.svg+'</span>';
  quickCheck('readgraph','Read the graph',fq([
    {title:'Latent heats',ctx:'A solid is heated at a constant rate until it is a gas. All the energy supplied goes into the substance. The graph shows its temperature against time.',pre:hcSvg,
      q:'What is [[specific latent heat of vaporisation|specific latent heat of fusion]] for the substance?',
      options:[{text:'4',correct:true},
        {text:'[[1|4]]',why:'That is upside down. Boiling (the second flat part) takes four times as long as melting.'},
        {text:'2.3',why:'That is [[140|60]], the ratio of the two temperatures. The latent heat depends on how long each flat part lasts, not on its temperature.'},
        {text:'8',why:'8 minutes is how long the boiling takes. Divide by the 2 minutes of melting.'}],
      explain:'At a constant rate of heating, the energy for each flat part is proportional to how long it lasts, and the mass is the same: [[8 min|2 min]] = 4, so '+(IB?'L':'L')+'<sub>vaporisation</sub> = 4L<sub>fusion</sub>.'},
    {title:'Solid and liquid',ctx:'The same graph: the substance is heated at a constant rate.',pre:hcSvg,
      q:'What is [[specific heat capacity of the liquid|specific heat capacity of the solid]]?',
      options:[{text:'2',correct:true},
        {text:'[[1|2]]',why:'The liquid warms more slowly (10 °C per minute against 20 °C per minute), so it needs more energy for each kelvin: its c is larger.'},
        {text:'1',why:'The same substance can have a different c as a solid and as a liquid. Compare the gradients.'},
        {text:'4',why:'4 is the ratio of the latent heats. For c, compare the gradients of the two sloping parts: [[20|10]] = 2.'}],
      explain:'With the power and the mass the same, c = [[P|m × gradient]], so c ∝ [[1|gradient]]. The solid warms at 20 °C per minute and the liquid at 10 °C per minute, so c of the liquid is twice c of the solid.'},
    {title:'A cooling curve',ctx:'A liquid cools in a test tube. The graph shows its temperature against time, with three sections P, Q and R.',pre:cl,
      q:'In which section do the molecules lose potential energy while their mean kinetic energy stays the same?',
      options:[{text:'Q',correct:true},
        {text:'P',why:'In P the temperature falls, so the mean kinetic energy of the molecules decreases. The substance is still a liquid.'},
        {text:'R',why:'In R the temperature falls, so the mean kinetic energy decreases. The substance is now a solid, cooling towards room temperature.'},
        {text:'P and R',why:'In P and R the temperature falls, so the mean kinetic energy decreases.'}],
      explain:'In Q the liquid is freezing at 70 °C. The temperature is constant, so the mean kinetic energy does not change; bonds form between the molecules, their potential energy decreases, and the latent heat is given out.'},
    {title:'Latent heat from a graph',ctx:'A 0.050 kg sample of a solid is heated by a 120 W heater. All the energy supplied goes into the sample. The graph shows its temperature against time.',pre:pcSvg,
      q:'What is the specific latent heat of fusion of the substance?',
      options:[{text:'3.6 × 10⁵ J kg⁻¹',correct:true},
        {text:'6.0 × 10³ J kg⁻¹',why:'The time must be in seconds: the flat part lasts 2.5 minutes = 150 s.'},
        {text:'7.9 × 10⁵ J kg⁻¹',why:'5.5 minutes is when melting ends, not how long it lasts. It starts at 3.0 minutes, so it lasts 2.5 minutes.'},
        {text:'1.8 × 10⁴ J kg⁻¹',why:'1.8 × 10⁴ J is the energy supplied while it melts. Divide by the mass, 0.050 kg.'}],
      explain:'Melting is the flat part, from 3.0 to 5.5 minutes: 150 s. '+EE+' = Pt = 120 × 150 = 1.8 × 10⁴ J, so L = [['+EE+'|'+DM+']] = [[1.8 × 10⁴|0.050]] = 3.6 × 10⁵ J kg⁻¹.'}
  ]));
}

// Saved answers: the engine restores them once every card exists (see the end of page.html).
