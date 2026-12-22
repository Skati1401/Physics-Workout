/* ================= C.2 Wave Model (IB, SL and HL): new page in the IAL/IB format, TODO 6w, 13 Dec 2026 =================
   Built by tools/wave-model/build.py into wave-model.html. Edit the source, never the built page.
   Format (tools/handoffs/ial-workouts.md, Alex 6 Dec 2026): a tab per animation (nothing under the frame), Calculations
   (one question on screen per equation, Next question cycles through its kinds), then three multiple-choice tabs.
   Frames: animations/travelling-waves.html and animations/em-spectrum.html, at level=ib; both have a Questions mode.
   C.2 has no additional HL content (IB guide 2025), so there are no HL badges. Phase difference between points on a wave
   (asked in the old-guide papers) is left out: it is C.1 HL in the 2025 guide, and travelling-waves.html asks it at IB.
   Which three MC kinds: counted in the IB Physics Question Index, C.2 MCs (104, 13 Dec 2026): read a graph or data 31
   (Read the Graph); pick the correct row 14 (Which Row?); ratio and scaling 11 (Ratios); calculate a value 9 (to the
   Calculations tab); recall 8, choose the graph 7, choose the diagram 7, what happens when 6, which statement 5.
   Question kinds modelled on (scenario, numbers and wording changed; nothing copied; R = reserved, for the kind only):
   Read the Graph: P1 SL Nov 2018 Q15, P1 HL May 2005 TZ1 Q21, Nov 2023 TZ2 Q11 R (speed from the two graphs); Nov 2019
   Q12, May 2007 TZ1 Q21, P1A HL May 2025 TZ1 Q18 R (frequency and amplitude from a displacement–time graph, kHz and μm);
   Nov 2022 Q14 R, May 2019 TZ2 Q13 (frequency from a displacement–distance graph and the speed); May 2014 TZ1 Q14, May
   2022 TZ1 Q13 R, P1A HL May 2025 TZ2 Q17 R (average speed of a particle, 4A/T); May 2023 TZ2 Q12 R, P1A HL May 2026 TZ1
   Q20 R (centre of a compression on a displacement–distance graph; cut 22 Dec 2026, 18u: the travelling-waves Questions ask it);
   P1 HL Nov 2017 Q11 (which particles of a wave are at rest and which are moving fastest).
   Which Row?: P1 HL May 2006 TZ2 Q21, P1A HL May 2025 TZ3 Q21 R (P moves up next: Q and the direction of travel); P2 SL
   May 2025 TZ1 Q4(a) R (sound and EM waves: mechanical, medium); P1A HL May 2026 TZ3 Q18 R (the field directions of an
   EM wave); P1 HL May 2007 TZ1 Q22, P1A HL Nov 2025 TZ3 Q20 R (sound into water: frequency unchanged); P1 HL Nov 2018
   Q12, P2 HL Nov 2006 QB3(a)(i) (a longitudinal wave: oscillation and no net movement of the medium).
   Ratios: P1 HL Nov 2012 Q14 (I ∝ A²); P1 HL Nov 2013 Q12 (A ∝ √I); Nov 2016 Q14, May 2024 TZ2 Q11 R (a point source at
   twice the distance); Nov 2007 Q24 (frequency doubled on the same string); P1 HL Nov 2011 Q14, P1A HL May 2025 TZ2 Q18 R
   (EM spectrum frequencies).
   Calculations: P1 SL May 2017 TZ2 Q14 (crests per minute); P1 SL May 2018 TZ2 Q14, P1A HL May 2026 TZ2 Q19 R (two waves
   from one source, the time between arrivals); P1 HL May 2021 TZ1 Q12 (distance travelled in a time); P2 HL/SL May 2025
   TZ3 Q4(b)(i) R (λ and T read off the two graphs).
   Feedback worded from the mark schemes: P2 HL May 2016 Q4(a) ("displacement of particles is parallel to the direction of
   energy transfer"); P2 SL May 2025 TZ1 Q4(a) R ("sound waves are mechanical / require a medium", "EM waves don’t require
   a medium / can propagate in vacuum", "variation of pressure", "electric and magnetic fields"); P2 SL May 2019 TZ2
   Q3(c)(i) (frequency unchanged at a boundary); P2 HL Nov 2006 QB3(a)(i) (transfers energy without net movement of the
   medium). */
const LV='%%LV%%';
const rowQ=o=>{const n=o.cols.length,row=c=>'<span class="row-opt" style="--nc:'+n+'">'+c.map(x=>'<span>'+x+'</span>').join('')+'</span>';
  return {title:o.title,ctx:o.ctx,q:o.q,pre:(o.pre||'')+'<div class="row-head" style="--nc:'+n+'" aria-hidden="true">'+o.cols.map(x=>'<span>'+x+'</span>').join('')+'</div>',
    options:o.rows.map(r=>({text:row(r.c),correct:r.ok,why:r.why})),explain:o.explain};};

