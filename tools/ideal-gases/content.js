/* ================= Ideal Gases (TODO 6k, 13 Dec 2026): IAL 129 to 132 and its IB B.3 twin, in the IAL/IB format =================
   Built by tools/ideal-gases/build.py into ideal-gases-ial.html (LV 'ial') and ideal-gases.html (LV 'ib'). Edit the source, never
   the built pages. Format (tools/handoffs/ial-workouts.md, Alex 6 Dec 2026): a tab per animation (nothing under the frame),
   Calculations (one question on screen per equation, Next question cycles through its kinds), then three multiple-choice tabs.
   Frames: animations/gas-molecules.html three times (?show=gas, ?show=laws with its Questions, ?show=derive). Core practical 14
   (Boyle's law) is a link on the IAL tab row: a workout never frames a practical's animation. The handoff's "log graph for pV" is
   left out: no IAL paper in the index asks for lg p against lg V (spec level, Alex 9 Dec 2026); p against 1/V is in Graph MCQs.
   The IB twin (B.3 is not yet in Alex's IB order, so it is optional in the handoff) is built because gas-molecules.html already has
   its IB level. B.3 has no additional HL content, so there are no HL badges. 6j (Thermal Energy) has the specific and latent heat
   parts of IAL 129 and IB B.1; this page has the ideal-gas parts.
   Which three MC kinds: counted in the IAL Past Paper Index (13 Dec 2026; 50 MCQs on 129 to 132, 35 unreserved): explain and which
   statement 28 (Explain); ratio and scaling 16 (Ratios); pick or read a graph 4 (Graph); which row 2. IB Physics Question Index,
   B.3 MCs (105, 32 reserved): explain 37 (Explain); ratio 23, plus 11 that calculate a value (Ratios); which row 13 (Which Row?,
   with two graph rows); read a graph 8 to 10 and choose an expression 8 (in Which Row? and Ratios).
   Question kinds modelled on (scenario, numbers and wording changed; nothing copied; R = reserved, for the kind only):
   Explain (IAL): 6PH05 Jun 2011 Q1, Jun 2012 Q1, Jun 2013 Q7, WPH05 Jan 2014 Q8, Jan 2018 Q2 (two gases at the same temperature);
   6PH05 Jun 2013R Q10, WPH05 Jan 2014 Q6, Jan 2018 Q1, Jun 2019 Q3 (absolute zero); 6PH05 Jun 2014 Q14(c), WPH05 Jan 2016 Q15(c),
   Jun 2019 Q13(b) (heated at constant volume); WPH05 Oct 2018 Q15(c), 9PH0/02 Jun 2022 Q7 (compressed at constant temperature);
   6PH05 Jan 2012 Q2 (what ⟨c²⟩ means).
   Ratios (IAL): 6PH05 Jun 2010 Q4, Jun 2017 Q4 (r.m.s. speeds of two gases); 6PH05 Jun 2014R Q2 (a temperature in °C); 6PH05
   Jun 2015 Q4, WPH05 Jan 2017 Q7, WPH15 Oct 2020 Q3 R (the kelvin temperature doubles); 9PH0/02 Jun 2018 Q2, WPH15 Jan 2023 Q2 R
   (p, V and T change together); WPH05 Oct 2017 Q3 (masses from r.m.s. speeds).
   Graph (IAL): WPH05 Jan 2019 Q14 (p against 1/V); 6PH05 Jun 2010 Q7, Jun 2014R Q1 (mean kinetic energy against T); 6PH05 Jan
   2013 Q11(b), 9PH0/03 Jun 2019 Q11(b) (extrapolating to absolute zero); 6PH05 Jun 2012 Q14(a), WPH05 Jun 2017 Q15(a) (N from
   pV = NkT, here from the gradient).
   Explain (IB): P1 May 2009 TZ1 Q10, May 2015 TZ1 Q7, Nov 2020 HL Q7 (the assumptions); P2 May 2018 TZ2 Q2(b)(ii), P1 Nov 2016
   Q10 (compressed at constant temperature); P1 May 2011 TZ2 Q9, P2 Nov 2018 Q7(a) (internal energy is kinetic only); P1 Nov 2017
   SL Q9, May 2012 TZ1 Q6 (temperature and mean kinetic energy); P1 May 2010 TZ1 Q13, Nov 2009 Q12, P2 Nov 2022 Q2(b)(i) R (real
   gases).
   Ratios (IB): P1 Nov 2018 HL Q9, May 2013 TZ2 Q9 (speeds from molar masses); P1 May 2019 TZ2 SL Q11 (a temperature in °C); P1
   May 2010 TZ2 Q8, Nov 2007 Q15, May 2014 TZ2 Q11 (p, V and T change together); P1 Nov 2019 SL Q11, May 2021 TZ2 HL Q9 (the amount
   of gas from p, V and T); P1 May 2019 TZ2 SL Q12, Nov 2009 Q10 (molecules from a mass).
   Which Row? (IB): P1 Nov 2019 HL Q9, Nov 2017 SL Q11, Nov 2014 Q8 (when a real gas behaves like an ideal gas); P1 May 2021 TZ1 HL
   Q10 (two gases of different molecular mass); P1 May 2018 TZ2 SL Q12 (a gas on a moving vehicle); P1 May 2008 TZ2 Q17, May 2015
   TZ1 Q8 (the p against T graph); P2 May 2018 TZ2 Q2(b)(ii) (compressed at constant temperature).
   Calculations: IAL 6PH05 Jun 2012 Q14(a), WPH05 Jan 2015 Q12(a), Jun 2017 Q15(a), 9PH0/02 Jun 2022 Q19(a) (N from pV = NkT);
   6PH05 Jun 2011 Q14(b), WPH05 Jan 2014 Q12(a), Oct 2018 Q14(b) (a gas leaks or is pumped in); 6PH05 Jun 2014 Q14(b), WPH05 Oct
   2018 Q14(a)(i), Jan 2018 Q12(a), 9PH0/02 Nov 2021 Q18(b) (two states of a fixed mass); 9PH0/02 Jun 2018 Q11(b), Nov 2021 Q18(d),
   WPH05 Oct 2018 Q15(b), 9PH0/03 Jun 2017 Q12(c)(i) (r.m.s. speed, mean kinetic energy); WPH05 Jun 2015 Q17(a)(ii), Jan 2019
   Q12(b) (internal energy). IB P2 May 2019 TZ2 2(b), Nov 2021 6(d)(ii), May 2021 TZ1 3(a)(i) (speed from the mean kinetic energy);
   P2 May 2018 TZ2 2(a)(iii) (internal energy); P2 Nov 2021 SL Q12, May 2021 TZ1 SL Q12 (pV = nRT with °C).
   Feedback worded from the mark schemes: IAL 6PH05 Jun 2014 Q14(c), WPH05 Jan 2016 Q15(c) ("(average) kinetic energy of molecules
   is greater or molecules move faster", "collision rate with walls of container is greater", "more momentum (exchanged) per
   collision or the rate of change of momentum is greater"); WPH05 Oct 2018 Q15(c) ("since the temperature is unchanged, the (root
   mean square) speed is also unchanged", "the rate of collision of molecules with the walls increases"); 9PH0/02 Jun 2025 Q21(a)
   ("the temperature at which the (mean) molecular kinetic energy is zero"); WPH05 Oct 2018 Q15(a) (½m⟨c²⟩ is the mean kinetic energy
   of a molecule, [[3|2]]NkT the internal energy, the total kinetic energy of the molecules). IB P2 Nov 2024 2(a) R (momentum changes at
   each collision, the walls exert forces on the molecules, by Newton's third law the molecules exert a force on the walls); P2 May
   2021 TZ1 3(a)(ii) (the assumptions); P2 May 2018 TZ2 2(a)(i), 2(b)(ii) (an ideal gas, "molecules collide with the walls less
   frequently", "rate of change of momentum at wall has decreased"); P2 Nov 2022 2(b)(i) R (real gases: intermolecular forces,
   potential energy, molecules take up volume); P2 Nov 2021 2(a) (internal energy, the total random kinetic energy).
   Symbols: IAL k, ⟨c²⟩, c<sub>rms</sub>, pV = NkT; IB k<sub>B</sub>, v̄², v<sub>rms</sub>, pV = nRT = Nk<sub>B</sub>T, p = ⅓ρv̄². */
const LV='%%LV%%',IB=LV==='ib';
const LQ='level='+LV;
const KB=IB?'k<sub>B</sub>':'k',C2=IB?'v̄²':'⟨c²⟩',CR=IB?'v<sub>rms</sub>':'c<sub>rms</sub>',HALF=IB?'½mv̄²':'½m⟨c²⟩',NA='N<sub>A</sub>';
const rowQ=o=>{const n=o.cols.length,row=c=>'<span class="row-opt" style="--nc:'+n+'">'+c.map(x=>'<span>'+FR(x)+'</span>').join('')+'</span>';
  return {title:o.title,ctx:o.ctx,q:FR(o.q),pre:(o.pre||'')+'<div class="row-head" style="--nc:'+n+'" aria-hidden="true">'+o.cols.map(x=>'<span>'+x+'</span>').join('')+'</div>',
    options:o.rows.map(r=>({text:row(r.c),correct:r.ok,why:r.why&&FR(r.why)})),explain:FR(o.explain)};};
