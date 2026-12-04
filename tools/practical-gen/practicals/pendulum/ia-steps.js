/* ================= IA TAB: the questions (steps 1 to 9) =================
   Each iaQ() names its step, its report section, the checklist items it covers (ck), its fields and a check().
   check(g) gets g(fieldKey) and returns iaOk(msg) or iaBad(msg). own:true = depends on the student's own data (re-asked if the data change).
   fuzzy:true = a typed answer matched by keywords, so after two misses the student may say a teacher has checked it. */
const iaStepOpts=()=>IA_MODEL.steps.map((s,i)=>[s.id,'Step '+(i+1)+': '+s.text.replace(/\s+/g,' ').slice(0,95)+(s.text.length>95?'…':'')]);
const iaTag=t=>IA_MODEL.steps.find(s=>s.tags.indexOf(t)>=0)||{id:'?'};
const needRaw=()=>iaIsOk('d.raw')?null:'Enter and check your raw data in step 3 first.';
const needUnc=()=>(iaIsOk('u.use')?null:'Answer the uncertainty questions in step 2 first.');
const needAn=()=>(iaIsOk('an.fit')&&iaIsOk('an.max')&&iaIsOk('an.min')&&iaIsOk('an.dm')&&iaIsOk('an.dc'))?null:'Finish step 7 first: your gradient, intercept and max and min lines are needed here.';

/* ---------- step 1: the model method (find it) ---------- */
function iaPick(id,ck,prompt,tag,good,bad){
  iaQ({id,step:1,sec:'meth',ck,prompt,fields:[{k:'a',t:'sel',opts:iaStepOpts}],
    check:g=>!g('a')?iaBad('Pick a step first.'):(g('a')===iaTag(tag).id?iaOk(good):iaBad(bad))});
}
iaPick('m.range',['M1'],'Which step of the method states the range of the independent variable, with its units?','range','That is the step that gives the range of l and the interval between lengths.','Look for the step that says how long and how short the pendulum gets, and in what size of steps.');
iaQ({id:'m.points',step:1,sec:'meth',ck:['M2'],prompt:'How many different lengths does the method use? The checklist asks for at least six, ideally eight or more.',fields:[{k:'v',t:'num',w:'90px'}],
  check:g=>{const v=iaN(g('v'));if(!isFinite(v))return iaBad('Type a whole number.');return v===IA_MODEL.lengths.length?iaOk('That meets the minimum of six, over a range of '+iaFmt(IA_MODEL.lengths[IA_MODEL.lengths.length-1],3)+' m to '+iaFmt(IA_MODEL.lengths[0],3)+' m.'):iaBad('Count the lengths in the step that gives the range.');}});
iaQ({id:'m.repeats',step:1,sec:'meth',ck:['M3'],prompt:'How many times is the timing repeated at each length?',fields:[{k:'v',t:'num',w:'90px'}],
  check:g=>{const v=iaN(g('v'));if(!isFinite(v))return iaBad('Type a whole number.');return v===IA_MODEL.repeats?iaOk('That meets the checklist minimum of three repeats.'):iaBad('Look for the step about repeating the timing.');}});
iaPick('m.fid',['M4'],'Which step makes sure the stopwatch is started and stopped at the same point every time?','fiducial','A fiducial marker like this makes the timings reliable.','Look for the step that gives you a fixed point to start and stop at.');
iaPick('m.nosc',['M4'],'Which step reduces the effect of reaction time on the period?','nosc','Timing many oscillations makes the reaction-time uncertainty a small fraction of the time.','Look for the step where you time more than one swing.');
iaQ({id:'m.diag',step:1,sec:'meth',ck:['M5'],prompt:'On the diagram, l is measured from the pivot to which point on the bob?',
  fields:[{k:'a',t:'sel',opts:[['centre','the centre of the bob'],['bottom','the bottom of the bob'],['top','the top of the bob, where the thread is tied'],['clamp','the top of the stand']]}],
  check:g=>!g('a')?iaBad('Pick one.'):g('a')==='centre'?iaOk('The bob swings about its centre of mass, so l runs from the pivot to the centre of the bob.'):iaBad('Look at the arrow for l, and at step 3 of the method.')});
iaQ({id:'m.fig',step:1,sec:'meth',ck:['M5'],fuzzy:true,prompt:'Write the caption you would put under the diagram: the figure number, then a descriptive title.',fields:[{k:'a',t:'text',ph:'Figure 1: …'}],
  check:g=>{const t=g('a').trim();if(!/^(figure|fig\.?)\s*\d+\s*[:.\-–]\s*\S/i.test(t))return iaBad('Start with "Figure" and its number, then a colon and the title.');if(iaWords(t.replace(/^(figure|fig\.?)\s*\d+\s*[:.\-–]/i,''))<3)return iaBad('Make the title descriptive: say what the diagram shows.');return iaOk('A numbered caption with a descriptive title.');}});
iaPick('m.hazard',['M6'],'Which step deals with hazards, and with ethical and environmental issues?','hazard','Hazards, how they are reduced and "no ethical or environmental issues" are all stated.','Look for the step that names something that could go wrong and what stops it.');

/* ---------- step 2: variables table and theoretical uncertainty ---------- */
const IA_CTRL=[
  {id:'size',name:/size|shape|radius|diameter|surface/i,why:/air|drag|damp|resistance|energy|slow|amplitude/i,how:/same|spherical|dense|compact|keep|constant|one bob/i},
  {id:'mass',name:/mass|weight|\bbob\b/i,why:/air|drag|damp|centre of mass|center of mass|fair|one variable|only (one|the)|same pendulum|not depend|independent|period (does|do)n.?t/i,how:/same bob|same mass|one bob|use the same|balance|weigh|not change|keep|constant|fixed|every/i},
  {id:'angle',name:/amplitude|angle|release|displacement|initial/i,why:/small|10|approximat|period (depends|increases|is longer|changes)|longer|simple harmonic|shm|sin\b|not shm/i,how:/protractor|mark|card|template|same (release|angle|point|position)|measure|check|release from|less than|<\s*10|5/i},
  {id:'string',name:/string|thread|cord|rope|material|stretch/i,why:/length|stretch|extension|l (change|vary)|mass|inextensible|period/i,how:/same (string|thread)|one (string|thread)|inextensible|cotton|not stretch|thin|check|constant|keep/i},
  {id:'pivot',name:/pivot|clamp|support|stand|suspension/i,why:/slip|length|l (change|vary)|friction|energy|swing|move|fixed|wobble|period/i,how:/clamp|tighten|wood|cork|block|g-clamp|fix|lock|firm|secure|same/i},
  {id:'n',name:/number of (oscillations|swings|cycles)|oscillations (timed|counted)|\bn\b|timing/i,why:/uncertaint|reaction|percentage|fraction|accura|precision|fair|reliab|compar|same/i,how:/10|ten|same number|always|every|count|keep|constant|fixed/i},
  {id:'place',name:/location|place|gravit|\bg\b|draught|air (flow|movement)|temperature|room|environment/i,why:/g\b|gravit|draught|air|disturb|temperature|period|random/i,how:/same (place|room|location|bench)|shield|door|window|screen|close|still|indoors|draught/i}
];
const iaCat=n=>IA_CTRL.find(c=>c.name.test(n||''));
const IA_UNITM=/\(\s*m\s*\)|\bm\b|metre|meter|\bcm\b|\bmm\b/i, IA_UNITS=/\(\s*s\s*\)|\bs\b|second/i;
iaQ({id:'v.iv',step:2,sec:'var',ck:['V1'],fuzzy:true,label:'Independent variable',fields:[{k:'name',t:'area',label:'Independent variable and unit'},{k:'how',t:'area',label:'How it is changed and measured'}],
  check:g=>{const nm=g('name'),h=g('how'),m=[];
    if(!/length|\bl\b/i.test(nm))m.push('Name the quantity you change on purpose.');else if(!IA_UNITM.test(nm))m.push('Give the unit as well as the name.');
    if(!(/(shorten|lengthen|change|adjust|vary|alter|move|different|decrease|reduce|increase)/i.test(h)&&/(thread|string|length|clamp)/i.test(h)))m.push('Say what you actually do to the apparatus to change it.');
    if(!/rule|ruler|metre|meter|measure/i.test(h))m.push('Say what you measure it with.');
    return m.length?iaBad(m.join(' ')):iaOk('Variable, unit, how it is changed and how it is measured are all there.');}});
