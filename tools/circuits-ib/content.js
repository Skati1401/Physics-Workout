/* ================= B.5 Current and Circuits: potential dividers and sensors (TODO 6t, 30 Nov 2026) =================
   Source: tools/circuits-ib/page.html + content.js, built by tools/circuits-ib/build.py into electric-circuits-ib.html.
   Edit the source, never the built page. LV is 'ib'; an IAL Unit 2 twin (6s) can branch on it later.
   Frames: animations/potential-divider.html?level=ib (Explore) and ?show=build&level=ib (the design tasks).
   Question kinds from the IB Physics Question Index (B.5, potential dividers, LDRs and thermistors): P1 SL May 2019 TZ2 Q19,
   P1 HL May 2011 TZ1 Q18, P1 HL May 2009 TZ1 Q21, P1 SL Nov 2017 Q17, P1 HL May 2007 TZ2 Q27, P1 HL Nov 2014 Q19 (voltmeter
   loading), P2 HL May 2015 TZ1 Q3(b) (thermistor temperature from a divider and its R–T graph), P2 HL Nov 2004 QB2 Part 1(b)
   and (f) (series resistor range; lamp on a potentiometer's slider), P2 HL Nov 2011 QB3 Part 1(e), P2 Nov 2020 Q5(c).
   Explanations worded from the mark schemes: P2 HL May 2015 TZ1 Q3(b)(iii), P2 May 2026 TZ1 Q2(c), P2 May 2026 TZ3 Q1(b)
   ("total resistance decreases, current increases, pd across the fixed resistor increases"; "an increasing fraction of the
   total resistance"), P2 HL Nov 2011 QB3(e), P2 HL Nov 2004 QB2(b)(i). No question or its data is copied from a paper.
   Cells have negligible internal resistance and meters are ideal unless a question says otherwise (IB B.5 guidance). */
const LV='%%LV%%',IB=LV==='ib';
const ANIM='animations/potential-divider.html',LQ='level='+LV;
const R3=x=>+(+x).toPrecision(3),R4=x=>+(+x).toPrecision(4);
const c3=x=>calcNum(R3(x)),c4=x=>calcNum(R4(x));
const wk=(g,st)=>g.join('<br>')+'||'+st.join('<br>');
const vf=x=>(Number.isInteger(x)&&Math.abs(x)>=10)?String(x):(+x).toFixed(1);   // 12, 9.0, 4.5
const SUP={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
// a number in standard form when it is small or large, 4 s.f. (for currents in A and resistances in Ω)
const sci=(x,sf)=>{
  sf=sf||4;if(x===0)return '0';
  let e=Math.floor(Math.log10(Math.abs(x)));
  if(e>=-1&&e<5)return calcNum(+(+x).toPrecision(sf));
  let m=+(x/Math.pow(10,e)).toPrecision(sf);if(Math.abs(m)>=10){m=+(m/10).toPrecision(sf);e++;}
  return calcNum(m)+' × 10'+String(e).split('').map(c=>SUP[c]).join('');
};
const kf=x=>(Number.isInteger(x)&&x<10)?x.toFixed(1):calcNum(x);   // 2.0 kΩ, 4.7 kΩ, 15 kΩ
const v2=x=>{const r=R3(x);return Number.isInteger(Math.round(r*1e6)/1e5)?vf(r):calcNum(r);};   // 3.0, 4.5, 2.25
const kO=k=>calcNum(R4(k*1000));   // kΩ → Ω, written out

/* ---- circuit diagrams, drawn as SVG with commas only (FR() spaces out "d d d" number runs) ---- */
const P_=(d,w)=>'<path d="'+d+'" fill="none" stroke="currentColor" stroke-width="'+(w||1.8)+'" stroke-linejoin="round"/>';
const T_=(x,y,t,a,cls)=>'<text x="'+x+'" y="'+y+'" class="'+(cls||'cir-t')+'" text-anchor="'+(a||'start')+'">'+t+'</text>';
const f1=v=>(+v).toFixed(1);
const head_=(x1,y1,x2,y2)=>{const a=Math.atan2(y2-y1,x2-x1),s=7;
  return '<path d="M'+f1(x2)+','+f1(y2)+'L'+f1(x2-s*Math.cos(a-0.45))+','+f1(y2-s*Math.sin(a-0.45))+'L'+f1(x2-s*Math.cos(a+0.45))+','+f1(y2-s*Math.sin(a+0.45))+'Z" fill="currentColor"/>';};
const arr_=(x1,y1,x2,y2)=>P_('M'+x1+','+y1+'L'+x2+','+y2,1.5)+head_(x1,y1,x2,y2);
const box_=(cx,cy,h)=>{h=h||44;return '<rect x="'+(cx-8)+'" y="'+(cy-h/2)+'" width="16" height="'+h+'" fill="var(--panel)" stroke="currentColor" stroke-width="1.8"/>';};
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
const cell_=(lab)=>P_('M60,96L60,20M60,104L60,180')+P_('M45,96L75,96')+P_('M52,104L68,104',4.5)+T_(44,104,lab,'end');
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
  return '<svg class="cir" viewBox="0,0,270,'+(o.outLab?202:192)+'" role="img" aria-label="'+(o.alt||'Circuit diagram')+'">'+s+'</svg>';
}
// A potentiometer across the cell, with a lamp between its slider and the bottom end. f = the lower part's share.
function cirPot(o){
  const ys=Math.round(36+128*(1-o.f));
  let s=cell_(o.emf)+P_('M60,20L160,20L160,36')+P_('M60,180L230,180L230,'+(Math.round((ys+180)/2)+12))+dot_(160,180)+P_('M160,164L160,180');
  s+='<rect x="152" y="36" width="16" height="128" fill="var(--panel)" stroke="currentColor" stroke-width="1.8"/>';
  s+=arr_(198,ys,170,ys)+P_('M198,'+ys+'L230,'+ys+'L230,'+(Math.round((ys+180)/2)-12));
  const ym=Math.round((ys+180)/2);s+=o.box?box_(230,ym,24)+P_('M230,'+(ym-12)+'L230,'+(ym-12)):lamp_(230,ym);
  s+=T_(142,Math.round((36+ys)/2)+4,o.up,'end')+T_(142,Math.round((ys+164)/2)+4,o.low,'end')+T_(230,197,o.lamp,'middle');
  return '<svg class="cir" viewBox="0,0,270,202" role="img" aria-label="'+(o.alt||'Circuit diagram')+'">'+s+'</svg>';
}
// small sketch graphs for a quick check: f(u), u from 0 to 1, gives a height from 0 to 1
const skG=(f,yl,xl)=>{let d='';for(let i=0;i<=40;i++){const u=i/40;d+=(i?'L':'M')+f1(18+u*124)+','+f1(70-58*f(u));}
  return '<svg class="sk" viewBox="0,0,150,86" aria-hidden="true"><path d="M16,4V72M16,72H146" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="'+d+'" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round"/><text x="21" y="11" class="sk-t">'+yl+'</text><text x="146" y="84" class="sk-t" text-anchor="end">'+xl+'</text></svg>';};
