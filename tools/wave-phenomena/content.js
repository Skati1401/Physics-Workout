/* ================= C.3 Wave Phenomena (IB, SL and HL): new page in the IAL/IB format, TODO 6y, 13 Dec 2026 =================
   Built by tools/wave-phenomena/build.py into wave-phenomena.html. Edit the source, never the built page.
   Format (tools/handoffs/ial-workouts.md, Alex 6 Dec 2026): a tab per animation (nothing under the frame), Calculations
   (one question on screen per equation, Next question cycles through its kinds), then three multiple-choice tabs.
   Frames, all at level=ib and each with its own Questions mode: animations/ripple-tank.html (wavefronts and rays,
   reflection, refraction, diffraction, two sources), refraction.html (Snell's law, critical angle; the fibre view is
   linked), superposition.html (pulses), slit-interference.html (double slit; HL single slit and several slits) and
   slit-interference.html?part=grating (HL).
   Which three MC kinds: counted in the IB Physics Question Index, C.3 MCs (155, 13 Dec 2026). By layout: numeric 38
   (the Calculations tab), true statement 28 + I, II, III 6 (Explain, 34), two-property row tables 27 (Which Row?),
   choose the expression 26 (Which Expression?), choose the diagram 17 + graph 6 (23, fourth: the animations' own
   Questions already ask for the wavefronts, the ray path, the pulse shape and the intensity pattern).
   Question kinds modelled on (scenario, numbers and wording changed; nothing copied; R = reserved, for the kind only):
   Explain: P1 HL May 2007 TZ1 Q24, May 2005 TZ2 Q22 (coherent); May 2006 TZ1 Q24 (the single slit's job); May 2004 TZ1
   Q21, May 2013 TZ1 Q12 (heard but not seen: diffraction); P1 SL May 2021 TZ1 Q16, P1 HL May 2023 TZ2 Q14 R (which
   quantities change, I II III); HL Nov 2018 Q27, May 2018 TZ1 Q28 (more slits); HL May 2016 Q23, Nov 2016 Q27 (the
   single-slit pattern modulates the double-slit pattern).
   Which Row?: P1 SL Nov 2020 Q16, May 2016 Q11 (glass to air: f and λ); P1 HL Nov 2023 TZ2 Q13 R (n and λ from the
   bending); May 2005 TZ1 Q26 (one slit's amplitude reduced);
   May 2012 TZ2 Q15, May 2015 TZ2 Q12 (pulse at a boundary); HL May 2023 TZ2 Q29 R, May 2022 TZ1 Q30 R, Nov 2021 Q27
   (slit width changed); HL P1A Nov 2025 TZ3 Q23 R (lines per unit length changed).
   Which Expression?: P1A May 2026 TZ3 Q19 R, May 2025 TZ3 Q22 R (angles given to the surface); P1 HL Nov 2020 Q12
   (wavefronts at an angle to the boundary); P1 SL May 2022 TZ1 Q17 R, P1 HL May 2022 TZ2 Q14 R (critical angle between
   two media); P1 HL May 2024 TZ2 Q13 R (speed from the critical angle); P1 HL Nov 2024 Q12 R (n from two wavelengths); HL P1A May 2025 TZ3 Q24 R, May 2014 TZ2
   Q18 (width of the single-slit central maximum).
   Calculations, kinds from the index (MC "Calculate a value" and P2 Calculate/Determine parts): Snell's law and the
   speed ratio (P2 Nov 2017 Q4(a)(i), May 2019 TZ2 Q3(b), May 2026 TZ2 Q3(a) R, May 2026 TZ1 Q8(a)(i) R); critical angle
   and speed (P1A Nov 2025 TZ3 Q21 R, P2 Nov 2023 TZ2 Q2(c) R, May 2026 TZ2 Q3(b) R); resultant amplitude and path
   difference (P1 May 2015 TZ1 Q12, May 2021 TZ2 Q15, P1A May 2025 TZ3 Q23 R; P1 Nov 2012 Q15, P2 May 2022 TZ1 Q3(c) R,
   May 2005 TZ2 QB2(f)(i)); s = λD/d (P2 May 2023 TZ2 Q3(b) R, May 2017 TZ1 Q2(b), May 2018 TZ1 Q3(a)(iii), P1 Nov 2021
   Q13); HL θ = λ/b (P2 Nov 2017 Q6(a)(ii), Nov 2022 Q7(a)(iii) R, Nov 2012 QA3(a)); HL nλ = d sin θ (P2 May 2026 TZ2
   Q6(e) R; number of maxima P1 May 2024 TZ1 Q27 R, Nov 2016 Q28, P1A May 2025 TZ1 Q23 R).
   Feedback uses the guide's and mark schemes' words: "constant phase difference", "path difference = nλ",
   "(n + ½)λ", "the single-slit pattern modulates the double-slit interference pattern", "frequency does not change". */
const LV='%%LV%%';
const HLB='<b class="ta" title="Higher level only">HL</b>';
const rowQ=o=>{const n=o.cols.length,row=c=>'<span class="row-opt" style="--nc:'+n+'">'+c.map(x=>'<span>'+x+'</span>').join('')+'</span>';
  return {title:o.title,ctx:o.ctx,q:o.q,pre:(o.pre||'')+'<div class="row-head" style="--nc:'+n+'" aria-hidden="true">'+o.cols.map(x=>'<span>'+x+'</span>').join('')+'</div>',
    options:o.rows.map(r=>({text:row(r.c),correct:r.ok,why:r.why})),explain:o.explain};};
const LQ='level=ib';

/* ================= 1. RIPPLE TANK (frame) ================= */
exploreFrameQ('ripple','Wavefronts and rays in a ripple tank','Choose <b>Show: Reflection</b>, then <b>Refraction</b>, then <b>Diffraction</b>, and press <b>Play</b> each time. The rays are at right angles to the wavefronts. Into shallower water the waves slow down, so the wavelength gets shorter and the rays bend towards the normal; the frequency does not change. Make the gap narrower until it is about one wavelength wide and watch the waves spread out. Then choose <b>Two sources</b> and drag P: the path difference to P decides whether there is a maximum or a minimum. When you are ready, press <b>Questions</b> in the animation.',
  'animations/ripple-tank.html',LQ,'Ripple tank animation: wavefronts and rays for reflection, refraction and diffraction, and two coherent sources with the path difference to a point P','ripple tank');

/* ================= 2. REFRACTION (frame) ================= */
exploreFrameQ('refraction','Snell’s law and total internal reflection','Turn the ray box and watch the ray bend into and out of the glass block, with [[n₁|n₂]] = [[sin θ₂|sin θ₁]] in the working. Find the angle inside the glass at which the ray leaving the block runs along the surface: that is the critical angle. Go past it and all the light is reflected back into the glass. Switch <b>Around the block</b> to <b>Water</b> and see the critical angle change. When you are ready, press <b>Questions</b> in the animation. The same page has an <a href="animations/refraction.html?show=fibre&amp;level=ib">optical fibre view</a>, with a cladding of n = 1.40.',
  'animations/refraction.html',LQ,'Refraction animation: a ray box and a glass block in air or water, with the ray diagram, Snell’s law and the critical angle','refraction');

