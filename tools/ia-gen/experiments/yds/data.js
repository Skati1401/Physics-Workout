/* ================= IA practice: Young's double slit (everything about this experiment) =================
   The second experiment on the IA engine (tools/ia-gen/engine.js), 9ap, 20 Dec 2026. Students do the pendulum practice
   first, so this one gives less help: no sentence starters, Excel and graph steps that say what to do but not the
   formulas or the menus, and shorter feedback.
   The experiment: a red laser (650 nm on its label) through a double-slit slide (d = 0.250 mm) onto a screen. The
   independent variable is the slit-to-screen distance D (1.000 m to 2.750 m); the dependent variable is the fringe
   separation s, found from w, the distance across 10 fringe separations, read with a ruler to 1 mm. s = λD/d, so s
   against D is a straight line through the origin with gradient λ/d, and λ = gradient × d.
   The IB papers' own wording (read 20 Dec 2026 on the school Drive): "fringe separation s"; measure across several
   fringes and divide by the number of fringe separations ("subtract 1"), and do not change to other instruments
   (P1B May 2025 TZ3 Q2(a) MS, reserved: wording only); increase D, hence s, or decrease d, to reduce the percentage
   uncertainty (P3 May 2019 TZ2 Q3(b) MS; P1B May 2025 TZ3 Q2(b)); combine the percentage uncertainties of s and D
   for λ = sd/D (P3 May 2019 TZ2 Q3(a)); λ given in nm with its uncertainty (P1B May 2025 TZ3 Q2(c)(ii)).
   Checklists cut down from Alex's Physics IA Checklist, as for the pendulum. Nothing here is from a reserved paper's
   scenario or numbers. */