/* ---- wave graphs: a sine curve on mgraph(), with a real minus sign on the ticks and optional lettered points ---- */
const wSin=(x0,x1,A,lam,ph)=>Array.from({length:161},(_,i)=>{const x=x0+(x1-x0)*i/160;return [x,A*Math.sin(2*Math.PI*x/lam+(ph||0))];});
function wGraph(o,marks){
  const base=Object.assign({W:440,H:240,pl:58,pb:46},o);
  const g0=mgraph(base);let ex='';
  (marks||[]).forEach(m=>{const cx=g0.gx(m.x),cy=g0.gy(m.y);
    ex+='<circle cx="'+cx.toFixed(1)+'" cy="'+cy.toFixed(1)+'" r="5" fill="var(--accent)"/><text class="g-lab2" x="'+(cx+(m.dx||0)).toFixed(1)+'" y="'+(cy+(m.dy||-11)).toFixed(1)+'" text-anchor="middle" font-weight="700">'+m.L+'</text>';});
  const g=mgraph(Object.assign({},base,{extra:ex}));
  return '<span class="qc-graph">'+g.svg.replace(/>-(\d)/g,'>−$1')+'</span>';
}
// A snapshot of a rope or string with lettered points and no axes (the picture for a Which Row? question).
function wRope(marks,label){
  const W=440,H=160,x0=30,x1=430,mid=80,A=48,lam=200,X=x=>x0+x,Y=y=>mid-y;
  let d='';for(let i=0;i<=200;i++){const x=(x1-x0)*i/200;d+=(i?'L':'M')+X(x).toFixed(1)+' '+Y(A*Math.sin(2*Math.PI*x/lam)).toFixed(1);}
  let s='<svg class="graph" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+label+'"><line class="g-zero" x1="'+x0+'" x2="'+x1+'" y1="'+mid+'" y2="'+mid+'"/><path d="'+d+'" fill="none" stroke="var(--ink)" stroke-width="3"/>';
  marks.forEach(m=>{const x=m.f*lam,y=A*Math.sin(2*Math.PI*m.f);s+='<circle cx="'+X(x).toFixed(1)+'" cy="'+Y(y).toFixed(1)+'" r="6" fill="var(--accent)"/><text x="'+(X(x)+(y>0?-18:16)).toFixed(1)+'" y="'+(Y(y)+(y>0?-6:20)).toFixed(1)+'" text-anchor="middle" font-size="18" font-weight="700" fill="var(--ink)">'+m.L+'</text>';});
  return '<span class="qc-graph">'+s+'</svg></span>';
}

/* ================= 1. TRAVELLING WAVES (frame) ================= */
exploreFrameQ('travelling','Transverse and longitudinal','A hand sends a wave along a long spring. Choose <b>Transverse</b>, then <b>Longitudinal</b>, and watch coil P: it oscillates about one place while the wave carries energy along the spring. Change the frequency: the wavelength changes but the speed does not, because the <b>Spring</b> (Slack, Medium or Tight) sets the speed, and v = fλ. Read λ off the displacement–distance graph and T off the displacement–time graph of P. For the longitudinal wave, find the compressions and rarefactions on the displacement graph, then press <b>Pressure graph</b>. When you are ready, press <b>Questions</b>: which way P is moving, the speed from the two graphs, a compression on a displacement graph and where a crest will be a quarter of a period later.',
  'animations/travelling-waves.html','level=ib','Travelling waves animation: a transverse or longitudinal wave on a long spring, with displacement against distance and displacement against time graphs','travelling waves');

/* ================= 2. THE ELECTROMAGNETIC SPECTRUM (frame) ================= */
exploreFrameQ('spectrum','From gamma rays to radio waves','Drag the pointer along the spectrum, from gamma rays to radio waves, the way round the data booklet has it. Read the order of magnitude of each part’s wavelength, its frequency from c = fλ, and something about one wavelength across. Below the spectrum, the wave races visible light across a vacuum: every electromagnetic wave travels at c = 3.00 × 10⁸ m s⁻¹. Choose <b>The wave</b> to see what an electromagnetic wave is: electric and magnetic fields oscillating at right angles to each other and to the direction of travel, so it is transverse and needs no medium. When you are ready, press <b>Questions</b>: name a part from its wavelength, orders of magnitude, a frequency from c = fλ, and what all electromagnetic waves have in common.',
  'animations/em-spectrum.html','level=ib','Electromagnetic spectrum animation: the spectrum on a scale of wavelength, with the wave crossing a vacuum beside visible light','electromagnetic spectrum');

/* ================= 3. CALCULATIONS: every equation, one question on screen, Next question cycles its kinds ================= */
// A number to s significant figures, written out (0.750, 1530, 266), with a space in numbers of 10 000 and over.
const wm_r=(x,s)=>+(x*(1+1e-12)).toPrecision(s||3);
const wm_f=(x,s)=>{s=s||3;const v=wm_r(x,s);if(v===0)return '0';const e=Math.floor(Math.log10(Math.abs(v))+1e-9);
  const t=v.toFixed(Math.max(0,s-1-e)),q=t.split('.');if(q[0].length>4)q[0]=q[0].replace(/\B(?=(\d{3})+(?!\d))/g,' ');return q.join('.');};
const wm_s=(x,s)=>{const t=(x*(1+1e-12)).toExponential((s||3)-1).split('e');return t[0]+' × 10'+String(+t[1]).replace('-','⁻').replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);};