// quickCheck passes only the title and the set-up line through FR(), so the question, options and feedback are drawn here.
const fq=qs=>qs.map(q=>Object.assign(q,{q:FR(q.q),explain:q.explain&&FR(q.explain),options:q.options.map(o=>Object.assign(o,{text:FR(o.text),why:o.why&&FR(o.why)}))}));
// Pick the Graph sketches (from tools/damping/content.js): f(u) for u from 0 to 1, drawn 150 wide; skTall() stretches them taller.
const skg=(f,yl,xl,o)=>{o=o||{};const y0=o.mid?41:70,h=o.mid?30:58;let d='';
  for(let i=0;i<=120;i++){const u=i/120,x=18+u*124,y=y0-h*Math.max(o.mid?-1.15:-0.02,Math.min(1.15,f(u)));d+=(i?'L':'M')+x.toFixed(1)+','+y.toFixed(1);}
  return '<svg class="sk" viewBox="0,0,150,82" aria-hidden="true"><path d="M16,4V76M16,'+y0+'H146" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="'+d+'" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><text x="3" y="11" class="sk-t">'+yl+'</text><text x="'+(o.xx||139)+'" y="80" class="sk-t">'+xl+'</text></svg>';};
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
  svg.querySelectorAll('text').forEach(t=>{if(t.hasAttribute('y'))t.setAttribute('y',((+t.getAttribute('y')-8)*k+8).toFixed(1));});
}
const sketchQs=panel=>{const host=document.getElementById('panel-'+panel);if(!host)return;
  const run=()=>$$('.qc-item',host).forEach(b=>{if(b.querySelector('.pred-opt svg')){b.classList.add('qc-sketch');$$('.pred-opt svg.sk',b).forEach(skTall);}});
  run();new MutationObserver(run).observe(host,{childList:true,subtree:true});};

/* ================= 1. MOLECULES AND PRESSURE (frame: gas-molecules.html?show=gas) ================= */
exploreFrameQ('molecules','Molecules and pressure',
  'A cylinder of gas closed by a piston, beside its readings. Choose <b>Nitrogen</b> or <b>Helium</b>, and change the <b>Temperature</b>, the <b>Volume</b> (or drag the piston) and the number of <b>Molecules N</b>. Each time a molecule hits a wall its momentum changes, so the wall exerts a force on it and, by Newton’s third law, it exerts a force on the wall: the pressure is the force on each square metre. Heat the gas and the molecules move faster: they hit the walls more often and each collision has a greater change in momentum, so the rate of change of momentum at the walls, and the pressure, increase. Squeeze it at the same temperature and they hit the walls more often. The readings give the pressure, the mean kinetic energy of a molecule, the r.m.s. speed '+CR+' and the internal energy U, and <b>Show working</b> finds them from '+(IB?'pV = Nk<sub>B</sub>T and E<sub>k</sub> = [[3|2]]k<sub>B</sub>T':'pV = NkT and ½m⟨c²⟩ = [[3|2]]kT')+'. Set both gases to the same temperature: the mean kinetic energy is the same, but the lighter helium atoms move faster. The questions on pressure are in the <b>Gas Laws</b> tab.',
  'animations/gas-molecules.html','show=gas&'+LQ,'Gas molecules animation: a cylinder of gas closed by a piston, with a pressure gauge and a thermometer, beside its readings','gas molecules');

/* ================= 2. THE GAS LAWS (frame: gas-molecules.html?show=laws) ================= */
exploreFrameQ('laws','The gas laws',
  'The same cylinder of gas beside a graph. Choose <b>Boyle: p vs V</b> and drag the piston: at a constant temperature, halving the volume doubles the pressure, so pV stays the same. Choose <b>Pressure law: p vs T</b> and change the temperature: at a constant volume the line goes through the origin, so p is proportional to the kelvin temperature. Choose <b>Absolute zero: p vs θ</b>: with the temperature in °C, the line meets the θ axis at −273 °C, absolute zero, where the molecules would have no kinetic energy and the pressure would be zero. All of these come from '+(IB?'pV = nRT = Nk<sub>B</sub>T':'pV = NkT')+' for a fixed mass of gas. When you are ready, press <b>Questions</b>: predict the new pressure when the volume, the temperature or both change, find a temperature in °C, and choose what must stay the same.',
  'animations/gas-molecules.html','show=laws&'+LQ,'Gas laws animation: a cylinder of gas closed by a piston beside a graph of pressure against volume or temperature','gas laws');

/* ================= 3. THE DERIVATION (frame: gas-molecules.html?show=derive) ================= */
exploreFrameQ('derive',IB?'The kinetic model: from momentum to E<sub>k</sub> = [[3|2]]k<sub>B</sub>T':'Deriving ½m⟨c²⟩ = [[3|2]]kT',
  'A cube of gas of side L, with wall A shaded, beside the derivation. Build it one line at a time: each step asks for the next line, from three choices. Start with one molecule bouncing off wall A: its change in momentum, the time between its collisions with A, and the force it exerts. Add up all N molecules, use '+C2+' because the molecules move in all three directions, and reach '+(IB?'p = ⅓ρv̄² and pV = ⅓Nmv̄². Compare that with pV = Nk<sub>B</sub>T to get ½mv̄² = [[3|2]]k<sub>B</sub>T: the mean kinetic energy of a molecule is proportional to the kelvin temperature.':'pV = ⅓Nm⟨c²⟩. Compare that with pV = NkT: the right-hand sides are equal, so ½m⟨c²⟩ = [[3|2]]kT, and since k is a constant the mean kinetic energy of a molecule is proportional to the kelvin temperature.')+' The last step gives the internal energy, U = [[3|2]]pV. Press <b>Start again</b> and build it without a wrong choice.',
  'animations/gas-molecules.html','show=derive&'+LQ,'Kinetic theory animation: a cube of gas with one wall shaded, beside the derivation of the mean kinetic energy of a molecule, built one line at a time','kinetic theory derivation');

/* ================= 4. CALCULATIONS: every equation, one question on screen, Next question cycles its kinds ================= */
// A number to s significant figures, written out, and in standard form (from tools/stars/content.js).
const st_r=(x,s)=>+(x*(1+1e-12)).toPrecision(s||3);
const st_f=(x,s)=>{s=s||3;const v=st_r(x,s);if(v===0)return '0';const e=Math.floor(Math.log10(Math.abs(v))+1e-9);
  const t=v.toFixed(Math.max(0,s-1-e)),q=t.split('.');if(q[0].length>4)q[0]=q[0].replace(/\B(?=(\d{3})+(?!\d))/g,' ');return q.join('.').replace('-','−');};
const st_s=(x,s)=>{const t=(x*(1+1e-12)).toExponential((s||3)-1).split('e');return t[0].replace('-','−')+' × 10'+String(+t[1]).replace('-','⁻').replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);};
// Written out between 0.001 and 99 999, otherwise in standard form.
const st_n=(x,s)=>{const a=Math.abs(x);return a!==0&&(a>=1e5||a<1e-3)?st_s(x,s):st_f(x,s);};
const KV=1.38e-23,KS='1.38 × 10⁻²³',NAV=6.02e23,NAS='6.02 × 10²³',RV=8.31;
const tC=c=>(c<0?'−'+(-c):String(c))+' °C';                       // a Celsius temperature as given
const tK=c=>'θ = '+tC(c)+'<br>T = '+(c<0?'−'+(-c):c)+' + 273 = '+(c+273)+' K';   // and its kelvin temperature, for the working
const cw=(g,w)=>g.join('<br>')+'||'+w.join('<br>');

// pV = NkT (IAL) or pV = nRT (IB). The first kind finds the number of molecules (IB: the amount in mol); the second is a gas that
// leaks or is pumped in at a constant temperature (IB: the mass of gas from its molar mass, or N from pV = Nk_BT).
const TANKS=[['A car tyre holds','air',2.40e5,0.0250,17],['A diver’s cylinder holds','air',2.00e7,0.0120,22],['A weather balloon holds','helium',1.01e5,3.50,12],
  ['A gas tank on a Mars rover holds','nitrogen',6.50e5,0.0180,-23],['The pressurising tank of a small rocket holds','helium',3.20e6,0.0400,27]];
const tankQ=t=>t[0]+' '+st_n(t[3])+' m³ of '+t[1]+' at a pressure of '+st_s(t[2])+' Pa and a temperature of '+tC(t[4])+'.';
const pv_q1=rnd=>{const t=calcPick(rnd,TANKS),p=t[2],V=t[3],T=t[4]+273;
  if(IB){const n=st_r(p*V/(RV*T));
    return {q:tankQ(t)+' The amount of '+t[1]+' in it is',unit:'mol',answer:n,hints:['Change the temperature into kelvin: T = θ + 273.'],
      working:cw(['p = '+st_s(p)+' Pa','V = '+st_n(V)+' m³',tK(t[4]),'n = ?'],['pV = nRT','n = [[pV|RT]]','n = [['+st_s(p)+' × '+st_n(V)+'|8.31 × '+T+']]','n = '+st_n(n)+' mol'])};}
  const N=st_r(p*V/(KV*T));
  return {q:tankQ(t)+' The number of molecules of '+t[1]+' in it is',unit:'',answer:N,hints:['Change the temperature into kelvin: T = θ + 273.'],
    working:cw(['p = '+st_s(p)+' Pa','V = '+st_n(V)+' m³',tK(t[4]),'k = '+KS+' J K⁻¹','N = ?'],['pV = NkT','N = [[pV|kT]]','N = [['+st_s(p)+' × '+st_n(V)+'|'+KS+' × '+T+']]','N = '+st_s(N)])};};