iaQ({id:'v.dv',step:2,sec:'var',ck:['V2'],fuzzy:true,label:'Dependent variable',fields:[{k:'name',t:'area',label:'Dependent variable and unit'},{k:'how',t:'area',label:'How it is measured'}],
  check:g=>{const nm=g('name'),h=g('how'),m=[];
    if(!/period|\bT\b/.test(nm)&&!/period/i.test(nm))m.push('Name the quantity that you measure as the result of changing l.');else if(!IA_UNITS.test(nm))m.push('Give its unit.');
    if(!/stopwatch|timer|stop.?watch|clock/i.test(h))m.push('Say what you time it with.');
    if(!(/(oscillation|swing|cycle)/i.test(h)&&/\b(10|ten|n|many|several|20|twenty)\b/i.test(h)))m.push('Say how many oscillations you time.');
    if(!/divid|÷|\/\s*(10|n)|t\s*\/\s*n|per oscillation|one oscillation|mean/i.test(h))m.push('Say how you get from the time for n oscillations to the period.');
    return m.length?iaBad(m.join(' ')):iaOk('Variable, unit, instrument, number of oscillations and the step to T are all there.');}});
['v.c1','v.c2','v.c3'].forEach((id,ix)=>iaQ({id,step:2,sec:'var',ck:['V3','V4'],fuzzy:true,label:'Control variable '+(ix+1),
  fields:[{k:'name',t:'area',label:'Control variable '+(ix+1)},{k:'how',t:'area',label:'How it is kept constant'},{k:'why',t:'area',label:'Why it must be kept constant'}],
  check:g=>{
    const cat=iaCat(g('name'));
    if(!g('name').trim())return iaBad('Name something that could change the swing and must be kept the same.');
    if(!cat)return iaBad('That is not one of the control variables I know for this experiment. Think about what else could change the swing besides l.');
    const dup=['v.c1','v.c2','v.c3'].filter(o=>o!==id).some(o=>{const c=iaCat(iaGet(o,'name'));return c&&c.id===cat.id;});
    if(dup)return iaBad('You have already used that one in another row. Choose a different variable.');
    const m=[];
    if(iaWords(g('how'))<4||!cat.how.test(g('how')))m.push('Say what you actually do to keep it constant, and how you check it.');
    if(iaWords(g('why'))<5||!cat.why.test(g('why')))m.push('Say what would go wrong, for T or for measuring l, if it changed.');
    return m.length?iaBad(m.join(' ')):iaOk('A control variable with how it is kept constant and why.');}}));
iaQ({id:'u.l',step:2,sec:'var',ck:['V5'],bump:true,fields:[{k:'v',t:'num',w:'110px',label:'Metre rule: uncertainty in l',unit:'± m'}],
  check:g=>{const v=iaN(g('v'));if(!isFinite(v))return iaBad('Type a number, in metres.');
    if(iaClose(v,0.0005,0,1e-9)||iaClose(v,0.001,0,1e-9))return iaOk('A metre rule reads to 1 mm, so ± 0.5 mm or ± 1 mm is right.');
    if(v>=0.005)return iaBad('That is a centimetre or more. A metre rule is marked in millimetres: write the uncertainty in metres.');
    return iaBad('Think about the smallest division on the metre rule.');}});
iaQ({id:'u.t',step:2,sec:'var',ck:['V5'],bump:true,fields:[{k:'v',t:'num',w:'110px',label:'Stopwatch: uncertainty from its resolution',unit:'± s'}],
  check:g=>{const v=iaN(g('v'));if(!isFinite(v))return iaBad('Type a number, in seconds.');
    if(iaClose(v,0.01,0,1e-9)||iaClose(v,0.005,0,1e-9))return iaOk('The stopwatch shows hundredths of a second, so its resolution uncertainty is ± 0.01 s (or ± 0.005 s).');
    return iaBad('Look at the last digit that your stopwatch displays.');}});
iaQ({id:'u.react',step:2,sec:'var',ck:['V6'],bump:true,fields:[{k:'v',t:'num',w:'110px',label:'Your reaction time when starting and stopping the watch',unit:'± s'}],
  check:g=>{const v=iaN(g('v'));if(!isFinite(v))return iaBad('Type a number, in seconds.');
    if(v>=0.1&&v<=0.4)return iaOk('That is a sensible estimate of a human reaction time.');
    return iaBad(v<0.1?'That is quicker than a human can react to a stopwatch. Try a ruler-drop test, or use a typical value.':'That is slower than a typical reaction time. Try a ruler-drop test, or use a typical value.');}});
iaQ({id:'u.use',step:2,sec:'var',ck:['V6'],bump:true,need:()=>(isFinite(iaN(iaGet('u.t','v')))&&isFinite(iaN(iaGet('u.react','v')))?null:'Answer the three questions above first.'),
  fields:[{k:'a',t:'sel',opts:()=>{const a=iaN(iaGet('u.t','v')),b=iaN(iaGet('u.react','v'));return [['res','The stopwatch resolution, ± '+iaFmt(a,2)+' s'],['react','My reaction time, ± '+iaFmt(b,2)+' s'],['sum','The two added together, ± '+iaFmt(a+b,3)+' s']];}}],
  prompt:'Which uncertainty do you use for each timing t, the theoretical one before you look at your repeats?',
  check:g=>{const a=iaN(iaGet('u.t','v')),b=iaN(iaGet('u.react','v')),want=b>=a?'react':'res';
    if(!g('a'))return iaBad('Pick one.');
    return g('a')===want?iaOk('The larger of the instrument and reaction-time uncertainties is used.'):iaBad('Compare the two values. Which is larger, and which does the checklist say to use?');}});

/* ---------- step 3: raw data ---------- */
iaQ({id:'d.raw',step:3,sec:'data',ck:['D1','D2','D3'],own:false,bump:true,custom:true,fields:[],need:()=>(iaIsOk('u.use')&&iaIsOk('u.l')?null:'Finish step 2 first: the uncertainties go in the column headings.'),
  check:()=>{
    const {n,rows}=iaRaw(),m=[],lres=IA_MODEL.res.l,tres=IA_MODEL.res.t,ldp=iaDp(String(lres)),tdp=iaDp(String(tres));
    if(!isFinite(n)||n<IA_MODEL.n||n!==Math.round(n))m.push('n must be a whole number of at least '+IA_MODEL.n+': timing fewer swings lets reaction time spoil T.');
    const full=rows.filter(r=>isFinite(r.l)&&r.ts.length>=IA_MODEL.repeats);
    if(full.length<6)m.push('You need at least six lengths, each with at least '+IA_MODEL.repeats+' timings. Complete rows so far: '+full.length+'.');
    const part=rows.filter(r=>!(isFinite(r.l)&&r.ts.length>=IA_MODEL.repeats));
    if(part.length)m.push('Row '+(part[0].i+1)+' is not finished (a length and at least '+IA_MODEL.repeats+' timings). Finish it or clear it.');
    if(full.length>=2){const ls=full.map(r=>r.l);if(Math.max.apply(null,ls)<2*Math.min.apply(null,ls))m.push('Your longest length is less than twice your shortest. Spread the lengths over a wider range.');}
    const badL=rows.filter(r=>r.ls&&iaDp(r.ls)!==ldp),badT=[];rows.forEach(r=>r.tss.forEach((s,j)=>{if(iaDp(s)!==tdp)badT.push('row '+(r.i+1)+', t'+(j+1));}));
    if(badL.length)m.push('Record l to the resolution of the ruler ('+ldp+' decimal places in metres). Check row '+(badL[0].i+1)+'.');
    if(badT.length)m.push('Record t to the resolution of the stopwatch ('+tdp+' decimal places). Check '+badT[0]+'.');
    if(isFinite(n)&&!m.length)full.forEach(r=>{const tb=r.ts.reduce((a,b)=>a+b,0)/r.ts.length,g=4*Math.PI*Math.PI*r.l*n*n/(tb*tb);if(g<7||g>13)m.push('Row '+(r.i+1)+': these readings are far from what a pendulum of that length should give. Check l is in metres and t is the time for all n oscillations.');});
    return m.length?iaBad(m.slice(0,4).join(' ')):iaOk('Enough data, recorded to the resolution of the instruments, with units and uncertainties in the headings.');}});
