/* ================= C.5 Doppler Effect (IB, SL and HL): new page in the IAL/IB format, TODO 6aa, 13 Dec 2026 =================
   Built by tools/doppler/build.py into doppler-effect.html. Edit the source, never the built page.
   Format (tools/handoffs/ial-workouts.md, Alex 6 Dec 2026): a tab per animation (nothing under the frame), Calculations
   (one question on screen per equation, Next question cycles through its kinds), then three multiple-choice tabs.
   Frames: animations/doppler-effect.html (sound; What moves and SL | HL at IB) and animations/red-shift.html (light; One
   galaxy only at IB), both at level=ib; both have a Questions mode.
   C.5 (IB guide 2025): SL the nature of the effect for sound and EM waves, wavefront diagrams with the source or the observer
   moving, Δf/f = Δλ/λ ≈ v/c for light when v ≪ c, spectral lines and the motion of stars and galaxies; examples in medical
   physics and radar. Additional HL: f′ = f v/(v ± uₛ) and f′ = f (v ± uₒ)/v for sound, never both moving, and the speed of
   the source or observer from them. HL items carry an HL badge.
   Which three MC kinds: counted in the IB Physics Question Index, C.5 MCs (56, 13 Dec 2026): choose the graph 10 + choose
   the diagram 6 (Pick the Graph); which statement 11 + recall 2 + what happens when 2 + I, II, III 2 (Explain); pick the
   correct row 11 (Which Row?); choose the expression 11 (nearly all HL f′ = f v/(v ± u) with u a fraction of v: those go to
   the Calculations tab's HL cards, so they are not a fourth MCQ tab).
   Shares its kinds with 6h (IAL red-shift): the light calculation (dl_q1, dl_q2) and the light MCQs can be copied there.
   Question kinds modelled on (scenario, numbers and wording changed; nothing copied; R = reserved, for the kind only):
   Pick the Graph: P1 HL May 2016 Q25, Nov 2008 Q24, May 2006 TZ2 Q24 (f against t as a train passes); P1A SL May 2025 TZ1
   Q16 R, P1 HL May 2021 TZ1 Q29 (a source slowing down); P1A Nov 2025 TZ3 Q25 R (Δλ against v for light); P1 HL May 2006
   TZ1 Q22, May 2012 TZ2 Q17, May 2005 TZ1 Q24 (the wavefront diagram); P1A HL May 2026 TZ2 Q23 R, P2 HL Nov 2023 TZ2 Q8(a)
   R (a source moving in a circle: where the frequency is highest).
   Which Row?: P1 HL May 2018 TZ2 Q27, Nov 2010 Q18, Nov 2015 Q14 (wavelength and speed of sound for an approaching or
   receding source); P2 HL Nov 2008 B2 Pt2 (b), (c), P2 HL May 2014 TZ2 Q4(c) (a moving observer: same wavelength, greater
   relative speed); P1 HL May 2014 TZ1 Q19 (a shorter received wavelength: speed and direction); P1 HL Nov 2013 Q14, Nov 2011
   Q16 (observers ahead and behind an ambulance); P1 HL May 2024 TZ2 Q29 R, May 2011 TZ2 Q16 (radar, 2fv/c).
   Explain: P2 HL Nov 2013 Pt2 (f), Nov 2021 Q8(a), P1 HL May 2007 TZ2 Q24 (what the Doppler effect is); P1 HL May 2007 TZ1
   Q23, Nov 2014 Q14 (why the frequency changes); P1 HL May 2024 TZ1 Q29 R, May 2017 TZ2 Q29 (a falling frequency: the
   motion); P1A HL Nov 2025 TZ1 Q23 R, P1 HL May 2022 TZ2 Q31 R (I, II and III for observers ahead and behind); P2 HL May
   2010 TZ1 B3 Pt2 (a)(iii) (why Δf/f = v/c fails at 0.9c).
   Calculations: P2 HL May 2014 TZ1 Q4(a)(ii), May 2012 TZ1 A4(a)(i), May 2019 TZ2 Q3(e) (moving source; the received
   wavelength); P2 HL May 2023 TZ2 Q8(c)(ii) R (the frequency sent from the frequency heard); P2 HL May 2012 TZ1 A4(a)(ii),
   Nov 2020 Q4(d)(ii), May 2025 TZ1 Q5(a)(ii) R (moving observer; its speed); P2 HL Nov 2005 B4 Pt1 (c)(ii) (one train, two
   frequencies: its speed); P2 Nov 2013 Pt2 (g)(ii), May 2012 TZ2 B3 Pt2 (b)(ii), P3 Nov 2017 Q19(b), P2 May 2025 TZ3
   Q4(c)(iii) R (speed from a line's shift); P2 HL May 2010 TZ1 B3 Pt2 (a)(i) (a satellite's received frequency); P2 May 2025
   TZ2 Q7(e) R (the edge of the rotating Sun); P2 HL Nov 2016 Q6(a)(iii), May 2006 TZ2 B2 (g)(ii) (radar, Δf = 2fv/c given).
   Feedback worded from the mark schemes: P2 HL Nov 2013 Pt2 (f) ("the observed change in frequency/wavelength of a wave
   emitted by a source moving relative to the observer"); P2 HL Nov 2016 Q6(a) (no change in wave speed; the car is a moving
   "observer" and then a moving "source", so the Doppler effect occurs twice); P2 HL May 2014 TZ1 Q4(a)(i) (wavefronts
   closer together on the side of the observer, speed the same, observed wavelength smaller, f′ = v/λ′); P2 HL May 2014 TZ2
   Q4(c) (the observer crosses the wavefronts more often); P2 HL Nov 2013 Pt2 (g)(i) (a blue-shift, towards the blue end of
   the spectrum). */
const LV='%%LV%%';
const HLB='<b class="ta" title="Higher level only">HL</b>';
const rowQ=o=>{const n=o.cols.length,row=c=>'<span class="row-opt" style="--nc:'+n+'">'+c.map(x=>'<span>'+x+'</span>').join('')+'</span>';
  return {title:o.title,ctx:o.ctx,q:o.q,pre:(o.pre||'')+'<div class="row-head" style="--nc:'+n+'" aria-hidden="true">'+o.cols.map(x=>'<span>'+x+'</span>').join('')+'</div>',
    options:o.rows.map(r=>({text:row(r.c),correct:r.ok,why:r.why})),explain:o.explain};};