const sketchQs=panel=>$$('#panel-'+panel+' .qc-item').forEach(b=>{if(b.querySelector('.pred-opt svg.sk'))b.classList.add('qc-sketch');});
const DOWN=u=>0.07+0.9*Math.exp(-3.4*u),UP=u=>0.3+0.5*u,LINE=u=>0.95*(1-u),FLAT=()=>0.5;
const NAMES=['Kenji','Priya','Sofia','Arif','Leon','Mei','Rohan','Linh','Erik','Yuki'];

/* ---- the thermistor's resistance–temperature graph (one fixed graph, used by the Calculate card on the sensors tab) ----
   Readings chosen to sit on grid lines: 0 °C 28 kΩ, 10 °C 18, 20 °C 12, 30 °C 8.0, 40 °C 5.5, 50 °C 4.0, 60 °C 3.0, 70 °C 2.2, 80 °C 1.6.
   The curve is a Catmull–Rom spline through ln R, drawn every 1 °C. */
const TH_PTS=[[0,28],[10,18],[20,12],[30,8],[40,5.5],[50,4],[60,3],[70,2.2],[80,1.6]];
const thCurve=(()=>{
  const L=TH_PTS.map(p=>Math.log(p[1])),out=[];
  for(let i=0;i<TH_PTS.length-1;i++){
    const p0=L[Math.max(0,i-1)],p1=L[i],p2=L[i+1],p3=L[Math.min(L.length-1,i+2)];
    for(let k=0;k<10;k++){const t=k/10,t2=t*t,t3=t2*t;
      const v=0.5*((2*p1)+(-p0+p2)*t+(2*p0-5*p1+4*p2-p3)*t2+(-p0+3*p1-3*p2+p3)*t3);
      out.push([TH_PTS[i][0]+10*t,Math.exp(v)]);}
  }
  out.push([80,1.6]);return out;
})();
const TH_GRAPH=lineGraph({xMin:0,xMax:80,yMin:0,yMax:28,xTicks:[0,10,20,30,40,50,60,70,80],yTicks:[0,4,8,12,16,20,24,28],
  xLabel:'temperature θ / °C',yLabel:'resistance R / kΩ',points:thCurve,label:'Graph of the thermistor’s resistance against temperature: 28 kΩ at 0 °C, 12 kΩ at 20 °C, 8 kΩ at 30 °C, 4 kΩ at 50 °C, falling to 1.6 kΩ at 80 °C'}).svg;
const TH_AT={0:28,20:12,30:8,50:4};