iaQ({id:'d.anom',step:3,sec:'data',ck:['D4'],own:true,need:needRaw,
  prompt:'Look at the three (or more) timings at each length. The draft rule: a timing is anomalous if it is more than {F} times the timing uncertainty from the mean of the other timings at that length. How many of your timings are anomalous?',
  fields:[{k:'v',t:'num',w:'90px',label:'Number anomalous'}],
  check:g=>{
    const {rows}=iaRaw(),ut=iaTheory(),F=IA_MODEL.anomalyFactor,hit=[];
    rows.forEach(r=>{if(r.ts.length>=3)r.ts.forEach((t,j)=>{const oth=r.ts.filter((_,k)=>k!==j),mo=oth.reduce((a,b)=>a+b,0)/oth.length;if(Math.abs(t-mo)>F*ut)hit.push('row '+(r.i+1)+', t'+(j+1));});});
    const v=iaN(g('v'));if(!isFinite(v))return iaBad('Type a whole number (0 if there are none).');
    if(v!==hit.length)return iaBad('Not that many. Work out, for each length, how far each timing is from the mean of the others, and compare with '+F+' × '+iaFmt(ut,2)+' s.');
    if(hit.length)return iaBad('Yes, '+hit.length+' ('+hit.slice(0,3).join('; ')+'). Re-measure it in the lab, or clear that cell and say why in your report, then answer again.');
    return iaOk('No timing is out of line with the others, so none is rejected.');}});

/* ---------- step 4: background ---------- */
iaQ({id:'b.sym',step:4,sec:'bg',ck:['B1'],fuzzy:true,prompt:'In your own words, say what T, l and g stand for in T = 2π√([[l|g]]). Then say what the equation predicts for T if l is made four times longer.',
  fields:[{k:'a',t:'area',rows:3}],
  check:g=>{const t=g('a'),m=[];
    if(!/period|time (for|of|taken for) (one|a) (complete )?(oscillation|swing|cycle)/i.test(t))m.push('Say what T is.');
    if(!/length/i.test(t))m.push('Say what l is.');
    if(!/gravitational|acceleration (due )?to gravity|free.?fall|field strength|\bg\b.*(field|acceleration)/i.test(t))m.push('Say what g is.');
    if(!/doubl|twice|2\s*(×|x|times)|two times|×\s*2/i.test(t))m.push('Say what happens to T when l is four times longer.');
    return m.length?iaBad(m.join(' ')):iaOk('Each symbol is explained, and the prediction is stated.');}});
iaQ({id:'b.cond',step:4,sec:'bg',ck:['B2'],fuzzy:true,prompt:'State two conditions that must hold for T = 2π√([[l|g]]) to work for a real pendulum.',fields:[{k:'a',t:'area',rows:2}],
  check:g=>{const t=g('a');
    const grp=[/small (angle|amplitude|swing)|angle.*(small|less than|10)|amplitude.*small|<\s*10/i,/light|massless|inextensible|does not stretch|no stretch|doesn.?t stretch|thin/i,/point mass|small bob|dense|compact|negligible size|concentrated/i,/air resistance|friction|damping|drag|no energy|undamped/i,/pivot.*(fixed|friction|no)|fixed pivot|does not move/i];
    const n=grp.filter(r=>r.test(t)).length;
    return n>=2?iaOk('Two conditions of the equation are stated.'):iaBad(n===1?'One condition so far. Give a second: think about the thread, the bob, the angle or the air.':'Think about the angle, the thread, the size of the bob and air resistance.');}});
iaQ({id:'b.rearr',step:4,sec:'bg',ck:['B3'],prompt:'Square both sides of T = 2π√([[l|g]]) and write the result as T² = …',fields:[{k:'a',t:'text',ph:'T² = …',w:'280px'}],
  check:g=>{if(!g('a').trim())return iaBad('Type your expression.');return iaEq(g('a'),(l,gg)=>4*Math.PI*Math.PI*l/gg)?iaOk('That is a straight-line form: T² against l.'):iaBad('Not equal to the squared equation. Square the 2π as well as the root.');}});
iaQ({id:'b.grad',step:4,sec:'bg',ck:['B4'],prompt:'The line T² = [[4π²|g]] l has the form y = mx + c. Using g = {G} m s⁻², what gradient do you expect, to 3 significant figures?',fields:[{k:'v',t:'num',w:'110px',unit:'s² m⁻¹'}],
  check:g=>{const v=iaN(g('v')),want=4*Math.PI*Math.PI/IA_MODEL.accepted.g;if(!isFinite(v))return iaBad('Type a number.');
    if(iaClose(v,want,0.005))return iaOk('The expected gradient is 4π² divided by g.');
    if(iaClose(v,1/want,0.01))return iaBad('That is g ÷ 4π², the wrong way up.');
    if(iaClose(v,2*Math.PI/Math.sqrt(IA_MODEL.accepted.g),0.01))return iaBad('That would be the gradient of T against √l. T² needs the 2π squared.');
    return iaBad('The gradient is the number multiplying l in your rearranged equation.');}});
iaQ({id:'b.int',step:4,sec:'bg',ck:['B4'],fuzzy:true,prompt:'What intercept do you expect on the T² axis, and why?',fields:[{k:'a',t:'area',rows:2}],
  check:g=>{const t=g('a');if(!/zero|\b0\b|origin/i.test(t))return iaBad('Say what value the intercept should have.');
    if(!/(\bl\b|length|swing|period|\bT\b|pendulum)/i.test(t)||iaWords(t)<5)return iaBad('Give the reason: what happens to the pendulum when l is zero?');
    return iaOk('The graph is expected to pass through the origin.');}});
iaQ({id:'b.why',step:4,sec:'bg',ck:['B5'],fuzzy:true,prompt:'Why is a graph of T² against l better than a graph of T against l?',fields:[{k:'a',t:'area',rows:3}],
  check:g=>{const t=g('a'),m=[];
    if(!/straight|linear/i.test(t))m.push('Say what shape T² against l should be.');
    if(!/gradient|slope/i.test(t))m.push('Say what you can find from it (its gradient).');
    if(!/curve|hard|difficult|harder|judge|tell|compare|fit|check/i.test(t)&&iaWords(t)<12)m.push('Say what is wrong with the T against l graph.');
    return m.length?iaBad(m.join(' ')):iaOk('Linearising works because the theory predicts a straight line, and a straight line is easy to judge and gives g.');}});