// v = fλ. The first kind rearranges it for λ or f (sound, water waves, a wave on a string); the second needs a change of
// units first (kHz, MHz, GHz, mm, cm, nm), for ultrasound or an electromagnetic wave.
const fl_q1=rnd=>{const k=calcPick(rnd,['sound','water','string']);
  if(k==='sound'){const f=calcPick(rnd,[256,320,440,512,600,850]),v=340,l=wm_r(v/f),who=calcPick(rnd,['A tuning fork of frequency '+f+' Hz makes a sound','Kenji’s guitar string vibrates at '+f+' Hz and makes a sound','A drone’s propeller makes a hum of frequency '+f+' Hz']);
    return {q:who+' in air, where the speed of sound is 340 m s⁻¹. The wavelength of the sound is',unit:'m',answer:l,
      working:'f = '+f+' Hz<br>v = 340 m s⁻¹<br>λ = ?||v = fλ<br>340 = '+f+' × λ<br>λ = [[340|'+f+']]<br>λ = '+wm_f(l)+' m'};}
  if(k==='water'){const L=calcPick(rnd,[1.20,1.60,2.40,3.00,4.50]),v=calcPick(rnd,[0.900,1.20,1.50,1.80,2.40]),f=wm_r(v/L),Ls=L.toFixed(2),vs=wm_f(v);
    return {q:'Waves on a lake have a wavelength of '+Ls+' m and travel at '+vs+' m s⁻¹. The frequency of the waves is',unit:'Hz',answer:f,
      working:'λ = '+Ls+' m<br>v = '+vs+' m s⁻¹<br>f = ?||v = fλ<br>'+vs+' = f × '+Ls+'<br>f = [['+vs+'|'+Ls+']]<br>f = '+wm_f(f)+' Hz'};}
  const f=calcPick(rnd,[12.0,15.0,20.0,25.0,40.0]),L=calcPick(rnd,[0.360,0.450,0.600,0.750,1.20]),v=wm_r(f*L),fs=f.toFixed(1),Ls=wm_f(L);
  return {q:'A vibration generator sends a wave of frequency '+fs+' Hz along a stretched string. The wavelength is '+Ls+' m. The speed of the wave is',unit:'m s⁻¹',answer:v,
    working:'f = '+fs+' Hz<br>λ = '+Ls+' m<br>v = ?||v = fλ<br>v = '+fs+' × '+Ls+'<br>v = '+wm_f(v)+' m s⁻¹'};};
const fl_q2=rnd=>{const k=calcPick(rnd,['bat','scan','radio','light']);
  if(k==='bat'){const f=calcPick(rnd,[25.0,40.0,48.0,55.0,80.0]),fs=f.toFixed(1),l=wm_r(340/(f*1e3)*1e3);
    return {q:'A bat sends out ultrasound of frequency '+fs+' kHz. The speed of sound in air is 340 m s⁻¹. The wavelength of the ultrasound is',unit:'mm',answer:l,hints:['Change kHz into Hz: × 10³.','Rearrange v = fλ for λ, then change metres into mm.'],
      working:'f = '+fs+' kHz = '+fs+' × 10³ Hz<br>v = 340 m s⁻¹<br>λ = ?||v = fλ<br>340 = '+fs+' × 10³ × λ<br>λ = [[340|'+fs+' × 10³]]<br>λ = '+wm_f(l/1e3)+' m = '+wm_f(l)+' mm'};}
  if(k==='scan'){const f=calcPick(rnd,[2.00,2.50,3.50,5.00,7.50]),fs=f.toFixed(2),l=wm_r(1540/(f*1e6)*1e3);
    return {q:'An ultrasound scanner uses a frequency of '+fs+' MHz. The speed of sound in soft tissue is 1540 m s⁻¹. The wavelength in the tissue is',unit:'mm',answer:l,hints:['Change MHz into Hz: × 10⁶.','Rearrange v = fλ for λ, then change metres into mm.'],
      working:'f = '+fs+' MHz = '+fs+' × 10⁶ Hz<br>v = 1540 m s⁻¹<br>λ = ?||v = fλ<br>1540 = '+fs+' × 10⁶ × λ<br>λ = [[1540|'+fs+' × 10⁶]]<br>λ = '+wm_s(l/1e3)+' m = '+wm_f(l)+' mm'};}
  if(k==='radio'){const f=calcPick(rnd,[2.40,5.80,8.40,12.0]),fs=wm_f(f),l=wm_r(3e8/(f*1e9)*100),who=calcPick(rnd,['A Mars rover sends radio signals to Earth at a frequency of','A Wi-Fi router sends microwaves at a frequency of','A space probe beams its data home at a frequency of']);
    return {q:who+' '+fs+' GHz. The wavelength of the waves is',unit:'cm',answer:l,hints:['Change GHz into Hz: × 10⁹.','Electromagnetic waves travel at c = 3.00 × 10⁸ m s⁻¹. Rearrange c = fλ for λ, then change metres into cm.'],
      working:'f = '+fs+' GHz = '+fs+' × 10⁹ Hz<br>c = 3.00 × 10⁸ m s⁻¹<br>λ = ?||c = fλ<br>3.00 × 10⁸ = '+fs+' × 10⁹ × λ<br>λ = [[3.00 × 10⁸|'+fs+' × 10⁹]]<br>λ = '+wm_f(l/100)+' m = '+wm_f(l)+' cm'};}
  const l=calcPick(rnd,[405,450,532,589,633,650]),f=wm_r(3e8/(l*1e-9)),who=calcPick(rnd,['A laser emits light of wavelength','A street lamp gives out yellow light of wavelength','A laser pointer emits light of wavelength']);
  return {q:who+' '+l+' nm. The frequency of the light is',unit:'Hz',answer:f,hints:['Change nm into m: × 10⁻⁹.','Electromagnetic waves travel at c = 3.00 × 10⁸ m s⁻¹. Rearrange c = fλ for f.'],
    working:'λ = '+l+' nm = '+l+' × 10⁻⁹ m<br>c = 3.00 × 10⁸ m s⁻¹<br>f = ?||c = fλ<br>3.00 × 10⁸ = f × '+l+' × 10⁻⁹<br>f = [[3.00 × 10⁸|'+l+' × 10⁻⁹]]<br>f = '+wm_s(f)+' Hz'};};

