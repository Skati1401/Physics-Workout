/* ================= B.5 Current and Circuits: two workouts in the IAL/IB format (TODO 6u, 9 Dec 2026) =================
   Built by tools/circuits-ib/build.py into electric-current-ib.html (PG 'current', part 1) and electric-circuits-ib.html
   (PG 'circuits', part 2). Edit the source, never the built pages.
   Format (tools/handoffs/ial-workouts.md, Alex 6 Dec 2026): a tab per animation (nothing under the frame), Calculations
   (one question on screen per equation, Next question cycles through its kinds), then three multiple-choice tabs.
   B.5 has seven animations, so it is two pages (Alex, 9 Dec 2026). This replaces the 30 Nov 2026 page (6t), whose
   potential-divider calculations (dv_q1, dv_q2) and circuit diagrams (cir) are kept; its Warm Up, sorts, Order, sensor
   and load quick checks, Exam and Sum Up were dropped or moved into the MCQ tabs and the animations' own modes.
   Frames, all level=ib: iv-characteristics (charge-carriers framed until 10 Dec 2026), resistivity (Build), series-parallel (Build),
   circuit-builder (opens on Questions), potential-divider (Build: the sensor design tasks), internal-resistance (Build).
   IB has no prescribed practicals, so no Experiment-mode frames and no practical links.
   Which three MC kinds: counted in the IB Physics Question Index, B.5 MCs (9 Dec 2026). Calculate a value 55 (the
   Calculations tabs); ratio and scaling 30 (Ratios on both pages: resistivity and power on part 1, networks on part 2);
   what happens when 19 + pick the row 7, mostly ammeter and voltmeter readings (Which Row?, part 2); recall and
   definitions 8 + which statement 7 (Explain, both pages); read a graph 9 (part 1: I–V characteristics).
   Question kinds modelled on (scenario, numbers and wording changed; nothing copied; R = reserved, for the kind only):
   Explain 1: P1 HL May 2007 TZ1 Q28, May 2014 TZ2 Q20, P2 HL Nov 2012 QA4(a) (Ohm's law); P2 May 2017 TZ1 Q4(b) (hotter
   metal); P2 May 2017 TZ2 Q5(a)/Q6(a), May 2014 TZ2 Q8 Part 1(a) (conductors and insulators); P2 HL May 2004 TZ1 QB1(b)(i),
   P1A HL May 2026 TZ3 Q15 R (pd as work per unit charge); P2 HL May 2007 TZ1 QB3 Part 1(e)(iii), May 2004 TZ1 QB1(c)(iv)
   (the heating effect; replaced "random motion, no current", P2 HL May 2007 TZ1 QB3 Part 1(c), on 10 Dec 2026).
   Read the Graph: P1 HL Nov 2012 Q21, May 2005 TZ1 Q29 (R = V/I at a point, not the tangent); P1 HL May 2021 TZ1 Q16,
   P2 SL May 2025 TZ1 Q3(d) R (two components in series: pds add); P2 HL May 2006 TZ2 QB3(c) (in parallel: currents add);
   P2 HL Nov 2016 Q8(a), May 2006 TZ2 QB3(b)(i) (which has the greater resistance; equal where the graphs cross).
   Ratio 1: P1 HL Nov 2015 Q19 (stretched wire);
   P1 HL May 2012 TZ2 Q21, May 2013 TZ2 Q20 (same resistance, longer wire); P1A HL May 2026 TZ1 Q16 R (sections of
   different radii in series); P1 HL Nov 2018 Q16, P1A HL May 2026 TZ1 Q17 R (heater power at the same pd).
   Which Row?: P1 HL May 2018 TZ2 Q14 (variable resistor); May 2011 TZ1 Q18, May 2009 TZ1 Q21 (LDR divider); May 2013 TZ1
   Q19, P1A HL May 2026 TZ2 Q16 R (a lamp's filament breaks); May 2014 TZ1 Q22, May 2009 TZ1 Q20 (meters in the wrong
   places); topic-test kind (external resistance on a cell with internal resistance increased).
   Explain 2: P2 HL May 2015 TZ1 Q3(a), May 2018 TZ2 Q4(a), Nov 2014 Q8 Part 1(a) (emf); Nov 2014 Q8 Part 1(b), Nov 2015 Q9
   Part 1(b) (internal resistance); P1 HL May 2009 TZ2 Q21, May 2012 TZ1 Q17 (ideal meters); P2 HL May 2013 TZ1 QB3(c)
   (photovoltaic cells) and the guide's "advantages and disadvantages of different sources"; P2 May 2019 TZ2 Q4(b)(i)
   (a resistor added in parallel).
   Ratio 2: P1 HL Nov 2007 Q27 (series to parallel); P1A HL Nov 2025 TZ3 Q17 R
   (branch currents); P2 HL May 2005 TZ1 QB3 Part 1(a) (power in the load and in the cell); the 6t divider quick check.
   Which expression? (18t, 22 Dec 2026, one in each Ratio tab): part 1 the energy transferred in a wire, in place of "Longer and thinner" (P1
   HL Nov 2011 Q21 V²t/R; Stretched wire and Same resistance keep the scaling); part 2 the current in a cell with two parallel resistors, in
   place of "A parallel pair" (P1 HL May 2013 TZ2 Q19, May 2011 TZ2 Q20; P1A HL May 2026 TZ3 Q16 R).
   Calculations: P1 HL May 2019 TZ1 Q15 (ions moving both ways), May 2017 TZ1 Q17 (electrons per second); P1 SL Nov 2024
   Q19 R, P2 HL May 2018 TZ1 Q4(a) (resistivity); the 75 % efficient motor (index, B.5); P1 HL Nov 2011 Q20, May 2012
   TZ1 Q16 (internal resistance); P2 HL Nov 2015 Q9(d) (a short-circuited cell); networks P1 HL May 2018 TZ2 Q16, Nov
   2013 Q18; dividers P2 HL May 2004 TZ2 QA3(c), P1 SL Nov 2017 Q17, P2 HL Nov 2004 QB2(b).
   Feedback worded from the mark schemes: P2 HL May 2015 TZ1 Q3(a), May 2018 TZ2 Q4(a) ("the work done per unit charge",
   not "the pd across the terminals"), Nov 2014 Q8 ("charge carriers move through the cell and transfer energy to the
   components of the cell"), May 2017 TZ1 Q4(b) ("greater vibration of the lattice ions, increased collisions of
   electrons"; no marks for "the electrons move faster"), May 2017 TZ2 Q6(a) ("metals have many free electrons whereas
   insulators have few or no free charge carriers"), Nov 2020 Q5(a) ("current is not proportional to the potential
   difference"), May 2013 TZ1 QB3(c) ("photovoltaic cells generate emf"), May 2007 TZ1 QB3 Part 1(e)(iii) and May 2004 TZ1
   QB1(c)(iv) ("collide with the lattice ions", "increased vibrations", "a transfer to thermal energy"; "do not allow friction").
   Cells have negligible internal resistance and meters are ideal unless a question says otherwise (IB B.5 guidance). */