/* ================= 3. SUPERPOSITION (frame) ================= */
exploreFrameQ('superposition','Superposition of pulses','Choose the shape of each pulse, and whether pulse 2 is a crest or a trough, then drag the time slider. While the pulses overlap, the displacement of the string at any point is the sum of the two displacements, y = y₁ + y₂. Afterwards each pulse carries on unchanged. Turn on <b>Each pulse</b> to see them dashed, and drag P to read y₁, y₂ and y. When you are ready, press <b>Questions</b> in the animation.',
  'animations/superposition.html',LQ,'Superposition animation: two pulses on a string pass through each other, with the displacements added on a grid','superposition');

/* ================= 4. DOUBLE SLIT (frame) ================= */
exploreFrameQ('doubleslit','Double-slit interference','Drag P across the screen and watch the path difference: a bright fringe where it is a whole number of wavelengths, nλ, and a dark fringe where it is (n + ½)λ. Change the wavelength and the slit separation, and drag the screen to change D: the fringe spacing follows s = [[λD|d]]. '+HLB+' Set <b>Each slit is</b> to <b>Wider</b>: the single-slit pattern modulates the double-slit pattern, and a fringe goes missing where θ = [[λ|b]]. Try 3, 4 and 6 slits too. When you are ready, press <b>Questions</b> in the animation.',
  'animations/slit-interference.html',LQ,'Double-slit interference animation: a laser, two slits and a screen, with the path difference to P and the graph of intensity against position','double-slit interference');

/* ================= 5. GRATING (frame, HL) ================= */
exploreFrameQ('grating','The diffraction grating','Choose 100, 300 or 600 <b>Lines per mm</b> and drag P across the bright dots: each one is where the path difference between neighbouring slits is a whole number of wavelengths, nλ = d sin θ. More lines per mm means a smaller d, so the maxima are further apart and there are fewer of them. Then switch the <b>Light</b> to white light: a white central maximum, and a spectrum in each order with violet nearest the centre. When you are ready, press <b>Questions</b> in the animation.',
  'animations/slit-interference.html',LQ+'&part=grating','Diffraction grating animation: a laser, a grating and a wide screen, with the angle to each order and the graph of sin θ against n','diffraction grating');

/* ================= 6. CALCULATIONS: every equation, one question on screen, Next question cycles its kinds ================= */
const R3=x=>+(+x*(1+1e-12)).toPrecision(3),R4=x=>+(+x*(1+1e-12)).toPrecision(4);
const c3=x=>{const t=R3(x).toPrecision(3);return /e/.test(t)?calcNum(R3(x)):t.replace('-','\u2212');},c4=x=>calcNum(R4(x));
const SIN=d=>Math.sin(d*Math.PI/180),ASIN=x=>Math.asin(x)*180/Math.PI;
const dg=x=>c3(x)+'°',sn4=x=>R4(x).toFixed(4);
const sci=(x,s)=>{const t=(x*(1+1e-12)).toExponential((s||3)-1).split('e');return t[0]+' × 10'+String(+t[1]).replace('-','⁻').replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);};
const wk=(g,st)=>g.join('<br>')+'||'+st.join('<br>');
const SNELL='[[n₁|n₂]] = [[sin θ₂|sin θ₁]] = [[v₂|v₁]]';

// Snell's law. Q1: the angle of refraction from two refractive indices, or n from the angles in air. Q2: the speed ratio:
// the speed of light in a material from the angles, or the angle of refraction of sound crossing two layers of the sea.
const MED=[['air',1.00],['water',1.33],['glass',1.50],['perspex',1.49],['diamond',2.42],['ice',1.31]];
const sn_q1=rnd=>{
  if(rnd()<0.5){
    const pr=calcPick(rnd,[[0,2,'A ray of light passes from air into a glass block'],[1,2,'A diver’s torch shines from water into a glass porthole'],[0,4,'A laser beam passes from air into a diamond'],[2,1,'Light leaves a glass fish tank and enters the water inside'],[1,0,'A diver’s torch shines up from the water into the air']]);
    const a=MED[pr[0]],b=MED[pr[1]];let t1=calcPick(rnd,[20,25,30,35,40,45,50,55]);
    if(a[1]>b[1]){const cmax=ASIN(b[1]/a[1]);while(t1>cmax-6)t1-=10;}
    const s2=R4(a[1]*SIN(t1)/b[1]),t2=R3(ASIN(s2));
    return {q:pr[2]+'. The refractive index of '+a[0]+' is '+a[1].toFixed(2)+' and of '+b[0]+' is '+b[1].toFixed(2)+'. The angle of incidence is '+t1+'°. The angle of refraction is',unit:'°',answer:t2,
      working:wk(['n₁ = '+a[1].toFixed(2),'n₂ = '+b[1].toFixed(2),'θ₁ = '+t1+'°','θ₂ = ?'],['[[n₁|n₂]] = [[sin θ₂|sin θ₁]]','[['+a[1].toFixed(2)+'|'+b[1].toFixed(2)+']] = [[sin θ₂|sin '+t1+'°]]','sin θ₂ = [['+a[1].toFixed(2)+' × sin '+t1+'°|'+b[1].toFixed(2)+']]','sin θ₂ = '+sn4(s2),'θ₂ = sin⁻¹ '+sn4(s2),'θ₂ = '+dg(t2)])};
  }
  let t1,t2,n,k=0;do{t1=calcPick(rnd,[30,35,40,45,50,55,60]);t2=calcPick(rnd,[18,20,22,24,26,28,30,32,35]);n=SIN(t1)/SIN(t2);}while((n<1.3||n>2.0)&&++k<80);
  const who=calcPick(rnd,['A ray of light passes from air into a new plastic for a robot’s camera lens','Sofia shines a ray from air into a block of an unknown glass','A laser beam from a space probe’s rangefinder enters a crystal window from the vacuum outside']);
  return {q:who+'. The angle of incidence is '+t1+'° and the angle of refraction is '+t2+'°. The refractive index of the material is',unit:'',answer:R3(n),
    working:wk(['n₁ = 1.00','θ₁ = '+t1+'°','θ₂ = '+t2+'°','n₂ = ?'],['[[n₁|n₂]] = [[sin θ₂|sin θ₁]]','[[1.00|n₂]] = [[sin '+t2+'°|sin '+t1+'°]]','n₂ = [[sin '+t1+'°|sin '+t2+'°]]','n₂ = [['+sn4(SIN(t1))+'|'+sn4(SIN(t2))+']]','n₂ = '+c3(n)])};
};
const sn_q2=rnd=>{
  if(rnd()<0.5){
    const m=calcPick(rnd,[['ice',1.31],['water',1.33],['a glass block',1.50],['a plastic lens',1.58]]);let t1=calcPick(rnd,[30,40,45,50,60]);
    const t2=Math.round(ASIN(SIN(t1)/m[1])),v=R3(3.00e8*SIN(t2)/SIN(t1));
    return {q:'Light in air enters '+m[0]+'. The angle of incidence is '+t1+'° and the angle of refraction is '+t2+'°. The speed of light in air is 3.00 × 10⁸ m s⁻¹. The speed of light in '+m[0].replace(/^a /,'the ')+' is',unit:'m s⁻¹',answer:v,
      hints:['Snell’s law also gives the speeds: [[v₂|v₁]] = [[sin θ₂|sin θ₁]].','Make v₂ the subject.'],
      working:wk(['v₁ = 3.00 × 10⁸ m s⁻¹','θ₁ = '+t1+'°','θ₂ = '+t2+'°','v₂ = ?'],['[[v₂|v₁]] = [[sin θ₂|sin θ₁]]','[[v₂|3.00 × 10⁸]] = [[sin '+t2+'°|sin '+t1+'°]]','v₂ = [[3.00 × 10⁸ × sin '+t2+'°|sin '+t1+'°]]','v₂ = '+sci(v)+' m s⁻¹'])};
  }
  const v1=calcPick(rnd,[1450,1460,1470,1480]),v2=v1+calcPick(rnd,[20,30,40,50]),t1=calcPick(rnd,[30,35,40,45,50]),s2=R4(SIN(t1)*v2/v1),t2=R3(ASIN(s2));
  const who=calcPick(rnd,['A research submarine sends a pulse of sound down through the sea','A deep-sea diving robot sends sound through the water']);
  return {q:who+'. The sound passes from a layer where its speed is '+v1+' m s⁻¹ into a deeper, warmer layer where its speed is '+v2+' m s⁻¹. It meets the boundary at '+t1+'° to the normal. The angle of refraction is',unit:'°',answer:t2,
    hints:['For any wave, [[sin θ₂|sin θ₁]] = [[v₂|v₁]]: you do not need the refractive index.','The sound speeds up, so it bends away from the normal.'],
    working:wk(['v₁ = '+v1+' m s⁻¹','v₂ = '+v2+' m s⁻¹','θ₁ = '+t1+'°','θ₂ = ?'],['[[sin θ₂|sin θ₁]] = [[v₂|v₁]]','[[sin θ₂|sin '+t1+'°]] = [['+v2+'|'+v1+']]','sin θ₂ = [['+v2+' × sin '+t1+'°|'+v1+']]','sin θ₂ = '+sn4(s2),'θ₂ = sin⁻¹ '+sn4(s2),'θ₂ = '+dg(t2)])};
};