/* ================= 1. WARM UP ================= */
{
  createPredict({host:act('overview','Predict','Night falls','An LDR and a 10 kΩ resistor are in series with a 6.0 V cell. In daylight the LDR’s resistance is about 1 kΩ; in the dark it is about 100 kΩ.'),
    q:'What happens to the potential difference across the LDR as it gets dark?',
    options:[
      {text:'It rises from about 0.5 V to nearly 6 V',correct:true},
      {text:'It falls from nearly 6 V to about 0.5 V',why:'In the dark the LDR’s resistance rises, so it takes a bigger share of the 6.0 V, not a smaller one.'},
      {text:'It stays at 3.0 V, half of the supply',why:'The pd is shared in the ratio of the resistances, not equally. Half each would need the LDR to match the 10 kΩ resistor.'},
      {text:'It becomes about 100 times as big',why:'Its share of the pd goes up, but the two pds always add up to the 6.0 V of the cell, so it can never pass 6.0 V.'}
    ],
    explain:'The supply pd is shared in the ratio of the resistances. In the dark the LDR has about [[100|110]] of the total resistance, so it gets about [[100|110]] of the 6.0 V, about 5.5 V. In daylight it gets about [[1|11]], about 0.5 V. This is how a night light knows when to switch on.'});
  goalsAct('overview',[
    {t:'Work out the pd across each part of a potential divider from the resistances, and the resistance needed for a given output',sp:'B.5'},
    {t:'Describe how the resistance of an LDR and a thermistor changes, and read it from a graph',sp:'B.5'},
    {t:'Explain which way the output pd goes as it gets lighter, darker, hotter or colder',sp:'B.5'},
    {t:'Choose where the sensor goes in a night light or a fire alarm, and how to change when it switches',sp:'B.5'},
    {t:'Explain what a voltmeter or a load across the output does, and why a potentiometer gives the full range of pd',sp:'B.5'}
  ]);
  pairFirstTwo('overview');
}
$$('#panel-overview .goals li').forEach(li=>{li.innerHTML=FR(li.innerHTML);});

/* ================= 2. POTENTIAL DIVIDERS ================= */
exploreFrameQ('divider','Share out the pd','Start with <b>Fixed</b>: the pd of the supply is shared between the two resistors in the ratio of their resistances, so the bigger resistor has the bigger share. Then try <b>Potentiometer</b> and drag the slider: V<sub>out</sub> goes all the way from 0 to the supply pd.',
  ANIM,LQ,'Potential divider animation: two resistors, an LDR, a thermistor or a potentiometer sharing the supply pd','potential divider');
quickCheck('divider','The share of the pd',[
  {title:'Three in a row',q:'Resistors of 2.0 kΩ, 4.0 kΩ and 6.0 kΩ are connected in series to a 12 V cell of negligible internal resistance. What is the pd across the 4.0 kΩ resistor?',
    options:[{text:'4.0 V',correct:true},
      {text:'2.0 V',why:'That is the share of the 2.0 kΩ resistor. The 4.0 kΩ resistor has [[4.0|12]] of the total resistance, so [[4.0|12]] of the 12 V.'},
      {text:'6.0 V',why:'That would be half of the supply. The share is [[4.0|12]] of the 12 V, a third.'},
      {text:'8.0 V',why:'8.0 V is the pd across the other two resistors together. The pds add up to 12 V.'}],
    explain:'The current is the same in every resistor, so each pd is in proportion to its resistance. The total is 12 kΩ, so the 4.0 kΩ resistor has [[4.0|12]] × 12 V = 4.0 V.'},
  {title:'Ten times bigger',q:'Both resistors of a potential divider are replaced by resistors ten times as large. What happens?',
    options:[{text:'V<sub>out</sub> stays the same; the current is ten times smaller',correct:true},
      {text:'V<sub>out</sub> becomes ten times larger; the current stays the same',why:'The current falls: the total resistance is ten times larger. V<sub>out</sub> depends only on the ratio of the resistances.'},
      {text:'V<sub>out</sub> becomes ten times smaller; so does the current',why:'Each resistance is ten times larger but the current is ten times smaller, so each pd, V = IR, is unchanged.'},
      {text:'V<sub>out</sub> and the current both stay the same',why:'The total resistance is ten times larger, so the current from the cell is ten times smaller.'}],
    explain:'The ratio of the two resistances is unchanged, so each still gets the same share of the supply pd. The total resistance is ten times larger, so the current is ten times smaller.'}
]);
// Q1: a rearrangement: the resistance needed for a given output, by the ratio of the pds (P2 HL May 2004 TZ2 QA3(c) kind).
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
// Q2: harder: the range a variable resistor in series gives (P1 SL Nov 2017 Q17, P2 HL Nov 2004 QB2(b) kinds), worked through the current.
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
calcAct('divider','Potential dividers','Give answers to 3 significant figures. Press New problems for another pair.',[calcFix(dv_q1,11),calcFix(dv_q2,12)]);
pairActs('divider',1,2);

/* ================= 3. LDRs AND THERMISTORS ================= */
createSortGame({host:act('sensors','Sort','Up or down?','What happens to the resistance? Drag each card into the right bin.'),
  cats:[{id:'u',label:'Resistance increases',color:'--accent',soft:'--accent-soft'},{id:'d',label:'Resistance decreases',color:'--good',soft:'--good-soft'}],
  items:[
    {id:'a',cat:'d',text:'An LDR is moved from a dim room into sunlight'},
    {id:'b',cat:'u',text:'A torch shining on an LDR is switched off'},
    {id:'c',cat:'d',text:'A thermistor is put in a beaker of boiling water'},
    {id:'d',cat:'u',text:'A thermistor is taken outside on a frosty night'},
    {id:'e',cat:'u',text:'The tungsten filament of a lamp heats up as the current rises'},
    {id:'f',cat:'d',text:'A thermistor is warmed in someone’s hand'},
    {id:'g',cat:'u',text:'A drone flies into a cloud and the light on its LDR dims'},
    {id:'h',cat:'d',text:'A street lamp’s LDR is lit by the rising Sun'}
  ]});
