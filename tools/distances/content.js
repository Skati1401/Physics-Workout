/* ================= Distances and the Expanding Universe (TODO 6h, 13 Dec 2026): IAL 164–166, 169–171, in the IAL/IB format =================
   Built by tools/distances/build.py into expanding-universe-ial.html (LV 'ial'). Edit the source, never the built page. IAL only:
   the IB 2025 guide has no cosmology (stellar parallax is in the IB Stars Workout, stars.html).
   Format (tools/handoffs/ial-workouts.md, Alex 6 Dec 2026): a tab per animation (nothing under the frame), Calculations (one
   question on screen per equation, Next question cycles through its kinds), then three multiple-choice tabs.
   Frames, all at level=ial, all with a Questions mode: parallax.html, standard-candles.html, distance-ladder.html (its Questions
   written with this page, TODO 6h), doppler-effect.html (sound) and red-shift.html (One galaxy, and Many galaxies for Hubble's law).
   The order follows the 6h row of the handoff: parallax, standard candles, then the ladder that joins them to red-shift.
   Which three MC kinds: counted in the IAL Past Paper Index (13 Dec 2026; 97 MCQs on 164–166, 169–171): definitions, why a
   method works or fails, the fate of the universe and dark matter, about 50 (Explain); ratio and scaling with I = L/4πd², parallax
   angles, H₀ and the age, about 20 (Ratios); two properties at once, about 10 (Which Row?). "Which method for this object" is left
   out: the Distance Ladder's Questions ask it. "Which way is it moving" for one line is left out: red-shift.html's Questions ask it.
   Question kinds modelled on (scenario, numbers and wording changed; nothing copied; R = reserved, for the kind only):
   Explain: 9PH0/02 Specimen Q3, WPH05 Jun 2017 Q1, Jan 2019 Q1, WPH15 Oct 2021 Q1 R (a standard candle); WPH05 Jun 2014 Q3,
   Jun 2017 Q7, Jun 2018 Q10 (parallax only for nearby stars); WPH05 Jan 2014 Q4 (why H₀ is uncertain); 6PH05 Jun 2011 Q7, Jun
   2013 Q5 (why the fate of the universe is uncertain); 6PH05 Jan 2012 Q5, WPH05 Jan 2017 Q4, WPH15 Jan 2021 Q2 R, Jun 2026 Q3 R
   (dark matter).
   Ratios: 6PH05 Jun 2010 Q8, 9PH0/02 Jun 2025 Q5, WPH15 Oct 2025 Q6 R (identical stars, the distance from the intensity);
   6PH05 Jun 2012 Q5, WPH05 Jun 2018 Q7, WPH15 Oct 2022 Q9 R (the luminosity from the intensity and the distance); WPH05 Jan 2018
   Q6, Oct 2018 Q4, Jun 2019 Q9, 9PH0/02 Jun 2023 Q3 (parallax angle and intensity together); WPH15 Jan 2025 Q7 R, Jun 2021 Q2 R
   (a revised H₀ and the age); WPH15 Jun 2026 Q4 R, Jan 2022 Q6 R (red-shift and distance).
   Which Row?: WPH05 Jun 2015 Q1 (a red-shifted line: frequency and photon energy); WPH05 Oct 2018 Q4, Jan 2018 Q6 (greater
   intensity, smaller parallax angle); 6PH05 Jun 2015 Q3, WPH05 Jan 2019 Q8 (a smaller H₀); 6PH05 Jun 2010 Q3, Jan 2012 Q6, WPH05
   Jan 2015 Q6, WPH15 Jan 2026 Q3 R (a closed universe); WPH15 Jun 2023 Q2 R, Jan 2022 Q9 R (a shifted line, its motion and speed).
   Calculations: WPH15 Jun 2025 Q14(b) R, 6PH05 Jun 2014 Q2, WPH15 Jan 2026 Q7 R (I = L/4πd², a standard candle's distance);
   WPH15 Jun 2022 Q18(a)(i) R, Jan 2022 Q19(a) R (tan θ = r/d, the shift over six months); WPH15 Jun 2023 Q2 R, Jun 2025 Q5 R,
   Oct 2025 Q12 R (z: the wavelength received, a speed from a shift in frequency); WPH15 Jan 2021 Q16(a)(ii) R, 6PH05 Jun 2013R
   Q16(b)(ii), WPH15 Jun 2025 Q4 R, Oct 2025 Q4 R (v = H₀d, the age 1/H₀ from H₀ in km s⁻¹ Mpc⁻¹). The fixed card: WPH15 Jan 2021
   Q16 R, Oct 2022 Q13 R (a Cepheid's distance, then the galaxy's red-shift, H₀ and the age).
   Feedback worded from the mark schemes: WPH15 Jun 2025 Q14 R ("the parallax angle decreases the further the object is from the
   Earth", "the measuring instrument is not sensitive enough", "a standard candle is a (stellar) object of known luminosity",
   "intensity of radiation received measured", "inverse square law"); WPH15 Oct 2022 Q13 R (the chain of standard candles);
   WPH15 Jan 2022 Q19 R (use trigonometry; the smallest angle that can be measured).
   Symbols as on the IAL formula sheet: I = L/4πd², z = Δλ/λ ≈ Δf/f ≈ v/c (λ the wavelength in the lab), v = H₀d, t ≈ 1/H₀,
   L<sub>Sun</sub>. */
const LV='%%LV%%';
const LQ='level=ial';
const rowQ=o=>{const n=o.cols.length,row=c=>'<span class="row-opt" style="--nc:'+n+'">'+c.map(x=>'<span>'+x+'</span>').join('')+'</span>';
  return {title:o.title,ctx:o.ctx,q:o.q,pre:(o.pre||'')+'<div class="row-head" style="--nc:'+n+'" aria-hidden="true">'+o.cols.map(x=>'<span>'+x+'</span>').join('')+'</div>',
    options:o.rows.map(r=>({text:row(r.c),correct:r.ok,why:r.why})),explain:o.explain};};