// T = 1/f and v = λ/T. The first kind goes between the period and the frequency (with ms or kHz); the second counts waves
// in a time (crests per minute) or finds λ = vT.
const pt_q1=rnd=>{if(rnd()<0.5){const P=calcPick(rnd,[['A sound wave has a frequency of',[0.800,1.25,2.50,4.00]],['A dog whistle makes ultrasound of frequency',[25.0,32.0,40.0]],['A smoke alarm beeps with a sound of frequency',[2.50,3.20,4.00]]]),
      f=calcPick(rnd,P[1]),fs=wm_f(f),T=wm_r(1/f);
    return {q:P[0]+' '+fs+' kHz. The period of the sound wave is',unit:'ms',answer:T,
      working:'f = '+fs+' kHz = '+fs+' × 10³ Hz<br>T = ?||T = [[1|f]]<br>T = [[1|'+fs+' × 10³]]<br>T = '+wm_s(T/1e3)+' s = '+wm_f(T)+' ms'};}
  const T=calcPick(rnd,[12.5,16.0,20.0,25.0,40.0]),Ts=T.toFixed(1),f=wm_r(1000/T);
  return {q:'A point on a string carrying a wave takes '+Ts+' ms to make one complete oscillation. The frequency of the wave is',unit:'Hz',answer:f,
    working:'T = '+Ts+' ms = '+Ts+' × 10⁻³ s<br>f = ?||T = [[1|f]]<br>f = [[1|T]]<br>f = [[1|'+Ts+' × 10⁻³]]<br>f = '+wm_f(f)+' Hz'};};
const pt_q2=rnd=>{if(rnd()<0.5){const n=calcPick(rnd,[12,15,18,24,30]),L=calcPick(rnd,[2.40,3.20,4.80,6.00]),Ls=L.toFixed(2),T=wm_r(60/n,4),v=wm_r(L/(60/n)),
      who=calcPick(rnd,['Ana sits on a surfboard and counts '+n+' wave crests passing her in one minute.','A buoy out at sea rises on '+n+' crests in one minute.','A fishing float bobs up on '+n+' crests in one minute.']);
    return {q:who+' The crests are '+Ls+' m apart. The speed of the waves is',unit:'m s⁻¹',answer:v,hints:['The period is the time for one wave: 60 s shared between the crests.','The distance between crests is one wavelength: v = [[λ|T]].'],
      working:''+n+' waves in 60 s<br>λ = '+Ls+' m<br>v = ?||T = [[60|'+n+']]<br>T = '+wm_f(T,4)+' s<br>v = [[λ|T]]<br>v = [['+Ls+'|'+wm_f(T,4)+']]<br>v = '+wm_f(v)+' m s⁻¹'};}
  const v=calcPick(rnd,[3.60,4.50,6.00,8.00]),T=calcPick(rnd,[0.250,0.400,0.500,0.800]),vs=v.toFixed(2),Ts=wm_f(T),L=wm_r(v*T);
  return {q:'A wave travels along a rope at '+vs+' m s⁻¹. Each point on the rope takes '+Ts+' s to make one complete oscillation. The wavelength of the wave is',unit:'m',answer:L,
    working:'v = '+vs+' m s⁻¹<br>T = '+Ts+' s<br>λ = ?||v = [[λ|T]]<br>'+vs+' = [[λ|'+Ts+']]<br>λ = '+vs+' × '+Ts+'<br>λ = '+wm_f(L)+' m'};};

// A wave travelling a distance: speed = distance / time. The first kind is an echo or a flash and a bang; the second is two
// waves from the same source at different speeds (an earthquake), found from the time between their arrivals.
const dt_q1=rnd=>{if(rnd()<0.5){const t=calcPick(rnd,[0.120,0.240,0.360,0.500,0.840]),ts=wm_f(t),d=wm_r(1500*t/2),who=calcPick(rnd,['A ship’s sonar sends a pulse of ultrasound straight down. The echo from the sea bed returns','A deep-sea diving robot sends a pulse of sound down to the sea bed. The echo returns']);
    return {q:who+' '+ts+' s after the pulse was sent. The speed of sound in seawater is 1500 m s⁻¹. The depth of the water is',unit:'m',answer:d,hints:['The pulse goes down to the sea bed and back up again.','Distance = speed × time, then halve it.'],
      working:'t = '+ts+' s (there and back)<br>v = 1500 m s⁻¹<br>depth = ?||v = [[distance|time]]<br>distance = 1500 × '+ts+'<br>distance = '+wm_f(1500*t)+' m<br>depth = [['+wm_f(1500*t)+'|2]]<br>depth = '+wm_f(d)+' m'};}
  const t=calcPick(rnd,[2.50,3.60,4.20,5.50,7.00]),ts=t.toFixed(2),d=wm_r(340*t);
  return {q:'Mei sees a flash of lightning and hears the thunder '+ts+' s later. The speed of sound in air is 340 m s⁻¹, and the light reaches her almost at once. The distance to the lightning is',unit:'m',answer:d,
    working:'t = '+ts+' s<br>v = 340 m s⁻¹<br>d = ?||v = [[d|t]]<br>340 = [[d|'+ts+']]<br>d = 340 × '+ts+'<br>d = '+wm_f(d)+' m'};};