const LEAK=[
  ['A cylinder of volume 0.0500 m³ holds oxygen at a pressure of 1.50 × 10⁷ Pa. After some of the oxygen has been used, the pressure is 9.00 × 10⁶ Pa. The temperature stays at 20 °C. The number of oxygen molecules used is',0.0500,1.50e7,9.00e6,20],
  ['A bicycle tyre of volume 1.80 × 10⁻³ m³ is pumped up from 1.50 × 10⁵ Pa to 4.20 × 10⁵ Pa. The temperature of the air in it stays at 18 °C. The number of air molecules pumped in is',1.80e-3,1.50e5,4.20e5,18],
  ['The air tank of a spacecraft has a volume of 0.250 m³. It leaks, and the pressure falls from 2.20 × 10⁵ Pa to 1.60 × 10⁵ Pa while the temperature stays at 21 °C. The number of air molecules that have leaked out is',0.250,2.20e5,1.60e5,21],
  ['A football of volume 5.50 × 10⁻³ m³ is pumped up from 1.01 × 10⁵ Pa to 1.80 × 10⁵ Pa. The temperature of the air in it stays at 15 °C. The number of air molecules pumped in is',5.50e-3,1.01e5,1.80e5,15]];
const MASS=[
  ['A party balloon holds 0.0150 m³ of helium (molar mass 4.00 g mol⁻¹) at a pressure of 1.05 × 10⁵ Pa and a temperature of 20 °C. The mass of helium in it is',1.05e5,0.0150,20,4.00],
  ['A diver’s cylinder holds 0.0110 m³ of air (molar mass 29.0 g mol⁻¹) at a pressure of 2.00 × 10⁷ Pa and a temperature of 15 °C. The mass of air in it is',2.00e7,0.0110,15,29.0],
  ['A cartridge that opens a drone’s parachute holds 2.50 × 10⁻⁵ m³ of carbon dioxide (molar mass 44.0 g mol⁻¹) at a pressure of 5.80 × 10⁶ Pa and a temperature of 20 °C. The mass of carbon dioxide in it is',5.80e6,2.50e-5,20,44.0]];
const pv_q2=rnd=>{
  if(IB){
    if(rnd()<0.5){const t=calcPick(rnd,TANKS),p=t[2],V=t[3],T=t[4]+273,N=st_r(p*V/(KV*T));
      return {q:tankQ(t)+' The number of molecules of '+t[1]+' in it is',unit:'',answer:N,hints:['Change the temperature into kelvin, then use pV = Nk<sub>B</sub>T.'],
        working:cw(['p = '+st_s(p)+' Pa','V = '+st_n(V)+' m³',tK(t[4]),'k<sub>B</sub> = '+KS+' J K⁻¹','N = ?'],['pV = Nk<sub>B</sub>T','N = [[pV|k<sub>B</sub>T]]','N = [['+st_s(p)+' × '+st_n(V)+'|'+KS+' × '+T+']]','N = '+st_s(N)])};}
    const t=calcPick(rnd,MASS),p=t[1],V=t[2],T=t[3]+273,n=p*V/(RV*T),M=t[4]*1e-3,m=st_r(n*M);
    return {q:t[0],unit:'kg',answer:m,hints:['First find the amount n in mol from pV = nRT.','Then mass = n × molar mass, with the molar mass in kg mol⁻¹.'],
      working:cw(['p = '+st_s(p)+' Pa','V = '+st_n(V)+' m³',tK(t[3]),'M = '+st_f(t[4],3)+' g mol⁻¹ = '+st_s(M)+' kg mol⁻¹','m = ?'],['pV = nRT','n = [[pV|RT]]','n = [['+st_s(p)+' × '+st_n(V)+'|8.31 × '+T+']]','n = '+st_n(n,4)+' mol','m = nM','m = '+st_n(n,4)+' × '+st_s(M),'m = '+st_n(m)+' kg'])};}
  const t=calcPick(rnd,LEAK),V=t[1],p1=t[2],p2=t[3],T=t[4]+273,up=p2>p1,dp=Math.abs(p2-p1),N=st_r(dp*V/(KV*T)),d=up?'(p₂ − p₁)':'(p₁ − p₂)';
  return {q:t[0],unit:'',answer:N,hints:['With V and T the same, the number of molecules is proportional to the pressure.','ΔN = [[Δp V|kT]], with T in kelvin.'],
    working:cw(['V = '+st_n(V)+' m³','p₁ = '+st_s(p1)+' Pa','p₂ = '+st_s(p2)+' Pa',tK(t[4]),'ΔN = ?'],['pV = NkT','N = [[pV|kT]]','ΔN = [['+d+'V|kT]]','ΔN = [['+(up?'('+st_s(p2)+' − '+st_s(p1)+')':'('+st_s(p1)+' − '+st_s(p2)+')')+' × '+st_n(V)+'|'+KS+' × '+T+']]','ΔN = '+st_s(N)])};};

// A fixed mass of gas: p₁V₁/T₁ = p₂V₂/T₂. The first kind finds the new pressure or volume; the second, the new temperature in °C.
const FM1=[
  {q:'Air in a car engine cylinder is at 1.00 × 10⁵ Pa and 27 °C, with a volume of 5.00 × 10⁻⁴ m³. It is compressed to 3.00 × 10⁻⁵ m³ and its temperature rises to 527 °C. The new pressure of the air is',f:'p',p1:1.00e5,V1:5.00e-4,c1:27,V2:3.00e-5,c2:527,Vu:'m³'},
  {q:'A bubble of air from a deep-sea diver has a volume of 2.00 cm³ at a depth where the pressure is 4.50 × 10⁵ Pa and the temperature is 6 °C. It rises to the surface, where the pressure is 1.01 × 10⁵ Pa and the temperature is 18 °C. Its volume at the surface is',f:'V',p1:4.50e5,V1:2.00,c1:6,p2:1.01e5,c2:18,Vu:'cm³'},
  {q:'A weather balloon holds 4.00 m³ of helium at 1.01 × 10⁵ Pa and 15 °C at ground level. At a height of 10 km the pressure is 2.65 × 10⁴ Pa and the temperature is −50 °C. The volume of the balloon there is',f:'V',p1:1.01e5,V1:4.00,c1:15,p2:2.65e4,c2:-50,Vu:'m³'},
  {q:'A sealed syringe holds 60.0 cm³ of air at 1.01 × 10⁵ Pa and 20 °C. The plunger is pushed in until the volume is 25.0 cm³, and the syringe is put in hot water at 80 °C. The new pressure of the air is',f:'p',p1:1.01e5,V1:60.0,c1:20,V2:25.0,c2:80,Vu:'cm³'}];
const fmGiven=(o,T1,T2)=>['p₁ = '+st_s(o.p1)+' Pa','V₁ = '+st_n(o.V1)+' '+o.Vu,'T₁ = '+(o.c1<0?'−'+(-o.c1):o.c1)+' + 273 = '+T1+' K'];
const fm_q1=rnd=>{const o=calcPick(rnd,FM1),T1=o.c1+273,T2=o.c2+273,g=fmGiven(o,T1,T2),t2='T₂ = '+(o.c2<0?'−'+(-o.c2):o.c2)+' + 273 = '+T2+' K';
  if(o.f==='p'){const p2=st_r(o.p1*o.V1*T2/(T1*o.V2));
    return {q:o.q,unit:'Pa',answer:p2,hints:['Change both temperatures into kelvin.','[[p₁V₁|T₁]] = [[p₂V₂|T₂]]: rearrange for p₂.'],
      working:cw(g.concat(['V₂ = '+st_n(o.V2)+' '+o.Vu,t2,'p₂ = ?']),['[[p₁V₁|T₁]] = [[p₂V₂|T₂]]','p₂ = [[p₁V₁T₂|T₁V₂]]','p₂ = [['+st_s(o.p1)+' × '+st_n(o.V1)+' × '+T2+'|'+T1+' × '+st_n(o.V2)+']]','p₂ = '+st_s(p2)+' Pa'])};}
  const V2=st_r(o.p1*o.V1*T2/(T1*o.p2));
  return {q:o.q,unit:o.Vu,answer:V2,hints:['Change both temperatures into kelvin.','[[p₁V₁|T₁]] = [[p₂V₂|T₂]]: rearrange for V₂.'],
    working:cw(g.concat(['p₂ = '+st_s(o.p2)+' Pa',t2,'V₂ = ?']),['[[p₁V₁|T₁]] = [[p₂V₂|T₂]]','V₂ = [[p₁V₁T₂|T₁p₂]]','V₂ = [['+st_s(o.p1)+' × '+st_n(o.V1)+' × '+T2+'|'+T1+' × '+st_s(o.p2)+']]','V₂ = '+st_n(V2)+' '+o.Vu])};};