/* ---------- step 5: uncertainty for your own data ---------- */
const iaRow1=()=>{const P=iaProc();return {n:P.n,r:P.rows[0]};};
const needRow=()=>needRaw()||needUnc();
iaQ({id:'p.mean',step:5,sec:'data',ck:['D6'],own:true,need:needRow,prompt:'',fields:[{k:'v',t:'num',w:'110px',label:'Mean time t̄',unit:'s'}],
  check:g=>{const {r}=iaRow1(),v=iaN(g('v'));if(!isFinite(v))return iaBad('Type the mean, in seconds.');
    if(!iaClose(v,r.tbar,0,0.006))return iaBad('That is not the mean of your timings for this length. Add them and divide by how many there are.');
    if(iaDp(g('v'))!==2)return iaBad('Right value. Give the mean to the same number of decimal places as the readings (2).');
    return iaOk('The mean time for n oscillations.');}});
iaQ({id:'p.half',step:5,sec:'data',ck:['D5'],own:true,need:needRow,prompt:'',fields:[{k:'v',t:'num',w:'110px',label:'Half the range of the timings, (t_max − t_min) ÷ 2',unit:'s'}],
  check:g=>{const {r}=iaRow1(),v=iaN(g('v'));if(!isFinite(v))return iaBad('Type a number, in seconds (0 if the timings are all the same).');
    return iaClose(v,r.half,0,0.006)?iaOk('That is the experimental uncertainty from the spread of your repeats.'):iaBad('Take the largest timing minus the smallest, then halve it.');}});
iaQ({id:'p.which',step:5,sec:'data',ck:['D5'],own:true,need:needRow,prompt:'Which uncertainty do you use for the time at this length?',
  fields:[{k:'a',t:'sel',opts:()=>{const {r}=iaRow1();return [['th','The theoretical uncertainty from step 2, ± '+iaFmt(iaTheory(),2)+' s'],['ex','The spread of my repeats, ± '+iaFmt(r?r.half:0,2)+' s'],['add','The two added together'],['zero','Zero, because my repeats were close']];}}],
  check:g=>{const {r}=iaRow1();if(!g('a'))return iaBad('Pick one.');const want=r.half>iaTheory()?'ex':'th';
    if(g('a')===want)return iaOk(want==='th'?'The theoretical uncertainty is larger, so it is the one to use (it is never zero).':'The spread is larger than the theoretical uncertainty, so it is the one to use.');
    if(g('a')==='zero')return iaBad('Uncertainty is never zero: if repeats agree closely, the theoretical uncertainty is used.');
    return iaBad('Compare the two numbers. The checklist says to use the larger.');}});
iaQ({id:'p.ut',step:5,sec:'data',ck:['D5','D8'],own:true,need:needRow,prompt:'',fields:[{k:'v',t:'num',w:'110px',label:'Uncertainty in t, to 1 significant figure',unit:'± s'}],
  check:g=>{const {r}=iaRow1(),v=iaN(g('v'));if(!isFinite(v))return iaBad('Type a number, in seconds.');
    if(!iaClose(v,r.ut,0.12,0.0051))return iaBad('Not the larger of your two uncertainties. Check which is larger and quote that one.');
    if(iaSf(g('v'))!==iaUSf(v))return iaBad('Right size. Round an uncertainty to 1 significant figure (2 if it starts with a 1).');
    return iaOk('The uncertainty in your time, to 1 significant figure.');}});
iaQ({id:'p.T',step:5,sec:'data',ck:['D6'],own:true,need:needRow,prompt:'',fields:[{k:'v',t:'num',w:'110px',label:'Period T = t̄ ÷ n',unit:'s'}],
  check:g=>{const {r}=iaRow1(),v=iaN(g('v'));if(!isFinite(v))return iaBad('Type a number, in seconds.');
    if(iaClose(v,r.T,0.006))return iaOk('The time for one oscillation.');
    if(iaClose(v,r.tbar,0.006))return iaBad('That is the time for all n oscillations. The period is the time for one.');
    return iaBad('Divide the mean time by the number of oscillations n.');}});
iaQ({id:'p.uT',step:5,sec:'data',ck:['D7'],own:true,need:needRow,prompt:'',fields:[{k:'v',t:'num',w:'110px',label:'Uncertainty in T',unit:'± s'}],
  check:g=>{const {r}=iaRow1(),v=iaN(g('v'));if(!isFinite(v))return iaBad('Type a number, in seconds.');
    if(iaClose(v,r.uT,0.06,0.00051))return iaOk('Dividing t by n divides its uncertainty by n too.');
    if(iaClose(v,r.ut,0.06,0.0051))return iaBad('That is the uncertainty in t. T = t ÷ n, so its uncertainty is divided by n as well.');
    return iaBad('Divide the uncertainty in t by n.');}});
iaQ({id:'p.pct',step:5,sec:'data',ck:['D7'],own:true,need:needRow,prompt:'',fields:[{k:'a',t:'num',w:'100px',label:'% uncertainty in T',unit:'%'},{k:'b',t:'num',w:'100px',label:'% uncertainty in T²',unit:'%'}],
  check:g=>{const {r}=iaRow1(),a=iaN(g('a')),b=iaN(g('b'));if(!isFinite(a)||!isFinite(b))return iaBad('Fill in both percentages.');
    if(!iaClose(a,r.pT,0.06,0.011))return iaBad('The % uncertainty in T is its uncertainty divided by T, times 100.');
    if(iaClose(b,r.pT,0.06,0.011))return iaBad('T² is T times T, so its fractional uncertainty is bigger than that of T.');
    if(!iaClose(b,r.pT2,0.06,0.011))return iaBad('Squaring doubles the fractional uncertainty. Use your first answer.');
    return iaOk('Squaring a quantity doubles its fractional uncertainty.');}});
iaQ({id:'p.T2',step:5,sec:'data',ck:['D6'],own:true,need:needRow,prompt:'',fields:[{k:'v',t:'num',w:'110px',label:'T²',unit:'s²'}],
  check:g=>{const {r}=iaRow1(),v=iaN(g('v'));if(!isFinite(v))return iaBad('Type a number, in s².');return iaClose(v,r.T2,0.01,0.0006)?iaOk('T squared.'):iaBad('Square your value of T.');}});
iaQ({id:'p.uT2',step:5,sec:'data',ck:['D7','D8'],own:true,need:needRow,prompt:'',fields:[{k:'v',t:'num',w:'110px',label:'Uncertainty in T² (the error bar), 1 s.f.',unit:'± s²'}],
  check:g=>{const {r}=iaRow1(),v=iaN(g('v'));if(!isFinite(v))return iaBad('Type a number, in s².');
    if(!iaClose(v,r.uT2,0.1,0.0051)){if(iaClose(v,2*r.uT,0.1,0.0051))return iaBad('That is 2 × the uncertainty in T. For T² the absolute uncertainty is the % uncertainty in T² times T².');return iaBad('The error bar is your % uncertainty in T² times your value of T².');}
    if(iaSf(g('v'))!==iaUSf(v))return iaBad('Right size. Round it to 1 significant figure (2 if it starts with a 1).');
    const t2=iaGet('p.T2','v');if(t2&&iaDp(t2)!==iaDp(g('v')))return iaBad('Give T² and its uncertainty to the same number of decimal places.');
    return iaOk('This is the size of the error bar for this point.');}});