const dt_q2=rnd=>{const vp=calcPick(rnd,[6.00,7.50,8.00]),vs=calcPick(rnd,[3.50,4.00,4.50]),dt=calcPick(rnd,[20.0,30.0,45.0,60.0]),
    a=wm_r(1/vs,4),b=wm_r(1/vp,4),g=wm_r(a-b,4),d=wm_r(dt/g),vps=vp.toFixed(2),vss=vs.toFixed(2),dts=dt.toFixed(1);
  return {q:'An earthquake sends out P waves at '+vps+' km s⁻¹ and S waves at '+vss+' km s⁻¹. At a seismometer, the S waves arrive '+dts+' s after the P waves. The distance from the earthquake to the seismometer is',unit:'km',answer:d,
    hints:['Both waves travel the same distance d. The time each takes is [[d|v]].','The difference between the two times is '+dts+' s: [[d|'+vss+']] − [[d|'+vps+']] = '+dts+'.'],
    working:'v<sub>P</sub> = '+vps+' km s⁻¹<br>v<sub>S</sub> = '+vss+' km s⁻¹<br>Δt = '+dts+' s<br>d = ?||t<sub>S</sub> − t<sub>P</sub> = Δt<br>[[d|'+vss+']] − [[d|'+vps+']] = '+dts+'<br>d × ([[1|'+vss+']] − [[1|'+vps+']]) = '+dts+'<br>d × ('+wm_f(a,4)+' − '+wm_f(b,4)+') = '+dts+'<br>d × '+wm_f(g,4)+' = '+dts+'<br>d = [['+dts+'|'+wm_f(g,4)+']]<br>d = '+wm_f(d)+' km'};};
{
  const NX='';
  $('#panel-calc .acts').insertAdjacentHTML('beforebegin','<p class="consts"><b>Constants:</b> c = 3.00 × 10⁸ m s⁻¹. Other speeds are given in each question.<br>Where an answer has a × 10 box, type the power of ten in it. Give answers to 3 s.f.</p>');
  calcAct('calc','The wave equation',NX,Object.assign([calcFix(fl_q1,1)],{cycle:[fl_q1,fl_q2]}),null,'v = fλ');
  calcAct('calc','Period and frequency',NX,Object.assign([calcFix(pt_q1,3)],{cycle:[pt_q1,pt_q2]}),null,'T = [[1|f]] and v = [[λ|T]]');
  calcAct('calc','How far a wave travels',NX,Object.assign([calcFix(dt_q1,5)],{cycle:[dt_q1,dt_q2]}),null,'speed = [[distance|time]]');
  pairActs('calc',0,1);
}
// Read the two graphs: a sound wave in air, λ = 0.80 m and T = 2.5 ms (A = 3.0 μm), so f = 400 Hz and v = 320 m s⁻¹.
{
  const gx=wGraph({xMin:0,xMax:2.4,yMin:-4,yMax:4,pts:wSin(0,2.4,3,0.8),xTicks:[0,0.4,0.8,1.2,1.6,2.0,2.4],yTicks:[-4,-2,0,2,4],
    xLabel:'distance x / m',yLabel:'displacement / μm',label:'Displacement against distance for a sound wave: a sine curve of amplitude 3 micrometres repeating every 0.8 m'});
  const gt=wGraph({xMin:0,xMax:7.5,yMin:-4,yMax:4,pts:wSin(0,7.5,3,2.5),xTicks:[0,1.0,2.0,3.0,4.0,5.0,6.0,7.0],yTicks:[-4,-2,0,2,4],
    xLabel:'time t / ms',yLabel:'displacement / μm',label:'Displacement against time for one air molecule: a sine curve of amplitude 3 micrometres crossing zero going up at 0, 2.5, 5.0 and 7.5 ms'});
  calcAct('calc','Read the two graphs','A loudspeaker sends a sound wave through the air. The first graph shows the displacement of the air molecules against distance at one instant; the second shows the displacement of one molecule against time.',[
    {q:'The frequency of the sound is',unit:'Hz',answer:400,working:'one cycle takes 2.5 ms (the curve crosses zero going up at 0, 2.5 and 5.0 ms)<br>T = 2.5 ms = 2.5 × 10⁻³ s<br>f = ?||f = [[1|T]]<br>f = [[1|2.5 × 10⁻³]]<br>f = 400 Hz'},
    {q:'The speed of the sound is',unit:'m s⁻¹',answer:320,working:'λ = 0.80 m (the wave repeats every 0.80 m)<br>T = 2.5 × 10⁻³ s<br>v = ?||v = [[λ|T]]<br>v = [[0.80|2.5 × 10⁻³]]<br>v = 320 m s⁻¹'},
    {q:'The time for the sound to travel 48 m is',unit:'s',answer:0.15,working:'v = 320 m s⁻¹<br>d = 48 m<br>t = ?||v = [[d|t]]<br>320 = [[48|t]]<br>t = [[48|320]]<br>t = 0.15 s'}
  ],gx+gt,null,['Read λ off the displacement–distance graph and T off the displacement–time graph: from one point on the curve to the next point doing the same thing.']);
}