// Critical angle (Snell's law with θ₂ = 90°). Q1: the critical angle at a boundary with air or water. Q2: the speed of light in a
// material from its critical angle, or the critical angle for sound going into faster water.
const cr_q1=rnd=>{
  const pr=calcPick(rnd,[['glass',1.50,'air',1.00],['diamond',2.42,'air',1.00],['perspex',1.49,'air',1.00],['glass',1.52,'water',1.33],['diamond',2.42,'water',1.33],['a plastic fibre core',1.60,'its cladding',1.45]]);
  const s=R4(pr[3]/pr[1]),c=R3(ASIN(s));
  return {q:'Light travels in '+pr[0]+' (n = '+pr[1].toFixed(2)+') towards a boundary with '+pr[2]+' (n = '+pr[3].toFixed(2)+'). The critical angle is',unit:'°',answer:c,
    working:wk(['n₁ = '+pr[1].toFixed(2),'n₂ = '+pr[3].toFixed(2),'θ₂ = 90°','θ<sub>c</sub> = ?'],['[[n₁|n₂]] = [[sin θ₂|sin θ₁]]','at the critical angle θ₂ = 90°, so sin θ₂ = 1','[['+pr[1].toFixed(2)+'|'+pr[3].toFixed(2)+']] = [[1|sin θ<sub>c</sub>]]','sin θ<sub>c</sub> = [['+pr[3].toFixed(2)+'|'+pr[1].toFixed(2)+']]','sin θ<sub>c</sub> = '+sn4(s),'θ<sub>c</sub> = sin⁻¹ '+sn4(s),'θ<sub>c</sub> = '+dg(c)])};
};
const cr_q2=rnd=>{
  if(rnd()<0.5){
    const c=calcPick(rnd,[24.4,30.0,34.5,38.7,41.8,48.8]),m=calcPick(rnd,['a gemstone','a new transparent plastic','the glass of a Mars rover’s camera window']),v=R3(3.00e8*SIN(c));
    return {q:'The critical angle for light passing from '+m+' into air is '+c.toFixed(1)+'°. The speed of light in air is 3.00 × 10⁸ m s⁻¹. The speed of light in '+m.replace(/^a /,'the ')+' is',unit:'m s⁻¹',answer:v,
      hints:['At the critical angle the refracted ray runs along the surface: θ₂ = 90°.','[[v₁|v₂]] = [[sin θ₁|sin θ₂]], with v₂ the speed in air.'],
      working:wk(['θ<sub>c</sub> = '+c.toFixed(1)+'°','v<sub>air</sub> = 3.00 × 10⁸ m s⁻¹','v = ?'],['[[v₁|v₂]] = [[sin θ₁|sin θ₂]]','[[v|3.00 × 10⁸]] = [[sin '+c.toFixed(1)+'°|sin 90°]]','v = 3.00 × 10⁸ × sin '+c.toFixed(1)+'°','v = '+sci(v)+' m s⁻¹'])};
  }
  const v1=calcPick(rnd,[1450,1460,1470]),v2=v1+calcPick(rnd,[40,50,60,80]),s=R4(v1/v2),c=R3(ASIN(s));
  return {q:'Sound in the sea travels at '+v1+' m s⁻¹ in a cold layer and at '+v2+' m s⁻¹ in the warmer layer below it. A research submarine’s sonar sends sound down from the cold layer. The largest angle to the normal at which the sound can still pass into the warmer layer is',unit:'°',answer:c,
    hints:['Sound can only go into the faster layer up to the critical angle, where θ₂ = 90°.','[[sin θ₁|sin θ₂]] = [[v₁|v₂]], with sin θ₂ = 1.'],
    working:wk(['v₁ = '+v1+' m s⁻¹','v₂ = '+v2+' m s⁻¹','θ₂ = 90°','θ<sub>c</sub> = ?'],['[[sin θ₁|sin θ₂]] = [[v₁|v₂]]','[[sin θ<sub>c</sub>|1]] = [['+v1+'|'+v2+']]','sin θ<sub>c</sub> = '+sn4(s),'θ<sub>c</sub> = sin⁻¹ '+sn4(s),'θ<sub>c</sub> = '+dg(c)])};
};