const FM2=[
  {q:'An aerosol can holds gas at 3.00 × 10⁵ Pa and 20 °C. It is left in a car in the sun, and the pressure rises to 3.35 × 10⁵ Pa. The volume of the can does not change. The temperature of the gas is now',p1:3.00e5,c1:20,p2:3.35e5,r:1},
  {q:'In a diesel engine, air at 1.00 × 10⁵ Pa and 27 °C is compressed until its volume is 18 times smaller. Its pressure rises to 5.00 × 10⁶ Pa. The temperature of the air is now',p1:1.00e5,c1:27,p2:5.00e6,r:18},
  {q:'A gas cylinder of fixed volume holds gas at 2.00 × 10⁷ Pa and 15 °C. Its safety valve opens when the pressure reaches 3.00 × 10⁷ Pa. The temperature at which the valve opens is',p1:2.00e7,c1:15,p2:3.00e7,r:1},
  {q:'A sealed syringe holds air at 1.01 × 10⁵ Pa and 17 °C. The plunger is pulled out until the volume is 3 times as large, and the syringe is put in hot water. The pressure is now 4.50 × 10⁴ Pa. The temperature of the air is now',p1:1.01e5,c1:17,p2:4.50e4,r:1/3}];
const fm_q2=rnd=>{const o=calcPick(rnd,FM2),T1=o.c1+273,T2=o.p2*T1/(o.p1*o.r),c=st_r(T2-273);
  const vl=o.r===1?'V₁ = V₂':o.r>1?'V₂ = [[V₁|'+o.r+']]':'V₂ = 3V₁',
    sub=o.r===1?['[[p₁|T₁]] = [[p₂|T₂]]','T₂ = [[p₂T₁|p₁]]','T₂ = [['+st_s(o.p2)+' × '+T1+'|'+st_s(o.p1)+']]']
      :['[[p₁V₁|T₁]] = [[p₂V₂|T₂]]','T₂ = [[p₂V₂T₁|p₁V₁]]','T₂ = '+(o.r>1?'[['+st_s(o.p2)+' × '+T1+'|'+st_s(o.p1)+' × '+o.r+']]':'[['+st_s(o.p2)+' × 3 × '+T1+'|'+st_s(o.p1)+']]')];
  return {q:o.q,unit:'°C',answer:c,hints:['Change the starting temperature into kelvin, find the new temperature in kelvin, then subtract 273.'],
    working:cw(['p₁ = '+st_s(o.p1)+' Pa','T₁ = '+o.c1+' + 273 = '+T1+' K','p₂ = '+st_s(o.p2)+' Pa',vl,'θ₂ = ?'],sub.concat(['T₂ = '+st_f(T2,4)+' K','θ₂ = '+st_f(T2,4)+' − 273','θ₂ = '+st_f(c)+' °C']))};};

// ½m⟨c²⟩ = [[3|2]]kT (IB: E̅k = ½mv̄² = [[3|2]]k_B T). The first kind finds the r.m.s. speed from the molar mass (m = M/N_A); the second
// finds the mean kinetic energy of a molecule at a temperature, or the temperature from the r.m.s. speed and the mass of a molecule.
const SPD=[['Helium atoms in a party balloon',4.00,20],['Nitrogen molecules in the air',28.0,27],['Carbon dioxide molecules in the atmosphere of Mars',44.0,-63],
  ['Xenon atoms in the propellant tank of a spacecraft’s ion engine',131,20],['Oxygen molecules in a diver’s cylinder',32.0,12]];
const ke_q1=rnd=>{const s=calcPick(rnd,SPD),M=s[1]*1e-3,T=s[2]+273,m=st_r(M/NAV,4),c2=st_r(3*KV*T/m,4),c=st_r(Math.sqrt(3*KV*T/m));
  const Ms=st_f(s[1],3);
  return {q:s[0]+' are at '+tC(s[2])+'. The molar mass is '+Ms+' g mol⁻¹. The r.m.s. speed of the '+(/atoms/.test(s[0])?'atoms':'molecules')+' is',unit:'m s⁻¹',answer:c,
    hints:['The mass of one molecule is the molar mass in kg mol⁻¹ divided by the Avogadro constant.',HALF+' = [[3|2]]'+KB+'T. Rearrange for '+C2+', then take the square root.'],
    working:cw(['M = '+Ms+' g mol⁻¹ = '+st_s(M)+' kg mol⁻¹',tK(s[2]),CR+' = ?'],['m = [[M|'+NA+']] = [['+st_s(M)+'|'+NAS+']]','m = '+st_s(m,4)+' kg',HALF+' = [[3|2]]'+KB+'T',C2+' = [[3'+KB+'T|m]]',C2+' = [[3 × '+KS+' × '+T+'|'+st_s(m,4)+']]',C2+' = '+st_s(c2,4)+' m² s⁻²',CR+' = √'+C2+' = √('+st_s(c2,4)+')',CR+' = '+st_f(c)+' m s⁻¹'])};};
const KE2=[['the air in a room on a hot day at 35 °C',35],['the helium in a weather balloon high in the atmosphere at −45 °C',-45],['the gas in a Mars rover’s tyre at −40 °C',-40],['the air in a car tyre after a long drive, at 47 °C',47]];
const VT=[['Nitrogen molecules',4.65e-26,490,'in the air at the top of a mountain'],['Helium atoms',6.64e-27,1300,'in a balloon'],['Oxygen molecules',5.31e-26,490,'in the air on a hot day'],['Carbon dioxide molecules',7.31e-26,330,'in the atmosphere of Mars']];
const ke_q2=rnd=>{
  if(rnd()<0.5){const s=calcPick(rnd,KE2),T=s[1]+273,E=st_r(1.5*KV*T);
    return {q:'The mean kinetic energy of a molecule of '+s[0]+' is',unit:'J',answer:E,hints:['Change the temperature into kelvin first.'],
      working:cw([tK(s[1]),(IB?'E̅<sub>k</sub>':HALF)+' = ?'],[(IB?'E̅<sub>k</sub> = ':'')+HALF+' = [[3|2]]'+KB+'T',(IB?'E̅<sub>k</sub>':HALF)+' = [[3|2]] × '+KS+' × '+T,(IB?'E̅<sub>k</sub>':HALF)+' = '+st_s(E)+' J'])};}
  const s=calcPick(rnd,VT),m=s[1],c=s[2],T=st_r(m*c*c/(3*KV));
  return {q:s[0]+' '+s[3]+' have an r.m.s. speed of '+c+' m s⁻¹. The mass of one '+(/atoms/.test(s[0])?'atom':'molecule')+' is '+st_s(m)+' kg. The temperature of the gas is',unit:'K',answer:T,
    hints:[HALF+' = [[3|2]]'+KB+'T. Rearrange for T.','Square the r.m.s. speed to get '+C2+'.'],
    working:cw(['m = '+st_s(m)+' kg',CR+' = '+c+' m s⁻¹','T = ?'],[HALF+' = [[3|2]]'+KB+'T','T = [[m'+C2+'|3'+KB+']]','T = [['+st_s(m)+' × '+c+'²|3 × '+KS+']]','T = '+st_f(T)+' K'])};};

// Internal energy of an ideal gas, the total kinetic energy of its molecules: U = [[3|2]]NkT (IB also [[3|2]]nRT). The first kind finds U;
// the second, the energy to heat a gas in a rigid container (N from pV = NkT first, then ΔU = [[3|2]]NkΔT).
const UE=[['A sealed container holds 2.40 × 10²⁴ helium atoms at 20 °C.',2.40e24,20],['A balloon holds 1.50 × 10²³ neon atoms at 25 °C.',1.50e23,25],['A rigid tank on a space probe holds 8.00 × 10²⁴ argon atoms at −10 °C.',8.00e24,-10]];
const UEn=[['A sealed container holds 3.50 mol of argon at 25 °C.',3.50,25],['A balloon holds 0.400 mol of helium at 18 °C.',0.400,18],['A rigid tank on a space probe holds 12.0 mol of neon at −10 °C.',12.0,-10]];
const ie_q1=rnd=>{
  if(IB&&rnd()<0.5){const s=calcPick(rnd,UEn),T=s[2]+273,U=st_r(1.5*s[1]*RV*T);
    return {q:s[0]+' Treat it as an ideal gas. Its internal energy is',unit:'J',answer:U,hints:['N = nN<sub>A</sub> and k<sub>B</sub>N<sub>A</sub> = R, so U = [[3|2]]Nk<sub>B</sub>T = [[3|2]]nRT.'],
      working:cw(['n = '+st_f(s[1])+' mol',tK(s[2]),'U = ?'],['U = [[3|2]]Nk<sub>B</sub>T = [[3|2]]nRT','U = [[3|2]] × '+st_f(s[1])+' × 8.31 × '+T,'U = '+st_n(U)+' J'])};}
  const s=calcPick(rnd,UE),T=s[2]+273,U=st_r(1.5*s[1]*KV*T);
  return {q:s[0]+' Treat it as an ideal gas. Its internal energy is',unit:'J',answer:U,hints:['The internal energy of an ideal gas is the total kinetic energy of its molecules: N × [[3|2]]'+KB+'T.'],
    working:cw(['N = '+st_s(s[1]),tK(s[2]),KB+' = '+KS+' J K⁻¹','U = ?'],['U = N × [[3|2]]'+KB+'T','U = '+st_s(s[1])+' × [[3|2]] × '+KS+' × '+T,'U = '+st_n(U)+' J'])};};