quickCheck('sensors','The shape of the graph',[
  {title:'An LDR',q:'Which graph shows how the resistance R of an LDR varies with the intensity of the light on it?',
    options:[{text:skG(DOWN,'R','light intensity'),correct:true},
      {text:skG(UP,'R','light intensity'),why:'More light frees more charge carriers in an LDR, so its resistance falls, not rises.'},
      {text:skG(LINE,'R','light intensity'),why:'The resistance falls, but not in a straight line, and it never reaches zero: it levels off in bright light.'},
      {text:skG(FLAT,'R','light intensity'),why:'That is a fixed resistor. An LDR’s resistance depends on the light.'}],
    explain:'An LDR’s resistance is very high in the dark and falls as the light gets brighter, steeply at first and then levelling off. It never reaches zero.'},
  {title:'A thermistor',q:'Which graph shows how the resistance R of a thermistor (the kind in these circuits) varies with temperature?',
    options:[{text:skG(DOWN,'R','temperature'),correct:true},
      {text:skG(UP,'R','temperature'),why:'That is a metal wire, such as a lamp’s filament. A thermistor’s resistance falls as it gets hotter.'},
      {text:skG(LINE,'R','temperature'),why:'The resistance falls, but along a curve, not a straight line, and it never reaches zero.'},
      {text:skG(FLAT,'R','temperature'),why:'That is a resistor whose resistance does not change with temperature.'}],
    explain:'The resistance of a thermistor falls as its temperature rises, steeply at low temperatures and more gently when it is hot (an NTC thermistor). Compare a metal wire, whose resistance rises as it gets hotter.'}
]);
sketchQs('sensors');
pairActs('sensors',0,1);
// Q1: read R from the graph, then the pd across it (P2 HL May 2015 TZ1 Q3(b) kind, forwards).
const th_q1=rnd=>{
  const th=calcPick(rnd,[0,20,30,50]),RT=TH_AT[th],e=calcPick(rnd,[6.0,9.0,12]),Rf=calcPick(rnd,[4.0,6.0,10,12]),Rt=RT+Rf,I=e/(Rt*1000),V=R3(I*RT*1000);
  const where=calcPick(rnd,['in a deep-sea probe’s sample chamber','on a Mars rover’s battery','in a robot’s motor housing','in a drone’s camera']);
  return {q:'The thermistor whose graph is shown is '+where+'. It is in series with a '+kf(Rf)+' kΩ resistor and a cell of emf '+vf(e)+' V and negligible internal resistance. The temperature is '+th+' °C. Use the graph to calculate the pd across the thermistor.'+
    cir({emf:vf(e)+' V',top:{k:'R',lab:kf(Rf)+' kΩ'},bot:{k:'TH',lab:''},alt:'A fixed resistor and a thermistor in series with a cell; the output is across the thermistor'}),unit:'V',answer:V,
    hints:['Read the thermistor’s resistance at '+th+' °C off the graph.','Total resistance, then I = [[ε|R]], then V = IR for the thermistor. Resistances in Ω.'],
    working:wk(['ε = '+vf(e)+' V','R<sub>fixed</sub> = '+kf(Rf)+' kΩ','θ = '+th+' °C','V<sub>T</sub> = ?'],
      ['from the graph, at '+th+' °C, R<sub>T</sub> = '+calcNum(RT)+' kΩ','R<sub>total</sub> = '+calcNum(RT)+' + '+kf(Rf),'R<sub>total</sub> = '+calcNum(Rt)+' kΩ = '+kO(Rt)+' Ω','ε = IR<sub>total</sub>',vf(e)+' = I × '+kO(Rt),'I = [['+vf(e)+'|'+kO(Rt)+']]','I = '+sci(I)+' A','V<sub>T</sub> = IR<sub>T</sub>','V<sub>T</sub> = '+sci(I)+' × '+kO(RT),'V<sub>T</sub> = '+c3(V)+' V'])};
};
// Q2: harder: from a voltmeter reading back to the temperature (P2 HL May 2015 TZ1 Q3(b)(i) kind).
const th_q2=rnd=>{
  const s=calcPick(rnd,[[9.0,6,12,20],[6.0,4,8,30],[12,4,4,50],[9.0,4,8,30],[6.0,2,4,50],[12,6,12,20],[12,4,28,0],[9.0,3,12,20]]);
  const e=s[0],Rf=s[1],RT=s[2],th=s[3],Vf=R4(e*Rf/(Rf+RT)),VT=R4(e-Vf),nm=calcPick(rnd,NAMES);
  return {q:nm+' puts the thermistor whose graph is shown in series with a '+calcNum(Rf)+'.0 kΩ resistor and a cell of emf '+vf(e)+' V and negligible internal resistance. A voltmeter across the fixed resistor reads '+vf(Vf)+' V. Use the graph to find the temperature of the thermistor.'+
    cir({emf:vf(e)+' V',top:{k:'TH',lab:''},bot:{k:'R',lab:calcNum(Rf)+'.0 kΩ'},out:'V',alt:'A thermistor and a fixed resistor in series with a cell; a voltmeter across the fixed resistor'}),unit:'°C',answer:th,
    hints:['The pd across the thermistor is ε minus the voltmeter reading.','The pds are in the ratio of the resistances: [[R<sub>T</sub>|R<sub>fixed</sub>]] = [[V<sub>T</sub>|V<sub>fixed</sub>]]. Then read the temperature for that resistance off the graph.'],
    working:wk(['ε = '+vf(e)+' V','R<sub>fixed</sub> = '+calcNum(Rf)+'.0 kΩ','V<sub>fixed</sub> = '+vf(Vf)+' V','θ = ?'],
      ['V<sub>T</sub> = ε − V<sub>fixed</sub>','V<sub>T</sub> = '+vf(e)+' − '+vf(Vf),'V<sub>T</sub> = '+vf(VT)+' V','[[R<sub>T</sub>|R<sub>fixed</sub>]] = [[V<sub>T</sub>|V<sub>fixed</sub>]]','[[R<sub>T</sub>|'+calcNum(Rf)+'.0]] = [['+vf(VT)+'|'+vf(Vf)+']]','R<sub>T</sub> = [['+vf(VT)+' × '+calcNum(Rf)+'.0|'+vf(Vf)+']]','R<sub>T</sub> = '+calcNum(RT)+' kΩ','from the graph, R<sub>T</sub> = '+calcNum(RT)+' kΩ at θ = '+th+' °C'])};
};
calcAct('sensors','Use the thermistor’s graph','Read the resistance off the graph. Give pds to 3 significant figures. Press New problems for another pair.',[calcFix(th_q1,21),calcFix(th_q2,22)],TH_GRAPH);