// Path difference. Q1: the resultant amplitude at a point from two sources in phase (equal or unequal amplitudes).
// Q2: the lowest frequency, or the frequency, of sound giving a quiet or loud point for a given path difference.
const pd_q1=rnd=>{
  const lam=calcPick(rnd,[2.0,2.5,3.0,4.0]),m=calcPick(rnd,[2,3,4,5,6]),half=rnd()<0.5,pd=R3(lam*(m+(half?0.5:0))),d1=calcPick(rnd,[12,14,16,18,20]),d2=R3(d1+pd);
  const A=calcPick(rnd,[[3,3],[4,4],[3,2],[5,2],[4,1]]),amp=half?Math.abs(A[0]-A[1]):A[0]+A[1],k=R3(pd/lam);
  const amps=A[0]===A[1]?'Each wave has an amplitude of '+A[0]+' mm at P.':'At P the wave from S₁ has an amplitude of '+A[0]+' mm and the wave from S₂ an amplitude of '+A[1]+' mm.';
  return {q:'Two dippers S₁ and S₂ vibrate in phase in a ripple tank, making waves of wavelength '+lam.toFixed(1)+' cm. Point P is '+d1.toFixed(1)+' cm from S₁ and '+d2.toFixed(1)+' cm from S₂. '+amps+' The amplitude of the resultant wave at P is',unit:'mm',answer:amp,
    hints:['Find the path difference, then divide it by the wavelength.','A whole number of wavelengths: constructive, the amplitudes add. A whole number plus a half: destructive, they subtract.'],
    working:wk(['S₁P = '+d1.toFixed(1)+' cm','S₂P = '+d2.toFixed(1)+' cm','λ = '+lam.toFixed(1)+' cm','A = ?'],['path difference = '+d2.toFixed(1)+' − '+d1.toFixed(1)+' = '+calcNum(pd)+' cm','[[path difference|λ]] = [['+calcNum(pd)+'|'+lam.toFixed(1)+']] = '+calcNum(k),
      half?'path difference = (n + ½)λ: destructive interference':'path difference = nλ: constructive interference',half?'A = '+A[0]+' − '+A[1]:'A = '+A[0]+' + '+A[1],'A = '+amp+' mm'])};
};
const PDK=[['the first quiet point from the centre line',0.5,'(0 + ½)λ'],['the second quiet point from the centre line',1.5,'(1 + ½)λ'],['the first loud point beside the central one',1,'1λ'],['the second loud point beside the central one',2,'2λ']];
const pd_q2=rnd=>{
  const k=calcPick(rnd,PDK),pd=calcPick(rnd,[0.30,0.40,0.45,0.50,0.60,0.75]),v=340,lam=R4(pd/k[1]),f=R3(v/lam);
  const who=calcPick(rnd,['Two loudspeakers are joined to the same signal generator','Two speakers on a drone-racing stage play the same note from one amplifier','Two sirens on a Mars base’s test rig are driven by one oscillator']);
  return {q:who+', so they emit sound in phase. Point P is '+k[0]+', and the path difference to P is '+pd.toFixed(2)+' m. The speed of sound is '+v+' m s⁻¹. The frequency of the sound is',unit:'Hz',answer:f,
    hints:['Write the path difference as nλ (loud) or (n + ½)λ (quiet), with the right n for this point.','Then f = [[v|λ]].'],
    working:wk(['path difference = '+pd.toFixed(2)+' m','v = '+v+' m s⁻¹','f = ?'],['path difference = '+k[2],pd.toFixed(2)+' = '+(k[1]===1?'λ':k[1]+'λ'),'λ = '+(k[1]===1?pd.toFixed(2):'[['+pd.toFixed(2)+'|'+k[1]+']]'),'λ = '+calcNum(lam)+' m','v = fλ','f = [['+v+'|'+calcNum(lam)+']]','f = '+c3(f)+' Hz'])};
};

// Young's double slit. Q1: the wavelength from the distance across several fringes. Q2: the slit separation, or the
// distance to the screen, with units to change.
const ds_q1=rnd=>{
  const lam=calcPick(rnd,[450,480,520,560,590,633,650,680]),d=calcPick(rnd,[0.20,0.25,0.30,0.40,0.50]),D=calcPick(rnd,[1.20,1.50,1.80,2.00,2.40]),N=calcPick(rnd,[4,5,6,8,10]);
  const s=lam*1e-9*D/(d*1e-3),X=R3(N*s*1e3),sm=R4(X/N),l=R3(sm*1e-3*d*1e-3/D*1e9);
  const who=calcPick(rnd,['A laser shines on two slits','Lucia shines a laser pointer on a double slit','A double slit is lit by the laser of a robot’s rangefinder']);
  return {q:who+' '+d.toFixed(2)+' mm apart, and fringes form on a screen '+D.toFixed(2)+' m away. The distance from the 1st bright fringe to the '+(N+1)+'th bright fringe is '+X+' mm. The wavelength of the light is',unit:'nm',answer:l,
    hints:['From the 1st to the '+(N+1)+'th bright fringe there are '+N+' fringe spacings.','s = [[λD|d]]: make λ the subject and put every length in metres.'],
    working:wk(['s = [['+X+'|'+N+']] = '+calcNum(sm)+' mm = '+calcNum(sm)+' × 10⁻³ m','d = '+d.toFixed(2)+' mm = '+d.toFixed(2)+' × 10⁻³ m','D = '+D.toFixed(2)+' m','λ = ?'],['s = [[λD|d]]','λ = [[sd|D]]','λ = [['+calcNum(sm)+' × 10⁻³ × '+d.toFixed(2)+' × 10⁻³|'+D.toFixed(2)+']]','λ = '+sci(l*1e-9)+' m = '+c3(l)+' nm'])};
};
const ds_q2=rnd=>{
  const lam=calcPick(rnd,[470,532,589,633,650]),s=calcPick(rnd,[2.5,3.0,3.6,4.2,5.0,6.0]);
  if(rnd()<0.5){
    const D=calcPick(rnd,[1.5,2.0,2.5,3.0]),d=R3(lam*1e-9*D/(s*1e-3)*1e3);
    return {q:'Light of wavelength '+lam+' nm passes through two narrow slits. On a screen '+D.toFixed(1)+' m away the bright fringes are '+s.toFixed(1)+' mm apart. The separation of the slits is',unit:'mm',answer:d,
      hints:['s = [[λD|d]]: make d the subject.','Put every length in metres, then change the answer into mm.'],
      working:wk(['λ = '+lam+' nm = '+lam+' × 10⁻⁹ m','D = '+D.toFixed(1)+' m','s = '+s.toFixed(1)+' mm = '+s.toFixed(1)+' × 10⁻³ m','d = ?'],['s = [[λD|d]]','d = [[λD|s]]','d = [['+lam+' × 10⁻⁹ × '+D.toFixed(1)+'|'+s.toFixed(1)+' × 10⁻³]]','d = '+sci(d*1e-3)+' m = '+c3(d)+' mm'])};
  }
  const d=calcPick(rnd,[0.20,0.25,0.30,0.40]),D=R3(s*1e-3*d*1e-3/(lam*1e-9));
  return {q:'Hiroshi sets up a double slit with a slit separation of '+d.toFixed(2)+' mm and light of wavelength '+lam+' nm. He wants bright fringes '+s.toFixed(1)+' mm apart. The distance from the slits to the screen must be',unit:'m',answer:D,
    hints:['s = [[λD|d]]: make D the subject.','Put every length in metres first.'],
    working:wk(['λ = '+lam+' nm = '+lam+' × 10⁻⁹ m','d = '+d.toFixed(2)+' mm = '+d.toFixed(2)+' × 10⁻³ m','s = '+s.toFixed(1)+' mm = '+s.toFixed(1)+' × 10⁻³ m','D = ?'],['s = [[λD|d]]','D = [[sd|λ]]','D = [['+s.toFixed(1)+' × 10⁻³ × '+d.toFixed(2)+' × 10⁻³|'+lam+' × 10⁻⁹]]','D = '+c3(D)+' m'])};
};