const D_SLIT=2.50e-4, LAM=650;   // the slit separation on the slide (m) and the wavelength on the laser's label (nm)
const X={
  draft:false,
  name:'Young\'s double slit',
  file:'Double slit IA',                    // file names: "Double slit IA results.xlsx", "Double slit IA report.docx"
  model:{
    title:'Investigating how the fringe separation of a double-slit interference pattern depends on the slit-to-screen distance, to find the wavelength of a laser',
    rq:'How does the fringe separation s of a double-slit interference pattern depend on the distance D from the slits to the screen, for D between 1.000 m and 2.750 m, and what wavelength λ of the laser light does this give?',
    apparatus:['Red laser pointer, class 2, wavelength 650 nm on its label, held in a clamp on a retort stand','Double-slit slide in a holder: slit separation d = 0.250 mm, from the manufacturer','White screen with a sheet of paper taped to it','Tape measure (resolution 1 mm)','30 cm ruler (resolution 1 mm) and a sharp pencil','Set square, and blinds to darken the room'],
    steps:[
      {tags:['hazard'],text:'Hazards: the laser beam. Use a class 2 laser, never look into the beam or point it at anyone, keep the beam below eye level, and remove shiny objects that could reflect it. There are no ethical or environmental issues.'},
      {tags:['setup'],text:'Clamp the laser so that its beam is horizontal and passes through both slits of the slide, held upright in its holder. Stand the screen at the other end of the bench, perpendicular to the beam (check with the set square).'},
      {tags:['measureD'],text:'Measure D with the tape measure, held straight and taut, from the slits (not the front of the holder) to the screen. Record D to the nearest millimetre, in metres (e.g. 1.250 m).'},
      {tags:['range'],text:'Use eight distances, from D = 1.000 m to D = 2.750 m in steps of 0.250 m, moving the screen each time.'},
      {tags:['dark'],text:'Darken the room. Mark the centre of each bright fringe on the paper with a thin pencil line.'},
      {tags:['nfr'],text:'Measure w with the ruler, from the centre of one bright fringe to the centre of the bright fringe 10 fringe separations away (the 11th bright fringe). Measuring across 10 fringe separations instead of one makes the uncertainty a much smaller fraction of the reading. Record w to the nearest millimetre.'},
      {tags:['repeats'],text:'Put up a new sheet of paper, mark the fringes again and measure w again, until you have three readings at each distance. If one is far from the other two, measure it again.'}
    ]
  },
  accepted:{v:LAM,text:'650 nm'},
  secs:[['meth','Method and diagram'],['var','Variables'],['raw','Raw data'],['proc','Processed data'],['graph','Graph'],['an','Max and min lines'],['cc','Conclusion'],['ev','Evaluation']],
  givenCk:['M1','M2','M3','M5'],   // met by the model method itself: ticked without a question
  stepSecs:{s1:'meth',s2:'var',s3:'raw',s4:'proc',s5:'graph',s6:'an',s7:'cc',s8:'ev'},
  // checklists: the pendulum's (checked by Alex, 20 Dec 2026), with this experiment's quantities
  ck:{
    meth:[
      ['M1','The range of the independent variable (with units) and how the dependent variable is measured are stated.'],
      ['M2','At least six values of the independent variable (ideally 8 or more), each repeated at least three times.'],
      ['M3','The method has measures that make readings reliable and accurate (e.g. measuring across 10 fringe separations, a darkened room).'],
      ['M4','A labelled diagram shows the set-up, with a figure number and a descriptive title.'],
      ['M5','Hazards are identified and reduced, and ethical and environmental issues are addressed (or "none" is stated).']
    ],
    var:[
      ['V1','Independent variable: name and unit, how it is measured, its range and number of values, and its uncertainty.'],
      ['V2','Dependent variable: name and unit, how it is measured (and how s is found from w), and the number of repeats.'],
      ['V3','At least three controlled variables, each with why it must be kept constant and how it is kept constant.']
    ],
    raw:[
      ['R1','Every column heading has the variable, the unit and the uncertainty.'],
      ['R2','Raw data are recorded to the resolution of the instrument (D to 0.001 m, w to 1 mm).'],
      ['R3','Enough data to show a clear trend: eight distances over a suitable range, three repeats at each.'],
      ['R4','Repeats are checked against each other, and any that disagree are measured again.']
    ],
    proc:[
      ['P1','Average w is given to the same number of decimal places as the raw data (whole millimetres).'],
      ['P2','Δw is half the range of the repeats, or the uncertainty in judging the fringe centres if that is larger (never zero).'],
      ['P3','Uncertainties are carried through with formulas: s = [[w|10]] and Δs = [[Δw|10]].'],
      ['P4','Every processed column heading has the variable, the unit and the uncertainty.'],
      ['P5','A sample calculation is shown: s, Δs and the percentage uncertainty in s for one distance.']
    ],
    graph:[
      ['G1','s is plotted against D (s on the y-axis), because the theory predicts a straight line through the origin: s = [[λ|d]] D.'],
      ['G2','Both axes have the quantity and the unit, and the graph has a figure number and a descriptive title.'],
      ['G3','Vertical error bars show Δs for every point (the uncertainty in D is too small to show).'],
      ['G4','No trendline from Excel: max and min lines are drawn by hand through the error bars of all the points.']
    ],
    an:[
      ['A1','The max and min lines go through the error bars of all the points, not just the first and last.'],
      ['A2','The gradient of each line is found from two well-separated points read off that line, with units.'],
      ['A3','The intercept of each line is found, with units.'],
      ['A4','λ is found from each gradient (λ = gradient × d, in nm); λ is their mean and Δλ half their difference.']
    ],
    cc:[
      ['C1','The research question is answered: λ ± Δλ in nm, Δλ to 1 significant figure and λ rounded to the same place.'],
      ['C2','λ is compared with the wavelength on the laser\'s label quantitatively, using the uncertainty.'],
      ['C3','The intercepts are used to say whether there is a systematic error.'],
      ['C4','How strongly the data support s ∝ D is explained, using the uncertainty (without "proves").']
    ],
    ev:[
      ['E1','The biggest source of random error is identified, with evidence from the spread of the repeats.'],
      ['E2','Whether the graph goes through the origin is discussed, with a possible cause of systematic error.'],
      ['E3','Each source of error is classified as random or systematic.'],
      ['E4','The impact of each on the results is explained, with evidence from your own data.'],
      ['E5','A specific, realistic improvement for each, explaining how it reduces the error.']
    ]
  },

  /* ---------- step 2: the variables tables. check(c) gets the row's cells and returns {cell key: '' (fine) or a message} ---------- */
  vars:{
    cols:[['name','Variable and unit'],['how','How you measure it'],['range','Range and number of values'],['unc','Uncertainty']],
    rows:[
      {id:'v.iv',head:'Independent',ck:['V1'],check:c=>{
        const o={};
        o.name=!/\bD\b|distance/.test(c.name)&&!/distance/i.test(c.name)?'Name the quantity you change on purpose.':(!/\bm\b|metre|meter/i.test(c.name)||/\b(cm|mm)\b/i.test(c.name)?'Give its unit: the method records D in metres.':'');
        o.how=!/tape|rule|ruler|metre stick|meter stick/i.test(c.how)?'Say what you measure it with.':(!/slit|slide/i.test(c.how)||!/screen/i.test(c.how)?'Say exactly where you measure from and to.':'');
        const L=iaLens(c.range),cnt=iaCount(c.range);
        o.range=L.length<2?'Give the shortest and the longest distance, in metres.':(Math.max.apply(null,L)<2*Math.min.apply(null,L)?'Your longest distance should be at least twice your shortest: spread them wider.':(cnt==null?'Say how many distances you use.':(cnt<6?'Use at least six distances (ideally eight).':'')));
        const u=iaLenU(c.unc);
        o.unc=u==null?'Give the uncertainty with its unit.':(u>=0.0005-1e-9&&u<=0.005+1e-9?'':(u>0.005?'That is bigger than a tape measure gives.':'That is smaller than a tape measure can read.'));
        return o;}},
      {id:'v.dv',head:'Dependent',ck:['V2'],check:c=>{
        const o={};
        o.name=/fringe (separation|spacing)|\bs\b/i.test(c.name)&&!/\bw\b|width|across/i.test(c.name)?(!/\bmm\b|millimet|\bm\b|metre|meter/i.test(c.name)?'Give its unit.':''):(/\bw\b|width|across|distance/i.test(c.name)?'The research question is about the fringe separation s. You find s from w, the distance across 10 fringe separations, but s is the dependent variable.':'Name the quantity that changes when D changes.');
        const m=[];
        if(!/rule|ruler|calliper|caliper/i.test(c.how))m.push('Say what you measure it with.');
        if(!(/\b(10|ten)\b/i.test(c.how)&&/fringe|separation|spacing|bright/i.test(c.how)))m.push('Say how many fringe separations you measure across.');
        if(!/divid|÷|\/\s*10|by 10|by ten|one fringe|single fringe|each fringe/i.test(c.how))m.push('Say how you get s from w.');
        o.how=m.join(' ');
        o.range=(/repeat|times|each|trial|reading|attempt|sheet/i.test(c.range)&&iaNums(c.range).some(v=>v>=3&&v<=10&&v===Math.round(v)))||/\b(three|four|five)\b/i.test(c.range)?'':'Say how many times you measure w at each distance (at least three).';
        const nums=iaNums(c.unc);
        o.unc=nums.some(v=>(v>=1&&v<=2)||(v>=0.1&&v<=0.2))?'':(nums.some(v=>Math.abs(v-0.5)<1e-9||Math.abs(v-0.05)<1e-9)?'That comes from the ruler alone. How precisely can you judge where each bright fringe is centred?':'Give the uncertainty in each reading, with its unit. Think about judging the fringe centres as well as the ruler.');
        return o;}}
    ],
    ctrl:{
      cols:[['name','Controlled variable'],['why','Why you control it'],['how','How you control it']],
      ck:['V3'],min:3,max:6,
      intro:'Think about everything besides D that could change the fringe separation, or change how you measure it.',
      missMsg:'That is not something that changes the fringe separation or how you measure it.',
      whyMsg:'Say what would go wrong, for s or for measuring D, if it changed.',
      cats:[
        {id:'slits',name:/slit separation|double.?slit|slide|\bd\b|slits/i,why:/fringe|\bs\b|separation|spacing|depend|equation|λ|wavelength|gradient|result|inversely|proportional/i,how:/same (slide|slits|double)|one slide|not (change|move|swap)|keep|label|clamp|holder|never/i},
        {id:'laser',name:/laser|wavelength|colou?r|light source|λ|monochromatic/i,why:/fringe|\bs\b|separation|spacing|depend|equation|λ|wavelength|result|gradient|proportional/i,how:/same laser|one laser|not (change|swap)|keep|label|warm|never/i},
        {id:'screen',name:/screen|perpendicular|tilt/i,why:/stretch|wide|larger|bigger|spacing|separation|\bD\b|distance|fringe|longer|angle/i,how:/set.?square|perpendicular|90|right angle|check|protractor|square|wall|parallel/i},
        {id:'nfr',name:/number of (fringes|separations|spacings)|fringes (measured|counted)|10 (fringes|separations)|separations measured/i,why:/uncertaint|percentage|fraction|fair|same|compar|precision|accura/i,how:/10|ten|always|same number|count/i},
        {id:'light',name:/light(ing)?\b|dark|ambient|room|curtain|blind|background/i,why:/see|visib|contrast|fringe|centre|center|judg|edge|clear|faint|bright/i,how:/dark|curtain|blind|lights? off|same room|blackout|switch/i},
        {id:'align',name:/align|beam|height|level/i,why:/perpendicular|straight|angle|centre|center|hit|both slits|pattern|distance|\bD\b/i,how:/level|spirit|same height|clamp|stand|tape|mark|check|fix/i}
      ]
    }
  },

  /* ---------- step 3: the results table ---------- */
  raw:{
    rows:8, reps:3, n:10, xdp:3, ydp:0, agree:2,   // agree: a reading of w more than agree × Δw(judging) from the mean of the others is flagged
    x:{k:'D',title:'D'}, y:{k:'w',title:'w'},     // columns D | w1 | w2 | w3 | average w | uncertainty
    after:['average w','uncertainty'],
    uDefault:1, yUnit:'mm', xRange:[0,6],
    intro:'w is the distance across 10 fringe separations, in millimetres.',
    caption:'w is the distance across 10 fringe separations',
    checks:'every D to 0.001 m and every w to 1 mm; the three readings of w at each D agree to within 2 × your uncertainty; and w is about what 10 fringe separations of 650 nm light through slits 0.250 mm apart span at that D.',
    msg:{xdp:'Record D to 3 decimal places (to 0.001 m), e.g. 1.250', xRange:'distances are in metres (between 0 and 6 m).',
      ydp:'Record every w to the nearest millimetre, as the ruler reads (no decimal places)', xWord:'distance',
      spread:'Your longest D is less than twice your shortest: spread the distances over a wider range, as the method does.',
      redo:'Measure it again in the lab.', redoRow:'Measure a row again rather than change a number.',
      ok:'Eight distances, three readings of w at each, recorded to the resolution of the instruments, and the repeats agree.',
      sameU:'Use the same uncertainty in every w column.', needHead:'Check your headings first: the uncertainty in w is used to check your repeats.'},
    // each raw column's one-line heading, split by iaHead into name (v), unit (u) and uncertainty (e): '' = fine, otherwise the feedback
    head:{
      x:{v:s=>/\bD\b/.test(s)||/distance/i.test(s)?'':'Write the variable: the distance D.',
         u:s=>/^\s*\(?\s*m\s*\)?\s*$|^\s*metres?\s*$/i.test(s)?'':(/cm|mm/i.test(s)?'Record D in metres: the unit is m.':'Write the unit of D.'),
         e:s=>{const v=iaUnc(s);return v==null?'Write the uncertainty as a number.':(v>=0.0005-1e-9&&v<=0.005+1e-9?'':(v>=0.5&&v<=5?'That is in millimetres. The column is in metres.':'A tape measure reads to the nearest millimetre: what is that in metres?'));}},
      y:{v:(s,j)=>/\bw\b|w\s*[123₁₂₃]|width|distance|fringe/i.test(s)?'':'Write the variable: w, the distance across 10 fringe separations (w'+(j+1)+').',
         u:s=>/^\s*\(?\s*mm\s*\)?\s*$|^\s*millimet(re|er)s?\s*$/i.test(s)?'':(/\bcm\b|^\s*\(?\s*m\s*\)?\s*$/i.test(s)?'Record w in millimetres, as the ruler reads: the unit is mm.':'Write the unit of w.'),
         e:s=>{const v=iaUnc(s);return v==null?'Write the uncertainty as a number.':(v>=1-1e-9&&v<=2+1e-9?'':(Math.abs(v-0.5)<1e-9?'That is from the ruler alone. Judging where each bright fringe is centred adds more: the fringes have blurred edges.':'How precisely can you judge the centres of the two fringes you measure between?'));}}
    },
    // one row's readings against the physics: '' = plausible, otherwise the feedback
    plausible:(D,wbar)=>{
      const lam=wbar*25/D,want=LAM*D/25,r=wbar/want;   // λ in nm from this row: s = w/10 mm, λ = s × 10⁻³ × d / D
      if(lam>=600&&lam<=700)return '';
      return 'at D = '+iaFmt(D,4)+' m, 10 fringe separations should span about '+want.toFixed(0)+' mm, but your readings average '+wbar.toFixed(1)+' mm.'+
        (Math.abs(r-0.9)<0.04?' Did you measure across 10 bright fringes? That is only 9 fringe separations.':(Math.abs(r-1.1)<0.04?' Count the fringe separations again: 10 of them.':(r<0.2||r>5?' Check w is in millimetres and D in metres.':' Check D is measured from the slits and w across 10 fringe separations.')));
    }
  },

  /* ---------- step 4: the Excel file ---------- */
  xl:{
    sheet:'Results',
    title:'Double-slit interference: results and processing',
    note:'w is the distance across 10 fringe separations. Fill in the shaded cells only: follow the steps on the IA page (step 4).',
    uLabel:'Uncertainty in each reading of w / mm',
    cols:[
      {k:'wbar',name:'average w',v:/av|mean|w̄|w\s*bar/i,unit:'mm',calc:r=>r.tbar,dp:0,dpNote:', the same as your readings of w'},
      {k:'dw',name:'Δw',v:/Δ|delta|uncert|±|\bdw\b/i,unit:'mm',calc:r=>Math.max(r.half,r.u)},
      {k:'s',name:'s',v:/\bs\b|fringe sep|separation|spacing/i,unit:'mm',calc:(r,s)=>s.wbar/10,sameDpAs:'ds'},
      {k:'ds',name:'Δs',v:/Δ|delta|uncert|±|\bds\b/i,unit:'mm',calc:(r,s)=>s.dw/10}
    ],
    slips:[
      ['dw',(v,r)=>r.u>r.half&&iaClose(v,r.half,0.01,1e-4),'this is half the range, but your uncertainty in C3 is larger here: use the larger.'],
      ['dw',(v,r)=>r.half>r.u&&iaClose(v,r.u,0.01,1e-4),'this is your uncertainty from C3, but half the range of your repeats is larger here: use the larger.'],
      ['dw',(v,r)=>iaClose(v,2*r.half,0.01,1e-4)&&r.half>0,'this is the whole range. Δw is half the range.'],
      ['s',(v,r,e,s)=>iaClose(v,s.wbar,0.002),'this is w, the distance across 10 fringe separations. s is one fringe separation.'],
      ['s',(v,r,e,s)=>iaClose(v,s.wbar/11,0.002)||iaClose(v,s.wbar/9,0.002),'w spans 10 fringe separations, so divide by 10.'],
      ['s',(v,r,e,s)=>iaClose(v,s.wbar/10000,0.002),'keep s in millimetres here, like w.'],
      ['ds',(v,r,e,s)=>iaClose(v,s.dw,0.01,1e-5),'this is Δw. Δs comes from Δw the same way s comes from w.']
    ],
    // less help than the pendulum: what each column holds, not the formula
    steps:[
      'Press <b>Download the Excel file</b> above, open it, <b>Enable Editing</b> if asked, and save it in your own folder as an Excel Workbook (*.xlsx).',
      'Your headings are in row 4, D in column B and your readings of w in columns C to E, rows 5 to 12. Your uncertainty in w is in <b>C3</b>. Fill in only the <b>shaded</b> cells, columns F to I, and only with formulas.',
      {q:'x.qhead',t:'Headings in <b>F4</b> to <b>I4</b>: the name, then the unit in brackets, for average w, Δw, s and Δs.'},
      {q:'x.qdw',t:'Row 5: in <b>F5</b> a formula for the average of the three readings of w; in <b>G5</b> a formula that gives the larger of half the range and your uncertainty in C3 (fix C3 with $ signs so it stays put when you copy).'},
      {q:'x.qs',t:'Row 5: <b>H5</b> and <b>I5</b>, s and Δs, from F5 and G5. Then copy F5:I5 down to row 12.'},
      {q:'x.qdp',t:'Decimal places: F to match your readings of w; G and I to 1 significant figure; H to the same decimal places as I.'},
      'Save, then upload the file below.'
    ]
  },

  /* ---------- step 5: the graph (the page does not check the graph). Shorter than the pendulum's: no menu paths ---------- */
  graphSteps:[
    {q:'g.axes',t:'Select your x values, then (holding <b>Ctrl</b>) your y values, without headings, and insert a <b>Scatter</b> chart, markers only.'},
    {q:'g.labels',t:'× markers, the two axis titles, minor gridlines, and both axes starting at zero.'},
    {q:'g.title',t:'Type the chart title.'},
    {q:'g.bars',t:'Custom vertical error bars from your uncertainty column, both directions with caps; delete the horizontal ones. (The pendulum practice, step 5, has the menus if you need them.)'},
    {q:'g.lines',t:'No trendline. Paste the chart into Word as a picture at least half a page tall, draw the max and min lines with <b>Insert › Shapes › Line</b>, label them, and group them with the chart.'}
  ],

  /* ---------- step 6: the graph and what comes from its gradient ---------- */
  graph:{xName:'D',yName:'s',xUnit:'m',yUnit:'mm',mUnit:'mm m⁻¹',mUnitRx:/mm\s*(m\s*(\^?\s*[-−]\s*1|⁻¹)|\/\s*m)|mm\s*m-1/i,
    fig:2, x:p=>p.x, y:p=>p.s, uy:p=>p.ds},
  result:{sym:'λ',name:'wavelength',unit:'nm',unitRx:/\bnm\b|nanomet/i,
    fromM:m=>m*1e-3*D_SLIT*1e9, formula:'λ = gradient × d', maxFrom:'max',  // the steepest line gives the largest λ
    work:m=>m+' × 10⁻³ × 2.50 × 10⁻⁴ m',
    note:'Your gradient is in mm m⁻¹. A millimetre per metre is 10⁻³, with no unit, so λ = gradient × 10⁻³ × d, with d = 2.50 × 10⁻⁴ m, gives λ in metres. Give λ in nm (1 nm = 10⁻⁹ m).'},

  /* ---------- step 8: the sources of error the evaluation table recognises ---------- */
  // case matters in some patterns: d (slit separation) and D (distance) are different quantities
  srcOrder:['count','vib','dval','screen','dmeas','judge'],
  sources:[
    {id:'count',t:'R',ev:'scatter',name:/count|lost track|losing track|miscount|number of fringes|wrong fringe/i,label:'Losing count of the fringes, so w spans the wrong number of fringe separations',
      imp:/count (them )?(twice|again|aloud)|number (the|each)|label|photo|camera|tally|mark (each|every)|check/i},
    {id:'vib',t:'R',ev:'scatter',name:/vibrat|knock|bump|nudg|mov(e|ed|es|ing) (the |a )?(laser|slide|holder|screen|stand|bench|paper)|drift|wobbl|shak/i,label:'The laser, slide or screen moving between readings',
      imp:/clamp|fix|tape|secure|heavy|stable|bench|g-clamp|blu.?tack|mount|optical bench|stand/i},
    {id:'dval',t:'S',ev:'result',name:/[Ss]lit separation|[Ss]eparation (of|between) the slits|\bd\b|[Ll]abel|[Mm]anufacturer/,label:'The slit separation d on the slide\'s label not being exact',
      imp:/microscope|travelling|measure d|calibrat|check|magnif|project|known|vernier|scale/i},
    {id:'screen',t:'S',ev:'result',name:/perpendicular|tilt|slant|at an angle|not (straight|square|flat)|angled/i,label:'The screen not perpendicular to the beam, which stretches the pattern',
      imp:/perpendicular|set.?square|90|right angle|protractor|check|square|parallel/i},
    {id:'dmeas',t:'S',ev:'intercept',name:/[Tt]ape|sag|slits? to (the )?screen|from the (front|back|slide|holder|laser)|\bD\b|[Dd]istance (to the screen|from the slits?)/,label:'Measuring D from the wrong point (the front or back of the holder), or a sagging tape',
      imp:/from the slits|plane of the slits|mark|taut|straight|rigid|metre rule|meter rule|rangefinder|laser (distance|measure)|set.?square|optical bench|zero|level|metal/i},
    {id:'judge',t:'R',ev:'scatter',name:/centre|center|judg|blur|fuzzy|edge|faint|dim|middle of|position of the fringe|hard to see|ruler|parallax|fringe width|width of the fringe/i,label:'Judging where the centre of each bright fringe is (the edges are blurred)',
      imp:/darken|dark(er)?( the)? room|blackout|curtain|blind|lights? off|more fringe|20 (fringe|separation)|across more|photo|camera|zoom|image|travelling microscope|calliper|caliper|larger D|increase D|further|longer distance|smaller d|repeat/i}
  ],
  evidence:(kind,P,R)=>{
    const o=[];
    if(kind==='scatter')P.forEach(r=>o.push(r.range,r.half,r.dw,r.ds,r.u,r.ds/r.s*100));
    if(kind==='intercept'||kind==='result')o.push(R.cx,R.cn,Math.abs(R.cx),Math.abs(R.cn));
    if(kind==='result')o.push(R.g,R.dg,R.gmax,R.gmin,Math.abs(R.g-LAM),Math.abs(R.g-LAM)/LAM*100,R.dg/R.g*100);
    return o;
  },
  why:{R:'it changes from one reading to the next, sometimes making w too large and sometimes too small, so it is random.',
       S:'it pushes every reading the same way each time, so it is systematic.'},
  effRx:{R:/scatter|spread|vary|varies|differ|random|uncertaint|error bar|precision|range|repeat/i,
         S:/intercept|shift|offset|systematic|too (long|short|large|small|big|high|low|wide|narrow)|bigger|smaller|higher|lower|larger|wider|increase|decrease|λ|wavelength|gradient|every/i},
  evStarters:null,   // less help than the pendulum: no sentence starters anywhere
  sampleLines:()=>{const P=iaProc().rows,r=P[0];if(!r)return [];
    return ['s = w̄ / 10 = '+iaFix(r.wbar,0)+' mm / 10 = '+iaGet('x.sample','s')+' mm;   Δs = Δw / 10 = '+iaFmt(r.dw,2)+' mm / 10 = '+iaGet('x.sample','ds')+' mm',
      'Percentage uncertainty in s = Δs / s × 100 = '+iaGet('x.sample','p')+' %'];},
  evParas(){const o=[];
    if(iaIsOk('e.rand'))o.push('The largest spread of repeats was at D = '+iaGet('e.rand','l')+' m, a range of '+iaGet('e.rand','r')+' mm. '+iaGet('e.rand','c').trim());
    if(iaIsOk('e.pct'))o.push('The percentage uncertainty in s was '+iaGet('e.pct','a')+' % at the shortest distance and '+iaGet('e.pct','b')+' % at the longest. '+iaGet('e.pct','c').trim());
    if(iaIsOk('e.origin'))o.push(iaGet('e.origin','a').trim()+' '+iaGet('e.origin','b').trim());
    return o;},

  /* ---------- the questions for steps 1, 4, 5, 7 and 8 (steps 2, 3 and 6 are built by the engine from the settings above) ---------- */
  questions(){
    const figQ=(t,n)=>{const m=t.trim().match(/^(figure|fig\.?)\s*(\d+)\s*[:.\-–]\s*(.*)$/i);
      if(!m)return 'Start with "Figure" and its number, then a colon and the title.';
      if(+m[2]!==n)return n===1?'This is the first figure in your report.':'Number figures in order: Figure 1 is the diagram.';
      if(iaWords(m[3])<3)return 'Make the title descriptive.';return '';};
    /* step 1: the caption for the diagram */
    iaQ({id:'m.fig',step:'s1',sec:'meth',ck:['M4'],fuzzy:true,prompt:'Write the caption to go under the diagram: the figure number, then a descriptive title.',fields:[{k:'a',t:'text',ph:'Figure 1: …',w:'100%'}],
      check:g=>{const e=figQ(g('a'),1);return e?iaBad(e):iaOk('A numbered caption with a descriptive title.');}});

    /* step 4: the sample calculation, and the questions that open each Excel step */
    iaQ({id:'x.sample',step:'s4',sec:'proc',ck:['P5'],own:true,need:needRaw,
      prompt:'Sample calculation for your report, for your <b>shortest</b> D: s and Δs from that row, then the percentage uncertainty in s.',
      fields:[{k:'s',t:'num',w:'100px',label:'s',unit:'mm'},{k:'ds',t:'num',w:'100px',label:'Δs',unit:'± mm'},{k:'p',t:'num',w:'100px',label:'Percentage uncertainty in s',unit:'%'}],
      check:g=>{const P=iaProc().rows;if(!P.length)return iaBad('Enter your results in step 3 first.');const r=P[0],s=iaN(g('s')),ds=iaN(g('ds')),p=iaN(g('p'));
        if(!isFinite(s)||!isFinite(ds)||!isFinite(p))return iaBad('Fill in all three numbers.');
        if(!iaClose(s,r.s,0.01,0.051))return iaBad('That is not s for your shortest D ('+r.xs+' m).');
        if(!iaClose(ds,r.ds,0.05,0.0051))return iaBad('That is not Δs for your shortest D.');
        const want=r.ds/r.s*100;
        if(!iaClose(p,want,0.08,0.06))return iaBad(iaClose(p,want/100,0.08,0.0006)?'That is the fractional uncertainty. As a percentage, multiply by 100.':'Work out the percentage uncertainty again.');
        return iaOk('Sample calculation: s = '+g('s')+' ± '+g('ds')+' mm, a percentage uncertainty of '+g('p')+' %.');}});
    iaQ({id:'x.qhead',step:'s4',sec:'proc',ck:['P4'],fuzzy:true,prompt:'Write the heading for column H, the fringe separation, with its unit.',fields:[{k:'a',t:'text',w:'240px'}],
      check:g=>{const p=iaHead(g('a'));if(!/\bs\b|fringe sep/i.test(p.v))return iaBad('Name the quantity.');if(!/^\(?\s*mm\s*\)?$|^millimet/i.test(p.u))return iaBad('Add its unit in brackets.');return iaOk('Name and unit.');}});
    iaQ({id:'x.qdw',step:'s4',sec:'proc',ck:['P2'],fuzzy:true,prompt:'What is Δw, the uncertainty in the average of your three readings of w? Say when you use the value in C3 instead.',fields:[{k:'a',t:'area',rows:3}],
      check:g=>{const t=g('a'),m=[];
        if(!/half/i.test(t)||!/range|largest.*smallest|biggest.*smallest|highest.*lowest|max.*min/i.test(t))m.push('How do you get it from the spread of the three readings?');
        if(!/C3|judg|uncertaint|fringe|ruler/i.test(t)||!/larger|bigger|greater|more than|exceed|smaller/i.test(t))m.push('When does the value in C3 take over?');
        return m.length?iaBad(m.join(' ')):iaOk('Half the range of the repeats, or the uncertainty in judging the fringes if that is larger: never zero.');}});
    iaQ({id:'x.qs',step:'s4',sec:'proc',ck:['P3'],fuzzy:true,prompt:'How do you get s and Δs from the average w and Δw?',fields:[{k:'a',t:'area',rows:2}],
      check:g=>{const t=g('a');if(!/\b10\b|ten/i.test(t)||!/divid|÷|\/|over/i.test(t))return iaBad('w spans 10 fringe separations: what do you do to it?');if(/\b(9|11|nine|eleven)\b/i.test(t))return iaBad('Count the fringe separations in w again.');if(!/Δ|delta|uncertaint/i.test(t)||!/both|also|same|as well|Δs\s*=|uncertaint\w*.*(10|ten)/i.test(t))return iaBad('And the uncertainty?');return iaOk('Divide both by 10.');}});
    iaQ({id:'x.qdp',step:'s4',sec:'proc',ck:['P1'],prompt:'How many decimal places should the average w show, and how many significant figures should an uncertainty have?',
      fields:[{k:'a',t:'num',w:'80px',label:'Decimal places of average w'},{k:'b',t:'num',w:'80px',label:'Significant figures of an uncertainty'}],
      check:g=>{const a=iaN(g('a')),b=iaN(g('b'));if(!isFinite(a)||!isFinite(b))return iaBad('Type two whole numbers.');if(a!==X.raw.ydp)return iaBad('Look at how many decimal places your readings of w have.');if(b!==1)return iaBad('Think again about the uncertainty.');return iaOk('The same decimal places as the raw readings (whole millimetres), and 1 significant figure for an uncertainty.');}});

    /* step 5: the choices you make in Excel (the graph itself is not checked) */
    iaQ({id:'g.axes',step:'s5',sec:'graph',ck:['G1'],fuzzy:true,prompt:'Start from s = [[λD|d]]. Which quantity goes on each axis to give a straight line, and what is its gradient?',
      fields:[{k:'y',t:'text',w:'160px',label:'Vertical axis (y)'},{k:'x',t:'text',w:'160px',label:'Horizontal axis (x)'},{k:'why',t:'area',rows:2,label:'Why, and what is the gradient?'}],
      check:g=>{const y=g('y'),x=g('x'),w=g('why'),m=[];
        if(!/\bs\b|fringe sep/i.test(y)||/\bw\b/i.test(y))m.push(/\bw\b/i.test(y)?'Plot the quantity in the equation, not w.':'Vertical axis: which quantity?');
        if(!/\bD\b|distance/.test(x)&&!/distance/i.test(x))m.push('Horizontal axis: which quantity?');
        if(!/straight|linear|proportional/i.test(w))m.push('Say what shape the graph should be.');
        if(!/gradient|slope/i.test(w)||!/λ|lambda|wavelength/i.test(w)||!/\bd\b|slit sep/.test(w))m.push('Give the gradient in terms of λ and d.');
        return m.length?iaBad(m.join(' ')):iaOk('s = (λ/d) D: a straight line through the origin with gradient λ/d.');}});
    iaQ({id:'g.labels',step:'s5',sec:'graph',ck:['G2'],fuzzy:true,prompt:'Write the two axis titles you will type on your chart.',fields:[{k:'x',t:'text',w:'200px',label:'Horizontal axis'},{k:'y',t:'text',w:'200px',label:'Vertical axis'}],
      check:g=>{const x=g('x'),y=g('y'),m=[];
        if(!/\bD\b/.test(x)&&!/distance/i.test(x))m.push('Horizontal: name the quantity.');else if(!/\bm\b|metre|meter/i.test(x))m.push('Horizontal: add the unit.');
        if(!/\bs\b|fringe sep/i.test(y))m.push('Vertical: name the quantity.');else if(!/\bmm\b|millimet/i.test(y))m.push('Vertical: add the unit.');
        return m.length?iaBad(m.join(' ')):iaOk('Quantity and unit on both axes.');}});
    iaQ({id:'g.title',step:'s5',sec:'graph',ck:['G2'],fuzzy:true,prompt:'Write the title for the chart: the figure number, then a descriptive title.',fields:[{k:'a',t:'text',ph:'Figure …',w:'100%'}],
      check:g=>{const t=g('a'),e=figQ(t,X.graph.fig);if(e)return iaBad(e);
        if(!/fringe|\bs\b/i.test(t)||!(/\bD\b/.test(t)||/distance/i.test(t)))return iaBad('Say which two quantities the graph shows.');
        return iaOk('A numbered title that says what the graph shows.');}});
    iaQ({id:'g.bars',step:'s5',sec:'graph',ck:['G3'],fuzzy:true,prompt:'How big is the vertical error bar on each point, and which column of your spreadsheet gives it?',
      fields:[{k:'a',t:'area',rows:2}],
      check:g=>{const t=g('a');
        if(!/Δ\s*s|delta\s*s|uncertaint/i.test(t))return iaBad('Which quantity sets the size of each bar?');
        if(!/\bI\b|column i\b|\bI\d/i.test(t))return iaBad('Name the column it comes from.');
        return iaOk('Each point gets its own Δs from column I.');}});
    iaQ({id:'g.lines',step:'s5',sec:'graph',ck:['G4'],fuzzy:true,prompt:'What do the max and min lines give you that an Excel trendline cannot?',
      fields:[{k:'a',t:'area',rows:3}],
      check:g=>{const t=g('a');
        if(!/steep|shallow|max|min|largest|smallest|highest|lowest/i.test(t)||!/error bar/i.test(t))return iaBad('Say what the two lines are, and what they must pass through.');
        if(!/gradient|slope/i.test(t)||!/uncertaint|range|Δ\s*λ|error in λ/i.test(t))return iaBad('Say what they tell you about the gradient, and so about λ.');
        return iaOk('The largest and smallest gradients your data allow, so the uncertainty in λ.');}});

    /* step 7: the conclusion, one sentence at a time, each with your own numbers (no sentence starters) */
    iaQ({id:'c.lam',step:'s7',sec:'cc',ck:['C1'],own:true,fuzzy:true,need:needAn,prompt:'Answer the research question: your value of λ with its uncertainty and unit, rounded correctly.',
      fields:[{k:'a',t:'area',rows:2}],
      check:g=>{const R=iaRes(),t=g('a'),p=iaParseUnc(t);
        if(!p)return iaBad('Write λ as value ± uncertainty with its unit.');
        const v=iaN(p.v),u=iaN(p.u);
        if(!X.result.unitRx.test(t))return iaBad('Give λ in nm.');
        if(!iaUncOk(u,R.dg,0.25,0.6))return iaBad('That uncertainty is not your Δλ from step 6.');
        if(!iaUncSf(p.u))return iaBad('Round Δλ to 1 significant figure (2 is also right if it starts with a 1).');
        // the place values Δλ may be rounded to: ± 20 is to the nearest 10; ± 12 to the nearest 1; ± 10 could be either
        const top=Math.pow(10,Math.floor(Math.log10(Math.abs(u))+1e-9)),lead=Math.round(u/top*1e6)/1e6,pls=(Number.isInteger(lead)?[top]:[]).concat(lead<2?[top/10]:[]);
        const on=pls.filter(pl=>Math.abs(v/pl-Math.round(v/pl))<=1e-6);
        if(!on.length)return iaBad('Round λ to the same place value as Δλ.');
        if(!on.some(pl=>Math.abs(v-R.g)<=pl*0.51+1e-9))return iaBad('That value is not your λ from step 6, rounded to the same place as Δλ.');
        return iaOk('Your answer to the research question, rounded consistently.');}});
    iaQ({id:'c.cmp',step:'s7',sec:'cc',ck:['C2'],own:true,fuzzy:true,need:()=>needAn()||(iaIsOk('c.lam')?null:'Write the first sentence first.'),
      prompt:'Compare your λ with the wavelength on the laser\'s label, 650 nm: give the range your uncertainty allows, say whether 650 nm lies inside it, and give the percentage difference.',
      fields:[{k:'a',t:'area',rows:3}],
      check:g=>{const t=g('a'),nums=iaNums(t),m=[],p=iaParseUnc(iaGet('c.lam','a')),R=iaRes(),gv=p?iaN(p.v):R.g,du=p?iaN(p.u):R.dg,lo=gv-du,hi=gv+du,inside=LAM>=lo-1e-9&&LAM<=hi+1e-9;
        if(!(iaHas(nums,lo,0,0.51)&&iaHas(nums,hi,0,0.51)))m.push('Give the lowest and highest values of λ your result allows.');
        if(!iaHas(nums,LAM,0,1e-6))m.push('Quote the value you compare with.');
        const pd=Math.abs(gv-LAM)/LAM*100;
        if(!iaHas(nums,pd,0.1,0.06))m.push('Give the percentage difference.');
        const sIn=/\b(within|inside|in the range|consistent|agrees?|includes?|lies between)\b/i.test(t)&&!/\b(not|outside|beyond|isn.?t|doesn.?t)\b/i.test(t),sOut=/\b(outside|not within|not inside|beyond|not consistent|inconsistent|does not include|doesn.?t include|not in)\b/i.test(t);
        if(inside&&!sIn)m.push('Does 650 nm lie inside your range? Say so.');
        if(!inside&&!sOut)m.push('Does 650 nm lie inside your range? Say so, and what that means for your result.');
        return m.length?iaBad(m.join(' ')):iaOk(inside?'The label value lies inside your range: your result agrees with it within its uncertainty.':'A clear, quantitative comparison: the label value is outside your range.');}});
    iaQ({id:'c.int',step:'s7',sec:'cc',ck:['C3'],own:true,fuzzy:true,need:needAn,prompt:'Theory says the line goes through the origin. Use the intercepts of your max and min lines to say whether there is a systematic error.',
      fields:[{k:'a',t:'area',rows:3}],
      check:g=>{const R=iaRes(),t=g('a'),nums=iaNums(t),m=[];
        if(!(iaHas(nums,R.cx,0.03,0.006)&&iaHas(nums,R.cn,0.03,0.006)))m.push('Quote both intercepts, as you entered them in step 6.');
        const lo=Math.min(R.cx,R.cn),hi=Math.max(R.cx,R.cn);
        if(lo<=0&&hi>=0){if(!/\b(zero|0|origin)\b/i.test(t)||!/includ|within|consistent|between|contain|spans?|either side|no (evidence|significant|systematic)/i.test(t))m.push('Does the range of your intercepts include zero? Say what that shows.');}
        else{if(!/systematic/i.test(t))m.push('Both intercepts are '+(lo>0?'above':'below')+' zero: what does that suggest?');
          else if(lo>0?!/short|near|close|front|less than|too small|underestimat|longer|larger|bigger/i.test(t):!/long|further|farther|behind|back|more than|too (large|big)|overestimat|shorter|smaller/i.test(t))m.push('Say which way the error goes: is each true D longer or shorter than the one you measured?');}
        return m.length?iaBad(m.join(' ')):iaOk('The intercepts are used to judge the systematic error.');}});
    iaQ({id:'c.str',step:'s7',sec:'cc',ck:['C4'],own:true,fuzzy:true,need:needAn,prompt:'How strongly do your data support s ∝ D? Use the percentage uncertainty in λ, the error bars and the intercepts.',
      fields:[{k:'a',t:'area',rows:3}],
      check:g=>{const R=iaRes(),t=g('a'),nums=iaNums(t),m=[];
        if(/prove/i.test(t))m.push('Data support a relationship or are consistent with it; they do not prove it.');
        if(!iaHas(nums,R.dg/R.g*100,0.2,0.15))m.push('Give the percentage uncertainty in λ.');
        if(!/straight|linear|line/i.test(t)||!/error bar/i.test(t))m.push('Say whether straight lines pass through the error bars of all your points.');
        const zero=Math.min(R.cx,R.cn)<=0&&Math.max(R.cx,R.cn)>=0,saysProp=/\bproportional\b/i.test(t)&&!/not (directly )?proportional/i.test(t);
        if(zero&&!/proportional/i.test(t))m.push('Your intercepts include zero: what kind of relationship do the data support?');
        if(!zero&&saysProp)m.push('Your intercepts do not include zero, so is the relationship proportional, or only linear?');
        return m.length?iaBad(m.join(' ')):iaOk('The strength of the support, with your uncertainty.');}});

    /* step 8: guided questions before the evaluation table */
    iaQ({id:'e.rand',step:'s8',sec:'ev',ck:['E1'],own:true,fuzzy:true,need:needAn,prompt:'Biggest random error. Find the distance where your three readings of w are most spread out. Give that D and its range, and compare the range with your uncertainty in w.',
      fields:[{k:'l',t:'num',w:'100px',label:'D',unit:'m'},{k:'r',t:'num',w:'100px',label:'Range of w',unit:'mm'},{k:'c',t:'area',rows:2,label:'Compared with my uncertainty in w'}],
      check:g=>{const P=iaProc().rows,mx=Math.max.apply(null,P.map(r=>r.range)),l=iaN(g('l')),r=iaN(g('r')),t=g('c');
        if(!isFinite(l)||!isFinite(r))return iaBad('Type the distance and the range.');
        const row=P.find(p=>Math.abs(p.x-l)<1e-6);
        if(!row)return iaBad('That is not one of your distances.');
        if(Math.abs(row.range-mx)>1e-6)return iaBad('That is not the distance with the biggest spread.');
        if(!iaClose(r,mx,0,0.06))return iaBad('Work out the range again at that distance.');
        if(!t.trim())return iaBad('Compare the range with your uncertainty in w.');
        if(!iaHas(iaNums(t),iaU(),0,0.06)&&!iaHas(iaNums(t),2*iaU(),0,0.06))return iaBad('Quote your uncertainty in w in the comparison.');
        const want=mx>2*iaU()+1e-9?'big':'small',big=/\b(bigger|larger|greater|more)\b/i.test(t)&&!/\b(not|no) (bigger|larger|greater|more)\b/i.test(t),small=/\b(smaller|less|within|similar|about the same|no (bigger|larger|greater|more)|not (bigger|larger|greater|more))\b/i.test(t);
        if(want==='big'&&!(big&&!small))return iaBad('Compare '+iaFmt(mx,2)+' mm with twice '+iaFmt(iaU(),2)+' mm again.');
        if(want==='small'&&!small)return iaBad('Compare '+iaFmt(mx,2)+' mm with twice '+iaFmt(iaU(),2)+' mm again.');
        return iaOk(want==='big'?'Your repeats spread more than judging the fringes alone explains: look for another random error too.':'Judging the fringe centres explains your spread: it is your biggest random error.');}});
    iaQ({id:'e.pct',step:'s8',sec:'ev',ck:['E4'],own:true,fuzzy:true,need:needAn,prompt:'Give the percentage uncertainty in s at your shortest and at your longest D. Which distance gives the more reliable s, and why?',
      fields:[{k:'a',t:'num',w:'100px',label:'Shortest D',unit:'%'},{k:'b',t:'num',w:'100px',label:'Longest D',unit:'%'},{k:'c',t:'area',rows:3,label:'Which is more reliable, and why?'}],
      check:g=>{const P=iaProc().rows,f=P[0],l=P[P.length-1],a=iaN(g('a')),b=iaN(g('b')),t=g('c'),pa=f.ds/f.s*100,pb=l.ds/l.s*100;
        if(!isFinite(a)||!isFinite(b))return iaBad('Type both percentage uncertainties.');
        if(!iaClose(a,pa,0.1,0.06))return iaBad('Work out the percentage uncertainty at your shortest D again.');
        if(!iaClose(b,pb,0.1,0.06))return iaBad('Work out the percentage uncertainty at your longest D again.');
        const longer=/long|large|big|great|far|increas/i.test(t),why=/(larger|bigger|wider|greater|longer|increas\w*) (s|fringe|separation|w)|s is (larger|bigger|greater)|fringes? (are |is )?(wider|further apart|larger|bigger|more spread)|(more|further) spread|spread (out )?more/i.test(t);
        if(pb<pa&&!longer)return iaBad('Look at your two percentages again: which distance gives the smaller one?');
        if(!why||!/uncertaint|Δs|delta|same|similar|fraction|percent/i.test(t))return iaBad('Explain why: what happens to s, and to its uncertainty, as D increases?');
        return iaOk('At a larger D the fringes are further apart, so s is larger for a similar Δs, and its percentage uncertainty is smaller.');}});
    iaQ({id:'e.origin',step:'s8',sec:'ev',ck:['E2'],own:true,fuzzy:true,need:needAn,prompt:'Systematic error. Does your graph go through the origin? Use your intercepts. Then give a possible cause of a systematic error in your method, and which way it would shift the graph.',
      fields:[{k:'a',t:'area',rows:2,label:'Does it go through the origin?'},{k:'b',t:'area',rows:3,label:'A possible cause, and which way it would shift the graph'}],
      check:g=>{const R=iaRes(),lo=Math.min(R.cx,R.cn),hi=Math.max(R.cx,R.cn),want=lo<=0&&hi>=0?'yes':(lo>0?'pos':'neg'),t=g('b');
        const a=g('a'),an=iaNums(a);
        if(!(iaHas(an,R.cx,0.03,0.006)&&iaHas(an,R.cn,0.03,0.006)))return iaBad('Quote both intercepts, as you entered them in step 6.');
        const no=/\b(not|doesn.?t|does not|isn.?t|both (above|below)|miss)/i.test(a),yes=/origin|zero|\b0\b/i.test(a);
        if(want==='yes'?(no||!yes):!no)return iaBad('Look at your two intercepts again. Does the range between them include zero?');
        if(iaWords(t)<8||!/slit|slide|holder|tape|sag|screen|laser|front|back|zero|end|measur/i.test(t))return iaBad('Name a cause in your method: think about where D is measured from and to.');
        if(!/long|short|more|less|larger|smaller|bigger|above|below|up|down|shift|intercept|near|far|clos/i.test(t))return iaBad('Say which way it would shift the distances or the graph.');
        return iaOk(want==='yes'?'No sign of a systematic error in D here, and you know what to look for.':'A systematic error that shifts every point the same way.');}});
  }
};