/* ================= 4. WHICH WAY? ================= */
createReorder({host:act('which','Order','More light on the LDR','An LDR and a fixed resistor are in series with a cell. A voltmeter is across the fixed resistor. Put the explanation in order. Drag a row or use the arrows.'),
  steps:[
    {id:'a',text:'The intensity of the light on the LDR increases'},
    {id:'b',text:'so the resistance of the LDR decreases'},
    {id:'c',text:'so the total resistance of the circuit decreases'},
    {id:'d',text:'so the current in the circuit increases'},
    {id:'e',text:'so the pd across the fixed resistor, V = IR, increases'},
    {id:'f',text:'so the voltmeter reading increases, and the pd across the LDR decreases, as the two pds add up to the emf'}
  ],constraints:chain(['a','b','c','d','e','f'])});
quickCheck('which','What happens to the readings?',[
  {title:'Getting colder',ctx:cir({emf:'6.0 V',top:{k:'TH',lab:''},bot:{k:'R',lab:'R'},out:'V',alt:'A thermistor and a fixed resistor in series with a cell; a voltmeter across the fixed resistor'}),
    q:'The temperature of the thermistor falls. What happens to the voltmeter reading?',
    options:[{text:'It decreases',correct:true},
      {text:'It increases',why:'As it gets colder the thermistor’s resistance increases, so the thermistor takes a bigger share of the emf and the fixed resistor a smaller one.'},
      {text:'It stays the same',why:'The thermistor’s resistance changes with temperature, so the shares of the emf change too.'},
      {text:'It falls to zero',why:'The fixed resistor’s share gets smaller, but there is still a current, so its pd is not zero.'}],
    explain:'Colder means a larger thermistor resistance, so a larger total resistance and a smaller current. The pd across the fixed resistor, V = IR, decreases: the thermistor is a larger fraction of the total resistance.'},
  {title:'Getting darker',ctx:cir({emf:'9.0 V',amm:true,top:{k:'R',lab:'R'},bot:{k:'LDR',lab:''},out:'V',alt:'A fixed resistor and an LDR in series with a cell and an ammeter; a voltmeter across the LDR'}),
    q:'The light on the LDR gets dimmer. What happens to the readings?',
    options:[{text:'Ammeter decreases, voltmeter increases',correct:true},
      {text:'Ammeter increases, voltmeter increases',why:'The LDR’s resistance rises in dim light, so the total resistance rises and the current falls.'},
      {text:'Ammeter decreases, voltmeter decreases',why:'The current falls, but the LDR is now a bigger fraction of the total resistance, so its share of the emf rises.'},
      {text:'Ammeter increases, voltmeter decreases',why:'That is what happens when the light gets brighter.'}],
    explain:'In dim light the LDR’s resistance increases. The total resistance increases, so the current (the ammeter) decreases. The pd across the fixed resistor, IR, decreases, so the pd across the LDR (the voltmeter), ε − IR, increases.'},
  {title:'Raise the reading',ctx:cir({emf:'6.0 V',top:{k:'R',lab:'R'},bot:{k:'LDR',lab:''},out:'V',alt:'A fixed resistor and an LDR in series with a cell; a voltmeter across the LDR'}),
    q:'Which change increases the voltmeter reading?',
    options:[{text:'Covering part of the LDR',correct:true},
      {text:'Shining a brighter light on the LDR',why:'More light lowers the LDR’s resistance, so its share of the emf, and the reading, decrease.'},
      {text:'Using a fixed resistor of larger resistance',why:'A larger fixed resistance makes the LDR a smaller fraction of the total, so its share of the emf decreases.'},
      {text:'Adding a second LDR in parallel with the first',why:'Two in parallel have a smaller resistance than one, so the share across them decreases.'}],
    explain:'Covering the LDR raises its resistance, so it becomes a larger fraction of the total resistance and takes a larger share of the emf.'}
]);