const UH=[['A rigid tank holds 0.0200 m³ of neon at 1.20 × 10⁵ Pa and 17 °C. It is heated to 77 °C.',1.20e5,0.0200,17,77],
  ['A sealed steel box of volume 2.50 × 10⁻³ m³ holds argon at 1.01 × 10⁵ Pa and 20 °C. It is heated to 120 °C.',1.01e5,2.50e-3,20,120],
  ['A rigid helium tank on a weather satellite has a volume of 0.0800 m³. The helium is at 4.00 × 10⁵ Pa and −30 °C, and the Sun warms it to 10 °C.',4.00e5,0.0800,-30,10]];
const ie_q2=rnd=>{const s=calcPick(rnd,UH),p=s[1],V=s[2],T1=s[3]+273,T2=s[4]+273,N=p*V/(KV*T1),dU=st_r(1.5*N*KV*(T2-T1));
  return {q:s[0]+' Treat the gas as ideal: its internal energy is the total kinetic energy of its atoms. The energy needed to heat it is',unit:'J',answer:dU,
    hints:['First find the number of atoms N from pV = N'+KB+'T, at the starting temperature.','ΔU = N × [[3|2]]'+KB+'ΔT. A change of 1 °C is a change of 1 K.'],
    working:cw(['p = '+st_s(p)+' Pa','V = '+st_n(V)+' m³','T₁ = '+(s[3]<0?'−'+(-s[3]):s[3])+' + 273 = '+T1+' K','ΔT = '+(T2-T1)+' K','ΔU = ?'],['pV = N'+KB+'T','N = [[pV|'+KB+'T]] = [['+st_s(p)+' × '+st_n(V)+'|'+KS+' × '+T1+']]','N = '+st_s(N,4),'ΔU = N × [[3|2]]'+KB+'ΔT','ΔU = '+st_s(N,4)+' × [[3|2]] × '+KS+' × '+(T2-T1),'ΔU = '+st_n(dU)+' J'])};};

// IB: p = ⅓ρv̄². The first kind finds the r.m.s. speed from the pressure and density; the second, the density or the pressure.
const RHO=[['The air at sea level',1.01e5,1.23],['The atmosphere at the surface of Mars',610,0.0200],['The helium in a party balloon',1.05e5,0.172],['The atmosphere at the surface of Titan, a moon of Saturn',1.47e5,5.30]];
const rh_q1=rnd=>{const s=calcPick(rnd,RHO),v2=st_r(3*s[1]/s[2],4),v=st_r(Math.sqrt(3*s[1]/s[2]));
  return {q:s[0]+' has a pressure of '+st_n(s[1])+' Pa and a density of '+st_n(s[2])+' kg m⁻³. Treating it as an ideal gas, the r.m.s. speed of its molecules is',unit:'m s⁻¹',answer:v,
    hints:['p = ⅓ρv̄². Rearrange for v̄², then take the square root.'],
    working:cw(['p = '+st_n(s[1])+' Pa','ρ = '+st_n(s[2])+' kg m⁻³','v<sub>rms</sub> = ?'],['p = [[1|3]]ρv̄²','v̄² = [[3p|ρ]]','v̄² = [[3 × '+st_n(s[1])+'|'+st_n(s[2])+']]','v̄² = '+st_n(v2,4)+' m² s⁻²','v<sub>rms</sub> = √v̄² = √('+st_n(v2,4)+')','v<sub>rms</sub> = '+st_f(v)+' m s⁻¹'])};};
const rh_q2=rnd=>{
  if(rnd()<0.5){const s=calcPick(rnd,[['Nitrogen in a gas cylinder',2.00e5,515],['Helium in a rocket’s pressurising tank',3.20e6,1370],['Air in a car tyre',2.40e5,500]]),rho=st_r(3*s[1]/(s[2]*s[2]));
    return {q:s[0]+' is at a pressure of '+st_s(s[1])+' Pa. The r.m.s. speed of its molecules is '+s[2]+' m s⁻¹. The density of the gas is',unit:'kg m⁻³',answer:rho,
      hints:['p = ⅓ρv̄². Rearrange for ρ.'],
      working:cw(['p = '+st_s(s[1])+' Pa','v<sub>rms</sub> = '+s[2]+' m s⁻¹','ρ = ?'],['p = [[1|3]]ρv̄²','ρ = [[3p|v̄²]]','ρ = [[3 × '+st_s(s[1])+'|'+s[2]+'²]]','ρ = '+st_n(rho)+' kg m⁻³'])};}
  const s=calcPick(rnd,[['The carbon dioxide in a fire extinguisher',3.0,420],['The gas in a sealed jar',1.40,480],['The argon in a light bulb',0.950,430]]),p=st_r(s[1]*s[2]*s[2]/3);
  return {q:s[0]+' has a density of '+st_f(s[1])+' kg m⁻³, and the r.m.s. speed of its molecules is '+s[2]+' m s⁻¹. The pressure of the gas is',unit:'Pa',answer:p,
    working:cw(['ρ = '+st_f(s[1])+' kg m⁻³','v<sub>rms</sub> = '+s[2]+' m s⁻¹','p = ?'],['p = [[1|3]]ρv̄²','p = [[1|3]] × '+st_f(s[1])+' × '+s[2]+'²','p = '+st_n(p)+' Pa'])};};
{
  $('#panel-calc .acts').insertAdjacentHTML('beforebegin','<p class="consts"><b>Constants:</b> '+(IB?'k<sub>B</sub> = '+KS+' J K⁻¹; R = 8.31 J K⁻¹ mol⁻¹; N<sub>A</sub> = '+NAS+' mol⁻¹; T (K) = θ (°C) + 273':'k = '+KS+' J K⁻¹; N<sub>A</sub> = '+NAS+' mol⁻¹; T/K = θ/°C + 273')+'.<br>Where an answer has a × 10 box, type the power of ten in it. Give answers to 3 s.f.</p>');
  calcAct('calc',IB?'The ideal gas law':'The equation of state','',Object.assign([calcFix(pv_q1,1)],{cycle:[pv_q1,pv_q2]}),null,IB?'pV = nRT = Nk<sub>B</sub>T and n = [[N|N<sub>A</sub>]]':'pV = NkT');
  calcAct('calc','A fixed mass of gas','',Object.assign([calcFix(fm_q1,2)],{cycle:[fm_q1,fm_q2]}),null,'[[p₁V₁|T₁]] = [[p₂V₂|T₂]]');
  calcAct('calc','The mean kinetic energy of a molecule','',Object.assign([calcFix(ke_q1,3)],{cycle:[ke_q1,ke_q2]}),null,(IB?'E̅<sub>k</sub> = ':'')+HALF+' = [[3|2]]'+KB+'T');
  calcAct('calc','Internal energy','',Object.assign([calcFix(ie_q1,4)],{cycle:[ie_q1,ie_q2]}),null,IB?'U = [[3|2]]Nk<sub>B</sub>T = [[3|2]]nRT':'U = N × [[3|2]]kT');
  if(IB)calcAct('calc','Pressure and the speed of the molecules','',Object.assign([calcFix(rh_q1,5)],{cycle:[rh_q1,rh_q2]}),null,'p = [[1|3]]ρv̄²');
  pairActs('calc',0,1);pairActs('calc',0,1);   // each pair leaves the next two cards first; IB's fifth card is full width
}