iaQ({id:'p.dom',step:5,sec:'data',ck:['D7'],own:true,need:needRow,prompt:'',
  fields:[{k:'a',t:'sel',opts:[['y','The uncertainty in l is far smaller than the uncertainty in T², so the x error bars are too small to see: I draw y error bars only and say so.'],['x','The uncertainty in l is larger, so I draw x error bars only.'],['both','The two are similar, so I draw both.']]}],
  check:g=>{const {r}=iaRow1(),ul=iaN(iaGet('u.l','v')),pl=ul/r.l*100;if(!g('a'))return iaBad('Pick one.');
    const want=(r.pT2/pl>=4)?'y':(pl/r.pT2>=4?'x':'both');
    return g('a')===want?iaOk('The % uncertainty in l is '+iaFmt(pl,2)+'% and in T² '+iaFmt(r.pT2,2)+'%.'):iaBad('Work out the % uncertainty in l for this length (its uncertainty ÷ l × 100) and compare it with your % uncertainty in T².');}});
iaQ({id:'p.tab',step:5,sec:'data',ck:['D6','D7','D8'],own:true,custom:true,need:needRow,fields:[],
  check:()=>{
    const P=iaProc().rows,m=[];
    P.forEach((r,i)=>{
      const t2s=iaGet('p.tab','t'+i),us=iaGet('p.tab','u'+i),t2=iaN(t2s),u=iaN(us);
      if(!isFinite(t2)||!isFinite(u)){m.push('Row '+(i+1)+': fill in T² and its uncertainty.');return;}
      if(!iaClose(t2,r.T2,0.01,0.0006))m.push('Row '+(i+1)+' (l = '+iaFmt(r.l,3)+' m): T² is not what I get from your timings.');
      else if(!iaClose(u,r.uT2,0.12,0.0051))m.push('Row '+(i+1)+' (l = '+iaFmt(r.l,3)+' m): the uncertainty in T² is not what I get from your data.');
      else if(iaSf(us)!==iaUSf(u))m.push('Row '+(i+1)+': round the uncertainty to 1 significant figure.');
      else if(iaDp(t2s)!==iaDp(us))m.push('Row '+(i+1)+': T² and its uncertainty need the same number of decimal places.');
    });
    return m.length?iaBad(m.slice(0,3).join(' ')):iaOk('Every point has its T² and its error bar.');}});

/* ---------- step 6: the graph in Excel ---------- */
const IA_FIG_GRAPH=2;   // Figure 1 is the diagram
iaQ({id:'g.axes',step:6,sec:'graph',ck:['G1'],prompt:'Which two quantities do you plot in Excel, and on which axes?',
  fields:[{k:'a',t:'sel',opts:[['Tl','T on the y-axis and l on the x-axis'],['T2l','T² on the y-axis and l on the x-axis'],['lT2','l on the y-axis and T² on the x-axis'],['T2sl','T² on the y-axis and √l on the x-axis']]}],
  check:g=>!g('a')?iaBad('Pick one.'):g('a')==='T2l'?iaOk('This matches the background: the gradient is 4π² divided by g and the line passes through the origin.'):g('a')==='Tl'?iaBad('That graph is a curve, not the straight line the theory predicts.'):iaBad('Look back at your rearranged equation in step 4. The quantity on the y-axis is the one on the left of it.')});
iaQ({id:'g.xlab',step:6,sec:'graph',ck:['G2'],fuzzy:true,prompt:'Write the x-axis label you will put on your Excel chart.',fields:[{k:'a',t:'text',w:'260px'}],
  check:g=>{const t=g('a');if(!/\bl\b|length/i.test(t))return iaBad('Name the quantity on this axis.');if(!/\bm\b|metre|meter|\(m\)|\/\s*m\b/i.test(t))return iaBad('Add the unit.');return iaOk('Quantity and unit.');}});
iaQ({id:'g.ylab',step:6,sec:'graph',ck:['G2'],fuzzy:true,prompt:'Write the y-axis label.',fields:[{k:'a',t:'text',w:'260px'}],
  check:g=>{const t=g('a');if(!/T\s*(²|\^?\s*2)|T squared|period squared/i.test(t))return iaBad('Name the quantity on this axis.');if(!/s\s*(²|\^?\s*2)|s2|seconds? squared/i.test(t))return iaBad('Add the unit (T² is in seconds squared).');return iaOk('Quantity and unit.');}});
iaQ({id:'g.title',step:6,sec:'graph',ck:['G2'],fuzzy:true,prompt:'Write the title for the graph: a figure number, then a descriptive title. Figure 1 is the diagram.',fields:[{k:'a',t:'text',ph:'Figure 2: …'}],
  check:g=>{const t=g('a').trim(),m=t.match(/^(figure|fig\.?)\s*(\d+)\s*[:.\-–]\s*(.*)$/i);
    if(!m)return iaBad('Start with "Figure" and its number, then a colon and the title.');
    if(+m[2]!==IA_FIG_GRAPH)return iaBad('Number your figures in order. Figure 1 is the diagram, so this one is Figure '+IA_FIG_GRAPH+'.');
    if(!/(T|period)/i.test(m[3])||!/(\bl\b|length)/i.test(m[3]))return iaBad('Say which two quantities the graph shows.');return iaOk('A numbered title that says what the graph shows.');}});
iaQ({id:'g.bars',step:6,sec:'graph',ck:['G3'],prompt:'In Excel, how do you set the size of the vertical error bars?',
  fields:[{k:'a',t:'sel',opts:[['fixed','Fixed value: the same number for every point'],['pct','Percentage: the same percentage of each value'],['sd','Standard deviation'],['custom','Custom: the column of uncertainties in T² that I calculated, for both + and −']]}],
  check:g=>!g('a')?iaBad('Pick one.'):g('a')==='custom'?iaOk('Each point has its own uncertainty, so each gets its own error bar. Delete the horizontal bars: the uncertainty in l is too small to show.'):iaBad('Each of your points has its own uncertainty in T². The error bars need to use those values.')});
iaQ({id:'g.fit',step:6,sec:'graph',ck:['G4'],prompt:'Which trendline option do you choose, so that the intercept can show any systematic error?',
  fields:[{k:'a',t:'sel',opts:[['lin','Linear, equation displayed, intercept not set'],['zero','Linear, with "Set intercept" at 0'],['poly','Polynomial of order 2'],['join','Straight lines joining the points']]}],
  check:g=>!g('a')?iaBad('Pick one.'):g('a')==='lin'?iaOk('Leaving the intercept free lets your data show whether the line really passes through the origin.'):g('a')==='zero'?iaBad('Forcing the line through the origin would hide a systematic error. Leave the intercept free.'):iaBad('The line of best fit should follow the trend and go through as many error bars as possible: one straight line.')});