/* ================= 1. PARALLAX (frame: parallax.html) ================= */
exploreFrameQ('parallax','Trigonometric parallax',
  'The Earth’s orbit seen from above (not to scale), with the lines of sight to a nearby star in January and July, beside the star seen through a telescope against the very distant stars. Press <b>Play one year</b>: the nearby star seems to move to and fro against the distant stars. The parallax angle θ is half the angle the star moves through in six months: the angle that the radius of the Earth’s orbit, r = 1.50 × 10¹¹ m, makes at the star, so tan θ = r/d. Choose Alpha Centauri, Sirius or Vega, or drag the star further away: θ gets smaller, and for a far star it is too small to measure. When you are ready, press <b>Questions</b>: the distance from the shift over six months, whether a telescope can measure the angle of a far star, and where a star with a different parallax angle is.',
  'animations/parallax.html',LQ,'Trigonometric parallax animation: the Earth’s orbit seen from above with the lines of sight to a nearby star, beside the star seen through a telescope','parallax');

/* ================= 2. STANDARD CANDLES (frame: standard-candles.html) ================= */
exploreFrameQ('candles','Standard candles and the inverse square law',
  'A standard candle is an object of known luminosity. Choose a <b>Cepheid</b> (4 or 20 days) or a <b>Type Ia supernova</b> in a distant galaxy and drag the galaxy along the scale. The light that crosses 1 m² near the star is spread over a larger area further away, so the intensity at the Earth falls as 1/d²: I = L/4πd². For a Cepheid, read the period from its light curve and the luminosity from the period–luminosity graph; a Type Ia supernova always reaches about the same peak luminosity. Then the intensity measured at the Earth gives the distance. <b>Experiment</b> records the light curve for you to find T, L and d yourself. When you are ready, press <b>Questions</b>: a distance from L and I, a ratio of distances, reading the graph, a luminosity, and what dust between the galaxies would do.',
  'animations/standard-candles.html','','Standard candles animation: a Cepheid variable or a Type Ia supernova in a distant galaxy, its light spreading out on the way to the Earth, beside its light curve and the period–luminosity graph','standard candles');

/* ================= 3. THE DISTANCE LADDER (frame: distance-ladder.html) ================= */
exploreFrameQ('ladder','The distance ladder',
  'No one method measures every distance. In <b>Use it</b>, drag object X from the nearest stars to the most distant galaxies, or choose one, and see which methods reach it and why the others fail: trigonometric parallax for nearby stars, Cepheid variables and Type Ia supernovae (standard candles) for galaxies, then red-shift and Hubble’s law. In <b>Build it</b>, press <b>Play</b> to climb the ladder: parallax distances to nearby Cepheids set up the period–luminosity graph, Cepheids in nearby galaxies set up the luminosity of Type Ia supernovae, and supernovae in distant galaxies give the distances that set up Hubble’s law. Try the nearby Cepheids <b>20% closer</b> or <b>20% further</b> and follow the error up the ladder to H₀ and the age of the universe. When you are ready, press <b>Questions</b>: which method for each object, whether parallax can be used, why parallax and Cepheids stop working, how a standard candle is set up, and an error low down the ladder.',
  'animations/distance-ladder.html','','Distance ladder animation: a scale of distance from the nearest stars to the most distant galaxies, with the range each method reaches and how each method is set up from the one below','distance ladder');

/* ================= 4. THE DOPPLER EFFECT (frame: doppler-effect.html, sound) ================= */
exploreFrameQ('doppler','The Doppler effect',
  'A moving source seen from above. Choose a <b>Racing car</b>, an <b>Ambulance</b> or a <b>Jet</b>, change its speed and press <b>Play</b>. The source sends out each wavefront from a new place, so in front of it the wavefronts are closer together (shorter wavelength, higher frequency) and behind it they are further apart (longer wavelength, lower frequency); the speed of the waves does not change. Drag observers A and B, and press <b>Hear A</b> or <b>Hear B</b>. The same happens to light from a moving star or galaxy, which is the next tab. When you are ready, press <b>Questions</b>: who hears the higher frequency, the wavefront pattern, a frequency heard, and the frequency as a source goes past.',
  'animations/doppler-effect.html',LQ,'Doppler effect animation: a moving source seen from above, sending out wavefronts that are closer together in front and further apart behind','Doppler effect');

/* ================= 5. RED-SHIFT AND HUBBLE'S LAW (frame: red-shift.html) ================= */
exploreFrameQ('redshift','Red-shift and Hubble’s law',
  'In <b>One galaxy</b>, set the velocity of a galaxy and watch its wavefronts stretch or bunch up and the lines in its spectrum shift: a galaxy moving away gives a red-shift, z = Δλ/λ ≈ Δf/f ≈ v/c, where λ is the wavelength measured in the lab. In <b>Many galaxies</b>, the further away a galaxy is, the greater its red-shift, so the universe is expanding: v = H₀d, with H₀ the gradient of the graph of v against d, and 1/H₀ an estimate of the age of the universe. <b>Experiment</b> lets you find H₀ from your own line of best fit. When you are ready, press <b>Questions</b>: a galaxy’s velocity and direction from a shifted line, the wavelength received, a velocity from a shift in frequency, a distance from z and H₀, and the age of the universe from the gradient.',
  'animations/red-shift.html',LQ,'Red-shift animation: a galaxy sending out light whose wavefronts stretch as it moves away, beside its spectrum, and many galaxies with the graph of velocity against distance','red-shift');

/* ================= 6. CALCULATIONS: every equation, one question on screen, Next question cycles its kinds ================= */
// A number to s significant figures, written out, and in standard form.
const st_r=(x,s)=>+(x*(1+1e-12)).toPrecision(s||3);
const st_f=(x,s)=>{s=s||3;const v=st_r(x,s);if(v===0)return '0';const e=Math.floor(Math.log10(Math.abs(v))+1e-9);
  const t=v.toFixed(Math.max(0,s-1-e)),q=t.split('.');if(q[0].length>4)q[0]=q[0].replace(/\B(?=(\d{3})+(?!\d))/g,' ');return q.join('.');};
