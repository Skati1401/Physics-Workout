/* ================= IA practice: the simple pendulum (everything about this experiment) =================
   The engine (tools/ia-gen/engine.js) reads only X. Alex checked and replaced the DRAFT blocks on 20 Dec 2026 (draft:false);
   while X.draft is true each shows a "DRAFT — replace" tag on the page and a note in the Word report:
     1. X.model     research question, apparatus and method steps (the steps keep their tags: the step 1 questions find them by tag)
     2. X.diagram() Figure 1
     3. X.ck        the eight checklists (one per report section); every item must be asked about (iaCoverage() checks on load)
     4. X.sources   the sources of error step 8 recognises in what students type
   Young's double slit is the second folder beside this one (experiments/yds, 9ap); both build from the same engine.
   The wording the engine used to hold (the raw-data messages, the sample calculation, the report lines) moved here on
   20 Dec 2026 unchanged, so this page reads exactly as before. */
const X={
  draft:false,
  name:'Simple pendulum',
  file:'Pendulum IA',                      // file names: "Pendulum IA results.xlsx", "Pendulum IA report.docx"
  model:{
    title:'Investigating how the period of a simple pendulum depends on its length, to find the gravitational field strength g',
    rq:'How does the period T of a simple pendulum depend on its length l, for l between 0.300 m and 1.000 m, and what value of the gravitational field strength g does this give?',
    apparatus:['Retort stand with a boss and clamp','Cotton thread, about 1.5 m, tied to a pin in a cork held in the clamp','Brass bob, mass about 50 g, with a hook','Metre rule (resolution 1 mm)','Digital stopwatch (resolution 0.01 s)','Fiducial marker, and a card marked with the release point'],
    steps:[
      {tags:['pivot'],text:'Push a pin through a cork, hold the cork in the clamp at the top of the stand and tie the thread to the pin. The pin is the pivot.'},
      {tags:['hazard'],text:'Hazards: a falling bob. The bob is light (about 50 g) and everyone stays clear of the swing. There are no ethical or environmental issues.'},
      {tags:['measureL'],text:'Hang the bob on the thread. Measure l with the metre rule, held vertically and read at eye level, from the pin (the pivot) to the centre of the bob. Record l to the nearest millimetre, in metres (e.g. 0.700 m).'},
      {tags:['range'],text:'Use eight lengths, from l = 1.000 m down to l = 0.300 m in steps of 0.100 m, shortening the thread each time.'},
      {tags:['fiducial'],text:'Place the fiducial marker at the equilibrium position of the bob and look at it at eye level, so that the stopwatch is always started and stopped as the bob crosses the same point.'},
      {tags:['amplitude'],text:'Pull the bob aside to the marked card, which gives an angle of about 5° (less than 10°), and release it without pushing.'},
      {tags:['nosc'],text:'Time 10 complete oscillations, starting and stopping the stopwatch as the bob passes the marker moving in the same direction. Timing 10 oscillations instead of one makes reaction time a much smaller fraction of the reading. Record the time t to 0.01 s.'},
      {tags:['repeats'],text:'After taking the times at each length, repeat the whole experiment two more times, recording all three values. If one value is far from the other two, time it again.'}
    ]
  },
  accepted:{v:9.81,text:'9.81 m s⁻²'},
  secs:[['meth','Method and diagram'],['var','Variables'],['raw','Raw data'],['proc','Processed data'],['graph','Graph'],['an','Max and min lines'],['cc','Conclusion'],['ev','Evaluation']],
  givenCk:['M1','M2','M3','M5'],   // met by the model method itself: ticked without a question
  stepSecs:{s1:'meth',s2:'var',s3:'raw',s4:'proc',s5:'graph',s6:'an',s7:'cc',s8:'ev'},
  // checklists, from Alex's Physics IA Checklist, cut down to what this practice asks (checked by Alex, 20 Dec 2026).
  ck:{
    meth:[
      ['M1','The range of the independent variable (with units) and how the dependent variable is measured are stated.'],
      ['M2','At least six values of the independent variable (ideally 8 or more), each repeated at least three times.'],
      ['M3','The method has measures that make readings reliable and accurate (e.g. a fiducial marker, timing 10 oscillations).'],
      ['M4','A labelled diagram shows the set-up, with a figure number and a descriptive title.'],
      ['M5','Hazards are identified and reduced, and ethical and environmental issues are addressed (or "none" is stated).']
    ],
    var:[
      ['V1','Independent variable: name and unit, how it is measured, its range and number of values, and its uncertainty.'],
      ['V2','Dependent variable: name and unit, how it is measured (and how T is found from it), and the number of repeats.'],
      ['V3','At least three controlled variables, each with why it must be kept constant and how it is kept constant.']
    ],
    raw:[
      ['R1','Every column heading has the variable, the unit and the uncertainty.'],
      ['R2','Raw data are recorded to the resolution of the instrument (l to 0.001 m, t to 0.01 s).'],
      ['R3','Enough data to show a clear trend: eight lengths over a suitable range, three repeats at each.'],
      ['R4','Repeats are checked against each other, and any that disagree are measured again.']
    ],
    proc:[
      ['P1','Average t is given to the same number of decimal places as the raw data (2).'],
      ['P2','Δt is half the range of the repeats, or the reaction-time uncertainty if that is larger (never zero).'],
      ['P3','Uncertainties are carried through with formulas: ΔT = [[Δt|10]] and Δ(T²) = 2TΔT.'],
      ['P4','Every processed column heading has the variable, the unit and the uncertainty.'],
      ['P5','A sample calculation is shown, with the uncertainty to 1 significant figure.']
    ],
    graph:[
      ['G1','T² is plotted against l (T² on the y-axis), because the theory predicts a straight line: T² = [[4π²|g]] l.'],
      ['G2','Both axes have the quantity and the unit, and the graph has a figure number and a descriptive title.'],
      ['G3','Vertical error bars show Δ(T²) for every point (the uncertainty in l is too small to show).'],
      ['G4','No trendline from Excel: max and min lines are drawn by hand through the error bars of all the points.']
    ],
    an:[
      ['A1','The max and min lines go through the error bars of all the points, not just the first and last.'],
      ['A2','The gradient of each line is found from two well-separated points read off that line, with units.'],
      ['A3','The intercept of each line is found, with units.'],
      ['A4','g is found from each gradient (g = [[4π²|gradient]]); g is their mean and Δg half their difference.']
    ],
    cc:[
      ['C1','The research question is answered: g ± Δg with the unit, Δg to 1 significant figure and g to the same decimal places.'],
      ['C2','g is compared with the accepted value quantitatively, using the uncertainty.'],
      ['C3','The intercepts are used to say whether there is a systematic error.'],
      ['C4','How strongly the data support T² ∝ l is explained, using the uncertainty (without "proves").']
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
        o.name=!/length|\bl\b/i.test(c.name)?'Name the quantity you change on purpose.':(!/\bm\b|metre|meter/i.test(c.name)||/\b(cm|mm)\b/i.test(c.name)?'Give its unit: the method records lengths in metres.':'');
        o.how=!/rule|ruler|metre stick|meter stick|tape/i.test(c.how)?'Say what you measure it with.':(!/pivot|clamp|block|top/i.test(c.how)||!/centre|center|middle/i.test(c.how)?'Say where you measure from and to: from the pivot to the centre of the bob.':'');
        const L=iaLens(c.range),cnt=iaCount(c.range);
        o.range=L.length<2?'Give the shortest and the longest length, in metres.':(Math.max.apply(null,L)<2*Math.min.apply(null,L)?'Your longest length should be at least twice your shortest: spread them wider.':(cnt==null?'Say how many lengths you use.':(cnt<6?'Use at least six lengths (ideally eight).':'')));
        const u=iaLenU(c.unc);
        o.unc=u==null?'Give the uncertainty with its unit (e.g. ± … m).':(u>=0.0005-1e-9&&u<=0.001+1e-9?'':(u>0.001?'That is bigger than a metre rule gives: it reads to the nearest millimetre.':'That is smaller than a metre rule can read.'));
        return o;}},
      {id:'v.dv',head:'Dependent',ck:['V2'],check:c=>{
        const o={};
        o.name=!/period|\bT\b/.test(c.name)&&!/period/i.test(c.name)?(/time/i.test(c.name)?'The research question is about the period T. You find T from the time for 10 oscillations, but T is the dependent variable.':'Name the quantity that changes when l changes.'):(!/\bs\b|second/i.test(c.name)?'Give its unit.':'');
        const m=[];
        if(!/stop.?watch|timer|clock/i.test(c.how))m.push('Say what you time it with.');
        if(!(/oscillation|swing|cycle/i.test(c.how)&&/\b(10|ten)\b/i.test(c.how)))m.push('Say how many oscillations you time.');
        if(!/divid|÷|\/\s*10|by 10|by ten|one oscillation|per oscillation|single oscillation/i.test(c.how))m.push('Say how you get T from the time for 10 oscillations.');
        o.how=m.join(' ');
        o.range=(/repeat|times|each|trial|reading|attempt/i.test(c.range)&&iaNums(c.range).some(v=>v>=3&&v<=10&&v===Math.round(v)))||/\b(three|four|five)\b/i.test(c.range)?'':'Say how many times you time it at each length (at least three).';
        const nums=iaNums(c.unc);
        o.unc=nums.some(v=>v>=0.1&&v<=0.4)?'':(nums.some(v=>Math.abs(v-0.01)<1e-9||Math.abs(v-0.005)<1e-9)?'That is the stopwatch\'s resolution. Your reaction time when you start and stop it is much larger: use that.':'Give the uncertainty in each timing, in seconds. Think about your reaction time as well as the stopwatch.');
        return o;}}
    ],
    ctrl:{
      cols:[['name','Controlled variable'],['why','Why you control it'],['how','How you control it']],
      ck:['V3'],min:3,max:6,
      intro:'Think about everything besides l that could change the period, or change how you measure it.',
      missMsg:'That is not something that changes the period or how you measure it. Think about the bob, the thread, the angle, the pivot, the timing.',
      whyMsg:'Say what would go wrong, for T or for measuring l, if it changed.',
      cats:[
        {id:'size',name:/size|shape|radius|diameter|surface/i,why:/air|drag|damp|resistance|energy|slow|centre of mass|center of mass|length/i,how:/same|spherical|dense|compact|keep|constant|one bob/i},
        {id:'mass',name:/mass|weight/i,why:/air|drag|damp|centre of mass|center of mass|fair|one variable|only (one|the)|not depend|independent|stretch/i,how:/same bob|same mass|one bob|use the same|balance|weigh|not change|keep|constant|fixed|every/i},
        {id:'angle',name:/amplitude|angle|release|displacement|initial/i,why:/small|10|approximat|period (depends|increases|is longer|changes)|longer|simple harmonic|shm|equation/i,how:/protractor|mark|card|template|same (release|angle|point|position)|measure|check|release from|less than|<\s*10|5/i},
        {id:'string',name:/string|thread|cord|rope|material|stretch/i,why:/length|stretch|extension|l (change|vary)|mass|inextensible|period/i,how:/same (string|thread)|one (string|thread)|inextensible|cotton|not stretch|thin|check|constant|keep/i},
        {id:'pivot',name:/pivot|clamp|support|stand|suspension/i,why:/slip|length|l (change|vary)|friction|energy|swing|move|fixed|wobble|period/i,how:/clamp|tighten|wood|cork|block|g-clamp|fix|lock|firm|secure|same/i},
        {id:'n',name:/number of (oscillations|swings|cycles)|oscillations (timed|counted)|timing/i,why:/uncertaint|reaction|percentage|fraction|accura|precision|fair|reliab|compar|same/i,how:/10|ten|same number|always|every|count|keep|constant|fixed/i},
        {id:'place',name:/location|place|gravit|\bg\b|draught|air (flow|movement)|temperature|room|environment/i,why:/g\b|gravit|draught|air|disturb|temperature|period|random/i,how:/same (place|room|location|bench)|shield|door|window|screen|close|still|indoors|draught/i}
      ]
    }
  },

  /* ---------- step 3: the results table ---------- */
  raw:{
    rows:8, reps:3, n:10, xdp:3, ydp:2, agree:2,   // agree: a timing more than agree × Δt(reaction) from the mean of the others is flagged
    x:{k:'l',title:'L'}, y:{k:'t',title:'t'},     // columns L | t1 | t2 | t3 | average t | uncertainty
    after:['average t','uncertainty'],
    uDefault:0.2, yUnit:'s', xRange:[0,3],         // uDefault: the timing uncertainty used until the heading gives one; xRange: lengths outside it are flagged
    intro:'t is the time for 10 oscillations.',
    caption:'t is the time for 10 oscillations',
    checks:'every length to 0.001 m and every timing to 0.01 s; the three timings at each length agree to within 2 × your uncertainty; and the times are what 10 swings of that length should take.',
    msg:{xdp:'Record L to 3 decimal places (to 0.001 m), e.g. 0.700', xRange:'lengths are in metres (between 0 and 3 m).',
      ydp:'Record every timing to 2 decimal places (to 0.01 s), as the stopwatch shows', xWord:'length',
      spread:'Your longest length is less than twice your shortest: spread the lengths over a wider range, as the method does.',
      redo:'Time it again in the lab.', redoRow:'Time a row again rather than change a number.',
      ok:'Eight lengths, three timings each, recorded to the resolution of the instruments, and the repeats agree.',
      sameU:'Use the same uncertainty in every timing column.', needHead:'Check your headings first: the uncertainty of the timings is used to check your repeats.'},
    // each raw column's one-line heading, split by iaHead into name (v), unit (u) and uncertainty (e): '' = fine, otherwise the feedback
    head:{
      x:{v:s=>/\bl\b|length/i.test(s)?'':'Write the variable: the length l.',
         u:s=>/^\s*\(?\s*m\s*\)?\s*$|^\s*metres?\s*$/i.test(s)?'':(/cm|mm/i.test(s)?'Record lengths in metres: the unit is m.':'Write the unit of l.'),
         e:s=>{const v=iaUnc(s);return v==null?'Write the uncertainty as a number, e.g. ± 0.001.':(Math.abs(v-0.001)<1e-9||Math.abs(v-0.0005)<1e-9?'':(v>=0.5&&v<=1?'That is in millimetres. The column is in metres.':'A metre rule reads to the nearest millimetre: what is that in metres?'));}},
      y:{v:(s,j)=>/\bt\b|t\s*[123₁₂₃]|time/i.test(s)?'':'Write the variable: the time t for 10 oscillations ('+'t'+(j+1)+').',
         u:s=>/^\s*\(?\s*s\s*\)?\s*$|^\s*seconds?\s*$/i.test(s)?'':'Write the unit of t.',
         e:s=>{const v=iaUnc(s);return v==null?'Write the uncertainty as a number, e.g. ± 0.2.':(v>=0.1&&v<=0.4?'':(Math.abs(v-0.01)<1e-9||Math.abs(v-0.005)<1e-9?'That is the stopwatch\'s resolution. Your reaction time is much larger, so use that.':'Use your reaction time when starting and stopping the stopwatch (between 0.1 s and 0.4 s).'));}}
    },
    // one row's readings against the physics: '' = plausible, otherwise the feedback
    plausible:(l,tbar)=>{
      const g=4*Math.PI*Math.PI*l*100/(tbar*tbar),want=20*Math.PI*Math.sqrt(l/9.81);
      if(g>=8&&g<=11.5)return '';
      return 'ten oscillations of a '+iaFmt(l,3)+' m pendulum take about '+want.toFixed(1)+' s, but your times average '+tbar.toFixed(2)+' s.'+(Math.abs(tbar*2-want)<0.15*want?' Did you count a swing there and back as one oscillation?':' Check l is in metres and t is the time for all 10 oscillations.');
    }
  },

  /* ---------- step 4: the Excel file ---------- */
  xl:{
    sheet:'Results',
    title:'Simple pendulum: results and processing',
    note:'t is the time for 10 oscillations. Fill in the shaded cells only: follow the numbered steps on the IA page (step 4).',
    uLabel:'Uncertainty in each timing / s',
    // the shaded columns, in order from F. calc(r, s): r = {x, ys, tbar, half, u} for the row, s = the values of the columns before
    // this one (the expected values, or, when a file is checked, the student's own: so one slip is not counted again in later columns).
    // v and unit check the heading (row 4); dp: the decimal places the column must show; sameDpAs: show as many decimal places as that column.
    cols:[
      {k:'tbar',name:'average t',v:/av|mean|t̄|t\s*bar/i,unit:'s',calc:r=>r.tbar,dp:2,dpNote:', the same as your timings'},
      {k:'dt',name:'Δt',v:/Δ|delta|uncert|±|\bdt\b/i,unit:'s',calc:r=>Math.max(r.half,r.u)},
      {k:'T',name:'T',v:/\bT\b|period/,unit:'s',calc:(r,s)=>s.tbar/10,dp:3},
      {k:'dT',name:'ΔT',v:/Δ|delta|uncert|±|\bdT\b/i,unit:'s',calc:(r,s)=>s.dt/10},
      {k:'T2',name:'T²',v:/T\s*(\^?\s*2|²)|T2|squared/i,unit:'s²',calc:(r,s)=>s.T*s.T,sameDpAs:'dT2'},
      {k:'dT2',name:'Δ(T²)',v:/Δ|delta|uncert|±/i,unit:'s²',calc:(r,s)=>2*s.T*s.dT}
    ],
    // typical slips, tried in order when a cell is wrong: [column, test(value, r, expected, s), message]
    slips:[
      ['dt',(v,r)=>r.u>r.half&&iaClose(v,r.half,0.01,1e-4),'this is half the range, but your reaction-time uncertainty (in C3) is larger here: use the larger.'],
      ['dt',(v,r)=>r.half>r.u&&iaClose(v,r.u,0.01,1e-4),'this is your reaction-time uncertainty, but half the range of your repeats is larger here: use the larger.'],
      ['dt',(v,r)=>iaClose(v,2*r.half,0.01,1e-4)&&r.half>0,'this is the whole range. Δt is half the range.'],
      ['T',(v,r,e,s)=>iaClose(v,s.tbar,0.002),'this is the time for 10 oscillations. T is the time for one: divide by 10.'],
      ['dT',(v,r,e,s)=>iaClose(v,s.dt,0.01,1e-5),'this is Δt. ΔT is Δt divided by 10, like T.'],
      ['T2',(v,r,e,s)=>iaClose(v,2*s.T,0.005),'this is 2 × T. T² is T × T (=H5^2).'],
      ['dT2',(v,r,e,s)=>iaClose(v,2*s.dT,0.01,1e-6),'this is 2 × ΔT. Δ(T²) = 2 × T × ΔT.'],
      ['dT2',(v,r,e,s)=>iaClose(v,s.dT*s.dT,0.01,1e-7),'this is (ΔT)². Δ(T²) = 2 × T × ΔT.']
    ],
    // the numbered instructions (desktop Excel for Windows). {F7} and so on are cells; text only, no screenshots.
    steps:[
      'Press <b>Download the Excel file</b> above. Open it in Excel. If a yellow bar says Protected View, click <b>Enable Editing</b>. Then <b>File › Save As</b> and save it in your own folder as an Excel Workbook (*.xlsx).',
      'Look at the sheet. Your headings from step 3 are in row 4 and your results in columns B to E, rows 5 to 12. Your timing uncertainty is in <b>C3</b>. Do not change them. You fill in the <b>shaded</b> cells, columns F to K.',
      {q:'x.qhead',t:'Headings. In <b>F4</b> to <b>K4</b> type a heading for each column: the name, then the unit in brackets: average t (s), Δt (s), T (s), ΔT (s), T² (s²), Δ(T²) (s²). Each of these columns has its own uncertainty column, so no ± in these headings. (For Δ use <b>Insert › Symbol</b>; for ² type s^2 or use Insert › Symbol.)'},
      {q:'x.qavg',t:'Average time. Click <b>F5</b> and type <b>=AVERAGE(C5:E5)</b> then press Enter.'},
      {q:'x.qdt',t:'Uncertainty in t. Click <b>G5</b> and type <b>=MAX((MAX(C5:E5)-MIN(C5:E5))/2,$C$3)</b> then press Enter. The $ signs keep C3 fixed when you copy the formula down.'},
      {q:'x.qT',t:'Period and its uncertainty. In <b>H5</b> type <b>=F5/10</b>. In <b>I5</b> type <b>=G5/10</b>.'},
      {q:'x.qT2',t:'T² and its uncertainty. In <b>J5</b> type <b>=H5^2</b>. In <b>K5</b> type <b>=2*H5*I5</b>.'},
      'Copy the formulas down. Select <b>F5:K5</b>, then drag the small square at the bottom-right corner of the selection down to row 12. (Or select <b>F5:K12</b> and press <b>Ctrl+D</b>.) Every row now has its own values.',
      {q:'x.qdp',t:'Decimal places. Select <b>F5:F12</b> and use <b>Home › Number › Increase Decimal</b> or <b>Decrease Decimal</b> until it shows the same decimal places as your timings. Do the same for <b>H5:H12</b> (one more decimal place, because T is t divided by 10). Show the uncertainties G, I and K to 1 significant figure, then give <b>J</b> (T²) the same number of decimal places as <b>K</b> (its uncertainty).'},
      'Press <b>Ctrl+S</b> to save. Then upload the file below: the page reads only the shaded columns and checks every row against your results from step 3.'
    ]
  },

  /* ---------- step 5: the graph in Excel and Word (the page does not check the graph) ---------- */
  graphSteps:[
    {q:'g.axes',t:'In Excel, select <b>B5:B12</b> (l). Hold <b>Ctrl</b> and select <b>J5:J12</b> (T²). Do not include the headings.'},
    '<b>Insert › Charts › Insert Scatter (X, Y)</b> and choose the first one, <b>Scatter</b> (markers only, no lines).',
    'Change the markers to crosses: right-click any point › <b>Format Data Series</b> › <b>Fill &amp; Line</b> (the paint pot) › <b>Marker</b> › <b>Marker Options</b> › <b>Built-in</b> › <b>Type</b>: × , size 7.',
    {q:'g.labels',t:'Axis titles: click the chart, then the <b>+</b> (Chart Elements) beside it, and tick <b>Axis Titles</b>. Click each title and type the axis titles you wrote.'},
    {q:'g.title',t:'Chart title: click the title and type your figure title.'},
    {q:'g.bars',t:'Error bars: <b>+</b> › <b>Error Bars</b> › <b>More Options…</b>. At the top of the Format Error Bars pane, open the list next to <b>Error Bar Options</b> and choose <b>Series 1 Y Error Bars</b>. Set Direction <b>Both</b>, End Style <b>Cap</b>, Error Amount <b>Custom</b> › <b>Specify Value</b>. Clear the Positive Error Value box and select <b>K5:K12</b>; clear the Negative Error Value box and select <b>K5:K12</b> again. Click OK.'},
    'Delete the horizontal error bars: in the same list choose <b>Series 1 X Error Bars</b> and press <b>Delete</b>. (The uncertainty in l is too small to show.)',
    {q:'g.lines',t:'Do <b>not</b> add a trendline. Start both axes at zero so the intercept shows: right-click each axis › <b>Format Axis</b> › <b>Bounds</b> › <b>Minimum</b> 0. Add minor gridlines (<b>+</b> › <b>Gridlines</b> › tick Primary Minor Horizontal and Primary Minor Vertical) so you can read points accurately.'},
    'Copy the chart into Word: click the edge of the chart, press <b>Ctrl+C</b>. In your Word report choose <b>Home › Paste</b> (the arrow) › <b>Picture</b>. Click the picture › <b>Layout Options</b> › <b>In Front of Text</b>. Drag a corner until it is the width of the page (at least half a page tall). Size and place it now: do this before you draw any lines.',
    'Draw the max line: <b>Insert › Shapes › Line</b>, then drag from the left of the graph to the right. Make it the <b>steepest</b> straight line that goes through the error bar of <b>every</b> point. Draw the min line the same way: the <b>shallowest</b> line through every error bar. Make them different (Shape Format › Shape Outline › Dashes) and label them "max" and "min" with a text box.',
    'Group the lines with the chart so they move together: click the picture, hold <b>Shift</b> and click each line (and label), then right-click › <b>Group</b> › <b>Group</b>.'
  ],

  /* ---------- step 6: the graph and what comes from its gradient ---------- */
  graph:{xName:'l',yName:'T²',xUnit:'m',yUnit:'s²',mUnit:'s² m⁻¹',mUnitRx:/s\s*(\^?2|²)\s*(m\s*(\^?\s*[-−]\s*1|⁻¹)|\/\s*m)|s2\s*m-1|s\^2\s*\/\s*m/i,
    fig:2, x:p=>p.x, y:p=>p.T2, uy:p=>p.dT2},
  result:{sym:'g',name:'gravitational field strength',unit:'m s⁻²',unitRx:/m\s*s\s*(\^?\s*[-−]\s*2|⁻²)|m\s*\/\s*s\s*(\^?2|²)|m\s*s-2|n\s*kg\s*(\^?\s*[-−]\s*1|⁻¹)|n\s*\/\s*kg/i,
    fromM:m=>4*Math.PI*Math.PI/m, formula:'g = [[4π²|gradient]]', maxFrom:'min', // the steepest line gives the smallest g
    work:m=>'4π² / '+m,                                                         // the report's working: g = work(gradient)
    intercept:{zero:'the graph is consistent with a line through the origin, so there is no evidence of a systematic error in l',
      pos:'T² is larger than expected for every length, as if each true length were longer than the one measured: l may have been measured to a point above the centre of the bob (e.g. its top), or the thread slips at the pivot',
      neg:'T² is smaller than expected for every length, as if each true length were shorter than the one measured: l may have been measured to a point below the centre of the bob (e.g. its bottom)'}},

  /* ---------- step 8: the sources of error the evaluation table recognises (checked by Alex, 20 Dec 2026; 'catch' added) ---------- */
  // step 8: students type the source; it is matched to the first source whose name fits, in srcOrder
  srcOrder:['catch','pivot','amp','react','count','draught','lmeas'],
  sources:[
    {id:'react',t:'R',ev:'scatter',name:/reaction|start(ing)? and stop|stopwatch|human timing|timing by hand/i,label:'Reaction time when starting and stopping the stopwatch',
      imp:/video|slow.?motion|phone|camera|light.?gate|photogate|data.?logger|sensor|automatic|more oscillations|20 oscillations|longer|stopwatch in (the )?frame/i},
    {id:'count',t:'R',ev:'scatter',name:/count|fiducial|marker|wrong (point|place)|same point|lost track/i,label:'Starting or stopping away from the marker, or losing count of the oscillations',
      imp:/marker|fiducial|pointer|light.?gate|photogate|counter|tally|video|pin|clicker/i},
    {id:'draught',t:'R',ev:'scatter',name:/draught|draft|air (current|movement|flow)|wind|breeze|fan/i,label:'Draughts disturbing the swing',
      imp:/shield|screen|window|door|cardboard|enclos|draught.?free|box|still air/i},
    {id:'catch',t:'R',ev:'scatter',name:/snag|caught|catch(es|ing)? on|(touch|hit|rub|knock|bang|bump)(s|es|ed|ing)?( on| against| into)? (the |a )?(clamp|stand|apparatus|boss|rod|retort)/i,label:'The thread catching on the clamp or stand during a run',
      imp:/clear|away from|parallel|plane|watch|check|repeat|redo|re-?time|discard|ignore|stick(s|ing)? out|overhang|further|longer arm|move the (clamp|stand)/i},
    {id:'lmeas',t:'S',ev:'intercept',name:/length|centre|center|top of the bob|bottom of the bob|metre rule|meter rule|ruler|parallax|\bl\b/i,label:'Measuring l: the centre of the bob judged by eye, or to its top or bottom',
      imp:/vernier|calliper|caliper|micrometer|set.?square|diameter|radius|half|centre of mass|center of mass|measure the bob/i},
    {id:'pivot',t:'S',ev:'intercept',name:/slip|pivot|clamp|stretch/i,label:'The thread slipping at the pivot, so l is longer than measured',
      imp:/clamp|vice|two (blocks|pieces|corks)|split cork|tighten|g-clamp|lock|screw|jaw|fixed/i},
    {id:'amp',t:'S',ev:'result',name:/angle|amplitude|release|pulled (back )?too far|too far/i,label:'Release angle too large, so T is longer than the small-angle equation gives',
      imp:/protractor|angle|10|small|template|card|mark|release/i}
  ],
  // numbers that count as evidence from the student's own data, for each kind of source
  evidence:(kind,P,R)=>{
    const o=[];
    if(kind==='scatter')P.forEach(r=>o.push(r.range,r.half,r.dt,r.dT2,r.u));
    if(kind==='intercept'||kind==='result')o.push(R.cx,R.cn,Math.abs(R.cx),Math.abs(R.cn));
    if(kind==='result')o.push(R.g,R.dg,R.gmax,R.gmin,Math.abs(R.g-9.81),Math.abs(R.g-9.81)/9.81*100);
    return o;
  },
  why:{R:'it changes from one timing to the next, sometimes making t too long and sometimes too short, so it is random.',
       S:'it pushes every reading the same way each time, so it is systematic.'},
  evStarters:{impact:['In my data,','This made my error bars','This shifted my intercept','so my value of g'],imp:['This could be reduced by','This would reduce the error because']},
  // the Word report: the sample calculation line(s) and the paragraphs before the evaluation table
  sampleLines:()=>['Δ(T²) = 2 × T × ΔT = 2 × '+iaGet('x.sample','T')+' × '+iaGet('x.sample','dT')+' = '+iaGet('x.sample','v')+' s²'],
  evParas(){const o=[];
    if(iaIsOk('e.rand'))o.push('The largest spread of repeats was at '+X.graph.xName+' = '+iaGet('e.rand','l')+' '+X.graph.xUnit+', a range of '+iaGet('e.rand','r')+' s. '+iaGet('e.rand','c').trim());
    if(iaIsOk('e.origin'))o.push(iaGet('e.origin','a').trim()+' '+iaGet('e.origin','b').trim());
    return o;},

  /* ---------- the questions for steps 1, 5, 7 and 8 (steps 2, 3, 4 and 6 are built by the engine from the settings above) ---------- */
  questions(){
    /* step 1: the caption for the diagram */
    iaQ({id:'m.fig',step:'s1',sec:'meth',ck:['M4'],fuzzy:true,prompt:'Write the caption to go under the diagram: the figure number, then a descriptive title.',fields:[{k:'a',t:'text',ph:'Figure 1: …',w:'100%'}],
      check:g=>{const t=g('a').trim(),m=t.match(/^(figure|fig\.?)\s*(\d+)\s*[:.\-–]\s*(.*)$/i);
        if(!m)return iaBad('Start with "Figure" and its number, then a colon and the title.');
        if(+m[2]!==1)return iaBad('This is the first figure in your report, so it is Figure 1.');
        if(iaWords(m[3])<3)return iaBad('Make the title descriptive: say what the diagram shows.');
        return iaOk('A numbered caption with a descriptive title.');}});
    /* step 1: which step of the method does what (18l f45, 22 Dec 2026: the method was shown with nothing to do) */
    iaPick('m.pnosc',['M3'],'Which step makes your reaction time a much smaller fraction of each reading?','nosc',
      'Yes: timing 10 oscillations and dividing by 10 reduces the percentage uncertainty in the period.','Look for the step that times more than one oscillation.');
    iaPick('m.pfid',['M3'],'Which step makes sure the stopwatch is started and stopped at the same point of the swing every time?','fiducial',
      'Yes: a fiducial marker at the equilibrium position, where the bob moves fastest, so the crossing is easiest to judge.','Look for the step that uses a marker.');
    iaPick('m.pamp',['M3'],'Which step keeps the angle small enough for T = 2π√[[l|g]] to apply?','amplitude',
      'Yes: the equation is for small angles, so the release angle is kept below 10°.','Look for the step that sets the release angle.');
    iaPick('m.prange',['M2'],'Which step gives enough values of the independent variable, over a wide enough range?','range',
      'Yes: eight lengths from 0.300 m to 1.000 m, so the graph has enough points over a wide range.','Look for the step that gives the lengths you use.');

    /* step 5: the choices you make in Excel (the graph itself is not checked) */
    iaQ({id:'g.axes',step:'s5',sec:'graph',ck:['G1'],fuzzy:true,prompt:'What should you plot? Start from T = 2π√([[l|g]]). Which quantity goes on each axis to give a straight line, and what is its gradient?',
      fields:[{k:'y',t:'text',w:'160px',label:'Vertical axis (y)'},{k:'x',t:'text',w:'160px',label:'Horizontal axis (x)'},{k:'why',t:'area',rows:2,label:'Why, and what is the gradient?',starters:['Squaring both sides gives','so the graph is','with gradient']}],
      check:g=>{const y=g('y'),x=g('x'),w=g('why'),m=[];
        if(!/T\s*(²|\^?\s*2)|T squared|period squared/i.test(y))m.push(/\bT\b|period/i.test(y)?'T against l is a curve: square both sides of the equation and look again.':'Vertical axis: which quantity?');
        if(!/\bl\b|length/i.test(x)||/√|sqrt|root/i.test(x))m.push('Horizontal axis: which quantity?');
        if(!/straight|linear/i.test(w))m.push('Say what shape the graph should be.');
        if(!/gradient|slope/i.test(w)||!/4\s*π|4\s*pi/i.test(w)||!/\bg\b/.test(w))m.push('Give the gradient in terms of g.');
        return m.length?iaBad(m.join(' ')):iaOk('T² = (4π²/g) l: a straight line through the origin with gradient 4π²/g.');}});
    iaQ({id:'g.labels',step:'s5',sec:'graph',ck:['G2'],fuzzy:true,prompt:'Write the two axis titles you will type on your chart.',fields:[{k:'x',t:'text',w:'200px',label:'Horizontal axis'},{k:'y',t:'text',w:'200px',label:'Vertical axis'}],
      check:g=>{const x=g('x'),y=g('y'),m=[];
        if(!/\bl\b|length/i.test(x))m.push('Horizontal: name the quantity.');else if(!/\bm\b|metre|meter/i.test(x))m.push('Horizontal: add the unit.');
        if(!/T\s*(²|\^?\s*2)|T squared|period squared/i.test(y))m.push('Vertical: name the quantity.');else if(!/s\s*(²|\^?\s*2)|\bs2\b|seconds? squared/i.test(y))m.push('Vertical: add the unit (T² is in s²).');
        return m.length?iaBad(m.join(' ')):iaOk('Quantity and unit on both axes.');}});
    iaQ({id:'g.title',step:'s5',sec:'graph',ck:['G2'],fuzzy:true,prompt:'Write the title for the chart: the figure number, then a descriptive title. Figure 1 is the diagram.',fields:[{k:'a',t:'text',ph:'Figure 2: …',w:'100%'}],
      check:g=>{const t=g('a').trim(),m=t.match(/^(figure|fig\.?)\s*(\d+)\s*[:.\-–]\s*(.*)$/i);
        if(!m)return iaBad('Start with "Figure" and its number, then a colon and the title.');
        if(+m[2]!==X.graph.fig)return iaBad('Number figures in order. Figure 1 is the diagram, so this is Figure '+X.graph.fig+'.');
        if(!/(T|period)/i.test(m[3])||!/(\bl\b|length)/i.test(m[3]))return iaBad('Say which two quantities the graph shows.');
        return iaOk('A numbered title that says what the graph shows.');}});
    iaQ({id:'g.bars',step:'s5',sec:'graph',ck:['G3'],fuzzy:true,prompt:'How big is the vertical error bar on each point, and which column of your spreadsheet gives it?',
      fields:[{k:'a',t:'area',rows:2}],
      check:g=>{const t=g('a');
        if(!/Δ\s*\(?\s*T\s*(²|\^?\s*2)|delta|uncertaint/i.test(t))return iaBad('Which quantity sets the size of each bar?');
        if(!/\bK\b|column k|k\d/i.test(t))return iaBad('Name the column it comes from.');
        return iaOk('Each point gets its own Δ(T²) from column K, above and below the point.');}});
    iaQ({id:'g.lines',step:'s5',sec:'graph',ck:['G4'],fuzzy:true,prompt:'Why do you draw max and min lines by hand instead of adding an Excel trendline?',
      fields:[{k:'a',t:'area',rows:3}],
      check:g=>{const t=g('a');
        if(!/steep|shallow|max|min|largest|smallest|highest|lowest/i.test(t)||!/error bar/i.test(t))return iaBad('Say what the two lines are, and what they must pass through.');
        if(!/gradient|slope/i.test(t)||!/uncertaint|range|Δ\s*g|error in g/i.test(t))return iaBad('Say what the two lines tell you about the gradient, and so about g.');
        return iaOk('The two lines give the largest and smallest gradients your data allow, so the uncertainty in g.');}});

    /* step 4: the sample calculation */
    iaQ({id:'x.sample',step:'s4',sec:'proc',ck:['P5'],own:true,need:needRaw,
      prompt:'Sample calculation for your report: Δ(T²) = 2 × T × ΔT for your <b>shortest</b> length. Type T and ΔT from that row, then Δ(T²) to 1 significant figure.',
      fields:[{k:'T',t:'num',w:'100px',label:'T',unit:'s'},{k:'dT',t:'num',w:'100px',label:'ΔT',unit:'± s'},{k:'v',t:'num',w:'100px',label:'Δ(T²) = 2 × T × ΔT',unit:'± s²'}],
      check:g=>{const P=iaProc().rows;if(!P.length)return iaBad('Enter your results in step 3 first.');const r=P[0],T=iaN(g('T')),dT=iaN(g('dT')),v=iaN(g('v'));
        if(!isFinite(T)||!isFinite(dT)||!isFinite(v))return iaBad('Fill in all three numbers.');
        if(!iaClose(T,r.T,0.002,0.0006))return iaBad('That is not T for your shortest length ('+r.xs+' m): the average time divided by 10.');
        if(!iaClose(dT,r.dT,0.05,0.0006))return iaBad('That is not ΔT for your shortest length: Δt divided by 10.');
        if(!iaUncOk(v,r.dT2,0.15,0.0051))return iaBad(iaClose(v,2*r.dT,0.1,0.0006)?'You have 2 × ΔT. Multiply by T as well.':'Work it out again: 2 × T × ΔT.');
        if(!iaUncSf(g('v')))return iaBad('Right size. Round an uncertainty to 1 significant figure (2 is also right if it starts with a 1).');
        return iaOk('Sample calculation: Δ(T²) = 2 × '+g('T')+' × '+g('dT')+' = '+g('v')+' s².');}});

    /* step 4: the questions that open each Excel step */
    iaQ({id:'x.qhead',step:'s4',sec:'proc',ck:['P4'],fuzzy:true,prompt:'Write the heading for column H, the period, with its unit.',fields:[{k:'a',t:'text',w:'240px'}],
      check:g=>{const p=iaHead(g('a'));if(!/\bT\b|period/i.test(p.v))return iaBad('Name the quantity.');if(!/^\(?\s*s\s*\)?$|^seconds?$/i.test(p.u))return iaBad('Add its unit in brackets.');return iaOk('Name and unit.');}});
    iaQ({id:'x.qavg',step:'s4',sec:'proc',ck:['P3'],fuzzy:true,prompt:'How do you find the average time from your three timings?',fields:[{k:'a',t:'area',rows:2}],
      check:g=>{const t=g('a');return (/add|sum|total|\+/i.test(t)&&/divid|÷|\/|over/i.test(t)&&/\b3\b|three/i.test(t))||/mean/i.test(t)&&/\b3\b|three/i.test(t)?iaOk('Add the three timings and divide by 3.'):iaBad('Say what you do with the three timings, step by step.');}});
    iaQ({id:'x.qdt',step:'s4',sec:'proc',ck:['P2'],fuzzy:true,prompt:'What is the uncertainty Δt in the average time? Say how you get it from your three timings, and when you use your reaction time instead.',fields:[{k:'a',t:'area',rows:3}],
      check:g=>{const t=g('a'),m=[];
        if(!/half/i.test(t)||!/range|largest.*smallest|biggest.*smallest|highest.*lowest|max.*min/i.test(t))m.push('How do you get it from the spread of the three timings?');
        if(!/reaction/i.test(t)||!/larger|bigger|greater|more than|exceed|smaller/i.test(t))m.push('When does your reaction time take over?');
        return m.length?iaBad(m.join(' ')):iaOk('Half the range of the repeats, or your reaction-time uncertainty if that is larger: never zero.');}});
    iaQ({id:'x.qT',step:'s4',sec:'proc',ck:['P3'],fuzzy:true,prompt:'You timed 10 oscillations. How do you get the period T, and its uncertainty ΔT, from the average time and Δt?',fields:[{k:'a',t:'area',rows:2}],
      check:g=>{const t=g('a');if(!/\b10\b|ten/i.test(t)||!/divid|÷|\/|over/i.test(t))return iaBad('What do you do to the time for 10 oscillations to get one?');if(!/Δ|delta|uncertaint/i.test(t)||!/both|also|same|as well|ΔT\s*=|uncertaint\w*.*(10|ten)/i.test(t))return iaBad('And the uncertainty?');return iaOk('Divide both by 10.');}});
    iaQ({id:'x.qT2',step:'s4',sec:'proc',ck:['P3'],fuzzy:true,prompt:'When you square T, what happens to its fractional (percentage) uncertainty? Use this to write Δ(T²) in terms of T and ΔT.',fields:[{k:'a',t:'area',rows:3}],
      check:g=>{const t=g('a'),n=t.replace(/delta/gi,'Δ').replace(/[\s×*·()]/g,'');
        if(!/doubl|twice|2\s*×|×\s*2|multipl\w* by (2|two)/i.test(t)||!/fraction|percent|%/i.test(t))return iaBad('What happens to the fractional uncertainty when you square?');
        if(!/2TΔT|2ΔTT|TΔT2|Δ\(?T\^?²?2?\)?=?2TΔT/i.test(n))return iaBad('Now write Δ(T²) using T and ΔT.');
        return iaOk('The fractional uncertainty doubles, so Δ(T²) = 2TΔT.');}});
    iaQ({id:'x.qdp',step:'s4',sec:'proc',ck:['P1'],prompt:'How many decimal places should the average time show, and how many significant figures should an uncertainty have?',
      fields:[{k:'a',t:'num',w:'80px',label:'Decimal places of average t'},{k:'b',t:'num',w:'80px',label:'Significant figures of an uncertainty'}],
      check:g=>{const a=iaN(g('a')),b=iaN(g('b'));if(!isFinite(a)||!isFinite(b))return iaBad('Type two whole numbers.');if(a!==X.raw.ydp)return iaBad('Look at how many decimal places your timings have.');if(b!==1)return iaBad('Think again about the uncertainty.');return iaOk('The same decimal places as the raw timings, and 1 significant figure for an uncertainty.');}});

    /* step 7: the conclusion, one sentence at a time, each with your own numbers */
    iaQ({id:'c.g',step:'s7',sec:'cc',ck:['C1'],own:true,fuzzy:true,need:needAn,prompt:'Answer the research question: your value of g with its uncertainty and unit. Give Δg to 1 significant figure, and g to the same number of decimal places.',
      fields:[{k:'a',t:'area',rows:2,starters:['From the max and min lines of my graph of T² against l,','g =']}],
      check:g=>{const R=iaRes(),t=g('a'),p=iaParseUnc(t);
        if(!p)return iaBad('Write g as value ± uncertainty, e.g. g = … ± … m s⁻².');
        const v=iaN(p.v),u=iaN(p.u);
        if(!iaUncOk(u,R.dg,0.25,0.006))return iaBad('That uncertainty is not your Δg from step 6 ('+iaFmt(R.dg,3)+' m s⁻²).');
        if(!iaUncSf(p.u))return iaBad('Round Δg to 1 significant figure (2 is also right if it starts with a 1).');
        if(iaDp(p.v)!==iaDp(p.u))return iaBad('Give g to the same number of decimal places as Δg.');
        if(Math.abs(v-R.g)>Math.pow(10,-iaDp(p.u))*0.51+1e-9)return iaBad('That value is not your g from step 6, rounded to the decimal places of Δg.');
        if(!X.result.unitRx.test(t))return iaBad('Add the unit of g.');
        return iaOk('Your answer to the research question, rounded consistently.');}});
    iaQ({id:'c.cmp',step:'s7',sec:'cc',ck:['C2'],own:true,fuzzy:true,need:()=>needAn()||(iaIsOk('c.g')?null:'Write the first sentence first.'),
      prompt:'Compare your g with the accepted value, 9.81 m s⁻². Give the range your uncertainty allows (g − Δg to g + Δg) and say whether 9.81 m s⁻² lies inside it. Give the percentage difference.',
      fields:[{k:'a',t:'area',rows:3,starters:['My result allows g to lie between','The accepted value of 9.81 m s⁻²','The percentage difference is']}],
      check:g=>{const R=iaRes(),t=g('a'),nums=iaNums(t),m=[],p=iaParseUnc(iaGet('c.g','a')),gv=p?iaN(p.v):R.g,du=p?iaN(p.u):R.dg,lo=gv-du,hi=gv+du,inside=X.accepted.v>=lo-1e-9&&X.accepted.v<=hi+1e-9;
        if(!(iaHas(nums,lo,0,0.0051)&&iaHas(nums,hi,0,0.0051)))m.push('Give the lowest and highest values of g your result allows ('+'g − Δg and g + Δg, from your first sentence).');
        if(!iaHas(nums,X.accepted.v,0,1e-6))m.push('Quote the accepted value you compare with.');
        const pd=Math.abs(gv-X.accepted.v)/X.accepted.v*100;
        if(!iaHas(nums,pd,0.1,0.06))m.push('Give the percentage difference: [[difference from 9.81|9.81]] × 100.');
        const sIn=/\b(within|inside|in the range|consistent|agrees?|includes?|lies between)\b/i.test(t)&&!/\b(not|outside|beyond|isn.?t|doesn.?t)\b/i.test(t),sOut=/\b(outside|not within|not inside|beyond|not consistent|inconsistent|does not include|doesn.?t include|not in)\b/i.test(t);
        if(inside&&!sIn)m.push('9.81 lies inside your range: say so.');
        if(!inside&&!sOut)m.push('9.81 lies outside your range: say so, and that your result does not agree with it within its uncertainty.');
        return m.length?iaBad(m.join(' ')):iaOk(inside?'The accepted value lies inside your range: your result agrees with it within its uncertainty.':'A clear, quantitative comparison: the accepted value is outside your range.');}});
    iaQ({id:'c.int',step:'s7',sec:'cc',ck:['C3'],own:true,fuzzy:true,need:needAn,prompt:'Theory says the line goes through the origin. Give the intercepts of your max and min lines and say what they show: does the range between them include zero, and is there a systematic error?',
      fields:[{k:'a',t:'area',rows:3,starters:['The intercepts of my max and min lines are','This range','This suggests that']}],
      check:g=>{const R=iaRes(),t=g('a'),nums=iaNums(t),m=[];
        if(!(iaHas(nums,R.cx,0.03,0.0006)&&iaHas(nums,R.cn,0.03,0.0006)))m.push('Quote both intercepts, as you entered them in step 6.');
        const lo=Math.min(R.cx,R.cn),hi=Math.max(R.cx,R.cn);
        if(lo<=0&&hi>=0){if(!/\b(zero|0|origin)\b/i.test(t)||!/includ|within|consistent|between|contain|spans?|either side|no (evidence|significant|systematic)/i.test(t))m.push('Your range of intercepts includes zero: say so, and that there is no evidence of a systematic error.');}
        else{if(!/systematic/i.test(t))m.push('Your intercepts are both '+(lo>0?'above':'below')+' zero: say that this suggests a systematic error.');
          else if(lo>0?!/short|above|top|less than|slip|longer|too small|underestimat/i.test(t):!/long|below|bottom|more than|too (large|big)|overestimat/i.test(t))m.push('Say which way the error goes: '+(lo>0?'T² is too large for each l, as if each true length were longer than measured.':'T² is too small for each l, as if each true length were shorter than measured.'));}
        return m.length?iaBad(m.join(' ')):iaOk('The intercepts are used to judge the systematic error.');}});
    iaQ({id:'c.str',step:'s7',sec:'cc',ck:['C4'],own:true,fuzzy:true,need:needAn,prompt:'How strongly do your data support T² ∝ l? Give the percentage uncertainty in g, say whether straight lines pass through all your error bars, and use the intercepts to say whether the relationship is proportional or only linear. Do not write "proves".',
      fields:[{k:'a',t:'area',rows:3,starters:['The percentage uncertainty in g is','Straight lines pass through','so the data support']}],
      check:g=>{const R=iaRes(),t=g('a'),nums=iaNums(t),m=[];
        if(/prove/i.test(t))m.push('Data support a relationship or are consistent with it; they do not prove it.');
        if(!iaHas(nums,R.dg/R.g*100,0.2,0.15))m.push('Give the percentage uncertainty in g: [[Δg|g]] × 100.');
        if(!/straight|linear|line/i.test(t)||!/error bar/i.test(t))m.push('Say whether straight lines pass through the error bars of all your points.');
        const zero=Math.min(R.cx,R.cn)<=0&&Math.max(R.cx,R.cn)>=0,saysProp=/\bproportional\b/i.test(t)&&!/not (directly )?proportional/i.test(t);
        if(zero&&!/proportional/i.test(t))m.push('Your intercepts include zero, so say the data support T² being directly proportional to l.');
        if(!zero&&saysProp)m.push('Your intercepts do not include zero, so the data show a linear relationship, not a proportional one.');
        return m.length?iaBad(m.join(' ')):iaOk('The strength of the support, with your uncertainty.');}});

    /* step 8: guided questions before the evaluation table */
    iaQ({id:'e.rand',step:'s8',sec:'ev',ck:['E1'],own:true,fuzzy:true,need:needAn,prompt:'Biggest random error. Find the length where your three timings are most spread out. Give that length and its range (largest timing − smallest), and compare the range with your reaction-time uncertainty.',
      fields:[{k:'l',t:'num',w:'100px',label:'Length',unit:'m'},{k:'r',t:'num',w:'100px',label:'Range of the timings',unit:'s'},{k:'c',t:'area',rows:2,label:'Compared with my reaction-time uncertainty',starters:['The range is','than twice my reaction-time uncertainty of']}],
      check:g=>{const P=iaProc().rows,mx=Math.max.apply(null,P.map(r=>r.range)),l=iaN(g('l')),r=iaN(g('r')),t=g('c');
        if(!isFinite(l)||!isFinite(r))return iaBad('Type the length and the range.');
        const row=P.find(p=>Math.abs(p.x-l)<1e-6);
        if(!row)return iaBad('That is not one of your lengths.');
        if(Math.abs(row.range-mx)>1e-6)return iaBad('That is not the length with the biggest spread. Look at the largest minus the smallest timing in every row.');
        if(!iaClose(r,mx,0,0.006))return iaBad('Work out the range again: largest timing minus smallest, at that length.');
        if(!t.trim())return iaBad('Compare the range with your reaction-time uncertainty.');
        if(!iaHas(iaNums(t),iaU(),0,0.006)&&!iaHas(iaNums(t),2*iaU(),0,0.006))return iaBad('Quote your reaction-time uncertainty in the comparison.');
        const want=mx>2*iaU()+1e-9?'big':'small',big=/\b(bigger|larger|greater|more)\b/i.test(t)&&!/\b(not|no) (bigger|larger|greater|more)\b/i.test(t),small=/\b(smaller|less|within|similar|about the same|no (bigger|larger|greater|more)|not (bigger|larger|greater|more))\b/i.test(t);
        if(want==='big'&&!(big&&!small))return iaBad('Compare '+iaFmt(mx,2)+' s with twice '+iaFmt(iaU(),2)+' s again.');
        if(want==='small'&&!small)return iaBad('Compare '+iaFmt(mx,2)+' s with twice '+iaFmt(iaU(),2)+' s again.');
        return iaOk(want==='big'?'Your repeats spread more than reaction time alone explains: look for another random error too (counting, the marker).':'Reaction time when starting and stopping the stopwatch explains your spread: it is your biggest random error.');}});
    iaQ({id:'e.origin',step:'s8',sec:'ev',ck:['E2'],own:true,fuzzy:true,need:needAn,prompt:'Systematic error. Does your graph go through the origin? Use the intercepts of your max and min lines. Then give a possible cause of a systematic error in your method.',
      fields:[{k:'a',t:'area',rows:2,label:'Does it go through the origin? Quote your intercepts.',starters:['The intercepts of my max and min lines are','so my graph']},{k:'b',t:'area',rows:3,label:'A possible cause of systematic error, and which way it would shift the graph',starters:['If l was measured to','the thread could slip at the pivot,','This would make every length']}],
      check:g=>{const R=iaRes(),lo=Math.min(R.cx,R.cn),hi=Math.max(R.cx,R.cn),want=lo<=0&&hi>=0?'yes':(lo>0?'pos':'neg'),t=g('b');
        const a=g('a'),an=iaNums(a);
        if(!(iaHas(an,R.cx,0.03,0.0006)&&iaHas(an,R.cn,0.03,0.0006)))return iaBad('Quote both intercepts, as you entered them in step 6.');
        const no=/\b(not|doesn.?t|does not|isn.?t|both (above|below)|miss)/i.test(a),yes=/origin|zero|\b0\b/i.test(a);
        if(want==='yes'?(no||!yes):!no)return iaBad('Look at your two intercepts again: '+iaFmt(R.cx,3)+' s² and '+iaFmt(R.cn,3)+' s². Does the range between them include zero?');
        if(iaWords(t)<8||!/top|bottom|centre|center|middle|radius|diameter|bob|pivot|slip|clamp|ruler|rule|parallax|eye/i.test(t))return iaBad('Name a cause in your method: think about where l is measured from and to.');
        if(!/long|short|more|less|larger|smaller|bigger|above|below|up|down|shift|intercept/i.test(t))return iaBad('Say which way it would shift the lengths or the graph.');
        return iaOk(want==='yes'?'No sign of a systematic error in l here, and you know what to look for.':'A systematic error that shifts every point the same way.');}});
  }
};