// HL single slit. Q1: the slit width from the angle of the first minimum, or the wavelength. Q2: the width of the central
// maximum on a screen (2θD).
const ss_q1=rnd=>{
  if(rnd()<0.5){
    const lam=calcPick(rnd,[450,520,590,633,680]),th=calcPick(rnd,[0.008,0.010,0.012,0.015,0.020,0.025]),b=R3(lam*1e-9/th*1e6);
    return {q:'Light of wavelength '+lam+' nm passes through a single slit. The first minimum of the diffraction pattern is at '+th+' rad from the centre. The width of the slit is',unit:'μm',answer:b,
      working:wk(['λ = '+lam+' nm = '+lam+' × 10⁻⁹ m','θ = '+th+' rad','b = ?'],['θ = [[λ|b]]','b = [[λ|θ]]','b = [['+lam+' × 10⁻⁹|'+th+']]','b = '+sci(b*1e-6)+' m = '+c3(b)+' μm'])};
  }
  const b=calcPick(rnd,[0.040,0.050,0.060,0.080,0.10]),th=calcPick(rnd,[0.0080,0.0100,0.0120,0.0150]),l=R3(th*b*1e-3*1e9);
  return {q:'A laser shines through a single slit '+b.toFixed(3)+' mm wide. The first minimum of the diffraction pattern is at '+th.toFixed(4)+' rad from the centre. The wavelength of the laser light is',unit:'nm',answer:l,
    working:wk(['b = '+b.toFixed(3)+' mm = '+b.toFixed(3)+' × 10⁻³ m','θ = '+th.toFixed(4)+' rad','λ = ?'],['θ = [[λ|b]]','λ = θb','λ = '+th.toFixed(4)+' × '+b.toFixed(3)+' × 10⁻³','λ = '+sci(l*1e-9)+' m = '+c3(l)+' nm'])};
};
const ss_q2=rnd=>{
  const lam=calcPick(rnd,[470,532,590,633,650]),b=calcPick(rnd,[0.08,0.10,0.12,0.15,0.20]),D=calcPick(rnd,[1.5,2.0,2.4,3.0]),th=R4(lam*1e-9/(b*1e-3)),W=R3(2*th*D*1e2);
  const who=calcPick(rnd,['Light of wavelength '+lam+' nm passes through a single slit '+b.toFixed(2)+' mm wide','Kabir shines a '+lam+' nm laser through a single slit of width '+b.toFixed(2)+' mm']);
  return {q:''+who+'. The diffraction pattern falls on a screen '+D.toFixed(1)+' m away. The width of the central maximum on the screen is',unit:'cm',answer:W,
    hints:['Find the angle to the first minimum: θ = [[λ|b]], in radians.','The central maximum runs from the first minimum on one side to the first minimum on the other: width = 2θD.'],
    working:wk(['λ = '+lam+' × 10⁻⁹ m','b = '+b.toFixed(2)+' × 10⁻³ m','D = '+D.toFixed(1)+' m','width = ?'],['θ = [[λ|b]]','θ = [['+lam+' × 10⁻⁹|'+b.toFixed(2)+' × 10⁻³]]','θ = '+sci(th,4)+' rad','width = 2θD','width = 2 × '+sci(th,4)+' × '+D.toFixed(1),'width = '+sci(W*1e-2)+' m = '+c3(W)+' cm'])};
};