/* ---------- step 7: best fit, max and min ---------- */
function iaCheckLine(g,mk,ck,kind){
  const P=iaProc().rows,m=iaN(g(mk)),c=iaN(g(ck));
  if(!isFinite(m)||!isFinite(c))return iaBad('Type the gradient and the intercept of the line, as numbers.');
  const fit=iaFit(P),B=iaBounds(P);
  if(kind==='max'&&m<=fit.m)return iaBad('The max line must be steeper than your best-fit line.');
  if(kind==='min'&&m>=fit.m)return iaBad('The min line must be shallower than your best-fit line.');
  const need=B?(B.K===P.length?P.length:Math.max(1,B.K-1)):P.length,h=iaHits(P,m,c,0.06);
  if(h.hits<need){
    const lst=h.miss.slice(0,2).map(x=>'point '+(x.i+1)+' (l = '+iaFmt(x.p.l,3)+' m): your line is '+(x.d>0?'above':'below')+' its error bar');
    return iaBad('Your line misses '+h.miss.length+' error bar'+(h.miss.length>1?'s':'')+': '+lst.join('; ')+'. Use the error bars of all the points, not just the first and last.');
  }
  if(B){
    const lim=kind==='max'?B.mMax:B.mMin;
    if(kind==='max'&&m>lim*1.03)return iaBad('That line is steeper than any line that can go through your error bars.');
    if(kind==='min'&&m<lim*0.97)return iaBad('That line is shallower than any line that can go through your error bars.');
    if(Math.abs(lim-fit.m)>1e-9&&(m-fit.m)/(lim-fit.m)<0.4)return iaBad('That line is only a little different from your best-fit line. The '+kind+' line is the '+(kind==='max'?'steepest':'shallowest')+' line that still goes through the error bars.');
  }
  return iaOk('This line goes through the error bars'+(B&&B.K<P.length?' of as many points as possible (the scatter is bigger than your error bars, which you should discuss in the evaluation)':' of all your points')+'.');
}
iaQ({id:'an.fit',step:7,sec:'an',ck:['A1'],own:true,need:needRow,prompt:'Read the equation of your trendline from Excel (y = mx + c) and enter the gradient and the intercept, with their units.',
  fields:[{k:'m',t:'num',w:'110px',label:'Gradient'},{k:'mu',t:'text',w:'90px',label:'Unit of gradient'},{k:'c',t:'num',w:'110px',label:'Intercept'},{k:'cu',t:'text',w:'90px',label:'Unit of intercept'}],
  check:g=>{
    const P=iaProc().rows,fit=iaFit(P),m=iaN(g('m')),c=iaN(g('c'));
    if(!isFinite(m)||!isFinite(c))return iaBad('Type the gradient and the intercept as numbers.');
    if(!iaClose(m,fit.m,0.02))return iaBad('That is not the gradient of the best-fit line through your T² and l values. Check the axes (T² up, l across), that you used your own data, and that the intercept is not set to 0.');
    if(Math.abs(c-fit.c)>Math.max(0.02*Math.max.apply(null,P.map(p=>p.T2)),0.08*Math.abs(fit.c)))return iaBad('The gradient is right but the intercept is not the one for your data. Read it from your trendline equation.');
    if(!IA_UNIT_M.test(g('mu')))return iaBad('The gradient is in s² m⁻¹ (the unit of T² divided by the unit of l).');
    if(!/^\s*s\s*(\^?2|²)\s*$/i.test(g('cu')))return iaBad('The intercept is on the T² axis, so it has the unit of T².');
    return iaOk('Gradient and intercept match the best-fit line through your data.');}});
iaQ({id:'an.max',step:7,sec:'an',ck:['A2'],own:true,need:()=>needRow()||(iaIsOk('an.fit')?null:'Enter your best-fit line first.'),prompt:'Add your max line to the chart in Excel and enter its gradient and intercept.',
  fields:[{k:'m',t:'num',w:'110px',label:'Gradient of the max line'},{k:'c',t:'num',w:'110px',label:'Intercept of the max line'}],check:g=>iaCheckLine(g,'m','c','max')});
iaQ({id:'an.min',step:7,sec:'an',ck:['A2'],own:true,need:()=>needRow()||(iaIsOk('an.fit')?null:'Enter your best-fit line first.'),prompt:'Add your min line and enter its gradient and intercept.',
  fields:[{k:'m',t:'num',w:'110px',label:'Gradient of the min line'},{k:'c',t:'num',w:'110px',label:'Intercept of the min line'}],check:g=>iaCheckLine(g,'m','c','min')});
iaQ({id:'an.dm',step:7,sec:'an',ck:['A3'],own:true,need:()=>(iaIsOk('an.max')&&iaIsOk('an.min')?null:'Enter and check your max and min lines first.'),prompt:'Use your max and min gradients to find the uncertainty in the gradient.',
  fields:[{k:'v',t:'num',w:'110px',label:'Uncertainty in the gradient',unit:'± s² m⁻¹'}],
  check:g=>{const mx=iaN(iaGet('an.max','m')),mn=iaN(iaGet('an.min','m')),want=(mx-mn)/2,v=iaN(g('v'));if(!isFinite(v))return iaBad('Type a number.');
    if(iaClose(v,want,0.03,1e-9))return iaOk('Half the difference between the max and min gradients. That is '+iaFmt(v/iaN(iaGet('an.fit','m'))*100,2)+'% of your best-fit gradient.');
    if(iaClose(v,2*want,0.03,1e-9))return iaBad('That is the whole difference between the two gradients. The uncertainty is half of it.');
    return iaBad('Subtract the min gradient from the max gradient, then halve it.');}});
iaQ({id:'an.dc',step:7,sec:'an',ck:['A4'],own:true,need:()=>(iaIsOk('an.max')&&iaIsOk('an.min')?null:'Enter and check your max and min lines first.'),prompt:'Use your max and min intercepts to find the uncertainty in the intercept.',
  fields:[{k:'v',t:'num',w:'110px',label:'Uncertainty in the intercept',unit:'± s²'}],
  check:g=>{const cx=iaN(iaGet('an.max','c')),cn=iaN(iaGet('an.min','c')),want=Math.abs(cx-cn)/2,v=iaN(g('v'));if(!isFinite(v))return iaBad('Type a number.');
    if(iaClose(Math.abs(v),want,0.03,1e-9))return iaOk('Half the difference between the max and min intercepts.');
    if(iaClose(Math.abs(v),2*want,0.03,1e-9))return iaBad('That is the whole difference between the two intercepts. The uncertainty is half of it.');
    return iaBad('Subtract one intercept from the other, then halve the size of the difference.');}});
function iaParseUnc(s){const m=String(s).replace(/\u2212/g,'-').match(/([-+]?\d*\.?\d+)\s*(?:±|\+\/-|\+-)\s*(\d*\.?\d+)/);return m?{v:m[1],u:m[2]}:null;}
iaQ({id:'an.rep',step:7,sec:'an',ck:['A5'],own:true,need:()=>(iaIsOk('an.dm')&&iaIsOk('an.dc')?null:'Find both uncertainties first.'),prompt:'Write your gradient and your intercept as value ± uncertainty, with units, as you would in the report.',
  fields:[{k:'g',t:'text',w:'300px',label:'Gradient',ph:'e.g. 1.23 ± 0.04 …'},{k:'c',t:'text',w:'300px',label:'Intercept',ph:'e.g. 0.12 ± 0.03 …'}],
  check:g=>{
    const chk=(txt,what,val,unc,unit,rx)=>{
      const p=iaParseUnc(txt);if(!p)return what+': write it as value ± uncertainty.';
      const u=iaN(p.u);if(iaSf(p.u)!==iaUSf(u))return what+': give the uncertainty to 1 significant figure (2 if it starts with a 1).';
      if(iaDp(p.v)!==iaDp(p.u))return what+': the value and its uncertainty need the same number of decimal places.';
      const step=Math.pow(10,-iaDp(p.u));
      if(Math.abs(iaN(p.v)-val)>step*0.51)return what+': the value does not match the one you entered in your best-fit line.';
      if(Math.abs(u-unc)>step*0.51+unc*0.06)return what+': the uncertainty does not match the one you worked out.';
      if(!rx.test(txt.replace(/^.*?\d\s*(?=[a-zA-Zµ])/,'')+' ')&&!rx.test(txt))return what+': add the unit.';
      return '';};
    const r1=chk(g('g'),'Gradient',iaN(iaGet('an.fit','m')),iaN(iaGet('an.dm','v')),'',IA_UNIT_M);
    const r2=chk(g('c'),'Intercept',iaN(iaGet('an.fit','c')),Math.abs(iaN(iaGet('an.dc','v'))),'',/s\s*(\^?2|²)/i);
    return (r1||r2)?iaBad([r1,r2].filter(Boolean).join(' ')):iaOk('Both reported as value ± uncertainty, consistently.');}});