/* ================= 5. SENSOR CIRCUITS ================= */
exploreFrameQ('design','Build it: night light, fire alarm, frost warning','A task is dealt. Decide whether the sensor goes at the top or the bottom, then press <b>Go</b>: the light or the temperature changes, the graph of V<sub>out</sub> is drawn and the lamp or alarm switches, or does not.',
  ANIM,'show=build&'+LQ,'Potential divider design tasks: put the LDR or thermistor at the top or the bottom so the lamp or alarm switches at the right time','potential divider');
quickCheck('design','Design questions',[
  {title:'A fire alarm',q:'An alarm sounds when the pd across it rises above 4.0 V. It is connected across one part of a potential divider made of a thermistor and a fixed resistor on a 6.0 V supply. Where should it go so that it sounds when it gets hot?',
    options:[{text:'Across the fixed resistor: as the thermistor heats, its share of the emf falls, so the fixed resistor’s share rises',correct:true},
      {text:'Across the thermistor: as it heats, its resistance rises, so its share of the emf rises',why:'A thermistor’s resistance falls as it gets hotter, so its share of the emf falls.'},
      {text:'Across the thermistor: as it heats, its resistance falls, so its share of the emf rises',why:'A smaller resistance takes a smaller share of the emf, not a bigger one.'},
      {text:'Across the fixed resistor: its resistance rises as the circuit warms, so its share rises',why:'The fixed resistor’s resistance does not change. Its share rises because the thermistor’s resistance falls.'}],
    explain:'Hotter: the thermistor’s resistance falls, so the total resistance falls and the current rises. The pd across the fixed resistor, IR, rises past 4.0 V and the alarm sounds. So the thermistor goes at the top and the alarm across the fixed resistor at the bottom.'},
  {title:'Too early',q:'A night light has an LDR at the bottom of a divider, with a variable resistor at the top. The lamp comes on when the pd across the LDR reaches 4.0 V, but it comes on too early, while it is still quite light. What should be changed?',
    options:[{text:'Increase the resistance of the variable resistor',correct:true},
      {text:'Decrease the resistance of the variable resistor',why:'Then the LDR is a larger fraction of the total resistance at every light level, so 4.0 V is reached even earlier.'},
      {text:'Swap the LDR and the variable resistor',why:'Then the pd across the bottom part rises as it gets lighter: the lamp would come on in the light.'},
      {text:'Use a cell of larger emf',why:'With a larger emf the LDR reaches 4.0 V with a smaller share, so with a smaller resistance: it comes on even earlier.'}],
    explain:'The lamp comes on when the LDR has a fixed share of the emf, so when R<sub>LDR</sub> is a fixed multiple of the variable resistor’s resistance. A larger variable resistance means the LDR’s resistance must be larger, so it must be darker before the lamp comes on.'}
]);

// TODO 6u (1), 30 Nov 2026: the Circuit Builder's sensor questions (?set=sensors): build a divider with an ammeter in series and a
// voltmeter across R₂ (the B.5 draw-the-circuit task, as in P2 HL Nov 2011 QB3 Part 1(d)), predict V_out, and which way it goes
exploreFrameQ('design','Build it yourself','Build each circuit on the board from the tray, wiring terminal to terminal, then switch on. Predict which way the meter reading goes before you press <b>Go</b>.',
  'animations/circuit-builder.html','show=predict&set=sensors&'+LQ,'Circuit builder: build potential divider and sensor circuits, switch on and read the meters','circuit builder');