/* ================= 4. READ THE GRAPH (MC) ================= */
{
  const G1=wGraph({xMin:0,xMax:1.2,yMin:-2,yMax:2,pts:wSin(0,1.2,1.5,0.4),xTicks:[0,0.2,0.4,0.6,0.8,1.0,1.2],yTicks:[-2,-1,0,1,2],W:400,H:210,
      xLabel:'x / m',yLabel:'y / cm',label:'Displacement against distance along the string: a sine curve repeating every 0.40 m'}),
    G2=wGraph({xMin:0,xMax:50,yMin:-2,yMax:2,pts:wSin(0,50,1.5,20),xTicks:[0,10,20,30,40,50],yTicks:[-2,-1,0,1,2],W:400,H:210,
      xLabel:'t / ms',yLabel:'y / cm',label:'Displacement of one point on the string against time: a sine curve repeating every 20 milliseconds'}),
    G3=wGraph({xMin:0,xMax:1.2,yMin:-3,yMax:3,pts:wSin(0,1.2,2,0.4),xTicks:[0,0.2,0.4,0.6,0.8,1.0,1.2],yTicks:[-3,-2,-1,0,1,2,3],
      xLabel:'time / ms',yLabel:'displacement / μm',label:'Displacement against time for one particle: a sine curve of amplitude 2 micrometres repeating every 0.4 milliseconds'}),
    G4=wGraph({xMin:0,xMax:4.5,yMin:-6,yMax:6,pts:wSin(0,4.5,4,1.5),xTicks:[0,0.5,1.0,1.5,2.0,2.5,3.0,3.5,4.0,4.5],yTicks:[-6,-4,-2,0,2,4,6],
      xLabel:'distance / m',yLabel:'displacement / μm',label:'Displacement against distance for a sound wave: a sine curve repeating every 1.5 m'}),
    G5=wGraph({xMin:0,xMax:3.6,yMin:-8,yMax:8,pts:wSin(0,3.6,6,1.2),xTicks:[0,0.6,1.2,1.8,2.4,3.0,3.6],yTicks:[-8,-6,-4,-2,0,2,4,6,8],
      xLabel:'x / m',yLabel:'y / cm',label:'Displacement against distance along a rope: a sine curve of amplitude 6 cm repeating every 1.2 m'}),
    G6=wGraph({xMin:0,xMax:8,yMin:-3,yMax:3,pts:wSin(0,8,2,4),xTicks:[0,1,2,3,4,5,6,7,8],yTicks:[-3,-2,-1,0,1,2,3],
      xLabel:'equilibrium position x / cm',yLabel:'displacement / mm',label:'Displacement against position for the coils of a spring: a sine curve with points A at 1 cm, B at 2 cm, C at 3 cm and D at 4 cm'},
      [{x:1,y:2,L:'A'},{x:2,y:0,L:'B',dx:10},{x:3,y:-2,L:'C',dy:22},{x:4,y:0,L:'D',dx:-10}]);
  const two=a=>'<span class="qc-two">'+a+'</span>';
  quickCheck('readgraph','Read the graph',[
    {title:'Two graphs, one wave',ctx:'A wave travels along a string. The first graph shows the displacement y of the string against distance x at one instant. The second shows the displacement of one point on the string against time t.',pre:two(G1+G2),
      q:'What is the speed of the wave?',
      options:[{text:'20 m s⁻¹',correct:true},
        {text:'40 m s⁻¹',why:'10 ms is only half a period: from one crest to the next crest takes 20 ms.'},
        {text:'8.0 m s⁻¹',why:'That is λ × T with T in ms. The speed is v = [[λ|T]], with T in seconds.'},
        {text:'0.050 m s⁻¹',why:'That is [[T|λ]], upside down. The speed is v = [[λ|T]].'}],
      explain:'From the first graph λ = 0.40 m; from the second T = 20 ms = 0.020 s. v = [[λ|T]] = [[0.40|0.020]] = 20 m s⁻¹.'},
    {title:'Frequency and amplitude',ctx:'The graph shows the displacement of one particle of a medium against time as a wave passes.',pre:G3,
      q:'What are the frequency and the amplitude of the wave?',
      options:[{text:'2.5 kHz and 2.0 μm',correct:true},
        {text:'2.5 kHz and 4.0 μm',why:'4.0 μm is from the top of a crest to the bottom of a trough. The amplitude is the maximum displacement from the middle: 2.0 μm.'},
        {text:'5.0 kHz and 2.0 μm',why:'The curve crosses zero every 0.2 ms, but that is half a cycle. One complete cycle takes 0.4 ms.'},
        {text:'2.5 Hz and 2.0 μm',why:'The time axis is in ms: T = 0.4 ms = 4 × 10⁻⁴ s, so f = [[1|T]] = 2500 Hz.'}],
      explain:'One cycle takes T = 0.40 ms, so f = [[1|0.40 × 10⁻³]] = 2500 Hz = 2.5 kHz. The maximum displacement from the middle is 2.0 μm.'},
    {title:'A sound in air',ctx:'The graph shows the displacement of the air molecules against distance at one instant, for a sound wave. The speed of sound in the air is 330 m s⁻¹.',pre:G4,
      q:'What is the frequency of the sound?',
      options:[{text:'220 Hz',correct:true},
        {text:'440 Hz',why:'0.75 m is half a wavelength. The wave repeats every 1.5 m.'},
        {text:'110 Hz',why:'3.0 m is two wavelengths. The wave repeats every 1.5 m.'},
        {text:'500 Hz',why:'That is v × λ. Rearrange v = fλ: f = [[v|λ]].'}],
      explain:'The wave repeats every 1.5 m, so λ = 1.5 m. f = [[v|λ]] = [[330|1.5]] = 220 Hz.'},
    {title:'A particle on the rope',ctx:'The graph shows the displacement y of a rope against distance x at one instant, as a transverse wave travels along it. The period of the wave is 0.50 s.',pre:G5,
      q:'What is the average speed of a particle of the rope during one complete oscillation?',
      options:[{text:'0.48 m s⁻¹',correct:true},
        {text:'2.4 m s⁻¹',why:'That is the speed of the wave, [[λ|T]]. A particle is not carried along the rope: it moves up and down about one place.'},
        {text:'0.24 m s⁻¹',why:'In one oscillation the particle goes from the middle up to a crest, down to a trough and back: 4A, not 2A.'},
        {text:'0',why:'Its displacement after one oscillation is zero, but the distance it moves is 4A, and average speed = [[distance|time]].'}],
      explain:'The amplitude is 6.0 cm. In one period a particle moves a distance of 4A = 0.24 m, so its average speed is [[4A|T]] = [[0.24|0.50]] = 0.48 m s⁻¹.'},
    {title:'The fastest coils',ctx:'A longitudinal wave travels along a spring. The graph shows the displacement of the coils against their equilibrium position at one instant. A, B, C and D are four of the coils.',pre:G6,
      q:'Which of these coils are moving fastest at this instant?',
      options:[{text:'B and D',correct:true},
        {text:'A and C',why:'A and C are at their maximum displacement, where a coil is momentarily at rest before it moves back.'},
        {text:'B only',why:'D is also at zero displacement, so it is passing through its equilibrium position too: as fast as B, in the opposite direction.'},
        {text:'A, B, C and D all have the same speed',why:'The wave travels at a constant speed, but each coil oscillates about its own equilibrium position, so its speed keeps changing.'}],
      explain:'Each coil oscillates about its equilibrium position. Its speed is a maximum where its displacement is zero (B and D) and zero where its displacement is a maximum (A and C).'}
  ]);
}