iaQ({id:'an.terms',step:7,sec:'an',ck:['A6'],own:true,need:()=>(iaIsOk('an.dc')?null:'Find the uncertainty in the intercept first.'),prompt:'Which description fits your graph? Use your intercept and its uncertainty to decide.',
  fields:[{k:'a',t:'sel',opts:[['prop','T² is directly proportional to l: a straight line through the origin, because the intercept is zero within its uncertainty'],['lin','T² is linearly related to l, but not proportional: a straight line with a non-zero intercept, even allowing for its uncertainty'],['curve','T² is not linearly related to l: the points follow a curve']]}],
  check:g=>{if(!g('a'))return iaBad('Pick one.');const c=Math.abs(iaN(iaGet('an.fit','c'))),dc=Math.abs(iaN(iaGet('an.dc','v'))),want=c<=dc?'prop':'lin';
    if(g('a')===want)return iaOk(want==='prop'?'Your intercept is within its uncertainty of zero.':'Your intercept is further from zero than its uncertainty.');
    if(g('a')==='curve')return iaBad('You fitted a straight line through your points and every one of them lies on or close to it, so look at the intercept instead.');
    return iaBad('Compare the size of your intercept with its uncertainty. Proportional means a straight line through the origin; linear only means a straight line.');}});

/* ---------- step 8: conclusion (one paragraph, built one sentence at a time) ---------- */
function iaRes(){
  const m=iaN(iaGet('an.fit','m')),mx=iaN(iaGet('an.max','m')),mn=iaN(iaGet('an.min','m')),c=iaN(iaGet('an.fit','c')),cx=iaN(iaGet('an.max','c')),cn=iaN(iaGet('an.min','c'));
  const dm=(mx-mn)/2,dc=Math.abs(cx-cn)/2,g=4*Math.PI*Math.PI/m,dg=g*dm/m,A=IA_MODEL.accepted.g;
  return {m,mx,mn,c,cx,cn,dm,dc,g,dg,A,pct:dm/m*100,lo:g-dg,hi:g+dg,diff:Math.abs(g-A),pdiff:Math.abs(g-A)/A*100,within:A>=g-dg&&A<=g+dg};
}
const needCc=()=>needAn();
iaQ({id:'c.g',step:8,sec:'cc',ck:['C1','C2'],own:true,need:needCc,fuzzy:true,prompt:'Sentence 1. Use the gradient of your best-fit line to find g. Write one sentence that answers the research question: your value of g with its uncertainty and unit.',
  fields:[{k:'a',t:'area',rows:2,starters:['From the gradient of my graph of T² against l,','I found that g =']}],
  check:g=>{const R=iaRes(),t=g('a'),nums=iaNums(t),m=[];
    if(!iaHas(nums,R.g,0.015))m.push('I cannot find the value of g you should get from your gradient. Remember that the gradient is 4π² divided by g.');
    if(!iaHas(nums,R.dg,0.25,0.006))m.push('I cannot find the uncertainty in g. Use the fractional uncertainty in the gradient: the uncertainty in g is g × (uncertainty in gradient ÷ gradient).');
    if(!IA_UNIT_G.test(t))m.push('Add the unit of g.');
    return m.length?iaBad(m.join(' ')):iaOk('A value of g with its uncertainty and unit, from your gradient.');}});
iaQ({id:'c.cmp',step:8,sec:'cc',ck:['C4'],own:true,need:needCc,fuzzy:true,prompt:'Sentence 2. Compare your g with the accepted value of {G} m s⁻². Give the range of values your result allows, the difference or percentage difference, and say how your range relates to the accepted value.',
  fields:[{k:'a',t:'area',rows:3,starters:['My result allows g to lie between','The accepted value of g is','This differs from the accepted value by']}],
  check:g=>{const R=iaRes(),t=g('a'),nums=iaNums(t),m=[];
    if(!(iaHas(nums,R.lo,0.02)&&iaHas(nums,R.hi,0.02)))m.push('Give the lowest and highest value of g that your uncertainty allows.');
    if(!(iaHas(nums,R.diff,0.12,0.006)||iaHas(nums,R.pdiff,0.12,0.06)))m.push('Give the difference from the accepted value, or the percentage difference.');
    if(!iaHas(nums,R.A,0.001))m.push('Quote the accepted value you compare with.');
    if(!/within|inside|consistent|agree|overlap|compatible|lies|falls|outside|not (within|consistent)|differ|inconsistent|beyond/i.test(t))m.push('Say how the accepted value sits relative to your range.');
    return m.length?iaBad(m.join(' ')):iaOk('A quantitative comparison with the accepted value, including the uncertainty.');}});
iaQ({id:'c.int',step:8,sec:'cc',ck:['C2','C5'],own:true,need:needCc,fuzzy:true,prompt:'Sentence 3. Give your intercept with its uncertainty, and say what it shows about your pendulum. The theory predicts an intercept of zero.',
  fields:[{k:'a',t:'area',rows:3,starters:['The intercept of my line is','This shows that']}],
  check:g=>{const R=iaRes(),t=g('a'),nums=iaNums(t),m=[];
    if(!iaHas(nums,Math.abs(R.c),0.06,0.0006))m.push('Quote your intercept (the value you entered in step 7).');
    if(!iaHas(nums,R.dc,0.25,0.0006))m.push('Quote the uncertainty in the intercept.');
    if(Math.abs(R.c)<=R.dc){if(!/zero|\b0\b|origin/i.test(t)||!/consistent|within|agree|compatible|includes|no evidence|not significantly|cannot be distinguished/i.test(t))m.push('Say how your intercept compares with zero, taking its uncertainty into account.');}
    else if(!/systematic|offset|shift|error|measur|too (long|short|large|small)|bob|radius|not (zero|0)|differs|non.?zero/i.test(t))m.push('Your intercept is not zero within its uncertainty. Say what that shows about the readings.');
    return m.length?iaBad(m.join(' ')):iaOk('The intercept, its uncertainty and what it shows.');}});
iaQ({id:'c.strength',step:8,sec:'cc',ck:['C3'],own:true,need:needCc,fuzzy:true,prompt:'Sentence 4. How strongly do your data support T² ∝ l? Give the percentage uncertainty in your gradient and say what the scatter of the points about your line tells you. Avoid the word "proves".',
  fields:[{k:'a',t:'area',rows:3,starters:['The gradient has an uncertainty of','The data support this relationship because']}],
  check:g=>{const R=iaRes(),t=g('a'),nums=iaNums(t),m=[];
    if(/prove/i.test(t))m.push('Data support or are consistent with a relationship; they do not prove it.');
    if(!iaHas(nums,R.pct,0.15,0.3))m.push('Give the percentage uncertainty in your gradient.');
    if(!/straight|linear|proportional|trend|fit|support|consistent|scatter|error bars|follow/i.test(t))m.push('Say how well the points follow the line, and what that tells you about the relationship.');
    return m.length?iaBad(m.join(' ')):iaOk('The strength of the support, with the uncertainty in the gradient.');}});
iaQ({id:'c.meaning',step:8,sec:'cc',ck:['C5'],own:true,need:needCc,fuzzy:true,prompt:'Sentence 5. Say what the gradient of your graph means physically, in terms of g, and what a larger g would do to the gradient.',
  fields:[{k:'a',t:'area',rows:3,starters:['The gradient of the graph is equal to','A larger g would give a']}],
  check:g=>{const t=g('a'),m=[];
    if(!/4\s*(π|pi)\s*(\^?2|²)/i.test(t)||!/\bg\b/.test(t))m.push('Say what the gradient equals in terms of g (look at your rearranged equation).');
    if(!/(larger|greater|bigger|higher|increase|smaller|lower|shallower|steeper|decrease)/i.test(t))m.push('Say what a change in g does to the gradient.');
    return m.length?iaBad(m.join(' ')):iaOk('The gradient is explained physically, not just restated.');}});