// HL diffraction grating. Q1: the wavelength from the angle to an order. Q2: the number of maxima on a screen far away,
// or the angle between the two first-order maxima.
const gr_q1=rnd=>{
  const N=calcPick(rnd,[300,400,500,600]),n=calcPick(rnd,[1,2]),lam0=calcPick(rnd,[430,480,520,560,600,640]),d=1e-3/N,s=n*lam0*1e-9/d;
  if(s>0.95)return gr_q1(()=>rnd()*0.6);
  const th=+(ASIN(s)).toFixed(1),l=R3(d*SIN(th)/n*1e9);
  const src=calcPick(rnd,['A laser','The light from a hydrogen lamp on a space telescope','Light from a robot’s green laser']);
  return {q:''+src+' falls normally on a diffraction grating with '+N+' lines per mm. The '+(n===1?'first':'second')+'-order maximum is at '+th.toFixed(1)+'° to the straight-through direction. The wavelength is',unit:'nm',answer:l,
    hints:['d is the distance between neighbouring lines: d = [[1|'+N+']] mm.','nλ = d sin θ, with n = '+n+'.'],
    working:wk(['d = [[1 × 10⁻³|'+N+']] = '+sci(d)+' m','n = '+n,'θ = '+th.toFixed(1)+'°','λ = ?'],['nλ = d sin θ','λ = [[d sin θ|n]]','λ = [['+sci(d)+' × sin '+th.toFixed(1)+'°|'+n+']]','λ = '+sci(l*1e-9)+' m = '+c3(l)+' nm'])};
};
const gr_q2=rnd=>{
  const N=calcPick(rnd,[300,400,500,600,700]),lam=calcPick(rnd,[450,520,580,633,690]),d=1e-3/N,r=d/(lam*1e-9);
  if(Math.abs(r-Math.round(r))<0.05)return gr_q2(()=>rnd()*0.7);
  if(rnd()<0.6){
    const nmax=Math.floor(r),tot=2*nmax+1;
    return {q:'Light of wavelength '+lam+' nm falls normally on a grating with '+N+' lines per mm. The total number of bright maxima formed on a screen far away is',unit:'',answer:tot,
      hints:['The largest possible angle is 90°, so sin θ ≤ 1: n ≤ [[d|λ]].','Count the orders on both sides, and the central maximum (n = 0).'],
      working:wk(['d = [[1 × 10⁻³|'+N+']] = '+sci(d)+' m','λ = '+lam+' × 10⁻⁹ m','number of maxima = ?'],['nλ = d sin θ, with sin θ ≤ 1','n ≤ [[d|λ]]','n ≤ [['+sci(d)+'|'+lam+' × 10⁻⁹]]','n ≤ '+R3(r),'highest order n = '+nmax,'number of maxima = 2 × '+nmax+' + 1','number of maxima = '+tot])};
  }
  const s=R4(lam*1e-9/d),th=R4(ASIN(s)),ang=R3(2*th);
  return {q:'Light of wavelength '+lam+' nm falls normally on a grating with '+N+' lines per mm. The angle between the two first-order maxima, one either side of the centre, is',unit:'°',answer:ang,
    hints:['Find θ for n = 1 from nλ = d sin θ.','The two first-order maxima are at θ either side of the centre.'],
    working:wk(['d = [[1 × 10⁻³|'+N+']] = '+sci(d)+' m','λ = '+lam+' × 10⁻⁹ m','n = 1','angle = ?'],['nλ = d sin θ','sin θ = [[1 × '+lam+' × 10⁻⁹|'+sci(d)+']]','sin θ = '+sn4(s),'θ = '+R4(th)+'°','angle = 2θ = '+dg(ang)])};
};
{
  const NX='';
  $('#panel-calc .acts').insertAdjacentHTML('beforebegin','<p class="consts"><b>Constants:</b> speed of light in air c = 3.00 × 10⁸ m s⁻¹; speed of sound in air 340 m s⁻¹. Refractive index of air 1.00.<br>Angles in degrees unless the question says radians. Where an answer has a × 10 box, type the power of ten in it. Give answers to 3 s.f.</p>');
  calcAct('calc','Snell’s law',NX,Object.assign([calcFix(sn_q1,1)],{cycle:[sn_q1,sn_q2]}),null,SNELL);
  calcAct('calc','The critical angle',NX,Object.assign([calcFix(cr_q1,3)],{cycle:[cr_q1,cr_q2]}),null,SNELL+', with θ₂ = 90°');
  calcAct('calc','Path difference',NX,Object.assign([calcFix(pd_q1,5)],{cycle:[pd_q1,pd_q2]}),null,'path difference = nλ (constructive) or (n + ½)λ (destructive)');
  calcAct('calc','Young’s double slit',NX,Object.assign([calcFix(ds_q1,7)],{cycle:[ds_q1,ds_q2]}),null,'s = [[λD|d]]');
  calcAct('calc',HLB+' Single-slit diffraction',NX,Object.assign([calcFix(ss_q1,9)],{cycle:[ss_q1,ss_q2]}),null,'θ = [[λ|b]]');
  calcAct('calc',HLB+' The diffraction grating',NX,Object.assign([calcFix(gr_q1,11)],{cycle:[gr_q1,gr_q2]}),null,'nλ = d sin θ');
  pairActs('calc',0,1);pairActs('calc',0,1);pairActs('calc',0,1);   // each pair leaves the next two cards first
}
/* ================= 7. EXPLAIN (MC: definitions and statements) ================= */
quickCheck('explain','Which statement?',[
  {title:'Coherent sources',q:'Two sources of waves are described as coherent. What does this mean?',
    options:[{text:'There is a constant phase difference between the waves they emit',correct:true},
      {text:'They emit waves of the same amplitude',why:'Equal amplitudes make the minima completely dark, but coherence is about the phase: two sources of different amplitude can still be coherent.'},
      {text:'They are always exactly in phase',why:'Two sources in antiphase are coherent too. What matters is that the phase difference stays the same, whatever it is.'},
      {text:'Their waves travel at the same speed',why:'Two lamps of the same colour send light at the same speed, but the phase between them changes randomly all the time, so they are not coherent.'}],
    explain:'Coherent sources have the same frequency and a constant phase difference. Only then does the interference pattern stay still long enough to be seen.'},
  {title:'The single slit',ctx:'In a Young’s double-slit experiment, light from a lamp goes through a red filter, then through a single narrow slit S, then through the double slit S₁ and S₂.',
    q:'What is the purpose of the single slit S?',
    options:[{text:'To make the light reaching S₁ and S₂ coherent',correct:true},
      {text:'To make the light monochromatic',why:'The red filter does that. A slit does not change the wavelength of the light.'},
      {text:'To make the light at S₁ and S₂ equally bright',why:'Equal brightness helps the dark fringes look dark, but light from different parts of a wide lamp would still not be coherent.'},
      {text:'To set the spacing of the fringes on the screen',why:'The spacing is s = [[λD|d]]: it depends on the separation d of the double slit, not on S.'}],
    explain:'Light from different points of a lamp is emitted at random. The narrow slit S acts as one point source: it diffracts, and the same wavefronts reach S₁ and S₂, so the light leaving them has a constant phase difference: it is coherent.'},
  {title:'Heard but not seen',q:'Kenji stands in a corridor beside an open doorway. He can hear music from a loudspeaker in the room but cannot see the loudspeaker. Which statement explains this?',
    options:[{text:'The wavelength of sound is similar to the width of the doorway, so sound diffracts through it; light’s wavelength is far smaller',correct:true},
      {text:'Sound refracts as it passes from the room into the corridor',why:'The air is the same on both sides of the doorway. Refraction needs a change of speed at a boundary between two media.'},
      {text:'Sound travels more slowly than light, so it has time to spread out',why:'How far a wave spreads round an edge depends on its wavelength compared with the gap, not on its speed.'},
      {text:'Sound is a longitudinal wave, and only longitudinal waves diffract',why:'Diffraction is a property of all waves, transverse ones like light included.'}],
    explain:'Diffraction is greatest when the gap is about the same size as the wavelength. Sound has a wavelength of about a metre, like a doorway; light’s wavelength, about 5 × 10⁻⁷ m, is far smaller, so light hardly spreads at all.'},
  {title:'Into glass',ctx:'I. frequency<br>II. wavelength<br>III. speed',q:'A ray of light passes from air into glass. Which of these quantities decrease?',
    options:[{text:'II and III only',correct:true},
      {text:'I, II and III',why:'The frequency is set by the source and does not change at a boundary.'},
      {text:'III only',why:'v = fλ, and f stays the same, so when the speed falls the wavelength falls by the same factor.'},
      {text:'I and III only',why:'The frequency does not change. It is the wavelength that falls with the speed.'}],
    explain:'Glass has a larger refractive index, so the light slows down. The frequency does not change, so from v = fλ the wavelength decreases in proportion to the speed.'},
  {title:HLB+' More slits',ctx:'I. The principal maxima are at the same angles.<br>II. The principal maxima are narrower.<br>III. More principal maxima appear on the screen.',
    q:'A double slit is replaced by a grating of many slits with the same slit separation and the same slit width. The same laser is used. Which statements are correct?',
    options:[{text:'I and II only',correct:true},
      {text:'I, II and III',why:'The orders that can form are set by nλ = d sin θ with sin θ ≤ 1. The same d and λ give the same orders, so no more appear.'},
      {text:'II only',why:'The principal maxima still form where nλ = d sin θ, and d is unchanged, so they are at the same angles.'},
      {text:'I only',why:'With more slits the waves cancel almost everywhere except very close to nλ = d sin θ, so the principal maxima become narrower (and much brighter).'}],
    explain:'The angles of the principal maxima depend only on d and λ: nλ = d sin θ. More slits make the principal maxima narrower and brighter, with almost no light in between.'},
  {title:HLB+' Dimmer fringes',q:'In a double-slit pattern from slits of finite width, the bright fringes get dimmer away from the centre and one of them is missing altogether. Why?',
    options:[{text:'Each slit diffracts the light, and the single-slit pattern modulates the double-slit interference pattern',correct:true},
      {text:'The path difference increases away from the centre, so the waves arrive less in step',why:'At every bright fringe the path difference is a whole number of wavelengths, so the waves arrive in phase there.'},
      {text:'The light from the two slits is less coherent away from the centre',why:'The two slits are lit by the same wavefront, so their light keeps a constant phase difference everywhere on the screen.'},
      {text:'Light spreads out more the further it travels from the slits',why:'All the fringes are about the same distance from the slits. The fringe goes missing where a double-slit maximum falls on a single-slit minimum, θ = [[λ|b]].'}],
    explain:'The double-slit fringes sit inside the single-slit diffraction envelope. Where the envelope is dim the fringes are dim, and at θ = [[λ|b]], the first single-slit minimum, a bright fringe is missing.'}
]);