const PG='%%PG%%',CUR=PG==='current';
// old tab links (before 9 Dec 2026) open the tab that holds their content now
try{const to=CUR?{carriers:'explain'}[location.hash.slice(1)]:{overview:'series',sensors:'divider',which:'whichrow',design:'builder',loads:'divider',exam:'explain',sumup:'explain'}[location.hash.slice(1)];if(to)history.replaceState(null,'','#'+to);}catch(e){}
const R3=x=>+(+x).toPrecision(3),R4=x=>+(+x).toPrecision(4);
const c3=x=>calcNum(R3(x)),c4=x=>calcNum(R4(x));
const wk=(g,st)=>g.join('<br>')+'||'+st.join('<br>');
const vf=x=>(Number.isInteger(x)&&Math.abs(x)>=10)?String(x):(+x).toFixed(1);   // 12, 9.0, 4.5
const SUP={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
// a number in standard form when it is small or large, sf significant figures
const sci=(x,sf)=>{
  sf=sf||4;if(x===0)return '0';
  let e=Math.floor(Math.log10(Math.abs(x)));
  if(e>=-1&&e<5)return calcNum(+(+x).toPrecision(sf));
  let m=+(x/Math.pow(10,e)).toPrecision(sf);if(Math.abs(m)>=10){m=+(m/10).toPrecision(sf);e++;}
  return calcNum(m)+' × 10'+String(e).split('').map(c=>SUP[c]).join('');
};
// always in standard form, sf significant figures, trailing zeros kept (2.50 × 10⁻³)
const std=(x,sf)=>{const t=(x*(1+1e-12)).toExponential((sf||3)-1).split('e');return t[0]+' × 10'+String(+t[1]).split('').map(c=>SUP[c]).join('');};
const kf=x=>(Number.isInteger(x)&&x<10)?x.toFixed(1):calcNum(x);   // 2.0 kΩ, 4.7 kΩ, 15 kΩ
const kO=k=>calcNum(R4(k*1000));   // kΩ → Ω, written out
const rx=x=>Number.isInteger(x)?String(x):calcNum(x);
const E_='1.60 × 10⁻¹⁹';
const EP='ε';
const rowQ=o=>{const n=o.cols.length,row=c=>'<span class="row-opt" style="--nc:'+n+'">'+c.map(x=>'<span>'+x+'</span>').join('')+'</span>';
  return {title:o.title,ctx:o.ctx,q:FR(o.q),pre:(o.pre||'')+'<div class="row-head" style="--nc:'+n+'" aria-hidden="true">'+o.cols.map(x=>'<span>'+x+'</span>').join('')+'</div>',
    options:o.rows.map(r=>({text:row(r.c),correct:r.ok,why:r.why})),explain:o.explain};};

/* ---- circuit diagrams, drawn as SVG with commas only (FR() spaces out "d d d" number runs) ---- */
const P_=(d,w)=>'<path d="'+d+'" fill="none" stroke="currentColor" stroke-width="'+(w||1.8)+'" stroke-linejoin="round"/>';
const T_=(x,y,t,a,cls)=>'<text x="'+x+'" y="'+y+'" class="'+(cls||'cir-t')+'" text-anchor="'+(a||'start')+'">'+t+'</text>';
const f1=v=>(+v).toFixed(1);
const head_=(x1,y1,x2,y2)=>{const a=Math.atan2(y2-y1,x2-x1),s=7;
  return '<path d="M'+f1(x2)+','+f1(y2)+'L'+f1(x2-s*Math.cos(a-0.45))+','+f1(y2-s*Math.sin(a-0.45))+'L'+f1(x2-s*Math.cos(a+0.45))+','+f1(y2-s*Math.sin(a+0.45))+'Z" fill="currentColor"/>';};
const arr_=(x1,y1,x2,y2)=>P_('M'+x1+','+y1+'L'+x2+','+y2,1.5)+head_(x1,y1,x2,y2);
const box_=(cx,cy,h)=>{h=h||44;return '<rect x="'+(cx-8)+'" y="'+(cy-h/2)+'" width="16" height="'+h+'" fill="var(--panel)" stroke="currentColor" stroke-width="1.8"/>';};
const hbox_=(cx,cy)=>'<rect x="'+(cx-22)+'" y="'+(cy-8)+'" width="44" height="16" fill="var(--panel)" stroke="currentColor" stroke-width="1.8"/>';
// a component standing upright, centred on (cx, cy): R resistor, LDR, TH thermistor, VR variable resistor
function comp_(k,cx,cy){
  let s=box_(cx,cy);
  if(k==='LDR')s+=arr_(cx+34,cy-20,cx+13,cy-8)+arr_(cx+34,cy-3,cx+13,cy+9);
  if(k==='TH')s+=P_('M'+(cx-17)+','+(cy+19)+'L'+(cx-11)+','+(cy+19)+'L'+(cx+11)+','+(cy-19),1.5);
  if(k==='VR')s+=arr_(cx-15,cy+22,cx+15,cy-24);
  return s;
}
const meter_=(cx,cy,l)=>'<circle cx="'+cx+'" cy="'+cy+'" r="13" fill="var(--panel)" stroke="currentColor" stroke-width="1.8"/>'+T_(cx,cy+4.5,l,'middle');
const lamp_=(cx,cy)=>'<circle cx="'+cx+'" cy="'+cy+'" r="12" fill="var(--panel)" stroke="currentColor" stroke-width="1.8"/>'+P_('M'+(cx-8.5)+','+(cy-8.5)+'L'+(cx+8.5)+','+(cy+8.5)+'M'+(cx-8.5)+','+(cy+8.5)+'L'+(cx+8.5)+','+(cy-8.5),1.6);
const dot_=(x,y)=>'<circle cx="'+x+'" cy="'+y+'" r="3" fill="currentColor"/>';
const term_=(x,y)=>'<circle cx="'+x+'" cy="'+y+'" r="3.5" fill="var(--panel)" stroke="currentColor" stroke-width="1.6"/>';
// a cell standing upright at x, joined to wires at y0 (top) and y1 (bottom); the long plate (+) on top
const cellAt_=(x,y0,y1,lab)=>{const m=Math.round((y0+y1)/2);
  return P_('M'+x+','+y0+'L'+x+','+(m-4)+'M'+x+','+(m+4)+'L'+x+','+y1)+P_('M'+(x-15)+','+(m-4)+'L'+(x+15)+','+(m-4))+P_('M'+(x-8)+','+(m+4)+'L'+(x+8)+','+(m+4),4.5)+(lab?T_(x-16,m+4,lab,'end'):'');};
const cell_=(lab)=>cellAt_(60,20,180,lab);
// dx shifts the drawing right, to leave room for the cell's label on the left
const svg_=(w,h,s,alt,cls,dx)=>'<svg class="cir'+(cls?' '+cls:'')+'" viewBox="0,0,'+(w+(dx||0))+','+h+'" role="img" aria-label="'+alt+'">'+(dx?'<g transform="translate('+dx+',0)">'+s+'</g>':s)+'</svg>';
// A divider: cell on the left, o.top above o.bot on the right; across o.bot: a voltmeter ('V'), a lamp, a resistor ('R')
// or output terminals (no o.out). o.amm puts an ammeter in the top wire; o.outLab labels what is across the output.
function cir(o){
  let s=cell_(o.emf)+P_('M60,20L160,20L160,36')+P_('M60,180L160,180L160,164')+P_('M160,80L160,120');
  if(o.amm)s+=meter_(110,20,'A');
  s+=comp_(o.top.k,160,58)+comp_(o.bot.k,160,142)+T_(142,62,o.top.lab,'end')+T_(142,146,o.bot.lab,'end');
  if(o.out){
    s+=P_('M160,100L230,100L230,127')+P_('M160,180L230,180L230,153')+dot_(160,100)+dot_(160,180);
    s+=o.out==='lamp'?lamp_(230,140)+P_('M230,127L230,128M230,152L230,153'):o.out==='R'?box_(230,140,30)+P_('M230,125L230,127M230,153L230,155'):meter_(230,140,'V');
    if(o.outLab)s+=T_(230,197,o.outLab,'middle');
  }else{
    s+=P_('M160,100L222,100M160,180L222,180')+dot_(160,100)+dot_(160,180)+term_(226,100)+term_(226,180)+T_(222,145,'V<tspan dy="3" class="cir-s">out</tspan>','start');
  }
  return svg_(270,o.outLab?202:192,s,o.alt||'Circuit diagram');
}
// R₁ in series with R₂ and R₃ in parallel, across a cell (the values are in the question)
function net_(emf){
  let s=cellAt_(40,24,176,emf)+P_('M40,24L250,24L250,176L40,176')+P_('M175,24L175,176')+dot_(175,24)+dot_(175,176);
  s+=hbox_(105,24)+T_(105,54,'R₁','middle')+box_(175,100)+T_(160,104,'R₂','end')+box_(250,100)+T_(265,104,'R₃','start');
  return svg_(290,190,s,'Circuit diagram: resistor R1 in series with resistors R2 and R3 in parallel, across a cell','',emf?40:0);
}
const NAMES=['Kenji','Priya','Sofia','Arif','Leon','Mei','Rohan','Linh','Erik','Yuki'];
const G=s=>'<span class="qc-graph">'+s+'</span>';
const NX=' Give answers to 3 s.f.';

if(CUR){
/* =====================================================================================================================
   PART 1: CURRENT AND RESISTANCE (electric-current-ib.html)
   ===================================================================================================================== */

/* ================= 1. CHARGE CARRIERS: tab removed (Alex, 10 Dec 2026) =================
   The charge-carriers animation goes beyond B.5 (drift, collisions, thermistor and LDR carriers): it stays on the IB
   animation list for teaching, with clips in the lesson deck. Its spec points (conductors and insulators, the origin
   of resistance, the heating effect) are in Explain MCQs. No IB Paper 1 MC asks them (the index's B.5 MCs on charge
   carriers are all drift speed, excluded as off-spec), so those three are modelled on the Paper 2 parts. */

/* ================= 2. I–V CHARACTERISTICS (frame) ================= */
exploreFrameQ('iv','Ohmic and non-ohmic','Pick a <b>Component</b> and press <b>Play</b>: the pd sweeps from −6 V to +6 V and traces the I–V graph. The <b>Fixed resistor</b> gives a straight line through the origin (ohmic); the <b>Filament lamp</b> curves as the filament heats up, and the <b>Diode</b> conducts one way only. Use <b>Show</b> to compare <b>R = V/I here</b> with the <b>Gradient here</b>: the resistance at a point is [[V|I]], not the gradient. Then try a <b>Build</b> task and put the ammeter and the voltmeter in yourself.',
  'animations/iv-characteristics.html','level=ib','I–V characteristics animation: a resistor, a filament lamp or a diode on the bench, with its current against potential difference graph','I–V characteristics');

/* ================= 3. RESISTIVITY (frame) ================= */
exploreFrameQ('resistivity','Length, area and material','Drag the crocodile clip along the wire: the resistance R rises in proportion to the length L. Then change the <b>Diameter</b>: a thinner wire has a smaller cross-sectional area A and a larger resistance. Change the <b>Material</b> too: ρ = [[RA|L]] is a property of the material, the same for any length or diameter. Then try a <b>Build</b> task.',
  'animations/resistivity.html','level=ib','Resistivity animation: a wire on a metre rule with a crocodile clip, with the resistance against length graph','resistivity');

/* ================= 4. CALCULATIONS ================= */
const CONST1='e = 1.60 × 10⁻¹⁹ C. Where an answer has a × 10 box, type the power of ten in it.';
// I = Δq/Δt. Q1: charge or time; Q2: electrons per second, or positive and negative ions moving opposite ways.
const cu_q1=rnd=>{
  if(rnd()<0.5){const I=calcPick(rnd,[2.5,3.2,4.0,4.5,6.0]),m=calcPick(rnd,[5,8,12,15,20]),t=m*60,Q=R3(I*t),
      c=calcPick(rnd,['A drone’s motor draws a current of '+vf(I)+' A for '+m+' minutes.','A robot vacuum cleaner’s motor has a current of '+vf(I)+' A for '+m+' minutes.','A current of '+vf(I)+' A flows in a heater for '+m+' minutes.']);
    return {q:c+' Calculate the charge that flows.',unit:'C',answer:Q,hints:['Change the time into seconds.','Rearrange I = Δq/Δt for Δq.'],
      working:wk(['I = '+vf(I)+' A','Δt = '+m+' min = '+m+' × 60 = '+t+' s','Δq = ?'],['I = [[Δq|Δt]]',vf(I)+' = [[Δq|'+t+']]','Δq = '+vf(I)+' × '+t,'Δq = '+c3(Q)+' C'])};}
  const Q=calcPick(rnd,[1200,1800,2400,3600,4500]),I=calcPick(rnd,[1.5,2.0,2.5,4.0,5.0]),t=R3(Q/I),
    c=calcPick(rnd,['A charge of '+calcNum(Q)+' C flows through a kettle’s heating element when the current is '+vf(I)+' A.','A Mars rover’s battery delivers a charge of '+calcNum(Q)+' C at a steady current of '+vf(I)+' A.']);
  return {q:c+' Calculate the time taken, in s.',unit:'s',answer:t,hints:['Rearrange I = Δq/Δt for Δt.'],
    working:wk(['Δq = '+calcNum(Q)+' C','I = '+vf(I)+' A','Δt = ?'],['I = [[Δq|Δt]]',vf(I)+' = [['+calcNum(Q)+'|Δt]]','Δt = [['+calcNum(Q)+'|'+vf(I)+']]','Δt = '+c3(t)+' s'])};
};
const cu_q2=rnd=>{
  if(rnd()<0.5){const mA=calcPick(rnd,[2.5,4.0,8.0,12,16,24]),I=mA/1000,N=R3(I/1.6e-19);
    return {q:'The current in a wire is '+vf(mA)+' mA. Calculate the number of electrons that pass a point in the wire each second.',unit:'',answer:N,
      hints:['In 1 s the charge passing is Δq = IΔt.','Each electron carries a charge of 1.60 × 10⁻¹⁹ C: divide the charge by it.'],
      working:wk(['I = '+vf(mA)+' mA = '+sci(I)+' A','Δt = 1.00 s','e = '+E_+' C','N = ?'],['Δq = IΔt','Δq = '+sci(I)+' × 1.00','Δq = '+sci(I)+' C','N = [[Δq|e]]','N = [['+sci(I)+'|'+E_+']]','N = '+std(N,3)])};}
  const a=calcPick(rnd,[1.5,2.0,2.5,3.0]),b=calcPick(rnd,[1.0,2.0,3.5,4.0]),I=R3((a+b)*1e16*1.6e-19*1000);
  return {q:'In a salt solution, '+vf(a)+' × 10¹⁶ sodium ions (charge +e) move towards the negative electrode each second, and '+vf(b)+' × 10¹⁶ chloride ions (charge −e) move the opposite way each second. Calculate the current in the solution, in mA.',unit:'mA',answer:I,
    hints:['Negative charge moving one way is a current in the same direction as positive charge moving the other way, so the two add.','Δq in 1 s = (number of ions) × 1.60 × 10⁻¹⁹ C.'],
    working:wk(['positive ions: '+vf(a)+' × 10¹⁶ s⁻¹','negative ions: '+vf(b)+' × 10¹⁶ s⁻¹','I = ?'],['the two flows add: '+vf(a)+' + '+vf(b)+' = '+vf(a+b)+' × 10¹⁶ ions each second','Δq = '+vf(a+b)+' × 10¹⁶ × '+E_,'Δq = '+std((a+b)*1.6e-3,3)+' C in 1 s','I = [[Δq|Δt]]','I = '+std((a+b)*1.6e-3,3)+' A','I = '+c3(I)+' mA'])};
};
// V = W/q. Q1: energy or charge; Q2: q = It first, or an electron through a pd.
const pd_q1=rnd=>{
  if(rnd()<0.5){const q=calcPick(rnd,[15,24,40,60,120]),V=calcPick(rnd,[1.5,3.0,6.0,9.0,12]),W=R3(q*V);
    return {q:'A charge of '+q+' C passes through a lamp with a pd of '+vf(V)+' V across it. Calculate the energy transferred by the charge.',unit:'J',answer:W,hints:['Rearrange V = [[W|q]] for W.'],
      working:wk(['q = '+q+' C','V = '+vf(V)+' V','W = ?'],['V = [[W|q]]',vf(V)+' = [[W|'+q+']]','W = '+vf(V)+' × '+q,'W = '+c3(W)+' J'])};}
  const W=calcPick(rnd,[360,540,900,1800,2700]),V=calcPick(rnd,[6.0,9.0,12,24]),q=R3(W/V);
  return {q:calcNum(W)+' J of energy is transferred when charge flows through a motor with a pd of '+vf(V)+' V across it. Calculate the charge.',unit:'C',answer:q,hints:['Rearrange V = [[W|q]] for q.'],
    working:wk(['W = '+calcNum(W)+' J','V = '+vf(V)+' V','q = ?'],['V = [[W|q]]',vf(V)+' = [['+calcNum(W)+'|q]]','q = [['+calcNum(W)+'|'+vf(V)+']]','q = '+c3(q)+' C'])};
};
const pd_q2=rnd=>{
  if(rnd()<0.5){const I=calcPick(rnd,[1.2,1.5,2.0,2.5]),V=calcPick(rnd,[12,24,28]),m=calcPick(rnd,[5,10,15]),t=m*60,q=R4(I*t),W=R3(q*V),
      who=calcPick(rnd,['A Mars rover’s battery heater','A deep-sea diver’s suit heater','A drone’s camera heater']);
    return {q:who+' has a current of '+vf(I)+' A and a pd of '+V+' V across it. Calculate the energy it transfers in '+m+' minutes.',unit:'J',answer:W,
      hints:['First find the charge that flows: Δq = IΔt, with the time in seconds.','Then W = qV.'],
      working:wk(['I = '+vf(I)+' A','V = '+V+' V','Δt = '+m+' × 60 = '+t+' s','W = ?'],['Δq = IΔt','Δq = '+vf(I)+' × '+t,'Δq = '+calcNum(q)+' C','V = [[W|q]]','W = qV','W = '+calcNum(q)+' × '+V,'W = '+sci(W,3)+' J'])};}
  const kV=calcPick(rnd,[0.50,1.5,2.0,2.5,5.0]),V=kV*1000,W=R3(1.6e-19*V);
  return {q:'An electron is accelerated from rest through a pd of '+(kV<1?kV.toFixed(2):vf(kV))+' kV. Calculate the work done on it by the electric field, in J.',unit:'J',answer:W,
    hints:['The charge of an electron has size 1.60 × 10⁻¹⁹ C.','W = qV, with V in volts.'],
    working:wk(['q = '+E_+' C','V = '+(kV<1?kV.toFixed(2):vf(kV))+' kV = '+calcNum(V)+' V','W = ?'],['V = [[W|q]]','W = qV','W = '+E_+' × '+calcNum(V),'W = '+std(W,3)+' J'])};
};
// R = V/I. Q1: current or pd (mA and kΩ); Q2: the current from Δq/Δt first.
const r_q1=rnd=>{
  if(rnd()<0.5){const R=calcPick(rnd,[22,47,68,100,150,220]),V=calcPick(rnd,[3.0,4.5,6.0,9.0,12]),I=R3(V/R*1000);
    return {q:'A '+R+' Ω resistor has a pd of '+vf(V)+' V across it. Calculate the current in it, in mA.',unit:'mA',answer:I,hints:['Rearrange R = [[V|I]] for I, then change A into mA.'],
      working:wk(['R = '+R+' Ω','V = '+vf(V)+' V','I = ?'],['R = [[V|I]]',R+' = [['+vf(V)+'|I]]','I = [['+vf(V)+'|'+R+']]','I = '+sci(V/R,3)+' A','I = '+c3(I)+' mA'])};}
  const k=calcPick(rnd,[1.5,2.2,3.3,4.7,10]),mA=calcPick(rnd,[0.80,1.2,1.5,2.5]),V=R3(k*mA);
  return {q:'The current in a '+kf(k)+' kΩ resistor is '+(mA<1?mA.toFixed(2):vf(mA))+' mA. Calculate the pd across it.',unit:'V',answer:V,hints:['Change kΩ into Ω and mA into A.','Rearrange R = [[V|I]] for V.'],
    working:wk(['R = '+kf(k)+' kΩ = '+kO(k)+' Ω','I = '+(mA<1?mA.toFixed(2):vf(mA))+' mA = '+sci(mA/1000)+' A','V = ?'],['R = [[V|I]]','V = IR','V = '+sci(mA/1000)+' × '+kO(k),'V = '+c3(V)+' V'])};
};
const r_q2=rnd=>{
  const Q=calcPick(rnd,[18,24,36,45,60]),t=calcPick(rnd,[30,60,90,120]),V=calcPick(rnd,[4.5,6.0,9.0,12]),I=R4(Q/t),R=R3(V/I);
  return {q:'A charge of '+Q+' C passes through a component in '+t+' s. The pd across it is '+vf(V)+' V. Calculate its resistance.',unit:'Ω',answer:R,
    hints:['First find the current: I = [[Δq|Δt]].','Then R = [[V|I]].'],
    working:wk(['Δq = '+Q+' C','Δt = '+t+' s','V = '+vf(V)+' V','R = ?'],['I = [[Δq|Δt]]','I = [['+Q+'|'+t+']]','I = '+calcNum(I)+' A','R = [[V|I]]','R = [['+vf(V)+'|'+calcNum(I)+']]','R = '+c3(R)+' Ω'])};
};
// ρ = RA/L. Q1: the resistivity from a wire's resistance, length and diameter; Q2: a length or a resistance from ρ.
const RHO=[['constantan',4.9e-7],['nichrome',1.1e-6],['manganin',4.4e-7]];
const rho_q1=rnd=>{
  const m=calcPick(rnd,RHO),d=calcPick(rnd,[0.20,0.25,0.32,0.40,0.50]),L=calcPick(rnd,[0.50,0.80,1.00,1.50]),A=R4(Math.PI*Math.pow(d/2*1e-3,2)),
    R=R3(m[1]*L/A),rho=R3(R*A/L),ds=d.toFixed(2),Ls=L.toFixed(2);
  return {q:'A '+m[0]+' wire of length '+Ls+' m and diameter '+ds+' mm has a resistance of '+calcNum(R)+' Ω. Calculate the resistivity of '+m[0]+'.',unit:'Ω m',answer:rho,
    hints:['The cross-sectional area is A = πr², with the radius r = [[d|2]] in metres.','ρ = [[RA|L]].'],
    working:wk(['L = '+Ls+' m','d = '+ds+' mm = '+std(d*1e-3,3)+' m','R = '+calcNum(R)+' Ω','ρ = ?'],['r = [[d|2]] = '+std(d/2*1e-3,3)+' m','A = πr²','A = π × ('+std(d/2*1e-3,3)+')²','A = '+std(A,4)+' m²','ρ = [[RA|L]]','ρ = [['+calcNum(R)+' × '+std(A,4)+'|'+Ls+']]','ρ = '+std(rho,3)+' Ω m'])};
};
const rho_q2=rnd=>{
  if(rnd()<0.5){const A=calcPick(rnd,[0.050,0.080,0.10,0.20]),R=calcPick(rnd,[5.0,8.0,12,20]),L=R3(R*A/1.1),As=A<0.1?A.toFixed(3):A.toFixed(2);
    return {q:'A heating element is made from nichrome wire of resistivity 1.1 × 10⁻⁶ Ω m and cross-sectional area '+As+' mm². Calculate the length of wire needed for a resistance of '+vf(R)+' Ω.',unit:'m',answer:L,
      hints:['1 mm² = 10⁻⁶ m².','Rearrange ρ = [[RA|L]] for L.'],
      working:wk(['ρ = 1.1 × 10⁻⁶ Ω m','A = '+As+' mm² = '+std(A*1e-6,2)+' m²','R = '+vf(R)+' Ω','L = ?'],['ρ = [[RA|L]]','L = [[RA|ρ]]','L = [['+vf(R)+' × '+std(A*1e-6,2)+'|1.1 × 10⁻⁶]]','L = '+c3(L)+' m'])};}
  const km=calcPick(rnd,[2.0,5.0,8.0,12]),A=calcPick(rnd,[1.5,2.5,4.0,6.0]),R=R3(1.7e-8*km*1000/(A*1e-6));
  return {q:'A copper cable is '+vf(km)+' km long and has a cross-sectional area of '+vf(A)+' mm². The resistivity of copper is 1.7 × 10⁻⁸ Ω m. Calculate the resistance of the cable.',unit:'Ω',answer:R,
    hints:['Change km into m and mm² into m² (1 mm² = 10⁻⁶ m²).','Rearrange ρ = [[RA|L]] for R.'],
    working:wk(['ρ = 1.7 × 10⁻⁸ Ω m','L = '+vf(km)+' km = '+calcNum(km*1000)+' m','A = '+vf(A)+' mm² = '+std(A*1e-6,2)+' m²','R = ?'],['ρ = [[RA|L]]','R = [[ρL|A]]','R = [[1.7 × 10⁻⁸ × '+calcNum(km*1000)+'|'+std(A*1e-6,2)+']]','R = '+c3(R)+' Ω'])};
};
// P = IV = I²R = V²/R. Q1: a resistance or a current; Q2: efficiency, or energy in a time.
const pw_q1=rnd=>{
  if(rnd()<0.5){const P=calcPick(rnd,[36,48,72,96,120]),R=R3(144/P);
    return {q:'A car’s rear-window heater dissipates '+P+' W when the pd across it is 12 V. Calculate its resistance.',unit:'Ω',answer:R,hints:['You know P and V: rearrange for R.'],
      working:wk(['P = '+P+' W','V = 12 V','R = ?'],['P = [[V²|R]]',P+' = [[12²|R]]','R = [[144|'+P+']]','R = '+c3(R)+' Ω'])};}
  const R=calcPick(rnd,[4.0,8.0,10,22,47]),P=calcPick(rnd,[0.50,2.0,5.0,12,18]),I2=R4(P/R),I=R3(Math.sqrt(P/R));
  return {q:'A '+vf(R)+' Ω resistor dissipates '+(P<1?P.toFixed(2):vf(P))+' W. Calculate the current in it.',unit:'A',answer:I,hints:['You know P and R: rearrange for I.'],
    working:wk(['R = '+vf(R)+' Ω','P = '+(P<1?P.toFixed(2):vf(P))+' W','I = ?'],['P = I²R',(P<1?P.toFixed(2):vf(P))+' = I² × '+vf(R),'I² = [['+(P<1?P.toFixed(2):vf(P))+'|'+vf(R)+']]','I² = '+calcNum(I2),'I = √'+calcNum(I2),'I = '+c3(I)+' A'])};
};
const pw_q2=rnd=>{
  if(rnd()<0.5){const Po=calcPick(rnd,[60,90,120,180]),eff=calcPick(rnd,[0.60,0.75,0.80]),V=calcPick(rnd,[12,20,24]),Pin=R4(Po/eff),I=R3(Pin/V),es=Math.round(eff*100);
    return {q:'A robot’s motor is '+es+' % efficient. It gives '+Po+' W of useful mechanical power from a '+V+' V supply. Calculate the current in the motor.',unit:'A',answer:I,
      hints:['The input power is more than the useful output: efficiency = [[useful power out|power in]].','Then find the input power from I and V.'],
      working:wk(['useful power = '+Po+' W','efficiency = '+es+' % = '+eff.toFixed(2),'V = '+V+' V','I = ?'],['efficiency = [[useful power out|power in]]',eff.toFixed(2)+' = [['+Po+'|P<sub>in</sub>]]','P<sub>in</sub> = [['+Po+'|'+eff.toFixed(2)+']]','P<sub>in</sub> = '+calcNum(Pin)+' W','P = IV',calcNum(Pin)+' = I × '+V,'I = [['+calcNum(Pin)+'|'+V+']]','I = '+c3(I)+' A'])};}
  const R=calcPick(rnd,[12,18,24,30]),I=calcPick(rnd,[1.5,2.0,2.5,4.0]),m=calcPick(rnd,[2,5,10]),P=R4(I*I*R),t=m*60,E=R3(P*t);
  return {q:'A heater of resistance '+R+' Ω has a current of '+vf(I)+' A. Calculate the energy it transfers in '+m+' minutes.',unit:'J',answer:E,
    hints:['First find the power from I and R.','Energy = power × time, with the time in seconds.'],
    working:wk(['R = '+R+' Ω','I = '+vf(I)+' A','t = '+m+' × 60 = '+t+' s','E = ?'],['P = I²R','P = '+vf(I)+'² × '+R,'P = '+calcNum(P)+' W','E = Pt','E = '+calcNum(P)+' × '+t,'E = '+sci(E,3)+' J'])};
};
if(CUR)$('#panel-calc .acts').insertAdjacentHTML('beforebegin','<p class="consts"><b>Constants:</b> e = 1.60 × 10⁻¹⁹ C.<br>Where an answer has a × 10 box, type the power of ten in it. Give answers to 3 s.f.</p>');
calcAct('calc','Current','',Object.assign([calcFix(cu_q1,1)],{cycle:[cu_q1,cu_q2]}),null,'I = [[Δq|Δt]]');
calcAct('calc','Potential difference','',Object.assign([calcFix(pd_q1,3)],{cycle:[pd_q1,pd_q2]}),null,'V = [[W|q]]');
calcAct('calc','Resistance','',Object.assign([calcFix(r_q1,5)],{cycle:[r_q1,r_q2]}),null,'R = [[V|I]]',['Ohm’s law: R is constant for an ohmic conductor at constant temperature.']);
calcAct('calc','Resistivity','',Object.assign([calcFix(rho_q1,7)],{cycle:[rho_q1,rho_q2]}),null,'ρ = [[RA|L]]');
calcAct('calc','Power','',Object.assign([calcFix(pw_q1,9)],{cycle:[pw_q1,pw_q2]}),null,'P = IV = I²R = [[V²|R]]',['Pick the form of the equation that uses the quantities you know.']);
pairActs('calc',0,1);pairActs('calc',0,1);   // each pair leaves the next two cards first

/* ================= 5. EXPLAIN (MC: definitions and statements) ================= */
quickCheck('explain','Which statement?',[
  {title:'Ohm’s law',q:'Which statement is Ohm’s law?',
    options:[{text:'The current in a conductor is proportional to the potential difference across it, provided the temperature is constant',correct:true},
      {text:'The resistance of a conductor is the potential difference across it divided by the current in it',why:'That defines resistance, R = [[V|I]], for any component, ohmic or not. Ohm’s law says R stays constant.'},
      {text:'The current in any conductor is proportional to the potential difference across it',why:'Not for any conductor: a filament lamp or a diode does not obey Ohm’s law, and even a metal only does so at constant temperature.'},
      {text:'The resistance of a metal conductor increases as its temperature increases',why:'That is true of metals, but it is why Ohm’s law needs the condition of constant temperature. It is not the law.'}],
    explain:'Ohm’s law: the current is proportional to the potential difference, so V/I (the resistance) is constant, at constant temperature. A component that obeys it is ohmic: its I–V graph is a straight line through the origin.'},
  {title:'A hotter wire',q:'Why does the resistance of a metal wire increase when its temperature rises?',
    options:[{text:'The lattice ions vibrate more, so the free electrons collide with them more often',correct:true},
      {text:'The free electrons move faster, so they collide with the ions harder',why:'Marks are not given for this: the drift of the electrons along the wire gets slower, not faster, as the collisions increase.'},
      {text:'There are fewer free electrons in a hot metal',why:'In a metal the number of free electrons stays about the same. It is a thermistor whose number of charge carriers changes, and it increases when hotter.'},
      {text:'The wire expands, so it becomes longer',why:'The expansion is tiny. The rise in resistance comes from the greater vibration of the lattice.'}],
    explain:'As the temperature increases there is greater vibration of the lattice ions, so there are increased collisions of the electrons with them. The drift velocity decreases, so for the same pd the current is smaller and R = [[V|I]] increases.'},
  {title:'Conductors and insulators',q:'The copper core of a cable conducts but its plastic insulation does not. Which statement explains this?',
    options:[{text:'Copper has many free electrons that can move through it; the plastic has very few mobile charge carriers',correct:true},
      {text:'Copper atoms have more electrons than the atoms in the plastic',why:'It is not the number of electrons in each atom, but whether any are free to move: in the plastic almost all the electrons are held in their atoms.'},
      {text:'The charge carriers in copper are positive ions, which are free to move',why:'In a metal the ions stay in the lattice. The charge carriers are the free (conduction) electrons.'},
      {text:'The plastic has no electrons, so no charge can flow',why:'The plastic has plenty of electrons, but they are bound to their atoms, so they are not mobile charge carriers.'}],
    explain:'When a pd is applied, the electric field acts to accelerate any free electrons. Metals have many free electrons whereas insulators have few or no free charge carriers, so almost no current flows in an insulator.'},
  {title:'One volt',q:'What is meant by a potential difference of 1 V between two points in a circuit?',
    options:[{text:'1 J of work is done for each coulomb of charge that moves between the two points',correct:true},
      {text:'1 J of energy is transferred each second between the two points',why:'1 J each second is a power of 1 W. The volt is a joule per coulomb, not per second.'},
      {text:'1 C of charge passes between the two points each second',why:'That is a current of 1 A: the coulomb per second.'},
      {text:'Each electron moving between the two points gains or loses 1 J',why:'An electron’s charge is only 1.60 × 10⁻¹⁹ C, so it transfers 1.60 × 10⁻¹⁹ J (1 eV) through 1 V. The joule is per coulomb.'}],
    explain:'The pd is the work done per unit charge on moving a positive charge between the two points: V = [[W|q]], so 1 V = 1 J C⁻¹.'},
  {title:'A current heats a wire',q:'Why does the temperature of a metal wire rise when there is a current in it?',
    options:[{text:'The electrons gain kinetic energy from the electric field and lose it in collisions with the lattice ions, which vibrate more',correct:true},
      {text:'Friction between the electrons and the wire produces thermal energy',why:'Marks are not given for friction. The energy is passed on in collisions of the electrons with the lattice ions.'},
      {text:'The electrons are used up as they pass through the wire, releasing their energy',why:'No electrons are used up: the current is the same all the way round. The electrons pass on energy, not themselves.'},
      {text:'The electrons move faster and faster along the wire until they reach the end',why:'The collisions stop that: an electron loses the energy it gained at each collision, so its drift along the wire stays slow and steady.'}],
    explain:'The charge carriers (electrons) gain kinetic energy as the pd accelerates them. They collide with the lattice ions, transferring energy to them, so the ions vibrate with a greater amplitude. Their average kinetic energy increases, which is a rise in temperature: electrical energy is transferred to thermal energy.'}
]);

/* ================= 6. READ THE GRAPH (MC) ================= */
{
  // A filament lamp through these points (Fritsch–Carlson monotone cubic), and a 20 Ω resistor: they cross at 6.0 V, 0.30 A.
  const LP=[[0,0],[1,0.10],[2,0.16],[4,0.25],[6,0.30],[8,0.34]];
  const lamp=(()=>{const n=LP.length,h=[],d=[],m=[];
    for(let i=0;i<n-1;i++){h.push(LP[i+1][0]-LP[i][0]);d.push((LP[i+1][1]-LP[i][1])/h[i]);}
    m[0]=d[0];m[n-1]=d[n-2];
    for(let i=1;i<n-1;i++){m[i]=d[i-1]*d[i]<=0?0:(h[i-1]+2*h[i]+2*h[i-1]+h[i])/((2*h[i]+h[i-1])/d[i-1]+(h[i]+2*h[i-1])/d[i]);}
    const out=[];
    for(let i=0;i<n-1;i++){for(let k=0;k<20;k++){const t=k/20,t2=t*t,t3=t2*t;
      out.push([LP[i][0]+h[i]*t,(2*t3-3*t2+1)*LP[i][1]+(t3-2*t2+t)*h[i]*m[i]+(-2*t3+3*t2)*LP[i+1][1]+(t3-t2)*h[i]*m[i+1]]);}}
    out.push(LP[n-1]);return out;})();
  const GO={xMin:0,xMax:8,yMin:0,yMax:0.40,xTicks:[0,1,2,3,4,5,6,7,8],yTicks:[0,0.05,0.10,0.15,0.20,0.25,0.30,0.35,0.40],xLabel:'V / V',yLabel:'I / A',W:460,H:310,pl:62,pb:48};
  const g0=lineGraph(Object.assign({},GO,{points:[[0,0],[0,0]]}));
  const tx=(x,y,t)=>'<text class="g-lab2" x="'+f1(g0.gx(x))+'" y="'+f1(g0.gy(y))+'">'+t+'</text>';
  const pt=(x,y,t)=>'<circle cx="'+f1(g0.gx(x))+'" cy="'+f1(g0.gy(y))+'" r="5" fill="var(--ink)"/>'+(t?tx(x+0.15,y-0.022,t):'');
  // 1: the lamp alone, with the tangent at P (4.0 V, 0.25 A) through (0, 0.12) and (8.0, 0.38)
  const gT=lineGraph(Object.assign({},GO,{points:lamp,label:'I–V graph of a filament lamp, with the tangent at P (4.0 V, 0.25 A) drawn from (0, 0.12 A) to (8.0 V, 0.38 A)',
    extra:'<polyline class="g-dash" points="'+f1(g0.gx(0))+','+f1(g0.gy(0.12))+' '+f1(g0.gx(8))+','+f1(g0.gy(0.38))+'"/>'+pt(4,0.25,'P')+tx(6.2,0.39,'tangent')})).svg;
  // 2–4: the lamp L and a resistor R on the same axes
  const gLR=lineGraph(Object.assign({},GO,{points:lamp,label:'I–V graphs of a filament lamp L (a curve) and a resistor R (a straight line through the origin to 8.0 V, 0.40 A). They cross at 6.0 V, 0.30 A',
    extra:'<polyline class="g-line" style="stroke:var(--ink-soft)" points="'+f1(g0.gx(0))+','+f1(g0.gy(0))+' '+f1(g0.gx(8))+','+f1(g0.gy(0.40))+'"/>'+tx(6.9,0.375,'R')+tx(7.4,0.288,'L')})).svg;
  quickCheck('readgraph','Read the graph',[
    {title:'Resistance at a point',ctx:'The graph shows the I–V characteristic of a filament lamp. The tangent to the curve at point P is drawn.',pre:G(gT),q:'What is the resistance of the lamp at P?',
      options:[{text:'16 Ω',correct:true},
        {text:'31 Ω',why:'That is 1 ÷ the gradient of the tangent. Resistance is defined as [[V|I]] at the point, not from the gradient.'},
        {text:'0.063 Ω',why:'That is [[I|V]], upside down: R = [[V|I]] = [[4.0|0.25]].'},
        {text:'0.033 Ω',why:'That is the gradient of the tangent, in A V⁻¹. Use the coordinates of P: R = [[V|I]].'}],
      explain:'R = [[V|I]] = [[4.0|0.25]] = 16 Ω. For a non-ohmic component the resistance at a point is found from the coordinates of that point, not from the gradient of the graph.'},
    {title:'In series',ctx:'The graph shows the I–V characteristics of a filament lamp L and a resistor R.',pre:G(gLR),q:'L and R are connected in series to a cell of negligible internal resistance. The current in the circuit is 0.25 A. What is the emf of the cell?',
      options:[{text:'9.0 V',correct:true},
        {text:'4.0 V',why:'That is only the pd across the lamp at 0.25 A. The resistor needs a pd too, and in series the pds add.'},
        {text:'5.0 V',why:'That is only the pd across the resistor at 0.25 A. Add the pd across the lamp at the same current.'},
        {text:'4.5 V',why:'The pds are not averaged: in series the same current flows in both, and their pds add up to the emf.'}],
      explain:'In series the current is the same in both, 0.25 A. Read each pd at 0.25 A: 4.0 V across L and 5.0 V across R. The pds add: ε = 4.0 + 5.0 = 9.0 V.'},
    {title:'In parallel',ctx:'The graph shows the I–V characteristics of a filament lamp L and a resistor R.',pre:G(gLR),q:'L and R are connected in parallel across a 4.0 V supply. What is the current from the supply?',
      options:[{text:'0.45 A',correct:true},
        {text:'0.25 A',why:'That is the current in the lamp only. The resistor also takes a current, and at a junction the currents add.'},
        {text:'0.20 A',why:'That is the current in the resistor only. Add the current in the lamp at the same pd.'},
        {text:'0.05 A',why:'The currents in parallel branches add; they are not subtracted.'}],
      explain:'In parallel each has the same pd, 4.0 V. Read each current at 4.0 V: 0.25 A in L and 0.20 A in R. The supply current is 0.25 + 0.20 = 0.45 A.'},
    {title:'Which has the greater resistance?',ctx:'The graph shows the I–V characteristics of a filament lamp L and a resistor R.',pre:G(gLR),q:'Which statement is correct?',
      options:[{text:'At 6.0 V the lamp and the resistor have the same resistance',correct:true},
        {text:'At 2.0 V the lamp has the greater resistance',why:'At 2.0 V the lamp takes 0.16 A and the resistor 0.10 A: R<sub>L</sub> = [[2.0|0.16]] = 12.5 Ω, less than 20 Ω.'},
        {text:'The resistance of the lamp decreases as the current increases',why:'The curve bends towards the V axis: each extra volt gives less extra current, so [[V|I]] increases as the filament heats up.'},
        {text:'At 8.0 V the resistor has the greater resistance',why:'Above 6.0 V the lamp’s curve is below the line: less current at the same pd, so the lamp has the greater resistance (about 24 Ω at 8.0 V).'}],
      explain:'Where the graphs cross, V and I are the same for both, so R = [[V|I]] = [[6.0|0.30]] = 20 Ω for each. Below 6.0 V the lamp has the smaller resistance; above it, the larger, because the hotter filament has a greater resistance.'}
  ]);
}

/* ================= 7. RATIOS ================= */
quickCheck('ratio','Ratios and expressions',[
  {title:'Stretched wire',q:'A metal wire of resistance R is stretched so that its length doubles. Its volume and resistivity do not change. What is its new resistance?',
    options:[{text:'4R',correct:true},
      {text:'2R',why:'That counts only the longer length. With the same volume, twice the length means half the cross-sectional area, which doubles R again.'},
      {text:'R',why:'The length doubles and the area halves, so both make the resistance larger.'},
      {text:'8R',why:'The area halves (the volume LA is constant); it does not fall to a quarter. R = [[ρL|A]] becomes [[2ρL|½A]].'}],
    explain:'The volume LA stays the same, so doubling L halves A. R = [[ρL|A]] becomes [[2ρL|½A]] = 4R.'},
  {title:'Same resistance',q:'A copper wire of length L and radius r has resistance R. A second copper wire is 9L long and also has resistance R. What is its radius?',
    options:[{text:'3r',correct:true},
      {text:'9r',why:'The area must be 9 times larger, and A = πr²: the radius only needs to be √9 = 3 times larger.'},
      {text:FR('[[r|3]]'),why:'A longer wire has more resistance, so to keep R the same it must be thicker, not thinner.'},
      {text:'81r',why:'That would make the area 6561 times larger. The area needs to be 9 times larger, so the radius is √9 r.'}],
    explain:'R = [[ρL|A]]: for the same R and ρ, A must increase in proportion to L, so A is 9 times larger. A = πr², so the radius is √9 = 3 times larger: 3r.'},
  {title:'Thick and thin',q:FR('A wire has a thick section X of radius 2r joined to a thin section Y of radius r. The two sections have the same length and there is a current in the wire. What is [[pd across Y|pd across X]]?'),
    options:[{text:'4',correct:true},
      {text:'1',why:'The current is the same in both sections (they are in series), but the thin section has more resistance, so it needs a larger pd.'},
      {text:'2',why:'The resistance depends on the area, and A = πr²: half the radius is a quarter of the area, so 4 times the resistance.'},
      {text:FR('[[1|4]]'),why:'That is upside down: the thin section Y has the larger resistance, so the larger pd.'}],
    explain:'The two sections are in series, so the current is the same in both. R ∝ [[1|r²]], so R<sub>Y</sub> = 4R<sub>X</sub>, and V = IR gives V<sub>Y</sub> = 4V<sub>X</sub>.'},
  {title:'Same pd, thicker wire',q:'A heater made from a length of wire dissipates power P when connected to a supply. It is replaced by a wire of the same metal and length but twice the diameter, on the same supply. What power does the new heater dissipate?',
    options:[{text:'4P',correct:true},
      {text:FR('[[P|4]]'),why:'The thicker wire has a quarter of the resistance. With the same pd, P = [[V²|R]] is larger, not smaller.'},
      {text:'2P',why:'Twice the diameter is four times the area, so a quarter of the resistance: P = [[V²|R]] goes up 4 times.'},
      {text:'16P',why:'P = [[V²|R]] depends on R, not R²: a quarter of the resistance gives 4 times the power.'}],
    explain:'Twice the diameter gives four times the area, so R = [[ρL|A]] is a quarter as large. With the same pd, P = [[V²|R]] is four times as large: 4P.'},
  {title:'Which expression?',q:'The heating element of a kettle is a wire of length L, cross-sectional area A and resistivity ρ. The potential difference across it is V. Which expression gives the energy it transfers in time t?',
    options:[{text:FR('[[V²At|ρL]]'),correct:true},
      {text:FR('[[V²ρLt|A]]'),why:'That multiplies by the resistance. The power is P = [[V²|R]], so divide by R = [[ρL|A]].'},
      {text:FR('[[VAt|ρL]]'),why:'[[VA|ρL]] is [[V|R]], the current, so this is the charge that flows, It. The energy is VIt.'},
      {text:FR('[[V²A|ρLt]]'),why:'Energy = power × time, so multiply by t, don’t divide.'}],
    explain:'R = [[ρL|A]], so P = [[V²|R]] = [[V²A|ρL]]. The energy transferred is Pt = [[V²At|ρL]].'}
]);

}else{
/* =====================================================================================================================
   PART 2: CIRCUITS (electric-circuits-ib.html)
   ===================================================================================================================== */

/* ================= 1. SERIES AND PARALLEL (frame) ================= */
exploreFrameQ('series','Current and pd in series and parallel','Choose <b>Series</b>, <b>Parallel</b> or <b>Combined</b> and press <b>Play</b>. In series the current is the same everywhere and the pd is shared; in parallel the current splits and rejoins at the junctions and each branch has the same pd. Change R₁, R₂ and R₃ and read the meters. Then try <b>Real meters</b>: a voltmeter with a finite resistance changes the circuit it measures. Then try a <b>Build</b> task and put the ammeters and voltmeters in yourself.',
  'animations/series-parallel.html','level=ib','Series and parallel circuits animation: resistors built on the bench beside the circuit diagram, with ammeters and voltmeters','series and parallel circuits');

/* ================= 2. CIRCUIT BUILDER (frame) ================= */
exploreFrameQ('builder','Build it, then switch on','Drag parts from the tray onto the board, join their terminals with wires and switch on: the meters read I and V, and a meter in the wrong place shows what really happens. The animation opens on its <b>Questions</b>: predict the meter readings or choose what happens, then switch on to check. <b>Build</b> has more circuits to draw, including the potential divider.',
  'animations/circuit-builder.html','show=predict&level=ib','Circuit builder: drag cells, lamps, resistors, sensors and meters onto a board and wire them up','circuit builder');

/* ================= 3. POTENTIAL DIVIDERS (frame) ================= */
exploreFrameQ('divider','Share out the pd','Start with <b>Fixed</b>: the supply pd is shared between the two resistors in the ratio of their resistances. Then choose an <b>LDR</b> or a <b>Thermistor</b> and change the light level or the temperature: watch its resistance and V<sub>out</sub> change. Try the <b>Potentiometer</b> and drag the slider: V<sub>out</sub> goes all the way from 0 to the supply pd. Add a <b>Load</b> across the output and see V<sub>out</sub> fall. When you are ready, press <b>Build</b> and design a night light or a fire alarm: does the sensor go at the top or the bottom?',
  'animations/potential-divider.html','level=ib','Potential divider animation: two resistors, an LDR, a thermistor or a potentiometer sharing the supply pd','potential divider');

/* ================= 4. EMF AND INTERNAL RESISTANCE (frame) ================= */
exploreFrameQ('emf','Lost volts','Chemical cells, like the battery, the car battery and even the potato here, are sources of emf; so is a solar cell, from light. Choose a source and drag the rheostat: as the current rises, more energy per coulomb is transferred in the internal resistance, so the terminal pd V = ε − Ir falls. Read ε where the V–I line meets the V axis (open circuit) and r from its gradient. Then find the emf and internal resistance of the <b>Mystery</b> cell, and try a <b>Build</b> task.',
  'animations/internal-resistance.html','level=ib','Emf and internal resistance animation: a cell with internal resistance, a rheostat and meters, with the terminal pd against current graph','emf and internal resistance');

/* ================= 5. CALCULATIONS ================= */
// Series and parallel. Q1: a parallel pair, or the resistor to add in parallel; Q2: R₁ in series with a parallel pair.
const PAIRS=[[6,12,4],[10,15,6],[20,30,12],[12,24,8],[30,60,20],[4,12,3],[10,40,8],[15,30,10]];
const sp_q1=rnd=>{
  const p=calcPick(rnd,PAIRS);
  if(rnd()<0.5)return {q:'Resistors of '+p[0]+' Ω and '+p[1]+' Ω are connected in parallel. Calculate their combined resistance.',unit:'Ω',answer:p[2],hints:['[[1|R<sub>p</sub>]] = [[1|R₁]] + [[1|R₂]]. Remember to turn [[1|R<sub>p</sub>]] upside down at the end.'],
    working:wk(['R₁ = '+p[0]+' Ω','R₂ = '+p[1]+' Ω','R<sub>p</sub> = ?'],['[[1|R<sub>p</sub>]] = [[1|R₁]] + [[1|R₂]]','[[1|R<sub>p</sub>]] = [[1|'+p[0]+']] + [[1|'+p[1]+']]','[[1|R<sub>p</sub>]] = '+calcNum(R4(1/p[2]))+' Ω⁻¹','R<sub>p</sub> = [[1|'+calcNum(R4(1/p[2]))+']]','R<sub>p</sub> = '+p[2]+' Ω'])};
  return {q:'Kiran needs a combined resistance of '+p[2]+' Ω but only has a '+p[0]+' Ω resistor. Calculate the resistance R that must be connected in parallel with it.',unit:'Ω',answer:p[1],hints:['[[1|R<sub>p</sub>]] = [[1|R₁]] + [[1|R]]: rearrange for [[1|R]].','A resistor in parallel always makes the total smaller, so R must be more than '+p[2]+' Ω.'],
    working:wk(['R<sub>p</sub> = '+p[2]+' Ω','R₁ = '+p[0]+' Ω','R = ?'],['[[1|R<sub>p</sub>]] = [[1|R₁]] + [[1|R]]','[[1|R]] = [[1|R<sub>p</sub>]] − [[1|R₁]]','[[1|R]] = [[1|'+p[2]+']] − [[1|'+p[0]+']]','[[1|R]] = '+calcNum(R4(1/p[1]))+' Ω⁻¹','R = '+p[1]+' Ω'])};
};
const sp_q2=rnd=>{
  if(rnd()<0.6){const p=calcPick(rnd,PAIRS),R1=calcPick(rnd,[2,4,5,8,10]),Rt=R1+p[2];
    return {q:'In the circuit, R₁ = '+R1+' Ω, R₂ = '+p[0]+' Ω and R₃ = '+p[1]+' Ω. Calculate the total resistance of the three resistors.'+net_(''),unit:'Ω',answer:Rt,
      hints:['First combine the parallel pair R₂ and R₃.','Then add R₁, which is in series with the pair.'],
      working:wk(['R₁ = '+R1+' Ω','R₂ = '+p[0]+' Ω','R₃ = '+p[1]+' Ω','R<sub>total</sub> = ?'],['[[1|R<sub>p</sub>]] = [[1|'+p[0]+']] + [[1|'+p[1]+']]','R<sub>p</sub> = '+p[2]+' Ω','R<sub>total</sub> = R₁ + R<sub>p</sub>','R<sub>total</sub> = '+R1+' + '+p[2],'R<sub>total</sub> = '+Rt+' Ω'])};}
  const R=calcPick(rnd,[4,6,10,12,18,30]),Rt=R3(1.5*R);
  return {q:'Three identical '+R+' Ω resistors are connected so that two are in parallel and this pair is in series with the third. Calculate the total resistance.',unit:'Ω',answer:Rt,
    hints:['Two equal resistors in parallel have half the resistance of one.','Add the third, in series.'],
    working:wk(['R = '+R+' Ω each','R<sub>total</sub> = ?'],['[[1|R<sub>p</sub>]] = [[1|'+R+']] + [[1|'+R+']]','R<sub>p</sub> = [['+R+'|2]] = '+calcNum(R/2)+' Ω','R<sub>total</sub> = '+R+' + '+calcNum(R/2),'R<sub>total</sub> = '+c3(Rt)+' Ω'])};
};
// Currents in a network: R₁ in series with R₂ ∥ R₃ on a cell of negligible internal resistance. Q1: the cell current; Q2: a branch current.
const NETS=[[6,[6,12,4],10],[9,[10,15,6],3],[12,[12,24,8],4],[12,[20,30,12],8],[9,[6,12,4],5],[6,[4,12,3],3],[12,[10,40,8],2]];
const nw_q1=rnd=>{
  const n=calcPick(rnd,NETS),e=n[0],p=n[1],R1=n[2],Rt=R1+p[2],I=R3(e/Rt);
  return {q:'The cell has an emf of '+vf(e)+' V and negligible internal resistance. R₁ = '+R1+' Ω, R₂ = '+p[0]+' Ω and R₃ = '+p[1]+' Ω. Calculate the current in the cell.'+net_(vf(e)+' V'),unit:'A',answer:I,
    hints:['Find the total resistance: the parallel pair first, then add R₁.','I = [[ε|R<sub>total</sub>]].'],
    working:wk(['ε = '+vf(e)+' V','R₁ = '+R1+' Ω, R₂ = '+p[0]+' Ω, R₃ = '+p[1]+' Ω','I = ?'],['[[1|R<sub>p</sub>]] = [[1|'+p[0]+']] + [[1|'+p[1]+']]','R<sub>p</sub> = '+p[2]+' Ω','R<sub>total</sub> = '+R1+' + '+p[2]+' = '+Rt+' Ω','ε = IR<sub>total</sub>',vf(e)+' = I × '+Rt,'I = [['+vf(e)+'|'+Rt+']]','I = '+c3(I)+' A'])};
};
const nw_q2=rnd=>{
  const n=calcPick(rnd,NETS),e=n[0],p=n[1],R1=n[2],Rt=R1+p[2],I=R4(e/Rt),Vp=R4(I*p[2]),k=rnd()<0.5?0:1,Rb=p[k],Ib=R3(Vp/Rb),lb=k?'R₃':'R₂';
  return {q:'The cell has an emf of '+vf(e)+' V and negligible internal resistance. R₁ = '+R1+' Ω, R₂ = '+p[0]+' Ω and R₃ = '+p[1]+' Ω. Calculate the current in '+lb+'.'+net_(vf(e)+' V'),unit:'A',answer:Ib,
    hints:['Find the current in the cell from the total resistance.','The pd across the parallel pair is I × R<sub>p</sub> (or ε minus the pd across R₁). Then I = [[V|R]] for '+lb+'.'],
    working:wk(['ε = '+vf(e)+' V','R₁ = '+R1+' Ω, R₂ = '+p[0]+' Ω, R₃ = '+p[1]+' Ω','I<sub>'+(k?'3':'2')+'</sub> = ?'],['R<sub>p</sub> = '+p[2]+' Ω','R<sub>total</sub> = '+R1+' + '+p[2]+' = '+Rt+' Ω','I = [['+vf(e)+'|'+Rt+']] = '+calcNum(I)+' A','V<sub>p</sub> = IR<sub>p</sub>','V<sub>p</sub> = '+calcNum(I)+' × '+p[2],'V<sub>p</sub> = '+calcNum(Vp)+' V','I<sub>'+(k?'3':'2')+'</sub> = [['+calcNum(Vp)+'|'+Rb+']]','I<sub>'+(k?'3':'2')+'</sub> = '+c3(Ib)+' A'])};
};
// ε = I(R + r). Q1: the current, or the emf; Q2: the internal resistance from the terminal pd.
const em_q1=rnd=>{
  if(rnd()<0.5){const e=calcPick(rnd,[1.5,3.0,4.5,6.0,9.0,12]),r=calcPick(rnd,[0.50,1.0,1.5,2.0]),R=calcPick(rnd,[2.5,4.0,5.0,8.0,10]),I=R3(e/(R+r)),rs=r.toFixed(r<1?2:1);
    return {q:'A battery of emf '+vf(e)+' V and internal resistance '+rs+' Ω is connected to a '+vf(R)+' Ω resistor. Calculate the current.',unit:'A',answer:I,hints:['Rearrange ε = I(R + r) for I.'],
      working:wk(['ε = '+vf(e)+' V','r = '+rs+' Ω','R = '+vf(R)+' Ω','I = ?'],['ε = I(R + r)',vf(e)+' = I × ('+vf(R)+' + '+rs+')','I = [['+vf(e)+'|'+calcNum(R+r)+']]','I = '+c3(I)+' A'])};}
  const I=calcPick(rnd,[0.25,0.40,0.50,0.80,1.2]),R=calcPick(rnd,[4.0,6.0,8.0,12]),r=calcPick(rnd,[0.50,1.0,1.5,2.0]),e=R3(I*(R+r)),rs=r.toFixed(r<1?2:1),Is=I<1?I.toFixed(2):vf(I);
  return {q:'Zara connects a '+vf(R)+' Ω resistor to a cell of internal resistance '+rs+' Ω. The current is '+Is+' A. Calculate the emf of the cell.',unit:'V',answer:e,hints:['ε = I(R + r): the emf drives the current through both resistances.'],
    working:wk(['R = '+vf(R)+' Ω','r = '+rs+' Ω','I = '+Is+' A','ε = ?'],['ε = I(R + r)','ε = '+Is+' × ('+vf(R)+' + '+rs+')','ε = '+c3(e)+' V'])};
};
const em_q2=rnd=>{
  const c=calcPick(rnd,[[12,4.0,10],[9.0,1.0,7.5],[6.0,2.0,5.0],[12,2.0,10],[4.5,1.5,3.6],[6.0,4.0,4.8]]),e=c[0],R=c[1],V=c[2],I=R4(V/R),r=R3((e-V)/I);
  if(rnd()<0.5)return {q:'A battery has an emf of '+vf(e)+' V. When a '+vf(R)+' Ω resistor is connected across it, the terminal pd falls to '+vf(V)+' V. Calculate the internal resistance of the battery.',unit:'Ω',answer:r,
    hints:['The current comes from the resistor: I = [[V|R]].','The lost volts ε − V are across the internal resistance: ε = V + Ir.'],
    working:wk(['ε = '+vf(e)+' V','R = '+vf(R)+' Ω','V = '+vf(V)+' V','r = ?'],['I = [[V|R]] = [['+vf(V)+'|'+vf(R)+']] = '+calcNum(I)+' A','ε = I(R + r) = V + Ir',vf(e)+' = '+vf(V)+' + '+calcNum(I)+' × r','r = [['+vf(e)+' − '+vf(V)+'|'+calcNum(I)+']]','r = '+c3(r)+' Ω'])};
  return {q:'The terminal pd of a cell of emf '+vf(e)+' V is '+vf(V)+' V when the current in it is '+calcNum(I)+' A. Calculate the internal resistance of the cell.',unit:'Ω',answer:r,
    hints:['The terminal pd is less than the emf by the lost volts, Ir: ε = V + Ir.'],
    working:wk(['ε = '+vf(e)+' V','V = '+vf(V)+' V','I = '+calcNum(I)+' A','r = ?'],['ε = I(R + r) = V + Ir',vf(e)+' = '+vf(V)+' + '+calcNum(I)+' × r','r = [['+vf(e)+' − '+vf(V)+'|'+calcNum(I)+']]','r = '+c3(r)+' Ω'])};
};
// Potential dividers (from 6t, 30 Nov 2026). Q1: the resistance for a given output, by the ratio of the pds;
// Q2: the range a variable resistor in series gives, worked through the current.
const dv_q1=rnd=>{
  const ev=calcPick(rnd,[[12,3.0],[9.0,3.0],[6.0,2.0],[12,4.0],[9.0,6.0],[6.0,4.5],[12,8.0],[9.0,1.5]]),e=ev[0],v=ev[1],v1=R4(e-v);
  const Rk=calcPick(rnd,[2.2,4.7,10,15,22,33,47]);
  const c=calcPick(rnd,[['A drone’s battery monitor','its battery'],['A Mars rover’s control chip','the rover’s battery'],['A robot’s sensor input','its supply'],['A space probe’s data logger','its supply']]);
  if(rnd()<0.5){   // the top resistor is unknown
    const R1=R3(Rk*v1/v);
    return {q:c[0]+' needs an input of '+vf(v)+' V. It is taken across the lower resistor of a potential divider on '+c[1]+', of emf '+vf(e)+' V and negligible internal resistance. The lower resistor is '+calcNum(Rk)+' kΩ. Calculate the resistance of the upper resistor, in kΩ.'+
      cir({emf:vf(e)+' V',top:{k:'R',lab:'R₁ = ?'},bot:{k:'R',lab:calcNum(Rk)+' kΩ'},alt:'Two resistors in series with a cell; the output is taken across the lower resistor'}),unit:'kΩ',answer:R1,
      hints:['The two pds add up to the emf: V₁ = ε − V<sub>out</sub>.','The current is the same in both, so the pds are in the ratio of the resistances: [[R₁|R₂]] = [[V₁|V₂]].'],
      working:wk(['ε = '+vf(e)+' V','V<sub>out</sub> = V₂ = '+vf(v)+' V','R₂ = '+calcNum(Rk)+' kΩ','R₁ = ?'],
        ['V₁ = ε − V₂','V₁ = '+vf(e)+' − '+vf(v),'V₁ = '+vf(v1)+' V','[[R₁|R₂]] = [[V₁|V₂]]','[[R₁|'+calcNum(Rk)+']] = [['+vf(v1)+'|'+vf(v)+']]','R₁ = [['+vf(v1)+' × '+calcNum(Rk)+'|'+vf(v)+']]','R₁ = '+c3(R1)+' kΩ'])};
  }
  const R2=R3(Rk*v/v1);
  return {q:c[0]+' needs an input of '+vf(v)+' V, taken across the lower resistor of a potential divider on '+c[1]+', of emf '+vf(e)+' V and negligible internal resistance. The upper resistor is '+calcNum(Rk)+' kΩ. Calculate the resistance of the lower resistor, in kΩ.'+
    cir({emf:vf(e)+' V',top:{k:'R',lab:calcNum(Rk)+' kΩ'},bot:{k:'R',lab:'R₂ = ?'},alt:'Two resistors in series with a cell; the output is taken across the lower resistor'}),unit:'kΩ',answer:R2,
    hints:['The two pds add up to the emf: V₁ = ε − V<sub>out</sub>.','The current is the same in both, so the pds are in the ratio of the resistances: [[R₂|R₁]] = [[V₂|V₁]].'],
    working:wk(['ε = '+vf(e)+' V','V<sub>out</sub> = V₂ = '+vf(v)+' V','R₁ = '+calcNum(Rk)+' kΩ','R₂ = ?'],
      ['V₁ = ε − V₂','V₁ = '+vf(e)+' − '+vf(v),'V₁ = '+vf(v1)+' V','[[R₂|R₁]] = [[V₂|V₁]]','[[R₂|'+calcNum(Rk)+']] = [['+vf(v)+'|'+vf(v1)+']]','R₂ = [['+vf(v)+' × '+calcNum(Rk)+'|'+vf(v1)+']]','R₂ = '+c3(R2)+' kΩ'])};
};
const dv_q2=rnd=>{
  const e=calcPick(rnd,[6.0,9.0,12]),R=calcPick(rnd,[2.0,4.0,5.0,10]),Rv=calcPick(rnd,[10,15,20,30]),Rt=R+Rv,I=e/(Rt*1000);
  if(rnd()<0.5){
    const V=R3(I*R*1000);
    return {q:'A fixed resistor of '+kf(R)+' kΩ is in series with a variable resistor that can be set from 0 to '+Rv+' kΩ, across a cell of emf '+vf(e)+' V and negligible internal resistance. A voltmeter is connected across the fixed resistor. Calculate the smallest reading the voltmeter can give.'+
      cir({emf:vf(e)+' V',top:{k:'VR',lab:'0–'+Rv+' kΩ'},bot:{k:'R',lab:kf(R)+' kΩ'},out:'V',alt:'A variable resistor and a fixed resistor in series with a cell; a voltmeter across the fixed resistor'}),unit:'V',answer:V,
      hints:['The fixed resistor’s share is smallest when the variable resistor has its largest resistance.','Total resistance, then I = [[ε|R]], then V = IR for the fixed resistor. Resistances in Ω.'],
      working:wk(['ε = '+vf(e)+' V','R = '+kf(R)+' kΩ','variable resistor at '+Rv+' kΩ','V = ?'],
        ['R<sub>total</sub> = '+kf(R)+' + '+Rv,'R<sub>total</sub> = '+calcNum(Rt)+' kΩ = '+kO(Rt)+' Ω','ε = IR<sub>total</sub>',vf(e)+' = I × '+kO(Rt),'I = [['+vf(e)+'|'+kO(Rt)+']]','I = '+sci(I)+' A','V = IR','V = '+sci(I)+' × '+kO(R),'V = '+c3(V)+' V'])};
  }
  const V=R3(I*Rv*1000);
  return {q:'A variable resistor that can be set from 0 to '+Rv+' kΩ is in series with a fixed resistor of '+kf(R)+' kΩ, across a cell of emf '+vf(e)+' V and negligible internal resistance. A voltmeter is connected across the variable resistor. Calculate the largest reading the voltmeter can give.'+
    cir({emf:vf(e)+' V',top:{k:'R',lab:kf(R)+' kΩ'},bot:{k:'VR',lab:'0–'+Rv+' kΩ'},out:'V',alt:'A fixed resistor and a variable resistor in series with a cell; a voltmeter across the variable resistor'}),unit:'V',answer:V,
    hints:['The variable resistor’s share is largest when it has its largest resistance.','Total resistance, then I = [[ε|R]], then V = IR for the variable resistor. Resistances in Ω.'],
    working:wk(['ε = '+vf(e)+' V','R = '+kf(R)+' kΩ','variable resistor at '+Rv+' kΩ','V = ?'],
      ['R<sub>total</sub> = '+kf(R)+' + '+Rv,'R<sub>total</sub> = '+calcNum(Rt)+' kΩ = '+kO(Rt)+' Ω','ε = IR<sub>total</sub>',vf(e)+' = I × '+kO(Rt),'I = [['+vf(e)+'|'+kO(Rt)+']]','I = '+sci(I)+' A','V = IR','V = '+sci(I)+' × '+kO(Rv),'V = '+c3(V)+' V'])};
};
// Power in a circuit with internal resistance. Q1: the power in the load; Q2: the power in the cell, or on short circuit.
const po_q1=rnd=>{
  const e=calcPick(rnd,[6.0,9.0,12]),r=calcPick(rnd,[0.50,1.0,2.0]),R=calcPick(rnd,[4.0,5.5,8.0,10]),I=R4(e/(R+r)),P=R3(I*I*R),rs=r.toFixed(r<1?2:1);
  return {q:'A battery of emf '+vf(e)+' V and internal resistance '+rs+' Ω is connected to a '+vf(R)+' Ω lamp. Calculate the power dissipated in the lamp.',unit:'W',answer:P,
    hints:['First the current: ε = I(R + r).','Then find the lamp’s power from I and R.'],
    working:wk(['ε = '+vf(e)+' V','r = '+rs+' Ω','R = '+vf(R)+' Ω','P = ?'],['ε = I(R + r)','I = [['+vf(e)+'|'+vf(R)+' + '+rs+']] = '+calcNum(I)+' A','P = I²R','P = '+calcNum(I)+'² × '+vf(R),'P = '+c3(P)+' W'])};
};
const po_q2=rnd=>{
  const e=calcPick(rnd,[1.5,3.0,4.5,6.0]),r=calcPick(rnd,[0.50,1.0,1.5,2.0]),rs=r.toFixed(r<1?2:1);
  if(rnd()<0.5){const R=calcPick(rnd,[2.0,4.0,5.0]),I=R4(e/(R+r)),P=R3(I*I*r);
    return {q:'A cell of emf '+vf(e)+' V and internal resistance '+rs+' Ω is connected to a '+vf(R)+' Ω resistor. Calculate the power dissipated inside the cell.',unit:'W',answer:P,
      hints:['First the current: ε = I(R + r).','The power dissipated in the internal resistance is I²r.'],
      working:wk(['ε = '+vf(e)+' V','r = '+rs+' Ω','R = '+vf(R)+' Ω','P = ?'],['ε = I(R + r)','I = [['+vf(e)+'|'+vf(R)+' + '+rs+']] = '+calcNum(I)+' A','P = I²r','P = '+calcNum(I)+'² × '+rs,'P = '+c3(P)+' W'])};}
  const I=R4(e/r),P=R3(I*I*r);
  return {q:'A cell of emf '+vf(e)+' V and internal resistance '+rs+' Ω is short-circuited by a wire of negligible resistance. Calculate the power dissipated in the cell.',unit:'W',answer:P,
    hints:['With R = 0, the only resistance in the circuit is the internal resistance: ε = Ir.','All the power is dissipated in the cell: P = I²r.'],
    working:wk(['ε = '+vf(e)+' V','r = '+rs+' Ω','R = 0','P = ?'],['ε = I(R + r) = Ir','I = [['+vf(e)+'|'+rs+']] = '+calcNum(I)+' A','P = I²r','P = '+calcNum(I)+'² × '+rs,'P = '+c3(P)+' W'])};
};
$('#panel-calc .acts').insertAdjacentHTML('beforebegin','<p class="consts">Give answers to 3 s.f.</p>');
calcAct('calc','Resistors in series and parallel','',Object.assign([calcFix(sp_q1,1)],{cycle:[sp_q1,sp_q2]}),null,'R<sub>s</sub> = R₁ + R₂ + … and [[1|R<sub>p</sub>]] = [[1|R₁]] + [[1|R₂]] + …');
calcAct('calc','Currents in a network','',Object.assign([calcFix(nw_q1,3)],{cycle:[nw_q1,nw_q2]}),null,null,['In series the current is the same in each resistor; parallel branches have the same pd, and the currents add at a junction.']);
calcAct('calc','Emf and internal resistance','',Object.assign([calcFix(em_q1,5)],{cycle:[em_q1,em_q2]}),null,'ε = I(R + r). The terminal pd is V = IR = ε − Ir');
calcAct('calc','Potential dividers','',Object.assign([calcFix(dv_q1,11)],{cycle:[dv_q1,dv_q2]}),null,null,['The supply pd is shared in the ratio of the resistances.']);
calcAct('calc','Power in a circuit','',Object.assign([calcFix(po_q1,13)],{cycle:[po_q1,po_q2]}),null,'P = IV = I²R = [[V²|R]]',['The power can be for the load or for the internal resistance.']);
// Layout (Alex, 10 Dec 2026): network and divider side by side; then power with emf straight under it on the left
// (neither changes height) beside series and parallel on the right (its questions vary in length).
// Built in the order above so saved answers keep their keys; only the cards are moved.
(()=>{const L=$('#panel-calc .acts'),[sp,nw,em,dv,po]=$$(':scope > .act',L);
  const top=mk('div','act-pair');top.append(nw,dv);
  const stack=mk('div','act-stack');stack.append(po,em);
  const low=mk('div','act-pair');low.append(stack,sp);L.append(top,low);})();

/* ================= 6. WHICH ROW? (what happens when…) ================= */
{
  // three identical lamps: A in series with B and C in parallel; ammeter in the main wire, voltmeter across B
  let s=cellAt_(40,30,190,'')+P_('M40,30L290,30L290,190L40,190')+P_('M220,30L220,190')+dot_(220,30)+dot_(220,190);
  s+=P_('M220,68L176,68L176,152L220,152')+dot_(220,68)+dot_(220,152)+meter_(95,30,'A')+lamp_(155,30)+T_(155,62,'A','middle');
  s+=lamp_(220,110)+T_(236,114,'B')+lamp_(290,110)+T_(306,114,'C')+meter_(176,110,'V');
  const LAMPS=svg_(320,206,s,'Circuit diagram: lamp A in series with lamps B and C in parallel, with an ammeter in the main circuit and a voltmeter across lamp B');
  // the meters in the wrong places: a voltmeter in series with a lamp, an ammeter across the lamp
  let w=cellAt_(40,30,170,'6.0 V')+P_('M40,30L260,30L260,170L40,170')+P_('M125,30L125,82L215,82L215,30')+dot_(125,30)+dot_(215,30);
  w+=lamp_(170,30)+meter_(170,82,'A')+meter_(260,100,'V');
  const WRONG=svg_(290,186,w,'Circuit diagram: a 6.0 V cell, a lamp with an ammeter connected across it, and a voltmeter in series','',34);
  quickCheck('whichrow','Which row is correct?',[
    rowQ({title:'Turn up the resistance',q:'The resistance of the variable resistor is increased. Which row shows what happens to the readings?',
      pre:cir({emf:'',top:{k:'VR',lab:''},bot:{k:'R',lab:''},out:'V',amm:true,alt:'A cell, an ammeter, a variable resistor and a fixed resistor in series, with a voltmeter across the fixed resistor'}),cols:['Ammeter reading','Voltmeter reading'],
      rows:[{c:['decreases','decreases'],ok:true},
        {c:['decreases','increases'],why:'The voltmeter is across the fixed resistor, and its pd = IR falls with the current. It is the pd across the variable resistor that rises.'},
        {c:['increases','increases'],why:'More resistance in the circuit means a smaller current, not a larger one.'},
        {c:['unchanged','decreases'],why:'The total resistance in series increases, so the current from the cell falls.'}],
      explain:'The total resistance increases, so the current decreases. The pd across the fixed resistor, V = IR, decreases. The variable resistor takes a larger share of the emf.'}),
    rowQ({title:'Night falls',q:'The light falling on the LDR becomes less intense. Which row shows what happens to the readings?',
      pre:cir({emf:'',top:{k:'R',lab:''},bot:{k:'LDR',lab:''},out:'V',amm:true,alt:'A cell, an ammeter, a fixed resistor and an LDR in series, with a voltmeter across the LDR'}),cols:['Ammeter reading','Voltmeter reading'],
      rows:[{c:['decreases','increases'],ok:true},
        {c:['increases','increases'],why:'Less light means a greater LDR resistance, so a greater total resistance and a smaller current.'},
        {c:['decreases','decreases'],why:'The current falls, but the LDR’s resistance rises more: it takes an increasing fraction of the total resistance, so a larger share of the emf.'},
        {c:['increases','decreases'],why:'That is what happens when the light gets brighter: the LDR’s resistance falls.'}],
      explain:'Less light, so the resistance of the LDR increases and the total resistance increases: the current decreases. The pd across the fixed resistor, IR, decreases, so the pd across the LDR, ε − IR, increases.'}),
    rowQ({title:'A lamp fails',q:'The lamps are identical. The filament of lamp C breaks. Which row shows what happens to the readings?',pre:LAMPS,cols:['Ammeter reading','Voltmeter reading'],
      rows:[{c:['decreases','increases'],ok:true},
        {c:['decreases','decreases'],why:'B now has the whole current from A, not half of it: the parallel part has a larger resistance, so a larger share of the emf.'},
        {c:['increases','increases'],why:'Losing a parallel branch increases the total resistance, so the current from the cell falls.'},
        {c:['decreases','falls to zero'],why:'Lamp B is still in a complete circuit with A, so it still has a pd across it.'}],
      explain:'With C gone, the B–C pair (R/2) becomes B alone (R), so the total resistance rises from 1.5R to 2R and the current falls: A gets dimmer. The pd across B rises from [[ε|3]] to [[ε|2]]: B gets brighter.'}),
    rowQ({title:'Less load on a cell',q:'A cell with internal resistance is connected to an external resistor. The resistance of the external resistor is increased. Which row is correct?',cols:['Current','Terminal pd'],
      rows:[{c:['decreases','increases'],ok:true},
        {c:['decreases','decreases'],why:'A smaller current means fewer lost volts, Ir, inside the cell, so more of the emf is left across the terminals.'},
        {c:['increases','increases'],why:'ε = I(R + r): a larger R gives a smaller current.'},
        {c:['decreases','unchanged'],why:'The terminal pd V = ε − Ir depends on the current. It equals the emf only when no current flows.'}],
      explain:'ε = I(R + r), so a larger R gives a smaller current. The lost volts Ir fall, so the terminal pd V = ε − Ir rises towards ε.'}),
    rowQ({title:'Meters in the wrong places',q:'A student connects the meters wrongly, as shown. The meters are ideal. Which row gives the readings?',pre:WRONG,cols:['Ammeter reading','Voltmeter reading'],
      rows:[{c:['0','6.0 V'],ok:true},
        {c:['a large current','0'],why:'An ideal voltmeter has an infinite resistance, so it lets no current through: nothing reaches the ammeter.'},
        {c:['0','0'],why:'With no current, there is no pd across the lamp or the ammeter, so the whole emf is across the voltmeter.'},
        {c:['the normal lamp current','6.0 V'],why:'The voltmeter in series stops the current. The lamp does not light.'}],
      explain:'An ideal voltmeter has infinite resistance, so the current is zero and the lamp does not light. With no current there is no pd across the lamp or the ammeter, so the voltmeter reads the emf, 6.0 V.'})
  ]);
}

/* ================= 7. EXPLAIN (MC: definitions and statements) ================= */
quickCheck('explain','Which statement?',[
  {title:'Emf',q:'Which statement defines the emf of a cell?',
    options:[{text:'The work done per unit charge in moving charge completely around the circuit',correct:true},
      {text:'The potential difference across the terminals of the cell',why:'Only when no current flows. When there is a current the terminal pd is less than the emf, by Ir.'},
      {text:'The energy transferred per unit charge in the external circuit',why:'That is the terminal pd. The emf also includes the energy transferred inside the cell, in its internal resistance.'},
      {text:'The force that pushes the charge carriers around the circuit',why:'Despite its name, emf is not a force: it is energy per unit charge, measured in volts (J C⁻¹).'}],
    explain:'The emf is the work done per unit charge in moving charge completely around the circuit: the energy per unit charge provided by the cell. It equals the pd across the terminals when no current flows.'},
  {title:'Lost volts',q:'When a cell supplies a current, the pd across its terminals is less than its emf. Why?',
    options:[{text:'The charge carriers transfer some of their energy to the internal resistance of the cell as they move through it',correct:true},
      {text:'Some of the charge is used up inside the cell',why:'Charge is conserved: the current is the same inside the cell and in the external circuit. It is energy that is transferred.'},
      {text:'The chemicals in the cell are used up',why:'That makes a cell run flat over time, but the terminal pd drops as soon as a current flows, even in a new cell.'},
      {text:'The external resistor reduces the emf',why:'The emf is a property of the cell. The external resistor sets the current, and the lost volts are Ir.'}],
    explain:'Charge carriers move through the cell and transfer energy to the components of the cell, so that energy is not available to the external circuit. This acts like a resistance r inside the cell: V = ε − Ir.'},
  {title:'Ideal meters',q:'What are the resistances of an ideal ammeter and an ideal voltmeter?',
    options:[{text:'Ammeter: zero. Voltmeter: infinite.',correct:true},
      {text:'Ammeter: infinite. Voltmeter: zero.',why:'An ammeter goes in series, so it must not reduce the current: zero resistance. A voltmeter goes in parallel, so it must take no current: infinite resistance.'},
      {text:'Ammeter: zero. Voltmeter: zero.',why:'A voltmeter with zero resistance would short-circuit the component it is connected across.'},
      {text:'Both the same as the component they measure',why:'Either meter would then change the current or the pd it is meant to measure.'}],
    explain:'An ideal ammeter (in series) has zero resistance, so it does not change the current; an ideal voltmeter (in parallel) has infinite resistance, so it takes no current from the circuit.'},
  {title:'Chemical and solar cells',q:'A Mars rover carries solar cells and a rechargeable chemical battery. Which statement is correct?',
    options:[{text:'The battery can supply a current at night; the solar cells only generate an emf when light falls on them',correct:true},
      {text:'The solar cells store chemical energy for use at night',why:'Photovoltaic cells transfer light energy to electrical energy as the light arrives: they store nothing. Charging the battery stores the energy as chemical energy.'},
      {text:'A chemical cell has no internal resistance, so its terminal pd always equals its emf',why:'Every chemical cell has some internal resistance, so its terminal pd falls when it supplies a current.'},
      {text:'Solar cells produce an alternating current, so they cannot charge a battery',why:'Solar cells, like chemical cells, produce a direct current: they are sources of emf for dc circuits.'}],
    explain:'Photovoltaic cells generate an emf from light, so their output depends on the light falling on them. A chemical cell transfers stored chemical energy, so it works in the dark but runs down, and rechargeable ones must be recharged.'},
  {title:'Another branch',q:'A resistor is connected in parallel with a resistor already connected to a cell of negligible internal resistance. Why does the current in the cell increase?',
    options:[{text:'The total resistance of the circuit decreases',correct:true},
      {text:'The pd across the first resistor increases',why:'With negligible internal resistance, the pd across each branch is the emf before and after. The first resistor’s current is unchanged.'},
      {text:'The new resistor adds its resistance to the circuit',why:'That is true in series. In parallel, an extra path for the charge lowers the total resistance.'},
      {text:'The current in the first resistor increases',why:'Its pd and resistance are unchanged, so its current is unchanged. The new branch adds its own current at the junction.'}],
    explain:'An extra parallel path lowers the total resistance: [[1|R<sub>p</sub>]] = [[1|R₁]] + [[1|R₂]]. With the same emf, the current from the cell, I = [[ε|R<sub>total</sub>]], increases: it is the sum of the branch currents.'}
]);

/* ================= 8. RATIOS ================= */
quickCheck('ratio','Ratios and expressions',[
  {title:'Series to parallel',q:'Three identical resistors are connected in series to a cell of negligible internal resistance, and the cell delivers a power P. The resistors are then reconnected in parallel to the same cell. What power does the cell deliver now?',
    options:[{text:'9P',correct:true},
      {text:'3P',why:'The total resistance falls from 3R to [[R|3]]: a factor of 9, not 3. P = [[V²|R]] with the same V.'},
      {text:FR('[[P|9]]'),why:'That is upside down: the parallel arrangement has the smaller total resistance, so the larger power.'},
      {text:'P',why:'The cell’s emf is the same, but the total resistance changes, so the power changes.'}],
    explain:'In series R<sub>total</sub> = 3R; in parallel [[1|R<sub>total</sub>]] = [[3|R]], so R<sub>total</sub> = [[R|3]]: nine times smaller. With the same pd, P = [[V²|R]] is nine times larger.'},
  {title:'Which expression?',q:'Two identical resistors, each of resistance R, are connected in parallel to a cell of emf ε and internal resistance r. Which expression gives the current in the cell?',
    options:[{text:FR('[[2ε|R + 2r]]'),correct:true},
      {text:FR('[[ε|R + 2r]]'),why:'That is the current in each resistor. The cell carries the sum of the two branch currents.'},
      {text:FR('[[ε|2R + r]]'),why:'That is for the two resistors in series. In parallel their total resistance is [[R|2]], not 2R.'},
      {text:FR('[[2ε|R]]'),why:'That leaves out the internal resistance: ε = I(R<sub>total</sub> + r).'}],
    explain:'Two equal resistors in parallel have a total resistance of [[R|2]]. ε = I([[R|2]] + r), so 2ε = I(R + 2r) and I = [[2ε|R + 2r]].'},
  {title:'Sharing the current',q:'Resistors of resistance R and 4R are connected in parallel. The current from the supply is I. What is the current in the 4R resistor?',
    options:[{text:FR('[[I|5]]'),correct:true},
      {text:FR('[[4I|5]]'),why:'That is the current in R. The larger resistance takes the smaller current.'},
      {text:FR('[[I|4]]'),why:'The two branch currents are in the ratio 4 : 1 and add up to I, so they are [[4I|5]] and [[I|5]].'},
      {text:FR('[[I|2]]'),why:'The current only splits equally between equal resistances.'}],
    explain:'The same pd is across both, so I ∝ [[1|R]]: the R branch takes 4 times the current of the 4R branch. The currents add to I: 4x + x = I, so the 4R resistor has [[I|5]].'},
  {title:'Where the power goes',q:'A cell of emf ε and internal resistance r is connected to an external resistor of resistance 3r. What fraction of the total power supplied by the cell is delivered to the external resistor?',
    options:[{text:FR('[[3|4]]'),correct:true},
      {text:FR('[[1|4]]'),why:'That is the fraction dissipated inside the cell, in r.'},
      {text:FR('[[1|3]]'),why:'The same current flows through r and 3r, so the powers I²r and I² × 3r are in the ratio 1 : 3, and the total is 4 parts.'},
      {text:'1',why:'Some power is always dissipated in the internal resistance when there is a current.'}],
    explain:'The current is the same in r and in 3r, so the powers are in the ratio of the resistances: P<sub>total</sub> = εI = I²(3r + r), and [[I² × 3r|I² × 4r]] = [[3|4]].'},
  {title:'Ten times bigger',q:'Both resistors of a potential divider are replaced by resistors ten times as large. The cell has negligible internal resistance. What happens?',
    options:[{text:'V<sub>out</sub> stays the same; the current becomes ten times smaller',correct:true},
      {text:'V<sub>out</sub> becomes ten times larger; the current stays the same',why:'The current falls: the total resistance is ten times larger. V<sub>out</sub> depends only on the ratio of the resistances.'},
      {text:'V<sub>out</sub> becomes ten times smaller; so does the current',why:'Each resistance is ten times larger but the current is ten times smaller, so each pd, V = IR, is unchanged.'},
      {text:'V<sub>out</sub> and the current both stay the same',why:'The total resistance is ten times larger, so the current from the cell is ten times smaller.'}],
    explain:'The ratio of the two resistances is unchanged, so each still gets the same share of the supply pd. The total resistance is ten times larger, so the current is ten times smaller.'}
]);
}