const st_s=(x,s)=>{const t=(x*(1+1e-12)).toExponential((s||3)-1).split('e');return t[0]+' × 10'+String(+t[1]).replace('-','⁻').replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);};
// Written out between 0.001 and 99 999, otherwise in standard form.
const st_n=(x,s)=>{const a=Math.abs(x);return a!==0&&(a>=1e5||a<1e-3)?st_s(x,s):st_f(x,s);};
const RAU=1.50e11,RAUS='1.50 × 10¹¹',CS='3.00 × 10⁸',MPC=3.09e22,MPCS='3.09 × 10²²',YR=3.15e7,YRS='3.15 × 10⁷';

// I = L/4πd². The first kind finds I from L and d; the second rearranges for d (a standard candle) or for L (a star whose
// distance is known from parallax).
const in_q1=rnd=>{const P=calcPick(rnd,[
    ['The Sun has a luminosity of 3.83 × 10²⁶ W. A rover on Mars is 2.28 × 10¹¹ m from the Sun. The intensity of the Sun’s radiation at Mars is',3.83e26,3,2.28e11],
    ['The Sun has a luminosity of 3.83 × 10²⁶ W. A space probe orbiting Jupiter is 7.78 × 10¹¹ m from the Sun. The intensity of the Sun’s radiation at the probe is',3.83e26,3,7.78e11],
    ['Sirius A has a luminosity of 9.7 × 10²⁷ W and is 8.1 × 10¹⁶ m from the Earth. The intensity of its radiation at the Earth is',9.7e27,2,8.1e16],
    ['Vega has a luminosity of 1.5 × 10²⁸ W and is 2.4 × 10¹⁷ m from the Earth. The intensity of its radiation at the Earth is',1.5e28,2,2.4e17],
    ['Betelgeuse has a luminosity of 4.8 × 10³¹ W and is 5.2 × 10¹⁸ m from the Earth. The intensity of its radiation at the Earth is',4.8e31,2,5.2e18]]);
  const L=P[1],d=P[3],I=st_r(L/(4*Math.PI*d*d));
  return {q:P[0],unit:'W m⁻²',answer:I,
    working:'L = '+st_s(L,P[2])+' W<br>d = '+st_s(d,P[2])+' m<br>I = ?||I = [[L|4πd²]]<br>I = [['+st_s(L,P[2])+'|4π × ('+st_s(d,P[2])+')²]]<br>I = '+st_n(I)+' W m⁻²'};};
const in_q2=rnd=>{const k=calcPick(rnd,['cep','sn','L']);
  if(k==='L'){const P=calcPick(rnd,[['Star P',3.1e17,2.3e-9],['Star Q',1.2e17,8.6e-9],['A red giant',4.6e17,1.9e-8]]),
      d=P[1],I=P[2],L=st_r(4*Math.PI*d*d*I);
    return {q:'The distance to '+P[0].replace(/^A /,'a ').replace(/^Star/,'star')+' is found by trigonometric parallax to be '+st_s(d,2)+' m. The intensity of its radiation at the Earth is '+st_s(I,2)+' W m⁻². Its luminosity is',unit:'W',answer:L,
      hints:['Rearrange I = [[L|4πd²]] for L.'],
      working:'d = '+st_s(d,2)+' m<br>I = '+st_s(I,2)+' W m⁻²<br>L = ?||I = [[L|4πd²]]<br>L = 4πd²I<br>L = 4π × ('+st_s(d,2)+')² × '+st_s(I,2)+'<br>L = '+st_s(L)+' W'};}
  const P=k==='cep'?calcPick(rnd,[['A Cepheid variable in a nearby galaxy',1.1e30,6.0e-16],['A Cepheid variable in the Andromeda galaxy',4.6e30,1.6e-15],['A Cepheid variable in a galaxy of the Virgo cluster',1.2e31,1.4e-18]])
                  :calcPick(rnd,[['A Type Ia supernova in a distant galaxy',1.0e36,4.0e-14],['A Type Ia supernova',1.0e36,2.2e-15]]),
    L=P[1],I=P[2],d=st_r(Math.sqrt(L/(4*Math.PI*I)));
  return {q:P[0]+' has a luminosity of '+st_s(L,2)+' W'+(k==='sn'?' at its peak':', found from its period')+'. The intensity of its radiation at the Earth is '+st_s(I,2)+' W m⁻². The distance to the galaxy is',unit:'m',answer:d,
    hints:['Rearrange I = [[L|4πd²]] for d: d = √([[L|4πI]]).'],
    working:'L = '+st_s(L,2)+' W<br>I = '+st_s(I,2)+' W m⁻²<br>d = ?||I = [[L|4πd²]]<br>d² = [[L|4πI]]<br>d = √([['+st_s(L,2)+'|4π × '+st_s(I,2)+']])<br>d = '+st_s(d)+' m'};};

// tan θ = r/d, r = 1.50 × 10¹¹ m. The first kind finds d from θ; the second starts from the angle the star moves through in
// six months (2θ), or finds θ from d.
const px_q1=rnd=>{const P=calcPick(rnd,[['Proxima Centauri',3.72e-6],['Sirius',1.84e-6],['Altair',9.10e-7],['Vega',6.30e-7],['Arcturus',4.39e-7]]),
    th=P[1],d=st_r(RAU/Math.tan(th));
  return {q:'The parallax angle of '+P[0]+' is '+st_s(th)+' rad. Its distance from the Earth is',unit:'m',answer:d,
    hints:['r is the radius of the Earth’s orbit, 1.50 × 10¹¹ m.'],
    working:'θ = '+st_s(th)+' rad<br>r = '+RAUS+' m<br>d = ?||tan θ = [[r|d]]<br>d = [[r|tan θ]]<br>d = [['+RAUS+'|tan('+st_s(th)+')]]<br>d = '+st_s(d)+' m'};};