/* ================= 8. WHICH ROW? (what happens when…) ================= */
quickCheck('whichrow','Which row is correct?',[
  rowQ({title:'Out of a fibre',q:'Infrared radiation travels along a glass optical fibre and leaves its end into the air. Which row is correct for the radiation in the air?',cols:['Speed','Frequency','Wavelength'],
    rows:[{c:['increases','unchanged','increases'],ok:true},
      {c:['increases','increases','increases'],why:'The frequency is set by the source. It does not change when the wave crosses a boundary.'},
      {c:['increases','unchanged','unchanged'],why:'v = fλ with f unchanged, so the wavelength increases by the same factor as the speed.'},
      {c:['decreases','unchanged','decreases'],why:'Air has a smaller refractive index than glass, so the light speeds up.'}],
    explain:'Light travels faster in air than in glass. The frequency does not change, so from v = fλ the wavelength increases too.'}),
  rowQ({title:'Towards the normal',q:'A ray of light passes from medium 1 into medium 2 and bends towards the normal. Which row is correct?',cols:['Speed in medium 2','Wavelength in medium 2','Total internal reflection possible for light going from 1 into 2?'],
    rows:[{c:['lower','shorter','no'],ok:true},
      {c:['lower','shorter','yes'],why:'Total internal reflection needs light going into a medium of smaller refractive index. Light going from 1 into 2 always refracts.'},
      {c:['lower','longer','no'],why:'The frequency does not change, so a lower speed means a shorter wavelength: v = fλ.'},
      {c:['higher','longer','no'],why:'Bending towards the normal means sin θ₂ < sin θ₁, so v₂ < v₁: the light slows down.'}],
    explain:'[[sin θ₂|sin θ₁]] = [[v₂|v₁]] = [[n₁|n₂]]: the ray bends towards the normal, so medium 2 has the larger refractive index and the light is slower there, with a shorter wavelength. Total internal reflection can only happen going the other way, from 2 into 1.'}),
  rowQ({title:'One slit dimmer',q:'In a double-slit experiment, a filter is put over one slit. It reduces the amplitude of the light from that slit but does not change its phase. Which row is correct?',cols:['Bright fringes','Dark fringes','Fringe spacing'],
    rows:[{c:['less bright','brighter','unchanged'],ok:true},
      {c:['less bright','unchanged','unchanged'],why:'The two waves no longer have equal amplitudes, so at a dark fringe they no longer cancel completely: A₁ − A₂ is not zero.'},
      {c:['brighter','brighter','unchanged'],why:'At a bright fringe the amplitude is A₁ + A₂, and A₂ is now smaller, so the bright fringes are less bright.'},
      {c:['less bright','brighter','smaller'],why:'s = [[λD|d]]: the wavelength, D and d have not changed, so neither has the spacing.'}],
    explain:'The fringes are in the same places, s = [[λD|d]], but the contrast falls: the bright fringes have amplitude A₁ + A₂, less than before, and the dark fringes A₁ − A₂, more than zero.'}),
  rowQ({title:'Pulse at a join',q:'A pulse travels along a light string towards the point where it is tied to a heavy rope. Which row describes the pulses after it reaches the join?',cols:['Reflected pulse','Transmitted pulse'],
    rows:[{c:['inverted','not inverted'],ok:true},
      {c:['not inverted','not inverted'],why:'That is what happens going from a heavy rope into a light string. Going into a heavier rope, the join acts almost like a fixed end, which inverts the reflection.'},
      {c:['inverted','inverted'],why:'The transmitted pulse is never inverted: the join moves the same way as the incoming pulse and passes that on.'},
      {c:['not inverted','inverted'],why:'This is the wrong way round. The transmitted pulse keeps its side; it is the reflected pulse that is inverted here.'}],
    explain:'At a boundary part of the pulse is reflected and part transmitted. Into a denser (heavier) medium the reflected pulse is inverted, as at a fixed end; the transmitted pulse is never inverted.'}),
  rowQ({title:HLB+' Wider slit',q:'Monochromatic light passes through a single slit. The width of the slit is doubled. Which row is correct?',cols:['Angle to the first minimum','Intensity at the centre'],
    rows:[{c:['halves','increases'],ok:true},
      {c:['doubles','increases'],why:'θ = [[λ|b]]: a wider slit gives a smaller angle, not a larger one.'},
      {c:['halves','decreases'],why:'A wider slit lets more light through, and it is squeezed into a narrower central maximum, so the centre gets brighter.'},
      {c:['unchanged','increases'],why:'θ = [[λ|b]] depends on the slit width b, so the angle changes.'}],
    explain:'θ = [[λ|b]], so doubling b halves the angle and narrows the central maximum. More light gets through and is concentrated in a narrower peak, so the intensity at the centre increases.'}),
  rowQ({title:HLB+' Fewer lines per mm',q:'A laser shines normally on a diffraction grating. The grating is replaced by one with half as many lines per mm. Which row is correct?',cols:['Angle between neighbouring maxima','Number of maxima'],
    rows:[{c:['decreases','increases'],ok:true},
      {c:['increases','decreases'],why:'That is what more lines per mm would do. Half as many lines per mm doubles d, and sin θ = [[nλ|d]] gets smaller.'},
      {c:['decreases','decreases'],why:'The highest order is the largest n with [[nλ|d]] ≤ 1. A larger d lets higher orders fit, so there are more maxima.'},
      {c:['increases','increases'],why:'A larger d makes sin θ = [[nλ|d]] smaller for each order, so the maxima move closer together.'}],
    explain:'Half as many lines per mm doubles the line spacing d. From nλ = d sin θ each order is at a smaller angle, so the maxima are closer together, and more orders fit before sin θ reaches 1.'})
]);

/* ================= 9. WHICH EXPRESSION? ================= */
const ARR='<defs><marker id="%ID%" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,1 L9,5 L0,9" fill="none" stroke="currentColor" stroke-width="1.6"/></marker></defs>';
const FIG_SURF='<svg class="qc-graph qc-fig" viewBox="0 0 280 150" role="img" aria-label="A ray in water meets the boundary at 35 degrees to the surface and enters medium 2 at 52 degrees to the surface">'+ARR.replace('%ID%','wpA1')+
  '<line x1="10" y1="75" x2="270" y2="75" stroke="currentColor" stroke-width="1.5"/>'+
  '<path d="M48.1,17.6 L89,46.3" stroke="currentColor" stroke-width="1.8" marker-end="url(#wpA1)"/><path d="M89,46.3 L130,75" stroke="currentColor" stroke-width="1.8"/>'+
  '<path d="M130,75 L156.2,108.5" stroke="currentColor" stroke-width="1.8" marker-end="url(#wpA1)"/><path d="M156.2,108.5 L182.3,142" stroke="currentColor" stroke-width="1.8"/>'+
  '<path d="M104,75 A26,26 0 0 1 108.7,60.1" fill="none" stroke="var(--accent)" stroke-width="1.5"/><path d="M156,75 A26,26 0 0 1 146,95.5" fill="none" stroke="var(--accent)" stroke-width="1.5"/>'+
  '<text x="78" y="68" class="sk-t">35°</text><text x="161" y="96" class="sk-t">52°</text>'+
  '<text x="170" y="34" class="sk-t">medium 1: water</text><text x="170" y="48" class="sk-t">n = 1.33</text><text x="196" y="112" class="sk-t">medium 2</text><text x="196" y="140" class="sk-t">not to scale</text></svg>';
const FIG_WF='<svg class="qc-graph qc-fig" viewBox="0 0 260 115" role="img" aria-label="Straight wavefronts in air at 40 degrees to the boundary continue into medium Q at 25 degrees to the boundary">'+
  '<line x1="5" y1="80" x2="255" y2="80" stroke="currentColor" stroke-width="1.5"/>'+
  [70,116,162].map(x=>'<path d="M'+(x+53.6).toFixed(1)+',35 L'+x+',80 L'+(x-54.4).toFixed(1)+',105.4" fill="none" stroke="currentColor" stroke-width="1.8"/>').join('')+
  '<path d="M138,80 A22,22 0 0 0 132.85,65.86" fill="none" stroke="var(--accent)" stroke-width="1.5"/><path d="M94,80 A22,22 0 0 0 96.06,89.3" fill="none" stroke="var(--accent)" stroke-width="1.5"/>'+
  '<text x="141" y="72" class="sk-t">40°</text><text x="93" y="101" class="sk-t">25°</text>'+
  '<text x="14" y="66" class="sk-t">air</text><text x="228" y="98" class="sk-t">Q</text></svg>';