/* ---- small sketches for Pick the Graph (150 wide, as the SHM page's sk) ---- */
// A quantity against time (or v): g(u) for u in 0..1, 1 at the top; the time axis sits at y = 64 so a curve can dip below
// zero (g down to −0.2). f0: a dashed reference level (the frequency the source sends).
const skF=(g,o)=>{o=o||{};const Y=v=>(64-54*v).toFixed(1);let d='';
  for(let i=0;i<=80;i++){const u=i/80;d+=(i?'L':'M')+(18+u*124).toFixed(1)+','+Y(g(u));}
  const f0=o.f0!=null?'<path d="M16,'+Y(o.f0)+'H146" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" fill="none"/><text x="128" y="'+(+Y(o.f0)-3)+'" class="sk-t">'+(o.f0lab||'f₀')+'</text>':'';
  return '<svg class="sk" viewBox="0,0,150,82" aria-hidden="true"><path d="M16,4V78M16,64H146" fill="none" stroke="currentColor" stroke-width="1.5"/>'+f0+
    '<path d="'+d+'" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round"/><text x="20" y="11" class="sk-t">'+(o.lab||'f')+'</text><text x="138" y="76" class="sk-t">'+(o.xl||'t')+'</text><text x="8" y="74" class="sk-t">0</text></svg>';};
const th=(u,k)=>Math.tanh(k*(u-0.5));
// Wavefronts from a source now at the dot, sent out once a period: beta = source speed / wave speed, dir +1 right, −1 left.
const wfDiag=(beta,dir)=>{const xs=beta>1?128:dir>0?95:dir<0?55:75,cy=45;let s='<svg class="sk" viewBox="0,0,150,90" aria-hidden="true">';
  for(let k=4;k>=1;k--){const r=10*k,cx=xs-dir*beta*r;s+='<circle cx="'+cx.toFixed(1)+'" cy="'+cy+'" r="'+r+'" fill="none" stroke="var(--accent)" stroke-width="2"/>';}
  return s+'<circle cx="'+xs+'" cy="'+cy+'" r="3.5" fill="currentColor"/></svg>';};
// A drone flying anticlockwise round a circle; a microphone M to the right. P and R are where the tangents from M touch the circle.
const droneDiag=(()=>{const cx=70,cy=62,R=36,mx=cx+4*R,c=0.25,s=Math.sqrt(1-c*c),pt=(x,y,L,dx,dy)=>'<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="5" fill="var(--accent)"/><text x="'+(x+dx).toFixed(1)+'" y="'+(y+dy).toFixed(1)+'" text-anchor="middle" font-size="15" font-weight="700" fill="var(--ink)">'+L+'</text>';
  let a='<svg class="graph" viewBox="0 0 260 130" role="img" aria-label="Seen from above: a drone flies anticlockwise round a circle. A microphone M is on the right, outside the circle. P is low on the circle, where the drone heads straight for M; Q is the point nearest M; R is high on the circle, where the drone heads straight away from M; S is the point furthest from M.">';
  a+='<circle cx="'+cx+'" cy="'+cy+'" r="'+R+'" fill="none" stroke="var(--ink-soft)" stroke-width="2" stroke-dasharray="5 4"/>';
  a+='<path d="M'+(cx-R*0.71).toFixed(1)+','+(cy+R*0.71).toFixed(1)+' l-7,-1 M'+(cx-R*0.71).toFixed(1)+','+(cy+R*0.71).toFixed(1)+' l1,-7" stroke="var(--ink-soft)" stroke-width="2" fill="none"/>';
  a+='<path d="M'+(cx+c*R).toFixed(1)+','+(cy+s*R).toFixed(1)+'L'+mx+','+cy+'M'+(cx+c*R).toFixed(1)+','+(cy-s*R).toFixed(1)+'L'+mx+','+cy+'" stroke="var(--ink-faint)" stroke-width="1" stroke-dasharray="2 3"/>';
  a+=pt(cx+c*R,cy+s*R,'P',-4,20)+pt(cx+R,cy,'Q',12,-8)+pt(cx+c*R,cy-s*R,'R',-4,-10)+pt(cx-R,cy,'S',-14,5);
  a+='<rect x="'+(mx-4)+'" y="'+(cy-9)+'" width="8" height="14" rx="4" fill="var(--ink)"/><path d="M'+mx+','+(cy+5)+'V'+(cy+14)+'" stroke="var(--ink)" stroke-width="2"/><text x="'+(mx+10)+'" y="'+(cy+4)+'" font-size="15" font-weight="700" fill="var(--ink)">M</text>';
  return '<span class="qc-graph">'+a+'</svg></span>';})();
// sketch options get the two- or four-across grid of the SHM page
const sketchQs=panel=>{const host=document.getElementById('panel-'+panel);if(!host)return;
  const run=()=>$$('.qc-item',host).forEach(b=>{if(b.querySelector('.pred-opt svg.sk'))b.classList.add('qc-sketch');});
  run();new MutationObserver(run).observe(host,{childList:true,subtree:true});};

/* ================= 1. THE DOPPLER EFFECT FOR SOUND (frame) ================= */
exploreFrameQ('sound','A moving source, a moving observer','A source of sound moves along a road and sends out circular wavefronts. Press <b>Play</b> and compare the wavefronts in front of the source with those behind it, and the oscilloscope screens: the frequency the source sends, and the frequencies that observers A and B receive. Drag A and B to new places, and change the speed of the source (or <b>Try these</b>). Then choose <b>What moves: The observer</b>: the wavefronts from a siren at rest stay evenly spaced, but observer A crosses them more often moving towards it and less often moving away. <b>SL | HL</b> changes the working; at HL, <b>Show working</b> uses the data booklet equations. <b>Hear A</b> and <b>Hear B</b> play the sound each one receives. Then press <b>Questions</b> in the animation for questions on it.',
  'animations/doppler-effect.html','level=ib','Doppler effect animation: a moving source of sound or a moving observer, with wavefronts and oscilloscope screens','Doppler effect');