const px_q2=rnd=>{if(rnd()<0.5){const a=calcPick(rnd,[1.6e-6,2.4e-6,1.2e-6,4.0e-7]),th=a/2,d=st_r(RAU/Math.tan(th));
    return {q:'Over six months a nearby star seems to move through an angle of '+st_s(a,2)+' rad against the very distant stars. Its distance from the Earth is',unit:'m',answer:d,
      hints:['Six months apart the Earth is on opposite sides of its orbit. The parallax angle θ is half the angle the star moves through.'],
      working:'2θ = '+st_s(a,2)+' rad<br>θ = '+st_s(th,2)+' rad<br>r = '+RAUS+' m<br>d = ?||tan θ = [[r|d]]<br>d = [[r|tan θ]] = [['+RAUS+'|tan('+st_s(th,2)+')]]<br>d = '+st_s(d)+' m'};}
  const d=calcPick(rnd,[2.5e17,6.0e17,1.8e18,4.0e18]),th=st_r(Math.atan(RAU/d));
  return {q:'A star is '+st_s(d,2)+' m from the Earth. Its parallax angle is',unit:'rad',answer:th,
    hints:['tan θ = [[r|d]], with r = 1.50 × 10¹¹ m. For an angle this small, tan θ ≈ θ in radians.'],
    working:'d = '+st_s(d,2)+' m<br>r = '+RAUS+' m<br>θ = ?||tan θ = [[r|d]]<br>tan θ = [['+RAUS+'|'+st_s(d,2)+']]<br>θ = '+st_s(th)+' rad'};};

// z = Δλ/λ ≈ Δf/f ≈ v/c. The first kind: a shifted line to the speed and direction; the second: the wavelength received from a
// galaxy moving away at a fraction of c, or a speed from the shift in frequency of the hydrogen radio line.
const LINES=[['hydrogen',656.3],['hydrogen',486.1],['hydrogen',434.0],['calcium',393.4]];
const rz_q1=rnd=>{const L=calcPick(rnd,LINES),who=calcPick(rnd,['a distant galaxy','a galaxy in a nearby cluster','a quasar']),
    v0=calcPick(rnd,[1.5,2.4,3.6,4.5,6.0,9.0])*1e6,away=who!=='a galaxy in a nearby cluster'||rnd()<0.6,l0=L[1],
    l1=+(l0*(1+(away?1:-1)*v0/3e8)).toFixed(1),dl=+Math.abs(l1-l0).toFixed(1),z=dl/l0,v=st_r(z*3e8);
  return {q:'A line in the spectrum of '+L[0]+' in the lab has a wavelength of '+l0.toFixed(1)+' nm. In the light from '+who+' the same line has a wavelength of '+l1.toFixed(1)+' nm. The speed of '+who.replace(/^a /,'the ')+' relative to the Earth is',unit:'m s⁻¹',answer:v,
    hints:['Δλ is the change in wavelength. Both wavelengths are in nm, so the units cancel in z = [[Δλ|λ]].'],
    working:'λ = '+l0.toFixed(1)+' nm (lab)<br>received: '+l1.toFixed(1)+' nm<br>c = '+CS+' m s⁻¹<br>v = ?||Δλ = '+(away?l1.toFixed(1)+' − '+l0.toFixed(1):l0.toFixed(1)+' − '+l1.toFixed(1))+' = '+dl.toFixed(1)+' nm<br>z = [[Δλ|λ]] = [['+dl.toFixed(1)+'|'+l0.toFixed(1)+']]<br>z = '+st_s(z,4)+'<br>v = zc = '+st_s(z,4)+' × '+CS+'<br>v = '+st_s(v)+' m s⁻¹, '+(away?'away from the Earth (a red-shift: the wavelength is longer)':'towards the Earth (a blue-shift: the wavelength is shorter)')};};
const rz_q2=rnd=>{if(rnd()<0.5){const L=calcPick(rnd,LINES),p=calcPick(rnd,[1.5,2.0,3.0,4.0,6.0]),l0=L[1],dl=p/100*l0,l1=st_r(l0+dl,4);
    return {q:'A galaxy is moving away from the Earth at '+p.toFixed(1)+'% of the speed of light. A line in the spectrum of '+L[0]+' has a wavelength of '+l0.toFixed(1)+' nm in the lab. The wavelength of this line in the light from the galaxy is',unit:'nm',answer:l1,
      hints:['z ≈ [[v|c]] = '+(p/100)+'. Then Δλ = zλ, and the galaxy is moving away, so the wavelength received is longer.'],
      working:'λ = '+l0.toFixed(1)+' nm<br>v = '+p.toFixed(1)+'% of c<br>received wavelength = ?||z ≈ [[v|c]] = '+(p/100)+'<br>z = [[Δλ|λ]]<br>Δλ = zλ = '+(p/100)+' × '+l0.toFixed(1)+'<br>Δλ = '+st_f(dl,4)+' nm<br>received wavelength = '+l0.toFixed(1)+' + '+st_f(dl,4)+' = '+st_f(l1,4)+' nm'};}
  const f1=calcPick(rnd,[1405.0,1398.6,1411.2,1389.4]),f0=1420.4,df=+(f0-f1).toFixed(1),z=df/f0,v=st_r(z*3e8);
  return {q:'Hydrogen gives out radio waves of frequency 1420.4 MHz. In the radio waves from a distant galaxy this line is received at '+f1.toFixed(1)+' MHz. The speed of the galaxy relative to the Earth is',unit:'m s⁻¹',answer:v,
    hints:['z = [[Δf|f]] ≈ [[v|c]], where f is the frequency in the lab. Both frequencies are in MHz, so the units cancel.'],
    working:'f = 1420.4 MHz (lab)<br>received: '+f1.toFixed(1)+' MHz<br>v = ?||Δf = 1420.4 − '+f1.toFixed(1)+' = '+df.toFixed(1)+' MHz<br>z = [[Δf|f]] = [['+df.toFixed(1)+'|1420.4]]<br>z = '+st_s(z,4)+'<br>v = zc = '+st_s(z,4)+' × '+CS+'<br>v = '+st_s(v)+' m s⁻¹, away from the Earth (a lower frequency: a red-shift)'};};

