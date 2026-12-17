// Validate every question: example marking vs auto-marker, model answer, cards, gaps, and false-positive probes.
const {JSDOM} = require('jsdom');
const fs = require('fs');
const file = process.argv[2];
const html = fs.readFileSync(file, 'utf8');
const errs = [];
const dom = new JSDOM(html, {runScripts:'dangerously', url:'https://example.org/', pretendToBeVisual:true});
dom.window.addEventListener('error', e => errs.push('JS error: ' + e.message));
const T = dom.window.__T;
if (!T) { console.log('NO __T', errs); process.exit(1); }
const {Q, INDEX, breakdown, ipLocate, hasAny, assess, modelOrder, FUZZY} = T;
let fails = 0;
const bad = (id, m) => { fails++; console.log('FAIL', id, '::', m); };
const expR = n => n>=5?2:n>=3?1:0, IPTAB = n => n>=6?4:n>=4?3:n>=2?2:n>=1?1:0;
const eq = (a,b) => JSON.stringify(a) === JSON.stringify(b);

for (const ix of INDEX){
  const id = ix.id, q = Q[id];
  if (!q){ bad(id, 'no question'); continue; }
  // structure
  const need = q.decode.filter(d => d.need).length;
  if (q.decode.length !== 8 || need < 4 || need > 6) bad(id, `decode ${q.decode.length} / need ${need}`);
  const oks = Object.entries(q.cards).filter(([,c]) => c.kind==='ok'), wr = Object.entries(q.cards).filter(([,c]) => c.kind==='wrong'), ir = Object.entries(q.cards).filter(([,c]) => c.kind==='irrelevant');
  const ipsOnCards = [...new Set(oks.map(([,c]) => c.ip).filter(Boolean))].sort();
  if (!eq(ipsOnCards, q.ms.map(m => m.n).sort())) bad(id, 'cards do not cover every IP: ' + ipsOnCards);
  if (wr.length < 2 || wr.length > 4) bad(id, 'wrong cards ' + wr.length);
  if (ir.length < 1 || ir.length > 2) bad(id, 'irrelevant cards ' + ir.length);
  if (q.gaps.length < 1 || q.gaps.length > 2) bad(id, 'gaps ' + q.gaps.length);
  const chainIds = q.chains.flatMap(c => c.steps.flat());
  chainIds.forEach(c => { if (!q.cards[c] || q.cards[c].kind !== 'ok') bad(id, 'chain id ' + c); });
  oks.forEach(([cid]) => { if (!chainIds.includes(cid) && cid !== q.conclusion) bad(id, 'ok card not in a chain: ' + cid); });
  // model answer through assess: full marks
  const mo = modelOrder(q), a = assess(q, mo);
  if (a.ipMark + a.reason !== 6) bad(id, `model build scores ${a.ipMark + a.reason}`);
  // model answer through auto-marker
  const modelText = mo.map(c => q.cards[c].t).join(' ');
  const bm = breakdown(q, modelText);
  const foundM = Object.keys(bm.ipSents).sort();
  if (foundM.length !== q.ms.length) bad(id, 'model answer auto-found only ' + foundM.join(','));
  if (bm.wrongs.length) bad(id, 'model answer flagged wrong: ' + bm.wrongs.map(w => bm.sents[w.i]).join(' | '));
  if (bm.order.length) bad(id, 'model answer order flags: ' + JSON.stringify(bm.order.map(o => o.ch)));
  // each ok card on its own finds its own IP and is not flagged
  oks.forEach(([cid,c]) => {
    const b = breakdown(q, c.t);
    if (c.ip && !b.ipSents[c.ip]) bad(id, `card ${cid} does not find its own ${c.ip}: ${c.t}`);
    if (b.wrongs.length) bad(id, `ok card ${cid} flagged wrong`);
  });
  // each wrong card flagged by its own rule
  wr.forEach(([cid,c]) => {
    const b = breakdown(q, c.t);
    if (!b.wrongs.some(w => w.id === cid)) bad(id, `wrong card ${cid} not detected: ${c.t}`);
  });
  // irrelevant cards: no IP, no wrong flag
  ir.forEach(([cid,c]) => {
    const b = breakdown(q, c.t);
    if (Object.keys(b.ipSents).length) bad(id, `irrelevant ${cid} earns ${Object.keys(b.ipSents)}`);
    if (b.wrongs.length) bad(id, `irrelevant ${cid} flagged wrong`);
  });
  // gaps: model link passes all ideas
  q.gaps.forEach(g => g.ideas.forEach(it => { if (!hasAny(q.cards[g.id].t, it.k)) bad(id, `gap ${g.id} idea “${it.l}” fails on the model link`); }));
  // example: marking matches auto-marker
  const ex = q.example, exText = ex.sents.join(' ');
  const be = breakdown(q, exText);
  if (be.sents.length !== ex.sents.length) bad(id, 'example sentence split ' + be.sents.length);
  const credited = Object.keys(ex.credit).sort(), auto = Object.keys(be.ipSents).sort();
  if (!eq(credited, auto)) bad(id, `example credit ${credited} vs auto ${auto}`);
  for (const ip of credited) if (be.ipSents[ip] && !ex.credit[ip].every(i => be.ipSents[ip].includes(i)) && !be.ipSents[ip].every(i => ex.credit[ip].includes(i))) bad(id, `example ${ip} sentence ${ex.credit[ip]} vs auto ${be.ipSents[ip]}`);
  const wrongIdx = Object.keys(ex.wrong).map(Number).sort(), autoW = be.wrongs.map(w => w.i).sort();
  if (!eq(wrongIdx, autoW)) bad(id, `example wrong ${wrongIdx} vs auto ${autoW}`);
  const n = credited.length;
  if (n < 3 || n > 4) bad(id, 'example credits ' + n + ' points');
  const miss = q.ms.map(m => m.n).filter(m => !credited.includes(m));
  if (!eq(miss.sort(), Object.keys(ex.missing).sort())) bad(id, 'missing explanations do not match: ' + miss);
  if (ex.reasonBase !== expR(n) || ex.reason !== expR(n)) bad(id, `reasoning ${ex.reasonBase}/${ex.reason} for ${n} points`);
  if (wrongIdx.length !== 1) bad(id, 'example needs exactly one wrong sentence');
  console.log(`ok  ${q.ref.padEnd(26)} example ${IPTAB(n)}+${ex.reason}=${IPTAB(n)+ex.reason}/6 · model ${foundM.length}/6 · cards ${oks.length}/${wr.length}/${ir.length}`);
}