/* ================= 2. THE DOPPLER EFFECT FOR LIGHT (frame) ================= */
exploreFrameQ('light','Red-shift and blue-shift','A galaxy sends wavefronts of light towards the Earth. Press <b>Send the light</b>, then drag the <b>Velocity of the galaxy</b> slider, or the white dot: moving away, its wavefronts are stretched and every line in its spectrum moves towards the red end; moving towards us, they move towards the blue end. Compare the galaxy’s spectrum with the lamp in the lab, choose another <b>Line in the spectrum</b>, and open <b>Show working</b> for Δλ/λ ≈ v/c. Then press <b>Questions</b> in the animation for questions on it.',
  'animations/red-shift.html','level=ib','Red-shift animation: a galaxy moving towards or away from the Earth, with its spectrum beside a lamp in the lab','red-shift');

/* ================= 3. CALCULATIONS: one question on screen per equation, Next question cycles its kinds ================= */
// A number to s significant figures, written out (0.750, 1530, 266), with a space in numbers of 10 000 and over.
const dp_r=(x,s)=>+(x*(1+1e-12)).toPrecision(s||3);
const dp_f=(x,s)=>{s=s||3;const v=dp_r(x,s);if(v===0)return '0';const e=Math.floor(Math.log10(Math.abs(v))+1e-9);
  const t=v.toFixed(Math.max(0,s-1-e)),q=t.split('.');if(q[0].length>4)q[0]=q[0].replace(/\B(?=(\d{3})+(?!\d))/g,' ');return q.join('.');};
const dp_s=(x,s)=>{const t=(x*(1+1e-12)).toExponential((s||3)-1).split('e');return t[0]+' × 10'+String(+t[1]).replace('-','⁻').replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);};
const DL='[[Δf|f]] = [[Δλ|λ]] ≈ [[v|c]]';

// Light, SL. The first kind: a spectral line from a galaxy or star, shifted; find its speed (and say which way).
const dl_q1=rnd=>{const L=calcPick(rnd,[['hydrogen',656.3],['hydrogen',486.1],['hydrogen',434.0],['calcium',393.4]]),
    who=calcPick(rnd,['a distant galaxy','a star in our galaxy','a galaxy in a nearby cluster']),
    v0=calcPick(rnd,[1.5,2.4,3.6,4.5,6.0,7.2])*1e6,away=rnd()<0.6,l0=L[1],
    l1=+(l0*(1+(away?1:-1)*v0/3e8)).toFixed(1),dl=+Math.abs(l1-l0).toFixed(1),v=dl/l0*3e8;
  return {q:'A line in the spectrum of '+L[0]+' in the lab has a wavelength of '+l0.toFixed(1)+' nm. In the light from '+who+' the same line has a wavelength of '+l1.toFixed(1)+' nm. The speed of '+who.replace(/^a /,'the ')+' relative to the Earth is',unit:'m s⁻¹',answer:dp_r(v),
    hints:['Δλ is the change in wavelength: '+l1.toFixed(1)+' − '+l0.toFixed(1)+'. Both wavelengths are in nm, so the units cancel in [[Δλ|λ]].'],
    working:'λ = '+l0.toFixed(1)+' nm (lab)<br>received: '+l1.toFixed(1)+' nm<br>c = 3.00 × 10⁸ m s⁻¹<br>v = ?||Δλ = '+(away?l1.toFixed(1)+' − '+l0.toFixed(1):l0.toFixed(1)+' − '+l1.toFixed(1))+' = '+dl.toFixed(1)+' nm<br>[[Δλ|λ]] ≈ [[v|c]]<br>v = [[Δλ|λ]] × c<br>v = [['+dl.toFixed(1)+'|'+l0.toFixed(1)+']] × 3.00 × 10⁸<br>v = '+dp_s(v)+' m s⁻¹, '+(away?'away from the Earth (a red-shift: the wavelength is longer)':'towards the Earth (a blue-shift: the wavelength is shorter)')};};
// The second kind needs a change of units first: a space probe's radio signal (GHz, km s⁻¹, the shift in kHz) or the edge
// of the rotating Sun (a shift in pm, the speed in km s⁻¹).
const dl_q2=rnd=>{if(rnd()<0.5){const f=calcPick(rnd,[2.30,8.40,8.45,32.0]),u=calcPick(rnd,[12.0,15.0,18.0,24.0,30.0]),df=f*1e9*u*1e3/3e8/1e3,fs=dp_f(f),us=u.toFixed(1),
      who=calcPick(rnd,['A space probe','A spacecraft heading for Mars','A probe sent to Jupiter']);
    return {q:who+' moves away from the Earth at '+us+' km s⁻¹ and sends radio signals at a frequency of '+fs+' GHz. The change in frequency of the signal received on the Earth is',unit:'kHz',answer:dp_r(df),
      hints:['Change GHz into Hz (× 10⁹) and km s⁻¹ into m s⁻¹ (× 10³).','Rearrange [[Δf|f]] ≈ [[v|c]] for Δf, then change Hz into kHz.'],
      working:'f = '+fs+' GHz = '+fs+' × 10⁹ Hz<br>v = '+us+' km s⁻¹ = '+us+' × 10³ m s⁻¹<br>Δf = ?||[[Δf|f]] ≈ [[v|c]]<br>Δf = f × [[v|c]]<br>Δf = '+fs+' × 10⁹ × [['+us+' × 10³|3.00 × 10⁸]]<br>Δf = '+dp_s(df*1e3)+' Hz = '+dp_f(df)+' kHz (the received frequency is lower: it is moving away)'};}
  const l0=calcPick(rnd,[656.3,589.0,486.1]),d=calcPick(rnd,[3.2,3.9,4.4]),v=d*1e-3/l0*3e8/1e3,ds=d.toFixed(1);
  return {q:'Light from one edge of the Sun’s equator is blue-shifted, because that edge is moving towards the Earth as the Sun rotates. A line of wavelength '+l0.toFixed(1)+' nm is shifted by '+ds+' pm. The speed of that edge of the Sun is',unit:'km s⁻¹',answer:dp_r(v),
    hints:['1 pm = 10⁻³ nm, so the shift is '+ds+' × 10⁻³ nm.','Rearrange [[Δλ|λ]] ≈ [[v|c]] for v, then change m s⁻¹ into km s⁻¹.'],
    working:'λ = '+l0.toFixed(1)+' nm<br>Δλ = '+ds+' pm = '+ds+' × 10⁻³ nm<br>c = 3.00 × 10⁸ m s⁻¹<br>v = ?||[[Δλ|λ]] ≈ [[v|c]]<br>v = [[Δλ|λ]] × c<br>v = [['+ds+' × 10⁻³|'+l0.toFixed(1)+']] × 3.00 × 10⁸<br>v = '+dp_f(v*1e3)+' m s⁻¹ = '+dp_f(v)+' km s⁻¹'};};