// v = H₀d and t ≈ 1/H₀. The first kind: a galaxy's distance from z and H₀ in s⁻¹, or its velocity from d and H₀ in km s⁻¹ Mpc⁻¹;
// the second: the age of the universe from H₀ in s⁻¹ or in km s⁻¹ Mpc⁻¹.
const hb_q1=rnd=>{if(rnd()<0.5){const z=calcPick(rnd,[0.0150,0.0230,0.0480,0.0720]),H=calcPick(rnd,[2.2e-18,2.3e-18]),v=z*3e8,d=st_r(v/H);
    return {q:'A galaxy has a red-shift z = '+z.toFixed(4)+'. The Hubble constant H₀ = '+st_s(H,2)+' s⁻¹. The distance to the galaxy is',unit:'m',answer:d,
      hints:['First find the velocity of the galaxy: z ≈ [[v|c]].','Then v = H₀d.'],
      working:'z = '+z.toFixed(4)+'<br>H₀ = '+st_s(H,2)+' s⁻¹<br>d = ?||z ≈ [[v|c]]<br>v = zc = '+z.toFixed(4)+' × '+CS+'<br>v = '+st_s(v)+' m s⁻¹<br>v = H₀d<br>d = [[v|H₀]] = [['+st_s(v)+'|'+st_s(H,2)+']]<br>d = '+st_s(d)+' m'};}
  const d=calcPick(rnd,[45,120,210,380]),H=calcPick(rnd,[68,70,73]),v=st_r(H*d);
  return {q:'A galaxy is '+d+' Mpc from the Earth. The Hubble constant H₀ = '+H+' km s⁻¹ Mpc⁻¹. The speed at which the galaxy is moving away from the Earth is',unit:'km s⁻¹',answer:v,
    hints:['H₀ is in km s⁻¹ Mpc⁻¹ and d is in Mpc, so v = H₀d comes out in km s⁻¹.'],
    working:'d = '+d+' Mpc<br>H₀ = '+H+' km s⁻¹ Mpc⁻¹<br>v = ?||v = H₀d<br>v = '+H+' × '+d+'<br>v = '+st_f(v)+' km s⁻¹'};};
const hb_q2=rnd=>{if(rnd()<0.5){const H=calcPick(rnd,[2.2e-18,2.3e-18,2.4e-18,1.9e-18]),t=1/H,y=st_r(t/YR);
    return {q:'The Hubble constant H₀ = '+st_s(H,2)+' s⁻¹. An estimate of the age of the universe, in years, is',unit:'years',answer:y,
      hints:['The age of the universe t ≈ [[1|H₀]], in seconds.','1 year = '+YRS+' s.'],
      working:'H₀ = '+st_s(H,2)+' s⁻¹<br>t = ?||t ≈ [[1|H₀]] = [[1|'+st_s(H,2)+']]<br>t = '+st_s(t,4)+' s<br>t = [['+st_s(t,4)+'|'+YRS+']]<br>t = '+st_s(y)+' years'};}
  const H=calcPick(rnd,[67.4,70.0,73.0,74.2,82.0]),Hs=H*1e3/MPC,t=1/Hs,y=st_r(t/YR);
  return {q:'One measurement gives the Hubble constant as H₀ = '+H.toFixed(1)+' km s⁻¹ Mpc⁻¹. 1 Mpc = '+MPCS+' m. An estimate of the age of the universe, in years, is',unit:'years',answer:y,
    hints:['Change H₀ into s⁻¹: km s⁻¹ into m s⁻¹ (× 10³), then divide by the number of metres in 1 Mpc.','t ≈ [[1|H₀]], then change seconds into years: 1 year = '+YRS+' s.'],
    working:'H₀ = '+H.toFixed(1)+' km s⁻¹ Mpc⁻¹<br>1 Mpc = '+MPCS+' m<br>t = ?||H₀ = [['+H.toFixed(1)+' × 10³|'+MPCS+']]<br>H₀ = '+st_s(Hs,4)+' s⁻¹<br>t ≈ [[1|H₀]] = [[1|'+st_s(Hs,4)+']]<br>t = '+st_s(t,4)+' s<br>t = [['+st_s(t,4)+'|'+YRS+']]<br>t = '+st_s(y)+' years'};};
{
  $('#panel-calc .acts').insertAdjacentHTML('beforebegin','<p class="consts"><b>Data:</b> c = '+CS+' m s⁻¹; radius of the Earth’s orbit r = '+RAUS+' m; 1 Mpc = '+MPCS+' m; 1 year = '+YRS+' s.<br>Where an answer has a × 10 box, type the power of ten in it. Give answers to 3 s.f.</p>');
  calcAct('calc','The inverse square law','',Object.assign([calcFix(in_q1,1)],{cycle:[in_q1,in_q2]}),null,'I = [[L|4πd²]]');
  calcAct('calc','Trigonometric parallax','',Object.assign([calcFix(px_q1,2)],{cycle:[px_q1,px_q2]}),null,'tan θ = [[r|d]]');
  calcAct('calc','Red-shift','',Object.assign([calcFix(rz_q1,3)],{cycle:[rz_q1,rz_q2]}),null,'z = [[Δλ|λ]] ≈ [[Δf|f]] ≈ [[v|c]]');
  calcAct('calc','Hubble’s law and the age of the universe','',Object.assign([calcFix(hb_q1,4)],{cycle:[hb_q1,hb_q2]}),null,'v = H₀d and t ≈ [[1|H₀]]');
  for(let i=2;i>0;i--)pairActs('calc',0,1);   // each pair leaves the next two cards first; the galaxy card below is full width
}
// Up the ladder in one galaxy: a Cepheid (L = 1.2 × 10³¹ W from its period) at I = 2.7 × 10⁻¹⁸ W m⁻² gives d; a hydrogen line at
// 656.3 nm received at 659.3 nm gives v; then H₀ = v/d and t ≈ 1/H₀ (4 s.f. carried through, 3 s.f. answers).
{
  const L=1.2e31,I=2.7e-18,d=Math.sqrt(L/(4*Math.PI*I)),z=3.0/656.3,v=z*3e8,H=v/st_r(d,4),t=1/st_r(H,4),y=t/YR;
  const ds=st_s(d,4),vs=st_s(v,4),Hs=st_s(H,4);
  calcAct('calc','Up the ladder in galaxy N','Astronomers find a Cepheid variable in galaxy N. From its period, the period–luminosity graph gives its luminosity as 1.2 × 10³¹ W. The intensity of its radiation at the Earth is 2.7 × 10⁻¹⁸ W m⁻². A hydrogen line that has a wavelength of 656.3 nm in the lab has a wavelength of 659.3 nm in the light from galaxy N.',[
    {q:'The distance to galaxy N is',unit:'m',answer:st_r(d),working:'L = 1.2 × 10³¹ W<br>I = 2.7 × 10⁻¹⁸ W m⁻²<br>d = ?||I = [[L|4πd²]]<br>d = √([[L|4πI]]) = √([[1.2 × 10³¹|4π × 2.7 × 10⁻¹⁸]])<br>d = '+ds+' m'},
    {q:'The speed at which galaxy N is moving away from the Earth is',unit:'m s⁻¹',answer:st_r(v),working:'λ = 656.3 nm (lab)<br>received: 659.3 nm<br>v = ?||Δλ = 659.3 − 656.3 = 3.0 nm<br>z = [[Δλ|λ]] = [[3.0|656.3]] = '+st_s(z,4)+'<br>v = zc = '+st_s(z,4)+' × '+CS+'<br>v = '+vs+' m s⁻¹'},
    {q:'Assuming that galaxy N obeys Hubble’s law, the Hubble constant is',unit:'s⁻¹',answer:st_r(H),working:'v = '+vs+' m s⁻¹<br>d = '+ds+' m<br>H₀ = ?||v = H₀d<br>H₀ = [[v|d]] = [['+vs+'|'+ds+']]<br>H₀ = '+Hs+' s⁻¹'},
    {q:'An estimate of the age of the universe from this value of H₀, in years, is',unit:'years',answer:st_r(y),working:'H₀ = '+Hs+' s⁻¹<br>1 year = '+YRS+' s<br>t = ?||t ≈ [[1|H₀]] = [[1|'+Hs+']]<br>t = '+st_s(t,4)+' s<br>t = [['+st_s(t,4)+'|'+YRS+']]<br>t = '+st_s(y)+' years'}
  ],null,null,['A Cepheid is a standard candle: its luminosity is known, so the inverse square law gives its distance.','The red-shift gives the galaxy’s velocity: z = [[Δλ|λ]] ≈ [[v|c]]. Then v = H₀d and t ≈ [[1|H₀]].']);
}