/* ================= 5. WHICH ROW? ================= */
quickCheck('whichrow','Which row is correct?',[
  rowQ({title:'Which way next?',ctx:'The diagram shows a rope at one instant as a transverse wave travels along it. Point P is about to move upwards.',
    pre:wRope([{f:0.125,L:'P'},{f:0.625,L:'Q'}],'A rope carrying a transverse wave, with P on a rising part of the curve just before a crest and Q on a falling part just before a trough'),
    q:'Which row is correct?',cols:['Next motion of Q','Direction the wave travels'],
    rows:[{c:['downwards','to the left'],ok:true},
      {c:['upwards','to the left'],why:'Q copies the point just to its right, which is lower than Q, so Q moves down.'},
      {c:['downwards','to the right'],why:'P is about to rise, so the wave reaches P from the side where the rope is higher: the right. The wave travels to the left.'},
      {c:['upwards','to the right'],why:'Both are the wrong way round. For a wave travelling to the right, P would move down; here P moves up, so the wave travels to the left.'}],
    explain:'Each point copies the motion of the point next to it on the side the wave comes from. P is about to rise and the rope just to its right is higher, so the wave comes from the right: it travels to the left. The rope just to the right of Q is lower, so Q moves downwards.'}),
  rowQ({title:'Sound and X-rays',q:'Which row is correct for ultrasound and for X-rays?',cols:['Ultrasound','X-rays'],
    rows:[{c:['longitudinal, needs a medium','transverse, no medium needed'],ok:true},
      {c:['transverse, needs a medium','transverse, no medium needed'],why:'Ultrasound is sound: the displacement of the particles is parallel to the direction of energy transfer, so it is longitudinal.'},
      {c:['longitudinal, needs a medium','longitudinal, no medium needed'],why:'X-rays are electromagnetic waves: electric and magnetic fields oscillate perpendicular to the direction of energy transfer, so they are transverse.'},
      {c:['longitudinal, no medium needed','transverse, no medium needed'],why:'Sound waves are mechanical: they are vibrations of particles, so they require a medium. Sound cannot travel through a vacuum.'}],
    explain:'Sound (and ultrasound) is a mechanical, longitudinal wave: a variation of pressure, so it requires a medium. X-rays are electromagnetic: transverse, made of electric and magnetic fields, and they can propagate in a vacuum.'}),
  rowQ({title:'An electromagnetic wave',q:'An electromagnetic wave travels in a vacuum along the x direction. Its electric field oscillates along the y direction. Which row is correct?',cols:['Magnetic field oscillates along','Speed in a vacuum'],
    rows:[{c:['the z direction','the same for every frequency'],ok:true},
      {c:['the x direction','the same for every frequency'],why:'x is the direction of travel. Electromagnetic waves are transverse: both fields oscillate perpendicular to the direction of travel.'},
      {c:['the y direction','the same for every frequency'],why:'The magnetic field oscillates at right angles to the electric field, as well as to the direction of travel.'},
      {c:['the z direction','larger for higher frequencies'],why:'Every electromagnetic wave travels at c = 3.00 × 10⁸ m s⁻¹ in a vacuum. A higher frequency just means a shorter wavelength: c = fλ.'}],
    explain:'The electric field, the magnetic field and the direction of travel are all at right angles to each other, so the magnetic field oscillates along z. All electromagnetic waves travel at the same speed c in a vacuum.'}),
  rowQ({title:'Into the water',q:'A sound wave travels from air into water, where the speed of sound is about four times larger. Which row is correct for the sound in the water?',cols:['Frequency','Wavelength'],
    rows:[{c:['unchanged','increases'],ok:true},
      {c:['increases','unchanged'],why:'The frequency is set by the source: each oscillation in the air drives one oscillation in the water, so the frequency is unchanged at the boundary.'},
      {c:['unchanged','decreases'],why:'λ = [[v|f]]: the speed goes up and the frequency stays the same, so the wavelength gets longer.'},
      {c:['decreases','increases'],why:'The frequency does not change when a wave crosses into a new medium. Only the speed and the wavelength change.'}],
    explain:'The frequency is unchanged as the wave crosses the boundary. The speed increases, so the wavelength λ = [[v|f]] increases in the same ratio, about four times.'}),
  rowQ({title:'The air molecules',q:'A loudspeaker sends a sound wave through the air in a room. Which row describes the air molecules as the wave passes?',cols:['Oscillation of the molecules','After many cycles, the molecules'],
    rows:[{c:['parallel to the direction of energy transfer','are back where they started'],ok:true},
      {c:['perpendicular to the direction of energy transfer','are back where they started'],why:'That describes a transverse wave. Sound is longitudinal: the molecules oscillate parallel to the direction of energy transfer.'},
      {c:['parallel to the direction of energy transfer','have moved away from the loudspeaker'],why:'A travelling wave transfers energy without net movement of the medium: each molecule oscillates about a fixed position.'},
      {c:['perpendicular to the direction of energy transfer','have moved away from the loudspeaker'],why:'Both are wrong: sound is longitudinal, and a wave carries energy, not the medium, away from the source.'}],
    explain:'Sound is a longitudinal wave: the molecules oscillate parallel to the direction of energy transfer, making compressions and rarefactions. The wave transfers energy without net movement of the medium.'})
]);