// HL: a moving source, f′ = f v/(v ± uₛ): minus when it moves towards the observer, plus when it moves away. v = 340 m s⁻¹.
const SRC=['An ambulance’s siren','A train’s horn','A drone’s buzzer','A racing car’s horn'];
const ms_q1=rnd=>{const f=calcPick(rnd,[400,480,500,600,750,850]),u=calcPick(rnd,[15.0,20.0,25.0,30.0,40.0]),to=rnd()<0.5,who=calcPick(rnd,SRC),us=u.toFixed(1),
    fp=f*340/(to?340-u:340+u),den=to?(340-u):(340+u);
  return {q:who+' sends out a sound of frequency '+f+' Hz. It moves at '+us+' m s⁻¹ '+(to?'towards':'away from')+' a person standing still. The frequency the person hears is',unit:'Hz',answer:dp_r(fp),
    hints:['Moving '+(to?'towards':'away from')+' the person, the wavefronts reaching them are '+(to?'closer together, so the frequency is higher: use v − uₛ':'further apart, so the frequency is lower: use v + uₛ')+'.'],
    working:'f = '+f+' Hz<br>uₛ = '+us+' m s⁻¹ ('+(to?'towards':'away')+')<br>v = 340 m s⁻¹<br>f′ = ?||f′ = f([[v|v '+(to?'−':'+')+' uₛ]])<br>f′ = '+f+' × [[340|340 '+(to?'−':'+')+' '+us+']]<br>f′ = '+f+' × [[340|'+dp_f(den,4)+']]<br>f′ = '+dp_f(fp)+' Hz'};};
const ms_q2=rnd=>{if(rnd()<0.5){const f=calcPick(rnd,[400,500,600,800]),u0=calcPick(rnd,[12.0,18.0,24.0,30.0,36.0]),to=rnd()<0.5,who=calcPick(rnd,SRC),
      fp=Math.round(f*340/(to?340-u0:340+u0)),u=to?340*(1-f/fp):340*(f/fp-1);
    return {q:who+' sends out a sound of frequency '+f+' Hz. A person standing still hears a frequency of '+fp+' Hz. The speed of the source is',unit:'m s⁻¹',answer:dp_r(u),
      hints:['The person hears a '+(to?'higher':'lower')+' frequency, so the source is moving '+(to?'towards':'away from')+' them: f′ = f([[v|v '+(to?'−':'+')+' uₛ]]).','Rearrange: v '+(to?'−':'+')+' uₛ = [[fv|f′]].'],
      working:'f = '+f+' Hz<br>f′ = '+fp+' Hz ('+(to?'higher: moving towards':'lower: moving away')+')<br>v = 340 m s⁻¹<br>uₛ = ?||f′ = f([[v|v '+(to?'−':'+')+' uₛ]])<br>'+fp+' = '+f+' × [[340|340 '+(to?'−':'+')+' uₛ]]<br>340 '+(to?'−':'+')+' uₛ = [['+f+' × 340|'+fp+']]<br>340 '+(to?'−':'+')+' uₛ = '+dp_f(f*340/fp,4)+'<br>uₛ = '+dp_f(u)+' m s⁻¹'};}
  const fp=calcPick(rnd,[380,410,420,450,500]),u=calcPick(rnd,[12.0,15.0,20.0,25.0]),us=u.toFixed(1),f=fp*(340+u)/340,
    who=calcPick(rnd,['A car moving away from Hugo at '+us+' m s⁻¹ plays a note through its loudspeaker. Hugo, standing still, hears','A drone flying away from Priya at '+us+' m s⁻¹ gives out a steady note. Priya, standing still, hears']);
  return {q:who+' a frequency of '+fp+' Hz. The frequency of the note the source sends out is',unit:'Hz',answer:dp_r(f),
    hints:['Moving away, use v + uₛ. Rearrange f′ = f([[v|v + uₛ]]) for f.'],
    working:'f′ = '+fp+' Hz<br>uₛ = '+us+' m s⁻¹ (away)<br>v = 340 m s⁻¹<br>f = ?||f′ = f([[v|v + uₛ]])<br>f = f′ × [[v + uₛ|v]]<br>f = '+fp+' × [[340 + '+us+'|340]]<br>f = '+dp_f(f)+' Hz'};};

// HL: a moving observer, f′ = f (v ± uₒ)/v: plus moving towards the source, minus moving away.
const mo_q1=rnd=>{const f=calcPick(rnd,[440,500,600,750,850,1000]),u=calcPick(rnd,[6.0,8.0,12.0,20.0,25.0]),to=rnd()<0.5,us=u.toFixed(1),
    who=calcPick(rnd,['Erik cycles','Sofia drives','A drone carrying a microphone flies','Arjun runs']),src=calcPick(rnd,['a loudspeaker','a siren on a pole','a factory hooter']),
    fp=f*(to?340+u:340-u)/340;
  return {q:who+' at '+us+' m s⁻¹ '+(to?'towards':'away from')+' '+src+' that sends out a sound of frequency '+f+' Hz. The frequency received is',unit:'Hz',answer:dp_r(fp),
    hints:['Moving '+(to?'towards':'away from')+' the source, the observer crosses the wavefronts '+(to?'more':'less')+' often: use v '+(to?'+':'−')+' uₒ.'],
    working:'f = '+f+' Hz<br>uₒ = '+us+' m s⁻¹ ('+(to?'towards':'away')+')<br>v = 340 m s⁻¹<br>f′ = ?||f′ = f([[v '+(to?'+':'−')+' uₒ|v]])<br>f′ = '+f+' × [[340 '+(to?'+':'−')+' '+us+'|340]]<br>f′ = '+dp_f(fp)+' Hz'};};