/* ================= 6. METERS AND LOADS ================= */
quickCheck('loads','Real meters and the full range',[
  {title:'A voltmeter across the output',q:'Why should a voltmeter connected across part of a potential divider have a very high resistance?',
    options:[{text:'So it takes very little current and barely lowers the resistance of the part it is across',correct:true},
      {text:'So it takes a bigger share of the pd and gives a larger, more accurate reading',why:'The voltmeter is in parallel with the part it measures, so it takes the same pd. A high resistance stops it changing that pd.'},
      {text:'So the current in the potential divider increases and the reading is easier to see',why:'A voltmeter of low resistance would increase the current. That is what changes the reading.'},
      {text:'So it does not overheat when the pd across it is large',why:'It is about the circuit, not the meter: a low resistance in parallel lowers the resistance of that part and its share of the pd.'}],
    explain:'A voltmeter in parallel with a resistor makes a combination of lower resistance. If the voltmeter’s resistance is not much larger than the resistor’s, that part becomes a smaller fraction of the total, and the voltmeter reads less than the pd without it. An ideal voltmeter has infinite resistance.'},
  {title:'Down to zero',q:'A lamp is in series with a variable resistor and a cell. Why can the pd across the lamp never be made zero this way?',
    options:[{text:'Even at its largest resistance, the variable resistor only takes part of the emf; the lamp keeps a share',correct:true},
      {text:'A variable resistor cannot carry a current when it is set to its largest resistance',why:'There is still a current at its largest resistance: the circuit is complete, so the lamp still has a share of the emf.'},
      {text:'The resistance of the lamp falls to zero when the current is small',why:'A cold filament has a smaller resistance, but not zero, and that is not why the pd cannot reach zero.'},
      {text:'The cell’s internal resistance always takes the rest of the emf',why:'The cell can be ideal and the lamp still keeps a share: the emf is shared between the lamp and the variable resistor.'}],
    explain:'In series the emf is shared between the lamp and the variable resistor, so the lamp always has a share, smallest when the variable resistor is at its largest. With the lamp across a potentiometer (a potential divider) instead, the slider can take its pd from zero up to the full emf.'}
]);
// Q1: a voltmeter that is not ideal (P1 HL Nov 2014 Q19 kind).
const ld_q1=rnd=>{
  const e=calcPick(rnd,[5.0,6.0,9.0,12]),R=calcPick(rnd,[10,20,50,100]),k=calcPick(rnd,[[1,1],[1,0.5],[2,1],[1,2]]),R1=R*k[0],R2=R,RV=R*k[1]*(rnd()<0.5?1:2);
  const Rp=R2*RV/(R2+RV),Rt=R1+Rp,I=e/(Rt*1000),V=R3(I*Rp*1000),V0=R3(e*R2/(R1+R2));
  return {q:(R1===R2?'Two '+R2+' kΩ resistors are':'Resistors of '+R1+' kΩ and '+R2+' kΩ are')+' in series with a cell of emf '+vf(e)+' V and negligible internal resistance. A voltmeter of resistance '+RV+' kΩ is connected across the '+R2+' kΩ resistor. Calculate the reading on the voltmeter. (An ideal voltmeter would read '+v2(V0)+' V.)'+
    cir({emf:vf(e)+' V',top:{k:'R',lab:R1+' kΩ'},bot:{k:'R',lab:R2+' kΩ'},out:'V',outLab:RV+' kΩ',alt:'Two resistors in series with a cell; a voltmeter of stated resistance across the lower resistor'}),unit:'V',answer:V,
    hints:['The voltmeter and the '+R2+' kΩ resistor are in parallel: [[1|R]] = [[1|R₁]] + [[1|R₂]].','Then the total resistance, the current from the cell, and V = IR for the parallel combination.'],
    working:wk(['ε = '+vf(e)+' V','R₁ = '+R1+' kΩ','R₂ = '+R2+' kΩ','R<sub>V</sub> = '+RV+' kΩ','V = ?'],
      ['[[1|R<sub>p</sub>]] = [[1|R₂]] + [[1|R<sub>V</sub>]]','[[1|R<sub>p</sub>]] = [[1|'+R2+']] + [[1|'+RV+']]','R<sub>p</sub> = '+c4(Rp)+' kΩ','R<sub>total</sub> = '+R1+' + '+c4(Rp),'R<sub>total</sub> = '+c4(Rt)+' kΩ = '+kO(Rt)+' Ω','ε = IR<sub>total</sub>',vf(e)+' = I × '+kO(Rt),'I = [['+vf(e)+'|'+kO(Rt)+']]','I = '+sci(I)+' A','V = IR<sub>p</sub>','V = '+sci(I)+' × '+kO(Rp),'V = '+c3(V)+' V'])};
};
// Q2: harder: a lamp across the lower part of a potentiometer (P2 HL Nov 2004 QB2 Part 1(f) kind).
const ld_q2=rnd=>{
  const e=calcPick(rnd,[3.0,6.0,12]),Rp0=calcPick(rnd,[20,40,60]),f=calcPick(rnd,[0.25,0.5,0.75]),RL=calcPick(rnd,[5,10,12,15,20]);
  const Rlow=Rp0*f,Rup=Rp0-Rlow,Rp=Rlow*RL/(Rlow+RL),Rt=Rup+Rp,I=e/Rt,V=R3(I*Rp);
  const what=calcPick(rnd,['a lamp','a small heater','a robot’s LED panel']);
  return {q:'A potentiometer of total resistance '+Rp0+' Ω is connected across a cell of emf '+vf(e)+' V and negligible internal resistance. The slider is set so that the lower part is '+calcNum(Rlow)+' Ω and the upper part '+calcNum(Rup)+' Ω. '+what[0].toUpperCase()+what.slice(1)+' of resistance '+RL+' Ω is connected between the slider and the lower end. Calculate the pd across it.'+
    cirPot({emf:vf(e)+' V',f:f,up:calcNum(Rup)+' Ω',low:calcNum(Rlow)+' Ω',lamp:RL+' Ω',box:what!=='a lamp',alt:'A potentiometer across a cell, with a load between its slider and the lower end'}),unit:'V',answer:V,
    hints:['The load is in parallel with the lower part of the potentiometer, not the whole of it.','Find their combined resistance, add the upper part, then the current and V = IR.'],
    working:wk(['ε = '+vf(e)+' V','lower part = '+calcNum(Rlow)+' Ω','upper part = '+calcNum(Rup)+' Ω','R<sub>load</sub> = '+RL+' Ω','V = ?'],
      ['[[1|R<sub>p</sub>]] = [[1|'+calcNum(Rlow)+']] + [[1|'+RL+']]','R<sub>p</sub> = '+c4(Rp)+' Ω','R<sub>total</sub> = '+calcNum(Rup)+' + '+c4(Rp),'R<sub>total</sub> = '+c4(Rt)+' Ω','ε = IR<sub>total</sub>',vf(e)+' = I × '+c4(Rt),'I = [['+vf(e)+'|'+c4(Rt)+']]','I = '+c4(I)+' A','V = IR<sub>p</sub>','V = '+c4(I)+' × '+c4(Rp),'V = '+c3(V)+' V'])};
};
calcAct('loads','Loads on the output','Give answers to 3 significant figures. Press New problems for another pair.',[calcFix(ld_q1,31),calcFix(ld_q2,32)]);