/* the diagram (Figure 1): a top view of the bench, and the paper on the screen seen from the front. Fixed colours on white, so it
   looks the same on the page and in the Word report. */
X.diagram=function(){
  const f='font-family="Arial, Helvetica, sans-serif" font-size="13" fill="#222"',red='#c0392b';
  let o='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 400" width="560" height="400" role="img" aria-label="Young\'s double slit, seen from above: a laser shines through a double-slit slide onto a screen a distance D away, measured with a tape measure from the slits to the screen. Below, the paper on the screen seen from the front: eleven bright fringes, with w the distance across 10 fringe separations.">';
  o+='<rect width="560" height="400" fill="#fff"/>';
  // bench (top view)
  o+='<rect x="20" y="40" width="520" height="190" fill="#f4f1ea" stroke="#999" stroke-width="1"/>';
  o+='<text x="28" y="58" '+f+'>bench, seen from above</text>';
  // laser
  o+='<rect x="40" y="124" width="80" height="22" rx="4" fill="#555" stroke="#222" stroke-width="1.5"/><rect x="120" y="130" width="8" height="10" fill="#333"/>';
  o+='<text x="80" y="168" text-anchor="middle" '+f+'>laser (650 nm)</text>';
  o+='<line x1="128" y1="135" x2="196" y2="135" stroke="'+red+'" stroke-width="2"/>';
  // slide in its holder: two slits
  o+='<rect x="190" y="92" width="18" height="86" fill="#d9d9d9" stroke="#222" stroke-width="1.2"/>';
  o+='<rect x="196" y="95" width="6" height="80" fill="#fff" stroke="#222" stroke-width="1"/>';
  o+='<line x1="199" y1="95" x2="199" y2="131" stroke="#222" stroke-width="2"/><line x1="199" y1="134" x2="199" y2="136" stroke="#222" stroke-width="2"/><line x1="199" y1="139" x2="199" y2="175" stroke="#222" stroke-width="2"/>';
  o+='<text x="199" y="84" text-anchor="middle" '+f+'>double slit, d = 0.250 mm</text>';
  // spreading light to the screen
  o+='<path d="M202,133 L494,78 M202,133 L494,135 M202,137 L494,135 M202,137 L494,192" stroke="'+red+'" stroke-width="1" stroke-dasharray="5 4" fill="none" opacity=".8"/>';
  // screen
  o+='<rect x="494" y="64" width="12" height="142" fill="#fff" stroke="#222" stroke-width="1.5"/>';
  for(let i=0;i<11;i++)o+='<rect x="490" y="'+(80+i*11)+'" width="4" height="5" fill="'+red+'"/>';
  o+='<text x="500" y="222" text-anchor="middle" '+f+'>screen</text>';
  // D, from the slits to the screen
  o+='<line x1="199" y1="182" x2="199" y2="210" stroke="#555" stroke-width="1" stroke-dasharray="3 3"/><line x1="494" y1="206" x2="494" y2="210" stroke="#555" stroke-width="1"/>';
  o+='<line x1="202" y1="200" x2="491" y2="200" stroke="#222" stroke-width="1.5"/><path d="M202,200 l10,-4 v8 z M491,200 l-10,-4 v8 z" fill="#222"/>';
  o+='<text x="346" y="194" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="16" font-style="italic" fill="#222">D</text>';
  o+='<text x="346" y="222" text-anchor="middle" '+f+'>tape measure, from the slits to the screen</text>';
  // the paper on the screen, from the front
  o+='<text x="280" y="262" text-anchor="middle" '+f+'>the paper on the screen, seen from the front</text>';
  o+='<rect x="100" y="272" width="360" height="72" fill="#fff" stroke="#222" stroke-width="1.2"/>';
  for(let i=0;i<13;i++){const x=110+i*28,c=Math.abs(i-6);o+='<rect x="'+(x-5)+'" y="282" width="10" height="52" rx="4" fill="'+red+'" opacity="'+(1-c*0.11).toFixed(2)+'"/>';}
  o+='<line x1="138" y1="276" x2="138" y2="352" stroke="#222" stroke-width="1"/><line x1="418" y1="276" x2="418" y2="352" stroke="#222" stroke-width="1"/>';
  o+='<line x1="141" y1="364" x2="415" y2="364" stroke="#222" stroke-width="1.5"/><path d="M141,364 l10,-4 v8 z M415,364 l-10,-4 v8 z" fill="#222"/><line x1="138" y1="352" x2="138" y2="370" stroke="#222" stroke-width="1"/><line x1="418" y1="352" x2="418" y2="370" stroke="#222" stroke-width="1"/>';
  o+='<text x="278" y="388" text-anchor="middle" '+f+'><tspan font-style="italic">w</tspan> = 10 fringe separations, centre to centre (ruler)</text>';
  o+='<text x="152" y="304" font-family="Arial, Helvetica, sans-serif" font-size="13" font-style="italic" fill="#222">s</text>';
  o+='<line x1="138" y1="310" x2="166" y2="310" stroke="#222" stroke-width="1"/>';
  o+='</svg>';
  return o;
};
