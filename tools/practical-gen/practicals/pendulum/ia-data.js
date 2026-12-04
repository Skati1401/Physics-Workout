/* ================= IA TAB: data (the blocks Alex replaces are marked DRAFT) =================
   IA_DRAFT = true shows a "DRAFT — replace" tag on every block below that Alex is to replace with his own:
     1. IA_MODEL: the research question, apparatus, method steps (with their tags) and the diagram (iaDiagram)
     2. IA_CK: the eight checklists (one per report section)
   When he has replaced them, set IA_DRAFT to false. The questions in ia-steps.js read the method steps by TAG (range, nosc, fiducial,
   hazard) and the numbers from IA_MODEL (lengths, repeats, n), so a replaced method works as long as it keeps its tags.
   Every question names the checklist items it covers (ck:[...]) and every item must be covered: iaCoverage() checks this on load. */
const IA_DRAFT=true;
const IA_MODEL={
  title:'Investigating how the period of a simple pendulum depends on its length, to find the gravitational field strength g',
  rq:'How does the period T of a simple pendulum depend on its length l, for l between 0.300 m and 1.000 m, and what value of the gravitational field strength g does this give?',
  apparatus:['Retort stand with a boss and clamp, and a G-clamp to fix the stand to the bench','Cotton thread, about 1.5 m, clamped between two small blocks of wood','Brass bob, mass about 50 g, with a hook','Metre rule (resolution 1 mm)','Digital stopwatch (resolution 0.01 s)','Vertical marker (a pin in a block of wood) and a card marked with the release point'],
  lengths:[1.000,0.900,0.800,0.700,0.600,0.500,0.400,0.300],
  n:10, repeats:3,
  steps:[
    {id:'s1',tags:['pivot'],text:'Clamp the thread firmly between two small blocks of wood at the top of the stand, so that the pivot cannot slip, and fix the stand to the bench with a G-clamp.'},
    {id:'s2',tags:['hazard'],text:'Hazards: a falling bob or a toppling stand. The G-clamp holds the stand, the bob is light (about 50 g) and everyone stays clear of the swing. There are no ethical or environmental issues.'},
    {id:'s3',tags:['measureL'],text:'Hang the bob on the thread. Measure l with the metre rule, held vertically and read at eye level, from the underside of the blocks (the pivot) to the centre of the bob, which is half the height of the bob above its lowest point. Record l to the nearest millimetre.'},
    {id:'s4',tags:['range'],text:'Use eight lengths, from l = 1.000 m down to l = 0.300 m in steps of 0.100 m, shortening the thread each time.'},
    {id:'s5',tags:['fiducial'],text:'Stand the vertical marker behind the bob at its equilibrium position and look at it at eye level, so that the stopwatch is always started and stopped as the bob crosses the same point.'},
    {id:'s6',tags:['amplitude'],text:'Pull the bob aside to the marked card, which gives an angle of about 5° (less than 10°), and release it without pushing.'},
    {id:'s7',tags:['nosc'],text:'Time 10 complete oscillations, starting and stopping the stopwatch as the bob passes the marker moving in the same direction. Timing 10 oscillations instead of one makes the effect of reaction time a much smaller fraction of the reading. Record the time t in seconds.'},
    {id:'s8',tags:['repeats'],text:'Repeat the timing three times at each length and record all three values in the table. If one value is far from the other two, take it again.'}
  ],
  accepted:{g:9.81,note:'Use the accepted value that fits your conditions. 9.81 m s⁻² is the usual value for a school laboratory.'},
  res:{l:0.001,t:0.01},        // resolution of the ruler (m) and of the stopwatch (s): the raw data are recorded to these decimal places
  anomalyFactor:2              // a timing is flagged as anomalous when it is more than this many times the timing uncertainty from the mean of the others
};
const IA_SECS=[['bg','Background'],['var','Variables and uncertainty'],['meth','Method and diagram'],['data','Raw and processed data'],['graph','Graph'],['an','Analysis'],['cc','Conclusion'],['ev','Evaluation']];
// DRAFT checklists, drawn from Alex's Physics IA Checklist (the Research design, Data analysis, Conclusion and Evaluation rows), cut down to what this walkthrough can ask.
const IA_CK={
  bg:[
    ['B1','The equation T = 2π√([[l|g]]) is stated, and what each symbol means is explained in your own words (not derived).'],
    ['B2','The conditions the equation relies on are stated (e.g. small angle).'],
    ['B3','The expected relationship is justified by the theory: the equation is rearranged to T² = [[4π²|g]] l.'],
    ['B4','The expected graph is described: its shape, the expected gradient (with a value) and the expected intercept.'],
    ['B5','Why the data are linearised: the theory justifies it, and a straight line is easier to judge and gives g from its gradient.']
  ],
  var:[
    ['V1','The independent variable is named with its unit, and how it is changed is stated.'],
    ['V2','The dependent variable is named with its unit, and how it is measured is stated.'],
    ['V3','At least three control variables are named.'],
    ['V4','For each control variable: why it must be kept constant and how it is kept constant.'],
    ['V5','Instrument uncertainties are stated, with units, for each measuring instrument.'],
    ['V6','Human reaction time is estimated and compared with the stopwatch uncertainty, and the larger is used for the timing.']
  ],
  meth:[
    ['M1','The range of the independent variable is stated, with units, and so is how the dependent variable is measured.'],
    ['M2','At least six values of the independent variable are used (ideally 8 or more), over a suitable range.'],
    ['M3','At least three repeats are taken at each value (ideally five).'],
    ['M4','The method has measures to make readings reliable and accurate (e.g. a fiducial marker, timing many oscillations).'],
    ['M5','A labelled diagram shows the set-up and what is measured; it has a figure number and a title.'],
    ['M6','Hazards are identified and reduced, and ethical and environmental issues are addressed (or "no issues" is stated).']
  ],
  data:[
    ['D1','Raw data are in a clear table, with units and uncertainties in the column headings.'],
    ['D2','There are enough data to show a clear trend (at least six lengths, at least three repeats, a suitable range).'],
    ['D3','Raw data are recorded to the resolution of the instrument (length to 1 mm, time to 0.01 s).'],
    ['D4','Anomalous results are identified and dealt with (or it is stated that there are none).'],
    ['D5','The uncertainty from the repeats is compared with the instrument and reaction-time uncertainty, and the larger is used.'],
    ['D6','A sample calculation is shown for each processing step (mean t, T = [[t|n]], T²).'],
    ['D7','Uncertainties are propagated to T² (the fractional uncertainty doubles) and the error bar size is found for every point.'],
    ['D8','Processed values and their uncertainties are reported consistently (uncertainty to 1 significant figure, same decimal places as the value).']
  ],
  graph:[
    ['G1','T² is on the y-axis and l on the x-axis (linearised because the theory predicts a straight line).'],
    ['G2','Axes have the quantity and the unit; the graph has a figure number and a clear title.'],
    ['G3','Error bars show the uncertainty in T² (the uncertainty in l is too small to show, and this is said).'],
    ['G4','The line of best fit follows the trend and goes through as many error bars as possible (it is not forced through the origin).']
  ],
  an:[
    ['A1','The gradient and intercept of the line of best fit are read from the graph, with units.'],
    ['A2','Max and min lines go through the error bars of all the points (not just the first and last).'],
    ['A3','The uncertainty in the gradient is found from the max and min lines.'],
    ['A4','The uncertainty in the intercept is found from the max and min lines.'],
    ['A5','Gradient and intercept are reported as value ± uncertainty, with the uncertainty to 1 significant figure and the same decimal places.'],
    ['A6','The trend is described with the right terms (proportional is not the same as linear), using the intercept and its uncertainty.']
  ],
  cc:[
    ['C1','The conclusion answers the research question: a value of g, with its uncertainty, from the gradient.'],
    ['C2','Claims are supported by the key results (gradient and intercept, with their uncertainties).'],
    ['C3','How strongly the data support the expected relationship is explained, using the uncertainty in the gradient (without "proves").'],
    ['C4','The result is compared with the accepted value, quantitatively and including the uncertainty.'],
    ['C5','What the gradient and the intercept mean physically is explained, not just restated.']
  ],
  ev:[
    ['E1','The main weaknesses are identified, and each is linked to a specific step of the method.'],
    ['E2','Each source of error is classified as random or systematic.'],
    ['E3','The effect of each on the result is explained, linked to evidence in your own graph or data (numbers).'],
    ['E4','The scatter of the results, including any outliers, is analysed and related to how strong the conclusion is.'],
    ['E5','A non-zero intercept is explained (physical meaning or procedural cause), or an intercept consistent with zero is stated.'],
    ['E6','Specific, realistic improvements are suggested that a school laboratory could carry out, one for each weakness.'],
    ['E7','Each improvement explains how it would reduce the error or improve the data.']
  ]
};
// Sources of error offered in step 9. type: R random, S systematic. ev: the evidence the effect should quote. step: tag of the method step the error belongs to.
const IA_SRC=[
  {id:'react',t:'R',ev:'scatter',tag:'nosc',label:'Reaction time when starting and stopping the stopwatch',
    imp:/video|slow.?motion|phone|camera|light.?gate|photogate|data.?logger|sensor|automatic|more oscillations|20 oscillations|longer|stopwatch in (the )?frame|practice/i},
  {id:'count',t:'R',ev:'scatter',tag:'fiducial',label:'Starting or stopping away from the marker, or losing count of the oscillations',
    imp:/marker|fiducial|pointer|light.?gate|photogate|counter|tally|video|pin|clicker|mark/i},
  {id:'draught',t:'R',ev:'scatter',tag:'',label:'Draughts disturbing the swing',
    imp:/shield|screen|window|door|cardboard|enclos|draught.?free|box|still air|room/i},
  {id:'lmeas',t:'S',ev:'intercept',tag:'measureL',label:'Measuring l: the centre of the bob judged by eye, or the rule not vertical',
    imp:/vernier|calliper|caliper|micrometer|set.?square|plumb|vertical|centre of mass|balance|radius|laser|clamp(ed)? the rule|parallax|fixed rule|measure the bob/i},
  {id:'pivot',t:'S',ev:'intercept',tag:'pivot',label:'The thread slipping at the pivot, so l changes during the swing',
    imp:/clamp|vice|two (blocks|pieces|corks)|split cork|tighten|g-clamp|lock|screw|knot|jaw|fixed/i},
  {id:'amp',t:'S',ev:'gradient',tag:'amplitude',label:'Release angle too large, or not the same each time',
    imp:/protractor|angle|10|small|template|card|mark|release/i},
  {id:'air',t:'S',ev:'gradient',tag:'',label:'Air resistance slowing the swing',
    imp:/vacuum|dense|heavier|smaller bob|streamlin|more massive|lead|tungsten|steel|reduce the size|shape|compact/i}
];
// the diagram (Figure 1). Drawn with fixed colours on a white background, so it looks the same on the page and in the Word report.
function iaDiagram(){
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
}
