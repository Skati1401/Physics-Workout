/* ================= IA practice: the simple pendulum (everything about this experiment) =================
   The engine (tools/ia-gen/engine.js) reads only X. Blocks marked DRAFT are Alex's to replace; while X.draft is true
   each shows a "DRAFT — replace" tag on the page and a note in the Word report:
     1. X.model     research question, apparatus and method steps (the steps keep their tags: the step 1 questions find them by tag)
     2. X.diagram() Figure 1
     3. X.ck        the eight checklists (one per report section); every item must be asked about (iaCoverage() checks on load)
     4. X.sources   the sources of error offered in step 8
   Young's double slit will be a second folder beside this one with its own data.js. */
const X={
  draft:true,
  name:'Simple pendulum',
  file:'Pendulum IA',                      // file names: "Pendulum IA results.xlsx", "Pendulum IA report.docx"
  model:{
    title:'Investigating how the period of a simple pendulum depends on its length, to find the gravitational field strength g',
    rq:'How does the period T of a simple pendulum depend on its length l, for l between 0.300 m and 1.000 m, and what value of the gravitational field strength g does this give?',
    apparatus:['Retort stand with a boss and clamp, and a G-clamp to fix the stand to the bench','Cotton thread, about 1.5 m, clamped between two small blocks of wood','Brass bob, mass about 50 g, with a hook','Metre rule (resolution 1 mm)','Digital stopwatch (resolution 0.01 s)','Vertical marker (a pin in a block of wood) and a card marked with the release point'],
    steps:[
      {tags:['pivot'],text:'Clamp the thread firmly between two small blocks of wood at the top of the stand, so that the pivot cannot slip, and fix the stand to the bench with a G-clamp.'},
      {tags:['hazard'],text:'Hazards: a falling bob or a toppling stand. The G-clamp holds the stand, the bob is light (about 50 g) and everyone stays clear of the swing. There are no ethical or environmental issues.'},
      {tags:['measureL'],text:'Hang the bob on the thread. Measure l with the metre rule, held vertically and read at eye level, from the underside of the blocks (the pivot) to the centre of the bob. Record l to the nearest millimetre, in metres (e.g. 0.700 m).'},
      {tags:['range'],text:'Use eight lengths, from l = 1.000 m down to l = 0.300 m in steps of 0.100 m, shortening the thread each time.'},
      {tags:['fiducial'],text:'Stand the vertical marker behind the bob at its equilibrium position and look at it at eye level, so that the stopwatch is always started and stopped as the bob crosses the same point.'},
      {tags:['amplitude'],text:'Pull the bob aside to the marked card, which gives an angle of about 5° (less than 10°), and release it without pushing.'},
      {tags:['nosc'],text:'Time 10 complete oscillations, starting and stopping the stopwatch as the bob passes the marker moving in the same direction. Timing 10 oscillations instead of one makes reaction time a much smaller fraction of the reading. Record the time t to 0.01 s.'},
      {tags:['repeats'],text:'Repeat the timing three times at each length and record all three values. If one value is far from the other two, time it again.'}
    ]
  },
  accepted:{v:9.81,text:'9.81 m s⁻²'},
  secs:[['meth','Method and diagram'],['var','Variables'],['raw','Raw data'],['proc','Processed data'],['graph','Graph'],['an','Max and min lines'],['cc','Conclusion'],['ev','Evaluation']],
  stepSecs:{s1:'meth',s2:'var',s3:'raw',s4:'proc',s5:'graph',s6:'an',s7:'cc',s8:'ev'},
  // DRAFT checklists, from Alex's Physics IA Checklist, cut down to what this practice asks.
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
      ['V3','The instrument uncertainty and your reaction time are compared, and the larger is used.'],
      ['V4','At least three controlled variables, each with why it must be kept constant and how it is kept constant.']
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
      {id:'v.dv',head:'Dependent',ck:['V2','V3'],check:c=>{
        const o={};
        o.name=!/period|\bT\b/.test(c.name)&&!/period/i.test(c.name)?(/time/i.test(c.name)?'The research question is about the period T. You find T from the time for 10 oscillations, but T is the dependent variable.':'Name the quantity that changes when l changes.'):(!/\bs\b|second/i.test(c.name)?'Give its unit.':'');
        const m=[];
        if(!/stop.?watch|timer|clock/i.test(c.how))m.push('Say what you time it with.');
        if(!(/oscillation|swing|cycle/i.test(c.how)&&/\b(10|ten)\b/i.test(c.how)))m.push('Say how many oscillations you time.');
        if(!/divid|÷|\/\s*10|by 10|by ten|one oscillation|per oscillation|single oscillation/i.test(c.how))m.push('Say how you get T from the time for 10 oscillations.');
        o.how=m.join(' ');
        o.range=(/repeat|times|each|trial|reading|attempt/i.test(c.range)&&iaNums(c.range).some(v=>v>=3&&v<=10&&v===Math.round(v)))||/\b(three|four|five)\b/i.test(c.range)?'':'Say how many times you time it at each length (at least three).';
        const nums=iaNums(c.unc);
        o.unc=nums.some(v=>v>=0.1&&v<=0.4)?'':(nums.some(v=>Math.abs(v-0.01)<1e-9||Math.abs(v-0.005)<1e-9)?'That is the stopwatch\'s resolution. Your reaction time when you start and stop it is much larger: compare the two and give the larger.':'Give the uncertainty in each timing, in seconds. Think about your reaction time as well as the stopwatch.');
        return o;}}
    ],
    ctrl:{
      cols:[['name','Controlled variable'],['why','Why you control it'],['how','How you control it']],
      ck:['V4'],min:3,max:6,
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
    // the three heading rows (Variable, Unit, Uncertainty) for each raw column: '' = fine, otherwise the feedback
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
    // the shaded columns, in order from F. calc(r, s): r = {x, ys, tbar, half, u} for the row, s = the values of the columns before
    // this one (the expected values, or, when a file is checked, the student's own: so one slip is not counted again in later columns).
    // v and unit check the heading rows; dp: the decimal places the column must show; sameDpAs: show as many decimal places as that column.
    cols:[
      {k:'tbar',name:'average t',v:/av|mean|t̄|t\s*bar/i,unit:'s',calc:r=>r.tbar,dp:2},
      {k:'dt',name:'Δt',v:/Δ|delta|uncert|±|\bdt\b/i,unit:'s',calc:r=>Math.max(r.half,r.u)},
      {k:'T',name:'T',v:/\bT\b|period/,unit:'s',calc:(r,s)=>s.tbar/10,dp:3},
      {k:'dT',name:'ΔT',v:/Δ|delta|uncert|±|\bdT\b/i,unit:'s',calc:(r,s)=>s.dt/10},
      {k:'T2',name:'T²',v:/T\s*(\^?\s*2|²)|T2|squared/i,unit:'s²',calc:(r,s)=>s.T*s.T,sameDpAs:'dT2'},
      {k:'dT2',name:'Δ(T²)',v:/Δ|delta|uncert|±/i,unit:'s²',calc:(r,s)=>2*s.T*s.dT}
    ],
    // typical slips, tried in order when a cell is wrong: [column, test(value, r, expected, s), message]
    slips:[
      ['dt',(v,r)=>r.u>r.half&&iaClose(v,r.half,0.01,1e-4),'this is half the range, but your reaction-time uncertainty (in C6) is larger here: use MAX(…, $C$6).'],
      ['dt',(v,r)=>r.half>r.u&&iaClose(v,r.u,0.01,1e-4),'this is your reaction-time uncertainty, but half the range of your repeats is larger here: use the larger.'],
      ['dt',(v,r)=>iaClose(v,2*r.half,0.01,1e-4)&&r.half>0,'this is the whole range. Δt is half the range.'],
      ['T',(v,r,e,s)=>iaClose(v,s.tbar,0.002),'this is the time for 10 oscillations. T is the time for one: divide by 10.'],
      ['dT',(v,r,e,s)=>iaClose(v,s.dt,0.01,1e-5),'this is Δt. ΔT is Δt divided by 10, like T.'],
      ['T2',(v,r,e,s)=>iaClose(v,2*s.T,0.005),'this is 2 × T. T² is T × T (=H7^2).'],
      ['dT2',(v,r,e,s)=>iaClose(v,2*s.dT,0.01,1e-6),'this is 2 × ΔT. Δ(T²) = 2 × T × ΔT.'],
      ['dT2',(v,r,e,s)=>iaClose(v,s.dT*s.dT,0.01,1e-7),'this is (ΔT)². Δ(T²) = 2 × T × ΔT.']
    ],
    // the numbered instructions (desktop Excel for Windows). {F7} and so on are cells; text only, no screenshots.
    steps:[
      'Press <b>Download the Excel file</b> below. Open it in Excel. If a yellow bar says Protected View, click <b>Enable Editing</b>. Then <b>File › Save As</b> and save it in your own folder as an Excel Workbook (*.xlsx).',
      'Look at the sheet. Your results from step 3 are in columns B to E, rows 7 to 14, with your heading rows in rows 4 to 6. Do not change them. You fill in the <b>shaded</b> cells, columns F to K.',
      'Heading rows. In <b>F4</b> to <b>K4</b> type the variables: average t, Δt, T, ΔT, T², Δ(T²). In <b>F5</b> to <b>K5</b> type each unit: s, s, s, s, s², s². (For Δ use <b>Insert › Symbol</b>, or type "delta"; for ² type s^2 or use Insert › Symbol.) In <b>F6</b>, <b>H6</b> and <b>J6</b> type "see column G", "see column I" and "see column K"; in <b>G6</b>, <b>I6</b> and <b>K6</b> type "—".',
      'Average time. Click <b>F7</b> and type <b>=AVERAGE(C7:E7)</b> then press Enter.',
      'Uncertainty in t. Click <b>G7</b> and type <b>=MAX((MAX(C7:E7)-MIN(C7:E7))/2,$C$6)</b> then press Enter. This takes half the range of your three timings, or your reaction-time uncertainty in C6 if that is larger. The $ signs keep C6 fixed when you copy the formula down.',
      'Period and its uncertainty. In <b>H7</b> type <b>=F7/10</b> (one oscillation). In <b>I7</b> type <b>=G7/10</b>.',
      'T² and its uncertainty. In <b>J7</b> type <b>=H7^2</b>. In <b>K7</b> type <b>=2*H7*I7</b> (when you square T, the fractional uncertainty doubles, so Δ(T²) = 2TΔT).',
      'Copy the formulas down. Select <b>F7:K7</b>, then drag the small square at the bottom-right corner of the selection down to row 14. (Or select <b>F7:K14</b> and press <b>Ctrl+D</b>.) Every row now has its own values.',
      'Decimal places. Select <b>F7:F14</b> and use <b>Home › Number › Increase Decimal</b> or <b>Decrease Decimal</b> until it shows 2 decimal places, the same as your timings. Do the same for <b>H7:H14</b> (3 decimal places). Show the uncertainties G, I and K to 1 significant figure, then give <b>J</b> (T²) the same number of decimal places as <b>K</b> (its uncertainty).',
      'Press <b>Ctrl+S</b> to save. Then upload the file below: the page reads only the shaded columns and checks every row against your results from step 3.'
    ]
  },

  /* ---------- step 5: the graph in Excel and Word (the page does not check the graph) ---------- */
  graphSteps:[
    'In Excel, select <b>B7:B14</b> (l). Hold <b>Ctrl</b> and select <b>J7:J14</b> (T²). Do not include the heading rows.',
    '<b>Insert › Charts › Insert Scatter (X, Y)</b> and choose the first one, <b>Scatter</b> (markers only, no lines).',
    'Change the markers to crosses: right-click any point › <b>Format Data Series</b> › <b>Fill &amp; Line</b> (the paint pot) › <b>Marker</b> › <b>Marker Options</b> › <b>Built-in</b> › <b>Type</b>: × , size 7.',
    'Axis titles: click the chart, then the <b>+</b> (Chart Elements) beside it, and tick <b>Axis Titles</b>. Click each title and type it: the horizontal one "l / m", the vertical one "T² / s²".',
    'Chart title: click the title and type your figure title from the question below, starting with "Figure 2:".',
    'Error bars: <b>+</b> › <b>Error Bars</b> › <b>More Options…</b>. At the top of the Format Error Bars pane, open the list next to <b>Error Bar Options</b> and choose <b>Series 1 Y Error Bars</b>. Set Direction <b>Both</b>, End Style <b>Cap</b>, Error Amount <b>Custom</b> › <b>Specify Value</b>. Clear the Positive Error Value box and select <b>K7:K14</b>; clear the Negative Error Value box and select <b>K7:K14</b> again. Click OK.',
    'Delete the horizontal error bars: in the same list choose <b>Series 1 X Error Bars</b> and press <b>Delete</b>. (The uncertainty in l is too small to show.)',
    'Do <b>not</b> add a trendline. Start both axes at zero so the intercept shows: right-click each axis › <b>Format Axis</b> › <b>Bounds</b> › <b>Minimum</b> 0. Add minor gridlines (<b>+</b> › <b>Gridlines</b> › tick Primary Minor Horizontal and Primary Minor Vertical) so you can read points accurately.',
    'Copy the chart into Word: click the edge of the chart, press <b>Ctrl+C</b>. In your Word report choose <b>Home › Paste</b> (the arrow) › <b>Picture</b>. Click the picture › <b>Layout Options</b> › <b>In Front of Text</b>. Drag a corner until it is the width of the page (at least half a page tall). Size and place it now: do this before you draw any lines.',
    'Draw the max line: <b>Insert › Shapes › Line</b>, then drag from the left of the graph to the right. Make it the <b>steepest</b> straight line that goes through the error bar of <b>every</b> point. Draw the min line the same way: the <b>shallowest</b> line through every error bar. Make them different (Shape Format › Shape Outline › Dashes) and label them "max" and "min" with a text box.',
    'Group the lines with the chart so they move together: click the picture, hold <b>Shift</b> and click each line (and label), then right-click › <b>Group</b> › <b>Group</b>.'
  ],

  /* ---------- step 6: the graph and what comes from its gradient ---------- */
  graph:{xName:'l',yName:'T²',xUnit:'m',yUnit:'s²',mUnit:'s² m⁻¹',mUnitRx:/s\s*(\^?2|²)\s*(m\s*(\^?\s*[-−]\s*1|⁻¹)|\/\s*m)|s2\s*m-1|s\^2\s*\/\s*m/i,
    fig:2, x:p=>p.x, y:p=>p.T2, uy:p=>p.dT2},
  result:{sym:'g',name:'gravitational field strength',unit:'m s⁻²',unitRx:/m\s*s\s*(\^?\s*[-−]\s*2|⁻²)|m\s*\/\s*s\s*(\^?2|²)|m\s*s-2|n\s*kg\s*(\^?\s*[-−]\s*1|⁻¹)|n\s*\/\s*kg/i,
    fromM:m=>4*Math.PI*Math.PI/m, formula:'g = [[4π²|gradient]]', maxFrom:'min', // the steepest line gives the smallest g
    intercept:{zero:'the graph is consistent with a line through the origin, so there is no evidence of a systematic error in l',
      pos:'T² is larger than expected for every length, as if each true length were longer than the one measured: l may have been measured to a point above the centre of the bob (e.g. its top), or the thread slips at the pivot',
      neg:'T² is smaller than expected for every length, as if each true length were shorter than the one measured: l may have been measured to a point below the centre of the bob (e.g. its bottom)'}},

  /* ---------- step 8: the sources of error offered in the evaluation table (DRAFT) ---------- */
  sources:[
    {id:'react',t:'R',ev:'scatter',label:'Reaction time when starting and stopping the stopwatch',
      imp:/video|slow.?motion|phone|camera|light.?gate|photogate|data.?logger|sensor|automatic|more oscillations|20 oscillations|longer|stopwatch in (the )?frame/i},
    {id:'count',t:'R',ev:'scatter',label:'Starting or stopping away from the marker, or losing count of the oscillations',
      imp:/marker|fiducial|pointer|light.?gate|photogate|counter|tally|video|pin|clicker/i},
    {id:'draught',t:'R',ev:'scatter',label:'Draughts disturbing the swing',
      imp:/shield|screen|window|door|cardboard|enclos|draught.?free|box|still air/i},
    {id:'lmeas',t:'S',ev:'intercept',label:'Measuring l: the centre of the bob judged by eye, or to its top or bottom',
      imp:/vernier|calliper|caliper|micrometer|set.?square|diameter|radius|half|centre of mass|center of mass|measure the bob/i},
    {id:'pivot',t:'S',ev:'intercept',label:'The thread slipping at the pivot, so l is longer than measured',
      imp:/clamp|vice|two (blocks|pieces|corks)|split cork|tighten|g-clamp|lock|screw|jaw|fixed/i},
    {id:'amp',t:'S',ev:'result',label:'Release angle too large, so T is longer than the small-angle equation gives',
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

  /* ---------- the questions for steps 1, 5, 7 and 8 (steps 2, 3, 4 and 6 are built by the engine from the settings above) ---------- */
  questions(){
    /* step 1: find the checklist points in the model */
    iaPick('m.range',['M1'],'Which step of the method states the range of the independent variable, with its units?','range','That is the step that gives the range of l and the size of the steps between lengths.','Look for the step that says how long and how short the pendulum gets.');
    iaQ({id:'m.counts',step:'s1',sec:'meth',ck:['M2'],prompt:'How many lengths does the method use, and how many times is each one timed?',
      fields:[{k:'a',t:'num',w:'80px',label:'Lengths'},{k:'b',t:'num',w:'80px',label:'Repeats'}],
      check:g=>{const a=iaN(g('a')),b=iaN(g('b'));if(!isFinite(a)||!isFinite(b))return iaBad('Type two whole numbers.');
        if(a!==X.raw.rows)return iaBad('Count the lengths in the step that gives the range.');
        if(b!==X.raw.reps)return iaBad('Look for the step about repeating the timing.');
        return iaOk('Eight lengths (at least six) with three repeats each (at least three).');}});
    iaPick('m.fid',['M3'],'Which step makes sure the stopwatch is started and stopped at the same point every time?','fiducial','A fiducial marker like this makes the timings reliable.','Look for the step that gives you a fixed point to start and stop at.');
    iaQ({id:'m.fig',step:'s1',sec:'meth',ck:['M4'],fuzzy:true,prompt:'Write the caption to go under the diagram: the figure number, then a descriptive title.',fields:[{k:'a',t:'text',ph:'Figure 1: …',w:'100%'}],
      check:g=>{const t=g('a').trim(),m=t.match(/^(figure|fig\.?)\s*(\d+)\s*[:.\-–]\s*(.*)$/i);
        if(!m)return iaBad('Start with "Figure" and its number, then a colon and the title.');
        if(+m[2]!==1)return iaBad('This is the first figure in your report, so it is Figure 1.');
        if(iaWords(m[3])<3)return iaBad('Make the title descriptive: say what the diagram shows.');
        return iaOk('A numbered caption with a descriptive title.');}});
    iaPick('m.hazard',['M5'],'Which step deals with hazards, and with ethical and environmental issues?','hazard','Hazards, how they are reduced and "no ethical or environmental issues" are all there.','Look for the step that names what could go wrong and what stops it.');

    /* step 5: the choices you make in Excel (the graph itself is not checked) */
    iaQ({id:'g.axes',step:'s5',sec:'graph',ck:['G1'],prompt:'Which graph do you plot, and why?',
      fields:[{k:'a',t:'sel',opts:[['Tl','T against l: it is what I measured'],['T2l','T² against l: T² = [[4π²|g]] l, so it should be a straight line with gradient [[4π²|g]]'],['lT2','l against T²: so g is the gradient'],['T2sl','T² against √l: so the line goes through the origin']]}],
      check:g=>!g('a')?iaBad('Pick one.'):g('a')==='T2l'?iaOk('Squaring T = 2π√([[l|g]]) gives a straight line through the origin.'):g('a')==='Tl'?iaBad('T against l is a curve. A straight line is easier to judge and its gradient gives g.'):iaBad('Square T = 2π√([[l|g]]) and see which quantity goes up the y-axis.')});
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
    iaQ({id:'g.bars',step:'s5',sec:'graph',ck:['G3'],prompt:'How do you set the size of the vertical error bars?',
      fields:[{k:'a',t:'sel',opts:[['fixed','Fixed value: the same size for every point'],['pct','Percentage: the same percentage of each value'],['sd','Standard deviation'],['custom','Custom: column K (Δ(T²)) for both + and −']]}],
      check:g=>!g('a')?iaBad('Pick one.'):g('a')==='custom'?iaOk('Each point has its own Δ(T²), so each gets its own error bar.'):iaBad('Each of your points has its own uncertainty in T², worked out in column K. The error bars need those values.')});
    iaQ({id:'g.lines',step:'s5',sec:'graph',ck:['G4'],prompt:'Why do you draw max and min lines by hand instead of adding an Excel trendline?',
      fields:[{k:'a',t:'sel',opts:[['look','A hand-drawn line looks more like a real experiment'],['range','The steepest and shallowest lines through every error bar show how much the gradient and intercept could vary, which gives the uncertainty in g'],['first','The max and min lines only need to go through the first and last error bars'],['origin','Excel cannot draw a line through the origin']]}],
      check:g=>!g('a')?iaBad('Pick one.'):g('a')==='range'?iaOk('The two lines give the largest and smallest gradients your data allow.'):g('a')==='first'?iaBad('The lines must go through the error bars of every point, not just the first and last.'):iaBad('Think about what the two lines are for: the uncertainty in the gradient.')});

    /* step 7: the conclusion, one sentence at a time, each with your own numbers */
    iaQ({id:'c.g',step:'s7',sec:'cc',ck:['C1'],own:true,fuzzy:true,need:needAn,prompt:'Answer the research question: your value of g with its uncertainty and unit. Give Δg to 1 significant figure, and g to the same number of decimal places.',
      fields:[{k:'a',t:'area',rows:2,starters:['From the max and min lines of my graph of T² against l,','g =']}],
      check:g=>{const R=iaRes(),t=g('a'),p=iaParseUnc(t);
        if(!p)return iaBad('Write g as value ± uncertainty, e.g. g = … ± … m s⁻².');
        const v=iaN(p.v),u=iaN(p.u);
        if(!iaClose(u,R.dg,0.25,0.006))return iaBad('That uncertainty is not your Δg from step 6 ('+iaFmt(R.dg,3)+' m s⁻²).');
        if(iaSf(p.u)!==iaUSf(u))return iaBad('Round Δg to 1 significant figure (2 if it starts with a 1).');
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
    iaQ({id:'e.rand',step:'s8',sec:'ev',ck:['E1'],own:true,need:needAn,prompt:'Biggest random error. Find the length where your three timings are most spread out. Give that length and its range (largest timing − smallest), and compare the range with your reaction-time uncertainty.',
      fields:[{k:'l',t:'num',w:'100px',label:'Length',unit:'m'},{k:'r',t:'num',w:'100px',label:'Range of the timings',unit:'s'},{k:'c',t:'sel',label:'Compared with my reaction time',opts:()=>[['big','The range is bigger than twice my reaction-time uncertainty (± '+iaFmt(iaU(),2)+' s)'],['small','The range is no bigger than twice my reaction-time uncertainty (± '+iaFmt(iaU(),2)+' s)']]}],
      check:g=>{const P=iaProc().rows,mx=Math.max.apply(null,P.map(r=>r.range)),l=iaN(g('l')),r=iaN(g('r'));
        if(!isFinite(l)||!isFinite(r))return iaBad('Type the length and the range.');
        const row=P.find(p=>Math.abs(p.x-l)<1e-6);
        if(!row)return iaBad('That is not one of your lengths.');
        if(Math.abs(row.range-mx)>1e-6)return iaBad('That is not the length with the biggest spread. Look at the largest minus the smallest timing in every row.');
        if(!iaClose(r,mx,0,0.006))return iaBad('Work out the range again: largest timing minus smallest, at that length.');
        if(!g('c'))return iaBad('Compare it with your reaction time.');
        const want=mx>2*iaU()+1e-9?'big':'small';
        return g('c')===want?iaOk(want==='big'?'Your repeats spread more than reaction time alone explains: look for another random error too (counting, the marker).':'Reaction time when starting and stopping the stopwatch explains your spread: it is your biggest random error.'):iaBad('Compare '+iaFmt(mx,2)+' s with twice '+iaFmt(iaU(),2)+' s.');}});
    iaQ({id:'e.origin',step:'s8',sec:'ev',ck:['E2'],own:true,fuzzy:true,need:needAn,prompt:'Systematic error. Does your graph go through the origin? Use the intercepts of your max and min lines. Then give a possible cause of a systematic error in your method.',
      fields:[{k:'a',t:'sel',opts:[['yes','Yes: one intercept is above zero and the other below, so a line through the origin fits'],['pos','No: both intercepts are above zero'],['neg','No: both intercepts are below zero']]},{k:'b',t:'area',rows:3,label:'A possible cause of systematic error, and which way it would shift the graph',starters:['If l was measured to','the thread could slip at the pivot,','This would make every length']}],
      check:g=>{const R=iaRes(),lo=Math.min(R.cx,R.cn),hi=Math.max(R.cx,R.cn),want=lo<=0&&hi>=0?'yes':(lo>0?'pos':'neg'),t=g('b');
        if(!g('a'))return iaBad('Pick one.');
        if(g('a')!==want)return iaBad('Look at your two intercepts: '+iaFmt(R.cx,3)+' s² and '+iaFmt(R.cn,3)+' s².');
        if(iaWords(t)<8||!/top|bottom|centre|center|middle|radius|diameter|bob|pivot|slip|clamp|ruler|rule|parallax|eye/i.test(t))return iaBad('Name a cause in your method: think about where l is measured from and to.');
        if(!/long|short|more|less|larger|smaller|bigger|above|below|up|down|shift|intercept/i.test(t))return iaBad('Say which way it would shift the lengths or the graph.');
        return iaOk(want==='yes'?'No sign of a systematic error in l here, and you know what to look for.':'A systematic error that shifts every point the same way.');}});
  }
};

/* the diagram (Figure 1). DRAFT. Fixed colours on white, so it looks the same on the page and in the Word report. */
X.diagram=function(){
  const f='font-family="Arial, Helvetica, sans-serif" font-size="13" fill="#222"';
  let o='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 400" width="560" height="400" role="img" aria-label="A simple pendulum: a bob on a thread clamped to a retort stand, with a metre rule, a vertical marker at the equilibrium position, a stopwatch, and an eye looking across at the bob. The length l is measured from the pivot to the centre of the bob, and the release angle is less than 10 degrees.">';
  o+='<rect width="560" height="400" fill="#fff"/>';
  o+='<line x1="20" y1="372" x2="540" y2="372" stroke="#555" stroke-width="3"/>';
  o+='<rect x="60" y="360" width="120" height="12" fill="#ccc" stroke="#222" stroke-width="1.5"/>';
  o+='<rect x="112" y="52" width="8" height="308" fill="#bbb" stroke="#222" stroke-width="1.5"/>';
  o+='<rect x="112" y="52" width="200" height="8" fill="#bbb" stroke="#222" stroke-width="1.5"/>';
  o+='<polyline points="170,356 190,356 190,376 170,376" fill="none" stroke="#222" stroke-width="4"/>';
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
  o+='<text x="250" y="360" '+f+'>marker at equilibrium</text>';
  o+='<ellipse cx="480" cy="314" rx="18" ry="10" fill="#fff" stroke="#222" stroke-width="1.5"/><circle cx="480" cy="314" r="5" fill="#222"/>';
  o+='<line x1="362" y1="314" x2="458" y2="314" stroke="#555" stroke-width="1" stroke-dasharray="5 4"/>';
  o+='<text x="480" y="340" text-anchor="middle" '+f+'>eye level</text>';
  o+='<circle cx="480" cy="215" r="20" fill="#fff" stroke="#222" stroke-width="2"/><rect x="475" y="187" width="10" height="6" fill="#222"/><line x1="480" y1="215" x2="480" y2="203" stroke="#222" stroke-width="2"/><line x1="480" y1="215" x2="490" y2="219" stroke="#222" stroke-width="2"/>';
  o+='<text x="480" y="252" text-anchor="middle" '+f+'>stopwatch</text>';
  o+='<text x="330" y="66" '+f+'>clamp and pivot</text>';
  o+='<text x="322" y="190" '+f+'>thread</text>';
  o+='<text x="128" y="200" '+f+'>retort stand</text>';
  o+='<text x="196" y="368" '+f+'>G-clamp</text>';
  o+='</svg>';
  return o;
};