const mo_q2=rnd=>{const f=calcPick(rnd,[500,680,850,1000,1200]),u0=calcPick(rnd,[5.0,6.0,8.0,10.0,12.0,20.0]),to=rnd()<0.4,
    fp=Math.round(f*(to?340+u0:340-u0)/340),u=to?340*(fp/f-1):340*(1-fp/f),
    who=calcPick(rnd,['A microphone on a moving trolley','A microphone on a drone','A detector on a model train']);
  return {q:'A loudspeaker at rest sends out a sound of frequency '+f+' Hz. '+who+' records a frequency of '+fp+' Hz. The speed of the microphone is',unit:'m s⁻¹',answer:dp_r(u),
    hints:['The recorded frequency is '+(to?'higher':'lower')+', so the microphone is moving '+(to?'towards':'away from')+' the loudspeaker: f′ = f([[v '+(to?'+':'−')+' uₒ|v]]).','Rearrange: v '+(to?'+':'−')+' uₒ = [[f′v|f]].'],
    working:'f = '+f+' Hz<br>f′ = '+fp+' Hz ('+(to?'higher: moving towards':'lower: moving away')+')<br>v = 340 m s⁻¹<br>uₒ = ?||f′ = f([[v '+(to?'+':'−')+' uₒ|v]])<br>'+fp+' = '+f+' × [[340 '+(to?'+':'−')+' uₒ|340]]<br>340 '+(to?'+':'−')+' uₒ = [['+fp+' × 340|'+f+']]<br>340 '+(to?'+':'−')+' uₒ = '+dp_f(fp*340/f,4)+'<br>uₒ = '+dp_f(u)+' m s⁻¹, '+(to?'towards':'away from')+' the loudspeaker'};};
{
  const NX='';
  $('#panel-calc .acts').insertAdjacentHTML('beforebegin','<p class="consts"><b>Constants:</b> c = 3.00 × 10⁸ m s⁻¹; the speed of sound in air is 340 m s⁻¹.<br>Where an answer has a × 10 box, type the power of ten in it. Give answers to 3 s.f.</p>');
  calcAct('calc','Red-shift and blue-shift',NX,Object.assign([calcFix(dl_q1,2)],{cycle:[dl_q1,dl_q2]}),null,DL);
  // Radar and ultrasound: the wave is shifted twice (the car or the blood is a moving observer, then a moving source),
  // so the papers give Δf = 2fv/c (P2 HL Nov 2016 Q6(a)(iii)).
  calcAct('calc','Shifted twice: radar and ultrasound','A radar gun sends microwaves at a car and detects the waves reflected back. The car is a moving observer, then a moving source, so the Doppler effect happens twice, and the change in frequency is Δf = [[2fv|c]] (given). An ultrasound scanner uses the same idea to measure the speed of blood, with the speed of sound in place of c.',[
    {q:'A radar gun sends microwaves of frequency 24.0 GHz towards a car approaching at 31.0 m s⁻¹. The change in frequency of the reflected waves is',unit:'kHz',answer:4.96,
      working:'f = 24.0 GHz = 24.0 × 10⁹ Hz<br>v = 31.0 m s⁻¹<br>Δf = ?||Δf = [[2fv|c]]<br>Δf = [[2 × 24.0 × 10⁹ × 31.0|3.00 × 10⁸]]<br>Δf = 4960 Hz = 4.96 kHz (higher: the car is approaching)'},
    {q:'The same radar gun measures a change in frequency of 4.20 kHz for another car. The speed of that car is',unit:'m s⁻¹',answer:26.3,
      working:'f = 24.0 × 10⁹ Hz<br>Δf = 4.20 kHz = 4.20 × 10³ Hz<br>v = ?||Δf = [[2fv|c]]<br>v = [[Δf c|2f]]<br>v = [[4.20 × 10³ × 3.00 × 10⁸|2 × 24.0 × 10⁹]]<br>v = 26.3 m s⁻¹'},
    {q:'An ultrasound scanner sends 5.00 MHz ultrasound into an artery. The blood moves towards the probe at 0.300 m s⁻¹, and the speed of sound in the body is 1540 m s⁻¹. The change in frequency of the reflected ultrasound is',unit:'kHz',answer:1.95,
      working:'f = 5.00 MHz = 5.00 × 10⁶ Hz<br>v = 0.300 m s⁻¹<br>speed of sound = 1540 m s⁻¹<br>Δf = ?||Δf = [[2fv|speed of sound]]<br>Δf = [[2 × 5.00 × 10⁶ × 0.300|1540]]<br>Δf = 1950 Hz = 1.95 kHz'}
  ],null,'Δf = [[2fv|c]]',['The wave is Doppler-shifted twice, which is where the 2 comes from.']);
  calcAct('calc',HLB+' A moving source','HL only.',Object.assign([calcFix(ms_q1,4)],{cycle:[ms_q1,ms_q2]}),null,'f′ = f([[v|v ± uₛ]]): minus when the source moves towards the observer');
  calcAct('calc',HLB+' A moving observer','HL only.',Object.assign([calcFix(mo_q1,6)],{cycle:[mo_q1,mo_q2]}),null,'f′ = f([[v ± uₒ|v]]): plus when the observer moves towards the source');
  // One train, two frequencies (P2 HL Nov 2005 B4 Pt1 (c)(ii) kind): 500 Hz approaching, 420 Hz moving away, v = 340 m s⁻¹.
  // [[500|420]] = [[v + u|v − u]] gives u = 340 × 80/920 = 29.57 m s⁻¹; then f = 500 × (340 − 29.57)/340 = 456.5 Hz; λ′ = v/f′ = 0.680 m.
  calcAct('calc',HLB+' One train, two frequencies','HL only. Mateo stands beside a straight railway line. A train sounds its horn at a steady frequency as it comes towards him, passes him and goes away, at a constant speed. Mateo hears 500 Hz as it approaches and 420 Hz as it moves away.',[
    {q:'The speed of the train is',unit:'m s⁻¹',answer:29.6,hints:['Write f′ = f([[v|v − uₛ]]) for 500 Hz and f′ = f([[v|v + uₛ]]) for 420 Hz, then divide one by the other: f cancels.','[[500|420]] = [[v + uₛ|v − uₛ]]. Cross-multiply and collect the uₛ terms.'],
      working:'approaching: 500 Hz<br>moving away: 420 Hz<br>v = 340 m s⁻¹<br>uₛ = ?||500 = f([[340|340 − uₛ]]) and 420 = f([[340|340 + uₛ]])<br>[[500|420]] = [[340 + uₛ|340 − uₛ]]<br>500(340 − uₛ) = 420(340 + uₛ)<br>170 000 − 500uₛ = 142 800 + 420uₛ<br>920uₛ = 27 200<br>uₛ = 29.6 m s⁻¹'},
    {q:'The frequency of the horn is',unit:'Hz',answer:457,working:'f′ = 500 Hz (approaching)<br>uₛ = 29.57 m s⁻¹<br>f = ?||f′ = f([[v|v − uₛ]])<br>f = f′ × [[v − uₛ|v]]<br>f = 500 × [[340 − 29.57|340]]<br>f = 457 Hz'},
    {q:'The wavelength of the sound reaching Mateo as the train approaches is',unit:'m',answer:0.68,working:'f′ = 500 Hz<br>v = 340 m s⁻¹<br>λ′ = ?||v = f′λ′<br>λ′ = [[v|f′]]<br>λ′ = [[340|500]]<br>λ′ = 0.680 m (the speed of sound is the same; the wavelength is shorter than [[340|457]] = 0.744 m)'}
  ],null,'f′ = f([[v|v ± uₛ]])');
  pairActs('calc',2,3);
}