quickCheck('expression','Which expression?',[
  {title:'Angles to the surface',ctx:'A ray of light passes from water into medium 2. The diagram gives the angles between the rays and the surface.',pre:FIG_SURF,
    q:'What is the refractive index of medium 2?',
    options:[{text:FR('[[1.33 sin 55°|sin 38°]]'),correct:true},
      {text:FR('[[1.33 sin 35°|sin 52°]]'),why:'In Snell’s law θ is measured from the normal, not from the surface: 90° − 35° = 55° and 90° − 52° = 38°.'},
      {text:FR('[[1.33 sin 38°|sin 55°]]'),why:'This is upside down: n₁ sin θ₁ = n₂ sin θ₂, so n₂ = [[n₁ sin θ₁|sin θ₂]], with θ₁ = 55° in the water.'},
      {text:FR('[[1.33 sin 52°|sin 35°]]'),why:'These are the angles to the surface, and the wrong way up. Change each to the angle from the normal first.'}],
    explain:'Angles in Snell’s law are measured from the normal: θ₁ = 90° − 35° = 55° and θ₂ = 90° − 52° = 38°. Then [[n₁|n₂]] = [[sin θ₂|sin θ₁]] gives n₂ = [[1.33 sin 55°|sin 38°]] ≈ 1.77.'},
  {title:'Wavefronts at a boundary',ctx:'Straight wavefronts travel from air into medium Q. The diagram gives the angles between the wavefronts and the boundary.',pre:FIG_WF,
    q:'What is the refractive index of Q?',
    options:[{text:FR('[[sin 40°|sin 25°]]'),correct:true},
      {text:FR('[[sin 25°|sin 40°]]'),why:'This is upside down. The waves bend towards the normal going into Q, so n<sub>Q</sub> must be more than 1.'},
      {text:FR('[[sin 50°|sin 65°]]'),why:'The angle between a wavefront and the boundary already equals the angle between the ray and the normal: there is no need to take it from 90°. And this is less than 1.'},
      {text:FR('[[sin 65°|sin 50°]]'),why:'The angle between a wavefront and the boundary is the angle of incidence itself, not 90° minus it.'}],
    explain:'The ray is at right angles to the wavefront and the normal is at right angles to the boundary, so the angle between wavefront and boundary equals the angle between ray and normal: θ₁ = 40°, θ₂ = 25°, and n<sub>Q</sub> = [[sin 40°|sin 25°]] ≈ 1.52.'},
  {title:'Inside a fibre',q:'An optical fibre has a core of refractive index n₁ and a cladding of refractive index n₂. What is the critical angle θ<sub>c</sub> at the boundary between the core and the cladding?',
    options:[{text:'sin θ<sub>c</sub> = '+FR('[[n₂|n₁]]'),correct:true},
      {text:'sin θ<sub>c</sub> = '+FR('[[n₁|n₂]]'),why:'n₁ is larger than n₂, so this is more than 1, which no sine can be. Put θ₂ = 90° in n₁ sin θ₁ = n₂ sin θ₂.'},
      {text:'sin θ<sub>c</sub> = '+FR('[[1|n₁]]'),why:'That is the critical angle for the core in air. Here the light meets the cladding, n₂, not air.'},
      {text:'sin θ<sub>c</sub> = '+FR('[[1|n₂]]'),why:'The light is in the core, n₁, so n₁ must appear. Put θ₂ = 90° in n₁ sin θ₁ = n₂ sin θ₂.'}],
    explain:'At the critical angle the refracted ray runs along the boundary, θ₂ = 90°: n₁ sin θ<sub>c</sub> = n₂ sin 90° = n₂, so sin θ<sub>c</sub> = [[n₂|n₁]]. This needs n₁ > n₂: the core must have the larger refractive index.'},
  {title:'Speed from the critical angle',q:'Pulses of light travel along the core of an optical fibre. The critical angle at the boundary with the cladding is θ<sub>c</sub> and the speed of light in the cladding is v. What is the speed of light in the core?',
    options:[{text:'v sin θ<sub>c</sub>',correct:true},
      {text:FR('[[v|sin θ<sub>c</sub>]]'),why:'sin θ<sub>c</sub> is less than 1, so this would be faster than in the cladding. Total internal reflection happens only if the light is slower in the core.'},
      {text:'v cos θ<sub>c</sub>',why:'The critical angle is measured from the normal, so it is sin θ<sub>c</sub>, not cos θ<sub>c</sub>.'},
      {text:FR('[[sin θ<sub>c</sub>|v]]'),why:'Check the units: this is not a speed. [[v₁|v₂]] = [[sin θ₁|sin θ₂]] gives a speed of v sin θ<sub>c</sub>.'}],
    explain:'[[v₁|v₂]] = [[sin θ₁|sin θ₂]], with θ₁ = θ<sub>c</sub> in the core and θ₂ = 90° in the cladding: [[v₁|v]] = sin θ<sub>c</sub>, so v₁ = v sin θ<sub>c</sub>.'},
  {title:'Two wavelengths',q:'Light of one frequency has a wavelength λ<sub>w</sub> in water, of refractive index 1.33, and λ<sub>g</sub> in a glass. What is the refractive index of the glass?',
    options:[{text:FR('[[1.33 λ<sub>w</sub>|λ<sub>g</sub>]]'),correct:true},
      {text:FR('[[1.33 λ<sub>g</sub>|λ<sub>w</sub>]]'),why:'The wavelength is shorter where the refractive index is larger: n is proportional to [[1|λ]], not to λ.'},
      {text:FR('[[λ<sub>w</sub>|λ<sub>g</sub>]]'),why:'That is the refractive index of the glass compared with the water, [[n<sub>g</sub>|n<sub>w</sub>]]. Multiply by 1.33 for the glass on its own.'},
      {text:FR('[[λ<sub>g</sub>|1.33 λ<sub>w</sub>]]'),why:'This is upside down: the glass, with the shorter wavelength, has the larger refractive index.'}],
    explain:'The frequency is the same in both, so [[n<sub>g</sub>|n<sub>w</sub>]] = [[v<sub>w</sub>|v<sub>g</sub>]] = [[λ<sub>w</sub>|λ<sub>g</sub>]], and n<sub>g</sub> = [[1.33 λ<sub>w</sub>|λ<sub>g</sub>]].'},
  {title:HLB+' Between the first minima',q:'A camera on a space telescope has a narrow slit of width b in front of its sensor. The sensor is a distance D behind the slit, with D much greater than b. Light of wavelength λ from a star falls on the slit. How far apart on the sensor are the first minima on either side of the central maximum?',
    options:[{text:FR('[[2λD|b]]'),correct:true},
      {text:FR('[[λD|b]]'),why:'That is the distance from the centre to the first minimum on one side only. The question asks for the distance from one to the other.'},
      {text:FR('[[2λ|b]]'),why:'That is the angle between the two minima, in radians. Multiply by D to get a distance on the sensor.'},
      {text:FR('[[2bD|λ]]'),why:'A wider slit gives a narrower pattern, so b must be on the bottom: θ = [[λ|b]].'}],
    explain:'The first minimum is at θ = [[λ|b]] either side of the centre. For small angles the distance on the sensor is θD, so the two minima are 2θD = [[2λD|b]] apart.'}
]);
$$('.qc-item .pred-q').forEach(p=>{p.innerHTML=FR(p.innerHTML);});