/* ================= 7. EXPLAIN ================= */
quickCheck('explain','Which statement is correct?',[
  {title:'A standard candle',q:'Which of these describes a standard candle?',
    options:[{text:'An astronomical object of known luminosity',correct:true},
      {text:'An astronomical object at a known distance from the Earth',why:'Its distance is what we want to find. Because its luminosity is known, measuring its intensity at the Earth gives the distance from I = L/4πd².'},
      {text:'An astronomical object whose intensity at the Earth is always the same',why:'The intensity at the Earth depends on how far away it is: it falls as 1/d². It is the luminosity, the power it gives out, that is known.'},
      {text:'An astronomical object whose surface temperature is known',why:'A known temperature does not give the distance. What is needed is the luminosity, so that the measured intensity gives d.'}],
    explain:'A standard candle is a (stellar) object of known luminosity, such as a Cepheid variable (its luminosity from its period) or a Type Ia supernova. The intensity of the radiation received at the Earth is measured, and the inverse square law, I = L/4πd², gives its distance.'},
  {title:'Only nearby stars',q:'Why can trigonometric parallax be used only for stars that are relatively close to the Earth?',
    options:[{text:'The parallax angle decreases as the distance increases, and for a distant star it is too small to measure accurately.',correct:true},
      {text:'Distant stars are too dim to be seen with a telescope.',why:'Many distant stars can be seen clearly. The problem is the angle: it is too small to measure, however bright the star is.'},
      {text:'Distant stars are moving too fast for their position to be measured.',why:'Parallax is the star’s apparent shift as the Earth moves round the Sun. For a distant star that shift is too small, whatever the star’s own motion.'},
      {text:'The radius of the Earth’s orbit is not known accurately enough for distant stars.',why:'The same radius, 1.50 × 10¹¹ m, is used for every star. For a distant star it is the angle that is too small to measure.'}],
    explain:'tan θ = r/d, so the further the star, the smaller the parallax angle. For very distant stars it is too small for the measuring instrument to measure: its percentage uncertainty is too high.'},
  {title:'An uncertain Hubble constant',q:'Why is the value of the Hubble constant uncertain?',
    options:[{text:'It is difficult to measure the distances to distant galaxies accurately.',correct:true},
      {text:'It is difficult to measure the red-shift of the light from distant galaxies.',why:'A spectral line’s wavelength can be measured very accurately. The hard part is the distance, which depends on every rung of the distance ladder below it.'},
      {text:'Distant galaxies are moving towards the Earth.',why:'Distant galaxies are moving away: their light is red-shifted. That is the evidence for Hubble’s law in the first place.'},
      {text:'The speed of light is not known accurately enough.',why:'c is known very accurately. The uncertainty is in the distances to the galaxies.'}],
    explain:'H₀ is the gradient of the graph of v against d. The velocities come from red-shift and are accurate, but the distances depend on standard candles, whose luminosities are set up from the rungs below, so any error carries up the ladder into H₀.'},
  {title:'The fate of the universe',q:'Why is the ultimate fate of the universe uncertain?',
    options:[{text:'Its average density is not known, because the amount of dark matter in it is uncertain.',correct:true},
      {text:'Its age is not known, because the Hubble constant cannot be measured.',why:'H₀ can be measured, though not exactly. The fate depends on whether the average density is above or below the critical density.'},
      {text:'Some galaxies are moving towards us and some away from us.',why:'A few nearby galaxies move towards us, but distant galaxies all move away. The fate depends on the average density.'},
      {text:'The universe is too large for its fate to be predicted.',why:'Its fate depends on its average density compared with the critical density. That density is uncertain because dark matter cannot be detected directly.'}],
    explain:'If the average density is greater than the critical density, the universe will stop expanding and contract; if it is less, it will expand forever. Dark matter cannot be seen, so the average density, and so the fate, is uncertain.'},
  {title:'Dark matter',q:'Which statement about dark matter is correct?',
    options:[{text:'It gives out no electromagnetic radiation that can be detected, but its gravitational effects on the matter we can see show that it is there.',correct:true},
      {text:'It absorbs all the light that falls on it, so it is seen as dark clouds against the stars.',why:'Dust clouds can be seen that way. Dark matter neither gives out nor absorbs detectable radiation: we know of it only from its gravitational effects.'},
      {text:'It is the matter in the black holes at the centres of galaxies.',why:'Those black holes are far too small in mass. Dark matter is spread through galaxies and clusters.'},
      {text:'It makes the expansion of the universe speed up.',why:'Its gravity pulls inwards, which would slow the expansion. Dark matter adds to the average density of the universe.'}],
    explain:'Dark matter emits no detectable electromagnetic radiation. We know it is there because of the gravitational forces it exerts on matter we can see, such as the speeds of stars in galaxies; it may make up most of the matter in the universe.'}
]);