/* ================= 4. PICK THE GRAPH (MC) ================= */
{
  quickCheck('pickgraph','Pick the graph',[
    {title:'A train through the station',ctx:'A train sounding its horn at frequency f₀ passes through a station at constant speed. Yuki stands at the edge of the platform, close to the track.',
      q:'Which graph shows how the frequency f that Yuki hears varies with time t?',
      options:([{text:skF(u=>0.5-0.3*th(u,16),{f0:0.5}),correct:true},
        {text:skF(u=>0.5+0.3*th(u,16),{f0:0.5}),why:'That is the wrong way round. While the train approaches, the wavefronts reaching Yuki are closer together, so the frequency is higher than f₀; it is lower as the train moves away.'},
        {text:skF(u=>0.65-0.15*th(u,16),{f0:0.5}),why:'After the train passes it is moving away from Yuki, so the frequency she hears drops below f₀, not just back to f₀.'},
        {text:skF(u=>0.3+0.48*Math.exp(-Math.pow((u-0.5)/0.14,2)),{f0:0.5}),why:'At a constant speed the frequency she hears does not rise as the train gets closer: it depends on the speed towards her, not the distance. It stays the same, then drops as the train passes.'}]),
      explain:'While the train approaches at a constant speed, Yuki hears a constant frequency above f₀. As it passes, the frequency falls quickly, and it then stays constant below f₀ while the train moves away.'},
    {title:'Slowing to a stop',ctx:'A car sounding a horn of frequency f₀ moves towards Leon, who is standing still. The car slows down at a constant rate and stops before it reaches him. Its speed is much less than the speed of sound, so Δf/f₀ is close to uₛ/v.',
      q:'Which graph shows how Δf/f₀ varies with time t, where Δf is the change in the frequency Leon hears?',
      options:([{text:skF(u=>u<0.75?0.85*(1-u/0.75):0,{lab:'Δf/f₀'}),correct:true},
        {text:skF(()=>0.6,{lab:'Δf/f₀'}),why:'A constant shift means a constant speed. The car is slowing down, so the shift gets smaller.'},
        {text:skF(u=>0.85-1.05*u,{lab:'Δf/f₀'}),why:'A negative shift (a lower frequency) would mean the car was moving away. It stops, so the shift falls to zero and stays there.'},
        {text:skF(u=>0.85*Math.pow(1-u,3),{lab:'Δf/f₀'}),why:'The speed falls at a constant rate, so the shift, which is proportional to the speed, falls in a straight line, not a curve.'}]),
      explain:'For uₛ ≪ v, Δf/f₀ ≈ uₛ/v, so the shift is proportional to the car’s speed. The speed falls at a constant rate, so the graph is a straight line down to zero, where the car stops; then the shift stays zero.'},
    {title:'Shift and speed',ctx:'Light from a source moving away from an observer is red-shifted. The speed v of the source is much less than c.',
      q:'Which graph shows how the shift in wavelength Δλ varies with v?',
      options:([{text:skF(u=>0.85*u,{lab:'Δλ',xl:'v'}),correct:true},
        {text:skF(u=>0.85*u*u,{lab:'Δλ',xl:'v'}),why:'Δλ/λ ≈ v/c, so for a given line Δλ is proportional to v: a straight line, not a curve.'},
        {text:skF(u=>0.25+0.6*u,{lab:'Δλ',xl:'v'}),why:'A source that is not moving gives no shift, so the line must pass through the origin.'},
        {text:skF(()=>0.55,{lab:'Δλ',xl:'v'}),why:'The faster the source moves, the bigger the shift: Δλ ≈ λv/c.'}]),
      explain:'Δλ/λ ≈ v/c, so Δλ ≈ (λ/c)v: for a given line Δλ is proportional to v, a straight line through the origin.'},
    {title:'Which wavefronts?',ctx:'A small source of sound moves to the right at half the speed of sound. The dot marks where it is now.',
      q:'Which diagram shows the wavefronts it has sent out?',
      options:([{text:wfDiag(0.5,1),correct:true},
        {text:wfDiag(0.5,-1),why:'Those wavefronts are crowded together on the left: that source is moving to the left.'},
        {text:wfDiag(0,0),why:'Circles with one centre come from a source that is not moving. Each wavefront is centred on where the source was when it sent that wavefront out.'},
        {text:wfDiag(1.5,1),why:'There the wavefronts cross each other: the source is moving faster than the sound. At half the speed of sound each wavefront stays inside the one before.'}]),
      explain:'Each wavefront is a circle centred on where the source was when it sent it out. The source has moved right since, so the centres move right, and the wavefronts are closer together in front of the source (shorter wavelength) and further apart behind it.'},
    {title:'A drone in a circle',ctx:'A drone with a buzzer flies anticlockwise round a horizontal circle at a constant speed. A microphone M is outside the circle.',pre:droneDiag,
      q:'At which position of the drone does M receive the highest frequency?',
      options:[{text:'P',correct:true},
        {text:'Q',why:'Q is the nearest point to M, but there the drone is moving across the line to M, not towards it, so the frequency M receives is close to the frequency the buzzer sends.'},
        {text:'R',why:'At R the drone is heading straight away from M: M receives the lowest frequency for sound sent from there.'},
        {text:'S',why:'At S the drone is moving across the line to M. The distance does not change the frequency; the component of velocity towards M does.'}],
      explain:'The frequency is highest where the drone’s velocity has its biggest component towards M: at P it is heading straight for M. (The sound takes a little time to reach M, so M hears it slightly later.)'}
  ]);
  sketchQs('pickgraph');
}