/* ================= 5. EXPLAIN (both levels) ================= */
quickCheck('explain','Which statement is correct?',fq(IB?[
  {title:'The kinetic model',q:'Which is <b>not</b> an assumption of the kinetic model of an ideal gas?',
    options:[{text:'The molecules attract each other weakly at all times.',correct:true},
      {text:'The volume of a molecule is negligible compared with the volume of the gas.',why:'This is an assumption: the molecules are treated as points.'},
      {text:'Collisions between the molecules, and with the walls, are elastic.',why:'This is an assumption: no kinetic energy is lost in a collision.'},
      {text:'There are no intermolecular forces except during collisions.',why:'This is an assumption. It is why an ideal gas has no potential energy, so the option about weak attraction is the one that is not.'}],
    explain:'The kinetic model treats the molecules as points that move at random, with no intermolecular forces except during collisions, which are elastic and last much less time than the time between collisions. A real gas, whose molecules attract each other, does not fit the model.'},
  {title:'Squeezing a gas slowly',ctx:'A gas is compressed slowly, so its temperature stays the same.',q:'Why does its pressure increase?',
    options:[{text:'The mean speed of the molecules is unchanged, but they collide with the walls more frequently, so the rate of change of momentum at the walls increases.',correct:true},
      {text:'The molecules move faster, so each collision with the walls has a greater change in momentum.',why:'The temperature is the same, so the mean kinetic energy, and the mean speed, of the molecules are the same.'},
      {text:'The molecules are pushed closer together, so they repel each other more.',why:'In an ideal gas there are no intermolecular forces except during collisions. The pressure comes from the molecules colliding with the walls.'},
      {text:'More molecules collide with the walls, so the change in momentum in each collision is greater.',why:'The change in momentum in each collision depends on the speed, which is the same. It is the number of collisions each second that increases.'}],
    explain:'At each collision the momentum of a molecule changes, so the wall exerts a force on it and, by Newton’s third law, it exerts a force on the wall. In a smaller volume the molecules travel a shorter distance between collisions with the walls, so they collide with them more frequently. The rate of change of momentum at the walls increases, so the force on each square metre, the pressure, increases.'},
  {title:'Internal energy',q:'Why is the internal energy of an ideal gas only the total kinetic energy of its molecules?',
    options:[{text:'There are no intermolecular forces, so the molecules have no potential energy.',correct:true},
      {text:'The collisions are elastic, so no kinetic energy is lost.',why:'That is true, but it does not explain why there is no potential energy. With no intermolecular forces, the molecules have no potential energy.'},
      {text:'The molecules are always moving.',why:'Moving molecules have kinetic energy, but so do the molecules of a liquid, which also have potential energy. The ideal gas has none because there are no intermolecular forces.'},
      {text:'The temperature of a gas is measured in kelvin.',why:'The kelvin scale makes the mean kinetic energy proportional to T, but it says nothing about potential energy.'}],
    explain:'Internal energy is the total kinetic and potential energy of the molecules. In an ideal gas there are no intermolecular forces except during collisions, so the potential energy is zero, and U = [[3|2]]Nk<sub>B</sub>T is the total random kinetic energy of the molecules.'},
  {title:'Two gases at the same temperature',ctx:'A container holds a mixture of hydrogen and oxygen at the same temperature. An oxygen molecule has 16 times the mass of a hydrogen molecule.',q:'Which statement is correct?',
    options:[{text:'The molecules have the same mean kinetic energy, and the hydrogen molecules have the greater mean speed.',correct:true},
      {text:'The molecules have the same mean speed, so the oxygen molecules have the greater mean kinetic energy.',why:'The temperature is a measure of the mean kinetic energy: E<sub>k</sub> = [[3|2]]k<sub>B</sub>T, the same for both gases.'},
      {text:'The oxygen molecules have the greater mean kinetic energy, because they are more massive.',why:'E<sub>k</sub> = [[3|2]]k<sub>B</sub>T depends only on the temperature, which is the same, so the mean kinetic energy is the same.'},
      {text:'The hydrogen molecules have the greater mean kinetic energy, because they move faster.',why:'They move faster, but they have 16 times less mass: ½mv̄² is the same for both.'}],
    explain:'The mean kinetic energy of a molecule depends only on the temperature: ½mv̄² = [[3|2]]k<sub>B</sub>T. Same temperature, same mean kinetic energy, so the lighter hydrogen molecules have the greater mean speed (4 times the r.m.s. speed of the oxygen).'},
  {title:'A real gas',q:'Why does a real gas not obey the ideal gas law at a very high pressure?',
    options:[{text:'The molecules are close together, so the intermolecular forces and the volume of the molecules are no longer negligible.',correct:true},
      {text:'The molecules move too fast for the gas law to apply.',why:'The speed depends on the temperature, not the pressure. At a high pressure the molecules are close together, so their size and the forces between them matter.'},
      {text:'The number of moles of gas changes at a high pressure.',why:'The amount of gas stays the same when it is compressed. It is the size of the molecules and the forces between them that make the difference.'},
      {text:'The molecules stop colliding with the walls.',why:'The molecules still collide with the walls. Close together, they attract each other and take up a share of the volume, which the ideal gas law ignores.'}],
    explain:'A real gas behaves like an ideal gas at a low pressure (low density) and a high temperature, when the molecules are far apart. At a high pressure the molecules are close together, so the intermolecular forces (and the potential energy) and the volume of the molecules are no longer negligible: a real gas can even be liquefied.'}
]:[
  {title:'Two gases at the same temperature',ctx:'A weather balloon holds helium, and the air around it is mostly nitrogen. The helium and the air are at the same temperature. A nitrogen molecule has 7 times the mass of a helium atom.',q:'Which statement is correct?',
    options:[{text:'The helium atoms and the nitrogen molecules have the same mean kinetic energy, and the helium atoms have the greater r.m.s. speed.',correct:true},
      {text:'They have the same r.m.s. speed, so the nitrogen molecules have the greater mean kinetic energy.',why:'At the same temperature they have the same mean kinetic energy: ½m⟨c²⟩ = [[3|2]]kT. The lighter atoms must move faster.'},
      {text:'The nitrogen molecules have the greater mean kinetic energy, because they have more mass.',why:'½m⟨c²⟩ = [[3|2]]kT depends only on the temperature, which is the same for both.'},
      {text:'The helium atoms have the greater mean kinetic energy, because they move faster.',why:'They move faster, but they have 7 times less mass, so ½m⟨c²⟩ is the same.'}],
    explain:'½m⟨c²⟩ = [[3|2]]kT: at the same temperature the mean kinetic energy of a molecule is the same, whatever the gas. A helium atom has less mass, so it has a greater r.m.s. speed (√7 = 2.6 times that of a nitrogen molecule).'},
  {title:'Absolute zero',q:'Which is the best description of absolute zero?',
    options:[{text:'The temperature at which the mean kinetic energy of the molecules is zero',correct:true},
      {text:'The temperature at which water freezes',why:'That is 0 °C, or 273 K. Absolute zero is 0 K, −273 °C.'},
      {text:'The temperature at which all gases turn into liquids',why:'Gases turn into liquids at many different temperatures, all above absolute zero.'},
      {text:'The temperature at which the molecules stop colliding with each other but keep moving',why:'At absolute zero the molecules would have no kinetic energy at all: they would not move.'}],
    explain:'Absolute zero, 0 K or −273 °C, is the temperature at which the (mean) molecular kinetic energy is zero. It is the lowest temperature possible. The mean kinetic energy of a molecule is proportional to the kelvin temperature, so it is zero at 0 K.'},
  {title:'Heating a gas in a fixed volume',ctx:'The air in a sealed rigid can is heated.',q:'Which explains why its pressure increases?',
    options:[{text:'The molecules move faster, so they collide with the walls more often, and each collision has a greater change in momentum.',correct:true},
      {text:'The molecules expand, so they hit the walls more often.',why:'The molecules themselves do not get bigger. They move faster, so they hit the walls more often and harder.'},
      {text:'The molecules collide with the walls more often, but the change in momentum in each collision is the same.',why:'The molecules move faster, so the change in momentum in each collision is greater too.'},
      {text:'There are more molecules in the can, so more of them hit the walls each second.',why:'The can is sealed, so the number of molecules stays the same. It is their speed that changes.'}],
    explain:'The (average) kinetic energy of the molecules is greater, so they move faster. The collision rate with the walls of the can is greater, and there is more momentum exchanged in each collision, so the rate of change of momentum at the walls is greater. That means a greater force on the walls, and a greater pressure (p = [[F|A]]).'},
  {title:'Squeezing a gas slowly',ctx:'A gas in a cylinder is compressed slowly, so its temperature stays the same.',q:'Which explains why its pressure increases?',
    options:[{text:'The r.m.s. speed of the molecules is the same, but they collide with the walls more often, so the rate of change of momentum at the walls increases.',correct:true},
      {text:'The molecules move faster, so they hit the walls harder.',why:'The temperature is unchanged, so the mean kinetic energy, and the r.m.s. speed, of the molecules are unchanged.'},
      {text:'The change in momentum in each collision with the walls is greater.',why:'The change in momentum in each collision depends on the speed of the molecule, which is unchanged. It is the rate of collisions that increases.'},
      {text:'The molecules are pushed closer together, so they repel each other more.',why:'The pressure comes from collisions with the walls, not from forces between the molecules.'}],
    explain:'Since the temperature is unchanged, the r.m.s. speed of the molecules is unchanged, and so is the change in momentum in each collision. In a smaller volume the molecules travel a shorter distance between collisions with the walls, so the rate of collision with the walls increases. The rate of change of momentum at the walls, and so the force and the pressure (p = [[F|A]]), increase.'},
  {title:'What ⟨c²⟩ means',q:'In the equation ½m⟨c²⟩ = [[3|2]]kT, what is ⟨c²⟩?',
    options:[{text:'The mean of the squares of the speeds of the molecules',correct:true},
      {text:'The square of the mean speed of the molecules',why:'⟨c²⟩ is found by squaring each speed first and then taking the mean. That gives a different answer from squaring the mean speed.'},
      {text:'The square of the speed of the fastest molecule',why:'Every molecule counts: ⟨c²⟩ is the mean of all their squared speeds.'},
      {text:'The mean of the speeds of the molecules',why:'That is the mean speed, in m s⁻¹. ⟨c²⟩ is in m² s⁻²: the mean of the squared speeds.'}],
    explain:'⟨c²⟩ is the mean square speed: square the speed of every molecule, then take the mean. ½m⟨c²⟩ is the mean kinetic energy of a molecule, and the r.m.s. speed is √⟨c²⟩.'}
]));