/* ================= 6. RATIOS ================= */
quickCheck('ratio','Ratios',[
  {title:'Half the amplitude',q:'The amplitude of the sound wave reaching a microphone is halved. The intensity of the sound at the microphone was I. What is the new intensity?',
    options:[{text:FR('[[I|4]]'),correct:true},
      {text:FR('[[I|2]]'),why:'The intensity is proportional to the square of the amplitude, I ∝ A², not to A.'},
      {text:FR('[[I|√2]]'),why:'That would be A ∝ I². It is the other way round: I ∝ A².'},
      {text:'4I',why:'A smaller amplitude carries less energy, so the intensity falls.'}],
    explain:'I ∝ A², so halving the amplitude multiplies the intensity by ([[1|2]])² = [[1|4]].'},
  {title:'A building storm',q:'As a storm builds, the intensity of the waves reaching a buoy increases by a factor of 9. By what factor does the amplitude of the waves increase?',
    options:[{text:'3',correct:true},
      {text:'9',why:'That would be I ∝ A. The intensity is proportional to the square of the amplitude.'},
      {text:'81',why:'That is upside down: I ∝ A², so A ∝ √I, and the amplitude goes up by √9.'},
      {text:'4.5',why:'The amplitude and intensity are not linked by a factor of 2: I ∝ A², so A ∝ √I.'}],
    explain:'I ∝ A², so A ∝ √I. The amplitude increases by a factor of √9 = 3.'},
  {title:'Twice as far',q:'A small radio transmitter sends waves out equally in all directions. At a distance d, the amplitude of the waves is A. What is the amplitude at a distance 2d?',
    options:[{text:FR('[[A|2]]'),correct:true},
      {text:FR('[[A|4]]'),why:'That is the intensity: the energy spreads over a sphere of area 4πd², so I falls to a quarter. A ∝ √I, so the amplitude halves.'},
      {text:FR('[[A|√2]]'),why:'The intensity falls as [[1|d²]], not [[1|d]]: twice the distance gives a quarter of the intensity.'},
      {text:'A',why:'The same power is spread over a larger sphere, so the intensity, and the amplitude, fall.'}],
    explain:'The intensity follows the inverse square law, I ∝ [[1|d²]]: at 2d it is [[I|4]]. Since I ∝ A², the amplitude is √([[1|4]]) = [[1|2]] of A.'},
  {title:'Shake it faster',q:'A student makes a wave of wavelength λ along a long spring by moving one end from side to side. She doubles the frequency of her hand, without changing the tension in the spring. What is the new wavelength?',
    options:[{text:FR('[[λ|2]]'),correct:true},
      {text:'2λ',why:'λ = [[v|f]]: a higher frequency with the same speed gives a shorter wavelength.'},
      {text:'λ',why:'The speed stays the same, because the spring sets the speed, so the wavelength must change when the frequency does.'},
      {text:FR('[[λ|4]]'),why:'λ = [[v|f]] has f to the power one: twice the frequency gives half the wavelength.'}],
    explain:'The speed of the wave depends on the spring, not the hand, so v stays the same. λ = [[v|f]], so doubling f halves λ.'},
  {title:'Microwaves and X-rays',q:'A microwave has a wavelength of 3 × 10⁻² m and an X-ray has a wavelength of 3 × 10⁻¹¹ m. What is [[frequency of the X-ray|frequency of the microwave]]?',
    options:[{text:'10⁹',correct:true},
      {text:'10⁻⁹',why:'That is upside down. The X-ray has the shorter wavelength, so the higher frequency.'},
      {text:'1',why:'They have the same speed in a vacuum, c, but not the same frequency: f = [[c|λ]].'},
      {text:'10¹⁸',why:'f = [[c|λ]] has λ to the power one, so the ratio of the frequencies is the ratio of the wavelengths, 10⁹, the other way up.'}],
    explain:'Both travel at c, so f = [[c|λ]] ∝ [[1|λ]]. [[f<sub>X</sub>|f<sub>m</sub>]] = [[λ<sub>m</sub>|λ<sub>X</sub>]] = [[3 × 10⁻²|3 × 10⁻¹¹]] = 10⁹.'}
]);

// The question line is not passed through FR() by quickCheck, so its fractions are drawn here (18u, 22 Dec 2026: they showed as [[a|b]]).
$$('.qc-item .pred-q').forEach(p=>{if(p.innerHTML.includes('[['))p.innerHTML=FR(p.innerHTML);});