/* ================= 5. WHICH ROW? ================= */
quickCheck('whichrow','Which row is correct?',[
  rowQ({title:'A siren approaching',ctx:'An ambulance sounding its siren moves towards Clara, who is standing still.',
    q:'How do the wavelength of the sound reaching Clara and the speed of the sound measured by Clara compare with the values when the ambulance is at rest?',
    cols:['Wavelength','Speed of sound'],
    rows:[{c:['shorter','the same'],ok:true},
      {c:['shorter','greater'],why:'The speed of sound depends on the air, not on the source. Moving the source changes the wavelength, not the wave speed.'},
      {c:['longer','the same'],why:'In front of a moving source the wavefronts are closer together, so the wavelength is shorter. It is longer behind the source.'},
      {c:['the same','the same'],why:'The source moves on between sending one wavefront and the next, so the wavefronts in front of it are closer together: the wavelength is shorter.'}],
    explain:'In front of the ambulance the wavefronts are closer together, so the observed wavelength is shorter; the speed of the sound is the same (it is set by the air). With f′ = v/λ′ the frequency Clara hears is higher.'}),
  rowQ({title:'Running towards a speaker',ctx:'Finn runs towards a loudspeaker that is at rest and sends out a steady note.',
    q:'Compared with the values when Finn stands still, which row is correct for the wavelength he measures, the speed of the sound relative to him and the frequency he hears?',
    cols:['Wavelength','Speed relative to Finn','Frequency'],
    rows:[{c:['the same','greater','higher'],ok:true},
      {c:['shorter','greater','higher'],why:'The loudspeaker is at rest, so its wavefronts are evenly spaced and the wavelength does not change. Only a moving source changes the spacing.'},
      {c:['the same','the same','higher'],why:'Running towards the waves, Finn meets them at v + uₒ: relative to him the sound is faster.'},
      {c:['the same','greater','lower'],why:'He crosses the wavefronts more often than when standing still, so the frequency is higher.'}],
    explain:'The wavefronts from a source at rest are evenly spaced, so Finn measures the same wavelength, but relative to him the wave speed is v + uₒ, so he crosses the wavefronts more often: f′ = (v + uₒ)/λ is higher.'}),
  rowQ({title:'A shifted line',ctx:'A line in the spectrum of a galaxy has a wavelength of 648.7 nm. The same line from a lamp in the lab has a wavelength of 650.0 nm.',
    q:'Which row is correct for the galaxy?',
    cols:['Shift','Moving','Speed / km s⁻¹'],
    rows:[{c:['blue-shift','towards the Earth','600'],ok:true},
      {c:['red-shift','towards the Earth','600'],why:'The received wavelength is shorter than in the lab, so the line has moved towards the blue end of the spectrum: a blue-shift.'},
      {c:['blue-shift','away from the Earth','600'],why:'A shorter wavelength means the wavefronts reaching us are closer together, so the galaxy is moving towards us.'},
      {c:['blue-shift','towards the Earth','1200'],why:'The factor of 2 is only for a wave reflected off a moving object, as in radar. Light from the galaxy is shifted once: v ≈ c Δλ/λ.'}],
    explain:'Δλ = 650.0 − 648.7 = 1.3 nm, shorter, so a blue-shift and the galaxy is moving towards the Earth. v ≈ c[[Δλ|λ]] = 3.00 × 10⁸ × [[1.3|650.0]] = 6.0 × 10⁵ m s⁻¹ = 600 km s⁻¹.'}),
  rowQ({title:'In front and behind',ctx:'An ambulance moves along a straight road, sounding its siren at frequency f₀. Observer X is ahead of it, observer Y behind it. Both are standing still.',
    q:'Which row compares the frequencies X and Y hear with f₀?',
    cols:['X','Y'],
    rows:[{c:['higher than f₀','lower than f₀'],ok:true},
      {c:['lower than f₀','lower than f₀'],why:'The ambulance is moving towards X, so the wavefronts reaching X are closer together: X hears a higher frequency.'},
      {c:['higher than f₀','higher than f₀'],why:'The ambulance is moving away from Y, so the wavefronts reaching Y are further apart: Y hears a lower frequency.'},
      {c:['f₀','lower than f₀'],why:'Only someone moving with the ambulance, like the driver, hears f₀. X is standing still in front of it.'}],
    explain:'Ahead of the ambulance the wavefronts are closer together, so X hears a higher frequency; behind it they are further apart, so Y hears a lower frequency.'}),
  rowQ({title:'A radar speed check',ctx:'A radar gun sends microwaves of frequency f at a car approaching it at speed v, where v ≪ c, and detects the waves reflected from the car.',
    q:'Which row is correct for the reflected waves the radar gun detects?',
    cols:['Frequency','Change in frequency'],
    rows:[{c:['higher than f','[[2fv|c]]'],ok:true},
      {c:['higher than f','[[fv|c]]'],why:'The car is a moving “observer” as the waves reach it, then a moving “source” as they bounce off, so the Doppler effect occurs twice.'},
      {c:['lower than f','[[2fv|c]]'],why:'The car is approaching, so the reflected waves come from a source moving towards the gun: the frequency is higher.'},
      {c:['higher than f','[[2fc|v]]'],why:'That is upside down: the shift is a small fraction of f, [[2v|c]] of it, because v ≪ c.'}],
    explain:'The car is a moving observer, then a moving source, so the waves are shifted twice: Δf = [[2fv|c]], and the frequency is higher because the car is approaching.'})
]);