/* ================= 6. RATIOS (both levels) ================= */
quickCheck('ratio','Ratios',fq(IB?[
  {title:'Two gases',ctx:'A tank holds a mixture of helium (molar mass 4 g mol⁻¹) and neon (molar mass 20 g mol⁻¹) at the same temperature.',q:'What is [[r.m.s. speed of the helium atoms|r.m.s. speed of the neon atoms]]?',
    options:[{text:'2.24',correct:true},
      {text:'5',why:'½mv̄² is the same, so v̄² ∝ [[1|m]] and v<sub>rms</sub> ∝ [[1|√m]]: take the square root, √5 = 2.24.'},
      {text:'0.447',why:'That is [[1|√5]], upside down. The lighter helium atoms move faster.'},
      {text:'1',why:'At the same temperature the mean kinetic energy is the same, not the speed. The lighter atoms move faster.'}],
    explain:'Same temperature, so ½mv̄² = [[3|2]]k<sub>B</sub>T is the same: v<sub>rms</sub> ∝ [[1|√m]]. The ratio is √([[20|4]]) = √5 = 2.24.'},
  {title:'A temperature in °C',q:'The temperature of an ideal gas rises from 27 °C to 327 °C. What is [[new mean kinetic energy of a molecule|old mean kinetic energy of a molecule]]?',
    options:[{text:'2.0',correct:true},
      {text:'12.1',why:'That is [[327|27]], with the temperatures in °C. E<sub>k</sub> = [[3|2]]k<sub>B</sub>T uses kelvin: [[600|300]] = 2.'},
      {text:'1.41',why:'That is how the r.m.s. speed changes, √2. The mean kinetic energy is proportional to T.'},
      {text:'4.0',why:'E<sub>k</sub> is proportional to T, not T²: [[600|300]] = 2.'}],
    explain:'Change to kelvin: 300 K and 600 K. E<sub>k</sub> = [[3|2]]k<sub>B</sub>T ∝ T, so the ratio is [[600|300]] = 2.0.'},
  {title:'Volume and temperature',q:'The volume of a fixed mass of ideal gas is doubled and its kelvin temperature is tripled. What is [[new pressure|old pressure]]?',
    options:[{text:'1.5',correct:true},
      {text:'6',why:'p = [[nRT|V]]: tripling T triples p, but doubling V halves it. [[3|2]] = 1.5.'},
      {text:'0.667',why:'That is [[2|3]], upside down: p ∝ [[T|V]].'},
      {text:'3',why:'Doubling the volume halves the pressure as well: 3 × ½ = 1.5.'}],
    explain:'pV = nRT with n fixed, so p ∝ [[T|V]]. The ratio is [[3|2]] = 1.5.'},
  {title:'Two containers',ctx:'Container X holds an ideal gas at pressure p, volume V and kelvin temperature T. Container Y holds an ideal gas at pressure 2p, volume 3V and kelvin temperature 2T.',q:'What is [[amount of gas in Y|amount of gas in X]]?',
    options:[{text:'3',correct:true},
      {text:'12',why:'The temperature is on the bottom: n = [[pV|RT]], so 2 × 3 ÷ 2 = 3.'},
      {text:'1.33',why:'That is 2 × 2 ÷ 3. The volume goes on top: n = [[pV|RT]].'},
      {text:'0.333',why:'That is the ratio upside down. Y has the greater pressure and volume, so it holds more gas.'}],
    explain:'n = [[pV|RT]]. For Y, n = [[2p × 3V|R × 2T]] = 3 × [[pV|RT]], so Y holds 3 times as much gas.'},
  {title:'Molecules from a mass',ctx:'Sample A is 8 g of helium (molar mass 4 g mol⁻¹). Sample B is 16 g of oxygen (molar mass 32 g mol⁻¹).',q:'What is [[number of atoms in A|number of molecules in B]]?',
    options:[{text:'4',correct:true},
      {text:'0.5',why:'That is the ratio of the masses. The number of particles is n × N<sub>A</sub>, and n = [[mass|molar mass]].'},
      {text:'0.25',why:'That is the ratio upside down: A has 2 mol and B has 0.5 mol.'},
      {text:'8',why:'That is the ratio of the molar masses. A has [[8|4]] = 2 mol and B has [[16|32]] = 0.5 mol.'}],
    explain:'n = [[mass|molar mass]]: A has [[8|4]] = 2 mol and B has [[16|32]] = 0.5 mol. Each mole holds N<sub>A</sub> particles, so the ratio is [[2|0.5]] = 4.'}
]:[
  {title:'Two gases',ctx:'A tank holds a mixture of neon and argon at the same temperature. An argon atom has twice the mass of a neon atom.',q:'What is [[r.m.s. speed of the neon atoms|r.m.s. speed of the argon atoms]]?',
    options:[{text:'1.41',correct:true},
      {text:'2',why:'½m⟨c²⟩ is the same, so ⟨c²⟩ ∝ [[1|m]] and c<sub>rms</sub> ∝ [[1|√m]]: √2 = 1.41.'},
      {text:'0.707',why:'That is [[1|√2]], upside down. The lighter neon atoms move faster.'},
      {text:'1',why:'At the same temperature the mean kinetic energy is the same, not the speed. The lighter atoms move faster.'}],
    explain:'Same temperature, so ½m⟨c²⟩ = [[3|2]]kT is the same for both: ⟨c²⟩ ∝ [[1|m]], so c<sub>rms</sub> ∝ [[1|√m]]. The ratio is √2 = 1.41.'},
  {title:'A temperature in °C',q:'A sealed can of gas is heated from 7 °C to 147 °C. Its volume does not change. What is [[new pressure|old pressure]]?',
    options:[{text:'1.5',correct:true},
      {text:'21',why:'That is [[147|7]], with the temperatures in °C. p is proportional to the kelvin temperature: [[420|280]] = 1.5.'},
      {text:'0.667',why:'That is the ratio upside down. A hotter gas at the same volume has a greater pressure.'},
      {text:'1.22',why:'That is √1.5, how the r.m.s. speed changes. The pressure is proportional to the kelvin temperature.'}],
    explain:'Change to kelvin: 7 + 273 = 280 K and 147 + 273 = 420 K. At a constant volume [[p₁|T₁]] = [[p₂|T₂]], so the ratio is [[420|280]] = 1.5.'},
  {title:'Doubling the temperature',q:'The kelvin temperature of an ideal gas is doubled. By what factor does the r.m.s. speed of its molecules increase?',
    options:[{text:'1.41',correct:true},
      {text:'2',why:'The mean kinetic energy doubles. The kinetic energy goes as c², so the speed goes up by √2.'},
      {text:'4',why:'½m⟨c²⟩ ∝ T, so ⟨c²⟩ doubles and c<sub>rms</sub> = √⟨c²⟩ goes up by √2, not 2².'},
      {text:'1',why:'A hotter gas has faster molecules: ½m⟨c²⟩ = [[3|2]]kT.'}],
    explain:'½m⟨c²⟩ = [[3|2]]kT, so ⟨c²⟩ ∝ T. Doubling T doubles ⟨c²⟩, so c<sub>rms</sub> increases by √2 = 1.41.'},
  {title:'Pressure and volume',q:'The pressure of a fixed mass of ideal gas is tripled and its volume is halved. What is [[new kelvin temperature|old kelvin temperature]]?',
    options:[{text:'1.5',correct:true},
      {text:'6',why:'[[pV|T]] stays the same, so T ∝ pV: 3 × ½ = 1.5, not 3 × 2.'},
      {text:'0.667',why:'That is the ratio upside down: T ∝ pV = 3 × ½.'},
      {text:'1',why:'pV changes from pV to 3p × [[V|2]] = 1.5pV, so T changes too.'}],
    explain:'[[p₁V₁|T₁]] = [[p₂V₂|T₂]], so T ∝ pV. The ratio is 3 × ½ = 1.5.'},
  {title:'Masses from speeds',q:'At the same temperature, the r.m.s. speed of the molecules of gas P is twice that of gas Q. What is [[mass of a molecule of P|mass of a molecule of Q]]?',
    options:[{text:'0.25',correct:true},
      {text:'0.5',why:'½m⟨c²⟩ is the same, so m ∝ [[1|⟨c²⟩]]. Twice the speed is 4 times ⟨c²⟩, so a quarter of the mass.'},
      {text:'4',why:'That is the ratio upside down. The faster molecules must have less mass for the same kinetic energy.'},
      {text:'2',why:'The faster molecules have less mass, and the speed is squared: [[1|2²]] = 0.25.'}],
    explain:'Same temperature, so ½m⟨c²⟩ is the same: m ∝ [[1|⟨c²⟩]]. P has 2² = 4 times ⟨c²⟩, so its molecules have [[1|4]] of the mass.'}
]));