// False-positive and paraphrase probes: [question, text, must-find IPs, must-not-find IPs, wrong expected?]
const P = [
 ['ial-WPH11-oct-2019_q13~b','Air resistance makes the ball go less high.',['IP3'],[],false],
 ['ial-WPH11-oct-2019_q13~b','Without air resistance the horizontal velocity is constant.',[],['IP5'],false],
 ['ial-WPH11-oct-2019_q13~b','The weight of the ball is greater than the air resistance.',[],['IP1'],false],
 ['ial-WPH11-oct-2020_q14','When she opens her parachute the drag becomes larger than her weight so she decelerates.',['IP4','IP5'],[],false],
 ['ial-WPH11-oct-2020_q14','Her terminal velocity is lower with the parachute open.',[],['IP6'],false],
 ['ial-WPH11-jan-2021_q15','Gravity does work on him in all three stages.',['IP2'],[],false],
 ['ial-WPH11-jan-2021_q15','Work done equals force times distance.',[],['IP2','IP4','IP6'],false],
 ['ial-WPH11-jun-2021_q15','The rocket gets lighter as fuel burns so its acceleration increases.',['IP3','IP4'],['IP5'],false],
 ['ial-WPH11-oct-2021_q15','The spring is less compressed so the force decreases.',['IP3'],['IP5','IP6'],false],
 ['ial-WPH11-oct-2021_q15','The force from the floor is equal to the force from the spring.',[],['IP2'],false],
 ['a2-9PH0-03-jun-2017_q5','The plane pushes the air down, and the air pushes the plane up.',['IP3'],[],false],
 ['a2-9PH0-03-jun-2017_q5','Forces act in pairs.',[],['IP1','IP2'],false],
 ['a2-9PH0-03-jun-2019_q12~b','The 6.0 cm sphere made a smaller crater than the 4.0 cm sphere at 0.30 m.',['IP5'],[],false],
 ['a2-9PH0-03-jun-2019_q12~b','The student dropped spheres of 2.0 cm, 4.0 cm and 6.0 cm.',[],['IP5'],false],
 ['as-8PH0-01-jun-2016_q10~b','Team B has more friction with the ground.',[],['IP6'],false],
 ['as-8PH0-01-jun-2018_q14~c','When the rocket engine starts the acceleration increases.',[],['IP3','IP5'],false],
 ['as-8PH0-01-jun-2019_q14~a','Sphere A slows down and stops, while B speeds up.',['IP4','IP5'],['IP3'],false],
 ['as-8PH0-01-jun-2022_q14','The skateboard pushes the student forwards.',[],['IP2'],false],
 ['as-8PH0-01-jun-2025_q13~a','There is no horizontal force, only the weight which acts vertically.',['IP3','IP6'],[],false],
 ['as-8PH0-01-jun-2025_q13~a','The ball moves up and then down.',[],['IP4','IP5'],false],
 ['ial-WPH11-jun-2019_q16~c','A thin wire has a small cross-sectional area so the stress is larger for the same load.',['IP4'],[],false],
 ['ial-WPH11-jan-2020_q14','Up to a certain stress the graphs are the same.',['IP1'],[],false],
 ['as-8PH0-01-nov-2021_q15~b','The water pushes up on the rock. The force meter reading goes down.',['IP3'],['IP4'],false],
 ['as-8PH0-02-jun-2024_q13~b','The ball in the more viscous liquid has a lower terminal velocity because the drag is bigger.',['IP4','IP6'],[],false],
 ['ial-WPH15-oct-2020_q17~b','The molecules lose kinetic energy so they move slower and collide less frequently with the walls.',['IP1','IP2','IP4'],['IP3','IP5','IP6'],false],
 ['ial-WPH15-oct-2020_q17~b','There is less force exerted on the walls, and since pressure = force/area the pressure drops.',['IP5','IP6'],['IP1','IP3'],false],
 ['ial-WPH15-oct-2020_q17~b','The rate of change of momentum during collisions decreases.',['IP5'],['IP4'],false],
 ['ial-WPH15-oct-2020_q17~b','Collisions between the molecules and the walls happen less often.',['IP4'],[],false],
 ['ial-WPH15-oct-2020_q17~b','Pressure is force per unit area, so the pressure decreases.',['IP6'],['IP5'],false],
 ['ial-WPH15-oct-2020_q17~b','The molecules do not stop moving.',[],[],false],
 ['a2-9PH0-02-jun-2025_q14','The speed of the molecules does not change because the temperature is constant.',['IP3'],[],false],
 ['a2-9PH0-02-jun-2025_q14','The rate of change of momentum increases so the force on the piston increases.',['IP4','IP5'],['IP2'],false],
 ['a2-9PH0-02-jun-2025_q14','The kinetic energy of the molecules stays the same.',['IP3'],[],false],
 ['a2-9PH0-02-jun-2025_q14','The molecules do not move faster, since the temperature is constant.',['IP3'],[],false],
 ['ial-WPH15-jun-2021_q18~e','Unlike alpha particles, UV has a long range in air.',[],[],false],
 ['ial-WPH15-jun-2021_q18~e','Alpha particles have a short range but UV has a long range.',[],[],false],
 ['ial-WPH15-jun-2021_q18~e','UV is less strongly ionising than alpha, so it travels further.',['IP5'],[],false],
 ['ial-WPH15-jun-2021_q18~e','The electron is excited to a higher level and then emits a photon when it falls back.',['IP2','IP3'],[],false],
 ['ial-WPH15-oct-2021_q15','The high temperature gives nuclei enough kinetic energy to overcome the electrostatic repulsion, and gravity makes the core dense.',['IP1','IP2','IP3','IP5'],[],false],
 ['ial-WPH15-oct-2021_q15','The nuclei collide with high kinetic energy.',['IP2'],['IP6'],false],
 ['ial-WPH15-oct-2021_q15','Gravity compresses the core so it has a very high density; the high temperature overcomes the repulsion.',['IP5'],[],false],
 ['a2-9PH0-02-jun-2018_q16~a','When the lengths are different, the driving frequency is not equal to the natural frequency of B.',['IP6'],['IP3','IP1'],false],
 ['a2-9PH0-02-jun-2018_q16~a','Pendulum A acts as the driver and the driving frequency matches the natural frequency of B, so there is resonance and energy passes to B.',['IP2','IP3','IP4'],[],false],
 ['a2-9PH0-02-jun-2018_q16~a','A shorter pendulum has a higher natural frequency.',[],[],false],
 ['a2-9PH0-02-jun-2018_q16~a','Then A starts to oscillate again.',[],['IP5'],false],
 ['a2-9PH0-02-jun-2019_q13','720 Hz is the resonant frequency of the bowl.',[],['IP1'],false],
 ['a2-9PH0-02-jun-2019_q13','At other frequencies the driving frequency does not equal the natural frequency, so little energy is transferred.',['IP3'],['IP5'],false],
 ['a2-9PH0-02-jun-2019_q13','The bowl is only loud at 720 Hz.',[],[],false],
 ['a2-9PH0-02-jun-2019_q13','At resonance the amplitude is a maximum because the most energy is transferred.',['IP6'],[],false],
 ['ial-WPH15-jan-2021_q20~a(ii)','Low-mass stars stay on the main sequence longest, while massive stars leave first.',['IP2'],[],false],
 ['ial-WPH15-jan-2021_q20~a(ii)','Red giants are very bright and cool.',[],['IP3'],false],
 ['ial-WPH15-jan-2021_q20~a(ii)','In contrast, white dwarfs are hot but small.',['IP6'],[],false],
 ['ial-WPH15-jan-2021_q20~a(ii)','Red giants are cooler than main-sequence stars and appear to the right.',['IP3'],[],false],
 ['a2-9PH0-03-jun-2018_q12~a','The atoms collide with each other more often.',[],['IP3'],true],
 ['a2-9PH0-03-jun-2018_q12~a','They hit the container walls more frequently.',['IP3'],[],false],
 ['a2-9PH0-03-jun-2018_q12~a','The rate of change of momentum equals the force.',['IP5'],['IP4'],false],
 ['a2-9PH0-03-jun-2025_q6','The force on the walls decreases, so the pressure decreases.',['IP5'],['IP6'],false],
 ['a2-9PH0-03-jun-2025_q6','Each molecule has a smaller change of momentum when it collides with the wall.',['IP3'],[],false],
 ['a2-9PH0-03-oct-2020_q4','The speed of light is very large, so a small mass change gives a lot of energy.',['IP5'],[],false],
 ['a2-9PH0-03-oct-2020_q4','Radium is radioactive.',[],['IP1','IP2','IP3'],false],
 ['a2-9PH0-03-nov-2021_q4~b','The rate of decay depends on the number of undecayed nuclei.',['IP4'],['IP6'],false],
 ['a2-9PH0-03-nov-2021_q4~b','Decay is random and spontaneous.',[],['IP1','IP2'],false],
 ['a2-9PH0-02-nov-2021_q13','The nuclei need a high kinetic energy to overcome the electrostatic repulsion.',['IP3'],['IP2'],false],
 ['a2-9PH0-02-nov-2021_q13','The core is very dense.',['IP5'],['IP6'],false],
 ['a2-9PH0-03-oct-2020_q9~a','The box is forced to vibrate by the loudspeaker.',['IP4'],[],false],
 ['a2-9PH0-03-oct-2020_q9~a','The driving frequency is not equal to the natural frequency.',[],['IP5'],false],
 ['a2-9PH0-03-jun-2017_q11~d','The two magnets have the same natural frequency.',['IP5'],[],false],
 ['a2-9PH0-03-jun-2017_q11~d','The magnets do not have the same frequency.',[],['IP5'],false],
 ['a2-9PH0-03-jun-2024_q8~a','Momentum is conserved in the collision.',['IP3'],[],false],
 ['a2-9PH0-03-jun-2024_q8~a','Some energy is lost as heat when the clay hits the bob.',['IP5'],[],false],
 ['a2-9PH0-03-jun-2019_q8~b','There is no friction on the ice.',['IP1'],[],false],
 ['a2-9PH0-03-jun-2019_q8~b','Momentum is not conserved.',[],['IP2'],true],
 ['a2-9PH0-03-nov-2021_q6~a','The rider\'s apparent weight is smaller at the top.',[],[],false],
 ['a2-9PH0-03-nov-2021_q6~a','At the top P is smaller than at the bottom.',['IP4'],[],false],
 ['ial-WPH14-jun-2021_q14','Eddy currents are induced in the copper tube.',['IP3'],[],false],
 ['ial-WPH14-jun-2021_q14','Copper is not magnetic.',[],[],false],
 ['ial-WPH14-oct-2020_q15~b(i)','The diode rectifies the current.',['IP6'],[],false],
 ['a2-9PH0-03-jun-2018_q10~c','The ring is attracted to the magnet to oppose the change in flux.',['IP6'],[],false],
 ['a2-9PH0-03-jun-2022_q5','The capacitor discharges through the LED.',['IP6'],['IP5'],false],
 ['ial-WPH14-jan-2020_q15~b','Both models predict that most alpha particles go straight through.',['IP3'],[],false],
 ['ial-WPH14-oct-2021_q13~a','Rutherford expected them to pass straight through.',['IP2'],[],false],
 ['a2-9PH0-03-jun-2023_q4','The nucleus is charged.',['IP4'],[],false],
 ['ial-WPH14-jan-2021_q15~a','The magnetic force does not change the speed of the particles.',[],[],false],
 ['a2-9PH0-03-jun-2025_q11~b','Not all of the kinetic energy can become mass.',['IP3'],['IP6'],false],
 ['ial-WPH12-oct-2020_q13~b','The waves are out of phase at one ear.',['IP4'],[],false],
 ['a2-9PH0-02-specimen_q13','Hang curtains on the walls to absorb the sound.',['IP6'],[],false],
 ['as-8PH0-02-jun-2019_q11~a','Nodes are points of zero amplitude and antinodes are points of maximum amplitude.',['IP6'],[],false],
 ['a2-9PH0-02-jun-2023_q17~a','The central maximum is purple.',['IP4'],[],false],
 ['as-8PH0-02-oct-2020_q13~b','Each photon still has the same energy because the frequency is the same.',['IP3'],[],false],
 ['a2-9PH0-02-jun-2017_q15','At 0° all the light from filter 1 passes through.',['IP4'],[],false],
 ['as-8PH0-02-nov-2021_q13','At 180° the screen is bright again.',['IP1'],[],false],
 ['ial-WPH12-jan-2020_q13','Halve the time because the pulse goes there and back.',['IP6'],[],false],
 ['as-8PH0-02-jun-2017_q15','In the wave model the kinetic energy would depend on the intensity.',['IP6'],[],false],
 ['ial-WPH12-jun-2021_q15~b','Zinc has a work function between 2.0 eV and 4.4 eV.',['IP4'],[],false],
 ['a2-9PH0-03-jun-2023_q7~a','The electrons de-excite and emit photons.',['IP5','IP6'],['IP4'],false],
 ['ial-WPH12-jan-2021_q16','The resistance of the thermistor decreases.',['IP4'],['IP1'],false],
 ['ial-WPH12-oct-2019_q14~a','As the room cools, the resistance of the thermistor increases.',[],[],false],
 ['as-8PH0-01-jun-2024_q14~b','There is no current in the LED.',['IP5'],['IP2'],false],
 ['a2-9PH0-01-specimen_q15~a','The upward electric force gets bigger as the voltage goes up.',['IP2','IP3'],[],false],
 ['a2-9PH0-01-specimen_q15~a','The drop slows down.',[],['IP4','IP5'],false],
 ['a2-9PH0-01-specimen_q16~a','An emf is induced in the secondary coil.',['IP3'],[],false],
 ['a2-9PH0-01-specimen_q16~a','The battery gets charged.',[],['IP5','IP6'],false],
 ['a2-9PH0-01-jun-2018_q12','The rotating coil produces a back emf that opposes the battery, so the current falls.',['IP5'],[],false],
 ['a2-9PH0-01-jun-2018_q12','The current is high at first because there is no back emf yet.',['IP1'],[],false],
 ['a2-9PH0-01-oct-2020_q17~a','The coil cuts the magnetic field lines.',['IP2'],[],false],
 ['a2-9PH0-01-oct-2020_q17~a','The magnets rotate.',[],[],true],
 ['a2-9PH0-01-jun-2023_q16~a','F = BIl gives a force on the wires carrying a current.',['IP2'],[],false],
 ['a2-9PH0-01-jun-2023_q16~a','The coil rotates.',[],['IP4','IP6'],false],
 ['a2-9PH0-01-jun-2025_q17~a','Eddy currents are induced in the disc.',['IP3'],[],false],
 ['a2-9PH0-01-jun-2025_q17~a','The disc follows the magnet to reduce the relative motion.',['IP5'],['IP6'],false],
 ['a2-9PH0-01-jun-2017_q13~a','The protons spiral outwards as their speed increases.',['IP5'],[],false],
 ['a2-9PH0-01-jun-2017_q13~a','The protons go round in circles.',[],['IP4'],false],
 ['a2-9PH0-01-jun-2019_q16~b(iv)','The muons have a relativistic speed, so time dilation happens.',['IP4','IP5'],[],false],
 ['a2-9PH0-01-jun-2019_q16~b(iv)','The muons decay.',[],['IP6'],false],
 ['a2-9PH0-01-nov-2021_q16~a','The tracks curve opposite ways, so the proton and pion have opposite charges.',['IP2'],[],false],
 ['a2-9PH0-01-nov-2021_q16~a','The proton and the pion have momentum.',[],['IP3','IP5','IP6'],false],
 ['a2-9PH0-01-jun-2022_q15~a','The electrons only speed up in the gaps between tubes.',['IP3'],[],false],
 ['a2-9PH0-01-jun-2022_q15~a','The tubes are long.',[],['IP6'],false],
 ['a2-9PH0-01-jun-2024_q16~b','At B the bulb has the full 1.5 V across it.',['IP3'],['IP2'],false],
 ['a2-9PH0-01-jun-2024_q16~b','The bulb is brightest at B.',['IP2'],[],false]
];
for (const [id, text, must, mustNot, wrong] of P){
  const b = breakdown(Q[id], text), f = Object.keys(b.ipSents);
  must.forEach(ip => { if (!f.includes(ip)) bad(Q[id].ref, `probe misses ${ip}: ${text}`); });
  mustNot.forEach(ip => { if (f.includes(ip)) bad(Q[id].ref, `probe false ${ip}: ${text}`); });
  if (!!b.wrongs.length !== wrong) bad(Q[id].ref, `probe wrong=${!!b.wrongs.length}: ${text}`);
}
FUZZY.clear();
if (errs.length) { fails++; console.log(errs); }
console.log(fails ? `${fails} problem(s)` : 'ALL CHECKS PASSED');
process.exit(fails ? 1 : 0);