/* ================= 7. EXAM ================= */
// One original structured question (not from a paper): a frost heater on a Mars rover. 6.0 V, 4.0 kΩ fixed resistor at the top,
// thermistor at the bottom, 12 kΩ at −20 °C. I = 3.75 × 10⁻⁴ A, V_out = 4.5 V; heater input 12 kΩ across the thermistor:
// R_p = 6.0 kΩ, I = 6.0 × 10⁻⁴ A, V_out = 3.6 V. The heater control switches on above 4.0 V, when R_T = 2 × R_fixed.
explainAct('exam','A frost heater on a Mars rover','A Mars rover keeps its batteries warm at night. A thermistor is in series with a 4.0 kΩ resistor and a cell of emf 6.0 V and negligible internal resistance. The output pd V<sub>out</sub> is taken across the thermistor, and the heater switches on when V<sub>out</sub> is greater than 4.0 V. At −20 °C the resistance of the thermistor is 12 kΩ. Write your answer to each part, then open the model answer.',[
  {n:'(a)',q:'Calculate the current in the cell at −20 °C.',m:2,a:['R = 4.0 + 12 = 16 kΩ','I = [[6.0|16 × 10³]] = 3.75 × 10⁻⁴ A']},
  {n:'(b)',q:'Show that V<sub>out</sub> is 4.5 V at −20 °C.',m:1,a:['V = IR = 3.75 × 10⁻⁴ × 12 × 10³ = 4.5 V (or [[12|16]] × 6.0 = 4.5 V)']},
  {n:'(c)',q:'The temperature rises. State and explain what happens to V<sub>out</sub>.',m:3,a:['the resistance of the thermistor decreases','so the total resistance decreases and the current increases','so the pd across the 4.0 kΩ resistor increases and V<sub>out</sub> decreases (the thermistor is a smaller fraction of the total resistance)']},
  {n:'(d)',q:'The heater must switch on at a lower temperature. Suggest how the 4.0 kΩ resistor should be changed, and explain why.',m:2,a:['replace it with a resistor of larger resistance','V<sub>out</sub> reaches 4.0 V when R<sub>T</sub> is twice the fixed resistance, so a larger fixed resistance needs a larger R<sub>T</sub>, which means a lower temperature']},
  {n:'(e)',q:'The heater’s control circuit has a resistance of 12 kΩ and is connected across the thermistor. Determine V<sub>out</sub> at −20 °C now, and comment on whether the heater switches on.',m:3,a:['[[1|R]] = [[1|12]] + [[1|12]], so the parallel combination is 6.0 kΩ','I = [[6.0|(4.0 + 6.0) × 10³]] = 6.0 × 10⁻⁴ A, so V<sub>out</sub> = 6.0 × 10⁻⁴ × 6.0 × 10³ = 3.6 V','3.6 V is less than 4.0 V, so the heater does not switch on: the load lowers the resistance of that part of the divider']},
  {n:'(f)',q:'Explain why the power transferred by the cell increases as the temperature rises.',m:1,a:['the total resistance decreases so the current increases, and P = εI increases (or P = [[ε²|R]] with R decreasing)']}
]);

/* ================= 8. SUM UP ================= */
{
  wordBox('sumup','Sharing the pd',['In a potential divider the ',['a1','current'],' is the same in both resistors, so the supply pd is shared in the ratio of their ',['a2','resistances'],
    '. The resistor with the ',['a3','larger'],' resistance has the larger share. A ',['a4','potentiometer'],' can give any output from zero up to the emf.'],['smaller','power','variable resistor']);
  wordBox('sumup','Sensors',['When the light on an LDR gets brighter, its resistance ',['b1','falls'],'. When a thermistor gets colder, its resistance ',['b2','rises'],
    '. If a sensor’s resistance falls, the total resistance falls, the current ',['b3','rises'],' and the pd across the fixed resistor ',['b4','rises'],'.'],['stays the same','falls to zero','doubles']);
  wordBox('sumup','Meters and loads',['A voltmeter across part of a divider should have a very ',['c1','high'],' resistance. A load or meter in ',['c2','parallel'],
    ' with a resistor makes that part’s resistance ',['c3','lower'],', so the pd across it is less than before.'],['low','series','higher']);
  pairFirstTwo('sumup');
}