/* ================= 7. GRAPH (IAL) or WHICH ROW? (IB) ================= */
if(!IB){
  // Extrapolating to absolute zero: p = 104 + 0.38θ kPa, measured from 0 to 100 °C, meets the θ axis at −274 °C.
  const azG=(()=>{const D=[[0,104.5],[20,111.2],[40,119.5],[60,126.4],[80,133.9],[100,141.6]];
    const g0=mgraph({xMin:-300,xMax:100,yMin:0,yMax:160,pts:[[0,104],[100,142]],xTicks:[-300,-200,-100,0,100],yTicks:[0,40,80,120,160],W:440,H:260,xLabel:'θ / °C',yLabel:'p / kPa'});
    const dots=D.map(d=>'<circle cx="'+g0.gx(d[0]).toFixed(1)+'" cy="'+g0.gy(d[1]).toFixed(1)+'" r="4" fill="var(--accent)"/>').join('');
    return '<span class="qc-graph">'+mgraph({xMin:-300,xMax:100,yMin:0,yMax:160,pts:[[0,104],[100,142]],dashed:[[-273.7,0],[0,104]],xTicks:[-300,-200,-100,0,100],yTicks:[0,40,80,120,160],W:440,H:260,extra:dots,
      xLabel:'θ / °C',yLabel:'p / kPa',label:'Pressure against temperature in degrees Celsius: measured points from 0 to 100 °C on a straight line from 104 kPa to 142 kPa, with a dashed line extended back to the temperature axis'}).svg.replace(/>-(\d)/g,'>−$1')+'</span>';})();
  // N from the gradient of pV against T: the line passes through (400 K, 12.0 J), so Nk = 0.0300 J K⁻¹ and N = 2.17 × 10²¹.
  const pvG='<span class="qc-graph">'+mgraph({xMin:0,xMax:400,yMin:0,yMax:14,pts:[[0,0],[400,12]],xTicks:[0,100,200,300,400],yTicks:[0,2,4,6,8,10,12,14],W:440,H:260,
      xLabel:'T / K',yLabel:'pV / J',label:'pV against kelvin temperature: a straight line through the origin to 12 joules at 400 kelvin'}).svg+'</span>';
  quickCheck('graph','Pick and read the graph',fq([
    {title:'Boyle’s law',q:'A fixed mass of gas is kept at a constant temperature while its volume is changed. Which graph shows how its pressure p varies with [[1|V]]?',
      options:[{text:skg(u=>0.9*u,'p','1/V',{xx:128}),correct:true},
        {text:skg(u=>0.25+0.68*u,'p','1/V',{xx:128}),why:'p = [[NkT|V]], so p is directly proportional to [[1|V]]: the line goes through the origin.'},
        {text:skg(u=>0.1/(u+0.08),'p','1/V',{xx:128}),why:'That is the shape of p against V. Against [[1|V]] the graph is a straight line through the origin.'},
        {text:skg(()=>0.6,'p','1/V',{xx:128}),why:'The pressure changes when the volume changes: halving V doubles p.'}],
      explain:'pV = NkT with N and T constant, so p = [[NkT|V]]: p is directly proportional to [[1|V]], a straight line passing through the origin. This is the graph of core practical 14.'},
    {title:'Mean kinetic energy',q:'Which graph shows how the mean kinetic energy of the molecules of an ideal gas varies with the kelvin temperature T?',
      options:[{text:skg(u=>0.9*u,'E','T'),correct:true},
        {text:skg(u=>0.9*u*u,'E','T'),why:'½m⟨c²⟩ = [[3|2]]kT: the mean kinetic energy is proportional to T, not T².'},
        {text:skg(u=>0.9*Math.sqrt(u),'E','T'),why:'That is how the r.m.s. speed varies, c<sub>rms</sub> ∝ √T. The kinetic energy is proportional to T.'},
        {text:skg(u=>0.3+0.6*u,'E','T'),why:'At 0 K, absolute zero, the mean kinetic energy is zero, so the line goes through the origin.'}],
      explain:'½m⟨c²⟩ = [[3|2]]kT, and k is a constant, so the mean kinetic energy of a molecule is proportional to the kelvin temperature: a straight line through the origin.'},
    {title:'Finding absolute zero',ctx:'A student heats a fixed volume of air and measures its pressure p at temperatures θ from 0 °C to 100 °C. They extend the line back to the θ axis.',pre:azG,q:'What value do they find for absolute zero?',
      options:[{text:'−274 °C',correct:true},
        {text:'0 °C',why:'That is where the line meets the p axis. Absolute zero is where the pressure would be zero: where the line meets the θ axis.'},
        {text:'−104 °C',why:'104 is the pressure in kPa at 0 °C. Read the temperature where the extended line meets the θ axis.'},
        {text:'−300 °C',why:'That is where the axes cross. The line meets the θ axis before that.'}],
      explain:'Extrapolating the line backwards, the pressure would be zero at about −274 °C. At absolute zero the molecules would have no kinetic energy, so they would not collide with the walls. The accepted value is −273 °C.'},
    {title:'Molecules from a gradient',ctx:'The graph shows pV against the kelvin temperature T for a sample of gas.',pre:pvG,q:'How many molecules are in the sample? (k = 1.38 × 10⁻²³ J K⁻¹)',
      options:[{text:'2.17 × 10²¹',correct:true},
        {text:'0.0300',why:'That is the gradient, [[12.0|400]] = 0.0300 J K⁻¹. pV = NkT, so the gradient is Nk: divide it by k.'},
        {text:'8.70 × 10²³',why:'That is [[12.0|k]], which leaves out T. Use the gradient, [[pV|T]] = Nk.'},
        {text:'1.81 × 10²²',why:'That multiplies the gradient by N<sub>A</sub>. The gradient is Nk, so divide it by k.'}],
      explain:'pV = NkT, so a graph of pV against T is a straight line through the origin with gradient Nk. Gradient = [[12.0|400]] = 0.0300 J K⁻¹, so N = [[0.0300|1.38 × 10⁻²³]] = 2.17 × 10²¹.'}
  ]));
  sketchQs('graph');
}else{
  quickCheck('whichrow','Which row is correct?',[
    rowQ({title:'A real gas',q:'Under which conditions does a real gas behave most like an ideal gas?',cols:['Pressure','Temperature'],
      rows:[{c:['Low','High'],ok:true},
        {c:['High','Low'],why:'At a high pressure and a low temperature the molecules are close together and slow, so the intermolecular forces matter: the gas may even liquefy.'},
        {c:['Low','Low'],why:'At a low temperature the molecules move slowly, so the intermolecular forces matter more.'},
        {c:['High','High'],why:'At a high pressure the molecules are close together, so their volume and the forces between them are not negligible.'}],
      explain:'A real gas behaves like an ideal gas when its molecules are far apart (low pressure, low density) and moving fast (high temperature), so the intermolecular forces and the volume of the molecules are negligible.'}),
    rowQ({title:'Two gases',ctx:'Ideal gases X and Y are at the same temperature. A molecule of X has a greater mass than a molecule of Y.',q:'Which row compares the molecules of X with those of Y?',cols:['Mean kinetic energy','Mean speed'],
      rows:[{c:['The same','X smaller'],ok:true},
        {c:['X greater','The same'],why:'E<sub>k</sub> = [[3|2]]k<sub>B</sub>T depends only on the temperature, so the mean kinetic energy is the same. The more massive molecules move more slowly.'},
        {c:['The same','The same'],why:'For the same ½mv̄², a greater mass means a smaller speed.'},
        {c:['X greater','X smaller'],why:'The mean kinetic energy depends only on the temperature, which is the same.'}],
      explain:'Same temperature, same mean kinetic energy: ½mv̄² = [[3|2]]k<sub>B</sub>T. The molecules of X have the greater mass, so their mean speed is smaller.'}),
    rowQ({title:'Squeezing a gas slowly',ctx:'An ideal gas is compressed slowly, so its temperature stays the same.',q:'Which row is correct?',cols:['Frequency of collisions with the walls','Mean kinetic energy of the molecules'],
      rows:[{c:['Increases','Unchanged'],ok:true},
        {c:['Increases','Increases'],why:'The temperature is the same, so the mean kinetic energy is the same.'},
        {c:['Unchanged','Unchanged'],why:'In a smaller volume the molecules travel a shorter distance between collisions with the walls, so they collide with them more frequently.'},
        {c:['Unchanged','Increases'],why:'The temperature, and so the mean kinetic energy, are the same. It is the frequency of collisions that increases.'}],
      explain:'The mean kinetic energy (and speed) of the molecules is unchanged, because the temperature is unchanged. The molecules collide with the walls more frequently, so the rate of change of momentum at the walls, and the pressure, increase.'}),
    rowQ({title:'Heating a sealed gas',ctx:'An ideal gas in a sealed rigid container is heated from 300 K to 600 K.',q:'Which row gives the factors by which the quantities increase?',cols:['Pressure','r.m.s. speed of the molecules'],
      rows:[{c:['2','√2'],ok:true},
        {c:['2','2'],why:'The mean kinetic energy doubles. ½mv̄² ∝ T, so v<sub>rms</sub> ∝ √T: it goes up by √2.'},
        {c:['4','2'],why:'At a constant volume p ∝ T, so the pressure doubles. The speed goes up by √2.'},
        {c:['√2','√2'],why:'At a constant volume p = [[nRT|V]] ∝ T, so the pressure doubles.'}],
      explain:'The volume and the amount of gas are fixed, so p ∝ T: the pressure doubles. ½mv̄² = [[3|2]]k<sub>B</sub>T, so v̄² doubles and v<sub>rms</sub> increases by √2.'}),
    rowQ({title:'The pressure against temperature graph',ctx:'A graph is drawn of the pressure p against the kelvin temperature T of n moles of an ideal gas kept at a constant volume V.',q:'Which row gives where the line meets the T axis and its gradient?',cols:['Meets the T axis at','Gradient'],
      rows:[{c:['0 K','[[nR|V]]'],ok:true},
        {c:['0 K','[[V|nR]]'],why:'p = [[nR|V]] × T, so the gradient of p against T is [[nR|V]].'},
        {c:['273 K','[[nR|V]]'],why:'273 K is 0 °C. The pressure of an ideal gas is zero at absolute zero, 0 K.'},
        {c:['−273 K','[[nR|V]]'],why:'There is no temperature below 0 K. The line passes through the origin.'}],
      explain:'pV = nRT, so p = [[nR|V]] × T: a straight line through the origin (0 K) with gradient [[nR|V]].'})
  ]);
}

// Saved answers: the engine restores them once every card exists (see the end of page.html).