/* the diagram (Figure 1), kept by Alex 20 Dec 2026. Fixed colours on white, so it looks the same on the page and in the Word report. */
X.diagram=function(){
  const f='font-family="Arial, Helvetica, sans-serif" font-size="13" fill="#222"';
  let o='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 400" width="560" height="400" role="img" aria-label="A simple pendulum: a bob on a thread clamped to a retort stand, with a metre rule, a fiducial marker at the equilibrium position, a stopwatch, and an eye looking across at the bob. The length l is measured from the pivot to the centre of the bob, and the release angle is less than 10 degrees.">';
  o+='<rect width="560" height="400" fill="#fff"/>';
  o+='<line x1="20" y1="372" x2="540" y2="372" stroke="#555" stroke-width="3"/>';
  o+='<rect x="60" y="360" width="120" height="12" fill="#ccc" stroke="#222" stroke-width="1.5"/>';
  o+='<rect x="112" y="52" width="8" height="308" fill="#bbb" stroke="#222" stroke-width="1.5"/>';
  o+='<rect x="112" y="52" width="200" height="8" fill="#bbb" stroke="#222" stroke-width="1.5"/>';
  o+='<rect x="298" y="60" width="24" height="14" fill="#d9b382" stroke="#222" stroke-width="1.5"/>';
  o+='<line x1="310" y1="74" x2="343.4" y2="311.7" stroke="#222" stroke-width="1.5" stroke-dasharray="6 4"/>';
  o+='<circle cx="343.4" cy="311.7" r="15" fill="none" stroke="#222" stroke-width="1.5" stroke-dasharray="4 3"/>';
  o+='<line x1="310" y1="74" x2="310" y2="299" stroke="#222" stroke-width="2"/>';
  o+='<circle cx="310" cy="314" r="15" fill="#777" stroke="#222" stroke-width="1.5"/>';
  o+='<text x="310" y="318.5" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="12" fill="#fff">bob</text>';
  o+='<path d="M310,144 A70,70 0 0 0 319.7,143.3" fill="none" stroke="#222" stroke-width="1.5"/>';
  o+='<text x="326" y="150" '+f+'>θ &lt; 10°</text>';
  o+='<line x1="270" y1="74" x2="310" y2="74" stroke="#555" stroke-width="1" stroke-dasharray="3 3"/>';
  o+='<line x1="270" y1="314" x2="310" y2="314" stroke="#555" stroke-width="1" stroke-dasharray="3 3"/>';
  o+='<line x1="272" y1="76" x2="272" y2="312" stroke="#222" stroke-width="1.5"/>';
  o+='<path d="M272,76 l-4,10 h8 z M272,312 l-4,-10 h8 z" fill="#222"/>';
  o+='<text x="262" y="200" text-anchor="end" font-family="Arial, Helvetica, sans-serif" font-size="16" font-style="italic" fill="#222">l</text>';
  o+='<rect x="220" y="74" width="12" height="270" fill="#f4e7a3" stroke="#222" stroke-width="1.2"/>';
  for(let y=84;y<344;y+=10)o+='<line x1="220" y1="'+y+'" x2="'+(y%50===4?228:225)+'" y2="'+y+'" stroke="#222" stroke-width="1"/>';
  o+='<text x="226" y="392" text-anchor="middle" '+f+'>metre rule</text>';
  o+='<line x1="310" y1="333" x2="310" y2="372" stroke="#c0392b" stroke-width="4"/>';
  o+='<text x="302" y="360" text-anchor="end" '+f+'>fiducial marker</text>';
  o+='<ellipse cx="480" cy="314" rx="18" ry="10" fill="#fff" stroke="#222" stroke-width="1.5"/><circle cx="480" cy="314" r="5" fill="#222"/>';
  o+='<line x1="362" y1="314" x2="458" y2="314" stroke="#555" stroke-width="1" stroke-dasharray="5 4"/>';
  o+='<text x="480" y="340" text-anchor="middle" '+f+'>eye level</text>';
  o+='<circle cx="480" cy="215" r="20" fill="#fff" stroke="#222" stroke-width="2"/><rect x="475" y="187" width="10" height="6" fill="#222"/><line x1="480" y1="215" x2="480" y2="203" stroke="#222" stroke-width="2"/><line x1="480" y1="215" x2="490" y2="219" stroke="#222" stroke-width="2"/>';
  o+='<text x="480" y="252" text-anchor="middle" '+f+'>stopwatch</text>';
  o+='<text x="330" y="66" '+f+'>cork and pin (pivot)</text>';
  o+='<text x="322" y="190" '+f+'>thread</text>';
  o+='<text x="128" y="200" '+f+'>retort stand</text>';
  o+='</svg>';
  return o;
};