/* ================= 8. RATIOS ================= */
quickCheck('ratio','Ratios',[
  {title:'Two identical stars',ctx:'Stars X and Y have the same luminosity. The intensity of the radiation from X at the Earth is 9 times the intensity of the radiation from Y.',
    q:'How many times further from the Earth is Y than X?',
    options:[{text:'3',correct:true},
      {text:'9',why:'I = L/4πd², so I is proportional to 1/d², not 1/d. A ratio of 9 in intensity is a ratio of √9 = 3 in distance.'},
      {text:'⅓',why:'Y gives the smaller intensity, so it is the further away: its distance is 3 times X’s, not a third.'},
      {text:'81',why:'That squares the ratio again. The intensities are in the ratio 9 = 3², so the distances are in the ratio 3.'}],
    explain:'The luminosities are the same, so I ∝ 1/d². [[d<sub>Y</sub>|d<sub>X</sub>]] = √([[I<sub>X</sub>|I<sub>Y</sub>]]) = √9 = 3.'},
  {title:'Further but brighter',ctx:'Star A is 3 times as far from the Earth as star B. The intensity of the radiation from A at the Earth is a quarter of the intensity of the radiation from B.',
    q:FR('What is [[L<sub>A</sub>|L<sub>B</sub>]]?'),
    options:[{text:'2.25',correct:true},
      {text:'0.75',why:'L = 4πd²I, so the distance must be squared: 3² × ¼, not 3 × ¼.'},
      {text:'36',why:'A’s intensity is a quarter of B’s, so multiply by ¼, not by 4: 3² × ¼ = 2.25.'},
      {text:'0.028',why:'That is B’s luminosity divided by A’s. A is further away and still gives a quarter of the intensity, so it is the more luminous.'}],
    explain:'L = 4πd²I, so [[L<sub>A</sub>|L<sub>B</sub>]] = ([[d<sub>A</sub>|d<sub>B</sub>]])² × [[I<sub>A</sub>|I<sub>B</sub>]] = 3² × ¼ = 2.25.'},
  {title:'Parallax and intensity',ctx:'Star P has twice the parallax angle of star Q. The intensity of the radiation from P at the Earth is 8 times the intensity of the radiation from Q.',
    q:FR('What is [[L<sub>P</sub>|L<sub>Q</sub>]]?'),
    options:[{text:'2',correct:true},
      {text:'32',why:'A larger parallax angle means the star is nearer: P is half as far as Q, not twice as far. 8 × (½)² = 2.'},
      {text:'4',why:'L = 4πd²I: the distance ratio, ½, must be squared. 8 × ¼ = 2.'},
      {text:'16',why:'The distance ratio is ½, from the parallax angles, and it is squared: 8 × (½)² = 2.'}],
    explain:'For a small angle d ∝ 1/θ, so d<sub>P</sub> = ½d<sub>Q</sub>. L = 4πd²I, so [[L<sub>P</sub>|L<sub>Q</sub>]] = (½)² × 8 = 2.'},
  {title:'A new value of H₀',ctx:'The Hubble constant was found to be 68 km s⁻¹ Mpc⁻¹. A new measurement gives 72 km s⁻¹ Mpc⁻¹.',
    q:'The age of the universe found from the new value is how many times the age found from the old value?',
    options:[{text:'0.94',correct:true},
      {text:'1.06',why:'The age t ≈ 1/H₀, so a larger H₀ gives a younger universe: 68/72, not 72/68.'},
      {text:'0.89',why:'t ≈ 1/H₀, not 1/H₀²: the factor is 68/72 = 0.94, not (68/72)².'},
      {text:'1.00',why:'The age depends on H₀: t ≈ 1/H₀. A faster expansion means the galaxies took less time to get where they are.'}],
    explain:'t ≈ 1/H₀, so [[t<sub>new</sub>|t<sub>old</sub>]] = [[68|72]] = 0.94: the universe is about 6% younger than was thought.'},
  {title:'Shift and distance',ctx:'The same line in the spectra of galaxies X and Y is red-shifted. The shift Δλ for galaxy X is 3 times the shift for galaxy Y. Both galaxies obey Hubble’s law.',
    q:'How many times further from the Earth is X than Y?',
    options:[{text:'3',correct:true},
      {text:'9',why:'There is no inverse square here: z ≈ v/c and v = H₀d, so d is proportional to z, which is proportional to Δλ.'},
      {text:'√3',why:'d is proportional to v and v to Δλ: both are straight-line relationships, so the factor is 3.'},
      {text:'⅓',why:'The greater red-shift means the greater velocity, and by Hubble’s law the greater distance: X is the further away.'}],
    explain:'z = Δλ/λ ≈ v/c, so v ∝ Δλ for the same line. v = H₀d, so d ∝ v. X’s shift is 3 times Y’s, so X is 3 times as far away.'}
]);