/* ---------- step 9: evaluation table ---------- */
const IA_WHY={react:'Reaction time changes from one timing to the next, sometimes making t too long and sometimes too short, so it is random.',count:'Starting or stopping at slightly different points differs from one timing to the next in either direction, so it is random.',draught:'A draught disturbs some swings and not others, in no fixed direction, so it is random.',lmeas:'Measuring l the same wrong way every time shifts every length by the same amount, so it is systematic.',pivot:'A thread that slips makes the true length different from the measured length in the same direction every time, so it is systematic.',amp:'A large angle makes T longer than the small-angle equation says every time, in one direction, so it is systematic.',air:'Air resistance slows the swing every time, in one direction, so it is systematic.'};
function iaEvidence(kind){
  const P=iaProc().rows,R=iaRes(),out=[];
  if(kind==='scatter')P.forEach(r=>{const rg=Math.max.apply(null,r.ts)-Math.min.apply(null,r.ts);out.push(rg,rg/2,r.uT2,r.half,r.pT,r.pT2);});
  if(kind==='intercept'){out.push(R.c,Math.abs(R.c),R.dc,R.c/R.m,Math.abs(R.c/R.m),R.c/R.m*1000,Math.abs(R.c/R.m*1000));}
  if(kind==='gradient'){out.push(R.g,R.m,R.diff,R.pdiff,4*Math.PI*Math.PI/R.A);}
  return out;
}
const IA_HOW=/reduc|decreas|improv|lower|minimi|eliminat|so that|because|more (precise|accurate)|avoid|prevent|remov|smaller|cut|less/i;
const IA_EFFECT={R:/scatter|spread|vary|varies|differ|random|uncertaint|error bar|precision|range/i,S:/intercept|shift|offset|systematic|too (long|short|large|small|big|high|low)|bigger|smaller|higher|lower|increase|decrease|g\b|gradient/i};
['v.e1','v.e2','v.e3'].forEach((id,ix)=>iaQ({id,step:9,sec:'ev',ck:['E1','E2','E3','E6','E7'],own:true,fuzzy:true,need:needCc,label:'Source of error '+(ix+1),
  fields:[
    {k:'src',t:'sel',label:'Source of error',opts:[['','Choose a source…']].concat(IA_SRC.map(s=>[s.id,s.label]))},
    {k:'step',t:'num',w:'70px',label:'Step of the method',ph:'step no.'},
    {k:'type',t:'sel',label:'Random or systematic',opts:[['R','Random'],['S','Systematic']]},
    {k:'effect',t:'area',rows:4,label:'Effect on the result, with evidence from your data',starters:['This is a random error because','In my data,','As a result g would be','This makes the uncertainty']},
    {k:'improve',t:'area',rows:4,label:'Improvement',starters:['This could be reduced by','This would reduce the error because']}],
  check:g=>{
    const sid=g('src'),src=IA_SRC.find(s=>s.id===sid);
    if(!src)return iaBad('Choose a source of error from the list.');
    const dup=['v.e1','v.e2','v.e3'].filter(o=>o!==id).some(o=>iaGet(o,'src')===sid);
    if(dup)return iaBad('You have used that source in another row. Choose a different one.');
    const sn=iaN(g('step')),stp=IA_MODEL.steps[sn-1];
    if(!isFinite(sn)||!stp)return iaBad('Give the number of the step in the method that this error belongs to (1 to '+IA_MODEL.steps.length+').');
    if(src.tag&&stp.tags.indexOf(src.tag)<0)return iaBad('That step of the method is not where this error comes from. Reread the steps and link the error to the right one.');
    if(!g('type'))return iaBad('Say whether it is random or systematic.');
    if(g('type')!==src.t)return iaBad((src.t==='R'?'Think again: ':'Think again: ')+IA_WHY[src.id]);
    const eff=g('effect'),nums=iaNums(eff),m=[];
    if(iaWords(eff)<8||!IA_EFFECT[src.t].test(eff))m.push('Explain the effect on your result: '+(src.t==='R'?'what it does to the scatter or the uncertainty.':'which way it shifts your intercept, gradient or g.'));
    const ev=iaEvidence(src.ev),has=ev.some(v=>isFinite(v)&&nums.some(x=>Math.abs(x-v)<=Math.abs(v)*0.06+0.0061));
    if(!has)m.push('Link it to your own data: quote a number from '+(src.ev==='scatter'?'the spread of your repeats or your error bars.':src.ev==='intercept'?'your intercept, or the length offset it implies.':'your value of g or your gradient.'));
    const imp=g('improve');
    if(iaWords(imp)<6||!src.imp.test(imp))m.push('Give a specific improvement that a school laboratory could carry out for this error.');
    else if(!IA_HOW.test(imp))m.push('Say how that improvement reduces the error.');
    return m.length?iaBad(m.join(' ')):iaOk('Source, type, effect with your evidence, and an improvement: one row of your table.');}}));
iaQ({id:'e.scatter',step:9,sec:'ev',ck:['E4'],own:true,need:needCc,fuzzy:true,prompt:'Look at the repeats at each length. Write a sentence giving the largest range (greatest minus smallest timing) you found, and relating the scatter to your error bars and to how strong your conclusion is.',
  fields:[{k:'a',t:'area',rows:3,starters:['The largest range in my repeats was','This scatter means']}],
  check:g=>{const t=g('a'),nums=iaNums(t),P=iaProc().rows,m=[];
    const rg=P.map(r=>Math.max.apply(null,r.ts)-Math.min.apply(null,r.ts));
    if(!rg.some(v=>nums.some(x=>Math.abs(x-v)<=Math.abs(v)*0.05+0.0061)))m.push('Quote the largest range from your own timings (greatest minus smallest at one length).');
    if(!/scatter|spread|range|vary|varies/i.test(t))m.push('Describe the scatter.');
    if(!/(conclusion|confiden|reliab|precis|strong|trend|gradient|uncertaint|error bar)/i.test(t))m.push('Relate it to how strong your conclusion is.');
    return m.length?iaBad(m.join(' ')):iaOk('The scatter is quantified and related to the conclusion.');}});
iaQ({id:'e.int',step:9,sec:'ev',ck:['E5'],own:true,need:needCc,fuzzy:true,prompt:'Your intercept c is the shift that a wrong length would cause: T² = [[4π²|g]] (l + l₀), so c = gradient × l₀. Calculate l₀ = c ÷ gradient, then say what it means.',
  fields:[{k:'v',t:'num',w:'110px',label:'l₀ = c ÷ gradient',unit:'m'},{k:'a',t:'area',rows:3,label:'What it means',starters:['A positive value means the lengths I measured were','A value close to zero means']}],
  check:g=>{const R=iaRes(),l0=R.c/R.m,v=iaN(g('v')),t=g('a'),m=[];
    if(!isFinite(v)||!iaClose(v,l0,0.05,0.00051)){if(isFinite(v)&&iaClose(v,-l0,0.05,0.00051))return iaBad('Check the sign. c divided by the gradient keeps the sign of c.');return iaBad('Divide your intercept by your best-fit gradient, in metres.');}
    if(Math.abs(R.c)<=R.dc){if(!/zero|no (evidence|systematic)|consistent|within|negligible|not significant/i.test(t))m.push('Your intercept is consistent with zero. Say what that tells you about a systematic error in l.');}
    else if(l0>0){if(!/too short|shorter|less than|too small|underestimat/i.test(t))m.push('A positive l₀ means the true length was greater than the one you measured. Say what that means for your measured lengths and what in the method could cause it (for example, compare with the radius of the bob).');}
    else if(!/too long|longer|more than|too (large|big)|overestimat/i.test(t))m.push('A negative l₀ means the true length was less than the one you measured. Say what that means for your measured lengths and what in the method could cause it.');
    return m.length?iaBad(m.join(' ')):iaOk('The intercept is turned into a length error and explained.');}});