/* ================= 6. EXPLAIN (MC) ================= */
quickCheck('explain','Which statement is correct?',[
  {title:'What it is',q:'Which statement describes the Doppler effect?',
    options:[{text:'The change in the observed frequency of a wave when the source and the observer move relative to each other.',correct:true},
      {text:'The change in the speed of a wave when its source moves towards or away from an observer.',why:'The wave speed does not change: it depends on the medium. The frequency and the wavelength that are observed change.'},
      {text:'The change in the frequency a source sends out when it moves.',why:'The source sends out the same frequency all the time: the driver of an ambulance hears no change. Only the observed frequency changes.'},
      {text:'The change in the loudness of a sound as its source comes closer to an observer.',why:'Loudness depends on the distance, but the Doppler effect is about the frequency (and wavelength), caused by the relative motion.'}],
    explain:'The Doppler effect is the observed change in frequency (or wavelength) of a wave emitted by a source moving relative to the observer. The speed of the wave is not changed.'},
  {title:'Why is it higher?',q:'A car sounding its horn moves towards a person standing still. Why is the frequency the person hears higher than the frequency of the horn?',
    options:[{text:'The car moves between sending one wavefront and the next, so the wavefronts reaching the person are closer together while the speed of the sound stays the same.',correct:true},
      {text:'The car pushes the sound forwards, so the sound travels faster towards the person.',why:'The speed of sound depends only on the air. The source’s motion changes the spacing of the wavefronts, not their speed.'},
      {text:'The horn vibrates faster while the car is moving.',why:'The horn’s frequency does not change: the driver hears the same note all the time.'},
      {text:'The person is getting closer to the car, so each wavefront has less distance to travel.',why:'At a constant speed the frequency stays the same as the car gets closer: it depends on the car’s speed towards the person, not on the distance.'}],
    explain:'The wavefronts are closer together on the side of the observer, so the observed wavelength is shorter; the speed of the sound is the same, so f′ = v/λ′ is higher.'},
  {title:'A falling frequency',q:'A train carries a microphone. A loudspeaker beside the track sends out a steady note. The frequency the microphone detects is lower than the note sent out, and it keeps decreasing. What is the motion of the train?',
    options:[{text:'Moving away from the loudspeaker and speeding up.',correct:true},
      {text:'Moving away from the loudspeaker at a constant speed.',why:'Moving away at a constant speed gives a constant frequency, lower than the note sent out. It would not keep decreasing.'},
      {text:'Moving away from the loudspeaker and slowing down.',why:'Slowing down, it crosses the wavefronts a little more often each second, so the frequency rises back towards the note sent out.'},
      {text:'Moving towards the loudspeaker and speeding up.',why:'Moving towards the loudspeaker, the microphone crosses the wavefronts more often, so it detects a frequency higher than the note sent out.'}],
    explain:'A frequency lower than the source’s means the microphone is moving away from it, crossing the wavefronts less often. The faster it moves away, the lower the frequency, so a frequency that keeps decreasing means it is speeding up.'},
  {title:'Ahead and behind',ctx:'A source of sound moves at a constant speed towards observer X and away from observer Y. X and Y are standing still.',
    q:'Which statements are correct?<br>I. X observes a higher frequency than Y.<br>II. X measures a greater speed of sound than Y.<br>III. Y observes a longer wavelength than X.',
    options:[{text:'I and III only',correct:true},
      {text:'I and II only',why:'II is wrong: the speed of sound is set by the air, so X and Y measure the same speed. III is right: behind the source the wavefronts are further apart.'},
      {text:'II and III only',why:'II is wrong: X and Y measure the same speed of sound. I is right: X, in front of the source, hears the higher frequency.'},
      {text:'I, II and III',why:'II is wrong: the source changes the spacing of the wavefronts, not the speed of the sound.'}],
    explain:'In front of the source (X) the wavefronts are closer together, behind it (Y) further apart, so Y observes the longer wavelength and X the higher frequency. Both measure the same speed of sound.'},
  {title:'Too fast for the equation',q:'A galaxy is moving away from the Earth at 0.9c. Why can Δλ/λ ≈ v/c not be used to find the shift in its spectral lines?',
    options:[{text:'The equation is only valid when the speed of the source is much less than the speed of light.',correct:true},
      {text:'A galaxy moving away gives a blue-shift, and the equation is for red-shifts only.',why:'A galaxy moving away gives a red-shift. The equation works for both red-shifts and blue-shifts, but only for v ≪ c.'},
      {text:'Light from a galaxy moving that fast would travel faster than c.',why:'Light from any source travels at c. The motion changes the observed wavelength and frequency, not the speed.'},
      {text:'The Doppler effect for light only happens for sources moving towards the Earth.',why:'It happens for motion towards or away: a red-shift for a source moving away, a blue-shift for one moving towards.'}],
    explain:'Δf/f = Δλ/λ ≈ v/c is an approximation that holds only when the relative speed is much less than the speed of light. At 0.9c it would give Δλ = 0.9λ, which is far from the true shift.'}
]);