/* ================= 9. WHICH ROW? ================= */
quickCheck('whichrow','Which row is correct?',[
  rowQ({title:'A shifted line',ctx:'A line in the spectrum of hydrogen has a wavelength of 486.1 nm in the lab. In the light from galaxy G the same line has a wavelength of 488.5 nm.',
    q:'Which row is correct for galaxy G?',cols:['Shift','Moving','Speed / km s⁻¹'],
    rows:[{c:['red-shift','away from the Earth','1480'],ok:true},
      {c:['blue-shift','away from the Earth','1480'],why:'The received wavelength is longer than in the lab, so the line has moved towards the red end of the spectrum: a red-shift.'},
      {c:['red-shift','towards the Earth','1480'],why:'A longer wavelength means the wavefronts reaching us are further apart, so the galaxy is moving away from us.'},
      {c:['red-shift','away from the Earth','2960'],why:'Light from the galaxy is shifted once: v ≈ zc. The factor of 2 is only for a wave reflected off a moving object, as in a radar speed gun.'}],
    explain:'Δλ = 488.5 − 486.1 = 2.4 nm, longer, so a red-shift and the galaxy is moving away. z = [[2.4|486.1]] = 4.94 × 10⁻³, so v ≈ zc = 1.48 × 10⁶ m s⁻¹ = 1480 km s⁻¹.'}),
  rowQ({title:'Red-shifted photons',ctx:'A line in the spectrum of a distant galaxy is red-shifted.',
    q:'Compared with the same line from a lamp in the lab, which row is correct for the line from the galaxy?',cols:['Frequency','Energy of each photon'],
    rows:[{c:['lower','smaller'],ok:true},
      {c:['higher','larger'],why:'A red-shift is a shift to a longer wavelength. c = fλ, so a longer wavelength means a lower frequency.'},
      {c:['lower','the same'],why:'The energy of a photon is E = hf. A lower frequency means each photon carries less energy.'},
      {c:['higher','smaller'],why:'The wavelength is longer, so the frequency is lower (c = fλ), and E = hf is smaller too.'}],
    explain:'A red-shift means a longer wavelength. c = fλ, so the frequency is lower, and E = hf, so each photon has less energy.'}),
  rowQ({title:'Two stars compared',ctx:'Star X gives a greater intensity at the Earth than star Y, but X has a smaller parallax angle than Y.',
    q:'Which row is correct for star X, compared with star Y?',cols:['Distance from the Earth','Luminosity'],
    rows:[{c:['greater','greater'],ok:true},
      {c:['smaller','greater'],why:'A smaller parallax angle means the star is further away: tan θ = r/d.'},
      {c:['greater','smaller'],why:'X is further away and still gives the greater intensity. L = 4πd²I, so both a greater d and a greater I mean a greater luminosity.'},
      {c:['smaller','smaller'],why:'A smaller parallax angle means X is further away. Further away and brighter at the Earth means more luminous.'}],
    explain:'The smaller parallax angle means X is further away (tan θ = r/d). L = 4πd²I: X has both the greater distance and the greater intensity, so it must have the greater luminosity.'}),
  rowQ({title:'A smaller Hubble constant',ctx:'A new measurement gives a smaller value of the Hubble constant than was accepted before.',
    q:'Which row shows how the new value changes our estimates?',cols:['Age of the universe','Distance to a galaxy of known red-shift'],
    rows:[{c:['greater','greater'],ok:true},
      {c:['smaller','greater'],why:'The age t ≈ 1/H₀, so a smaller H₀ gives a greater age: the universe has been expanding more slowly, for longer.'},
      {c:['greater','smaller'],why:'The red-shift gives the velocity, and d = v/H₀. With the same v and a smaller H₀, d is greater.'},
      {c:['smaller','smaller'],why:'Both are found by dividing by H₀ (t ≈ 1/H₀ and d = v/H₀), so a smaller H₀ makes both greater.'}],
    explain:'t ≈ 1/H₀ and d = v/H₀. The velocity from the red-shift is unchanged, so a smaller H₀ makes both the age of the universe and the distance greater.'}),
  rowQ({title:'A closed universe',ctx:'A closed universe is one that will eventually stop expanding.',
    q:'Which row is correct for a closed universe?',cols:['Average density','What happens'],
    rows:[{c:['greater than the critical density','it stops expanding and then contracts'],ok:true},
      {c:['less than the critical density','it stops expanding and then contracts'],why:'With less than the critical density there is not enough gravity to stop the expansion: that universe expands forever (an open universe).'},
      {c:['greater than the critical density','it expands forever'],why:'Above the critical density the gravitational attraction is enough to stop the expansion and pull the universe back together.'},
      {c:['equal to the critical density','it stops expanding and then contracts'],why:'At exactly the critical density the expansion slows down but never quite stops (a flat universe).'}],
    explain:'If the average density is greater than the critical density, gravity stops the expansion and the universe contracts: a closed universe. Less than the critical density gives an open universe, which expands forever; equal to it, the expansion slows towards zero.'})
]);
