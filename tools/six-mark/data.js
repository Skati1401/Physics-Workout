const INDEX = [
 {"id":"ial-WPH11-oct-2019_q13~b","ref":"WPH11 Oct 2019 Q13(b)","unit":1,"topic":"1.3","cw":"Explain"},
 {"id":"ial-WPH11-oct-2020_q14","ref":"WPH11 Oct 2020 Q14","unit":1,"topic":"1.3","cw":"Explain"},
 {"id":"ial-WPH11-jan-2021_q15","ref":"WPH11 Jan 2021 Q15","unit":1,"topic":"1.3","cw":"Explain"},
 {"id":"ial-WPH11-jun-2021_q15","ref":"WPH11 Jun 2021 Q15","unit":1,"topic":"1.3","cw":"Explain"},
 {"id":"ial-WPH11-oct-2021_q15","ref":"WPH11 Oct 2021 Q15","unit":1,"topic":"1.3","cw":"Explain"},
 {"id":"as-8PH0-01-jun-2016_q10~b","ref":"8PH0/01 Jun 2016 Q10(b)","unit":1,"topic":"1.3","cw":"Explain"},
 {"id":"a2-9PH0-03-jun-2017_q5","ref":"9PH0/03 Jun 2017 Q5","unit":1,"topic":"1.3","cw":"Criticise"},
 {"id":"as-8PH0-01-jun-2018_q14~c","ref":"8PH0/01 Jun 2018 Q14(c)","unit":1,"topic":"1.3","cw":"Discuss"},
 {"id":"as-8PH0-01-jun-2019_q14~a","ref":"8PH0/01 Jun 2019 Q14(a)","unit":1,"topic":"1.3","cw":"Explain"},
 {"id":"a2-9PH0-03-jun-2019_q12~b","ref":"9PH0/03 Jun 2019 Q12(b)","unit":1,"topic":"1.3","cw":"Assess"},
 {"id":"as-8PH0-01-jun-2022_q14","ref":"8PH0/01 Jun 2022 Q14","unit":1,"topic":"1.3","cw":"Explain"},
 {"id":"as-8PH0-01-jun-2025_q13~a","ref":"8PH0/01 Jun 2025 Q13(a)","unit":1,"topic":"1.3","cw":"Explain"},
 {"id":"ial-WPH11-jun-2019_q16~c","ref":"WPH11 Jun 2019 Q16(c)","unit":1,"topic":"1.4","cw":"Explain"},
 {"id":"ial-WPH11-jan-2020_q14","ref":"WPH11 Jan 2020 Q14","unit":1,"topic":"1.4","cw":"Explain"},
 {"id":"as-8PH0-01-nov-2021_q15~b","ref":"8PH0/01 Nov 2021 Q15(b)","unit":1,"topic":"1.4","cw":"Explain"},
 {"id":"as-8PH0-02-jun-2024_q13~b","ref":"8PH0/02 Jun 2024 Q13(b)","unit":1,"topic":"1.4","cw":"Explain"},
 {"id":"ial-WPH12-oct-2020_q13~b","ref":"WPH12 Oct 2020 Q13(b)","unit":2,"topic":"2.3","cw":"Explain"},
 {"id":"a2-9PH0-02-specimen_q13","ref":"9PH0/02 Specimen Q13","unit":2,"topic":"2.3","cw":"Explain"},
 {"id":"as-8PH0-01-specimen_q17~b","ref":"8PH0/01 Specimen Q17(b)","unit":2,"topic":"2.3","cw":"Discuss"},
 {"id":"as-8PH0-02-jun-2019_q11~a","ref":"8PH0/02 Jun 2019 Q11(a)","unit":2,"topic":"2.3","cw":"Explain"},
 {"id":"a2-9PH0-02-jun-2023_q17~a","ref":"9PH0/02 Jun 2023 Q17(a)","unit":2,"topic":"2.3","cw":"Explain"},
 {"id":"as-8PH0-02-oct-2020_q13~b","ref":"8PH0/02 Oct 2020 Q13(b)","unit":2,"topic":"2.3","cw":"Explain"},
 {"id":"as-8PH0-02-specimen_q13~b","ref":"8PH0/02 Specimen Q13(b)","unit":2,"topic":"2.3","cw":"Explain"},
 {"id":"a2-9PH0-02-jun-2017_q15","ref":"9PH0/02 Jun 2017 Q15","unit":2,"topic":"2.3","cw":"Explain"},
 {"id":"as-8PH0-02-nov-2021_q13","ref":"8PH0/02 Nov 2021 Q13","unit":2,"topic":"2.3","cw":"Explain"},
 {"id":"as-8PH0-02-jun-2016_q13~a","ref":"8PH0/02 Jun 2016 Q13(a)","unit":2,"topic":"2.3","cw":"Discuss"},
 {"id":"ial-WPH12-jan-2020_q13","ref":"WPH12 Jan 2020 Q13","unit":2,"topic":"2.3","cw":"Explain"},
 {"id":"as-8PH0-02-jun-2022_q10","ref":"8PH0/02 Jun 2022 Q10","unit":2,"topic":"2.3","cw":"Describe"},
 {"id":"as-8PH0-02-jun-2017_q15","ref":"8PH0/02 Jun 2017 Q15","unit":2,"topic":"2.3","cw":"Discuss"},
 {"id":"a2-9PH0-02-oct-2020_q17~a","ref":"9PH0/02 Oct 2020 Q17(a)","unit":2,"topic":"2.3","cw":"Discuss"},
 {"id":"a2-9PH0-02-jun-2017_q17~a","ref":"9PH0/02 Jun 2017 Q17(a)","unit":2,"topic":"2.3","cw":"Explain"},
 {"id":"ial-WPH12-jun-2021_q15~b","ref":"WPH12 Jun 2021 Q15(b)","unit":2,"topic":"2.3","cw":"Explain"},
 {"id":"a2-9PH0-03-jun-2023_q7~a","ref":"9PH0/03 Jun 2023 Q7(a)","unit":2,"topic":"2.3","cw":"Explain"},
 {"id":"a2-9PH0-02-jun-2024_q18~a","ref":"9PH0/02 Jun 2024 Q18(a)","unit":2,"topic":"2.3","cw":"Explain"},
 {"id":"ial-WPH12-oct-2021_q16~a","ref":"WPH12 Oct 2021 Q16(a)","unit":2,"topic":"2.3","cw":"Explain"},
 {"id":"a2-9PH0-02-jun-2022_q19~b","ref":"9PH0/02 Jun 2022 Q19(b)","unit":2,"topic":"2.3","cw":"Explain"},
 {"id":"as-8PH0-02-jun-2023_q15~d","ref":"8PH0/02 Jun 2023 Q15(d)","unit":2,"topic":"2.3","cw":"Explain"},
 {"id":"a2-9PH0-03-jun-2024_q3","ref":"9PH0/03 Jun 2024 Q3","unit":2,"topic":"2.4","cw":"Explain"},
 {"id":"as-8PH0-01-jun-2023_q14","ref":"8PH0/01 Jun 2023 Q14","unit":2,"topic":"2.4","cw":"Explain"},
 {"id":"as-8PH0-01-jun-2024_q14~b","ref":"8PH0/01 Jun 2024 Q14(b)","unit":2,"topic":"2.4","cw":"Explain"},
 {"id":"a2-9PH0-03-jun-2022_q9~a","ref":"9PH0/03 Jun 2022 Q9(a)","unit":2,"topic":"2.4","cw":"Discuss"},
 {"id":"ial-WPH12-jan-2021_q16","ref":"WPH12 Jan 2021 Q16","unit":2,"topic":"2.4","cw":"Explain"},
 {"id":"as-8PH0-01-jun-2017_q14~c","ref":"8PH0/01 Jun 2017 Q14(c)","unit":2,"topic":"2.4","cw":"Explain"},
 {"id":"as-8PH0-01-oct-2020_q14~b","ref":"8PH0/01 Oct 2020 Q14(b)","unit":2,"topic":"2.4","cw":"Explain"},
 {"id":"ial-WPH12-oct-2019_q14~a","ref":"WPH12 Oct 2019 Q14(a)","unit":2,"topic":"2.4","cw":"Explain"},
 {"id":"a2-9PH0-01-jun-2024_q16~b","ref":"9PH0/01 Jun 2024 Q16(b)","unit":2,"topic":"2.4","cw":"Explain"},
 {"id":"a2-9PH0-03-jun-2024_q8~a","ref":"9PH0/03 Jun 2024 Q8(a)","unit":4,"topic":"4.3","cw":"Describe"},
 {"id":"a2-9PH0-03-jun-2019_q8~b","ref":"9PH0/03 Jun 2019 Q8(b)","unit":4,"topic":"4.3","cw":"Discuss"},
 {"id":"a2-9PH0-03-nov-2021_q6~a","ref":"9PH0/03 Nov 2021 Q6(a)","unit":4,"topic":"4.3","cw":"Explain"},
 {"id":"ial-WPH14-oct-2020_q15~b(i)","ref":"WPH14 Oct 2020 Q15(b)(i)","unit":4,"topic":"4.4","cw":"Explain"},
 {"id":"ial-WPH14-jun-2021_q14","ref":"WPH14 Jun 2021 Q14","unit":4,"topic":"4.4","cw":"Explain"},
 {"id":"a2-9PH0-03-jun-2018_q10~c","ref":"9PH0/03 Jun 2018 Q10(c)","unit":4,"topic":"4.4","cw":"Explain"},
 {"id":"a2-9PH0-03-jun-2022_q5","ref":"9PH0/03 Jun 2022 Q5","unit":4,"topic":"4.4","cw":"Explain"},
 {"id":"a2-9PH0-01-specimen_q15~a","ref":"9PH0/01 Specimen Q15(a)","unit":4,"topic":"4.4","cw":"Explain"},
 {"id":"a2-9PH0-01-specimen_q16~a","ref":"9PH0/01 Specimen Q16(a)","unit":4,"topic":"4.4","cw":"Describe"},
 {"id":"a2-9PH0-01-jun-2018_q12","ref":"9PH0/01 Jun 2018 Q12","unit":4,"topic":"4.4","cw":"Explain"},
 {"id":"a2-9PH0-01-oct-2020_q17~a","ref":"9PH0/01 Oct 2020 Q17(a)","unit":4,"topic":"4.4","cw":"Describe"},
 {"id":"a2-9PH0-01-jun-2023_q16~a","ref":"9PH0/01 Jun 2023 Q16(a)","unit":4,"topic":"4.4","cw":"Describe"},
 {"id":"a2-9PH0-01-jun-2025_q17~a","ref":"9PH0/01 Jun 2025 Q17(a)","unit":4,"topic":"4.4","cw":"Explain"},
 {"id":"ial-WPH14-jan-2020_q15~b","ref":"WPH14 Jan 2020 Q15(b)","unit":4,"topic":"4.5","cw":"Discuss"},
 {"id":"ial-WPH14-jan-2021_q15~a","ref":"WPH14 Jan 2021 Q15(a)","unit":4,"topic":"4.5","cw":"Explain"},
 {"id":"ial-WPH14-oct-2021_q13~a","ref":"WPH14 Oct 2021 Q13(a)","unit":4,"topic":"4.5","cw":"Explain"},
 {"id":"a2-9PH0-03-jun-2023_q4","ref":"9PH0/03 Jun 2023 Q4","unit":4,"topic":"4.5","cw":"Describe"},
 {"id":"a2-9PH0-03-jun-2025_q11~b","ref":"9PH0/03 Jun 2025 Q11(b)","unit":4,"topic":"4.5","cw":"Explain"},
 {"id":"a2-9PH0-01-jun-2017_q13~a","ref":"9PH0/01 Jun 2017 Q13(a)","unit":4,"topic":"4.5","cw":"Explain"},
 {"id":"a2-9PH0-01-jun-2019_q16~b(iv)","ref":"9PH0/01 Jun 2019 Q16(b)(iv)","unit":4,"topic":"4.5","cw":"Discuss"},
 {"id":"a2-9PH0-01-nov-2021_q16~a","ref":"9PH0/01 Nov 2021 Q16(a)","unit":4,"topic":"4.5","cw":"Explain"},
 {"id":"a2-9PH0-01-jun-2022_q15~a","ref":"9PH0/01 Jun 2022 Q15(a)","unit":4,"topic":"4.5","cw":"Explain"},
 {"id":"ial-WPH15-oct-2020_q17~b","ref":"WPH15 Oct 2020 Q17(b)","unit":5,"topic":"5.3","cw":"Explain"},
 {"id":"a2-9PH0-02-jun-2025_q14","ref":"9PH0/02 Jun 2025 Q14","unit":5,"topic":"5.3","cw":"Explain"},
 {"id":"a2-9PH0-03-jun-2018_q12~a","ref":"9PH0/03 Jun 2018 Q12(a)","unit":5,"topic":"5.3","cw":"Explain"},
 {"id":"a2-9PH0-03-jun-2025_q6","ref":"9PH0/03 Jun 2025 Q6","unit":5,"topic":"5.3","cw":"Explain"},
 {"id":"ial-WPH15-jun-2021_q18~e","ref":"WPH15 Jun 2021 Q18(e)","unit":5,"topic":"5.4","cw":"Explain"},
 {"id":"ial-WPH15-oct-2021_q15","ref":"WPH15 Oct 2021 Q15","unit":5,"topic":"5.4","cw":"Explain"},
 {"id":"a2-9PH0-03-oct-2020_q4","ref":"9PH0/03 Oct 2020 Q4","unit":5,"topic":"5.4","cw":"Explain"},
 {"id":"a2-9PH0-03-nov-2021_q4~b","ref":"9PH0/03 Nov 2021 Q4(b)","unit":5,"topic":"5.4","cw":"Explain"},
 {"id":"a2-9PH0-02-nov-2021_q13","ref":"9PH0/02 Nov 2021 Q13","unit":5,"topic":"5.4","cw":"Explain"},
 {"id":"a2-9PH0-02-jun-2018_q16~a","ref":"9PH0/02 Jun 2018 Q16(a)","unit":5,"topic":"5.5","cw":"Explain"},
 {"id":"a2-9PH0-02-jun-2019_q13","ref":"9PH0/02 Jun 2019 Q13","unit":5,"topic":"5.5","cw":"Explain"},
 {"id":"a2-9PH0-03-oct-2020_q9~a","ref":"9PH0/03 Oct 2020 Q9(a)","unit":5,"topic":"5.5","cw":"Explain"},
 {"id":"a2-9PH0-03-jun-2017_q11~d","ref":"9PH0/03 Jun 2017 Q11(d)","unit":5,"topic":"5.5","cw":"Explain"},
 {"id":"ial-WPH15-jan-2021_q20~a(ii)","ref":"WPH15 Jan 2021 Q20(a)(ii)","unit":5,"topic":"5.6","cw":"Explain"}
];

/* ---------- question loader (compact authoring format, see AUTHORING.md) ---------- */
const FIG = {};
function fmtText(src){
  const lines = String(src).split('\n').map(l => l.trim()).filter(Boolean);
  let html = '', table = null, list = null, first = true;
  const flush = () => { if (table){ html += `<table class="qt">${table.map((r,i) => `<tr>${r.map((c,j) => i===0 || j===0 ? `<th>${c}</th>` : `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`; table = null; } if (list){ html += `<ul>${list.map(x => `<li>${x}</li>`).join('')}</ul>`; list = null; } };
  for (const l of lines){
    if (l.startsWith('|')){ if (list) flush(); (table = table || []).push(l.replace(/^\|/,'').split('|').map(c => c.trim())); continue; }
    if (l.startsWith('- ')){ if (table) flush(); (list = list || []).push(l.slice(2)); continue; }
    flush();
    if (l.startsWith('= ')) html += `<p class="eq">${l.slice(2)}</p>`;
    else if (/^\[img:([\w-]+)\]$/.test(l)){ const k = l.match(/^\[img:([\w-]+)\]$/)[1]; html += FIG[k] ? `<img class="qfig" alt="Figure from the question paper" src="${FIG[k]}">` : ''; }
    else html += `<p>${l}</p>`;
  }
  flush();
  return html;
}
function defQ(id, s){
  const ix = INDEX.find(x => x.id === id) || {};
  const q = {ref: ix.ref || s.ref || id, marks: s.marks || ix.marks || 6, shape: s.shape || '', text: fmtText(s.text), method: !!s.method};
  if (s.must) q.must = s.must;
  if (s.pens) q.pens = s.pens;
  q.decode = s.decode.map(([n,t,why]) => ({need: !!n, t, why}));
  q.cards = {};
  (s.ok || []).forEach(([cid,t,ip,find]) => q.cards[cid] = {t, ip: ip || null, kind:'ok', find});
  (s.wrong || []).forEach(([cid,t,why,rx,extra]) => q.cards[cid] = Object.assign({t, kind:'wrong', why, rx, neg:true}, extra || {}));
  (s.irr || []).forEach(([cid,t,why]) => q.cards[cid] = {t, kind:'irrelevant', why});
  q.chains = s.chains.map(([name,str]) => ({name, steps: str.split('|').map(x => x.trim().split(/\s+/))}));
  q.conclusion = s.concl || null;
  q.gaps = (s.gaps || []).map(([gid,label,ideas]) => ({id: gid, label, ideas: ideas.map(([l,k]) => ({l, k}))}));
  q.ms = s.ms.map(([n,t,alts,opt]) => Object.assign({n, t, alts}, opt || {}));
  Object.values(q.cards).forEach(c => { if (c.kind === 'ok' && !c.find && c.ip){ const m = q.ms.find(m => m.n === c.ip); if (m) c.find = m.alts; } });
  const e = s.ex || {};
  q.example = {sents: e.s || [], credit: e.credit || {}, missing: e.missing || {}, wrong: e.wrong || {}, reasonBase: e.rb, reason: e.r, reasonWhy: e.rwhy || '', pens: e.pens, why: e.why};
  q.prompts = (s.prompts || []).map(([l,h]) => ({l, h}));
  Q[id] = q;
}
const CFG = {
 key:'ial-physics-reasoning-trainer-v1', mode:'levels', course:'IAL',
 title:'6 Mark Linkage Questions',
 intro:'IAL Physics six-mark questions, built up step by step: decode the question, order the reasoning, write the links, mark an answer, then write your own.',
 group:'Unit', groups:'units', topicWord:'Topic', qWord:'six-mark question',
 homeHead:'Choose a unit', homeNote:'Questions are grouped by IAL unit. Some come from Edexcel AS and A level (8PH0, 9PH0) papers, which use the same style of mark scheme.',
 groupNote:'Choose a topic. Topic numbers follow the IAL specification.',
 none:'Coming soon',
 // Report a problem: null sends reports to the GoatCounter dashboard. To use a Google Form, set
 // {url:'https://docs.google.com/forms/d/e/…/viewform', q:'entry.…', stage:'entry.…', problem:'entry.…', note:'entry.…'}
 reportForm: null
};
const UNITS = [
 {n:1, name:'Mechanics and materials'},
 {n:2, name:'Waves and electricity'},
 {n:4, name:'Further mechanics, fields and particles'},
 {n:5, name:'Thermodynamics, radiation, oscillations and cosmology'}
];
const TOPICS = {'1.3':'Mechanics','1.4':'Materials','2.3':'Waves and the particle nature of light','2.4':'DC electricity','4.3':'Further mechanics','4.4':'Electric and magnetic fields','4.5':'Nuclear and particle physics','5.3':'Thermodynamics','5.4':'Nuclear decay','5.5':'Oscillations','5.6':'Astrophysics and cosmology'};
const tname = k => `${k} – ${TOPICS[k] || ''}`;

const Q = {};

/*@@FIGS@@*/

// Shared keyword lists for physics questions
const DOWNW = ['decrease','reduce','lower','less','smaller','fall','drop','slower','go down','goes down','lose','lost'];
const UPW = ['increase','higher','more','greater','larger','bigger','rise','faster','go up','goes up','gain'];
const COLLW = ['collide','collision','hit','strike','bombard','impact','bounce'];
const RATEMOM = ['rate of change of momentum','rate of change in momentum','change of momentum per second','change in momentum per second','momentum change per second','momentum per second','rate of momentum change'];
const SPEEDW = ['speed','velocity','velocities','r.m.s','root mean square'];
const SLOWW = ['slower','more slowly','less quickly','less fast','move slowly','moving slowly'];
const AREAW = ['area','f/a','f / a'];
const PER_COLL = ['each collision','per collision','each time','every collision','each impact','per impact','in a collision','during a collision','during each collision','during collisions','on collision','on impact','when it collides','when they collide','when a molecule','when molecules','when it hits','when they hit','each molecule','a molecule','collides with','collide with','bounce'];
const INTERMOL = ['(collide|collides|colliding|collisions?) (with|between) (each other|one another|other molecules|other air molecules|themselves)','collisions? between (the )?(air |gas )?molecules(?! and (the )?(wall|walls|container|piston|sides|ball))'];

// ---------- Unit 1 (added 9 Dec 2026) ----------
const KEW = ['kinetic','k.e',' ke ','ke increases','ke decreases','ke is'];
const N3W = ['third law','n3','3rd law','newton\'s 3','newtons 3','newton 3'];
const N2W = ['second law','n2','2nd law','f = ma','f=ma'];

// Topic 1.3 – Mechanics

defQ('ial-WPH11-oct-2019_q13~b', {
  shape: 'Two chains: vertical motion (forces → deceleration → height) and horizontal motion (force → velocity → distance)',
  text: `A golf ball is hit from level ground. The diagram shows the trajectory of the ball without air resistance and with air resistance.
[img:golfpaths]
Explain the differences between the two paths.`,
  decode: [
    [1,'Which forces act on the ball as it moves up, with air resistance','Weight and the vertical component of air resistance both act downwards, so the resultant force is larger.'],
    [1,'How quickly the upward velocity decreases','A larger downward resultant force gives a larger vertical deceleration.'],
    [1,'Why the maximum height is lower','The upward velocity reaches zero sooner, so the ball doesn’t rise as high.'],
    [1,'What air resistance does to the horizontal motion','There is now a horizontal force, so a horizontal deceleration.'],
    [1,'Why the ball lands closer','A lower horizontal velocity means a shorter horizontal distance.'],
    [0,'Calculating the range with the equations of motion','No values are given. The question asks you to explain the differences.'],
    [0,'Why golf balls have dimples','Not asked: the question compares the two paths.'],
    [0,'The energy of the ball when it lands','The marks are for the forces and motion, vertical and horizontal.']
  ],
  ok: [
    ['v1','When the ball is moving up, both the weight and the vertical component of air resistance act downwards.','IP1'],
    ['v2','So the vertical deceleration is greater, and the upward velocity decreases more quickly.','IP2'],
    ['v3','So the maximum height is lower.','IP3'],
    ['h1','Air resistance also acts horizontally, so there is a horizontal deceleration.','IP4'],
    ['h2','So the average horizontal velocity is lower.','IP5'],
    ['h3','So the ball travels a shorter horizontal distance before it lands.','IP6']
  ],
  wrong: [
    ['x1','Air resistance acts upwards on the ball as it rises.','Wrong: air resistance always opposes the motion. While the ball rises, it acts downwards (and backwards), adding to the weight.',['air resistance[^.;]*(acts?|pushes|points) up','upward air resistance']],
    ['x2','Without air resistance, there is no force on the ball, so it travels further.','Wrong: the weight still acts on the ball all the time. Without air resistance there is just no horizontal force.',['(there is|there are|there.s) no forces?( acting)?( on (it|the ball))?(,|\\.|$| so)'],{neg:false}],
    ['x3','With air resistance, the horizontal velocity stays constant.','Wrong: air resistance has a horizontal component, so the horizontal velocity decreases. It is only constant without air resistance.',['(?<!out )with air resistance[^.;]*horizontal (velocity|speed)[^.;]*(constant|stays the same|unchanged)']]
  ],
  irr: [
    ['i1','The ball’s kinetic energy is lowest at the top of its path.','True, but it doesn’t explain why the paths are different. It earns nothing.'],
    ['i2','Golf balls have dimples to change the air flow around them.','True, but not what the question asks about.']
  ],
  chains: [['Vertical motion','v1|v2|v3'],['Horizontal motion','h1|h2|h3']],
  concl: null,
  gaps: [
    ['v2','Missing link: what do the extra downward forces do to the upward motion?', [['vertical or upward motion',['vertical','upward','going up','moving up','rising']],['decelerates more / slows more quickly',['decelerat','slows','more quickly','faster']]]],
    ['h2','Missing link: what does the horizontal deceleration do?', [['names the horizontal velocity',['horizontal']],['says it is lower',['lower','less','smaller','decrease','reduc']]]]
  ],
  ms: [
    ['IP1','when moving up, weight and (the vertical component of) air resistance are acting / air resistance increases the resultant force', [[['weight','gravity','gravitational'],['air resistance','drag'],['down','both','act']],[['air resistance','drag'],['resultant','net force'],['increase','larger','greater','bigger']]]],
    ['IP2','(when moving up) the downward / vertical deceleration increases, or the upward velocity decreases more quickly', [[['vertical','upward','upwards','going up','moving up','rises','rising'],['decelerat','slows','slow down','velocity decreases','speed decreases'],['more quickly','faster','greater','larger','bigger','more rapid','quicker','increases']]]],
    ['IP3','(so the maximum) height is lower', [[['height','highest point','peak','as high'],['lower','less','smaller','reduced','not as','decrease']],[['less high','not as high','not go as high','lower maximum','reaches a lower','rises less','goes less high']]]],
    ['IP4','there is a horizontal deceleration / force (due to air resistance)', [[['horizontal'],['decelerat','force','slows','slowing','slowed','slow down']]]],
    ['IP5','(so the average) horizontal velocity is lower', [[['horizontal'],['velocity','speed'],['lower','less','smaller','decrease','reduc','slower']]]],
    ['IP6','the ball travels a shorter (total) distance', [[['shorter','less far','not as far','as far','closer'],['distance','range','lands','travel','goes']],[['range','horizontal distance','distance travelled'],['smaller','less','reduced','lower','decrease']]]]
  ],
  ex: {
    s: ['With air resistance, the ball slows down more quickly as it rises.',
        'So its maximum height is lower.',
        'Air resistance acts upwards on the ball as it rises, which slows it down.',
        'Horizontally, air resistance slows the ball down.',
        'So the ball does not travel as far.'],
    credit: {IP2:[0], IP3:[1], IP4:[3], IP6:[4]},
    missing: {IP1:'Never names the forces acting while the ball rises: the weight and the vertical component of air resistance both act downwards.', IP5:'Never says that the (average) horizontal velocity is lower, which is the link between the horizontal force and the shorter distance.'},
    wrong: {2:'Air resistance opposes the motion, so while the ball rises it acts downwards (and backwards), not upwards.'},
    rb: 1, r: 1, rwhy: 'Four indicative points allow at most 1 linkage mark (mark scheme table), so it gets that 1. The wrong statement in sentence 3 earns nothing, but it doesn’t cost a mark. Naming the forces on the rising ball, and the lower horizontal velocity, would complete both chains.'
  },
  prompts: [['Going up','Which forces act on the ball as it rises, and what does that do to how quickly it slows down?'],['Height','What does this do to the maximum height?'],['Horizontally','What does air resistance do horizontally, and so to the horizontal velocity and the distance travelled?']]
});

defQ('ial-WPH11-oct-2020_q14', {
  shape: 'Two chains: before the parachute (maximum acceleration → terminal velocity) and after it opens (deceleration → lower terminal velocity)',
  text: `A skydiver jumps from an aeroplane and accelerates until she reaches terminal velocity. At a time t₁, she opens a parachute and a second, lower terminal velocity is reached before landing safely at time t₂.
The acceleration–time graph for the motion of the skydiver is shown.
[img:skydiveracc]
Explain the shape of the graph. You should refer to the forces acting on the skydiver.`,
  decode: [
    [1,'Why the acceleration is greatest at the start','At first her weight is the only force (her speed is zero), so the acceleration is g.'],
    [1,'How the air resistance changes as she speeds up','Air resistance increases with velocity.'],
    [1,'Why the acceleration falls to zero','The resultant force decreases until the forces balance: terminal velocity.'],
    [1,'What happens to the forces when the parachute opens at t₁','The air resistance increases and is greater than her weight.'],
    [1,'Why the graph goes below zero','The resultant force is upwards, so she decelerates.'],
    [1,'Why the second terminal velocity is lower','Air resistance equals her weight at a lower velocity.'],
    [0,'Calculating her terminal velocity','No values are given. The question asks you to explain the shape.'],
    [0,'Her energy changes as she falls','The question asks about the forces on her.']
  ],
  ok: [
    ['p1','At first the only force on her is her weight, so her acceleration is a maximum (equal to g).','IP1'],
    ['p2','As her velocity increases, the air resistance increases.','IP2'],
    ['p3','So the resultant force decreases until it is zero, and she reaches terminal velocity: the acceleration is zero.','IP3'],
    ['q1','When the parachute opens at t₁, the air resistance increases and becomes greater than her weight.','IP4'],
    ['q2','So the resultant force is upwards and she decelerates: the acceleration is negative.','IP5'],
    ['q3','The second terminal velocity is lower, because the air resistance equals her weight at a lower velocity.','IP6']
  ],
  wrong: [
    ['x1','When the parachute opens, she moves upwards.','Wrong: she slows down but keeps falling. It is the resultant force that is upwards, not her velocity.',['(she|skydiver|diver)[^.;]*(moves?|goes|travels?|rises?|shoots?) up','upward (velocity|motion)']],
    ['x2','At terminal velocity there are no forces acting on her.','Wrong: her weight and the air resistance still act. They are equal and opposite, so the resultant force is zero.',['no forces?( are)? act','no forces? on her'],{neg:false}],
    ['x3','Her weight decreases as she falls, so the acceleration decreases.','Wrong: her weight stays the same. The acceleration decreases because the air resistance increases.',['weight (decreases|gets smaller|reduces|is reduced|goes down)']]
  ],
  irr: [
    ['i1','Her parachute has a large surface area.','True, but the marks are for how the forces change, not why the parachute works.'],
    ['i2','Her gravitational potential energy decreases as she falls.','True, but the question asks about the forces on her.']
  ],
  chains: [['Before the parachute','p1|p2|p3'],['After the parachute opens','q1|q2|q3']],
  concl: null,
  gaps: [
    ['p2','Missing link: why does the acceleration decrease as she speeds up?', [['names air resistance',['air resistance','drag']],['says it increases',['increase','greater','larger','bigger']]]],
    ['q2','Missing link: why does the graph go below zero at t₁?', [['resultant force upwards',['resultant','upward']],['she decelerates',['decelerat','negative']]]]
  ],
  ms: [
    ['IP1','acceleration is maximum (or acceleration = g) initially', [[['acceleration'],['maximum','greatest','largest','highest','9.81','equal to g','equals g','= g','acceleration of g','acceleration due to gravity']],[['accelerates at g','accelerating at g','accelerates at 9.8','acceleration is g','acceleration = g','acceleration of 9.8','free-fall acceleration','free fall acceleration']]]],
    ['IP2','as velocity increases the air resistance increases', [[['air resistance','drag'],['increase','larger','greater','bigger','grows'],['velocity','speed','faster','speeds up']]]],
    ['IP3','resultant force decreases until it becomes zero and the diver reaches terminal velocity / forces balance and she reaches terminal velocity', [[['resultant','net force','unbalanced'],['decrease','smaller','zero','reduc']],[['balance','equal','zero resultant'],['terminal'],['first','reaches','eventually','until']]]],
    ['IP4','at t₁ the air resistance increases / is greater than the weight', [[['t1','parachute','opens'],['air resistance','drag','upward force'],['increase','greater','larger','bigger','more than','exceeds']]]],
    ['IP5','the skydiver decelerates / the resultant force is now upwards (negative)', [[['decelerat','slows down','negative acceleration','acceleration is negative','acceleration becomes negative']],[['resultant','net force'],['upward','upwards','negative','opposite']]]],
    ['IP6','the second terminal velocity is lower because air resistance = weight at a lower velocity', [[['lower','smaller','less','slower'],['terminal'],['equal','balance','same as','=']]]]
  ],
  ex: {
    s: ['At the start her acceleration is 9.81 m s⁻², the largest it gets.',
        'As she speeds up, the drag increases.',
        'Eventually the forces balance and she reaches terminal velocity.',
        'When the parachute opens she moves upwards, so the acceleration is negative.',
        'Then she falls at a lower terminal velocity.'],
    credit: {IP1:[0], IP2:[1], IP3:[2]},
    missing: {IP4:'Never says what happens to the forces at t₁: the air resistance increases and becomes greater than her weight.', IP5:'Never gives the correct reason for the negative part: the resultant force is upwards, so she decelerates.', IP6:'States that the second terminal velocity is lower but not why: air resistance equals her weight at a lower velocity.'},
    wrong: {3:'She doesn’t move upwards. She keeps falling but slows down, because the resultant force on her is upwards.'},
    rb: 1, r: 1, rwhy: 'Three indicative points allow at most 1 linkage mark (mark scheme table). The first part is well linked, so it gets that 1. The wrong statement in sentence 4 earns nothing, but it doesn’t cost a mark. After t₁ the answer never explains the forces, so the second half has no chain.'
  },
  prompts: [['At the start','What is her acceleration at the start, and why?'],['Speeding up','What happens to the air resistance and the resultant force as she speeds up?'],['After t₁','What happens to the forces when the parachute opens, and why is the second terminal velocity lower?']]
});

defQ('ial-WPH11-jan-2021_q15', {
  shape: 'Three chains, one per stage: what happens to the kinetic energy, then the work done that causes it',
  text: `In a bungee jump, the bungee jumper falls from a high platform while attached to an elastic cord. The cord is also attached to the platform.
The cord slows the bungee jumper down, so that he comes to rest before reaching the ground.
The fall can be divided into three stages:
- Stage 1: the jumper is in free fall until the cord starts to stretch.
- Stage 2: the cord is stretching until the acceleration of the jumper decreases to zero.
- Stage 3: the cord continues to stretch until the jumper is momentarily at rest.
[img:bungee]
Explain, in terms of work done, how the kinetic energy of the bungee jumper changes during the three stages of the fall.`,
  decode: [
    [1,'What happens to the kinetic energy in stage 1, and why','It increases, because work is done on him by the gravitational force.'],
    [1,'What happens to the kinetic energy in stage 2','It still increases, but at a decreasing rate.'],
    [1,'Why the kinetic energy increases more slowly in stage 2','Some of the work done by gravity is now done on the cord, stretching it.'],
    [1,'What happens to the kinetic energy in stage 3','It decreases, to zero at the lowest point.'],
    [1,'Why the kinetic energy decreases in stage 3','Work is done on the cord at a greater rate than gravity does work on him.'],
    [0,'Calculating the elastic strain energy with ½FΔx','No values are given. The question asks you to explain in terms of work done.'],
    [0,'Whether the cord obeys Hooke’s law','Not needed: the marks are for the energy changes and the work done.'],
    [0,'What happens after he bounces back up','The question stops when he is momentarily at rest.']
  ],
  ok: [
    ['a1','In stage 1, the kinetic energy of the jumper increases.','IP1'],
    ['a2','This is because, during free fall, work is done on him by the gravitational force.','IP2'],
    ['b1','In stage 2, the kinetic energy is still increasing, but at a decreasing rate.','IP3'],
    ['b2','This is because some of the work done by the gravitational force is now done on the cord, stretching it.','IP4'],
    ['c1','In stage 3, the kinetic energy decreases to zero.','IP5'],
    ['c2','This is because work is done on the cord at a greater rate than the gravitational force does work on him.','IP6']
  ],
  wrong: [
    ['x1','In stage 2, the kinetic energy starts to decrease as soon as the cord starts to stretch.','Wrong: while his weight is still greater than the tension in the cord he keeps accelerating, so his kinetic energy keeps increasing (more slowly) until the acceleration is zero.',['(stage 2|cord (starts|begins) to stretch)[^.;]*(kinetic|k\\.e)[^.;]*(starts to decrease|decreases\\b|falls\\b)']],
    ['x2','The kinetic energy is greatest at the lowest point.','Wrong: he is momentarily at rest at the lowest point, so his kinetic energy is zero there. It is greatest at the end of stage 2.',['(kinetic|k\\.e)[^.;]*(greatest|maximum|highest|largest)[^.;]*(lowest|bottom|maximum extension)','(at the bottom|lowest point)[^.;]*(kinetic|k\\.e)[^.;]*(greatest|maximum)']],
    ['x3','In stage 3, the gravitational force stops doing work on him.','Wrong: he is still falling, so the gravitational force still does work on him. More work is done on the cord, so his kinetic energy decreases.',['gravit[^.;]*(stops|no longer) (doing|does) work'],{neg:false}]
  ],
  irr: [
    ['i1','The jumper has the most gravitational potential energy on the platform.','True, but the question asks how the kinetic energy changes and why.']
  ],
  chains: [['Stage 1','a1|a2'],['Stage 2','b1|b2'],['Stage 3','c1|c2']],
  concl: null,
  gaps: [
    ['b2','Missing link: why does the kinetic energy increase more slowly in stage 2?', [['work is done',['work']],['on the cord',['cord','bungee','stretch']]]],
    ['c2','Missing link: why does the kinetic energy decrease in stage 3?', [['work done on the cord',['cord','bungee','stretch']],['at a greater rate than gravity does work',['greater','faster','more than','more quickly']]]]
  ],
  ms: [
    ['IP1','in stage 1 the kinetic energy of the jumper is increasing', [[['stage 1','first stage','free fall','freefall'],KEW,['increas','gain','goes up','rises']]]],
    ['IP2','because work is done by the gravitational force', [[['work'],['gravit','weight'],['stage 1','first stage','free fall','freefall','falling freely','all three stages','all stages','every stage','each stage','whole fall','throughout']]]],
    ['IP3','in stage 2 the kinetic energy of the jumper is increasing but at a decreasing rate', [[['stage 2','second stage'],KEW,['decreasing rate','slower rate','less quickly','more slowly','rate decreases','smaller rate','lower rate','increases slowly']]]],
    ['IP4','because work is done on the cord (as the cord stretches)', [[['work'],['on the cord','on the bungee','stretching the cord','stretch the cord','stretching the bungee','stretching it','in stretching','into the cord','elastic','against the cord']]]],
    ['IP5','in stage 3 the kinetic energy of the jumper is decreasing', [[['stage 3','third stage','final stage','last stage'],KEW,['decreas','falls','reduc','goes down','lose','zero']]]],
    ['IP6','because work is done on the cord at a greater rate than the gravitational force does work on the jumper / total work done by gravity equals work done stretching the cord', [[['work'],['cord','bungee','elastic','stretch'],['greater rate','faster','more quickly','greater than','more than','larger than','exceeds']],[['work'],['gravit','weight'],['equal','same as','=']]]]
  ],
  ex: {
    s: ['In stage 1, he gains kinetic energy because gravity does work on him.',
        'In stage 2 the cord starts to stretch and his kinetic energy increases more slowly.',
        'His kinetic energy is greatest at the lowest point.',
        'In stage 3 his kinetic energy decreases because the cord pulls up on him.',
        'Eventually he stops.'],
    credit: {IP1:[0], IP2:[0], IP3:[1], IP5:[3]},
    missing: {IP4:'Never explains stage 2 in terms of work: some of the work done by gravity is now done on the cord, stretching it.', IP6:'Explains stage 3 with a force, not work done: work is done on the cord at a greater rate than gravity does work on him.'},
    wrong: {2:'At the lowest point he is momentarily at rest, so his kinetic energy is zero. It is greatest at the end of stage 2, when his acceleration is zero.'},
    rb: 1, r: 1, rwhy: 'Four indicative points allow at most 1 linkage mark (mark scheme table), so it gets that 1. The wrong statement in sentence 3 earns nothing, but it doesn’t cost a mark. The question says “in terms of work done”: stages 2 and 3 never say what work is done on the cord.'
  },
  prompts: [['Stage 1','How does the kinetic energy change in free fall, and what does work on him?'],['Stage 2','How does the kinetic energy change once the cord starts to stretch, and where is some of the work now going?'],['Stage 3','Why does the kinetic energy decrease? Compare the rates at which work is done.']]
});

defQ('ial-WPH11-jun-2021_q15', {
  shape: 'Three chains: accelerating (Newton’s third law), using fuel (mass → acceleration → force on the seat), and shut-down',
  text: `A large spacecraft is made up of several stages. Each stage consists of a rocket motor and a fuel tank. Once a stage has used all its fuel, the rocket motor in that stage shuts down. The stage then disconnects from the spacecraft and falls back to Earth.
[img:rocketstages]
As the rocket is rising due to the upward force of the first stage, an astronaut feels himself pushed further and further back, compressing the back of his seat.
When the first stage shuts down, the astronaut is suddenly projected forwards by the seat. The astronaut is held in place by a safety strap.
Explain the effects experienced by the astronaut. You may assume that the force provided by the first stage rocket motor is constant until the moment it shuts down.`,
  decode: [
    [1,'How the astronaut’s acceleration compares with the spacecraft’s','He accelerates at the same rate as the spacecraft.'],
    [1,'Why the seat is compressed','The seat pushes him forwards, so by Newton’s third law he pushes back on the seat.'],
    [1,'What happens to the mass of the spacecraft','It decreases as the fuel is used up.'],
    [1,'Why he is pushed back further and further','With a constant force and a smaller mass, the acceleration increases, so the force between him and the seat increases.'],
    [1,'Why he is projected forwards at shut-down','The force from the motor becomes zero, so the compressed seat pushes him forwards until the strap stops him.'],
    [0,'Calculating the acceleration of the spacecraft','No values are given. The question asks you to explain the effects.'],
    [0,'How the rocket engine produces its thrust','The force is given as constant. The marks are for its effects on the astronaut.'],
    [0,'Why the empty stage falls back to Earth','Not about the astronaut.']
  ],
  ok: [
    ['r1','While the spacecraft accelerates, the astronaut accelerates at the same rate.','IP1'],
    ['r2','The seat applies a forward force on the astronaut, so by Newton’s third law the astronaut applies an equal and opposite force on the seat, which compresses it.','IP2'],
    ['r3','As the fuel is used up, the mass of the spacecraft decreases.','IP3'],
    ['r4','The force from the rocket motor is constant, so the acceleration increases (F = ma).','IP4'],
    ['r5','So the force between the seat and the astronaut increases, compressing the seat further.','IP5'],
    ['r6','When the motor shuts down the force becomes zero, so the seat decompresses and pushes the astronaut forwards, and the strap then decelerates him.','IP6']
  ],
  wrong: [
    ['x1','The astronaut is pushed back because a backward force acts on him.','Wrong: there is no backward force on the astronaut. The seat pushes him forwards; by Newton’s third law he pushes backwards on the seat.',['backwards? force (acts|acting|is acting|pushes) on (him|the astronaut)','force (pushes|pushing) (him|the astronaut) back']],
    ['x2','As the fuel is used up, the thrust increases.','Wrong: the force from the motor is constant (the question says so). The acceleration increases because the mass decreases.',['(thrust|force (of|from) the (rocket|motor|engine)( motor)?) (increases|gets bigger|grows|is increasing)']],
    ['x3','When the motor shuts down, the spacecraft stops moving.','Wrong: the spacecraft keeps moving upwards. It just stops accelerating upwards.',['(spacecraft|rocket)[^.;]*(stops moving|comes to (a )?(stop|rest)|stops instantly)']]
  ],
  irr: [
    ['i1','Each stage falls back to Earth after it disconnects.','True (the question says so), but it explains nothing about the astronaut.']
  ],
  chains: [['Accelerating','r1|r2'],['Using fuel','r3|r4|r5'],['Shut-down','r6']],
  concl: null,
  gaps: [
    ['r2','Missing link: why is the seat compressed?', [['names Newton’s third law',N3W.concat(['equal and opposite'])],['the astronaut pushes on the seat',['on the seat']]]],
    ['r4','Missing link: what does the smaller mass do?', [['names the acceleration',['acceleration']],['says it increases',['increase','greater','larger']]]]
  ],
  ms: [
    ['IP1','when the spacecraft is accelerating the astronaut accelerates at the same rate', [[['accelerat'],['same rate','same acceleration','same as the','along with','together with','with the spacecraft','with the rocket']]]],
    ['IP2','the seat applies a forward force to the astronaut so (by N3) the astronaut applies a backward / opposite force to the seat (which compresses the seat)', [[N3W,['seat']],[['seat pushes','seat applies','force from the seat','force of the seat','seat exerts'],['pushes back','backward force','backwards force','opposite force','force on the seat','pushes on the seat','pushes the seat','equal and opposite']]]],
    ['IP3','as the fuel is used up, the mass of the spacecraft decreases', [[['mass'],['decrease','reduc','less','smaller','falls','lower','goes down','gets smaller']],[['fuel'],['lighter','loses mass','less mass']]]],
    ['IP4','(as the mass decreases) the acceleration increases', [[['acceleration'],['increas','greater','larger','bigger','rises','higher']]]],
    ['IP5','the force between the seat and the astronaut increases, further compressing the seat', [[['force'],['seat'],['increas','greater','larger','bigger']],[['seat'],['more compress','compressed more','compresses more','further compress','compresses further','compressed further','compressing the seat further']]]],
    ['IP6','the seat decompresses (pushing the astronaut forwards) when the force from the motor becomes zero / the force from the safety strap decelerates the astronaut', [[['seat'],['decompress','expand','springs back','uncompress','pushes him forward','pushes the astronaut forward','pushes forward']],[['strap','harness','belt'],['decelerat','slows','stops him','force']]]]
  ],
  ex: {
    s: ['The astronaut accelerates with the spacecraft.',
        'As fuel is burned the mass gets smaller, so the acceleration gets bigger.',
        'He is pushed back into the seat because a backward force acts on him.',
        'When the motor stops, the seat springs back and pushes him forwards.',
        'The strap holds him in place.'],
    credit: {IP1:[0], IP3:[1], IP4:[1], IP6:[3]},
    missing: {IP2:'Never uses Newton’s third law: the seat pushes him forwards, so he pushes back on the seat with an equal and opposite force, compressing it.', IP5:'Never links the bigger acceleration to the seat: the force between the seat and the astronaut increases, so the seat is compressed further.'},
    wrong: {2:'There is no backward force on the astronaut. The seat pushes him forwards, and by Newton’s third law he pushes backwards on the seat.'},
    rb: 1, r: 1, rwhy: 'Four indicative points allow at most 1 linkage mark (mark scheme table), so it gets that 1. The wrong statement in sentence 3 earns nothing, but it doesn’t cost a mark. The chain from mass to acceleration never reaches the seat, which is the effect the question asks about.'
  },
  prompts: [['The seat','The spacecraft accelerates. What force does the seat exert on him, and what does Newton’s third law say?'],['Using fuel','What happens to the mass and the acceleration as the fuel is used, and so to the force on the seat?'],['Shut-down','What happens when the force from the motor becomes zero?']]
});

defQ('ial-WPH11-oct-2021_q15', {
  shape: 'Two chains: why the floor pushes forwards (Newton’s third law), then how the force and acceleration change',
  text: `A toy car contains a spring. Pulling the car backwards along the floor compresses the spring. Energy is stored in the compressed spring.
The car is released and the spring returns to its original state. There is a forward force on the car from the floor and the car moves forwards.
Explain why the floor exerts a forward force on the car and how this force affects the motion of the car as the spring returns to its original state.`,
  decode: [
    [1,'What the wheels do to the floor','The wheels push backwards on the floor (friction).'],
    [1,'Why the floor pushes forwards on the car','Newton’s third law: an equal and opposite force on the car.'],
    [1,'What happens to the compression of the spring as the car moves','It decreases.'],
    [1,'How the force depends on the compression','The force is proportional to the compression (Hooke’s law).'],
    [1,'How the acceleration depends on the force, and what happens to it','Acceleration is proportional to the resultant force (F = ma), so it decreases to zero.'],
    [0,'Calculating the energy stored in the spring','No values are given. The question asks about the force and the motion.'],
    [0,'How the energy is transferred to kinetic energy','True, but the question asks about the forces, not the energy.'],
    [0,'Air resistance on the car','Not part of the mark scheme’s explanation.']
  ],
  ok: [
    ['c1','As the spring returns to its original state, the wheels push backwards on the floor (friction).','IP1'],
    ['c2','By Newton’s third law, the floor pushes forwards on the car with an equal and opposite force.','IP2'],
    ['c3','As the car moves forwards, the compression of the spring decreases.','IP3'],
    ['c4','The force is proportional to the compression of the spring (Hooke’s law), so the force decreases.','IP4'],
    ['c5','By Newton’s second law (F = ma), the acceleration is proportional to the resultant force.','IP5'],
    ['c6','So the acceleration decreases, and it is zero once the spring has returned to its original state.','IP6']
  ],
  wrong: [
    ['x1','The energy stored in the spring is the force that pushes the car forwards.','Wrong: energy is not a force. The forward force on the car comes from the floor, by Newton’s third law.',['energy[^.;]*is (the|a) force','force of (the )?energy']],
    ['x2','As the spring returns to its original state, the car slows down.','Wrong: the resultant force is still forwards, so the car keeps speeding up. It is the acceleration that decreases.',['(spring (returns|extends|uncompresses|expands)|as the spring)[^.;]*(slows down|decelerates|velocity decreases|speed decreases)']],
    ['x3','The floor pushes the car forwards because the car pushes the floor forwards.','Wrong: the wheels push the floor backwards. By Newton’s third law, the floor pushes the car forwards.',['(car|wheels?) (push|pushes|pushed) (on )?the floor forwards?','forwards? (force )?on the floor']]
  ],
  irr: [
    ['i1','The car’s kinetic energy comes from the elastic potential energy stored in the spring.','True, but the question asks about the force from the floor and the motion, not the energy.']
  ],
  chains: [['Why the floor pushes forwards','c1|c2'],['How the motion changes','c3|c4|c5|c6']],
  concl: null,
  gaps: [
    ['c2','Missing link: why does the floor push forwards on the car?', [['names Newton’s third law',N3W.concat(['equal and opposite'])],['the floor on the car',['floor']]]],
    ['c4','Missing link: why does the force decrease as the spring extends?', [['force proportional to compression (Hooke’s law)',['proportional','hooke']],['names the compression',['compress','hooke']]]]
  ],
  ms: [
    ['IP1','there is a (backward) force / friction on the floor from the wheels / car', [[['wheel','car','tyre','tire'],['push','force','friction'],['backward','back on the floor','on the floor','against the floor']]]],
    ['IP2','Newton’s third law implies a forward / opposite force from the floor', [[N3W,['floor','ground']],[['equal and opposite','opposite'],['floor','ground'],['forward']]]],
    ['IP3','the compression / deformation of the spring reduces (as the car moves forward)', [[['spring'],['compression','compressed','squash','deformation'],['reduc','decrease','less','smaller','falls','goes down','lower']]]],
    ['IP4','(resultant) force is proportional to the compression / deformation of the spring / reference to Hooke’s law', [[['hooke']],[['force'],['proportional'],['compression','extension','deformation','compressed']]]],
    ['IP5','acceleration is proportional to resultant force / reference to F = ma', [[['f = ma','f=ma','newton\'s second law','newtons second law','2nd law','second law']],[['acceleration is proportional','acceleration is directly proportional','acceleration proportional','a is proportional','a ∝ f','acceleration ∝','proportional to the acceleration']]]],
    ['IP6','acceleration reduces (as the distance travelled increases) / acceleration is zero once the spring has returned to its original state', [[['acceleration'],['reduc','decrease','less','smaller','falls','zero','goes down']]]]
  ],
  ex: {
    s: ['The wheels push back on the floor.',
        'The floor pushes forward on the car, as the forces are an action and reaction pair.',
        'As the spring returns to its original length, the car slows down.',
        'The force from the spring gets smaller because the force is proportional to the compression.',
        'So the acceleration decreases.'],
    credit: {IP1:[0], IP3:[3], IP4:[3], IP6:[4]},
    missing: {IP2:'Never names Newton’s third law for the forward force: the floor pushes forwards on the car with an equal and opposite force.', IP5:'Never links the force to the acceleration: by Newton’s second law (F = ma), the acceleration is proportional to the resultant force.'},
    wrong: {2:'The car doesn’t slow down while the spring is extending: the resultant force is still forwards, so it keeps speeding up with a decreasing acceleration.'},
    rb: 1, r: 1, rwhy: 'Four indicative points allow at most 1 linkage mark (mark scheme table), so it gets that 1. The wrong statement in sentence 3 earns nothing, but it doesn’t cost a mark. The step from force to acceleration (F = ma) is missing, so the second chain is broken.'
  },
  prompts: [['The floor','What do the wheels do to the floor, and what does Newton’s third law say?'],['The spring','What happens to the compression of the spring, and so to the force?'],['The motion','How does the acceleration depend on the force, and what happens to it?']]
});

defQ('a2-9PH0-03-jun-2017_q5', {
  shape: 'Two chains: forces in pairs (what a third law pair is) and “equal forces” (no acceleration, not at rest)',
  text: `The following extract comes from a section on forces, on a website written for children.
“Forces act in pairs. The lift force on a plane pushing it up into the sky is paired with gravity, which pulls the plane back towards the centre of the Earth. If both forces in the pair are equal, the plane will stay at rest in the same place.”
Criticise this extract.`,
  decode: [
    [1,'What makes two forces a Newton’s third law pair','They are the same type of force and act on different bodies.'],
    [1,'Whether lift and gravity are a third law pair','No: they are different types and both act on the plane.'],
    [1,'What the lift and the gravitational force should be paired with','The plane pushing on the air, and the plane pulling on the Earth.'],
    [1,'What equal vertical forces mean for the plane','No resultant force, so no vertical acceleration: it could be moving at a constant velocity.'],
    [1,'Whether a flying plane can stay in the same place','It must move horizontally to fly.'],
    [0,'How the shape of the wing produces lift','Not part of the criticism: the marks are for the physics of the pairs and the motion.'],
    [0,'Calculating the lift on a plane','No values are given.'],
    [0,'Whether the website is good for children','The criticism is of the physics, not the style.']
  ],
  ok: [
    ['p1','Newton’s third law pairs must be the same type of force and act on different bodies.','IP1'],
    ['p2','Lift and gravity are not a third law pair: they are different types of force acting on the same body (the plane).','IP2'],
    ['p3','The lift on the plane should be paired with the push of the plane on the air, and the gravitational force of the Earth on the plane with the gravitational force of the plane on the Earth.','IP3'],
    ['q1','If the vertical forces are equal, the resultant force is zero, so the plane has no vertical acceleration.','IP4'],
    ['q2','So the plane could be at rest or moving with a constant velocity vertically.','IP5'],
    ['q3','A plane must have a horizontal velocity to fly, so it cannot stay in the same place.','IP6']
  ],
  wrong: [
    ['x1','Lift and gravity are a third law pair because they are equal and opposite.','Wrong: equal and opposite forces on the same body are balanced forces, not a third law pair. A third law pair acts on two different bodies.',['(lift|weight|gravity)[^.;]*(are|form|is) a (newton.s )?(third|3rd) law pair']],
    ['x2','If the lift equals the weight, the plane must be stationary.','Wrong: balanced forces mean no acceleration. The plane could be moving at a constant velocity.',['(equal|balanced)[^.;]*must (be|stay) (stationary|at rest)']]
  ],
  irr: [
    ['i1','Lift is produced by the shape of the wings.','True, but it doesn’t criticise the extract.']
  ],
  chains: [['Forces in pairs','p1|p2|p3'],['Equal forces','q1|q2|q3']],
  concl: null,
  gaps: [
    ['p2','Missing link: why are lift and gravity not a third law pair?', [['says they are not a pair',['not','aren']],['gives a reason: same body or different types',['same body','same object','different type','types','both act on','the plane']]]],
    ['q2','Missing link: what can the plane be doing if there is no vertical acceleration?', [['constant velocity',['constant velocity','uniform velocity','constant speed','steady']]]]
  ],
  ms: [
    ['IP1','Newton’s third law pair of forces must be of the same type / must act on different bodies', [[['same type','same kind','same nature','type of force'],['pair','third law','n3','3rd']],[['different bodies','different objects','two different','act on different','on different']]]],
    ['IP2','the two forces mentioned are not a third law pair / gravity is not a good description of the force', [[['not','aren\'t','isn\'t'],['pair']],[['gravity'],['not a good','vague','misleading','should be called','weight','gravitational force']]]],
    ['IP3','the lift on the plane should be paired with the push of the plane on the air / the gravitational force of the Earth on the plane with the gravitational force of the plane on the Earth', [[['plane on the air','plane on air','plane pushes down on the air','plane pushes on the air','pushes the air down','pushes air down','plane on the earth','plane on earth','plane pulls the earth','pulls the earth up','plane pulls earth']]]],
    ['IP4','if the vertical resultant force is zero the plane will not accelerate vertically', [[['resultant','net','balanced','equal'],['no acceleration','not accelerat','does not accelerate','zero acceleration','won\'t accelerate','will not accelerate','acceleration is zero','no vertical acceleration']]]],
    ['IP5','so the plane could be at rest or moving with uniform velocity in the vertical direction', [[['constant velocity','uniform velocity','constant speed','steady speed','uniform speed','moving at a constant','steady velocity']]]],
    ['IP6','there must be some horizontal motion, so the plane can’t be in the same place', [[['horizontal','forward'],['motion','moving','move','velocity','thrust','fly','flying']],[['same place','one place','hover'],['cannot','can\'t','not','impossible','would fall']]]]
  ],
  ex: {
    s: ['The extract is wrong because third law pairs act on different objects.',
        'Lift and gravity act on the same object, so they are not a third law pair.',
        'If the lift equals the weight, the plane must be stationary.',
        'Equal forces mean there is no resultant force, so there is no acceleration.',
        'The plane could be moving at a constant velocity.'],
    credit: {IP1:[0], IP2:[1], IP4:[3], IP5:[4]},
    missing: {IP3:'Never says what the forces should be paired with: the lift with the push of the plane on the air, the Earth’s pull on the plane with the plane’s pull on the Earth.', IP6:'Never points out that a plane must be moving horizontally to fly, so it can’t stay in the same place.'},
    wrong: {2:'Balanced forces mean no acceleration, not no motion: the plane could be moving at a constant velocity (as sentence 5 says).'},
    rb: 1, r: 1, rwhy: 'Four indicative points allow at most 1 linkage mark (mark scheme table), so it gets that 1. The wrong statement in sentence 3 earns nothing, but it doesn’t cost a mark, even though sentence 5 contradicts it. Saying what the correct pairs are would complete the first chain.'
  },
  prompts: [['Third law pairs','What must be true of a Newton’s third law pair? Are lift and gravity one?'],['The correct pairs','What should the lift and the gravitational force on the plane each be paired with?'],['Equal forces','If the vertical forces are equal, what can the plane be doing? Can it stay in the same place?']]
});

defQ('a2-9PH0-03-jun-2019_q12~b', {
  shape: 'Two chains: drop height (valid, and why) and sphere size (not supported), then what is needed',
  text: `Impact craters are formed when meteorites strike the surface of a planet. A student dropped spheres of modelling clay into a tray of sand and measured the diameter of each crater.
He dropped spheres of different diameters from different heights. His results are shown in the table.
| Drop height / m | Sphere diameter / cm | Crater diameter / cm
| 0.30 | 2.0 | 3.6
| 0.30 | 4.0 | 7.0
| 0.30 | 6.0 | 6.8
| 0.60 | 2.0 | 4.8
| 0.60 | 4.0 | 7.5
| 0.60 | 6.0 | 7.3
| 0.90 | 2.0 | 5.6
| 0.90 | 4.0 | 8.0
| 0.90 | 6.0 | 8.3
The student wrote the following conclusion:
“The greater the drop height, the greater the diameter of the crater formed when a sphere hits the sand. This is because the impact velocity increases as the drop height is increased. As the speed of the sphere increases the diameter of the crater formed also increases. Also, the bigger the sphere the bigger the crater.”
Assess the validity of the student’s conclusion.`,
  decode: [
    [1,'Whether the table supports “greater drop height, bigger crater”','Yes: for each sphere, the crater diameter increases with drop height.'],
    [1,'Why a greater drop height gives a greater impact velocity','More gravitational potential energy is transferred to kinetic energy (or it accelerates for longer).'],
    [1,'Whether the table supports “the bigger the sphere the bigger the crater”','Not always: from 4.0 cm to 6.0 cm the crater diameter hardly changes.'],
    [1,'What the student needs to reach a firmer conclusion','More data.'],
    [0,'Calculating the impact velocity for each drop height','The question asks you to assess the conclusion, not to calculate.'],
    [0,'How the vernier calipers are read','Not part of the conclusion.'],
    [0,'Real meteorite craters on the Moon','The assessment is of this data.'],
    [0,'Plotting a graph of crater diameter against sphere diameter','Not needed: the table shows the pattern.']
  ],
  ok: [
    ['h1','The table shows that increasing the drop height does increase the crater diameter, so this part is valid.','IP1'],
    ['h2','Increasing the drop height increases the impact velocity, and so the kinetic energy.','IP2'],
    ['h3','This is because more gravitational potential energy is transferred to kinetic energy.','IP3'],
    ['s1','The table does not show that a bigger sphere always makes a bigger crater.','IP4'],
    ['s2','From 2.0 cm to 4.0 cm the crater diameter increases, but from 4.0 cm to 6.0 cm the sphere diameter has little effect.','IP5'],
    ['s3','More data is needed before a firm conclusion can be drawn about the sphere size.','IP6']
  ],
  wrong: [
    ['x1','A bigger sphere always makes a bigger crater, so the conclusion is completely valid.','Wrong: from 4.0 cm to 6.0 cm the crater diameter stays about the same (and falls at 0.30 m and 0.60 m).',['bigger sphere[^.;]*always[^.;]*bigger crater','completely valid','(whole|entire|full) conclusion is (valid|correct)']],
    ['x2','Increasing the drop height increases the mass of the sphere, so the crater is bigger.','Wrong: the mass of a sphere doesn’t depend on the height it is dropped from. A greater height gives a greater impact speed.',['height[^.;]*increases? the mass']],
    ['x3','The bigger spheres hit the sand faster, so they make bigger craters.','Wrong: spheres dropped from the same height hit the sand at the same speed (air resistance is negligible).',['(bigger|larger|heavier) spheres?[^.;]*(faster|greater speed|higher speed|greater velocity|higher velocity)','heavier objects fall faster']]
  ],
  irr: [
    ['i1','Vernier calipers can measure to 0.1 mm.','True, but the resolution of the instrument doesn’t test whether the conclusion is valid.']
  ],
  chains: [['Drop height','h1|h2|h3'],['Sphere size','s1|s2|s3']],
  concl: null,
  gaps: [
    ['h3','Missing link: why does a greater drop height give a greater impact speed?', [['energy transfer (or a longer time accelerating)',['potential','gpe','accelerat','2gh','2as']],['to kinetic energy',['kinetic','speed','velocity','accelerat','2gh','2as']]]],
    ['s2','Missing link: what does the table actually show for the sphere size?', [['the larger spheres (4.0 to 6.0 cm)',['4.0','6.0','4 cm','6 cm','larger spheres','bigger spheres']],['little or no effect',['little','no effect','same','hardly','inconsistent','not much']]]]
  ],
  ms: [
    ['IP1','the table shows that increasing the drop height does increase the crater diameter', [[['height'],['crater'],['increase','greater','larger','bigger'],['table','data','results','shows','valid','correct','true','support','agree']]]],
    ['IP2','increasing the drop height increases the impact velocity / Eₖ', [[['height'],['velocity','speed','kinetic','k.e',' ke '],['increase','greater','larger','bigger','higher','faster']]]],
    ['IP3','because there is a greater acceleration time / a greater transfer of GPE to KE (or an appropriate equation)', [[['potential','gpe','mgh','mgΔh'],['kinetic','k.e',' ke ','speed','velocity']],[['accelerat'],['longer','more time','greater time','for longer']],[['2gh','2as','v² = u²','v2 = u2','v^2','suvat']]]],
    ['IP4','the table does not show that increasing the sphere diameter (always) increases the crater diameter', [[['sphere'],['not always','not true','doesn\'t always','does not always','not valid','isn\'t valid','not supported','not correct','incorrect','invalid','not shown','not show','doesn\'t show']]]],
    ['IP5','for smaller spheres (2 to 4 cm) increasing sphere diameter increases crater diameter / for bigger spheres (4 to 6 cm) it has little (no, inconsistent) effect', [[['4 cm to 6','4.0 cm to 6','4.0 to 6.0','4 to 6','6.0 cm','6 cm','bigger spheres','larger spheres','largest sphere','biggest sphere'],['little effect','no effect','inconsistent','hardly','not much','very little','decrease','slightly','barely','no clear','similar','about the same','stays the same']],[['6.0 cm','6 cm','6.0cm','6cm'],['smaller crater','smaller','less','same','similar','decrease']]]],
    ['IP6','more data is needed for firmer conclusions', [[['more data','more results','more readings','more values','further data','more measurements','repeat','more sphere','more diameters','more heights','wider range','larger range','more tests','more experiments','more trials']]]]
  ],
  ex: {
    s: ['The table shows that the higher the drop height, the bigger the crater.',
        'This is because a greater drop height means a greater impact speed.',
        'The bigger spheres also hit the sand faster.',
        'But for spheres from 4.0 cm to 6.0 cm the crater stays about the same.',
        'So the student needs more data.'],
    credit: {IP1:[0], IP2:[1], IP5:[3], IP6:[4]},
    missing: {IP3:'Never explains why the impact speed is greater: more gravitational potential energy is transferred to kinetic energy (or the sphere accelerates for longer).', IP4:'Never states plainly that the table does not support “the bigger the sphere the bigger the crater”, which is the judgement the question asks for.'},
    wrong: {2:'From the same height, all the spheres hit the sand at the same speed (air resistance is negligible). Size doesn’t change the impact speed.'},
    rb: 1, r: 1, rwhy: 'Four indicative points allow at most 1 linkage mark (mark scheme table), so it gets that 1. The wrong statement in sentence 3 earns nothing, but it doesn’t cost a mark. The answer never gives a clear verdict on the last part of the conclusion.'
  },
  prompts: [['Drop height','Does the table support the first part? Why does a greater drop height give a greater impact speed?'],['Sphere size','Does the table support “the bigger the sphere the bigger the crater”? Look at 4.0 cm and 6.0 cm.'],['Verdict','What would the student need to reach a firmer conclusion?']]
});

defQ('as-8PH0-01-jun-2016_q10~b', {
  shape: 'Two chains: the forces on the rope (tension, Newton’s third law), then why Team A loses (friction → resultant force → acceleration)',
  text: `In a game of tug-of-war two teams of children pull on opposite ends of a rope. The team that pulls the other team over a marker wins the game.
[img:tugofwar]
Team B wins by pulling Team A over the marker.
By considering the forces on the children and on the rope explain, in terms of Newton’s laws, the process by which Team A loses the game.`,
  decode: [
    [1,'The force in the rope','The rope is under tension.'],
    [1,'How Newton’s third law applies to Team A and the rope','Team A pulls on the rope, so the rope pulls on Team A with an equal and opposite force.'],
    [1,'How the force of the rope on Team A compares with the friction on Team A','It becomes greater.'],
    [1,'What this does to Team A (Newton’s first or second law)','There is a resultant force on Team A, so Team A accelerates towards Team B.'],
    [1,'Why Team B wins','The friction between Team B and the ground is greater than for Team A.'],
    [0,'The labels on the free-body diagram','That was part (a).'],
    [0,'Which team has the heavier children','Not given, and not needed.'],
    [0,'Calculating the tension in the rope','No values are given.']
  ],
  ok: [
    ['t1','The rope is under tension: each team pulls on it.','IP1'],
    ['t2','Team A pulls on the rope, so by Newton’s third law the rope pulls on Team A with an equal and opposite force.','IP2'],
    ['t6','The frictional force between Team B and the ground is greater than the frictional force on Team A.','IP6'],
    ['t3','So the force of the rope on Team A becomes greater than the frictional force from the ground on Team A.','IP3'],
    ['t4','So there is a resultant force on Team A towards Team B.','IP4'],
    ['t5','By Newton’s second law, Team A accelerates towards the marker.','IP5']
  ],
  wrong: [
    ['x1','Team B pulls harder, so the tension is greater at Team B’s end of the rope.','Wrong: the tension is the same all along a light rope. The difference is in the friction between each team and the ground.',['tension[^.;]*(greater|larger|bigger|higher) (at|on) (team b|b.s end|one end)','tension[^.;]*different at']],
    ['x2','Team A moves because the force of the rope on Team A is greater than the force of Team A on the rope.','Wrong: a Newton’s third law pair is always equal. Team A moves because the force of the rope on Team A is greater than the friction on Team A.',['force of the rope on (team )?a[^.;]*(greater|larger|bigger) than[^.;]*force of (team )?a on the rope','(third law|n3)[^.;]*(not equal|unequal)'],{neg:false}]
  ],
  irr: [
    ['i1','The marker is in the middle at the start of the game.','True, but it doesn’t explain how Team A loses.']
  ],
  chains: [['Forces on the rope','t1|t2'],['Team A loses','t6|t3|t4|t5']],
  concl: null,
  gaps: [
    ['t2','Missing link: how does the rope pull on Team A?', [['names Newton’s third law',N3W.concat(['equal and opposite'])],['the rope on Team A',['rope']]]],
    ['t3','Missing link: which two forces on Team A are compared?', [['the force of the rope (tension)',['rope','tension']],['the friction on Team A',['friction','grip']]]]
  ],
  ms: [
    ['IP1','the idea that the rope is under tension', [[['tension','taut']]]],
    ['IP2','Team A exerts a force on the rope and due to N3 the rope exerts a force on Team A', [[N3W,['rope']],[['rope'],['equal and opposite','opposite force','pulls back on','pulls on team a']]]],
    ['IP3','force of the rope on Team A > frictional force for Team A', [[['rope','tension'],['friction','grip'],['greater','larger','bigger','more than','exceed']]]],
    ['IP4','Team A now has a resultant / unbalanced force (towards B)', [[['resultant','unbalanced','net force']]]],
    ['IP5','Team A accelerates (towards B) due to N1 / N2', [[['accelerat']]]],
    ['IP6','the frictional force between Team B and the ground is larger / Team B applies a greater force (on the rope) than Team A (both teams referred to)', [[['team b'],['friction','grip','pull','force'],['greater','larger','bigger','more','stronger'],['team a']]]]
  ],
  ex: {
    s: ['The rope is under tension.',
        'Team B grips the ground better, so Team B has more friction than Team A.',
        'So the tension is greater at Team B’s end of the rope.',
        'The forces on Team A are unbalanced.',
        'So Team A starts to move towards the marker.'],
    credit: {IP1:[0], IP6:[1], IP4:[3]},
    missing: {IP2:'Never uses Newton’s third law: Team A pulls on the rope, so the rope pulls on Team A with an equal and opposite force.', IP3:'Never compares the two forces on Team A: the force of the rope on Team A becomes greater than the friction on Team A.', IP5:'Says Team A “starts to move” but not that it accelerates (Newton’s first or second law), which is the word that scores.'},
    wrong: {2:'The tension is the same all along the rope. The difference between the teams is the friction from the ground.'},
    rb: 1, r: 1, rwhy: 'Three indicative points allow at most 1 linkage mark (mark scheme table), so it gets that 1. The wrong statement in sentence 3 earns nothing, but it doesn’t cost a mark. The question asks for Newton’s laws, and none is used.'
  },
  prompts: [['The rope','What is the force in the rope, and how does Newton’s third law link Team A and the rope?'],['Team A','Which two horizontal forces act on Team A, and which is bigger?'],['The result','What does the resultant force do to Team A, and why does Team B win?']]
});

defQ('as-8PH0-01-jun-2018_q14~c', {
  shape: 'Three chains: accelerating (drag → smaller acceleration), rocket and fuel (more thrust, less mass), and slowing down',
  text: `A supersonic car called the Bloodhound has been developed to break the world land speed record. The developers used computer modelling to produce a velocity–time graph for the predicted motion of the car on a straight track.
[img:bloodhound]
The car has two engines: a jet engine providing a thrust of 89 kN and a rocket engine providing a thrust of 120 kN. The jet engine runs throughout the car’s acceleration stage. The rocket engine runs for only part of that stage.
Discuss, with reference to the graph, the factors that would have been used to predict the motion of the car over the 120 s.`,
  decode: [
    [1,'How the drag changes as the car speeds up','The drag force is greater at greater speed.'],
    [1,'What that does to the gradient of the graph','The resultant force and the acceleration decrease.'],
    [1,'What happens when the rocket engine starts','The thrust, and so the resultant force, increases.'],
    [1,'What happens to the mass of the car, and its effect','The mass decreases as fuel is used, which increases the acceleration for a given force.'],
    [1,'Why the car slows down after the peak, and how','Braking gives a deceleration, which decreases as the drag gets smaller at lower speeds.'],
    [0,'Calculating the distance travelled from the area under the graph','That was part (a). Here the question asks for the factors.'],
    [0,'The world land speed record of 1997','Background only.'],
    [0,'How a jet engine works','The factors are the forces and the mass, not the engine design.']
  ],
  ok: [
    ['b1','As the speed increases, the drag force on the car increases.','IP1'],
    ['b2','So the resultant force decreases, and the acceleration decreases (the gradient of the graph gets smaller).','IP2'],
    ['b3','When the rocket engine is started, the thrust increases, so the resultant force increases.','IP3'],
    ['b4','The mass of the car decreases as fuel is used up.','IP4'],
    ['b5','So the acceleration increases for the same resultant force.','IP5'],
    ['b6','When the brakes are applied there is a deceleration, which decreases as the speed falls because the drag is smaller at lower speeds.','IP6']
  ],
  wrong: [
    ['x1','After 55 s there are no forces on the car, so it slows down.','Wrong: the car slows down because there is a resultant force backwards (drag and braking). With no forces it would keep moving at a constant velocity.',['no forces?( are)?( acting)?( on (it|the car))?[^.;]*(slows?|decelerat)'],{neg:false}],
    ['x2','The drag force decreases as the car speeds up.','Wrong: the drag force increases with speed. That is why the acceleration decreases.',['(drag|air resistance)[^.;]*(decreases|gets smaller|reduces)[^.;]*(speeds? up|faster|speed increases)']]
  ],
  irr: [
    ['i1','The world land speed record was 341 m s⁻¹.','True, but it is not a factor used to predict the motion.']
  ],
  chains: [['Accelerating','b1|b2'],['Rocket and fuel','b3 b4|b5'],['Slowing down','b6']],
  concl: null,
  gaps: [
    ['b2','Missing link: what does the increasing drag do to the graph?', [['resultant force or acceleration',['resultant','acceleration','gradient']],['decreases',['decrease','smaller','less']]]],
    ['b5','Missing link: what does the falling mass do?', [['names the acceleration',['acceleration']],['says it increases',['increase','greater','larger']]]]
  ],
  ms: [
    ['IP1','at greater speed, the drag force is greater', [[['drag','air resistance'],['greater','increase','larger','bigger','more'],['speed','velocity','faster']]]],
    ['IP2','resultant force decreases / acceleration decreases', [[['acceleration decrease','acceleration is decreasing','acceleration falls','acceleration gets smaller','acceleration reduces','acceleration is reduced','smaller acceleration','lower acceleration','less acceleration','decreasing acceleration','resultant force decrease','resultant force is smaller','resultant force gets smaller','resultant force reduces','smaller resultant force','net force decrease','smaller net force','resultant force falls','gradient decrease','gradient gets smaller','less steep','gradient is less']]]],
    ['IP3','when the rocket is started the (resultant) force / thrust increases', [[['rocket'],['thrust','force'],['increase','greater','larger','more','extra','bigger','adds']]]],
    ['IP4','the mass / weight of the car decreases as fuel is used up', [[['mass','weight','lighter'],['fuel'],['decrease','less','reduc','smaller','lighter','lose','used']]]],
    ['IP5','increasing the acceleration (for a given applied force)', [[['acceleration increases','greater acceleration','larger acceleration','acceleration is greater','higher acceleration','increases the acceleration','increasing the acceleration','acceleration gets bigger','acceleration is larger','accelerates more','accelerate more','more acceleration'],['mass','lighter','fuel','given force','same force','same resultant','same thrust','given resultant']]]],
    ['IP6','when the brakes are applied there is a deceleration / the resultant force is in the opposite direction / the deceleration (due to drag) decreases as the drag is smaller at lower speeds', [[['brake','braking','parachute'],['decelerat','slow','opposite','backward']],[['decelerat'],['decrease','less','smaller','reduc'],['drag','air resistance']]]]
  ],
  ex: {
    s: ['As the car goes faster, the air resistance increases.',
        'This makes the acceleration decrease.',
        'When the rocket starts there is more thrust.',
        'After about 55 s there are no forces on the car, so it slows down.',
        'The car stops at 120 s.'],
    credit: {IP1:[0], IP2:[1], IP3:[2]},
    missing: {IP4:'Never mentions the mass: the mass of the car decreases as the fuel is used up.', IP5:'Never says what the falling mass does: it increases the acceleration for a given resultant force.', IP6:'Never explains the slowing down: braking gives a deceleration, which gets smaller as the drag decreases at lower speeds.'},
    wrong: {3:'The car slows down because there is a backward resultant force (drag and braking). With no forces it would keep moving at a constant velocity.'},
    rb: 1, r: 1, rwhy: 'Three indicative points allow at most 1 linkage mark (mark scheme table), so it gets that 1. The wrong statement in sentence 4 earns nothing, but it doesn’t cost a mark. The rocket point is never linked to what it does to the graph.'
  },
  prompts: [['Speeding up','How does the drag change as the speed increases, and what does that do to the gradient?'],['Rocket and fuel','What changes when the rocket starts, and as the fuel is used up?'],['Slowing down','Why does the car slow down, and why does the gradient get smaller near 120 s?']]
});

defQ('as-8PH0-01-jun-2019_q14~a', {
  shape: 'Four steps: the force on B, Newton’s third law, the effect on A, the effect on B, then momentum',
  text: `Two small identical solid metal spheres, A and B, are suspended by light inextensible threads from a frame.
Sphere A is pulled to one side and released. Sphere A collides with sphere B and stops, and sphere B swings upwards. The time intervals between the photographs below are the same.
[img:cradle]
Using Newton’s laws of motion, explain the motion of the spheres during the collision in terms of the forces acting on them.`,
  decode: [
    [1,'What sphere A does to sphere B on impact','A applies a force to B.'],
    [1,'What Newton’s third law says about the force on A','B applies an equal and opposite force to A.'],
    [1,'What that force does to A (Newton’s second law)','It opposes A’s motion, so A decelerates.'],
    [1,'What the force on B does','It accelerates B.'],
    [1,'Why A stops and B moves off with A’s speed','The forces are equal and act for the same time, so the changes in momentum are the same.'],
    [0,'How high sphere B swings','That is after the collision.'],
    [0,'Calculating the momentum of A','No values are given.'],
    [0,'The tension in the threads','Not part of the collision.']
  ],
  ok: [
    ['n1','When they collide, sphere A exerts a force on sphere B.','IP1'],
    ['n2','By Newton’s third law, sphere B exerts an equal and opposite force on sphere A.','IP2'],
    ['n3','This force on sphere A opposes the motion of sphere A.','IP3'],
    ['n4','So, by Newton’s second law, sphere A decelerates until it stops.','IP4'],
    ['n5','The force on sphere B accelerates sphere B.','IP5'],
    ['n6','The forces are equal and act for the same time, so the change in momentum of each sphere is the same: B gains the momentum A loses.','IP6']
  ],
  wrong: [
    ['x1','Sphere A stops because it has given all of its force to sphere B.','Wrong: an object doesn’t have or pass on a force. A stops because B exerts a force on it; it is momentum (and energy) that is transferred.',['(gives?|given|transfers?|passes?|passed) (all )?(of )?its force','force is (transferred|passed|given)']],
    ['x2','Sphere B exerts a smaller force on A, because A is moving.','Wrong: by Newton’s third law the forces are always equal and opposite, whatever the motion.',['smaller force on (sphere )?a\\b','force on (sphere )?b[^.;]*(greater|larger|bigger) than[^.;]*force on (sphere )?a']],
    ['x3','After the collision, the force from sphere A keeps pushing B upwards.','Wrong: A only exerts a force while they are in contact. After that, B moves on because of its momentum (Newton’s first law), slowed by its weight.',['keeps? pushing (sphere )?b','force from (sphere )?a[^.;]*(keeps|continues|still)']]
  ],
  irr: [
    ['i1','The threads are light and inextensible.','True (the question says so), but it doesn’t explain the collision.']
  ],
  chains: [['The collision','n1|n2'],['Sphere A','n3|n4'],['Sphere B','n5'],['Momentum','n6']],
  concl: null,
  gaps: [
    ['n2','Missing link: what force acts on sphere A?', [['names Newton’s third law',N3W],['equal and opposite',['equal and opposite','opposite']]]],
    ['n4','Missing link: what does that force do to sphere A?', [['A decelerates',['decelerat','slows']],['names Newton’s second law',N2W.concat(['newton'])]]]
  ],
  ms: [
    ['IP1','sphere A applies a force to sphere B (on impact)', [[['force on b','force on sphere b','force to b','force to sphere b','pushes b','pushes sphere b','pushes on b','pushes on sphere b','force onto b','force onto sphere b']]]],
    ['IP2','according to Newton’s third law sphere B will apply an (equal and) opposite force to sphere A', [[N3W],[['equal and opposite','opposite force'],['on a','on sphere a','to a','to sphere a','b pushes','b exerts']]]],
    ['IP3','this force opposes the motion of sphere A', [[['opposes the motion','opposite to the motion','opposite to its motion','against the motion','opposite direction to its motion','backwards on a','slows a','slows sphere a']]]],
    ['IP4','sphere A decelerates, according to N2', [[['decelerat','slows down','negative acceleration']]]],
    ['IP5','the (resultant) force on sphere B accelerates B', [[['b accelerat','sphere b accelerat','accelerates b','accelerates sphere b','b speeds up','accelerate b','accelerating b']]]],
    ['IP6','the forces / impulse acting are equal so the changes in speed / momentum are the same for each sphere', [[['momentum','speed','velocity'],['change'],['same','equal']]]]
  ],
  ex: {
    s: ['Sphere A hits sphere B and pushes sphere B.',
        'Sphere B pushes back on A with an equal force, by Newton’s third law.',
        'A stops because it has given all its force to B.',
        'B accelerates and swings up.',
        'The momentum is transferred from A to B.'],
    credit: {IP1:[0], IP2:[1], IP5:[3]},
    missing: {IP3:'Never says that the force on A opposes A’s motion.', IP4:'Never says that A decelerates (Newton’s second law): this is why A stops.', IP6:'Says momentum is transferred but not why A stops and B takes all of it: equal forces for the same time give equal changes in momentum.'},
    wrong: {2:'An object doesn’t have or pass on a force. A stops because the force from B decelerates it.'},
    rb: 1, r: 1, rwhy: 'Three indicative points allow at most 1 linkage mark (mark scheme table), so it gets that 1. The wrong statement in sentence 3 earns nothing, but it doesn’t cost a mark. What the force from B does to A is missing, so the chain for sphere A never gets going.'
  },
  prompts: [['The collision','What force does A exert, and what does Newton’s third law say about the force on A?'],['Sphere A','What does the force on A do to its motion?'],['Sphere B and momentum','What does the force on B do? Why do the speeds change by the same amount?']]
});

defQ('as-8PH0-01-jun-2022_q14', {
  shape: 'Two chains: the push (Newton’s third law), then the motion of each (Newton’s second law and the masses)',
  text: `A student is travelling forwards at constant speed on a skateboard. The student jumps forward off the skateboard.
Explain how Newton’s laws of motion apply to the student and the skateboard as he jumps forward off the moving skateboard.`,
  decode: [
    [1,'What the student does to the skateboard as he jumps','He applies a (backward) force to it.'],
    [1,'What Newton’s third law says','The skateboard applies a force to the student, equal in size and opposite in direction.'],
    [1,'What Newton’s second law says about the student','He accelerates forwards.'],
    [1,'What Newton’s second law says about the skateboard','It decelerates.'],
    [1,'Which has the larger change in velocity, and why','The skateboard: it has the smaller mass.'],
    [0,'Calculating the student’s momentum','No values are given.'],
    [0,'Friction between the wheels and the ground','The mark scheme is about the forces between the student and the board.'],
    [0,'How high the student jumps','Not asked.']
  ],
  ok: [
    ['k1','As he jumps, the student pushes backwards on the skateboard.','IP1'],
    ['k2','By Newton’s third law, the skateboard pushes forwards on the student.','IP2'],
    ['k3','These two forces are equal in size and opposite in direction.','IP3'],
    ['k4','By Newton’s second law, the student accelerates forwards.','IP4'],
    ['k5','The skateboard decelerates (Newton’s second law).','IP5'],
    ['k6','The skateboard has a smaller mass than the student, so its deceleration is greater than the student’s acceleration.','IP6']
  ],
  wrong: [
    ['x1','The student pushes forwards on the skateboard to jump forwards.','Wrong: to jump forwards he pushes the skateboard backwards. By Newton’s third law the skateboard pushes him forwards.',['pushes (forwards?|ahead) on the (skateboard|board)','pushes the (skateboard|board) forwards?']],
    ['x2','The force on the skateboard is bigger because it is lighter.','Wrong: by Newton’s third law the two forces are equal. Being lighter gives the skateboard a bigger acceleration, not a bigger force.',['force on the (skateboard|board) is (bigger|greater|larger)','(bigger|greater|larger) force on the (skateboard|board)']]
  ],
  irr: [
    ['i1','Before he jumps, the resultant force on the student and skateboard is zero.','True (constant speed), but the question is about the jump.']
  ],
  chains: [['The push','k1|k2 k3'],['The motion','k4 k5|k6']],
  concl: null,
  gaps: [
    ['k2','Missing link: why does the skateboard push on the student?', [['names Newton’s third law',N3W]]],
    ['k6','Missing link: why does the skateboard change velocity more than the student?', [['smaller mass',['smaller mass','less mass','lighter','lower mass']],['bigger acceleration or deceleration',['acceleration','decelerat']]]]
  ],
  ms: [
    ['IP1','the student applies a force to the skateboard', [[['force on the skateboard','force to the skateboard','pushes the skateboard','pushes on the skateboard','pushes back on the skateboard','pushes backwards on the skateboard','pushes the board','pushes on the board','force on the board','force to the board','pushes off']]]],
    ['IP2','by Newton’s third law the skateboard also applies a force to the student', [[N3W,['skateboard','board']],[['reaction','equal and opposite','pair'],['skateboard pushes','board pushes','skateboard exerts','board exerts','skateboard applies','force from the skateboard','force of the skateboard']]]],
    ['IP3','the two forces are equal in size but opposite in direction', [[['equal'],['opposite']]]],
    ['IP4','the student accelerates according to Newton’s second law', [[['student accelerates','he accelerates','student speeds up','he speeds up','accelerates forward','accelerates the student','student will accelerate','he will accelerate']]]],
    ['IP5','the skateboard decelerates according to Newton’s second law', [[['skateboard','board'],['decelerat','slows','slower','velocity decreases','speed decreases','loses speed']]]],
    ['IP6','the skateboard has a higher (magnitude of) acceleration than the student as it has a smaller mass', [[['skateboard','board'],['smaller mass','less mass','lighter','lower mass','mass is smaller','mass is less'],['acceleration','decelerat','change in velocity','change in speed']]]]
  ],
  ex: {
    s: ['The student pushes the skateboard backwards.',
        'The skateboard pushes the student forwards.',
        'The force on the skateboard is bigger because it is lighter.',
        'So the student accelerates forwards.',
        'The skateboard slows down.'],
    credit: {IP1:[0], IP4:[3], IP5:[4]},
    missing: {IP2:'Says the skateboard pushes him forwards but never names Newton’s third law, which is what the question asks for.', IP3:'Never says the two forces are equal in size and opposite in direction.', IP6:'Never compares the motions: the skateboard has the smaller mass, so its deceleration is greater than the student’s acceleration.'},
    wrong: {2:'By Newton’s third law the two forces are equal. Being lighter gives the skateboard a bigger deceleration, not a bigger force.'},
    rb: 1, r: 1, rwhy: 'Three indicative points allow at most 1 linkage mark (mark scheme table), so it gets that 1. The wrong statement in sentence 3 earns nothing, but it doesn’t cost a mark. The question asks how Newton’s laws apply, and none of them is named.'
  },
  prompts: [['The push','What force does the student apply to the skateboard, and what does Newton’s third law say?'],['Accelerations','What does Newton’s second law say about the student and about the skateboard?'],['Masses','Which one has the bigger change in velocity, and why?']]
});

defQ('as-8PH0-01-jun-2025_q13~a', {
  shape: 'Two chains: horizontal (equal spacing → constant velocity → no force) and vertical (changing spacing → acceleration → weight)',
  text: `A textbook has the following statement about the motion of a projectile with negligible air resistance acting on it.
“The only force acting on a projectile is the weight of the projectile. This affects the vertical motion of the projectile but not the horizontal motion.”
A ball was projected up from the ground at an angle. The position of the ball was plotted at equal time intervals, as shown.
[img:projectile]
Explain how the diagram gives evidence to support the statement in the textbook.`,
  decode: [
    [1,'What the horizontal spacing of the dots shows','The ball moves the same horizontal distance in each time interval.'],
    [1,'What that means for the horizontal velocity and the horizontal force','The horizontal velocity is constant, so there is no horizontal force.'],
    [1,'What the vertical spacing of the dots shows','The vertical distance in each time interval changes.'],
    [1,'What that means for the vertical velocity and the vertical force','The vertical velocity changes, so there is a vertical acceleration and a vertical force: the weight.'],
    [0,'Calculating the time of flight','No values are given.'],
    [0,'What happens with air resistance','The statement is about negligible air resistance.'],
    [0,'The energy of the ball at the top','The question asks about the evidence in the diagram.'],
    [0,'The angle the ball was projected at','Not needed for the evidence.']
  ],
  ok: [
    ['j1','On the diagram, the horizontal distance moved in each time interval is the same.','IP1'],
    ['j2','So the horizontal velocity is constant: there is no horizontal acceleration.','IP2'],
    ['j3','So there is no horizontal force on the ball.','IP3'],
    ['j4','The vertical distance moved in each time interval changes.','IP4'],
    ['j5','So the vertical velocity changes: there is a vertical acceleration.','IP5'],
    ['j6','So there is a vertical force on the ball, which is its weight.','IP6']
  ],
  wrong: [
    ['x1','At the top of its path the ball has no forces acting on it.','Wrong: the weight acts on the ball all the time, including at the top. Only its vertical velocity is zero there.',['(top|highest point)[^.;]*no forces?'],{neg:false}],
    ['x2','The horizontal velocity decreases because the ball slows down as it rises.','Wrong: the dots are equally spaced horizontally, so the horizontal velocity is constant. Only the vertical velocity decreases as it rises.',['horizontal (velocity|speed)[^.;]*(decreases|is reduced|gets smaller|slows|increases)']],
    ['x3','The weight slows the horizontal motion of the ball.','Wrong: the weight acts vertically, so it has no effect on the horizontal motion.',['weight[^.;]*(affects?|changes?|slows?) (the )?horizontal']]
  ],
  irr: [
    ['i1','The ball has the most gravitational potential energy at the top of its path.','True, but it isn’t evidence from the diagram for the statement.']
  ],
  chains: [['Horizontal','j1|j2|j3'],['Vertical','j4|j5|j6']],
  concl: null,
  gaps: [
    ['j3','Missing link: what does a constant horizontal velocity tell you about the forces?', [['no force',['no horizontal force','no force','zero']],['horizontally',['horizontal']]]],
    ['j6','Missing link: what does the vertical acceleration tell you about the forces?', [['a vertical force',['force']],['the weight',['weight','vertical','gravit']]]]
  ],
  ms: [
    ['IP1','there is a constant horizontal distance moved in each time interval on the diagram', [[['horizontal'],['distance','spacing','spaced','gap','apart','moves','moved','travels','dots'],['same','constant','equal','equally','evenly','does not change']]]],
    ['IP2','so the horizontal (component of) velocity is constant / horizontal acceleration is zero', [[['horizontal'],['velocity','speed'],['constant','same','does not change','doesn\'t change','unchanged','steady','uniform']],[['horizontal'],['acceleration'],['zero','no ','none']]]],
    ['IP3','and there is no horizontal force on the projectile', [[['no horizontal force','no force horizontally','no force in the horizontal','no horizontal resultant','horizontal force is zero','zero horizontal force','no resultant horizontal','no force acting horizontally','no forces horizontally','no forces in the horizontal','no horizontal forces']]]],
    ['IP4','the vertical distance moved in each equal time interval changes', [[['vertical','height'],['distance','spacing','spaced','gap','apart','moves','moved','travels','dots'],['changes','different','decrease','increase','not the same','not equal','varies','gets smaller','gets larger','closer','further apart']]]],
    ['IP5','so there is a change in vertical (component of) velocity / there is a vertical (component of) acceleration', [[['vertical'],['velocity','speed'],['changes','change','decrease','increase','not constant','varies','slows','speeds up']],[['vertical'],['acceleration','decelerat'],['there is','is a','has a','constant','downward','9.81','non-zero']],[['vertical'],['is decelerating','decelerates','accelerating downwards','accelerates downwards','accelerates down']]]],
    ['IP6','so there is a vertical force on the projectile (which is weight)', [[['vertical force','force vertically','force in the vertical','downward force','vertical resultant','resultant force downwards','force acting downwards','force acts downwards','force downwards','vertical forces']],[['weight'],['acts vertically','acting vertically','acts downwards','acting downwards','vertical direction']]]]
  ],
  ex: {
    s: ['The dots are equally spaced horizontally.',
        'So the horizontal speed stays the same.',
        'At the top of its path the ball has no forces acting on it.',
        'Vertically, the dots get closer together near the top.',
        'So the ball slows down as it goes up.'],
    credit: {IP1:[0], IP2:[1], IP4:[3]},
    missing: {IP3:'Never links the constant horizontal velocity to the forces: there is no horizontal force on the ball.', IP5:'Says the ball slows down but not that its vertical velocity changes, so there is a vertical acceleration.', IP6:'Never says that there is a vertical force, which is the weight. That is the part of the statement the diagram supports.'},
    wrong: {2:'The weight acts on the ball all the time, including at the top. Only its vertical velocity is zero there.'},
    rb: 1, r: 1, rwhy: 'Three indicative points allow at most 1 linkage mark (mark scheme table), so it gets that 1. The wrong statement in sentence 3 earns nothing, but it doesn’t cost a mark. Neither chain reaches the forces, which is what the statement is about.'
  },
  prompts: [['Horizontally','What does the horizontal spacing of the dots show about the velocity and the force?'],['Vertically','What does the vertical spacing show about the vertical velocity?'],['The forces','So what force acts vertically, and what does that support in the statement?']]
});

// Topic 1.4 – Materials

defQ('ial-WPH11-jun-2019_q16~c', {
  shape: 'Two causes (length and thickness), each with its proportional relationship, then why a large extension helps',
  text: `A student carried out an experiment to determine the Young modulus of copper. She used a clamp, a marker and a rule to observe the position of the marker as a copper wire extended under increasing applied loads.
Explain why the sample of wire used in this experiment should be long and thin.`,
  decode: [
    [1,'How the original length affects the extension','For the same load, the extension is proportional to the original length, so a longer wire extends more.'],
    [1,'How the cross-sectional area affects the extension','For the same load, the extension is inversely proportional to the area, so a thinner wire extends more.'],
    [1,'Why a larger extension is better','The percentage uncertainty in the extension is lower.'],
    [1,'What a long, thin wire means for the loads','Smaller loads can be used.'],
    [0,'Calculating the Young modulus from the graph','That was part (b).'],
    [0,'How to measure the diameter with a micrometer','That was part (a).'],
    [0,'Why copper is used','Not asked.'],
    [0,'Safety precautions if the wire snaps','Not part of the explanation.']
  ],
  ok: [
    ['l1','For a longer wire, the extension will be larger.','IP1'],
    ['l2','This is because, for the same load, the extension is proportional to the original length.','IP2'],
    ['t1','For a thinner wire, the extension will also be larger.','IP3'],
    ['t2','For the same load, the extension is inversely proportional to the cross-sectional area.','IP4'],
    ['u1','A larger extension can be measured with a lower percentage uncertainty.','IP5'],
    ['u2','A long, thin wire also means that smaller loads can be used.','IP6']
  ],
  wrong: [
    ['x1','A thinner wire has a smaller Young modulus, so it stretches more.','Wrong: the Young modulus is a property of the material, the same for any length or thickness of copper. A thin wire stretches more because the stress is larger.',['thin[^.;]*(smaller|lower|less) young','young.?s? modulus[^.;]*(depends on|changes with|smaller for|larger for)']],
    ['x2','A longer wire has a larger stress, so it extends more.','Wrong: stress = F/A doesn’t depend on the length. A longer wire extends more because extension is proportional to the original length (the strain is the same).',['long[^.;]*(larger|greater|bigger|more|higher) stress','stress[^.;]*(depends on|increases with) (the )?length']],
    ['x3','A thin wire is used so that it is less likely to break.','Wrong: a thin wire breaks under a smaller load, because the stress is larger. It is used because it extends more.',['thin[^.;]*(less likely|harder) to (break|snap)','thin[^.;]*stronger']]
  ],
  irr: [
    ['i1','Copper is a ductile metal.','True, but it doesn’t explain why the wire should be long and thin.'],
    ['i2','The Young modulus is stress divided by strain.','True, but the definition alone doesn’t explain the choice of wire.']
  ],
  chains: [['Long and thin','l1 l2 t1 t2|u1 u2']],
  concl: null,
  gaps: [
    ['l2','Missing link: why does a longer wire extend more?', [['proportional',['proportional','constant']],['original length',['length']]]],
    ['t2','Missing link: why does a thinner wire extend more?', [['inversely proportional (or a larger stress)',['inversely','stress']],['cross-sectional area',['area']]]]
  ],
  ms: [
    ['IP1','for a long(er) wire, the extension will be large(r)', [[['long'],['extension','extend','stretch'],['large','greater','bigger','more','increase']]]],
    ['IP2','(for the same load) extension is proportional to the original length / extension ÷ original length = constant', [[['proportional','∝'],['length'],['extension','extend']],[['constant'],['extension'],['length']]]],
    ['IP3','for a thin(ner) wire, the extension will be large(r)', [[['thin','small cross','smaller cross','small area','smaller area','small diameter','smaller diameter','narrow'],['extension','extend','stretch'],['large','greater','bigger','more','increase']]]],
    ['IP4','(for the same load) extension is inversely proportional to cross-sectional area (may be explained in terms of E, σ and ε)', [[['inversely','inverse proportion'],['area']],[['stress'],['smaller area','small area','smaller cross','thin','thinner'],['larger','greater','bigger','increase','higher','more']]]],
    ['IP5','the percentage uncertainty in the extension / length will be lower', [[['percentage uncertainty','% uncertainty','percentage error','relative uncertainty'],['lower','smaller','less','reduc','decrease']]]],
    ['IP6','a small(er) load can be used with a long / thin wire', [[['smaller load','smaller force','lower load','less load','lighter load','small load','smaller weight','smaller masses','smaller mass','lower force','less force','lighter masses']]]]
  ],
  ex: {
    s: ['A long wire gives a bigger extension.',
        'A thin wire also extends more for the same load.',
        'A thinner wire has a smaller Young modulus, so it stretches more.',
        'This makes the extension easier to measure, so the percentage uncertainty is smaller.',
        'It also means the wire will not break.'],
    credit: {IP1:[0], IP3:[1], IP5:[3]},
    missing: {IP2:'Never gives the reason a longer wire extends more: for the same load, the extension is proportional to the original length.', IP4:'Never gives the reason a thinner wire extends more: the extension is inversely proportional to the cross-sectional area (the stress is larger).', IP6:'Never mentions that smaller loads can be used.'},
    wrong: {2:'The Young modulus is a property of copper, the same for a thin wire and a thick one. A thin wire stretches more because the stress (F/A) is larger.'},
    rb: 1, r: 1, rwhy: 'Three indicative points allow at most 1 linkage mark (mark scheme table), so it gets that 1. The wrong statement in sentence 3 earns nothing, but it doesn’t cost a mark. The answer says what happens but never why (the two proportional relationships).'
  },
  prompts: [['Length','For the same load, how does the extension depend on the original length?'],['Thickness','How does the extension depend on the cross-sectional area?'],['Why it helps','Why is a larger extension better for the measurement, and what does a long, thin wire mean for the loads?']]
});

defQ('ial-WPH11-jan-2020_q14', {
  shape: 'Three comparisons from the graph: low stress (no change), gradient (stiffer), maximum stress and area (stronger, more energy)',
  text: `When concrete is placed under stress, cracks may form. Scientists are investigating ways to prevent cracks from spreading through the concrete. One way to do this is by adding very small capsules containing glue to the concrete mix. As a crack spreads through the concrete, some capsules break, releasing glue which fills the crack, as shown.
[img:capsules]
Two samples of concrete, of identical size, were placed under stress. Sample A consisted of concrete only, Sample B consisted of concrete with capsules containing glue.
The stress–strain graphs for the samples up to the maximum stress before fracture are shown.
[img:concrete]
Explain how adding capsules containing glue changes the properties of the concrete.`,
  decode: [
    [1,'What the graphs show at low stress','They are the same: no change in properties.'],
    [1,'What the steeper gradient at high stress means','Sample B is stiffer: a greater Young modulus.'],
    [1,'What the maximum stress shows','Sample B can take a greater stress before fracture: it is stronger.'],
    [1,'What the area under the graph shows','The area is greater, so sample B absorbs more energy before it fractures.'],
    [0,'How the glue is made','Not asked: the question is about the properties shown by the graphs.'],
    [0,'Calculating the Young modulus','No values are given on the axes.'],
    [0,'Why concrete is used in buildings','Not asked.'],
    [0,'The cost of adding capsules','Not physics.']
  ],
  ok: [
    ['c1','At low stress, the two graphs are the same, so adding the capsules makes no change to the properties.','IP1'],
    ['c5','At higher stress, the graph for sample B is steeper.','IP5'],
    ['c4','So the concrete with capsules is stiffer: it has a greater Young modulus.','IP4'],
    ['c6','The maximum stress before fracture is greater for sample B, so the concrete with capsules is stronger.','IP6'],
    ['c3','The area under the stress–strain graph is greater for sample B.','IP3'],
    ['c2','So the concrete with capsules can absorb more energy before it fractures.','IP2']
  ],
  wrong: [
    ['x1','Sample B has a smaller Young modulus because its graph is steeper.','Wrong: a steeper stress–strain graph means a greater Young modulus (stiffer).',['(young.?s? modulus|stiffness)[^.;]*(smaller|lower|less|decrease)','(smaller|lower|less) (young|stiffness)','less stiff']],
    ['x2','The glue makes sample B weaker, so it breaks at a lower stress.','Wrong: the graph for sample B goes to a higher maximum stress, so it is stronger.',['(sample b|capsules?|glue)[^.;]*(weaker|lower stress|less strong|breaks? (more )?easily)']],
    ['x3','The area under the graph shows the Young modulus.','Wrong: the gradient gives the Young modulus. The area under a stress–strain graph gives the energy absorbed (per unit volume).',['area[^.;]*(young|stiffness)','gradient[^.;]*energy']]
  ],
  irr: [
    ['i1','Concrete is strong in compression but weak in tension.','True, but these graphs don’t show it, so it earns nothing.'],
    ['i2','Stress is force per unit area.','True, but the definition doesn’t explain the change in properties.']
  ],
  chains: [['Low stress','c1'],['Stiffness','c5|c4'],['Strength and energy','c6 c3|c2']],
  concl: null,
  gaps: [
    ['c4','Missing link: what does the steeper gradient tell you?', [['stiffer or greater Young modulus',['stiff','young']]]],
    ['c2','Missing link: what does the larger area under the graph tell you?', [['names energy',['energy']],['more is absorbed before fracture',['more','greater','larger']]]]
  ],
  ms: [
    ['IP1','no change in properties at low strain / stress, or a change in properties after a certain point / stress', [[['low','small','start','beginning','initially','at first','up to','below a certain','before'],['stress','strain'],['same','identical','no change','no difference','overlap','both']],[['after a certain','above a certain','beyond a certain','after a point','beyond a point'],['change','differ','diverge','separate','split']]]],
    ['IP2','energy absorbed by capsule concrete can be greater than plain concrete', [[['energy'],['absorb','store','needed','required','to break','fracture','before'],['more','greater','larger','higher','bigger']]]],
    ['IP3','area under graph for capsule concrete greater', [[['area'],['more','greater','larger','bigger']]]],
    ['IP4','(at greater stress) capsule concrete is stiffer / has greater Young modulus', [[['stiffer','more stiff','stiffness is greater','stiffness increases','higher stiffness','greater stiffness']],[['young modulus','young\'s modulus'],['greater','larger','higher','bigger','increase']]]],
    ['IP5','graph is steeper for capsule concrete (at high stress) / ratio of stress to strain is greater', [[['steeper','gradient is greater','greater gradient','larger gradient','higher gradient','gradient increases','gradient is larger','gradient is higher','more steep','steeper gradient']],[['ratio','stress/strain','stress over strain','stress divided by strain'],['greater','larger','higher','bigger','increase']]]],
    ['IP6','maximum stress / force greater for capsule concrete / capsule concrete is stronger', [[['maximum stress','breaking stress','ultimate','max stress','fracture stress','stress at fracture','maximum force','breaking force','highest stress'],['greater','larger','higher','bigger','more','increase']],[['stronger','greater strength','higher strength','more strength','strength increases','strength is greater','strength is higher']],[['stress','force','load'],['before it breaks','before breaking','before fracture','before it fractures','to break','to fracture','at fracture'],['greater','larger','higher','bigger','more']]]]
  ],
  ex: {
    s: ['Both samples behave the same at low stress.',
        'At high stress, sample B has a steeper gradient, so it is stiffer.',
        'The area under the graph shows that sample B has a greater Young modulus.',
        'Sample B can take a greater stress before it breaks.',
        'So adding glue capsules improves the concrete.'],
    credit: {IP1:[0], IP4:[1], IP5:[1], IP6:[3]},
    missing: {IP2:'Never says that the concrete with capsules absorbs more energy before it fractures.', IP3:'Never uses the area under the graph, which is greater for sample B (and shows the energy).'},
    wrong: {2:'The area under a stress–strain graph shows the energy absorbed (per unit volume). The Young modulus is the gradient.'},
    rb: 1, r: 1, rwhy: 'Four indicative points allow at most 1 linkage mark (mark scheme table), so it gets that 1. The wrong statement in sentence 3 earns nothing, but it doesn’t cost a mark. Using the area correctly (more energy absorbed) would add two more points.'
  },
  prompts: [['Low stress','What do the graphs show at low stress?'],['Gradient','What does the steeper gradient of sample B mean?'],['Maximum stress and area','What do the maximum stress and the area under each graph tell you?']]
});

defQ('as-8PH0-01-nov-2021_q15~b', {
  shape: 'Two chains: the force meter (upthrust → less force needed → F falls) and the balance (Newton’s third law → extra force → R rises)',
  text: `A beaker of water is placed on a balance and a rock is hung from a force meter as shown in diagram 1.
The initial reading on the balance is R, and the initial reading on the force meter is F.
The rock is lowered gently into the beaker of water until it is completely submerged.
[img:rockwater]
Explain any changes in the readings R and F as the rock is lowered into the water as shown in diagram 2.`,
  decode: [
    [1,'What force the water exerts on the rock','An upthrust, as the rock displaces water.'],
    [1,'What happens to the force needed to hold the rock','It is reduced, so F decreases (to a minimum when fully submerged).'],
    [1,'What force the rock exerts on the water','By Newton’s third law, the rock pushes down on the water.'],
    [1,'What happens to the balance reading','There is an extra force on the balance, so R increases (to a maximum when fully submerged).'],
    [0,'Calculating the density of the rock','No values are given.'],
    [0,'How a force meter works (Hooke’s law)','That was part (a).'],
    [0,'Whether the water level rises','The marks are for the forces.'],
    [0,'The mass of the rock','It doesn’t change.']
  ],
  ok: [
    ['w1','As the rock enters the water, it displaces water, so there is an upthrust on the rock.','IP1'],
    ['w2','So the force needed to hold the rock up is reduced.','IP2'],
    ['w3','So the force meter reading F decreases, reaching a minimum once the rock is fully submerged.','IP3'],
    ['w4','By Newton’s third law, the rock pushes down on the water with a force equal to the upthrust.','IP4'],
    ['w5','So there is an extra force on the balance.','IP5'],
    ['w6','So the balance reading R increases, reaching a maximum once the rock is fully submerged.','IP6']
  ],
  wrong: [
    ['x1','The rock loses mass when it is in the water.','Wrong: the mass (and weight) of the rock doesn’t change. The force meter reading falls because the upthrust supports some of the weight.',['rock[^.;]*(loses|lose) (some )?mass','mass of the rock[^.;]*(decreases|is less|is reduced)']],
    ['x2','The balance reading stays the same because the rock is held by the force meter.','Wrong: the water exerts an upthrust on the rock, so by Newton’s third law the rock pushes down on the water, and the balance reading increases.',['(balance|reading r)[^.;]*(stays the same|does not change|doesn.t change|unchanged|constant)'],{neg:false}],
    ['x3','The upthrust increases the weight of the water.','Wrong: the weight of the water doesn’t change. The extra force on the balance is the force of the rock on the water (the Newton’s third law partner of the upthrust).',['upthrust[^.;]*(increases|adds to) the weight']]
  ],
  irr: [
    ['i1','The density of the rock is greater than the density of water.','True (it sinks), but it doesn’t explain the changes in the readings.']
  ],
  chains: [['Force meter','w1|w2|w3'],['Balance','w4|w5|w6']],
  concl: null,
  gaps: [
    ['w2','Missing link: what does the upthrust do to the force the force meter must provide?', [['the force needed',['force needed','force required','support','hold','net downward','tension']],['is reduced',['reduc','less','smaller','decrease']]]],
    ['w4','Missing link: why does the balance reading change?', [['names Newton’s third law',N3W.concat(['equal and opposite','reaction'])],['the rock pushes down on the water',['down']]]]
  ],
  ms: [
    ['IP1','there is an upthrust on the rock (as the rock displaces water)', [[['upthrust','buoyan']]]],
    ['IP2','hence the net downward force on the rock is reduced', [[['net downward','downward force','apparent weight','tension','force needed','force required','force to hold','force to support'],['reduc','decrease','less','smaller','lower']]]],
    ['IP3','F decreases to a minimum once the rock is fully submerged', [[['force meter','reading f','value of f','f reading'],['decrease','reduc','less','smaller','lower','falls','minimum','goes down','drops']],[[' f decreases',' f falls',' f goes down',' f reduces',' f will decrease',' f is reduced',' f drops',' f gets smaller']]]],
    ['IP4','the rock pushes downwards on the water', [[['rock pushes down','rock pushes downwards','rock exerts a downward','force of the rock on the water','rock pushes on the water','rock pushes the water','downward force on the water','force on the water','pushes down on the water','pushes downwards on the water','pushes the water down']]]],
    ['IP5','so there is an extra force on the balance', [[['extra force','additional force','extra downward force','additional downward force','extra weight','more force','greater force','larger force','bigger force'],['balance','beaker','water','scale']]]],
    ['IP6','hence R increases to a maximum once the rock is fully submerged', [[['balance reading','reading on the balance','reading r','value of r','r reading','balance shows','balance will'],['increase','more','greater','larger','higher','rises','maximum','goes up']],[[' r increases',' r rises',' r goes up',' r will increase',' r is greater',' r gets bigger']]]]
  ],
  ex: {
    s: ['The water pushes up on the rock with an upthrust.',
        'This means the force meter reading F goes down.',
        'The rock loses mass when it is in the water.',
        'The reading on the balance goes up.',
        'This is because the water level rises.'],
    credit: {IP1:[0], IP3:[1], IP6:[3]},
    missing: {IP2:'Never says why F falls: the net downward force on the rock (the force needed to hold it) is reduced.', IP4:'Never uses Newton’s third law: the rock pushes down on the water.', IP5:'Never links this to the balance: there is an extra force on the balance.'},
    wrong: {2:'The mass of the rock doesn’t change. The force meter reading falls because the upthrust supports some of its weight.'},
    rb: 1, r: 1, rwhy: 'Three indicative points allow at most 1 linkage mark (mark scheme table), so it gets that 1. The wrong statement in sentence 3 earns nothing, but it doesn’t cost a mark. The rise in R is given the wrong cause: it is the force of the rock on the water, not the water level.'
  },
  prompts: [['The rock','What force does the water exert on the rock, and what does it do to the force the force meter must provide?'],['Newton’s third law','What force does the rock exert on the water?'],['The balance','So what happens to the balance reading, and when do both readings stop changing?']]
});

defQ('as-8PH0-02-jun-2024_q13~b', {
  shape: 'Two chains: each ball bearing (resultant force → acceleration → drag → terminal velocity), then comparing the fluids',
  text: `A teacher demonstrated the viscosity of fluids using a falling-ball method. The teacher released a ball bearing at the surface of a tall column of a viscous fluid.
The teacher repeated the demonstration using an identical ball bearing falling through a fluid with a higher viscosity.
Explain the motion of the two ball bearings as they fell.`,
  decode: [
    [1,'The forces on a ball bearing at the start','Its weight is greater than the upthrust: a downward resultant force.'],
    [1,'What the ball bearing does at first','It accelerates downwards.'],
    [1,'How the drag changes as it speeds up','The viscous drag increases with speed.'],
    [1,'When it reaches terminal velocity','When weight = upthrust + drag, the resultant force is zero.'],
    [1,'How the more viscous fluid changes the drag','The drag is greater at any given velocity.'],
    [1,'Which ball bearing has the lower terminal velocity','The one in the more viscous fluid.'],
    [0,'Calculating the terminal velocity with Stokes’ law','No values are given.'],
    [0,'The conditions for Stokes’ law to apply','That was part (a).']
  ],
  ok: [
    ['v1','At first, the weight is greater than the upthrust, so there is a downward resultant force on each ball bearing.','IP1'],
    ['v2','So each ball bearing accelerates downwards.','IP2'],
    ['v3','The viscous drag force increases as the speed increases.','IP3'],
    ['v5','Eventually weight = upthrust + drag, so the resultant force is zero and the ball bearing falls at terminal velocity.','IP5'],
    ['v4','In the more viscous fluid, the drag force is greater at any given velocity.','IP4'],
    ['v6','So in the fluid with the higher viscosity, the terminal velocity is lower.','IP6']
  ],
  wrong: [
    ['x1','At terminal velocity there are no forces on the ball bearing.','Wrong: the weight, upthrust and drag still act. They balance, so the resultant force is zero.',['terminal[^.;]*no forces?','no forces?[^.;]*terminal'],{neg:false}],
    ['x2','The upthrust increases as the ball bearing speeds up.','Wrong: the upthrust depends on the volume of fluid displaced, not on the speed. It is the drag that increases with speed.',['upthrust[^.;]*(increases|gets bigger|grows)[^.;]*(speed|velocity|faster)']],
    ['x3','In the more viscous fluid the ball bearing reaches a higher terminal velocity.','Wrong: the drag is greater in the more viscous fluid, so the forces balance at a lower velocity.',['(more viscous|higher viscosity)[^.;]*(higher|greater|faster|larger) terminal','(higher|greater|faster|larger) terminal velocity[^.;]*(more viscous|higher viscosity)']]
  ],
  irr: [
    ['i1','Stokes’ law applies to small spheres moving slowly, with laminar flow.','True, but it doesn’t explain the motion of the ball bearings.']
  ],
  chains: [['Each ball bearing','v1|v2|v3|v5'],['Comparing the fluids','v4|v6']],
  concl: null,
  gaps: [
    ['v3','Missing link: why does the acceleration not continue?', [['names the drag',['drag','viscous force']],['increases with speed',['speed','velocity','faster']]]],
    ['v4','Missing link: why is the terminal velocity lower in the more viscous fluid?', [['the drag is greater',['greater','larger','bigger','more']],['in the more viscous fluid',['viscous','viscosity']]]]
  ],
  ms: [
    ['IP1','(initially) there is a downward resultant force on the ball bearing / weight is greater than upthrust', [[['weight'],['greater','larger','bigger','more than','exceeds'],['upthrust']],[['resultant','net','unbalanced'],['down']]]],
    ['IP2','(so) the ball bearing accelerates downwards', [[['accelerat'],['down']],[['accelerates','accelerating','speeds up','gets faster']]]],
    ['IP3','the (viscous) drag force increases with speed', [[['drag','viscous force','resistive force','frictional force'],['increases with speed','increases with velocity','increases as the speed','increases as the velocity','increases as it speeds','increases as its speed','increases as its velocity','increases as it gets faster','as it gets faster','as the speed increases','as the velocity increases','as it accelerates','as the ball accelerates','greater at higher','larger at higher']]]],
    ['IP4','the (viscous) drag force (at any given velocity) is greater in the more viscous fluid', [[['drag','viscous force','resistive force','frictional force','resistance'],['greater','larger','bigger','more','higher','increase'],['viscous','viscosity','second fluid','thicker','other fluid']]]],
    ['IP5','eventually resultant force is zero so the ball reaches terminal velocity / when weight = upthrust + drag the ball falls at a constant speed', [[['resultant','net force'],['zero','0']],[['weight'],['upthrust'],['drag','viscous'],['equal','=','balance']]]],
    ['IP6','in the higher viscosity fluid the terminal velocity is lower', [[['terminal','constant speed','final speed','final velocity','maximum speed','top speed'],['lower','smaller','less','slower','reduced']]]]
  ],
  ex: {
    s: ['At first the ball bearing speeds up.',
        'As it gets faster, the drag increases.',
        'Eventually the drag and upthrust balance the weight, so it moves at terminal velocity.',
        'In the more viscous fluid the ball bearing reaches a higher terminal velocity.',
        'This is because there is more drag in the more viscous fluid.'],
    credit: {IP2:[0], IP3:[1], IP5:[2], IP4:[4]},
    missing: {IP1:'Never says why it speeds up at first: the weight is greater than the upthrust, so there is a downward resultant force.', IP6:'Gets the comparison the wrong way round: more drag means the terminal velocity is lower in the more viscous fluid.'},
    wrong: {3:'More drag means the forces balance at a lower velocity, so the terminal velocity is lower in the more viscous fluid, not higher.'},
    rb: 1, r: 1, rwhy: 'Four indicative points allow at most 1 linkage mark (mark scheme table), so it gets that 1. The wrong statement in sentence 4 earns nothing, but it doesn’t cost a mark. Sentence 5 then gives a correct reason for the wrong conclusion, so the second chain is broken.'
  },
  prompts: [['At the start','Compare the weight and the upthrust. What does the ball bearing do at first?'],['Terminal velocity','What happens to the drag as it speeds up, and when does it reach terminal velocity?'],['The two fluids','How is the drag different in the more viscous fluid, and what does that do to the terminal velocity?']]
});

// ---------- Unit 5 ----------

// Topic 5.3 – Thermodynamics

defQ('ial-WPH15-oct-2020_q17~b', {
  shape: 'One chain: temperature → speed → each collision and how often → force → pressure',
  text: `The pressure inside a football decreases as the temperature of the air inside falls. The volume of the ball remains constant.
Explain why, in terms of the motion of the molecules.`,
  decode: [
    [1,'What happens to the kinetic energy of the molecules as the air cools','Temperature is a measure of the mean kinetic energy of the molecules, so this is where the chain starts.'],
    [1,'How the speed of the molecules changes','Lower kinetic energy means slower molecules: this drives everything that happens at the walls.'],
    [1,'The change of momentum when a molecule hits the wall','Each collision with the wall produces a change of momentum, and that is what exerts the force.'],
    [1,'How often the molecules hit the walls','Slower molecules hit the walls less often: a separate marking point.'],
    [1,'How the force on the walls links to the pressure','The chain must end with p = F/A, or it hasn’t explained the pressure.'],
    [0,'Calculating the new pressure with pV = NkT','There are no numbers to use, and the question asks for an explanation in terms of the motion of the molecules.'],
    [0,'How the air loses heat to the cold surroundings','The question tells you the air cools. How it cools earns nothing.'],
    [0,'Collisions between air molecules','Pressure comes from molecules hitting the walls. Collisions between molecules are not part of the explanation.']
  ],
  ok: [
    ['a1','As the air cools, the mean kinetic energy of the molecules decreases.','IP1'],
    ['a2','So the molecules move more slowly: their mean speed decreases.','IP2'],
    ['a3','Each molecule has a smaller change of momentum when it collides with the wall.','IP3'],
    ['a4','The slower molecules also hit the walls less often.','IP4'],
    ['a5','So the rate of change of momentum at the walls decreases, and the force on the walls decreases.','IP5'],
    ['a6','Since p = F/A and the area of the walls does not change, the pressure decreases.','IP6']
  ],
  wrong: [
    ['x1','The molecules collide with each other less often, so the pressure falls.','Wrong: pressure comes from molecules colliding with the walls, not with each other. The mark scheme gives nothing for collisions between molecules.',INTERMOL],
    ['x2','As the air cools, the molecules get smaller, so they hit the walls less.','Wrong: the molecules themselves don’t shrink. Cooling changes how fast they move, not their size.',['molecules?[^.;]*(get|become|are|grow) smaller','molecules?[^.;]*(shrink|contract)']],
    ['x3','As the air cools, the number of molecules in the ball decreases.','Wrong: the ball is sealed, so the number of molecules stays the same. Only their speed changes.',['number of molecules[^.;]*(decrease|fall|reduc|goes down|drop)','(molecules|air) (escape|leak)']],
    ['x4','When the air cools, the molecules stop moving.','Wrong: the molecules still move at the lower temperature, just more slowly. They would only stop at absolute zero, in the ideal gas model.',['(molecules?|particles?)[^.;]*stops? moving']]
  ],
  irr: [
    ['i1','pV = NkT, so with N and V constant the pressure is proportional to the kelvin temperature.','True, but the question asks for an explanation in terms of the motion of the molecules. A gas law on its own earns nothing.'],
    ['i2','The air cools because energy is transferred through the ball to the colder surroundings.','True, but the question tells you the air cools. Explaining how it cools earns nothing.']
  ],
  chains: [['Temperature to pressure','a1|a2|a3 a4|a5|a6']],
  concl: null,
  gaps: [
    ['a3','Missing link: what happens each time a molecule hits the wall?', [['mentions momentum',['momentum']],['says the change is smaller',['smaller','less','decrease','reduc','lower']]]],
    ['a5','Missing link: how do the slower, less frequent collisions change the force on the walls?', [['rate of change of momentum',RATEMOM.concat(['change of momentum each second','change in momentum each second'])],['names the force on the walls',['force']]]]
  ],
  ms: [
    ['IP1','as the temperature of the air decreases, the average / mean kinetic energy of the molecules decreases', [[['kinetic'],DOWNW]]],
    ['IP2','so the (root mean square) velocity / speed of the molecules decreases / (since Eₖ = p²/2m) the (average) momentum of the molecules decreases', [[SLOWW],[SPEEDW,DOWNW],[['average momentum','mean momentum','momentum of the molecules','momentum of each molecule','less momentum'],DOWNW]]],
    ['IP3','the change of momentum of a molecule during a collision with the container walls decreases', [[['momentum'],['change'],['smaller','less','decrease','reduce','lower'],PER_COLL]]],
    ['IP4','the rate of collision of molecules with the walls of the container decreases', [[COLLW,['less often','less frequent','fewer']],[['rate of collision','collision rate','collision frequency','frequency of collision','number of collisions','collisions per second','collisions per unit time','rate at which molecules','rate at which they'],DOWNW]]],
    ['IP5','so the rate of change of momentum decreases and so the force on the container walls decreases', [[RATEMOM,DOWNW],[['force on','force exerted','force they exert','force the molecules exert','smaller force','less force','force decreases','force is smaller','force is less','force is reduced','force falls','force drops'],DOWNW]]],
    ['IP6','hence the pressure exerted by the gas decreases, since p = F/A', [[['pressure'],DOWNW,AREAW]]]
  ],
  ex: {
    s: ['When the air cools, the molecules have less kinetic energy.',
        'This means they move more slowly.',
        'The molecules also collide with each other less often, so the pressure goes down.',
        'They hit the walls of the ball less often.',
        'Pressure is force per unit area, so the pressure of the air in the ball decreases.'],
    credit: {IP1:[0], IP2:[1], IP4:[3], IP6:[4]},
    missing: {IP3:'Never says that each molecule has a smaller change of momentum when it hits a wall.', IP5:'Never links the collisions to the force: the rate of change of momentum at the walls decreases, so the force on the walls decreases.'},
    wrong: {2:'Pressure comes from molecules colliding with the walls, not with each other. Giving collisions between molecules as the cause is incorrect physics.'},
    rb: 1, r: 1, rwhy: 'Four indicative points allow at most 1 linkage mark (mark scheme table). The answer has some linkage, so it gets that 1. The wrong statement in sentence 3 earns nothing, but it doesn’t cost a mark. The missing step from collisions to force is what stops it going higher.'
  },
  prompts: [['Temperature and energy','What happens to the kinetic energy and speed of the molecules as the air cools?'],['At the walls','What happens to the change of momentum at each collision, and to how often the molecules hit the walls?'],['Force and pressure','How does this change the force on the walls, and so the pressure?']]
});

defQ('a2-9PH0-02-jun-2025_q14', {
  shape: 'One chain: shorter distance → more collisions, same momentum change → force → pressure',
  text: `Air molecules are trapped in a container by a piston, as shown.
[img:piston1]
The position of the piston is adjusted so that the volume available to the air molecules is reduced. The temperature of the air stays constant.
[img:piston2]
Explain how the pressure exerted by the air changes. You should refer to the motion of the air molecules.`,
  decode: [
    [1,'The distance the molecules travel between hitting the walls','With a smaller volume, a molecule reaches a wall sooner: this is the start of the chain.'],
    [1,'How often the molecules hit the piston and walls','More frequent collisions are what raise the pressure.'],
    [1,'What happens to the speed of the molecules','The temperature is constant, so the speed, and the change of momentum in each collision, stay the same. Saying so is a marking point.'],
    [1,'The rate of change of momentum and the force on the piston','More collisions per second means a larger rate of change of momentum, so a larger force.'],
    [1,'How the force links to the pressure','The chain must end with p = F/A.'],
    [0,'Calculating the new pressure using pV = constant','There are no numbers, and the question asks you to refer to the motion of the molecules.'],
    [0,'Collisions between air molecules','Pressure comes from molecules hitting the piston and walls, not each other.'],
    [0,'How the temperature of the air is kept constant','The question tells you it is constant. How that is done earns nothing.']
  ],
  ok: [
    ['b1','The molecules have less distance to travel between collisions with the piston and walls.','IP1'],
    ['b2','So the molecules collide with the piston and walls more often.','IP2'],
    ['b3','The temperature is constant, so the mean speed of the molecules is unchanged, and so is the change of momentum in each collision.','IP3'],
    ['b4','So the rate of change of momentum at the piston and walls increases.','IP4'],
    ['b5','The force on the piston and walls increases.','IP5'],
    ['b6','Since p = F/A, the pressure exerted by the air increases.','IP6']
  ],
  wrong: [
    ['x1','The molecules move faster because they are squashed closer together.','Wrong: the temperature is constant, so the mean speed of the molecules does not change. Squashing the gas makes collisions more frequent, not faster.',['(move|moving|moves|travel|travelling)[^.;]*faster','(speed|velocity|velocities|kinetic energy)[^.;]*(increase|higher|greater|rise)']],
    ['x2','The molecules collide with each other more often, and these collisions cause the pressure.','Wrong: pressure comes from molecules colliding with the piston and walls. Collisions between molecules earn nothing.',INTERMOL],
    ['x3','Each collision with the piston produces a larger change of momentum.','Wrong: the molecules are no faster, so the change of momentum in each collision is the same. It is the number of collisions per second that increases.',['(larger|greater|bigger) change (of|in) momentum (in|per|during|for|with) (each|a|every)','(each|per|every) collision[^.;]*(larger|greater|bigger|more) (change|momentum)']]
  ],
  irr: [
    ['i1','Boyle’s law says that pV is constant for a fixed mass of gas at constant temperature.','True, but it describes the result instead of explaining it with the motion of the molecules. It earns nothing.'],
    ['i2','Air is mostly nitrogen and oxygen molecules.','True, but it has nothing to do with the change in pressure.']
  ],
  chains: [['Volume to pressure','b1|b2 b3|b4|b5|b6']],
  concl: null,
  gaps: [
    ['b1','Missing link: why do the molecules hit the walls more often when the volume is smaller?', [['shorter distance or time between collisions',['distance','less far','shorter','less time','time between','closer']]]],
    ['b3','Missing link: what stays the same in each collision, and why?', [['links it to the constant temperature',['temperature']],['speed or momentum change per collision unchanged',['same','unchanged','constant','does not change',"doesn't change"]]]]
  ],
  ms: [
    ['IP1','(average) distance travelled by molecules between collisions with piston / walls decreases / time between collisions with piston / walls decreases', [[['distance','time'],['between collision','between hitting','before hitting','before colliding','before they hit','before it hits','to reach','between impacts'],['less','shorter','smaller','decrease','reduce','lower']],[['less distance','shorter distance','smaller distance','less far','travel a shorter','less time between','shorter time between']]]],
    ['IP2','rate / frequency of collision of molecules with piston / walls increases', [[COLLW,['more often','more frequent']],[['rate of collision','collision rate','collision frequency','frequency of collision','number of collisions','collisions per second','collisions per unit time','rate at which molecules','rate at which they'],UPW]]],
    ['IP3','(mean) velocity (of molecules) stays constant / change in momentum per collision stays constant', [[['speed','velocity','velocities','kinetic energy','momentum'],['same','unchanged','constant','does not change',"doesn't change",'not change','no change']],[['not move faster','no faster','not faster',"don't move faster",'do not speed up','not speed up']]]],
    ['IP4','rate of change of momentum (during collisions with piston) increases', [[RATEMOM,UPW]]],
    ['IP5','force on piston / walls increases', [[['force'],UPW,['wall','piston','container','surface','exerted']]]],
    ['IP6','p = F/A so pressure exerted (by gas) increases', [[['pressure'],UPW,AREAW]]]
  ],
  ex: {
    s: ['When the piston moves down, the molecules have less distance to travel between hitting the walls.',
        'So they collide with the piston and the walls more often.',
        'The molecules also move faster because they have less space.',
        'The force on the piston increases, so the pressure increases.'],
    credit: {IP1:[0], IP2:[1], IP5:[3]},
    missing: {IP3:'Never says that the speed of the molecules, and so the change of momentum in each collision, stays the same because the temperature is constant.', IP4:'Jumps from “more collisions” to “more force” without the link: the rate of change of momentum at the walls increases.', IP6:'Says the pressure increases but doesn’t link it to the force: pressure is force per unit area, p = F/A.'},
    wrong: {2:'The temperature is constant, so the mean speed of the molecules does not change. Reducing the volume makes collisions more frequent, not faster.'},
    rb: 1, r: 1, rwhy: 'Three indicative points allow at most 1 linkage mark (mark scheme table), and the answer is linked, so it gets 1. The wrong statement in sentence 3 earns nothing, but it doesn’t cost a mark.'
  },
  prompts: [['Less room','What happens to the distance the molecules travel between hitting the walls, and so to how often they hit them?'],['What stays the same','The temperature is constant. What does that mean for the speed of the molecules and the change of momentum in each collision?'],['Force and pressure','How does the rate of change of momentum change, and what does that do to the force and the pressure?']]
});

// Topic 5.4 – Nuclear decay

defQ('ial-WPH15-jun-2021_q18~e', {
  shape: 'Two chains: how UV is produced, and why detecting UV is better',
  text: `Ultraviolet radiation (UV) is produced when alpha particles interact with air. This can be used to detect alpha particles when a nuclear reactor is decommissioned.
Explain how UV is produced by alpha particles in the air, and why detecting UV has advantages compared with detecting alpha particles directly.`,
  decode: [
    [1,'How energy passes from the alpha particles to the air','The chain starts with the alpha particles giving energy to atoms and molecules in the air.'],
    [1,'What happens to electrons in the air atoms and molecules','An electron is excited to a higher energy level.'],
    [1,'How the UV photon is produced','The photon is emitted when the electron returns to a lower energy level.'],
    [1,'How far alpha particles travel in air, and why','Alpha particles are strongly ionising, so their range in air is short.'],
    [1,'How far UV travels in air, and why that is an advantage','UV is weakly ionising, so it can be detected far from the source, which is safer.'],
    [0,'The fission reactions in a working reactor','The reactor is being decommissioned. Fission earns nothing here.'],
    [0,'Calculating the energy of a UV photon with E = hf','No values are given, and the question asks for an explanation.'],
    [0,'How a Geiger–Müller tube works','The question is about detecting UV instead of alpha particles, not about a particular detector.']
  ],
  ok: [
    ['e1','Alpha particles transfer energy to the atoms and molecules in the air.','IP1'],
    ['e2','An electron in an atom or molecule is excited to a higher energy level.','IP2'],
    ['e3','When the electron falls back to a lower energy level, a UV photon is emitted.','IP3'],
    ['f1','Alpha particles are strongly ionising, so they have a short range in air.','IP4'],
    ['f2','UV is only weakly ionising, so it travels much further through air.','IP5'],
    ['f3','So the UV can be detected much further from the source, which is safer for the people doing the work.','IP6']
  ],
  wrong: [
    ['x1','The alpha particles decay into UV photons.','Wrong: the alpha particles don’t turn into UV. They give energy to air molecules, and the UV is emitted when electrons in those molecules de-excite.',['alpha (particles? )?(decay|decays|turn|turns|change|changes|convert|converts) (in)?to (uv|ultraviolet|photons?)']],
    ['x2','UV is more strongly ionising than alpha radiation, so it is easier to detect.','Wrong: it is the other way round. Alpha particles are strongly ionising; UV is weakly ionising, which is why it travels much further.',['(uv|ultraviolet)( radiation)? (is|are)( much| far)? more (strongly |highly )?ionis','(uv|ultraviolet)( radiation)? (is|are) (very |highly )?strongly ionis']],
    ['x3','Alpha particles have a long range in air, so they can be detected from far away.','Wrong: alpha particles are strongly ionising, so they lose their energy within a few centimetres of air. That short range is why detecting them directly is hard.',['alpha (particles? |radiation )?(has|have|has a|have a) (very )?(long|large) range','alpha (particles? |radiation )?(can )?(travel|travels|go|goes) (far|a long way|long distances)']]
  ],
  irr: [
    ['i1','Alpha particles are helium nuclei, with two protons and two neutrons.','True, but it doesn’t explain how the UV is produced or why detecting it is better. It earns nothing.'],
    ['i2','UV has a shorter wavelength than visible light.','True, but it plays no part in the explanation.']
  ],
  chains: [['Producing UV','e1|e2|e3'],['Why detect UV','f1|f2|f3']],
  concl: null,
  gaps: [
    ['e2','Missing link: what happens inside the air atoms and molecules when they gain energy?', [['names an electron',['electron']],['excited to a higher energy level',['excit','higher energy','higher level','energy level','promot']]]],
    ['f2','Missing link: why can UV be detected so much further away than alpha particles?', [['UV is weakly ionising',['weakly ionis','less ionis','not very ionis','poorly ionis','weak ionis','low ionis','weakly ioniz','less ioniz']],['so it travels further',['range','further','far','long distance']]]]
  ],
  ms: [
    ['IP1','energy from the α particles is transferred to atoms / molecules in the air', [[['alpha','α'],['energy'],['transfer','give','gives','pass','lose','loses','absorb','collide','collision','interact'],['atom','molecule','air']]]],
    ['IP2','an electron in the atom / molecule is promoted to a higher energy state / the atom / molecule / electron is excited', [[['electron','atom','molecule'],['is excited','are excited','become excited','becomes excited','get excited','gets excited','excited to','excitation','promot','higher energy','higher level','move up','moves up','jump up','jumps up','raised to']]]],
    ['IP3','when the electron returns to a lower energy state a photon (of UV) is emitted / when the atom / molecule / electron de-excites a photon (of UV) is emitted', [[['photon','uv','ultraviolet','radiation'],['emit','releas','given out','give out','gives out','produce'],['lower','ground state','fall','drop','return','de-excit','deexcit','down','relax']]]],
    ['IP4','α radiation is strongly ionising and so has a short range in air', [[['alpha','α'],['strongly ionis','highly ionis','very ionis','most ionis','heavily ionis','strongly ioniz','highly ioniz','ionising','ionizing'],['short range','short distance','few cm','few centimetres','absorbed','stopped','not travel far',"can't travel far",'cannot travel far','low range','small range','travel a short','only travel']]]],
    ['IP5','ultraviolet radiation is weakly ionising (and has a long range in air)', [[['uv','ultraviolet'],['weakly ionis','less ionis','less strongly ionis','less strongly ioniz','not very ionis','not strongly ionis','poorly ionis','low ionis','weak ionis','weakly ioniz','less ioniz','not ionis','barely ionis','hardly ionis']]]],
    ['IP6','UV radiation can be detected much further from the source so is safer', [[['further','far','distance','long range'],['safe','risk','dose','exposure','harm','danger']]]]
  ],
  ex: {
    s: ['The alpha particles collide with air molecules and give them energy.',
        'This makes an electron jump up to a higher energy level.',
        'When it drops back down, the energy is given out as a UV photon.',
        'Alpha particles have a long range in air, so they reach the detector easily.',
        'UV can be detected from much further away, so it is safer for the workers.'],
    credit: {IP1:[0], IP2:[1], IP3:[2], IP6:[4]},
    missing: {IP4:'Never says that alpha particles are strongly ionising, which is why their range in air is so short.', IP5:'Never says that UV is weakly ionising, which is why it travels so much further than alpha particles.'},
    wrong: {3:'Alpha particles are strongly ionising, so they lose their energy within a few centimetres of air. Their short range is exactly why detecting them directly is hard.'},
    rb: 1, r: 1, rwhy: 'Four indicative points allow at most 1 linkage mark (mark scheme table), and the UV chain is well linked, so it gets 1. The wrong statement in sentence 4 earns nothing, but it doesn’t cost a mark.'
  },
  prompts: [['Making UV','How do the alpha particles affect the electrons in the air molecules, and how is a UV photon emitted?'],['Alpha particles','How ionising are alpha particles, and how far do they travel in air?'],['UV','How ionising is UV, how far does it travel, and why is that an advantage?']]
});

defQ('ial-WPH15-oct-2021_q15', {
  shape: 'Two chains: temperature (getting close enough) and density (often enough)',
  text: `Nuclear fusion in the core of a star is the source of the star’s power output.
Explain the conditions required to bring about and maintain nuclear fusion in stars.`,
  decode: [
    [1,'The temperature in the core of the star','A very high temperature is the first condition.'],
    [1,'How much kinetic energy the nuclei have','The high temperature matters because it gives the nuclei a high kinetic energy.'],
    [1,'What stops nuclei getting close, and how it is overcome','Nuclei are positively charged and repel; they need enough kinetic energy to overcome the electrostatic repulsion.'],
    [1,'How close the nuclei must get before they fuse','Only when they are very close can they fuse.'],
    [1,'The density in the core, what causes it, and why it matters','Gravity makes the core very dense, so collisions are frequent enough to keep fusion going.'],
    [0,'The energy released in each reaction, using ΔE = c²Δm','The question asks for the conditions, not the energy released.'],
    [0,'How energy travels from the core to the surface','Not part of the conditions for fusion.'],
    [0,'How fusion reactors on Earth contain the plasma','The question is about stars.']
  ],
  ok: [
    ['c1','There is a very high temperature in the core of the star.','IP1'],
    ['c2','So the nuclei have a very high kinetic energy.','IP2'],
    ['c3','This is enough to overcome the electrostatic repulsion between the positively charged nuclei.','IP3'],
    ['c4','So the nuclei can get close enough for the strong force to act, and they fuse.','IP4'],
    ['d1','Gravitational forces pull the star’s matter inwards, making the density in the core very high.','IP5'],
    ['d2','So the collision rate between nuclei is high enough to sustain fusion.','IP6']
  ],
  wrong: [
    ['x1','Gravity pulls the nuclei together and overcomes the repulsion between them.','Wrong: gravity acts on the star as a whole and makes the core dense. It is the high kinetic energy of the nuclei that overcomes the repulsion between two nuclei.',['gravit[^.;,]*overcom']],
    ['x2','The nuclei attract each other electrostatically, so they fuse when they meet.','Wrong: nuclei are all positively charged, so the electrostatic force between them is a repulsion.',['(nuclei|protons)[^.;]*attract each other','electrostatic(ally)? attract']],
    ['x3','The high density makes the nuclei move faster, so they can overcome the repulsion.','Wrong: the density decides how often nuclei collide. The speed of the nuclei depends on the temperature.',['densit[^.;,]*(faster|kinetic|speed|velocit)']]
  ],
  irr: [
    ['i1','Each fusion reaction releases energy because the mass of the products is less than the mass of the nuclei that fuse.','True, but it explains where the energy comes from, not the conditions needed for fusion. It earns nothing.'],
    ['i2','Stars spend most of their lives on the main sequence.','True, but not relevant to the conditions for fusion.']
  ],
  chains: [['Temperature','c1|c2|c3|c4'],['Density','d1|d2']],
  concl: null,
  gaps: [
    ['c3','Missing link: why do the nuclei need such a high kinetic energy?', [['names the electrostatic repulsion',['repul','repel','electrostatic','coulomb']],['says it must be overcome',['overcome','overcom','get past','get over']]]],
    ['d2','Missing link: why does a high density help to keep fusion going?', [['nuclei collide often',['collision','collide']],['enough to sustain fusion',['sustain','maintain','keep','continu','enough']]]]
  ],
  ms: [
    ['IP1','there is a very high temperature (in the core)', [[['temperature'],['high','very','extreme','huge','million','107','10^7']],[['very hot','extremely hot','so hot','really hot']]]],
    ['IP2','(so) nuclei / protons have a high kinetic energy', [[['kinetic','fast','speed','velocit'],['high','large','great','very','enough','sufficient','lot','fast','more']]]],
    ['IP3','(sufficient) to overcome electrostatic repulsion', [[['repul','repel'],['overcome','overcom','get past','beat','greater than','exceed']],[['electrostatic','coulomb','like charge','positive charge','both positive'],['overcome','overcom']]]],
    ['IP4','and allow nuclei / protons to get close enough to fuse', [[['close','near','within range','short range','small separation','10^-15','10-15'],['fuse','fusion','strong force','strong nuclear','combine','join']]]],
    ['IP5','gravitational forces produce a very high density (in the core)', [[['density','dense','pressure','packed','compress','squeez'],['gravit']]]],
    ['IP6','(so) the collision rate is high enough to sustain fusion', [[['collision rate','rate of collision','collision frequency','frequency of collision','number of collisions','collisions per second','frequent','often','many collisions','more collisions','lots of collisions','regularly'],COLLW]]]
  ],
  ex: {
    s: ['Fusion needs a very high temperature in the core of the star.',
        'This gives the nuclei a high kinetic energy.',
        'They can then get close enough to fuse.',
        'Gravity pulls the nuclei together and overcomes the repulsion between them.',
        'There is a high density in the core, so the collision rate is high enough to keep fusion going.'],
    credit: {IP1:[0], IP2:[1], IP4:[2], IP6:[4]},
    missing: {IP3:'Never says why the kinetic energy has to be so high: to overcome the electrostatic repulsion between the nuclei.', IP5:'Says the density is high but not what causes it: the gravitational forces in the star.'},
    wrong: {3:'Gravity acts on the star as a whole, making the core dense. It does not overcome the repulsion between two nuclei: that needs the high kinetic energy that comes from the high temperature.'},
    rb: 1, r: 1, rwhy: 'Four indicative points allow at most 1 linkage mark (mark scheme table), and the answer is linked, so it gets 1. The wrong statement in sentence 4 earns nothing, but it doesn’t cost a mark.'
  },
  prompts: [['Temperature','Why must the core be so hot? What does the temperature do to the nuclei, and what must they overcome?'],['Getting close','What has to happen before two nuclei can fuse?'],['Density','What makes the core so dense, and why does a high density keep fusion going?']]
});

// Topic 5.5 – Oscillations

defQ('a2-9PH0-02-jun-2018_q16~a', {
  shape: 'Two chains: same lengths (resonance, energy passed back and forth) and different lengths',
  text: `The diagram shows two identical pendulums, A and B, side by side with a rubber band placed over both strings.
[img:pendulums]
Pendulum A is displaced and starts to oscillate. As pendulum A oscillates, pendulum B starts to oscillate with the same time period, its amplitude increasing as the amplitude of pendulum A decreases. At one stage pendulum A is no longer oscillating and pendulum B has its maximum amplitude. Then pendulum A starts to oscillate again with increasing amplitude, as the amplitude of pendulum B decreases.
The apparatus is adjusted so that the pendulums do not have the same length as each other. When the first pendulum is set into oscillation, the second pendulum starts to oscillate, but with very small amplitude; the first pendulum does not stop oscillating.
Explain this behaviour.`,
  decode: [
    [1,'Why identical pendulums have the same natural frequency','The same length gives the same time period and natural frequency.'],
    [1,'How pendulum A makes pendulum B oscillate','Through the rubber band, A drives B: B undergoes forced oscillations.'],
    [1,'Resonance, and where the energy goes','The driving frequency equals B’s natural frequency, so resonance transfers the maximum energy from A to B.'],
    [1,'Why A then starts oscillating again','B now drives A, so the energy is transferred back and the process repeats.'],
    [1,'What changes when the lengths differ','The driving frequency no longer equals the natural frequency of the second pendulum, so little energy is transferred.'],
    [0,'Calculating the time period with T = 2π√(l/g)','No values are given, and the question asks you to explain the behaviour.'],
    [0,'How air resistance damps the pendulums','The question is about energy passing between the pendulums. Damping earns nothing here.'],
    [0,'The phase difference between A and B','Not needed to explain the behaviour described.']
  ],
  ok: [
    ['g1','The pendulums have the same length, so they have the same natural frequency.','IP1'],
    ['g2','As A oscillates, the rubber band makes B undergo forced oscillations, with A as the driver.','IP2'],
    ['g3','The driving frequency equals the natural frequency of B.','IP3'],
    ['g4','So resonance occurs: there is a maximum transfer of energy from A to B, and B’s amplitude increases until all the energy has been transferred.','IP4'],
    ['g5','B then acts as the driver for A, so the energy is transferred back and the process repeats.','IP5'],
    ['h1','When the lengths are different, the driving frequency is different from the natural frequency of the second pendulum, so little energy is transferred and its amplitude stays small.','IP6']
  ],
  wrong: [
    ['x1','Resonance happens because the rubber band adds energy to the pendulums.','Wrong: the rubber band only couples the pendulums and supplies no energy. B gains energy because A drives it at its natural frequency.',['rubber band[^.;]*(adds|gives|supplies|provides|creates|stores) (extra |more )?energy','energy[^.;]*(comes?|supplied) (from|by) the rubber band']],
    ['x2','A longer pendulum has a higher natural frequency.','Wrong: a longer pendulum has a longer time period, so a lower natural frequency (T = 2π√(l/g)).',['longer[^.;,]*(higher|greater|larger|bigger) (natural )?frequenc','shorter[^.;,]*(lower|smaller) (natural )?frequenc','longer[^.;,]*(shorter|smaller) (time )?period']],
    ['x3','At resonance the frequency of B increases until it reaches a maximum.','Wrong: B oscillates at the driving frequency all the time. It is the amplitude of B that increases to a maximum.',['frequenc\\w*( of (pendulum )?b| of the second pendulum)? (increases|grows|rises|gets bigger|builds up)']]
  ],
  irr: [
    ['i1','The time period of a simple pendulum is T = 2π√(l/g).','True, but quoting the equation explains nothing about the energy transfer. It earns nothing.'],
    ['i2','Air resistance slowly damps both pendulums.','True, but it is not what the question is about.']
  ],
  chains: [['Same lengths','g1 g2|g3|g4|g5'],['Different lengths','h1']],
  concl: null,
  gaps: [
    ['g3','Missing link: why does B respond so strongly when the lengths are the same?', [['names the driving frequency',['driving','driver','forcing','applied']],['equals the natural frequency of B',['natural frequency']]]],
    ['h1','Missing link: why does the second pendulum hardly move when the lengths differ?', [['the frequencies no longer match',['not equal','not the same','different','does not match',"doesn't match",'not match']],['little energy is transferred',['little energy','less energy','small amount of energy','not much energy','hardly any energy']]]]
  ],
  ms: [
    ['IP1','the pendulums have the same length, so they have the same time period / frequency', [[['same length','identical','equal length','same lengths','lengths are the same','lengths are equal'],['frequenc','period']]]],
    ['IP2','the first pendulum causes forced oscillations of the second pendulum', [[['forced oscillation','forced vibration','forced to oscillate','forces b','forces it','forcing','drives b','drives pendulum b','drives the second','driven oscillation','driven by','drive b','force b to','forces pendulum b','is the driver','as the driver','a driver']]]],
    ['IP3','the driving frequency equals the natural frequency', [[['driving frequency','driver frequency','forcing frequency','frequency of the driver','frequency of a','frequency of pendulum a','applied frequency','frequency of the driving','frequency of the first'],['natural frequency','natural frequencies'],['equal','same','match']]], {neg:true}],
    ['IP4','resonance occurs, so there is maximum transfer of energy so the amplitude increases until all energy is transferred', [[['resonan'],['energy','amplitude']]]],
    ['IP5','the second pendulum then acts as a driver for the first pendulum / the process repeats with energy transfer from B to A', [[['back','repeat','reverse','again','other way','in turn'],['energy']],[['drives a','drive a','drives pendulum a','driver for a','driver for pendulum a','driver for the first','drives the first']]]],
    ['IP6','when the lengths differ the driving frequency is not the natural frequency of the second pendulum, so little energy transfer occurs', [[['differ','different','not the same','not equal','longer','shorter'],['frequenc'],['natural','resonan','driving','driver','match']]]]
  ],
  ex: {
    s: ['The pendulums are the same length, so they have the same natural frequency.',
        'When A swings, it drives B through the rubber band.',
        'The rubber band gives extra energy to B, so B’s amplitude builds up.',
        'Eventually all of A’s energy has been passed to B, and then the energy is transferred back to A.',
        'When the lengths are different, the natural frequencies are different, so the second pendulum only oscillates a little.'],
    credit: {IP1:[0], IP2:[1], IP5:[3], IP6:[4]},
    missing: {IP3:'Never says that the driving frequency (from A) equals the natural frequency of B.', IP4:'Never names resonance, or says that it gives the maximum transfer of energy, so B’s amplitude grows until it has all the energy.'},
    wrong: {2:'The rubber band only couples the two pendulums: it adds no energy. B gains energy because A drives it at B’s natural frequency, so resonance transfers energy from A to B.'},
    rb: 1, r: 1, rwhy: 'Four indicative points allow at most 1 linkage mark (mark scheme table), so it gets 1. The wrong statement in sentence 3 earns nothing, but it doesn’t cost a mark. Without resonance, “same frequency” is never linked to “energy passes to B”.'
  },
  prompts: [['Same length','What does the same length mean for the natural frequencies, and how does A affect B?'],['Resonance','What happens when the driving frequency equals the natural frequency? Where does the energy go, and what happens next?'],['Different lengths','Why does the second pendulum hardly move when the lengths differ?']]
});

defQ('a2-9PH0-02-jun-2019_q13', {
  shape: 'Two chains: forced oscillations at any frequency, and resonance at 720 Hz',
  text: `The photograph shows a ‘singing bowl’.
[img:bowl]
When the handles are rubbed with both hands the bowl ‘sings’, producing a loud note with a frequency of 720 Hz.
A vibration generator is attached to the bowl and connected to a signal generator. The signal generator is adjusted to produce frequencies from 600 Hz to 800 Hz.
At all frequencies in this range the bowl produces a sound at the applied frequency. The sound is quiet for all frequencies except 720 Hz, when it is much louder.
Explain these observations.`,
  decode: [
    [1,'What 720 Hz is for the bowl','When the bowl sings on its own it vibrates at its natural frequency: 720 Hz.'],
    [1,'What the vibration generator does to the bowl','It forces the bowl to oscillate at the applied frequency.'],
    [1,'Why most frequencies give only a quiet sound','Away from the natural frequency, little energy is transferred to the bowl.'],
    [1,'Why 720 Hz is so much louder','The driving frequency equals the natural frequency, so resonance occurs.'],
    [1,'How resonance links to the loudness','At resonance the energy transfer is a maximum, so the amplitude is a maximum.'],
    [0,'Calculating the wavelength of the 720 Hz sound in air','No speed of sound is given, and the question asks you to explain the observations.'],
    [0,'Why sound is a longitudinal wave','True of sound, but it doesn’t explain these observations.'],
    [0,'How rubbing the handles makes them warm','Not part of the explanation.']
  ],
  ok: [
    ['k1','720 Hz is the natural frequency of the bowl.','IP1'],
    ['k2','The vibration generator makes the bowl undergo forced oscillations at the applied frequency.','IP2'],
    ['k3','At other frequencies the driving frequency does not match the natural frequency, so little energy is transferred and the sound is quiet.','IP3'],
    ['k4','At 720 Hz the driving frequency equals the natural frequency of the bowl.','IP5'],
    ['k5','So resonance occurs, which is why the sound is loud at 720 Hz.','IP4'],
    ['k6','At resonance there is a maximum transfer of energy to the bowl, so its amplitude is a maximum.','IP6']
  ],
  wrong: [
    ['x1','At 720 Hz the bowl vibrates at a higher frequency, so the sound is louder.','Wrong: loudness depends on amplitude, not frequency. The bowl vibrates at the applied frequency every time; at 720 Hz its amplitude is much larger because of resonance.',['(higher|greater) frequency[^.;]*(louder|loud)','(louder|loud)[^.;]*(higher|greater) frequency']],
    ['x2','The bowl only vibrates when the applied frequency is 720 Hz.','Wrong: the bowl vibrates at every applied frequency, which is why there is always a sound. It is the amplitude that is small away from 720 Hz.',['(bowl|it) only (vibrates|oscillates|makes a sound|produces (a )?sound)',"(bowl|it) (does not|doesn't) (vibrate|oscillate) at (the |any )?other frequenc"],{neg:false}],
    ['x3','The sound waves interfere constructively at 720 Hz, so the sound is louder.','Wrong: this is not interference. The bowl itself resonates: its amplitude of vibration is a maximum when it is driven at its natural frequency.',['interfer']]
  ],
  irr: [
    ['i1','The speed of sound in air is about 340 m s⁻¹.','True, but it plays no part in explaining the observations.'],
    ['i2','Sound is a longitudinal wave.','True, but it doesn’t explain why 720 Hz is louder. It earns nothing.']
  ],
  chains: [['Forced oscillations','k1 k2|k3'],['Resonance at 720 Hz','k4|k5|k6']],
  concl: null,
  gaps: [
    ['k4','Missing link: what is special about 720 Hz when the generator drives the bowl?', [['names the driving / applied frequency',['driving','applied','generator','forcing']],['equals the natural frequency',['natural frequency']]]],
    ['k6','Missing link: why does resonance make the sound so much louder?', [['maximum energy transfer',['energy']],['amplitude is a maximum',['amplitude']]]]
  ],
  ms: [
    ['IP1','720 Hz is the natural frequency of the bowl (do not accept ‘resonant frequency’ for ‘natural frequency’)', [[['720'],['natural frequency','natural freq']]]],
    ['IP2','the generator / hand causes forced / driven oscillations', [[['forced','driven','driving','drives','force the bowl','forces the bowl','makes the bowl vibrate','makes the bowl oscillate','makes it vibrate','makes it oscillate'],['oscillat','vibrat']]]],
    ['IP3','when they don’t match the natural frequency they are quiet because little / less energy is transferred', [[['little energy','less energy','not much energy','small amount of energy','hardly any energy','low energy','small energy'],[' not ','different','other','away from','except','mismatch',"don't","doesn't",'do not','does not']]]],
    ['IP4','the loudness (at 720 Hz) is because of resonance', [[['resonan'],['loud','720']]]],
    ['IP5','(resonance occurs when) the driving frequency is equal / similar to the natural frequency', [[['driving','applied','forcing','generator','driver'],['natural frequency'],['equal','same','match','similar','close']]], {neg:true}],
    ['IP6','(when resonance occurs) there is maximum transfer of energy so the amplitude is maximum / increases', [[['energy'],['maximum','max','most','greatest','largest'],['amplitude']]]]
  ],
  ex: {
    s: ['The vibration generator makes the bowl vibrate at the frequency it is set to.',
        'The bowl has a natural frequency of 720 Hz.',
        'At 720 Hz the bowl vibrates at a higher frequency, so it sounds louder.',
        'The sound is loud at 720 Hz because of resonance, as the driving frequency is the same as the natural frequency.'],
    credit: {IP2:[0], IP1:[1], IP4:[3], IP5:[3]},
    missing: {IP3:'Never explains why the other frequencies are quiet: they don’t match the natural frequency, so little energy is transferred.', IP6:'Never says that resonance gives the maximum transfer of energy, so the amplitude is a maximum.'},
    wrong: {2:'Loudness depends on amplitude, not frequency. The bowl vibrates at the applied frequency every time; at 720 Hz the amplitude is much larger because of resonance.'},
    rb: 1, r: 1, rwhy: 'Four indicative points allow at most 1 linkage mark (mark scheme table), and the answer is linked, so it gets 1. The wrong statement in sentence 3 earns nothing, but it doesn’t cost a mark.'
  },
  prompts: [['The bowl','What is 720 Hz for the bowl? What does the vibration generator do to it?'],['Quiet frequencies','Why is the sound quiet at most frequencies?'],['720 Hz','What happens at 720 Hz, and why is the sound so much louder?']]
});

// Topic 5.6 – Astrophysics and cosmology

defQ('ial-WPH15-jan-2021_q20~a(ii)', {
  shape: 'Two chains: main sequence to red giant, then red giant to white dwarf',
  text: `The Hertzsprung–Russell (HR) diagram shows the relationship between luminosity L and surface temperature T for a range of stars.
The HR diagram below is for a young star cluster.
[img:hrcluster]
The appearance of the HR diagram changes as stars in the cluster evolve.
Explain the changes in the appearance of the HR diagram as the star cluster gets older.`,
  decode: [
    [1,'Which stars leave the main sequence first, and why','The most massive stars, at the top of the main sequence, use up their hydrogen fastest.'],
    [1,'What main-sequence stars become when hydrogen fusion ends','They become red giants.'],
    [1,'Where red giants appear on the diagram, and what they are like','Above the main sequence: larger and cooler.'],
    [1,'What red giants become when helium fusion ends','They become white dwarfs.'],
    [1,'Where white dwarfs appear on the diagram','Below the main sequence.'],
    [0,'Calculating a star’s luminosity with L = σAT⁴','The question asks how the diagram changes, not for a calculation.'],
    [0,'Measuring the distance to the cluster with parallax','Distance does not change how the cluster’s HR diagram evolves.'],
    [0,'The Doppler shift of the cluster’s spectral lines','Not relevant to how the stars evolve.']
  ],
  ok: [
    ['m1','The most massive stars, at the top of the main sequence, use up their hydrogen fastest, so they leave the main sequence first.','IP2'],
    ['m2','When hydrogen fusion in the core ends, a main-sequence star becomes a red giant.','IP1'],
    ['m3','Red giants appear above the main sequence, at the top right of the diagram.','IP3'],
    ['m4','Red giants are larger and have a lower surface temperature than main-sequence stars of the same luminosity.','IP6'],
    ['n1','When helium fusion ends, a red giant becomes a white dwarf.','IP4'],
    ['n2','White dwarfs appear below the main sequence, at the bottom left of the diagram.','IP5']
  ],
  wrong: [
    ['x1','The least massive stars leave the main sequence first because they have less fuel.','Wrong: it is the other way round. The most massive stars use up their hydrogen fastest, so they leave the main sequence first, from the top end.',['\\b(least|less|low|lower|small|smaller|smallest)[ -]?(mass|massive)?\\b[^.;,]*stars?[^.;,]*(leave|leaves|evolve|evolves|move off|moves off|die|dies|run out|runs out|use up|uses up|become red giants?|becomes a red giant)[^.;,]*first']],
    ['x2','Red giants are hotter than main-sequence stars, so they move to the left of the diagram.','Wrong: red giants have a lower surface temperature. They appear above the main sequence, towards the right.',['red giants?[^.;,]*(hotter|higher (surface )?temperature)','red giants?[^.;,]*(move|moves|are|appear|appears|lie|lies) (to|towards|on) the left']],
    ['x3','As stars get older they move along the main sequence.','Wrong: a star stays at roughly the same place on the main sequence while it fuses hydrogen. It then leaves the main sequence altogether.',['(move|moves|moving|travel|travels|slide|slides)[^.;,]*(along|down|up) the main sequence']]
  ],
  irr: [
    ['i1','The luminosity of a star can be calculated using L = σAT⁴.','True, but the question asks how the diagram changes. It earns nothing.'],
    ['i2','All the stars in a cluster formed at about the same time.','True, and it is why a cluster’s HR diagram shows its age, but it is not a marking point.']
  ],
  chains: [['Main sequence to red giant','m1 m2|m3 m4'],['Red giant to white dwarf','n1|n2']],
  concl: null,
  gaps: [
    ['m1','Missing link: which stars leave the main sequence first?', [['the most massive / luminous stars',['massive','luminous','top','brightest','hottest','largest mass','biggest']],['leave first',['first','soonest','earliest','before']]]],
    ['n2','Missing link: where do white dwarfs appear on the HR diagram?', [['below the main sequence',['below','under','bottom']]]]
  ],
  ms: [
    ['IP1','when hydrogen fusion ends, main sequence stars evolve into red giant stars', [[['red giant'],['hydrogen'],['ends','run out','runs out','used up','uses up','stops','finish','exhaust','no more','depleted','end of']]]],
    ['IP2','this happens first for stars near the top of the main sequence / for the (most) massive main sequence stars', [[['massive','top of the main sequence','top end','high mass','largest mass','most luminous','brightest','hottest','biggest mass','highest mass','upper','top left'],['first','soonest','earliest','sooner','before','quickest','fastest']]]],
    ['IP3','red giant stars are located above the main sequence', [[['red giant'],['above','top right','upper right','to the right','towards the right','higher up','up and right']]]],
    ['IP4','when helium fusion ends, red giant stars evolve into white dwarf stars', [[['white dwarf'],['helium'],['ends','run out','runs out','used up','uses up','stops','finish','exhaust','no more','depleted','end of']]]],
    ['IP5','white dwarf stars are located below the main sequence', [[['white dwarf'],['below','under','bottom','lower left','beneath']]]],
    ['IP6','red giant stars are larger (in surface area) and have a lower (surface) temperature / white dwarf stars are smaller (in surface area) and have a higher (surface) temperature', [[['red giant'],['larger','bigger','expand','swell','increase in size','larger radius','grow','huge','large'],['cooler','lower temperature','lower surface temperature','colder','temperature decreases','temperature falls','cool']],[['white dwarf'],['smaller','small','tiny','compact','contract','shrink'],['hotter','higher temperature','higher surface temperature','very hot',' hot']]]]
  ],
  ex: {
    s: ['As the cluster gets older, stars run out of hydrogen in their cores and become red giants.',
        'The smallest stars run out first because they have the least fuel.',
        'Red giants are found above the main sequence on the diagram.',
        'Later, the red giants become white dwarfs, which are found below the main sequence.',
        'Red giants are much larger than main-sequence stars, with a lower surface temperature.'],
    credit: {IP1:[0], IP3:[2], IP5:[3], IP6:[4]},
    missing: {IP2:'Never says which stars leave the main sequence first: the most massive ones, at the top of the main sequence.', IP4:'Says red giants become white dwarfs but not when: once helium fusion ends.'},
    wrong: {1:'It is the other way round: the most massive stars use up their hydrogen fastest, so they leave the main sequence first, from the top end.'},
    rb: 1, r: 1, rwhy: 'Four indicative points allow at most 1 linkage mark (mark scheme table), and the answer is linked, so it gets 1. The wrong statement in sentence 2 earns nothing, but it doesn’t cost a mark.'
  },
  prompts: [['Leaving the main sequence','Which stars leave the main sequence first, and what happens when hydrogen fusion in the core ends?'],['Red giants','Where do red giants appear on the diagram, and how do their size and temperature compare?'],['White dwarfs','What happens when helium fusion ends, and where do white dwarfs appear?']]
});
// ---------- Unit 5 home papers (added 10 Dec 2026) ----------
const MOLW = ['molecule','atom','particle'];
const RATECOLL = ['rate of collision','collision rate','frequency of collision','collision frequency','number of collisions','collisions per second','collisions per unit time','rate at which molecules','rate at which atoms','rate at which they'];

defQ('a2-9PH0-03-jun-2018_q12~a', {
  shape: 'One chain: temperature → speed → momentum → collisions with the walls → rate of change of momentum = force → pressure',
  text: `The model of atoms as hard incompressible spheres, moving rapidly and randomly, can be used to explain why gases exert a pressure.
Explain, using ideas of momentum, why the pressure exerted by a gas increases as the temperature of the gas increases.`,
  decode: [
    [1,'What happens to the speed of the atoms as the temperature rises','A higher temperature means a higher mean kinetic energy, so the atoms move faster.'],
    [1,'What happens to the momentum of each atom','Faster atoms have more momentum: the question asks you to use momentum.'],
    [1,'How often the atoms hit the walls','Faster atoms hit the container walls more often. You must say “walls”.'],
    [1,'The link between rate of change of momentum and force','The force on the walls is the rate of change of momentum there (Newton’s second law).'],
    [1,'How the force links to the pressure','p = F/A: a bigger force on the same area is a bigger pressure.'],
    [0,'Collisions between the atoms','Pressure comes from atoms hitting the walls. Collisions between atoms are not part of the explanation.'],
    [0,'Calculating the new pressure with pV = NkT','No numbers are given, and the question asks you to use ideas of momentum.'],
    [0,'Why the atoms are hard incompressible spheres','The model is given to you. Use it; don’t explain it.']
  ],
  ok: [
    ['p1','As the temperature increases, the mean kinetic energy of the atoms increases, so they move faster.','IP1'],
    ['p2','So the momentum of each atom increases.','IP2'],
    ['p3','The faster atoms also collide with the walls of the container more often.','IP3'],
    ['p4','So the rate of change of momentum at the walls increases.','IP4'],
    ['p5','The rate of change of momentum is equal to the force on the walls, so the force on the walls increases.','IP5'],
    ['p6','Since p = F/A and the area of the walls is unchanged, the pressure increases.','IP6']
  ],
  wrong: [
    ['x1','The atoms collide with each other more often, so the pressure increases.','Wrong: the pressure comes from atoms colliding with the walls, not with each other.',INTERMOL],
    ['x2','The atoms expand as they get hotter, so they push harder on the walls.','Wrong: in this model the atoms are hard incompressible spheres. Heating changes their speed, not their size.',['(atoms?|molecules?|particles?|spheres?)[^.;]*(expand|get bigger|gets bigger|grow|become bigger|get larger|gets larger)']],
    ['x3','The atoms gain mass as they heat up, so they have more momentum.','Wrong: the mass of each atom stays the same. The momentum increases because the speed increases.',['(gain|gains|gaining) mass','mass[^.;]*(increase|goes up|rises|gets bigger|gets larger)']]
  ],
  irr: [
    ['i1','pV = NkT, so at constant volume the pressure is proportional to the kelvin temperature.','True, but the question asks you to explain using ideas of momentum. A gas law on its own earns nothing.'],
    ['i2','Heating the gas transfers energy to it from the surroundings.','True, but it doesn’t explain why the pressure rises. It earns nothing.']
  ],
  chains: [['Temperature to pressure','p1|p2 p3|p4|p5|p6']],
  concl: null,
  gaps: [
    ['p4','Missing link: what do faster, more frequent collisions do to the momentum at the walls?', [['rate of change of momentum',RATEMOM.concat(['change of momentum each second','change in momentum each second'])],['says it increases',['increase','greater','more','larger','bigger','higher']]]],
    ['p5','Missing link: how is the rate of change of momentum linked to the force?', [['names the force',['force']],['says they are equal',['equal','equals','is the force','= force','second law']]]]
  ],
  ms: [
    ['IP1','as the temperature of the gas increases the (average) speed / Eₖ of the atoms increases', [[SPEEDW.concat(['kinetic','move','moving']),UPW]]],
    ['IP2','greater speed / Eₖ so the momentum of the atoms increases', [[['momentum of the','momentum of each','momentum of an','momentum of a ','their momentum','more momentum','greater momentum','larger momentum','higher momentum','bigger momentum'],UPW]]],
    ['IP3','the rate / frequency of collision of atoms with the container walls increases, or the time between collisions with the walls decreases (must mention the walls / container)', [[COLLW,['wall','container','sides'],['more often','more frequent','more frequently']],[RATECOLL.concat(['more collisions','more frequent collisions']),['wall','container','sides'],UPW],[['time between collisions'],['wall','container','sides'],DOWNW.concat(['shorter'])]]],
    ['IP4','the rate of change of momentum at the walls increases (must mention the walls / container)', [[RATEMOM,UPW,['wall','container','sides']]]],
    ['IP5','rate of change of momentum is equal to the force', [[RATEMOM,['equal','equals','is the force','= force','= f','f = ','f=','second law','2nd law','n2','is force']]]],
    ['IP6','pressure = F/A and the force (on the walls) is greater, so the pressure increases', [[['pressure'],UPW,AREAW.concat(['per unit area'])]]]
  ],
  ex: {
    s: ['When the temperature rises, the atoms move faster.',
        'So each atom has more momentum.',
        'The atoms collide with each other more often, which increases the pressure.',
        'They also hit the walls of the container more often.',
        'So the force on the walls goes up and the pressure increases.'],
    credit: {IP1:[0], IP2:[1], IP3:[3]},
    missing: {IP4:'Never says that the rate of change of momentum at the walls increases, which is where the momentum ideas the question asks for come in.', IP5:'Never links the rate of change of momentum to the force (they are equal).', IP6:'Says the force and the pressure go up, but not why the pressure follows the force: p = F/A, and the area of the walls is unchanged.'},
    wrong: {2:'The pressure comes from atoms colliding with the walls, not with each other, so this is incorrect physics.'},
    rb: 1, r: 1, rwhy: 'Three indicative points allow at most 1 linkage mark (mark scheme table), and the answer is linked, so it gets 1. The wrong statement in sentence 3 earns nothing, but it doesn’t cost a mark. It never uses momentum at the walls, which the question asked for.'
  },
  prompts: [['Speed and momentum','What happens to the speed and the momentum of the atoms as the temperature rises?'],['At the walls','How does this change how often the atoms hit the walls, and the rate of change of momentum there?'],['Force and pressure','How is the rate of change of momentum linked to the force, and the force to the pressure?']]
});

defQ('a2-9PH0-03-jun-2025_q6', {
  shape: 'One chain: cooling → kinetic energy → speed and momentum → collisions with the walls → force → pressure',
  text: `Air at room temperature was sealed in a closed container. The container was placed in an ice bath and the temperature of the air decreased. The volume of the container remained constant.
Explain what happened to the pressure exerted by the air. In your response you should refer to the momentum of the air molecules.`,
  decode: [
    [1,'What happens to the kinetic energy of the molecules as the air cools','The mean kinetic energy falls with the temperature: the start of the chain.'],
    [1,'How the speed or momentum of each molecule changes','Slower molecules have less momentum. The question asks you to refer to momentum.'],
    [1,'What happens at the walls of the container','The molecules hit the walls less often, and each collision gives a smaller change of momentum.'],
    [1,'The rate of change of momentum, and so the force on the walls','A smaller rate of change of momentum at the walls means a smaller force.'],
    [1,'How the force links to the pressure','p = F/A with the same area, so the pressure decreases.'],
    [0,'Whether the volume of the air changes','The question tells you the volume stays constant.'],
    [0,'Collisions between the air molecules','Pressure comes from molecules hitting the walls, not each other.'],
    [0,'How the ice bath cools the air','The question tells you the air cools. How it cools earns nothing.']
  ],
  ok: [
    ['a1','As the air cools, the average kinetic energy of the molecules decreases.','IP1'],
    ['a2','So the molecules move more slowly, and the momentum of each molecule decreases.','IP2'],
    ['a3','The molecules collide with the container walls less often.','IP3'],
    ['a4','So the rate of change of momentum at the walls decreases.','IP4'],
    ['a5','So the force on the container walls decreases.','IP5'],
    ['a6','Since p = F/A and the area of the walls is the same, the pressure decreases.','IP6']
  ],
  wrong: [
    ['x1','As the air cools, the molecules get smaller, so they hit the walls less.','Wrong: the molecules themselves don’t shrink. Cooling changes how fast they move, not their size.',['molecules?[^.;]*(get|become|are|grow) smaller','molecules?[^.;]*(shrink|contract)']],
    ['x2','The molecules collide with each other less often, so the pressure decreases.','Wrong: the pressure comes from molecules colliding with the walls, not with each other.',INTERMOL],
    ['x3','As the air cools its volume decreases, so the pressure decreases.','Wrong: the container is sealed and rigid, so the volume stays constant. The pressure falls because of what happens at the walls.',['volume[^.;]*(decrease|falls|reduc|smaller|contract|shrink|goes down)']]
  ],
  irr: [
    ['i1','For a fixed mass of gas at constant volume, p/T is constant.','True, but the question asks you to explain in terms of the momentum of the molecules. A gas law on its own earns nothing.'],
    ['i2','The ice bath is at about 0 °C.','True, but it doesn’t explain what happens to the pressure.']
  ],
  chains: [['Cooling to pressure','a1|a2|a3|a4|a5|a6']],
  concl: null,
  gaps: [
    ['a3','Missing link: what do slower molecules do differently at the walls?', [['the walls',['wall','container']],['less often',['less often','less frequent','fewer','rate','less']]]],
    ['a5','Missing link: what does a smaller rate of change of momentum do?', [['names the force',['force']],['says it decreases',['decrease','smaller','less','reduc','lower']]]]
  ],
  ms: [
    ['IP1','average kinetic energy of the (air) molecules decreases', [[['kinetic'],DOWNW]]],
    ['IP2','so the (mean square) speed / velocity decreases, or the momentum (of the air molecules) decreases', [[SLOWW],[SPEEDW,DOWNW],[['momentum of the','momentum of each','momentum of a ','their momentum','less momentum','smaller momentum','lower momentum'],DOWNW]]],
    ['IP3','rate of collision with the container walls decreases, or momentum change in each collision with the container walls decreases', [[COLLW,['less often','less frequent','less frequently','fewer']],[RATECOLL,DOWNW],[['momentum'],['change'],['smaller','less','decrease','reduce','lower'],PER_COLL]]],
    ['IP4','rate of change of momentum (with the container walls) decreases', [[RATEMOM,DOWNW]]],
    ['IP5','so the force (on the container walls) decreases', [[['force on','force exerted','force they exert','force the molecules','smaller force','less force','force decreases','force is smaller','force is less','force is reduced','force falls','force drops','force also'],DOWNW]]],
    ['IP6','P = F/A so the pressure (exerted by the air molecules) decreases', [[['pressure'],DOWNW,AREAW.concat(['per unit area'])]]]
  ],
  ex: {
    s: ['In the ice bath the air molecules lose kinetic energy.',
        'So their momentum decreases.',
        'The molecules get smaller as they cool, so they hit the walls less.',
        'The rate of change of momentum at the walls decreases.',
        'So the pressure exerted by the air decreases.'],
    credit: {IP1:[0], IP2:[1], IP4:[3]},
    missing: {IP3:'Never says that the molecules hit the walls less often (or that each collision gives a smaller change of momentum). The only sentence about the walls is the wrong one.', IP5:'Jumps from the rate of change of momentum to the pressure without saying that the force on the walls decreases.', IP6:'Says the pressure decreases but not why: p = F/A, and the area of the walls is unchanged.'},
    wrong: {2:'The molecules don’t get smaller when they cool: they move more slowly. A wrong reason earns nothing, even with a correct effect.'},
    rb: 1, r: 1, rwhy: 'Three indicative points allow at most 1 linkage mark (mark scheme table), and the answer is linked, so it gets 1. The wrong statement in sentence 3 earns nothing, but it doesn’t cost a mark.'
  },
  prompts: [['Cooling','What happens to the kinetic energy, speed and momentum of the molecules as the air cools?'],['At the walls','How do the collisions with the walls change, and so the rate of change of momentum?'],['Force and pressure','What happens to the force on the walls, and so to the pressure?']]
});

// Topic 5.4 – Nuclear decay (home papers)

defQ('a2-9PH0-03-oct-2020_q4', {
  shape: 'Two chains: why it lasts so long (half-life, A = λN) and where the energy comes from (Δm → ΔE = c²Δm → kinetic energy of the atoms)',
  text: `Radium is a radioactive element. The most common isotope of radium has a half-life of almost two thousand years. A sample of radium can remain at a higher temperature than its surroundings for a long period of time.
Explain how a sample of radium is able to release significant amounts of energy over a long period of time.`,
  decode: [
    [1,'Why the sample keeps decaying for so long','A long half-life means unstable nuclei are still present in the sample for a long time.'],
    [1,'What the rate of decay depends on','A = λN: the activity depends on the number of unstable nuclei, so it stays high for a long time.'],
    [1,'What happens to the mass when a nucleus decays','There is a small decrease in mass in each decay.'],
    [1,'How that mass is linked to the energy released','ΔE = c²Δm: c² is very large, so even a small Δm gives a significant energy.'],
    [1,'Where the released energy goes','It becomes kinetic energy of the atoms, so the sample stays warmer than its surroundings.'],
    [0,'The type of radiation radium emits','The question is about the energy and the time, not which radiation is emitted.'],
    [0,'Calculating the decay constant from the half-life','No calculation is asked for.'],
    [0,'How radioactivity was discovered','Not asked.']
  ],
  ok: [
    ['t1','Radium has a very long half-life, so unstable nuclei are present in the sample for a long time.','IP2'],
    ['t2','The activity depends on the number of unstable nuclei (A = λN), so decays keep happening throughout this time.','IP1'],
    ['e1','When a nucleus decays there is a small decrease in mass, Δm.','IP3'],
    ['e2','This mass is released as energy according to ΔE = c²Δm.','IP4'],
    ['e3','Δm is small, but c² is very large, so a significant amount of energy is released in each decay.','IP5'],
    ['e4','The energy released becomes kinetic energy of the atoms in the sample, so it stays hotter than its surroundings.','IP6']
  ],
  wrong: [
    ['x1','All the radium nuclei decay at the same time, after one half-life.','Wrong: decay is random. In each half-life only half of the remaining nuclei decay.',['(all|every)[^.;]*nuclei[^.;]*(decay|decays) (at the same time|together|at once)','decay at the same time']],
    ['x2','Energy is released because mass is created when a nucleus decays.','Wrong: the mass of the products is less than the mass of the radium nucleus. A loss of mass is what releases the energy.',['mass is (created|gained|increased|made)','(gains?|gain of|increase in) mass']],
    ['x3','The energy comes from the radium reacting chemically with the air.','Wrong: the energy comes from nuclear decay, not a chemical reaction.',['react(s|ing)?( chemically)? with (the )?(air|oxygen)','chemical reaction','(burn|burns|burning)']]
  ],
  irr: [
    ['i1','The decay of a single nucleus is random and spontaneous.','True, but it doesn’t explain why the energy is released over such a long time, or where it comes from.'],
    ['i2','Radium emits alpha particles, which have a short range in air.','True, but which radiation is emitted is not what the question asks.']
  ],
  chains: [['A long time','t1|t2'],['Significant energy','e1|e2|e3|e4']],
  concl: null,
  gaps: [
    ['t2','Missing link: why do decays keep happening over this long time?', [['activity or rate of decay',['activity','rate of decay','decay rate','decays per second','λn']],['depends on the number of nuclei',['number','λn','depends']]]],
    ['e3','Missing link: why is the energy released significant when Δm is so small?', [['names c or c²',['c2','speed of light','c squared']],['says it is very large',['large','big','huge','high','enormous']]]]
  ],
  ms: [
    ['IP1','the rate of decay depends upon the number of unstable nuclei in the sample (A = −λN)', [[['activity','rate of decay','decay rate','decays per second','number of decays'],['number of unstable','number of undecayed','number of nuclei','number of radium','unstable nuclei','undecayed nuclei','proportional','λn']],[['a = λn','a=λn','a = -λn','a=-λn','dn/dt']]]],
    ['IP2','radium has a large half-life, so unstable nuclei are present in the sample for a long time', [[['half-life','half life','halflife'],['long','large','2000','thousand','high','very']],[['unstable nuclei','undecayed nuclei','radium nuclei','nuclei'],['long time','long period','many years','thousands of years','very slowly','a long while']]]],
    ['IP3','when a nucleus decays there is a (small) decrease in mass Δm (accept binding energy increasing)', [[['mass'],['decrease','lost','loss','less','smaller','reduc','defect','converted','released']],[['binding energy'],UPW]]],
    ['IP4','energy is released according to ΔE = c²Δm', [[['c2','c^2','c squared','e = mc','e=mc','speed of light squared']]]],
    ['IP5','Δm is small but c is large, so a significant amount of energy is released', [[['speed of light','c2','c squared','c^2','value of c'],['large','big','huge','high','enormous','very fast']],[['small','tiny'],['mass','δm'],['large','lot','significant','big','huge'],['energy']]]],
    ['IP6','energy released by the decay becomes kinetic energy of the atoms in the sample (hence it is above the temperature of the surroundings)', [[['kinetic energy of the atoms','kinetic energy of atoms','kinetic energy of the particles','kinetic energy of the sample','thermal energy of the sample','internal energy','heats the sample','heats up the sample','warms the sample','heating the sample','sample is heated','sample warms','above the temperature','hotter than','higher temperature than','warmer than']]]]
  ],
  ex: {
    s: ['Radium has a very long half-life.',
        'All the radium nuclei decay at the same time, after one half-life.',
        'Each time a nucleus decays, there is a small decrease in mass.',
        'This mass is converted to energy using ΔE = c²Δm.',
        'The energy makes the sample hotter than its surroundings.'],
    credit: {IP2:[0], IP3:[2], IP4:[3], IP6:[4]},
    missing: {IP1:'Never says why the decays keep going: the activity depends on the number of unstable nuclei (A = λN), and they are present for a long time.', IP5:'Never says why the energy is significant even though Δm is small: c² is very large.'},
    wrong: {1:'Decay is random: in each half-life only half of the remaining nuclei decay. If they all decayed at once, the energy would not be released over a long time.'},
    rb: 1, r: 1, rwhy: 'Four indicative points allow at most 1 linkage mark (mark scheme table), and the answer is linked, so it gets 1. The wrong statement in sentence 2 earns nothing, but it doesn’t cost a mark.'
  },
  prompts: [['A long time','What does the long half-life mean for the number of unstable nuclei, and so for the rate of decay?'],['Where the energy comes from','What happens to the mass in each decay, and which equation links it to the energy?'],['Significant energy','Why is the energy significant even though Δm is small, and where does it go in the sample?']]
});

defQ('a2-9PH0-03-nov-2021_q4~b', {
  shape: 'One chain: fixed probability → predictable for many nuclei → fraction λ each second → A = λN → N falls exponentially → so does the rate',
  text: `Radioactive decay is often described in textbooks as a spontaneous, random process.
Explain why there is an exponential decrease in the rate of decay for a sample containing a large number of unstable nuclei.`,
  decode: [
    [1,'The chance that one nucleus decays in the next second','Each nucleus has a fixed probability of decaying, λ.'],
    [1,'Why a large number of nuclei matters','For a large sample, the random decays give a predictable pattern.'],
    [1,'What fraction of the nuclei decay each second','The fraction decaying each second equals the decay constant λ.'],
    [1,'How the number decaying depends on the number left','A = λN: the activity is proportional to the number of unstable nuclei.'],
    [1,'What happens to N, and so to the rate of decay','N decreases exponentially (N = N₀e^−λt), so the rate of decay does too.'],
    [0,'Which type of radiation is emitted','Not relevant to why the decrease is exponential.'],
    [0,'How to measure the count rate with a Geiger–Müller tube','The question asks for an explanation, not a method.'],
    [0,'What “spontaneous” means','That was part (a). Here you explain the exponential decrease.']
  ],
  ok: [
    ['p1','Each nucleus has a fixed probability, λ, of decaying in the next second.','IP1'],
    ['p2','With a large number of nuclei, the random decays give a predictable pattern.','IP2'],
    ['p3','So the fraction of the nuclei decaying each second is equal to the decay constant λ.','IP3'],
    ['p4','So the number of nuclei decaying each second depends on the number of unstable nuclei left: A = λN.','IP4'],
    ['p5','So the number of undecayed nuclei decreases exponentially with time, N = N₀e^−λt.','IP5'],
    ['p6','So the rate of decay also decreases exponentially, A = A₀e^−λt.','IP6']
  ],
  wrong: [
    ['x1','Each nucleus is more likely to decay as it gets older.','Wrong: the probability of a nucleus decaying is fixed. It doesn’t depend on how long the nucleus has existed.',['more likely to decay[^.;]*(older|time|longer|age)','probability[^.;]*(increase|grow|rise|goes up)']],
    ['x2','The rate of decay decreases because the nuclei run out of energy.','Wrong: the rate falls because there are fewer unstable nuclei left to decay, not because each nucleus is weaker.',['run(s)? out of energy','(nuclei|nucleus)[^.;]*(tired|weaker|lose energy)']],
    ['x3','After two half-lives, all the nuclei have decayed.','Wrong: after each half-life, half of the remaining nuclei are left. After two half-lives a quarter are still undecayed.',['two half.lives[^.;]*(all|every)','all (of )?the nuclei (have )?decayed']]
  ],
  irr: [
    ['i1','Alpha, beta and gamma radiation have different penetrating powers.','True, but which radiation is emitted doesn’t explain the exponential decrease.'],
    ['i2','A Geiger–Müller tube can be used to measure the count rate.','True, but the question asks why the decrease is exponential, not how to measure it.']
  ],
  chains: [['Probability to exponential','p1 p2|p3|p4|p5|p6']],
  concl: null,
  gaps: [
    ['p3','Missing link: what does a fixed probability mean for a large sample, each second?', [['fraction or proportion',['fraction','proportion','percentage']],['equal to λ / constant',['λ','decay constant','lambda','constant','same']]]],
    ['p5','Missing link: what happens to the number of unstable nuclei over time?', [['the number of nuclei',['number of','nuclei']],['decreases exponentially',['exponential']]]]
  ],
  ms: [
    ['IP1','there is a fixed probability (λ) of an individual nucleus undergoing decay (in the next second)', [[['probability','chance','likelihood'],['fixed','constant','same','λ','decay constant','lambda']]]],
    ['IP2','for a sample with a large number of unstable nuclei there is a predictable pattern', [[['large number','many nuclei','lots of nuclei','large sample','large numbers','many unstable','lot of nuclei','lots of unstable'],['predictable','pattern','statistic','average','predict']]]],
    ['IP3','the fraction of nuclei decaying in the next second is equal to the decay constant (λ)', [[['fraction','proportion','percentage'],['λ','decay constant','lambda','constant','same']]]],
    ['IP4','hence the number of nuclei decaying (in the next second) depends on the number of (unstable) nuclei, or activity = λN', [[['number decaying','number of nuclei decaying','number of decays','activity','rate of decay','decay rate','decays per second','decaying each second','decaying per second'],['proportional','depends','number of unstable','number of undecayed','λn','remaining','left']],[['a = λn','a=λn','a = -λn','dn/dt = -λn']]]],
    ['IP5','the number of unstable nuclei decreases exponentially (with time), or N = N₀e^−λt', [[['number of unstable','number of undecayed','number of nuclei','number of radioactive','unstable nuclei','undecayed nuclei','nuclei remaining','remaining nuclei','n0','n = n'],['exponential','e-λt','e^-λt','e^−λt']]]],
    ['IP6','so the rate of decay decreases exponentially (with time), or rate of decay = A₀e^−λt', [[['rate of decay','decay rate','activity','number decaying','number of decays','decays per second','a = a','a0'],['exponential','e-λt','e^-λt']]]]
  ],
  ex: {
    s: ['Each nucleus has a fixed probability of decaying in the next second.',
        'With a large number of nuclei, the decay follows a predictable pattern.',
        'Each nucleus is more likely to decay as it gets older.',
        'The activity depends on how many nuclei are left.',
        'So the activity decreases exponentially.'],
    credit: {IP1:[0], IP2:[1], IP4:[3], IP6:[4]},
    missing: {IP3:'Never says that the fraction of nuclei decaying each second is equal to λ.', IP5:'Never says that the number of unstable nuclei decreases exponentially, which is why the activity does.'},
    wrong: {2:'The probability of decay is fixed: a nucleus is no more likely to decay because it is older. This contradicts the first sentence.'},
    rb: 1, r: 1, rwhy: 'Four indicative points allow at most 1 linkage mark (mark scheme table), and the answer is linked, so it gets 1. The wrong statement in sentence 3 earns nothing, but it doesn’t cost a mark.'
  },
  prompts: [['Probability','What is fixed for each nucleus, and what does a large number of nuclei give you?'],['Each second','What fraction of the nuclei decay each second, and how does the activity depend on N?'],['Exponential','What happens to N over time, and so to the rate of decay?']]
});

defQ('a2-9PH0-02-nov-2021_q13', {
  shape: 'Two chains: getting nuclei close enough (charge, temperature, kinetic energy) and keeping it going (density, collision rate)',
  text: `The energy radiated by stars is released by nuclear fusion.
Explain the conditions required to bring about and maintain nuclear fusion in stars.`,
  decode: [
    [1,'Why nuclei don’t fuse easily','Nuclei are all positively charged, so there is a large repulsive force between them.'],
    [1,'The temperature needed','A very high temperature is the first condition.'],
    [1,'What the high temperature gives the nuclei','A high kinetic energy, enough to overcome the repulsion.'],
    [1,'How close nuclei must get to fuse','Close enough for the strong force to act.'],
    [1,'The density needed, and why','A very high density makes the collision rate high enough to sustain fusion.'],
    [0,'The energy released, using ΔE = c²Δm','The question asks for the conditions, not the energy released.'],
    [0,'How fusion reactors on Earth hold the plasma','The question is about stars.'],
    [0,'The life cycle of a star after the main sequence','Not asked.']
  ],
  ok: [
    ['r1','Nuclei are all positively charged, so there is a large electrostatic repulsion between them.','IP2'],
    ['t1','So fusion needs a very high temperature.','IP1'],
    ['t2','At such a high temperature the nuclei have a high kinetic energy, enough to overcome the repulsion.','IP3'],
    ['t3','The nuclei can then get close enough for the strong force to act, and they fuse.','IP4'],
    ['d1','Fusion also needs a very high density of nuclei in the core.','IP5'],
    ['d2','So the collision rate is high enough to keep fusion going.','IP6']
  ],
  wrong: [
    ['x1','The high temperature removes the charge on the nuclei, so they no longer repel.','Wrong: nuclei keep their positive charge at any temperature. The high temperature gives them enough kinetic energy to overcome the repulsion.',['(remov|lose|loses|losing|neutralis|neutraliz|cancel)[^.;]*charge','no longer (repel|repul)'],{neg:false}],
    ['x2','Gravity pulls the nuclei together and overcomes the repulsion between them.','Wrong: gravity acts on the star as a whole and makes the core dense. It is the high kinetic energy of the nuclei that overcomes the repulsion between two nuclei.',['gravit[^.;,]*overcom']],
    ['x3','The nuclei attract each other electrostatically, so they fuse when they meet.','Wrong: nuclei are all positively charged, so the electrostatic force between them is a repulsion.',['(nuclei|protons)[^.;]*attract each other','electrostatic(ally)? attract']]
  ],
  irr: [
    ['i1','Each fusion reaction releases energy because the mass of the products is less than the mass of the nuclei that fuse.','True, but it is where the energy comes from, not a condition for fusion.'],
    ['i2','Most of a star’s life is spent on the main sequence.','True, but not relevant to the conditions for fusion.']
  ],
  chains: [['Getting close enough','r1 t1|t2|t3'],['Keeping it going','d1|d2']],
  concl: null,
  gaps: [
    ['t2','Missing link: what does the high temperature give the nuclei, and why do they need it?', [['high kinetic energy',['kinetic','fast','speed','energy']],['overcome the repulsion',['overcome','overcom']]]],
    ['d2','Missing link: why does a high density keep fusion going?', [['nuclei collide often',['collision','collide']],['enough to keep it going',['sustain','maintain','keep','continu','enough']]]]
  ],
  ms: [
    ['IP1','requires a (very) high temperature', [[['temperature'],['high','very','extreme','huge','million','10^7']],[['very hot','extremely hot','so hot','really hot']]]],
    ['IP2','nuclei all have positive charge, leading to a large repulsive force between nuclei', [[['positive','like charge','same charge','both charged'],['repul','repel']]]],
    ['IP3','at high temperature nuclei have high kinetic energy, sufficient to overcome the repulsion', [[['kinetic','fast','speed','velocit','energy'],['overcome','overcom','get past','greater than the repulsion']]]],
    ['IP4','nuclei must get close enough to fuse (accept close enough for the strong force)', [[['close','near','within range','short range','small separation','10^-15','10-15'],['fuse','fusion','strong force','strong nuclear','combine','join']]]],
    ['IP5','requires a (very) high density', [[['density','dense','densely'],['high','very','extreme','huge','great','large']],[['densely packed','very dense','extremely dense']]]],
    ['IP6','collision rate must be high enough to sustain fusion', [[['collision rate','rate of collision','collision frequency','frequency of collision','number of collisions','collisions per second','frequent','often','many collisions','more collisions','lots of collisions','regularly'],COLLW]]]
  ],
  ex: {
    s: ['The core of the star must be at a very high temperature.',
        'Nuclei are positively charged, so they repel each other.',
        'The high temperature removes the charge on the nuclei, so they no longer repel.',
        'The nuclei can then get close enough to fuse.',
        'There must be lots of nuclei in the core so that fusion keeps going.'],
    credit: {IP1:[0], IP2:[1], IP4:[3]},
    missing: {IP3:'Never gives the real reason the nuclei can get close: their high kinetic energy is enough to overcome the repulsion.', IP5:'“Lots of nuclei” is not the same as a very high density.', IP6:'Never says that the collision rate must be high enough to sustain fusion.'},
    wrong: {2:'Nuclei keep their charge at any temperature. The high temperature gives them a high kinetic energy, which is what overcomes the repulsion.'},
    rb: 1, r: 1, rwhy: 'Three indicative points allow at most 1 linkage mark (mark scheme table), and the answer is linked, so it gets 1. The wrong statement in sentence 3 earns nothing, but it doesn’t cost a mark: it just leaves a gap where the kinetic energy point should be.'
  },
  prompts: [['The problem','Why don’t nuclei fuse easily? Think about their charge.'],['Temperature','What does a very high temperature give the nuclei, and what does that let them do?'],['Keeping it going','What else must be high in the core, and why does that keep fusion going?']]
});

// Topic 5.5 – Oscillations (home papers)

defQ('a2-9PH0-03-oct-2020_q9~a', {
  shape: 'Two chains: the cone (a.c. → force on the coil → force reverses at the same frequency) and the box (forced oscillation → resonance)',
  text: `A simple loudspeaker consists of a cone, a coil of wire and a magnet. The cone and coil are attached to each other and are free to move. An alternating current in the coil causes the cone to oscillate. The loudspeaker is mounted in a wooden box. A cross-section through the loudspeaker is shown.
[img:speaker]
A student made the following observations:
- when an alternating potential difference (p.d.) is applied to the coil, the cone oscillates
- the frequency of oscillation is the same as the frequency of the p.d.
- at particular frequencies, the box vibrates with a large amplitude.
Explain these observations.`,
  decode: [
    [1,'What the alternating p.d. does in the coil','It causes an alternating current in the coil.'],
    [1,'Why the coil feels a force','It is a current-carrying conductor in the field of the magnet.'],
    [1,'Why the cone oscillates at the frequency of the p.d.','The current alternates, so the force reverses direction at the same frequency.'],
    [1,'How the loudspeaker affects the box','It forces the box to oscillate: a forced oscillation.'],
    [1,'What is special about the particular frequencies','There the driving frequency equals the natural frequency, so resonance gives maximum energy transfer and a large amplitude.'],
    [0,'How the cone produces sound waves in the air','The observations are about the cone and the box moving, not the sound.'],
    [0,'Why the magnet is made in this shape','Not one of the observations.'],
    [0,'Calculating the wavelength of the sound','No numbers are given.']
  ],
  ok: [
    ['c1','The alternating p.d. causes an alternating current in the coil.','IP1'],
    ['c2','The coil is a current-carrying conductor in the magnetic field of the magnet, so it experiences a force.','IP2'],
    ['c3','The current alternates, so the force changes direction at the same frequency as the p.d. and drives the cone back and forth.','IP3'],
    ['b1','The loudspeaker forces the box into oscillation.','IP4'],
    ['b2','At particular frequencies, the driving frequency is equal to the natural frequency of the box.','IP5'],
    ['b3','So resonance occurs: there is a maximum transfer of energy and the box vibrates with maximum amplitude.','IP6']
  ],
  wrong: [
    ['x1','The force on the coil is always in the same direction.','Wrong: the current alternates, so the force on the coil reverses direction every half cycle. That is why the cone moves back and forth.',['always (in|acts in) the same direction','force[^.;]*(constant|always) (in )?(one|the same) direction']],
    ['x2','The magnet attracts the cone because the cone is made of iron.','Wrong: the force acts on the current-carrying coil in the magnetic field, not on the cone itself.',['(cone|it) is (made of )?(iron|steel|magnetic)','magnet attracts the cone']],
    ['x3','A direct current would make the cone oscillate in the same way.','Wrong: a direct current gives a force in one direction only, so the cone would move once and stay there.',['direct current[^.;]*(oscillat|vibrat|same way)']]
  ],
  irr: [
    ['i1','A loudspeaker transfers energy electrically to the surroundings as sound.','True, but it doesn’t explain any of the observations.'],
    ['i2','Sound is a longitudinal wave.','True, but the observations are about how the cone and the box move.']
  ],
  chains: [['The cone','c1|c2|c3'],['The box','b1|b2|b3']],
  concl: null,
  gaps: [
    ['c3','Missing link: why does the cone oscillate at the frequency of the p.d.?', [['the force reverses',['changes direction','reverses','back and forth','alternat','opposite direction']],['same frequency',['same frequency','frequency of the p.d','frequency of the current']]]],
    ['b2','Missing link: what is special about the particular frequencies?', [['natural frequency',['natural frequency']],['equal to the driving frequency',['equal','same','match']]]]
  ],
  ms: [
    ['IP1','alternating p.d. causes an alternating current in the coil (or: current in the coil causes a magnetic field)', [[['alternating current','a.c. in','current alternates','current changes direction','current reverses','alternating current in'],['coil','p.d','pd','potential difference','voltage']],[['current'],['magnetic field'],['produce','create','cause','sets up','generate']]]],
    ['IP2','a current-carrying conductor in a magnetic field experiences a force (or: the coil’s field interacts with the permanent magnet’s field)', [[['current','conductor','coil','wire'],['magnetic field','field of the magnet','field of a magnet'],['force']],[['field'],['interact','combine'],['magnet']]]],
    ['IP3','the current is alternating, so the force changes direction with the current (same frequency), or the alternating current drives the cone at the frequency of the p.d.', [[['force'],['changes direction','reverses','back and forth','opposite direction','switches direction','force alternates','alternating force','force also alternates']],[['cone','coil'],['frequency of the p.d','frequency of the pd','same frequency','frequency of the current','frequency of the supply','frequency of the a.c']]]],
    ['IP4','the loudspeaker forces the box into oscillation', [[['box'],['forced','driven','drives','forces','makes the box','causes the box','force the box'],['oscillat','vibrat']]]],
    ['IP5','(at certain frequencies) the frequency of oscillation equals the natural frequency (of the box / the air in the box)', [[['natural frequency'],['equal','same','match','close']]], {neg:true}],
    ['IP6','maximum energy is transferred and the amplitude of vibration of the box increases (or: resonance occurs and the amplitude increases)', [[['energy'],['maximum','max','most','greatest'],['amplitude','vibrat','oscillat']],[['resonan'],['amplitude'],UPW.concat(['large','maximum','big'])]]]
  ],
  ex: {
    s: ['The alternating potential difference makes an alternating current in the coil.',
        'The coil is in the magnetic field of the magnet, so it feels a force.',
        'The force on the coil is always in the same direction.',
        'The cone makes the box vibrate.',
        'At some frequencies the box resonates, so it vibrates with a large amplitude.'],
    credit: {IP1:[0], IP2:[1], IP4:[3], IP6:[4]},
    missing: {IP3:'Never explains why the cone oscillates at the frequency of the p.d.: the current alternates, so the force changes direction at the same frequency.', IP5:'Uses the word resonance but never says when it happens: when the driving frequency equals the natural frequency of the box.'},
    wrong: {2:'The current alternates, so the force reverses every half cycle. A force always in the same direction could not make the cone oscillate.'},
    rb: 1, r: 1, rwhy: 'Four indicative points allow at most 1 linkage mark (mark scheme table), and the answer is linked, so it gets 1. The wrong statement in sentence 3 earns nothing, but it doesn’t cost a mark. It does break the first chain: the answer never explains the first two observations.'
  },
  prompts: [['The coil','What does the alternating p.d. do in the coil, and why does the coil feel a force?'],['The frequency','Why does the cone oscillate at the same frequency as the p.d.?'],['The box','What does the loudspeaker do to the box, and what happens at the particular frequencies?']]
});

defQ('a2-9PH0-03-jun-2017_q11~d', {
  shape: 'Two chains: induction (flux change → e.m.f. → current → force on B) and resonance (same natural frequency → resonance)',
  text: `Identical bar magnets are suspended from identical springs, with the North pole of each magnet inside a coil of wire as shown. The two coils are connected together with conducting leads.
[img:magcoils]
Magnet A is displaced so that it oscillates vertically. The North pole of magnet A moves into and out of the coil of wire with simple harmonic motion. As this motion continues, magnet B starts to oscillate. The amplitude of oscillation of magnet B increases over time.
Explain why magnet B starts to oscillate with an increasing amplitude.`,
  decode: [
    [1,'What happens in the first coil as magnet A moves','The magnetic flux linkage of the coil changes.'],
    [1,'What a changing flux linkage does','It induces an e.m.f. in the coil.'],
    [1,'Why there is a current in the second coil','The coils are connected, so the induced e.m.f. drives a current through both.'],
    [1,'How magnet B is made to move','The current in its coil exerts a force on magnet B, driving it into oscillation.'],
    [1,'Why the amplitude of B keeps growing','Both mass–spring systems have the same natural frequency, so resonance occurs.'],
    [0,'Calculating the frequency of the oscillations','That was part (c). Here you explain.'],
    [0,'Why the springs are joined in series','Not part of this set-up.'],
    [0,'The direction of the current using Fleming’s right-hand rule','You don’t need the direction to explain the oscillation.']
  ],
  ok: [
    ['m1','As magnet A moves into and out of its coil, the magnetic flux linkage of the coil changes.','IP1'],
    ['m2','The changing flux linkage induces an e.m.f. in the coil.','IP2'],
    ['m3','The coils are connected, so the induced e.m.f. causes a current in both coils.','IP3'],
    ['m4','The current in the second coil exerts a force on magnet B, driving it into oscillation.','IP4'],
    ['r1','Both mass–spring systems are identical, so they have the same natural frequency.','IP5'],
    ['r2','So resonance occurs, and the amplitude of magnet B increases.','IP6']
  ],
  wrong: [
    ['x1','Magnet A attracts magnet B through the conducting leads.','Wrong: magnetism doesn’t travel along the leads. A current does, and that current in the second coil exerts a force on magnet B.',['magnet a (attracts|pulls|repels|pushes) magnet b','(magnetism|magnetic field)[^.;]*(through|along) the (leads|wires)']],
    ['x2','The induced current in the coils is a direct current.','Wrong: magnet A moves in and out, so the flux linkage increases and decreases and the induced current keeps reversing.',['direct current','induced current[^.;]*(one|the same) direction']],
    ['x3','Magnet B oscillates at a higher frequency than magnet A.','Wrong: B is driven at A’s frequency, which equals its own natural frequency. That is why the amplitude grows.',['b[^.;]*(higher|greater|faster|lower|smaller) frequency']]
  ],
  irr: [
    ['i1','The springs obey Hooke’s law.','True, but it doesn’t explain why magnet B starts to oscillate.'],
    ['i2','The coils are made of insulated copper wire.','True, but not relevant to the explanation.']
  ],
  chains: [['Induction','m1|m2|m3|m4'],['Resonance','r1|r2']],
  concl: null,
  gaps: [
    ['m3','Missing link: how does the e.m.f. in the first coil affect the second coil?', [['a current',['current']],['in both coils / the second coil',['both coils','second coil','other coil','connected','circuit']]]],
    ['r1','Missing link: why does the amplitude of B keep increasing?', [['natural frequency, period or frequency',['frequency','period']],['the same for both',['same','equal','identical','match']]]]
  ],
  ms: [
    ['IP1','as magnet A moves, its coil experiences a change of magnetic flux (linkage)', [[['flux'],['change','changing','cut','vary','varies','varying']]]],
    ['IP2','the change in magnetic flux linkage induces an e.m.f. in the coil', [[['induce','induction'],['e.m.f','emf','voltage','p.d','potential difference']]]],
    ['IP3','the (induced) e.m.f. causes a current in both coils', [[['current'],['both coils','second coil','other coil','coil b','b\'s coil','coil of b','coil around b','circuit','leads','connected','coils']]]],
    ['IP4','the current in the second coil causes a force to act on magnet B, driving magnet B into oscillation', [[['force','pushes','pulls','repels','attracts'],['magnet b','on b','b to','b into','second magnet','other magnet']]]],
    ['IP5','both mass–spring systems have the same period / frequency', [[['same','equal','identical'],['period','frequency']]], {neg:true}],
    ['IP6','resonance occurs (and magnet B oscillates with increasing amplitude)', [[['resonan']]]]
  ],
  ex: {
    s: ['As magnet A moves into and out of its coil, the flux linkage of the coil changes.',
        'This induces an emf in the coil.',
        'Magnet A attracts magnet B through the conducting leads.',
        'Both magnets have the same mass on the same kind of spring, so they have the same frequency.',
        'So resonance occurs and the amplitude of B increases.'],
    credit: {IP1:[0], IP2:[1], IP5:[3], IP6:[4]},
    missing: {IP3:'Never says that the induced e.m.f. drives a current through both coils.', IP4:'Never says how B is pushed: the current in the second coil exerts a force on magnet B.'},
    wrong: {2:'Magnetism doesn’t travel along the leads. A current does, and the current in the second coil is what exerts a force on magnet B.'},
    rb: 1, r: 1, rwhy: 'Four indicative points allow at most 1 linkage mark (mark scheme table), and the answer is linked, so it gets 1. The wrong statement in sentence 3 earns nothing, but it doesn’t cost a mark. It is where the current and the force should be.'
  },
  prompts: [['The first coil','What happens to the flux linkage of the first coil as A moves, and what does that induce?'],['The second coil','How does that affect the second coil and magnet B?'],['Growing amplitude','Why does the amplitude of B keep increasing?']]
});
// ---------- Unit 4 (added 10 Dec 2026) ----------

// Topic 4.3 – Further mechanics

defQ('a2-9PH0-03-jun-2024_q8~a', {
  shape: 'Two chains: energy (elastic → kinetic → some lost in the collision → gravitational) and momentum (clay has momentum → conserved in the collision)',
  text: `A student investigated the behaviour of a pendulum. The student used a ‘spring gun’ to fire a small sphere of modelling clay at the wooden pendulum bob, as shown in Figure 1. The clay stuck to the pendulum bob, which swung to one side, as shown in Figure 2.
[img:springgun]
Describe how the principle of energy conservation and the principle of momentum conservation apply to this situation.
Consider the situation from the instant the spring gun is released to the instant the bob reaches its maximum height.`,
  decode: [
    [1,'Where the clay’s kinetic energy comes from','Elastic potential energy in the spring is transferred to kinetic energy of the clay.'],
    [1,'What the clay has before it hits the bob','It is moving, so it has momentum.'],
    [1,'What happens to the momentum in the collision','Momentum is conserved when the clay hits the bob.'],
    [1,'What happens to the kinetic energy in the collision','Kinetic energy is transferred to the bob, but the collision is inelastic, so some becomes thermal energy.'],
    [1,'What happens as the bob swings up','At the maximum height all the kinetic energy has become gravitational potential energy.'],
    [0,'Calculating the time period of the pendulum','That is part (b). Here you describe the conservation laws.'],
    [0,'Why the clay sticks to the bob','The question tells you it sticks. Why it sticks isn’t part of the conservation laws.'],
    [0,'The forces on the bob at its maximum height','The question asks about energy and momentum, not forces.']
  ],
  ok: [
    ['e1','When the spring gun is released, elastic potential energy in the spring is transferred to kinetic energy of the clay.','IP1'],
    ['m1','The moving clay has momentum before it hits the bob.','IP2'],
    ['m2','Momentum is conserved when the clay hits the bob, so the bob and clay move off together.','IP3'],
    ['e2','In the collision, kinetic energy is transferred from the clay to the bob.','IP4'],
    ['e3','The collision is inelastic: some kinetic energy is transferred to thermal energy as the clay deforms.','IP5'],
    ['e4','At the maximum height of the bob, all the kinetic energy after the collision has been transferred to gravitational potential energy.','IP6']
  ],
  wrong: [
    ['x1','Momentum is not conserved because the clay sticks to the bob.','Wrong: momentum is conserved in every collision when there is no external force, whether the objects stick together or not. It is kinetic energy that is not conserved.',['momentum (is not|isn.t) conserved'],{neg:false}],
    ['x2','The collision is elastic, so no kinetic energy is lost.','Wrong: the clay sticks to the bob, so the collision is inelastic. Some kinetic energy is transferred to thermal energy.',['(collision|it) is elastic','(?<!in)elastic collision'],{neg:false}],
    ['x3','Kinetic energy is conserved when the clay hits the bob.','Wrong: kinetic energy is not conserved in an inelastic collision. Total energy is, but some of it becomes thermal energy.',['kinetic energy is conserved','k\\.?e\\.? is conserved']]
  ],
  irr: [
    ['i1','The time period of a pendulum depends on its length.','True, but it has nothing to do with energy and momentum conservation here.'],
    ['i2','Modelling clay is soft and sticky.','True, but describing the clay doesn’t apply either conservation law.']
  ],
  chains: [['Energy','e1|e2 e3|e4'],['Momentum','m1|m2']],
  concl: null,
  gaps: [
    ['m2','Missing link: what happens to the momentum when the clay hits the bob?', [['momentum',['momentum']],['is conserved',['conserved','the same','equal']]]],
    ['e3','Missing link: is all the kinetic energy passed on in the collision?', [['inelastic / not conserved',['inelastic','not conserved','not all']],['thermal energy',['thermal','heat','internal','sound']]]]
  ],
  ms: [
    ['IP1','elastic P.E. (of the spring) is transferred to K.E. of the modelling clay', [[['elastic potential','elastic strain','elastic energy','energy stored in the spring','energy in the spring','elastic store','elastic p.e','strain energy','spring\'s energy'],['kinetic','k.e']]]],
    ['IP2','clay has momentum before hitting the bob', [[['clay'],['momentum'],['before','has momentum','carries momentum','initial','moving']]]],
    ['IP3','momentum is conserved when the clay hits the bob', [[['momentum'],['conserved','is the same','stays the same','total momentum','equal']]], {neg:true}],
    ['IP4','K.E. is transferred from the clay to the bob', [[['kinetic','k.e'],['to the bob','to the pendulum','from the clay','clay to','bob gains','gives the bob']]]],
    ['IP5','collision is inelastic, or K.E. is not conserved, or in the collision (some) energy is transferred to thermal energy', [[['inelastic']],[['kinetic','k.e'],['not conserved','lost','is not','some']],[['thermal','heat','internal','sound'],['collision','clay','sticks','impact','deform']]]],
    ['IP6','at the maximum height / displacement of the bob all the K.E. (after the collision) has been transferred to gravitational P.E.', [[['gravitational','g.p.e','gpe'],['maximum height','highest','top','maximum displacement','stops','at rest','all the kinetic','all of the kinetic','all its kinetic']]]]
  ],
  ex: {
    s: ['When the spring gun is released, the elastic potential energy of the spring is transferred to kinetic energy of the clay.',
        'The clay has momentum before it hits the bob.',
        'Momentum is not conserved because the clay sticks to the bob.',
        'The collision is inelastic.',
        'The bob and clay swing up until all the kinetic energy has become gravitational potential energy.'],
    credit: {IP1:[0], IP2:[1], IP5:[3], IP6:[4]},
    missing: {IP3:'Never says that momentum is conserved in the collision. The only sentence about it says the opposite.', IP4:'Never says that kinetic energy is transferred from the clay to the bob in the collision.'},
    wrong: {2:'Momentum is conserved in the collision, even though the clay sticks. It is kinetic energy that is not conserved.'},
    rb: 1, r: 1, rwhy: 'Four indicative points allow at most 1 linkage mark (mark scheme table), and the answer is linked, so it gets 1. The wrong statement in sentence 3 earns nothing, but it doesn’t cost a mark.'
  },
  prompts: [['The spring gun','What energy transfer happens when the spring gun is released? What does the moving clay have?'],['The collision','What happens to the momentum and to the kinetic energy when the clay hits the bob?'],['The swing','What has happened to the kinetic energy when the bob reaches its maximum height?']]
});

defQ('a2-9PH0-03-jun-2019_q8~b', {
  shape: 'Two chains: momentum (no external force → conserved → A’s momentum passes to B → A stops) and energy (elastic → kinetic energy conserved → all of A’s kinetic energy goes to B)',
  text: `In the sport of curling, two teams of ‘curlers’ take turns sliding polished granite stones across an ice surface towards a circular target marked on the ice.
Stone B is stationary. Stone A travels towards the target and makes a direct hit on stone B. Both stones have mass m.
The collision is elastic. Just before the collision stone A has a velocity v. After the collision stone B moves off with velocity v.
Discuss how the relevant conservation laws apply to this collision.`,
  decode: [
    [1,'Why the conservation of momentum applies here','On ice there is minimal friction, so the external forces are negligible.'],
    [1,'What happens to the momentum','Momentum is conserved: A’s momentum before equals B’s (and A’s) momentum after.'],
    [1,'What this means for stone A','B moves off with velocity v, so A must be at rest after the collision.'],
    [1,'What “elastic” tells you','Kinetic energy is conserved in an elastic collision.'],
    [1,'Where stone A’s kinetic energy goes','All of A’s kinetic energy is transferred to stone B.'],
    [0,'Calculating the power of the curler','That is part (a). Here you discuss the conservation laws.'],
    [0,'Why sweeping the ice makes the stone travel further','That is part (c).'],
    [0,'What granite is made of','Not relevant to the conservation laws.']
  ],
  ok: [
    ['c1','The collision is on ice, so there is minimal friction and the external forces are negligible.','IP1'],
    ['c2','So momentum is conserved in the collision.','IP2'],
    ['c3','The momentum of stone A before the collision equals the momentum of stone B after the collision.','IP3'],
    ['c4','So stone A must be at rest after the collision.','IP4'],
    ['k1','The collision is elastic, so kinetic energy is conserved.','IP6'],
    ['k2','So all of the kinetic energy of stone A is transferred to stone B.','IP5']
  ],
  wrong: [
    ['x1','After the collision both stones move off together with velocity v/2.','Wrong: the question tells you B moves off with velocity v. With equal masses that means A stops. Moving off together would be an inelastic collision.',['(both|the two) stones?[^.;]*(together|v ?/ ?2|half)','v ?/ ?2']],
    ['x2','Momentum is not conserved because stone A stops.','Wrong: A stops because all its momentum has passed to B. The total momentum is the same before and after.',['momentum (is not|isn.t) conserved'],{neg:false}],
    ['x3','Some kinetic energy is transferred to heat in an elastic collision.','Wrong: in an elastic collision kinetic energy is conserved. None is transferred to heat.',['(heat|thermal|sound)[^.;]*(?<!in)elastic collision','(?<!in)elastic collision[^.;]*(heat|thermal|sound)']]
  ],
  irr: [
    ['i1','The curlers sweep the ice in front of the stone.','True, but sweeping happens before the collision. It isn’t a conservation law.'],
    ['i2','Granite is a very hard rock.','True, but not relevant to how the conservation laws apply.']
  ],
  chains: [['Momentum','c1|c2|c3|c4'],['Kinetic energy','k1|k2']],
  concl: null,
  gaps: [
    ['c4','Missing link: B moves off with velocity v, so what must stone A do?', [['stone A',['stone a','a must','a is','a stops','a comes']],['at rest / stops',['rest','stop','stationary','zero velocity']]]],
    ['k2','Missing link: kinetic energy is conserved, so where does all of A’s kinetic energy go?', [['all of the kinetic energy',['all']],['to stone B',['to stone b','to b']]]]
  ],
  ms: [
    ['IP1','(collision takes place on an ice surface so) there is minimal friction, or external forces are negligible', [[['friction','external force','external forces'],['minimal','negligible','no ','little','small','zero','none','very low']]]],
    ['IP2','momentum is conserved in the collision', [[['momentum'],['conserved']]], {neg:true}],
    ['IP3','the momentum of stone A before the collision equals the momentum of (A and) B after the collision', [[['momentum'],['before'],['after']]]],
    ['IP4','stone A must be at rest after the collision', [[['stone a','a is','a must','a comes','a stops','a will'],['rest','stationary','stops','stop','zero velocity','not moving']]]],
    ['IP5','all of the kinetic energy of stone A must have been transferred to stone B', [[['kinetic','k.e'],['all'],['to b','to stone b','b gains','b has all','b now has']]]],
    ['IP6','kinetic energy is conserved in an elastic collision', [[['kinetic','k.e'],['conserved']]], {neg:true}]
  ],
  ex: {
    s: ['Momentum is conserved in the collision.',
        'Stone A has momentum mv before the collision, and stone B has momentum mv after it.',
        'After the collision both stones move off together with velocity v/2.',
        'Kinetic energy is conserved because the collision is elastic.',
        'So stone A stops.'],
    credit: {IP2:[0], IP3:[1], IP6:[3], IP4:[4]},
    missing: {IP1:'Never says why momentum is conserved here: the ice gives minimal friction, so the external forces are negligible.', IP5:'Never says that all of A’s kinetic energy is transferred to B.'},
    wrong: {2:'B moves off with velocity v (the question says so). With equal masses, A must stop. Moving off together at v/2 would be an inelastic collision, and it contradicts sentence 5.'},
    rb: 1, r: 1, rwhy: 'Four indicative points allow at most 1 linkage mark (mark scheme table), and the answer is linked, so it gets 1. The wrong statement in sentence 3 earns nothing, but it doesn’t cost a mark.'
  },
  prompts: [['Momentum','Why can you use conservation of momentum here, and what does it tell you about stone A?'],['Elastic','What does “elastic” tell you about the kinetic energy?'],['Where it goes','Where does stone A’s kinetic energy go?']]
});

defQ('a2-9PH0-03-nov-2021_q6~a', {
  shape: 'One chain: resultant force towards the centre, constant → bottom (P > W) and top (P smaller) → P is the apparent weight → heavier at the bottom, lighter at the top',
  text: `The Enterprise is an amusement park ride. Riders sit in cars that are made to rotate in a vertical circle. The riders are in contact with their seats at all times during the ride.
The diagram shows the weight W of a rider and the push P from the seat on the rider at the top and bottom of the circular path.
[img:enterprise]
The rider moves from the bottom to the top of the circular path.
Explain how the apparent weight experienced by the rider would change.`,
  decode: [
    [1,'What resultant force a rider in a circle needs','A resultant (centripetal) force towards the centre of the circle.'],
    [1,'Whether that resultant force changes','The speed is constant, so the resultant force is constant; W is constant too.'],
    [1,'The forces at the bottom of the circle','P and W act in opposite directions, so P must be greater than W.'],
    [1,'The forces at the top of the circle','P and W act in the same direction, so P is smaller than at the bottom.'],
    [1,'What the apparent weight is','The push P from the seat is the weight the rider feels.'],
    [0,'Centrifugal force','There is no outward force on the rider. The resultant force points to the centre.'],
    [0,'Calculating the speed of the ride','No numbers are given.'],
    [0,'Whether the ride is safe without harnesses','That is part (b).']
  ],
  ok: [
    ['f1','The rider moves in a circle, so there is a resultant force on the rider towards the centre of the circle.','IP1'],
    ['f2','The rider moves at constant speed, so this resultant force is constant, and W is constant too.','IP2'],
    ['b1','At the bottom of the circle, P and W act in opposite directions, so P must be greater than W.','IP3'],
    ['t1','At the top of the circle, P and W act in the same direction, so P is less than at the bottom.','IP4'],
    ['a1','The push P from the seat is the apparent weight of the rider.','IP5'],
    ['a2','So the rider feels heavier at the bottom of the circle and lighter at the top.','IP6']
  ],
  wrong: [
    ['x1','Centrifugal force pushes the rider outwards, into the seat.','Wrong: there is no outward force. The seat pushes the rider towards the centre, giving the resultant force needed for circular motion.',['centrifugal','outward force','pushe?s?[^.;]*outwards']],
    ['x2','The rider’s weight is smaller at the top of the circle.','Wrong: the rider’s weight W = mg is the same everywhere. It is the apparent weight, P, that is smaller at the top.',['(?<!apparent )weight (w )?(is |gets |becomes )?(smaller|less|lower|decreases)[^.;]*top']],
    ['x3','At the top of the circle, P is greater than W.','Wrong: at the top P and W both act towards the centre, so P = resultant force − W. P is smaller at the top.',['top[^.;]*p (is|must be) (greater|larger|bigger|more)']]
  ],
  irr: [
    ['i1','The ride starts by moving in a horizontal circle.','True (the question says so), but it doesn’t explain how the apparent weight changes in the vertical circle.'],
    ['i2','The riders are in contact with their seats at all times.','True, but given in the question. It doesn’t explain the change.']
  ],
  chains: [['Bottom to top','f1 f2|b1 t1|a1|a2']],
  concl: null,
  gaps: [
    ['b1','Missing link: at the bottom, how does P compare with W, and why?', [['opposite directions',['opposite']],['P greater than W',['greater','larger','bigger','more']]]],
    ['a1','Missing link: what is the apparent weight?', [['the push P / contact force',['p ','push','seat','contact','reaction']],['is the apparent weight',['apparent weight','weight the rider feels','feels']]]]
  ],
  ms: [
    ['IP1','the rider experiences a resultant force acting towards the centre (of the circular path) (accept centripetal force)', [[['resultant','centripetal','net force'],['centre','center','centripetal']]]],
    ['IP2','this (resultant) force is constant, as the rider has a constant (angular) velocity, or the weight W is constant', [[['resultant','centripetal','net force'],['constant','same','does not change','doesn\'t change','unchanged']],[['weight'],['constant','same','does not change','unchanged']]]],
    ['IP3','at the bottom of the circle P and W act in opposite directions, so P must be greater than W', [[['bottom'],['greater','larger','bigger','more','exceed'],['p ','p>','push','seat','contact','reaction','normal']]]],
    ['IP4','at the top of the circle P and W act in the same direction, and so P must be less (than at the bottom of the circle)', [[['top'],['less','smaller','lower','reduced','decrease'],['p ','push','seat','contact','reaction','normal']]]],
    ['IP5','P is the weight the rider appears to have', [[['apparent weight','weight they feel','weight the rider feels','weight you feel','feels like'],['p ','push','seat','contact','reaction','normal','equal']]]],
    ['IP6','the rider would feel heavier at the bottom of the circle, or the rider would feel lighter at the top of the circle', [[['heavier','lighter'],['bottom','top']]]]
  ],
  ex: {
    s: ['The rider moves in a circle, so there is a centripetal force towards the centre.',
        'Centrifugal force pushes the rider outwards, into the seat.',
        'At the bottom, P and W act in opposite directions, so P must be greater than W.',
        'At the top, P and W act in the same direction, so P is smaller.',
        'So the rider feels heavier at the bottom.'],
    credit: {IP1:[0], IP3:[2], IP4:[3], IP6:[4]},
    missing: {IP2:'Never says that the resultant force (or the weight W) stays constant, which is why P has to change.', IP5:'Never says that P is the apparent weight, so the link from P to “feels heavier” is missing.'},
    wrong: {1:'There is no centrifugal (outward) force on the rider. The resultant force points to the centre of the circle.'},
    rb: 1, r: 1, rwhy: 'Four indicative points allow at most 1 linkage mark (mark scheme table), and the answer is linked, so it gets 1. The wrong statement in sentence 2 earns nothing, but it doesn’t cost a mark.'
  },
  prompts: [['The resultant force','Which way does the resultant force on the rider act, and does it change?'],['Bottom and top','At the bottom and at the top, how do P and W combine, so how big must P be?'],['Apparent weight','What is the apparent weight, and how does it change from bottom to top?']]
});

// Topic 4.4 – Electric and magnetic fields

defQ('ial-WPH14-jun-2021_q14', {
  shape: 'One chain: flux change → e.m.f. → current in the tube → its magnetic field → force opposing the magnet (Lenz) → equal and opposite force down on the tube',
  text: `A student carried out an investigation of Lenz’s law. A copper tube was suspended from a force meter, as shown.
[img:coppertube]
A magnet was released at the top of the tube. When the magnet was falling through the tube, there was an increased reading on the force meter.
Explain why there was an increased reading on the force meter.`,
  decode: [
    [1,'What the falling magnet does to the copper tube','The flux linked with the tube changes.'],
    [1,'What a changing flux linkage causes','An e.m.f. is induced.'],
    [1,'Why there is a current','The copper tube is a complete conducting path, so there is a current in the metal.'],
    [1,'What the current produces, and what that does to the magnet','The current produces a magnetic field, giving a force that opposes the motion of the magnet (Lenz’s law).'],
    [1,'Why the force meter reading goes up','The force on the magnet is upwards, so there is an equal and opposite downward force on the tube.'],
    [0,'Whether copper is magnetic','Copper is not magnetic. The effect comes from induced currents.'],
    [0,'The acceleration of the magnet without the tube','Not what the question asks.'],
    [0,'How a force meter works','You need to explain why the force on the tube increases, not how the meter measures it.']
  ],
  ok: [
    ['l1','As the magnet falls, the magnetic flux linked with the copper tube changes.','IP1'],
    ['l2','This induces an e.m.f. in the tube.','IP2'],
    ['l3','The tube is a complete conducting path, so there is a current in the copper.','IP3'],
    ['l4','The induced current produces its own magnetic field.','IP4'],
    ['l5','By Lenz’s law, this field exerts a force on the magnet that opposes its motion.','IP5'],
    ['l6','There is an upward force on the magnet, so there is an equal downward force on the tube, and the force meter reading increases.','IP6']
  ],
  wrong: [
    ['x1','The magnet is attracted to the copper because copper is magnetic.','Wrong: copper is not magnetic. The force comes from the current induced in the copper.',['copper is (a )?(magnetic|ferromagnetic)','copper[^.;]*(magnetised|magnetized)']],
    ['x2','The magnet falls faster through the tube, so the reading increases.','Wrong: the induced current opposes the motion, so the magnet falls more slowly through the tube.',['magnet[^.;]*falls? faster','magnet[^.;]*speeds? up']],
    ['x3','The induced current makes the tube heavier.','Wrong: the mass and weight of the tube don’t change. There is an extra downward force on the tube from the magnet.',['tube[^.;]*(heavier|gains? (mass|weight))','(mass|weight) of the tube (increases|goes up)']]
  ],
  irr: [
    ['i1','The force meter measures force in newtons.','True, but it doesn’t explain why the reading increases.'],
    ['i2','Without the tube, the magnet would fall with an acceleration of g.','True, but it doesn’t explain the extra force on the tube.']
  ],
  chains: [['Magnet to force meter','l1|l2|l3|l4|l5|l6']],
  concl: null,
  gaps: [
    ['l3','Missing link: why is there a current in the tube?', [['a current',['current']],['in the copper / tube',['tube','copper','metal']]]],
    ['l6','Missing link: how does a force on the magnet change the force on the tube?', [['force on the tube',['tube']],['downward / equal and opposite',['down','equal','opposite','third law']]]]
  ],
  ms: [
    ['IP1','change of flux linked to the copper tube (or surrounding metal)', [[['flux'],['change','changing','cut','varies','varying']]]],
    ['IP2','e.m.f. induced', [[['induce','induction'],['e.m.f','emf','voltage','p.d','potential difference']]]],
    ['IP3','full conducting path available, so current in the metal', [[['current'],['tube','copper','metal','eddy','conduct']]]],
    ['IP4','current produces a magnetic field', [[['current'],['magnetic field','field'],['produce','create','cause','sets up','generate','own']]]],
    ['IP5','(by Lenz’s law the) magnetic field (due to the induced current) produces a force (on the magnet) that opposes the motion of the magnet', [[['oppos','lenz','resist','slows'],['force','motion','fall','magnet']]]],
    ['IP6','upward force on the magnet, so (increased) downward force on the tube', [[['down','downward'],['tube','copper'],['force','pull','push']],[['third law','n3','3rd law'],['tube','force meter']]]]
  ],
  ex: {
    s: ['As the magnet falls, the flux linked with the copper tube changes.',
        'This induces an emf in the tube.',
        'The magnet falls faster through the tube, so the reading increases.',
        'By Lenz’s law, there is a force on the magnet that opposes its motion.',
        'So the force meter reading increases.'],
    credit: {IP1:[0], IP2:[1], IP5:[3]},
    missing: {IP3:'Never says there is a current in the copper (it is a complete conducting path).', IP4:'Never says that the current produces a magnetic field, which is what exerts the force on the magnet.', IP6:'Jumps from the force on the magnet to the reading. The link is an equal and opposite downward force on the tube.'},
    wrong: {2:'The induced current opposes the motion, so the magnet falls more slowly, not faster.'},
    rb: 1, r: 1, rwhy: 'Three indicative points allow at most 1 linkage mark (mark scheme table), and the answer is linked, so it gets 1. The wrong statement in sentence 3 earns nothing, but it doesn’t cost a mark.'
  },
  prompts: [['Induction','What does the falling magnet do to the flux linked with the tube, and what does that induce?'],['The current','Why is there a current, and what does it produce?'],['The forces','Which way is the force on the magnet, and how does that change the force on the tube?']]
});

defQ('ial-WPH14-oct-2020_q15~b(i)', {
  shape: 'One chain: alternating current → changing field in the core → changing flux linkage with the output coil → e.m.f. → current in the capacitor circuit → diode makes it one way',
  text: `The electronic mouse trap works by applying a large potential difference (p.d.) across two metal plates. The diagram shows part of the circuit for the electronic mouse trap.
[img:transformer]
The transformer T consists of two coils wound around a single iron core. An alternating p.d. is applied to the input coil and the output coil is connected, through a diode, to a capacitor.
Explain how applying a p.d. across the input coil causes the capacitor to charge.`,
  decode: [
    [1,'What the alternating p.d. does in the input coil','It causes an alternating current in the input coil.'],
    [1,'What the alternating current does in the iron core','It produces a varying magnetic field in the core.'],
    [1,'What happens at the output coil','There is a changing magnetic flux linkage with the output coil.'],
    [1,'What a changing flux linkage causes','An e.m.f. is induced, so there is a current in the complete capacitor circuit.'],
    [1,'Why the diode is needed','The diode only lets current through one way, so the capacitor charges.'],
    [0,'How the DC to AC converter works','You are told the p.d. is alternating. How it is made earns nothing.'],
    [0,'The turns ratio of the transformer','Not needed to explain why the capacitor charges.'],
    [0,'The energy stored in the capacitor','That is a later part.']
  ],
  ok: [
    ['t1','The alternating p.d. causes an alternating current in the input coil.','IP1'],
    ['t2','The alternating current produces a varying magnetic field in the iron core.','IP2'],
    ['t3','So there is a changing magnetic flux linkage with the output coil.','IP3'],
    ['t4','This induces an e.m.f. in the output coil.','IP4'],
    ['t5','The output coil, diode and capacitor form a complete circuit, so there is a current in the capacitor circuit.','IP5'],
    ['t6','The diode only allows current in one direction, so there is a direct current and the capacitor charges.','IP6']
  ],
  wrong: [
    ['x1','The current passes through the iron core from the input coil to the output coil.','Wrong: the two coils are not connected. Energy passes through the core as a changing magnetic field, which induces an e.m.f. in the output coil.',['current[^.;]*(through|via|along) the (iron )?core','core[^.;]*conducts?']],
    ['x2','A steady potential difference across the input coil would charge the capacitor in the same way.','Wrong: a steady p.d. gives a steady field, so the flux linkage with the output coil doesn’t change and no e.m.f. is induced (after it is switched on).',['(steady|constant|direct) (p\\.?d|current|voltage|potential difference)[^.;]*(would|also|same way)']],
    ['x3','The diode lets current flow in both directions.','Wrong: a diode only lets current through in one direction. That is why the capacitor charges instead of charging and discharging each cycle.',['diode[^.;]*both directions']]
  ],
  irr: [
    ['i1','A transformer with more turns on the output coil steps up the voltage.','True, but the number of turns doesn’t explain why the capacitor charges.'],
    ['i2','Iron is used for the core because it is easily magnetised.','True, but it is not one of the steps in the explanation.']
  ],
  chains: [['Input coil to capacitor','t1|t2|t3|t4|t5|t6']],
  concl: null,
  gaps: [
    ['t3','Missing link: what does the varying field in the core do at the output coil?', [['flux linkage',['flux']],['changes',['change','changing','varies','varying']]]],
    ['t6','Missing link: why does the capacitor charge, not charge and discharge each cycle?', [['the diode',['diode']],['one direction only',['one direction','one way','direct current','only allows']]]]
  ],
  ms: [
    ['IP1','(alternating p.d. produces an) alternating current in the input coil', [[['alternating current','current alternates','current changes direction','varying current','changing current'],['input','primary','first coil','coil']]]],
    ['IP2','(alternating / varying current produces) a varying magnetic field in the core (or in the second coil)', [[['magnetic field','field'],['varying','changing','alternating','varies','changes','alternates'],['core','iron','second coil','output coil']]]],
    ['IP3','there is a change in magnetic flux linkage with the (second) coil', [[['flux linkage','flux linked','flux linking'],['change','changing','varies','varying']],[['flux'],['output coil','second coil','secondary'],['change','changing','vary','cut']]]],
    ['IP4','e.m.f. induced', [[['induce','induction'],['e.m.f','emf','voltage','p.d','potential difference']]]],
    ['IP5','complete circuit, so current in the capacitor circuit', [[['current'],['capacitor','complete circuit','circuit']]]],
    ['IP6','diode produces direct current', [[['diode'],['direct current','d.c','one direction','one way','rectif','only allows','only lets']]]]
  ],
  ex: {
    s: ['The alternating potential difference causes an alternating current in the input coil.',
        'This makes a changing magnetic field in the iron core.',
        'The current passes through the iron core to the output coil.',
        'An emf is induced in the output coil.',
        'The diode only allows charge to flow one way, so the capacitor charges.'],
    credit: {IP1:[0], IP2:[1], IP4:[3], IP6:[4]},
    missing: {IP3:'Never says that the changing field gives a changing flux linkage with the output coil, which is why the e.m.f. is induced.', IP5:'Never says there is a current in the capacitor circuit (it is a complete circuit).'},
    wrong: {2:'No current passes through the core: the coils are not connected. The core carries a changing magnetic field.'},
    rb: 1, r: 1, rwhy: 'Four indicative points allow at most 1 linkage mark (mark scheme table), and the answer is linked, so it gets 1. The wrong statement in sentence 3 earns nothing, but it doesn’t cost a mark. It sits where the flux linkage step should be.'
  },
  prompts: [['Input coil','What does the alternating p.d. do in the input coil and in the core?'],['Output coil','What changes at the output coil, and what is induced?'],['The capacitor','Why is there a current in the capacitor circuit, and what does the diode do?']]
});

defQ('a2-9PH0-03-jun-2018_q10~c', {
  shape: 'One chain: flux change → e.m.f. → current in the ring → magnetic field / force → opposes the change, so the ring is attracted',
  text: `A linear induction motor provides the force to accelerate a maglev train forwards. The train is dragged along as the magnetic field progresses along coils of wire in the track. This is similar to moving a permanent magnetic field away from a conductor.
A teacher demonstrates this effect by quickly removing one end of a bar magnet from a suspended aluminium ring.
[img:alring]
When the magnet is removed from the ring, the ring moves in the same direction as the magnet.
Explain, using the laws of electromagnetic induction, why the ring moves in the direction of the magnet.`,
  decode: [
    [1,'What removing the magnet does to the ring','The magnetic flux linked with the ring changes.'],
    [1,'What a changing flux linkage causes','An e.m.f. is induced in the ring (Faraday’s law).'],
    [1,'Why there is a current','The ring is a complete loop, so the e.m.f. causes a current.'],
    [1,'How the current leads to a force','The current produces its own magnetic field, which interacts with the magnet’s field.'],
    [1,'Which way the force acts','By Lenz’s law it opposes the change (the flux falling), so the ring is attracted after the magnet.'],
    [0,'Whether aluminium is magnetic','It isn’t. The force comes from the induced current.'],
    [0,'The average speed of the train','That is part (a).'],
    [0,'Why levitation reduces friction','That is part (b).']
  ],
  ok: [
    ['r1','Removing the magnet changes the magnetic flux linked with the ring.','IP1'],
    ['r2','This induces an e.m.f. in the ring.','IP2'],
    ['r3','The ring is a complete loop, so the e.m.f. causes a current in the ring.','IP3'],
    ['r4','The current produces its own magnetic field.','IP4'],
    ['r5','The field of the ring interacts with the field of the magnet, so there is a force on the ring.','IP5'],
    ['r6','By Lenz’s law the force opposes the change, so it is an attractive force that pulls the ring after the magnet.','IP6']
  ],
  wrong: [
    ['x1','Aluminium is magnetic, so the magnet attracts the ring.','Wrong: aluminium is not magnetic. The force comes from the current induced in the ring.',['aluminium is (a )?(magnetic|ferromagnetic)','ring is (made of )?(a )?magnetic']],
    ['x2','The induced current makes the ring repel the magnet.','Wrong: the change is the flux falling as the magnet leaves, so Lenz’s law gives a force that pulls the ring after the magnet, not away from it.',['ring repels? the magnet','(ring|magnet)[^.;]*repel']]
  ],
  irr: [
    ['i1','Aluminium has a low density, so the ring is light.','True, but it doesn’t use the laws of electromagnetic induction.'],
    ['i2','The maglev train levitates above a steel rail.','True, but not part of explaining the ring’s movement.']
  ],
  chains: [['Magnet to ring','r1|r2|r3|r4|r5|r6']],
  concl: null,
  gaps: [
    ['r3','Missing link: what does the induced e.m.f. cause in the ring?', [['a current',['current']],['in the ring',['ring','loop']]]],
    ['r5','Missing link: how does the current in the ring lead to a force?', [['field or current in a field',['field']],['interact / force',['interact','combine','force']]]]
  ],
  ms: [
    ['IP1','removing the magnet from the ring changes the magnetic flux (linked with the ring) (accept flux cutting)', [[['flux'],['change','changing','cut','decrease','falls','varies']]]],
    ['IP2','this induces an e.m.f. (in the ring)', [[['induce','induction'],['e.m.f','emf','voltage','p.d','potential difference']]]],
    ['IP3','the e.m.f. causes a current in the ring', [[['current'],['ring','aluminium','loop']]]],
    ['IP4','which produces a magnetic field (or: the current is in the magnetic field produced by the magnet)', [[['current'],['magnetic field','field'],['produce','create','cause','sets up','generate','own','is in the']]]],
    ['IP5','the magnetic fields interact / combine (or: the current experiences a magnetic force)', [[['field'],['interact','combine']],[['current'],['force'],['magnetic','field']]]],
    ['IP6','this opposes the change, causing an attractive force to act', [[['oppos','lenz','resist'],['attract','pull','same direction','follow','after the magnet']]]]
  ],
  ex: {
    s: ['Pulling the magnet out changes the magnetic flux linked with the ring.',
        'This induces an emf, so there is a current in the ring.',
        'Aluminium is magnetic, so the magnet attracts the ring.',
        'By Lenz’s law the current opposes the change, so the ring is pulled after the magnet.',
        'So the ring moves in the same direction as the magnet.'],
    credit: {IP1:[0], IP2:[1], IP3:[1], IP6:[3]},
    missing: {IP4:'Never says that the current in the ring produces a magnetic field.', IP5:'Never says how the current leads to a force: its field interacts with the magnet’s field.'},
    wrong: {2:'Aluminium is not magnetic. The ring is pulled because of the induced current, which this sentence leaves out.'},
    rb: 1, r: 1, rwhy: 'Four indicative points allow at most 1 linkage mark (mark scheme table), and the answer is linked, so it gets 1. The wrong statement in sentence 3 earns nothing, but it doesn’t cost a mark.'
  },
  prompts: [['Induction','What happens to the flux linked with the ring, and what does that induce?'],['The current','What does the e.m.f. cause in the ring, and what does that current produce?'],['The force','How does that give a force, and which way does Lenz’s law say it acts?']]
});

defQ('a2-9PH0-03-jun-2022_q5', {
  shape: 'One chain: magnet moves → flux linkage changes → e.m.f. → current → diode → capacitor charges → discharges through the LED',
  text: `The diagram shows a ‘shaker torch’. When the torch is shaken, a strong magnet moves forwards and backwards through a copper coil, powering a light-emitting diode (LED).
[img:torch]
Each time the magnet moves through the coil a current pulse is generated. The coil is connected to a capacitor via a diode, as shown.
[img:torchcct]
Once the torch has been shaken for a few minutes the switch is closed and the LED lights for a short while.
Explain how the shaker torch is able to light the LED.`,
  decode: [
    [1,'What the moving magnet does to the coil','The magnetic flux linkage with the coil changes (the coil cuts the field lines).'],
    [1,'What a changing flux linkage causes','An e.m.f. is induced across the coil.'],
    [1,'Why there is a current','The e.m.f. drives a current in the capacitor circuit.'],
    [1,'Why the diode is there','It only allows current in one direction, so the capacitor isn’t discharged back through the coil.'],
    [1,'What happens to the capacitor, and when the switch is closed','It charges up with each pulse, then discharges through the LED.'],
    [0,'Why LEDs are efficient','Not part of how the torch works.'],
    [0,'What the rubber stoppers are for','They protect the magnet. Not part of the explanation.'],
    [0,'Calculating the energy stored in the capacitor','No values are given.']
  ],
  ok: [
    ['s1','As the magnet moves through the coil, there is a change in the magnetic flux linkage with the coil.','IP1'],
    ['s2','This induces an e.m.f. across the coil.','IP2'],
    ['s3','The e.m.f. generates a current in the capacitor circuit.','IP3'],
    ['s4','The diode only allows current in one direction.','IP4'],
    ['s5','So the capacitor is charged up a little more by each pulse.','IP5'],
    ['s6','When the switch is closed, the capacitor discharges through the LED, so it lights.','IP6']
  ],
  wrong: [
    ['x1','The capacitor discharges back through the coil when the torch stops being shaken.','Wrong: the diode only allows current one way, so the capacitor can’t discharge back through the coil. It can only discharge through the LED.',['discharg[^.;]*(back )?through the coil']],
    ['x2','The current from the coil is direct current, so no diode is needed.','Wrong: the magnet moves forwards and backwards, so the induced current reverses. The diode makes it one way so that the capacitor charges.',['no diode','current from the coil is (a )?direct','coil[^.;]*(produces|gives|generates) (a )?direct current'],{neg:false}],
    ['x3','The faster the magnet moves, the smaller the induced e.m.f.','Wrong: moving the magnet faster changes the flux linkage more quickly, so the induced e.m.f. is larger.',['faster[^.;]*(smaller|less|lower)[^.;]*(e\\.?m\\.?f|emf|voltage)']]
  ],
  irr: [
    ['i1','LEDs are more efficient than filament lamps.','True, but it doesn’t explain how the torch lights the LED.'],
    ['i2','The rubber stoppers stop the magnet hitting the ends of the tube.','True, but not part of the explanation.']
  ],
  chains: [['Shake to light','s1|s2|s3|s4|s5|s6']],
  concl: null,
  gaps: [
    ['s4','Missing link: why is the diode needed?', [['names the diode',['diode']],['one direction only',['one direction','one way','only allows','only lets','direct']]]],
    ['s5','Missing link: what happens to the capacitor while the torch is shaken?', [['the capacitor',['capacitor']],['charges',['charge']]]]
  ],
  ms: [
    ['IP1','as the magnet moves through the coil there is a change in magnetic flux linkage (with the coil), or the coil cuts (lines of) magnetic flux / field lines', [[['flux'],['change','changing','cut','varies','varying']],[['cut','cuts','cutting'],['field lines','field','flux']]]],
    ['IP2','an e.m.f. is induced across the coil', [[['induce','induction'],['e.m.f','emf','voltage','p.d','potential difference']]]],
    ['IP3','this generates a current in the (capacitor) circuit', [[['current'],['circuit','capacitor']]]],
    ['IP4','the diode only allows current in one direction', [[['diode'],['one direction','one way','only allows','only lets','direct current','prevents','stops','reverse']]]],
    ['IP5','so the capacitor is charged (repeatedly)', [[['capacitor'],['is charged','gets charged','charges up','charged up','becomes charged','charging','stores charge','gains charge','charge builds','capacitor charges','charges the capacitor','charge the capacitor','been charged']]]],
    ['IP6','when the switch is closed the capacitor discharges through the LED', [[['discharg'],['led','diode','lamp','light']]]]
  ],
  ex: {
    s: ['As the magnet moves through the coil, the coil cuts magnetic field lines.',
        'An emf is induced across the coil.',
        'The current from the coil is direct current, so no diode is needed.',
        'Each pulse charges up the capacitor, so it stores more and more charge.',
        'When the switch is closed, the capacitor discharges through the LED.'],
    credit: {IP1:[0], IP2:[1], IP5:[3], IP6:[4]},
    missing: {IP3:'Never says that the e.m.f. drives a current in the capacitor circuit.', IP4:'Never gives the diode’s job: it only allows current in one direction, so the capacitor stays charged.'},
    wrong: {2:'The magnet moves both ways, so the induced current reverses. The diode is needed to make it one way.'},
    rb: 1, r: 1, rwhy: 'Four indicative points allow at most 1 linkage mark (mark scheme table), and the answer is linked, so it gets 1. The wrong statement in sentence 3 earns nothing, but it doesn’t cost a mark.'
  },
  prompts: [['Shaking','What does the moving magnet do to the coil, and what is induced?'],['The diode','Where does the current go, and why is the diode needed?'],['The LED','What happens to the capacitor while you shake, and when the switch is closed?']]
});

// Topic 4.5 – Nuclear and particle physics

defQ('ial-WPH14-jan-2020_q15~b', {
  shape: 'Two chains: results both models explain (most straight through, small deflections) and the result only the nuclear model explains (> 90°, so concentrated charge and mass)',
  text: `In 1908 Rutherford, Geiger and Marsden investigated the interaction of alpha particles with matter. In one set of experiments they directed alpha particles towards a thin gold foil.
At that time, one model for the structure of atoms was the plum pudding model proposed by J J Thomson. In this model, the positive charge and mass were spread evenly throughout the atom. Negatively charged electrons were distributed within the atom.
Discuss the extent to which the results of the alpha particle scattering experiments justified replacing the plum pudding model with a nuclear model of the atom.`,
  decode: [
    [1,'What happened to most of the alpha particles','Most passed straight through the foil.'],
    [1,'What happened to some of them','Some were deflected through small angles.'],
    [1,'Whether these two results could tell the models apart','No: both models predict small or zero deflections, so these results alone don’t justify the change.'],
    [1,'The result the plum pudding model can’t explain','A very few alpha particles were deflected by more than 90°.'],
    [1,'What that large deflection needs','A high concentration of charge (for a large force) and of mass, which only the nuclear model has.'],
    [0,'Why the experiment was done in a vacuum','That was part (a).'],
    [0,'The size of a gold nucleus','No calculation is asked for.'],
    [0,'The discovery of the neutron','Not part of these results.']
  ],
  ok: [
    ['a1','Most alpha particles passed straight through the gold foil.','IP1'],
    ['a2','Some alpha particles were deflected through small angles.','IP2'],
    ['a3','Either model predicts small or zero deflections: in the nuclear model the atom is mostly empty space, and in the plum pudding model the charge is too spread out.','IP3'],
    ['b1','But a very few alpha particles were deflected by more than 90°.','IP4'],
    ['b2','Only the nuclear model explains this, because such a large deflection needs a high concentration of charge to give a large force.','IP5'],
    ['b3','It also needs a high concentration of mass, so that the alpha particle is deflected rather than the gold nucleus.','IP6']
  ],
  wrong: [
    ['x1','Most alpha particles bounced back from the foil.','Wrong: most passed straight through. Only a very few came back.',['most[^.;]*(bounced|came|reflected|deflected|bounce) back','most[^.;]*(more than|over) 90']],
    ['x2','The alpha particles were deflected by collisions with electrons.','Wrong: electrons are far too light to deflect an alpha particle through a large angle. The deflections are caused by the positive charge concentrated in the nucleus.',['(collid|collision|hit|bounc)[^.;]*electrons','electrons[^.;]*(deflect|bounce|scatter)']],
    ['x3','The large deflections show that the nucleus is negatively charged.','Wrong: alpha particles are positive and were repelled back, so the nucleus is positively charged.',['nucleus[^.;]*negative','negatively charged nucleus']]
  ],
  irr: [
    ['i1','The experiment was done in a vacuum so that air didn’t absorb the alpha particles.','True, but that was part (a). It doesn’t help to judge the two models.'],
    ['i2','Gold can be hammered into very thin foil.','True, but it doesn’t help to judge the two models.']
  ],
  chains: [['Both models','a1 a2|a3'],['Only the nuclear model','b1|b2 b3']],
  concl: null,
  gaps: [
    ['a3','Missing link: do these results show the plum pudding model is wrong?', [['both / either model',['both','either','plum pudding','pudding']],['predict small deflections',['small','zero','straight','little']]]],
    ['b2','Missing link: why can’t the plum pudding model explain a deflection of more than 90°?', [['charge',['charge']],['concentrated',['concentrat','small','tiny','nucleus','centre']]]]
  ],
  ms: [
    ['IP1','most alpha particles passed straight through the gold foil', [[['most'],['straight through','pass through','passed through','undeflected','not deflected','went through','go through']]]],
    ['IP2','some alpha particles were deflected by small angles', [[['some','a few','small number'],['small angle','small deflection','deflected slightly','slightly deflected','small angles','by a little']]]],
    ['IP3','either model would predict small or zero deflections, because in the nuclear model the atom is mostly empty space and in the plum pudding model matter is too spread out', [[['both','either'],['model'],['small','zero','straight','little','slight']],[['empty space'],['spread out','spread','evenly']]]],
    ['IP4','a few (a small proportion) of alpha particles were deflected by more than 90°', [[['few','small number','small proportion','very small','tiny fraction','1 in'],['90','back','rebound','large angle','big angle','bounced']]]],
    ['IP5','this did not fit the plum pudding model / could only be explained by the nuclear model, as this deflection requires a high concentration of charge (to provide a large force)', [[['charge'],['concentrat','small volume','small region','tiny','dense','nucleus','centre','center','one place','point']]]],
    ['IP6','this did not fit the plum pudding model / could only be explained by the nuclear model, as this deflection requires a high concentration of mass', [[['mass'],['concentrat','small volume','small region','tiny','dense','nucleus','centre','center','one place','massive']]]]
  ],
  ex: {
    s: ['Most alpha particles passed straight through the foil.',
        'Some were deflected through small angles.',
        'A few were deflected by more than 90°.',
        'The alpha particles were deflected by collisions with electrons.',
        'This means the positive charge must be concentrated in a tiny nucleus.'],
    credit: {IP1:[0], IP2:[1], IP4:[2], IP5:[4]},
    missing: {IP3:'Never discusses the extent: the first two results fit both models, so only the large deflections justify the change.', IP6:'Never says that the mass must also be concentrated, so that the alpha particle bounces back rather than the nucleus moving.'},
    wrong: {3:'Electrons are far too light to deflect alpha particles through large angles. This contradicts the last sentence.'},
    rb: 1, r: 1, rwhy: 'Four indicative points allow at most 1 linkage mark (mark scheme table), and the answer is linked, so it gets 1. The wrong statement in sentence 4 earns nothing, but it doesn’t cost a mark. A “discuss” answer also needs the extent: which results fit both models and which only one.'
  },
  prompts: [['The results','What happened to most alpha particles, to some, and to a very few?'],['Both models','Which results could both models explain?'],['Only the nuclear model','Why does a deflection of more than 90° need a concentrated charge and mass?']]
});

defQ('ial-WPH14-oct-2021_q13~a', {
  shape: 'Two chains: why he was surprised (plum pudding → expected small deflections → some came back) and the new model (tiny nucleus with the mass and the charge)',
  text: `The alpha particle scattering experiments using gold foil were first carried out by a team of scientists led by Rutherford.
Following these experiments Rutherford said, “It was almost as incredible as if you fired a 15‑inch shell (large missile) at a piece of tissue paper and it came back and hit you.”
Explain why Rutherford was surprised at the results of the experiment and how this led to the nuclear model for the atom.`,
  decode: [
    [1,'The model of the atom before the experiment','The plum pudding model: mass and charge spread evenly through the atom.'],
    [1,'What Rutherford expected to see','Alpha particles going straight through, or only slightly deflected.'],
    [1,'What surprised him','A small number of alpha particles were deflected through very large angles, some straight back.'],
    [1,'What the new model looks like','A very small nucleus, with the atom mostly empty space.'],
    [1,'What the nucleus contains','Almost all the mass, and it is charged.'],
    [0,'Why the gold foil had to be thin','That is part (b).'],
    [0,'The speed of the alpha particles','Not needed for the explanation.'],
    [0,'How the alpha particles were detected','The question is about the results and the model, not the detector.']
  ],
  ok: [
    ['s1','Before the experiment, the plum pudding model said the mass and charge were spread evenly throughout the atom.','IP1'],
    ['s2','So Rutherford expected the alpha particles to go straight through, or be deflected only slightly.','IP2'],
    ['s3','But a small number of alpha particles were deflected through very large angles, and some came straight back.','IP3'],
    ['n1','This led to a model of the atom with a very small nucleus, so most of the atom is empty space.','IP4'],
    ['n2','The nucleus contains almost all the mass of the atom.','IP5'],
    ['n3','The nucleus is positively charged.','IP6']
  ],
  wrong: [
    ['x1','Rutherford expected most of the alpha particles to bounce back.','Wrong: with the plum pudding model, he expected them to go straight through or be deflected slightly. That is why the few that came back surprised him.',['expect[^.;]*(bounce|come|reflect|deflected)[^.;]*back']],
    ['x2','The results showed that the nucleus is negatively charged.','Wrong: positive alpha particles were repelled back, so the nucleus is positively charged.',['nucleus[^.;]*negative','negatively charged nucleus']],
    ['x3','The large deflections were caused by the alpha particles hitting electrons.','Wrong: electrons are far too light to turn an alpha particle back. The large deflections need a massive, charged nucleus.',['(collid|collision|hit|bounc)[^.;]*electrons','electrons[^.;]*(deflect|bounce|scatter)']]
  ],
  irr: [
    ['i1','The gold foil had to be very thin.','True, but that is part (b). It doesn’t explain the surprise or the new model.'],
    ['i2','Alpha particles are helium nuclei.','True, but it doesn’t explain the surprise or the new model.']
  ],
  chains: [['The surprise','s1|s2|s3'],['The nuclear model','n1 n2 n3']],
  concl: null,
  gaps: [
    ['s2','Missing link: what did Rutherford expect, using the plum pudding model?', [['expected',['expect','predict','thought','would']],['straight through / small deflection',['straight through','slight','small','through']]]],
    ['n2','Missing link: what must the nucleus contain to turn the alpha particles back?', [['mass',['mass']],['most / almost all',['most','all','almost']]]]
  ],
  ms: [
    ['IP1','plum pudding (J J Thomson) model of the atom prior to the experiment, or atom believed to have an equally distributed mass / charge throughout', [[['plum pudding','pudding','thomson'],['model','atom','before','believed','thought']],[['spread','evenly','uniform','distributed'],['charge','mass']]]],
    ['IP2','alpha particles expected to go straight through, or to have only a small deflection', [[['expect','predict','thought','should','would'],['straight through','small deflection','slightly','small angle','pass through','undeflected','not be deflected','go through']]]],
    ['IP3','a small number of alphas deflected through very large angles, or a small proportion came straight back', [[['few','small number','small proportion','some','tiny fraction'],['large angle','very large','90','back','rebound','bounced']]]],
    ['IP4','(changed to) a model of the atom with a very small nucleus, or where most of the atom is empty space', [[['nucleus'],['small','tiny']],[['empty space','mostly empty','mainly empty']]]],
    ['IP5','the nucleus contains (almost) all the mass', [[['mass'],['nucleus','centre','concentrat'],['most','all','almost','majority']]]],
    ['IP6','the nucleus is charged', [[['nucleus'],['charge','charged','positive']]]]
  ],
  ex: {
    s: ['Before the experiment, scientists used the plum pudding model of the atom.',
        'So Rutherford expected the alpha particles to bounce back.',
        'But a small number were deflected through very large angles.',
        'This led to the nuclear model, with a very small nucleus.',
        'The nucleus is positively charged.'],
    credit: {IP1:[0], IP3:[2], IP4:[3], IP6:[4]},
    missing: {IP2:'Never says what Rutherford actually expected: the alpha particles to go straight through or be only slightly deflected. That expectation is the surprise.', IP5:'Never says that the nucleus contains almost all the mass.'},
    wrong: {1:'With the plum pudding model, nothing should bounce back. Rutherford expected the alpha particles to go straight through, which is why the results surprised him.'},
    rb: 1, r: 1, rwhy: 'Four indicative points allow at most 1 linkage mark (mark scheme table), and the answer is linked, so it gets 1. The wrong statement in sentence 2 earns nothing, but it doesn’t cost a mark. It does break the first chain: the surprise is never explained.'
  },
  prompts: [['Before','What was the model of the atom, and so what did Rutherford expect?'],['The surprise','What did he actually see?'],['The new model','What does the nuclear model say about the size of the nucleus, its mass and its charge?']]
});

defQ('a2-9PH0-03-jun-2023_q4', {
  shape: 'Three short chains: each observation, then what it shows (straight through → empty space; small angles → charged centre; > 90° → mass in the nucleus)',
  text: `Alpha particle scattering experiments led Rutherford to propose the nuclear model of the atom. Alpha particles were directed towards a thin gold foil.
Describe how evidence from these experiments supports the nuclear model of the atom.`,
  decode: [
    [1,'What happened to most of the alpha particles','Most were not deflected as they passed through the foil.'],
    [1,'What that shows','The atom is mostly empty space.'],
    [1,'What happened to some of them','Some were deflected through small angles.'],
    [1,'What that shows','There is a charged centre that deflects the alpha particles.'],
    [1,'The rare large deflections, and what they show','A very small proportion were deflected by more than 90°, so most of the mass is concentrated in the nucleus.'],
    [0,'Why the foil had to be thin','Not what the question asks.'],
    [0,'How alpha particles are detected','The question asks about the evidence, not the detector.'],
    [0,'The plum pudding model in detail','The question asks how the evidence supports the nuclear model.']
  ],
  ok: [
    ['o1','Most of the alpha particles were not deflected as they passed through the gold foil.','IP1'],
    ['o2','This shows that the atom is mostly empty space.','IP2'],
    ['o3','Some alpha particles were deflected through small angles.','IP3'],
    ['o4','This shows that there is a charged centre that deflects the alpha particles.','IP4'],
    ['o5','A very small proportion of the alpha particles were deflected through more than 90°.','IP5'],
    ['o6','This shows that most of the mass of the atom is concentrated in the nucleus.','IP6']
  ],
  wrong: [
    ['x1','Most of the alpha particles bounced back from the foil.','Wrong: most passed straight through. Only a very small proportion came back.',['most[^.;]*(bounced|came|reflected|deflected|bounce) back','most[^.;]*(more than|over) 90']],
    ['x2','The alpha particles that bounced back had hit electrons.','Wrong: electrons are far too light to turn an alpha particle back. Only a massive nucleus can.',['(collid|collision|hit|bounc)[^.;]*electrons','electrons[^.;]*(deflect|bounce|scatter)']],
    ['x3','The deflections show that the nucleus attracts the alpha particles.','Wrong: both are positive, so the nucleus repels the alpha particles.',['nucleus[^.;]*attract','alpha particles? (are|were|is|was) attracted']]
  ],
  irr: [
    ['i1','The experiment was carried out in a vacuum.','True, but it isn’t evidence for the nuclear model.'],
    ['i2','Alpha particles are helium nuclei.','True, but it isn’t evidence for the nuclear model.']
  ],
  chains: [['Straight through','o1|o2'],['Small angles','o3|o4'],['More than 90°','o5|o6']],
  concl: null,
  gaps: [
    ['o2','Missing link: what does it show that most alpha particles go straight through?', [['empty space',['empty']],['most of the atom',['most','mostly','mainly']]]],
    ['o4','Missing link: what deflects the alpha particles through small angles?', [['a charge',['charge']],['at the centre',['centre','center','nucleus','middle']]]]
  ],
  ms: [
    ['IP1','most of the particles are not deflected as they pass through the gold foil', [[['most'],['straight through','pass through','passed through','undeflected','not deflected','went through','go through','not affected']]]],
    ['IP2','this indicates that there is mostly empty space inside the gold atom', [[['empty space','mostly empty','mainly empty']]]],
    ['IP3','some particles were deflected from their path by small angles', [[['some','a few','small number'],['small angle','small deflection','slightly','small angles','by a little']]]],
    ['IP4','this indicates a charged centre (was deflecting alpha particles)', [[['charge','charged'],['centre','center','nucleus','core','middle']]]],
    ['IP5','a very small proportion of particles were deflected through more than 90°', [[['few','small number','small proportion','very small','tiny fraction','1 in'],['90','back','rebound','large angle','bounced']]]],
    ['IP6','this indicates that most of the mass of the atom is concentrated in the nucleus', [[['mass'],['nucleus','centre','center','concentrat'],['most','all','almost','majority','concentrat']]]]
  ],
  ex: {
    s: ['Most alpha particles passed straight through the foil.',
        'So the atom is mostly empty space.',
        'The alpha particles that bounced back had hit electrons.',
        'A very small proportion were deflected through more than 90°.',
        'So most of the mass of the atom is in a tiny nucleus.'],
    credit: {IP1:[0], IP2:[1], IP5:[3], IP6:[4]},
    missing: {IP3:'Never mentions the alpha particles deflected through small angles.', IP4:'Never says that the deflections show a charged centre.'},
    wrong: {2:'Electrons are far too light to turn an alpha particle back. Only a massive nucleus can, as the last sentence says.'},
    rb: 1, r: 1, rwhy: 'Four indicative points allow at most 1 linkage mark (mark scheme table), and the answer is linked, so it gets 1. The wrong statement in sentence 3 earns nothing, but it doesn’t cost a mark.'
  },
  prompts: [['Straight through','What happened to most alpha particles, and what does that show?'],['Small angles','What happened to some, and what does that show?'],['Large angles','What happened to a very few, and what does that show?']]
});

defQ('ial-WPH14-jan-2021_q15~a', {
  shape: 'Two chains: the magnetic field (perpendicular → force perpendicular to velocity → circular path) and the electric field (accelerates in the gap → p.d. alternates → speeds it up each time)',
  text: `In 1937 scientists at the University of California used high-speed particles from a cyclotron to produce an isotope of phosphorus. This isotope can be used in a treatment for cancer.
[img:cyclotron]
Explain the role of electric and magnetic fields in the production of high-speed charged particles by a cyclotron.`,
  decode: [
    [1,'The direction of the magnetic field','It is perpendicular to the velocity of the particles.'],
    [1,'The magnetic force, and what it does','It is perpendicular to the velocity, so it is a centripetal force: the particles move in circles.'],
    [1,'Where the particles speed up','In the electric field between the dees.'],
    [1,'Why the p.d. between the dees alternates','It reverses while the particle is inside a dee.'],
    [1,'Why the particle speeds up at every gap','The electric field is always in the right direction when it arrives, so its speed increases again.'],
    [0,'How the isotope of phosphorus treats cancer','Not about the fields.'],
    [0,'Calculating the magnetic flux density','That is part (b).'],
    [0,'Why the dees are hollow','You need the roles of the two fields.']
  ],
  ok: [
    ['m1','The magnetic field is perpendicular to the velocity of the particles.','IP1'],
    ['m2','So the magnetic force on the particles is perpendicular to their velocity.','IP2'],
    ['m3','This force provides a centripetal force, so the particles move in a circular path inside the dees.','IP3'],
    ['e1','The particles are accelerated by the electric field in the gap between the dees.','IP5'],
    ['e2','The alternating potential difference between the dees changes direction while a particle is inside a dee.','IP4'],
    ['e3','So the electric field is in the correct direction each time the particle crosses the gap, and its speed increases further.','IP6']
  ],
  wrong: [
    ['x1','The magnetic field speeds up the particles each time they go round.','Wrong: the magnetic force is perpendicular to the velocity, so it changes the direction of motion but never the speed. The electric field does the speeding up.',['magnetic (field|force)[^.;]*(speeds? up|increases? (the |their |its )?(speed|kinetic))']],
    ['x2','The electric field makes the particles move in a circle.','Wrong: the circular path comes from the magnetic force. The electric field in the gap speeds the particles up.',['electric (field|force)[^.;]*(circle|circular)']],
    ['x3','The potential difference between the dees stays constant.','Wrong: it must alternate, so that the field in the gap has reversed by the time the particle comes back round to cross it the other way.',['potential difference[^.;]*(constant|steady|stays the same)']]
  ],
  irr: [
    ['i1','Cyclotrons are used to make radioactive isotopes for medicine.','True, but it doesn’t explain the roles of the fields.'],
    ['i2','An alpha particle has a charge of +2e.','True, but it doesn’t explain the roles of the fields.']
  ],
  chains: [['Magnetic field','m1|m2|m3'],['Electric field','e1|e2|e3']],
  concl: null,
  gaps: [
    ['m3','Missing link: what does a force perpendicular to the velocity do?', [['centripetal / circular',['centripetal','circle','circular']],['path or motion',['path','motion','move','force']]]],
    ['e2','Missing link: why must the p.d. between the dees alternate?', [['alternates / changes direction',['alternat','changes direction','reverses']],['while the particle is in a dee',['dee','inside','half a turn','semicircle']]]]
  ],
  ms: [
    ['IP1','magnetic field perpendicular to the velocity of the particles', [[['magnetic field','b-field','b field'],['perpendicular','right angles','90']]]],
    ['IP2','magnetic force on the particles perpendicular to the velocity', [[['force'],['perpendicular','right angles','90']]]],
    ['IP3','particles experience centripetal acceleration / force, so they undergo circular motion', [[['centripetal','circular','circle'],['force','acceleration','motion','path']]]],
    ['IP4','alternating potential difference between the dees changes direction while the particle is in the dees', [[['alternat','changes direction','reverses','switches'],['p.d','pd','potential difference','voltage','polarity']]]],
    ['IP5','particle accelerated by the electric field between the dees', [[['accelerat','speed up','speeds up','gains energy','gains kinetic'],['electric field','e-field','gap','between the dees']]]],
    ['IP6','(electric) field in the correct direction so that the force on the particle further increases its speed', [[['correct direction','right direction','in the direction of','direction of motion','same direction'],['speed','accelerat','kinetic','faster']]]]
  ],
  ex: {
    s: ['The magnetic field is perpendicular to the velocity of the particles.',
        'So the particles move in a circular path.',
        'The magnetic field speeds up the particles each time they go round.',
        'The particles are accelerated by the electric field in the gap between the dees.',
        'The potential difference alternates, so it has changed direction by the time the particle reaches the next gap.'],
    credit: {IP1:[0], IP3:[1], IP5:[3], IP4:[4]},
    missing: {IP2:'Never says that the magnetic force is perpendicular to the velocity, which is why the path is circular.', IP6:'Never finishes the second chain: the field is then in the correct direction, so the particle speeds up again at every gap.'},
    wrong: {2:'The magnetic force is perpendicular to the velocity, so it can’t change the speed. Only the electric field speeds the particles up.'},
    rb: 1, r: 1, rwhy: 'Four indicative points allow at most 1 linkage mark (mark scheme table), and the answer is linked, so it gets 1. The wrong statement in sentence 3 earns nothing, but it doesn’t cost a mark.'
  },
  prompts: [['Magnetic field','Which way is the magnetic field and the force it gives, and what does that force do?'],['Electric field','Where do the particles speed up?'],['Alternating p.d.','Why must the p.d. between the dees alternate?']]
});

defQ('a2-9PH0-03-jun-2025_q11~b', {
  shape: 'Two chains: fixed target (momentum before → momentum after → products must have kinetic energy → not all converted) and colliding beams (zero momentum before → zero after → almost all converted)',
  text: `Particle accelerators produce beams of high speed charged particles which are used to investigate particle collisions. New particles are created during the collisions.
Fifty years ago, fixed‑target collision experiments were carried out at the Stanford Linear Accelerator Centre (SLAC). In these experiments, high speed particles were made to collide with a stationary target.
Currently, colliding beam experiments are carried out at SLAC. In these experiments, high speed particles travelling in opposite directions are made to collide head‑on.
For a given total energy in the collision, colliding beam experiments allow particles to be created with a larger mass than could be created in a fixed‑target experiment.
Explain why colliding beam experiments allow a new particle with the larger mass to be created. You should consider how the conservation of energy and the conservation of momentum apply to each type of collision.`,
  decode: [
    [1,'The momentum before and after a fixed-target collision','There is momentum before, so there must be momentum after.'],
    [1,'What that means for the particles created','They must be moving, so they have some kinetic energy.'],
    [1,'How much energy is left to make mass','Not all of the kinetic energy can be converted to mass.'],
    [1,'The momentum in a colliding-beam collision','Equal and opposite momenta: the total is zero before, so it is zero after.'],
    [1,'What that means for the energy','Almost all the kinetic energy can be converted to mass.'],
    [0,'How the LHC keeps protons in a circle','That is part (a).'],
    [0,'Calculating the mass of a new particle','No calculation is asked for here.'],
    [0,'Which particles are made in the collisions','The question is about the conservation laws, not the particles.']
  ],
  ok: [
    ['f1','In a fixed-target experiment there is momentum before the collision, so there must be momentum after it.','IP1'],
    ['f2','So the particles created must be moving: they have some kinetic energy.','IP2'],
    ['f3','So not all of the kinetic energy can be converted to mass.','IP3'],
    ['c1','In a colliding-beam experiment the particles have equal and opposite momentum, so the total momentum before the collision is zero.','IP4'],
    ['c2','So the total momentum after the collision is also zero.','IP5'],
    ['c3','So almost all of the kinetic energy can be converted to mass.','IP6',[[['almost all','most of the','nearly all'],['kinetic','energy'],['mass','converted']]]]
  ],
  wrong: [
    ['x1','In a fixed-target experiment, momentum is not conserved because the target is stationary.','Wrong: momentum is conserved in every collision. The moving particle brings momentum, so the products must carry it away.',['momentum (is not|isn.t) conserved'],{neg:false}],
    ['x2','In a colliding-beam experiment, energy is not conserved because the particles stop.','Wrong: energy is always conserved. In a colliding-beam experiment the kinetic energy becomes the mass (and energy) of the new particles.',['energy (is not|isn.t) conserved'],{neg:false}],
    ['x3','In a fixed-target experiment, the new particle is at rest after the collision.','Wrong: there is momentum before the collision, so the products must be moving afterwards.',['fixed.target[^.;]*(at rest|stationary) after']]
  ],
  irr: [
    ['i1','The LHC uses magnetic fields to keep the protons in a circular path.','True, but it doesn’t explain why colliding beams can make heavier particles.'],
    ['i2','Particle accelerators need very large amounts of electrical energy.','True, but not relevant to the conservation laws.']
  ],
  chains: [['Fixed target','f1|f2|f3'],['Colliding beams','c1|c2|c3']],
  concl: null,
  gaps: [
    ['f2','Missing link: the products must have momentum, so what else must they have?', [['kinetic energy / moving',['kinetic','moving','move']],['the particles created',['particle','product','created']]]],
    ['c2','Missing link: the total momentum before is zero, so what about after?', [['after the collision',['after']],['zero',['zero','0','no momentum']]]]
  ],
  ms: [
    ['IP1','in a fixed-target collision there is momentum before the collision, so there is momentum after the collision', [[['fixed','target'],['momentum'],['before','after','initial','conserved']]]],
    ['IP2','so the particle(s) created must have some kinetic energy', [[['kinetic','k.e','must move','be moving','still moving','must be moving'],['created','new particle','product','produced','formed']]]],
    ['IP3','so not all the kinetic energy is converted to mass', [[['not all','only some','only part','some of'],['kinetic','energy'],['mass','converted','create']]]],
    ['IP4','in a colliding-beam experiment the total initial momentum is zero (if the colliding particles have the same mass and speed)', [[['colliding','opposite','head-on','head on','beam'],['momentum'],['zero','0','cancel']]]],
    ['IP5','momentum after the collision will be zero', [[['after'],['momentum'],['zero','0','none','no momentum']]]],
    ['IP6','so (almost) all of the kinetic energy is converted to mass', [[['all','most','almost'],['kinetic','energy'],['mass','converted']]], {neg:true}]
  ],
  ex: {
    s: ['In a fixed-target experiment, there is momentum before the collision, so there must be momentum after it.',
        'So the particles created must still have kinetic energy.',
        'In a fixed-target experiment, momentum is not conserved because the target is stationary.',
        'In a colliding-beam experiment, the total momentum before the collision is zero.',
        'So almost all of the kinetic energy can be converted to mass.'],
    credit: {IP1:[0], IP2:[1], IP4:[3], IP6:[4]},
    missing: {IP3:'Never finishes the fixed-target chain: because the products must keep some kinetic energy, not all of it can become mass.', IP5:'Never says that the total momentum after the collision is also zero, which is why the products can be (almost) at rest.'},
    wrong: {2:'Momentum is conserved in every collision. This contradicts sentence 1.'},
    rb: 1, r: 1, rwhy: 'Four indicative points allow at most 1 linkage mark (mark scheme table), and the answer is linked, so it gets 1. The wrong statement in sentence 3 earns nothing, but it doesn’t cost a mark.'
  },
  prompts: [['Fixed target','What momentum is there before a fixed-target collision, so what must the products have?'],['Colliding beams','What is the total momentum before and after a head-on collision?'],['Energy to mass','In each case, how much of the kinetic energy can become mass?']]
});
// ---------- Unit 2 (added 10 Dec 2026) ----------

// Topic 2.3 – Waves and the particle nature of light

defQ('ial-WPH12-oct-2020_q13~b', {
  shape: 'Three short chains: diffraction to the far ear; one ear (antiphase → destructive → cancelled); the other ear (in phase → constructive → louder); the ears are half a wavelength apart',
  text: `Active Noise Reduction (ANR) is a system used to reduce unwanted noise. In ANR a second sound wave is produced that cancels the first. ANR is used in aircraft to reduce the noise heard from the engine.
For a particular passenger in an aircraft, the noise from the engine travels as a wave towards the passenger from the front. An ANR system creates a second sound wave that is directed towards the passenger from the side, as shown.
[img:anrplan]
Explain how this can lead to the sound being cancelled for one ear but louder for the other ear.`,
  decode: [
    [1,'How the ANR sound reaches the far ear','It has to diffract around the head.'],
    [1,'Why the sound cancels at one ear','The waves arrive in antiphase, so there is destructive interference.'],
    [1,'Why the sound is louder at the other ear','The waves arrive in phase, so there is constructive interference.'],
    [1,'Why the two ears are different','The ears are about half a wavelength apart (about 20 cm).'],
    [0,'Calculating the wavelength of the engine noise','That was part (a).'],
    [0,'How loud an aircraft engine is','Not part of the explanation.'],
    [0,'Why the noise travels faster in warm air','Not relevant.'],
    [0,'How a microphone picks up the engine noise','You need to explain the interference, not how the system works.']
  ],
  ok: [
    ['d1','The sound from the ANR system has to diffract around the head to reach the far ear.','IP1'],
    ['n1','At one ear the two waves arrive in antiphase.','IP4'],
    ['n2','So destructive interference happens there and the sound is cancelled.','IP2'],
    ['l1','At the other ear the two waves arrive in phase.','IP5'],
    ['l2','So constructive interference happens there and the sound is louder.','IP3'],
    ['d2','This can happen because the distance between the ears is about half a wavelength.','IP6']
  ],
  wrong: [
    ['x1','The two waves have different frequencies, so they cancel at one ear only.','Wrong: to cancel, the two waves must have the same frequency (be coherent). The ears differ because the path lengths differ.',['different frequenc']],
    ['x2','Constructive interference happens where the waves are in antiphase.','Wrong: constructive interference happens where the waves are in phase. In antiphase they interfere destructively.',['constructive[^.;]*antiphase','antiphase[^.;]*constructive']]
  ],
  irr: [
    ['i1','Aircraft engines are very loud.','True, but it doesn’t explain the difference between the ears.'],
    ['i2','The speed of sound in air is about 340 m/s.','True, but on its own it doesn’t explain the difference between the ears.']
  ],
  chains: [['Reaching the ears','d1 d2'],['Cancelled','n1|n2'],['Louder','l1|l2']],
  concl: null,
  gaps: [
    ['n1','Missing link: how do the two waves arrive at the ear where the sound cancels?', [['phase',['phase','antiphase','180']],['opposite / antiphase',['antiphase','out of phase','180','half']]]],
    ['d2','Missing link: why are the two ears different?', [['distance between the ears',['ear','head']],['half a wavelength',['half','20 cm','0.2 m','λ/2']]]]
  ],
  ms: [
    ['IP1','sound (from the ANR) has to diffract to reach the furthest ear', [[['diffract'],['ear','reach','around','head','other side','far']]]],
    ['IP2','(sound) cancelled when destructive interference takes place (accept minimum amplitude)', [[['destructive'],['cancel','quiet','silent','no sound','minimum']],[['cancel'],['interfer','superpos']]]],
    ['IP3','(sound) louder when constructive interference takes place (accept maximum amplitude)', [[['constructive'],['loud','maximum','larger amplitude','reinforce']]]],
    ['IP4','destructive interference is where the waves are in antiphase', [[['antiphase','out of phase','180','π','pi rad','half a wavelength','half wavelength','λ/2']]]],
    ['IP5','constructive interference is where the waves are in phase', [[['constructive','louder','reinforce','in phase'],['in phase','whole number of wavelengths','nλ','zero phase']]]],
    ['IP6','when the distance between the ears is half a wavelength (approximately 20 cm)', [[['ears','ear','head'],['half a wavelength','half wavelength','λ/2','20 cm','0.2 m','20cm']]]]
  ],
  ex: {
    s: ['The sound from the ANR system diffracts around the head to reach the far ear.',
        'At one ear the two waves are in antiphase, so destructive interference cancels the sound.',
        'At the other ear the waves are in phase, so they interfere constructively.',
        'The two waves have different frequencies, so they cancel at one ear only.',
        'So the sound is louder at that ear.'],
    credit: {IP1:[0], IP2:[1], IP4:[1], IP5:[2]},
    missing: {IP3:'The answer says the waves interfere constructively but never links that to the sound being louder in the same step. Sentence 5 comes after the wrong sentence, so the link is lost.', IP6:'Never says why the ears differ: they are about half a wavelength apart.'},
    wrong: {3:'The two waves must have the same frequency to cancel. It is the different path lengths to the two ears that matter.'},
    rb: 1, r: 1, rwhy: 'Four indicative points allow at most 1 linkage mark (mark scheme table), and the answer is linked, so it gets 1. This mark scheme also says each linkage mark needs at least 2 points from its own half (IP1–IP3, then IP4–IP6). The wrong statement in sentence 4 earns nothing, but it doesn’t cost a mark.'
  },
  prompts: [['Reaching both ears','How does the ANR sound get to the ear on the far side?'],['Cancelled','How do the waves arrive at the ear where the sound cancels, and what happens?'],['Louder','How do they arrive at the other ear, and why are the two ears different?']]
});

defQ('a2-9PH0-02-specimen_q13', {
  shape: 'Two chains: quieter (reflections → antiphase → destructive) and louder (in phase → constructive), then the fix (absorbing material)',
  text: `The photograph shows a pipe organ in a concert hall.
When the organ is played, sound travels through the air to a person in the audience as a wave. It is found that there are some positions in the concert hall where particular frequencies are quieter than others.
Explain why this might be the case and give an action that could be taken to eliminate this problem.`,
  decode: [
    [1,'What happens to sound at the surfaces of the hall','It is reflected, so sound reaches a seat by more than one path.'],
    [1,'How some frequencies arrive at some seats','With a phase difference of π (an odd number of half wavelengths).'],
    [1,'What that does to those frequencies','Destructive interference: they are quieter.'],
    [1,'How other frequencies arrive','In phase (a whole number of wavelengths), so constructive interference makes them louder.'],
    [1,'How to fix it','Cover the surfaces with absorbing material to reduce the reflections.'],
    [0,'How an organ pipe makes its note','The question is about the hall, not the pipe.'],
    [0,'The speed of sound in air','Not needed for the explanation.'],
    [0,'How loud the organ is','The problem is about some frequencies at some places.']
  ],
  ok: [
    ['r1','Sound waves are reflected from the walls and other surfaces of the hall.','IP1'],
    ['q1','At some positions, some frequencies arrive by different paths with a phase difference of π, an odd number of half wavelengths.','IP2'],
    ['q2','So destructive interference happens, and those frequencies are quieter.','IP3'],
    ['l1','Other frequencies arrive in phase, a whole number of wavelengths apart.','IP4'],
    ['l2','So constructive interference happens, and those frequencies are louder.','IP5'],
    ['a1','To fix it, cover the walls with absorbing material to reduce the reflections.','IP6']
  ],
  wrong: [
    ['x1','Higher frequencies travel faster, so they arrive first and are louder.','Wrong: all frequencies of sound travel at the same speed in air. The differences come from interference between reflected waves.',['higher frequenc[^.;]*(travel|move|go)[^.;]*faster','(travel|move) faster[^.;]*higher frequenc']],
    ['x2','Constructive interference makes some frequencies quieter.','Wrong: constructive interference makes the sound louder. Destructive interference makes it quieter.',['constructive[^.;]*quiet']]
  ],
  irr: [
    ['i1','An organ pipe produces a stationary wave in the air inside it.','True, but it doesn’t explain why some places in the hall are quieter.'],
    ['i2','Sound is a longitudinal wave.','True, but not what the question asks.']
  ],
  chains: [['Quieter','r1|q1|q2'],['Louder','l1|l2'],['The fix','a1']],
  concl: null,
  gaps: [
    ['q1','Missing link: how do the waves arrive at the quiet places?', [['phase or path difference',['phase','path']],['π / half wavelength / antiphase',['π','half','antiphase','180']]]],
    ['a1','Missing link: what action would stop it?', [['absorbing material',['absorb','soft','curtain','carpet','foam']],['on the walls / surfaces',['wall','surface']]]]
  ],
  ms: [
    ['IP1','sound waves incident upon surfaces within the concert hall will be reflected', [[['reflect'],['wall','surface','ceiling','floor','hall']]]],
    ['IP2','some frequencies will arrive from different directions with a phase difference of (any odd multiple of) π radians, or path difference is an odd number of half wavelengths', [[['antiphase','out of phase','180','π','pi rad','half a wavelength','half wavelength','half-wavelength','half wavelengths','λ/2']]]],
    ['IP3','destructive superposition / interference will occur, causing those frequencies to be quieter than others', [[['destructive','cancel'],['quiet','softer','less loud','smaller amplitude','minimum']],[['destructive'],['interfer','superpos']]]],
    ['IP4','other frequencies arrive with a phase difference of zero or (any multiple of) 2π radians, or a whole number of wavelengths', [[['in phase','whole number of wavelengths','2π','phase difference of zero','nλ','zero phase']]]],
    ['IP5','constructive superposition / interference will occur, causing those frequencies to be louder than others', [[['constructive'],['loud','maximum','larger amplitude','reinforce']],[['constructive'],['interfer','superpos']]]],
    ['IP6','the problem arises due to reflections from walls, so use absorbing material on surfaces to reduce reflections', [[['absorb','soft','curtain','carpet','padding','foam','damp'],['wall','surface','reflect','hall']]]]
  ],
  ex: {
    s: ['Sound reflects off the walls of the concert hall.',
        'At some positions the waves arrive in antiphase, so destructive interference makes the sound quieter.',
        'Higher frequencies travel faster, so they arrive first and are louder.',
        'To fix it, put soft material on the walls to absorb the sound.'],
    credit: {IP1:[0], IP2:[1], IP3:[1], IP6:[3]},
    missing: {IP4:'Never explains the other frequencies: they arrive in phase.', IP5:'Never says that constructive interference makes those frequencies louder.'},
    wrong: {2:'All frequencies of sound travel at the same speed in air. The loud and quiet places come from interference.'},
    rb: 1, r: 1, rwhy: 'Four indicative points allow at most 1 linkage mark (mark scheme table), and the answer is linked, so it gets 1. The wrong statement in sentence 3 earns nothing, but it doesn’t cost a mark.'
  },
  prompts: [['Reflections','What happens to the sound at the surfaces of the hall?'],['Quieter and louder','How do the waves arrive at the quiet places, and at the loud places?'],['The fix','What could be done to the hall to stop it?']]
});

defQ('as-8PH0-01-specimen_q17~b', {
  shape: 'Two chains: the student is right (diffraction at the track → interference → constructive where in phase) and why colours (white light is a mixture → each wavelength reinforces at a different angle)',
  text: `An energy-efficient light bulb is used as a reading lamp. The light from the lamp is reflected from the surface of a CD, which consists of a spiral track of elongated bumps with a smooth reflective surface in between.
A physics student notices that although the light from the lamp is white, different colours are seen in the reflected light. He suggests that the colours are produced when diffraction occurs at the surface of the CD.
Discuss the extent to which the student’s suggestion explains the presence of colours in the light reflected from the surface of the CD.`,
  decode: [
    [1,'Whether the student is right','Diffraction does occur when light reflects from the CD surface.'],
    [1,'What each part of the track does','Each ring of the track acts as a diffraction centre, spreading light in all directions.'],
    [1,'What then happens to the light from the many centres','It superposes: there is interference.'],
    [1,'Where the light is reinforced','Where the path difference is a whole number of wavelengths (constructive interference).'],
    [1,'Why colours appear','White light is a mixture of wavelengths, and each wavelength reinforces in a different direction.'],
    [0,'How a CD stores music','Not relevant.'],
    [0,'Calculating the number of electrons in the lamp circuit','That was part (a).'],
    [0,'Whether the lamp is energy efficient','Not relevant.']
  ],
  ok: [
    ['c1','The student is right: diffraction occurs when light is reflected from the CD surface.','IP1'],
    ['c2','Each ring of the track acts as a diffraction centre, scattering light in all directions.','IP2'],
    ['c3','Light from these many sources superposes, so interference occurs.','IP3'],
    ['c4','In directions where the path difference is a whole number of wavelengths, there is constructive interference.','IP4'],
    ['w1','White light is a mixture of different wavelengths.','IP5'],
    ['w2','Each wavelength reinforces in a different direction, so a spectrum of colours is seen.','IP6']
  ],
  wrong: [
    ['x1','The colours are produced by refraction in the plastic, like a prism.','Wrong: the question is about the reflected light. The colours come from diffraction and interference at the track, not refraction.',['refract','prism']],
    ['x2','The CD absorbs some colours and reflects the others.','Wrong: the colours appear in different directions because each wavelength reinforces at a different angle, not because some are absorbed.',['absorbs? (some|certain|the other)[^.;]*colou?rs?']]
  ],
  irr: [
    ['i1','A CD stores data as a pattern of bumps.','True, but it doesn’t explain the colours.'],
    ['i2','The lamp is energy efficient.','True, but not relevant.']
  ],
  chains: [['Diffraction','c1|c2|c3|c4'],['Colours','w1|w2']],
  concl: null,
  gaps: [
    ['c3','Missing link: what happens to the light from the many diffraction centres?', [['superpose / interfere',['superpos','interfer']]]],
    ['w2','Missing link: why does white light give colours?', [['each wavelength',['each wavelength','each colour','different wavelength','different colour']],['different direction',['different direction','different angle','spectrum']]]]
  ],
  ms: [
    ['IP1','analyses the text to conclude that diffraction occurs when light is reflected from the CD surface', [[['suggestion','student','conclude','correct','right','explains','does occur','agree'],['diffract']]]],
    ['IP2','each ring on the CD acts as a diffraction centre, scattering light in all directions', [[['bump','track','ring','groove','line'],['diffraction centre','diffraction center','source','scatter','spread','all directions','slit','grating']]]],
    ['IP3','interference occurs (superposition of light from the multiple light sources)', [[['interfer','superpos']]]],
    ['IP4','in directions with a phase difference of an even multiple of π, or a path difference of a whole number of wavelengths, constructive interference occurs', [[['constructive','reinforce'],['in phase','whole number','path difference','nλ','2π','even multiple']]]],
    ['IP5','white light is a range (mixture) of wavelengths', [[['white light'],['range','mixture','mix','different wavelength','all wavelength','many wavelength','colours']]]],
    ['IP6','hence each wavelength of light reinforces in a different direction, which explains why a spectrum is seen', [[['each wavelength','each colour','every wavelength'],['different direction','different angle','different place','spectrum']]]]
  ],
  ex: {
    s: ['The student is right: diffraction occurs when light reflects off the CD.',
        'The light then interferes.',
        'The colours are produced by refraction in the plastic, like a prism.',
        'White light is a mixture of different wavelengths.',
        'Each wavelength reinforces at a different angle, so we see a spectrum.'],
    credit: {IP1:[0], IP3:[1], IP5:[3], IP6:[4]},
    missing: {IP2:'Never says what diffracts the light: each ring of the track acts as a diffraction centre.', IP4:'Never says where the light reinforces: where the path difference is a whole number of wavelengths.'},
    wrong: {2:'The colours come from diffraction and interference at the track. Refraction is not involved in light reflected from the surface.'},
    rb: 1, r: 1, rwhy: 'Four indicative points allow at most 1 linkage mark (mark scheme table), and the answer is linked, so it gets 1. The wrong statement in sentence 3 earns nothing, but it doesn’t cost a mark.'
  },
  prompts: [['Diffraction','Is the student right? What does each part of the track do to the light?'],['Interference','What happens to light from the many diffraction centres, and where is it reinforced?'],['Colours','Why does white light give a spectrum?']]
});

defQ('as-8PH0-02-jun-2019_q11~a', {
  shape: 'One chain: two waves in opposite directions → superpose → constructive (in phase) and destructive (antiphase) → antinodes and nodes',
  text: `The photograph shows a guitar. The strings of the guitar are at the same tension.
When a string is plucked, a standing wave is set up on the string.
Explain how a standing wave is set up on a string.`,
  decode: [
    [1,'Where the two waves come from','Waves reflect at the fixed ends, so two waves travel in opposite directions.'],
    [1,'What the two waves do','They superpose (interfere).'],
    [1,'Where they reinforce, and where they cancel','Constructive where in phase; destructive where in antiphase.'],
    [1,'How nodes and antinodes form','Nodes from destructive interference, antinodes from constructive.'],
    [1,'What nodes and antinodes are','Nodes: minimum amplitude. Antinodes: maximum amplitude.'],
    [0,'How the tension affects the frequency','Not part of how the standing wave forms.'],
    [0,'How the sound reaches your ear','The question is about the string.'],
    [0,'Calculating the wave speed','No values are given.']
  ],
  ok: [
    ['s1','When the string is plucked, waves reflect at the fixed ends, so two waves travel in opposite directions along the string.','IP1'],
    ['s2','The two waves superpose.','IP2'],
    ['s3','Where the waves are in phase there is constructive interference.','IP3'],
    ['s4','Where the waves are in antiphase there is destructive interference.','IP4'],
    ['s5','Nodes form at points of destructive interference, and antinodes at points of constructive interference.','IP5'],
    ['s6','Nodes are points of minimum amplitude and antinodes are points of maximum amplitude.','IP6']
  ],
  wrong: [
    ['x1','Nodes are points where the string vibrates with maximum amplitude.','Wrong: nodes are points of minimum (zero) amplitude. The maximum amplitude is at the antinodes.',['(?<!anti)nodes? (are|is) (points |places )?(where|of|with)(?:(?!antinode|minimum)[^.;])*maximum']],
    ['x2','A standing wave transfers energy along the string.','Wrong: a standing wave doesn’t transfer energy along the string. The two travelling waves carry energy in opposite directions.',['standing wave[^.;]*transfers? energy']]
  ],
  irr: [
    ['i1','The strings are at the same tension.','True (the question says so), but it doesn’t explain how the standing wave forms.'],
    ['i2','The sound from a guitar is a longitudinal wave in air.','True, but the question is about the wave on the string.']
  ],
  chains: [['Standing wave','s1|s2|s3 s4|s5|s6']],
  concl: null,
  gaps: [
    ['s2','Missing link: what do the two waves do when they meet?', [['superpose / interfere',['superpos','interfer']]]],
    ['s5','Missing link: how do nodes and antinodes form?', [['nodes',['node']],['destructive / constructive',['destructive','constructive']]]]
  ],
  ms: [
    ['IP1','two waves travelling in opposite directions', [[['opposite'],['direction','way']]]],
    ['IP2','superpose / interfere', [[['superpos','interfer']]]],
    ['IP3','constructive (interference) if waves in phase, or if path difference = nλ', [[['constructive'],['in phase','nλ','whole number']]]],
    ['IP4','destructive (interference) if waves in antiphase, or if path difference = (n + ½)λ', [[['destructive'],['antiphase','out of phase','180','π','half','n + ½','n+½']]]],
    ['IP5','nodes are formed from points of destructive (interference), or antinodes from points of constructive (interference)', [[['node'],['destructive']],[['antinode'],['constructive']]]],
    ['IP6','nodes are points with minimum amplitude and antinodes are points with maximum amplitude', [[['node'],['minimum','zero','no amplitude','smallest','does not move','doesn\'t move','stationary']],[['antinode'],['maximum','largest','biggest']]]]
  ],
  ex: {
    s: ['When the string is plucked, waves travel along it and reflect at the ends, so two waves travel in opposite directions.',
        'The two waves superpose.',
        'Where they are in phase there is constructive interference.',
        'Nodes are points where the string vibrates with maximum amplitude.',
        'Antinodes form where the interference is constructive.'],
    credit: {IP1:[0], IP2:[1], IP3:[2], IP5:[4]},
    missing: {IP4:'Never explains the destructive interference where the waves are in antiphase.', IP6:'Never says correctly what nodes and antinodes are: minimum and maximum amplitude.'},
    wrong: {3:'Nodes are points of minimum amplitude. The maximum amplitude is at the antinodes.'},
    rb: 1, r: 1, rwhy: 'Four indicative points allow at most 1 linkage mark (mark scheme table), and the answer is linked, so it gets 1. The wrong statement in sentence 4 earns nothing, but it doesn’t cost a mark.'
  },
  prompts: [['Two waves','Where do the two waves on the string come from, and what do they do?'],['Interference','Where do they interfere constructively, and where destructively?'],['Nodes and antinodes','How do nodes and antinodes form, and what are they?']]
});

defQ('a2-9PH0-02-jun-2023_q17~a', {
  shape: 'Two chains: the bright lines (superposition → constructive → bright lines; central maximum both colours) and the colours (nλ = d sin θ → red further out than blue)',
  text: `Scientists can analyse light from stars that has passed through a diffraction grating.
Explain the pattern produced when a mixture of blue and red light, from the same source, passes through a diffraction grating.`,
  decode: [
    [1,'What the waves from different slits do','They superpose (interfere).'],
    [1,'Where the waves reinforce','Where the path difference is nλ: constructive interference.'],
    [1,'What is seen there','Bright lines (maxima).'],
    [1,'What the central line looks like','Red and blue together: a mixture (purple).'],
    [1,'Where the red and blue lines are','nλ = d sin θ: the longer red wavelength gives larger angles, so the next blue line is closer to the centre.'],
    [0,'How the dark lines in a star’s spectrum form','That is part (b).'],
    [0,'The temperature of the star','Not part of this question.'],
    [0,'How the grating is made','Not relevant.']
  ],
  ok: [
    ['g1','Waves from the different slits superpose.','IP1'],
    ['g2','Constructive interference happens where the path difference is a whole number of wavelengths, nλ.','IP2'],
    ['g3','Bright lines are seen where there is constructive interference.','IP3'],
    ['g4','The central maximum is a mixture of red and blue light, so it looks purple.','IP4'],
    ['c1','Since nλ = d sin θ, the angle of each line is larger for a greater wavelength.','IP5'],
    ['c2','Blue light has a shorter wavelength than red, so the next blue line is closer to the centre than the red line.','IP6']
  ],
  wrong: [
    ['x1','The central maximum is white because all colours go straight through.','Wrong: only red and blue light are present, so the central maximum is a mixture of the two (purple), not white.',['central[^.;]*white','white[^.;]*central']],
    ['x2','Blue light is diffracted through a larger angle than red because it has more energy.','Wrong: the angle depends on the wavelength (nλ = d sin θ). Red has the longer wavelength, so it is diffracted through the larger angle.',['blue[^.;]*(larger|greater|bigger|wider) angle','blue[^.;]*further (out|from the centre)']]
  ],
  irr: [
    ['i1','A diffraction grating has hundreds of slits per millimetre.','True, but it doesn’t explain the pattern on its own.'],
    ['i2','Stars emit light over a wide range of wavelengths.','True, but the question is about a mixture of blue and red light.']
  ],
  chains: [['Bright lines','g1|g2|g3|g4'],['Colours','c1|c2']],
  concl: null,
  gaps: [
    ['g2','Missing link: where do the waves reinforce?', [['constructive',['constructive','reinforce']],['path difference nλ / in phase',['path difference','nλ','whole number','in phase']]]],
    ['c2','Missing link: so where are the blue lines compared with the red?', [['blue',['blue']],['closer to the centre',['closer','nearer','smaller angle']]]]
  ],
  ms: [
    ['IP1','(waves from different slits) undergo superposition / interference', [[['superpos','interfer']]]],
    ['IP2','constructive (interference) where path difference = nλ, or where in phase', [[['constructive'],['path difference','nλ','whole number','in phase']]]],
    ['IP3','(bright) lines seen where constructive interference', [[['bright','maxim','line','spot','fringe'],['constructive']]]],
    ['IP4','central maximum / line due to mixture of red and blue light (accept purple / magenta)', [[['central','centre','center','middle','zero order','zeroth'],['purple','magenta','violet','mauve','mixture','both colours','red and blue','blue and red']]]],
    ['IP5','nλ = d sin θ, so the angle / spacing of lines is larger for a greater wavelength', [[['dsin','d sin','sinθ','sin θ'],['larger','greater','bigger','longer','more']],[['longer wavelength','greater wavelength','larger wavelength'],['larger angle','greater angle','further','bigger angle']]]],
    ['IP6','blue wavelength shorter than red, so the next blue spot is closer than the red spot to the centre spot', [[['blue'],['closer','nearer','smaller angle']],[['red'],['further','larger angle','greater angle']]]]
  ],
  ex: {
    s: ['Waves from the slits superpose.',
        'Where they are in phase there is constructive interference.',
        'The central maximum is white because all colours go straight through.',
        'Red light has a longer wavelength, so it is diffracted through a larger angle.'],
    credit: {IP1:[0], IP2:[1], IP5:[3], IP6:[3]},
    missing: {IP3:'Never says that the constructive interference gives the bright lines you see.', IP4:'Never describes the central maximum correctly: a mixture of red and blue (purple).'},
    wrong: {2:'Only red and blue light are present, so the central maximum is a red and blue mixture (purple), not white.'},
    rb: 1, r: 1, rwhy: 'Four indicative points allow at most 1 linkage mark (mark scheme table), and the answer is linked, so it gets 1. The wrong statement in sentence 3 earns nothing, but it doesn’t cost a mark.'
  },
  prompts: [['Bright lines','What do the waves from the slits do, and where are the bright lines?'],['The centre','What colour is the central maximum, and why?'],['Red and blue','Which colour is diffracted through the larger angle, and why?']]
});

defQ('as-8PH0-02-oct-2020_q13~b', {
  shape: 'Two chains: intensity (atmosphere absorbs UV → lower intensity → fewer photons per second → fewer electrons per second) and photon energy (same frequency → same photon energy, one photon per electron)',
  text: `Spacecraft in orbit will be exposed to ultraviolet radiation from the Sun. Due to the photoelectric effect they can become charged.
The graph shows how the intensity of ultraviolet radiation varies with height above the surface of the Earth.
[img:uvheight]
An aeroplane made of the same metal as the spacecraft is flying at a height of 10 km.
Explain why the aeroplane charges at a slower rate than the spacecraft due to the photoelectric effect.`,
  decode: [
    [1,'How the UV intensity at 10 km compares','It is lower at lower altitude.'],
    [1,'Why the intensity is lower','UV is absorbed by the atmosphere.'],
    [1,'Whether each photon has less energy at 10 km','No: E = hf and the frequency is the same, so the photoelectric effect still happens.'],
    [1,'What a lower intensity means for photons','Fewer photons arrive per second.'],
    [1,'How that changes the number of electrons released','One photon releases one electron, so fewer electrons are released per second.'],
    [0,'Which metal the spacecraft is made of','That was part (a).'],
    [0,'How fast the aeroplane flies','Not relevant to the photoelectric effect.'],
    [0,'Why UV is harmful to skin','Not relevant.']
  ],
  ok: [
    ['i1','At 10 km the intensity of the UV radiation is lower than at the height of the spacecraft.','IP1'],
    ['i2','This is because UV radiation is absorbed in the atmosphere.','IP2'],
    ['p1','E = hf and the frequency is unchanged, so the energy of each photon is the same at lower altitude and the photoelectric effect still occurs.','IP3'],
    ['i3','A lower intensity means fewer photons arrive per second.','IP4'],
    ['p2','Each photon releases one electron.','IP5'],
    ['i4','So electrons are released at a lower rate at lower altitude.','IP6']
  ],
  wrong: [
    ['x1','At lower altitude each photon has less energy, so fewer electrons are released.','Wrong: the photon energy depends only on the frequency (E = hf), which doesn’t change. There are fewer photons, not weaker ones.',['(each photon|photons?) (has|have) (less|lower|smaller) energy','energy of (each|the|a) photons? (is |gets |becomes )?(less|lower|smaller|decreases)']],
    ['x2','The work function of the metal is larger at lower altitude.','Wrong: the work function is a property of the metal. It doesn’t depend on the altitude.',['work function[^.;]*(larger|greater|higher|increase)']]
  ],
  irr: [
    ['i5','The aeroplane flies much more slowly than the spacecraft.','True, but the speed doesn’t affect the photoelectric effect.'],
    ['i6','Ultraviolet radiation can damage skin.','True, but not relevant.']
  ],
  chains: [['Intensity','i1|i2 i3|i4'],['Photons','p1 p2']],
  concl: null,
  gaps: [
    ['i3','Missing link: what does a lower intensity mean for the photons?', [['photons',['photon']],['fewer per second',['fewer','per second','each second','number']]]],
    ['p1','Missing link: does each photon have less energy at 10 km?', [['photon energy',['energy']],['unchanged, since E = hf',['same','unchanged','hf','frequency']]]]
  ],
  ms: [
    ['IP1','intensity of UV radiation decreases as altitude decreases', [[['intensity'],['lower','less','smaller','decrease','reduc'],['10 km','lower altitude','lower height','aeroplane','plane','closer to']]]],
    ['IP2','(because) UV radiation is absorbed in the atmosphere', [[['absorb'],['atmosphere','air']]]],
    ['IP3','E ∝ frequency, so the energy of a photon is unchanged at lower altitude (so the photoelectric effect still occurs)', [[['photon energy','energy of each photon','energy of the photon','energy of a photon','photon has the same energy','photons have the same energy','photons still have','photon still has','each photon still'],['same','unchanged','does not change','doesn\'t change','still','frequency']]]],
    ['IP4','links intensity of UV to number of photons per second', [[['intensity'],['number of photons','photons per second','fewer photons','photons each second']]]],
    ['IP5','one electron to one photon', [[['one photon','each photon','a photon','a single photon'],['one electron','an electron','a single electron']]]],
    ['IP6','resulting in a lower rate of electrons released at lower altitude', [[['electrons'],['fewer','lower rate','slower','per second','each second'],['released','emitted','lost','leave']]]]
  ],
  ex: {
    s: ['At 10 km the intensity of the UV is lower than in orbit.',
        'This is because the atmosphere absorbs some of the UV.',
        'At lower altitude each photon has less energy, so fewer electrons are released.',
        'A lower intensity means fewer photons per second.',
        'So electrons are released at a lower rate.'],
    credit: {IP1:[0], IP2:[1], IP4:[3], IP6:[4]},
    missing: {IP3:'Never says that each photon still has the same energy (E = hf, same frequency), so the photoelectric effect still happens.', IP5:'Never says that one photon releases one electron, which links fewer photons to fewer electrons.'},
    wrong: {2:'The photon energy depends only on the frequency, which is the same at 10 km. There are fewer photons per second, not weaker photons.'},
    rb: 1, r: 1, rwhy: 'Four indicative points allow at most 1 linkage mark (mark scheme table), and the answer is linked, so it gets 1. The wrong statement in sentence 3 earns nothing, but it doesn’t cost a mark.'
  },
  prompts: [['Intensity','How does the UV intensity at 10 km compare with orbit, and why?'],['Each photon','Does each photon have less energy at 10 km?'],['Rate','What does a lower intensity mean for the number of photons and electrons each second?']]
});

defQ('as-8PH0-02-specimen_q13~b', {
  shape: 'Two chains: the ray width (narrow → less uncertainty in its position) and the angles (large range → protractor precision → smaller percentage uncertainty → better final answer)',
  text: `The refractive index of glass may be determined by measuring angles of incidence and angles of refraction for light passing into a glass block.
Explain how the choice of the width of the ray of light and the range of the angles of incidence can ensure the accuracy of the result.`,
  decode: [
    [1,'What width of ray to use','A narrow ray.'],
    [1,'Why a narrow ray helps','Its position (and so its angle) can be found with less uncertainty.'],
    [1,'What angles to use','A range of large angles of incidence.'],
    [1,'What limits the precision of each angle','The protractor (to the nearest degree).'],
    [1,'Why large angles help','The percentage uncertainty is smaller, so the uncertainty in sin i / sin r (or the graph) is smaller.'],
    [0,'The refractive index of glass','The question is about the method, not the value.'],
    [0,'Total internal reflection','Not part of this method.'],
    [0,'Which colour of light to use','Not asked.']
  ],
  ok: [
    ['w1','A narrow ray of light should be used.','IP1'],
    ['w2','This reduces the uncertainty in the position of the ray, so its angle can be found more precisely.','IP2'],
    ['a1','A range of large angles of incidence should be used.','IP3'],
    ['a2','The precision of each angle is set by the protractor, which reads to the nearest degree.','IP4'],
    ['a3','For larger angles the percentage uncertainty in each angle is smaller.','IP5'],
    ['a4','So the uncertainty in the final value from sin i / sin r, or from the graph, is smaller.','IP6']
  ],
  wrong: [
    ['x1','A wide ray is better because it is brighter and easier to see.','Wrong: the edges of a wide ray are hard to locate, so the uncertainty in its position is larger. A narrow ray is better.',['wide (ray|beam)[^.;]*better','(use|choose) a wide (ray|beam)']],
    ['x2','Small angles should be used so the ray doesn’t bend too much.','Wrong: with small angles, the protractor’s uncertainty of 1° is a large percentage of each angle. Large angles give smaller percentage uncertainties.',['(use|choose|should be used)[^.;]*small angles','small angles (should|are better)']]
  ],
  irr: [
    ['i1','The refractive index of glass is about 1.5.','True, but it doesn’t explain how to make the result accurate.'],
    ['i2','Light bends towards the normal when it enters glass.','True, but it doesn’t explain the choices of width and angles.']
  ],
  chains: [['Ray width','w1|w2'],['Angles','a1|a2|a3|a4']],
  concl: null,
  gaps: [
    ['w2','Missing link: why is a narrow ray better?', [['position / angle of the ray',['position','angle','where']],['less uncertainty',['uncertain','precis','accura']]]],
    ['a3','Missing link: why are large angles better?', [['percentage uncertainty',['percentage','%','fractional']],['smaller',['smaller','less','lower','reduce']]]]
  ],
  ms: [
    ['IP1','a narrow ray should be used', [[['narrow','thin'],['ray','beam']]]],
    ['IP2','because it reduces uncertainty in the position (angle) of the ray (accept allows position to be determined with greater precision)', [[['narrow','thin'],['uncertain','precis','accura'],['position','where','direction','centre','middle']],[['position of the ray','position of ray','where the ray','centre of the ray','middle of the ray','edge of the ray'],['uncertain','precis','accura']]]],
    ['IP3','a range of large angles should be used', [[['range','large','wide'],['angle']]]],
    ['IP4','because the precision of the measurement will be determined by the protractor', [[['protractor'],['precision','resolution','1°','1 degree','uncertainty','nearest']]]],
    ['IP5','for larger angles the percentage uncertainty will be smaller', [[['percentage uncertainty','% uncertainty','percentage error','fractional uncertainty'],['smaller','less','lower','reduce']]]],
    ['IP6','a smaller uncertainty in the final answer from sin i / sin r (and thus greater accuracy), or graph', [[['sin i','sin r','refractive index','graph','final answer','final value','result'],['uncertain','accura','precis']]]]
  ],
  ex: {
    s: ['A narrow ray should be used.',
        'Small angles should be used so the ray doesn’t bend too much.',
        'Using a large range of angles reduces the uncertainty.',
        'The protractor can only measure to the nearest degree.',
        'So the percentage uncertainty in each angle is smaller for large angles.'],
    credit: {IP1:[0], IP3:[2], IP4:[3], IP5:[4]},
    missing: {IP2:'Says to use a narrow ray but never says why: it reduces the uncertainty in the position of the ray.', IP6:'Never links the angles to the final answer: the uncertainty in sin i / sin r (or the graph) is smaller.'},
    wrong: {1:'Small angles give large percentage uncertainties, because the protractor’s uncertainty is the same for every angle. It also contradicts sentence 3.'},
    rb: 1, r: 1, rwhy: 'Four indicative points allow at most 1 linkage mark (mark scheme table), and the answer is linked, so it gets 1. The wrong statement in sentence 2 earns nothing, but it doesn’t cost a mark.'
  },
  prompts: [['Ray width','What width of ray should be used, and why?'],['Angles','What range of angles should be used, and what limits the precision of each one?'],['Uncertainty','How does that affect the percentage uncertainty and the final result?']]
});

defQ('a2-9PH0-02-jun-2017_q15', {
  shape: 'One chain: unpolarised → filter 1 halves it (absorbs perpendicular components) → filter 2 aligned passes all → rotating passes only a component → none at 90°',
  text: `The diagram shows apparatus used to investigate polarising filters.
[img:polfilters]
The arrows show the orientation of the plane of polarisation of the filters.
Light is incident on filter 1 and the intensity of the light is measured, using the light detector, when the filters are in the positions shown. Filter 2 is then rotated and the intensity of light is measured for different angles of rotation θ.
The intensity of light measured with no filters present is I₀. The results are shown on the graph.
[img:polgraph]
Explain the effect of the filters on the intensity of light and why the intensity varies as shown.`,
  decode: [
    [1,'What the light from the source is like','Unpolarised: oscillations in all planes.'],
    [1,'What filter 1 does to the intensity','It halves it, to I₀/2.'],
    [1,'How filter 1 does it','It absorbs the components perpendicular to its plane (and transmits the parallel ones).'],
    [1,'What happens at 0° and 180°','Filter 2 is aligned with filter 1, so all the light from filter 1 passes.'],
    [1,'What happens as filter 2 is rotated, and at 90°','Only the component in filter 2’s plane passes, so the intensity falls, to zero at 90°.'],
    [0,'How the light detector works','Not part of the explanation.'],
    [0,'Why sound can’t be polarised','Not asked.'],
    [0,'Calculating the intensity at 45°','No calculation is asked for.']
  ],
  ok: [
    ['p1','Light from the source is unpolarised: it has oscillations in all planes.','IP1'],
    ['p2','Filter 1 reduces the intensity to half, I₀/2.','IP2'],
    ['p3','It does this by absorbing the components perpendicular to its plane and transmitting the parallel components.','IP3'],
    ['p4','At 0° and 180° filter 2 is aligned with filter 1, so all the light from filter 1 passes through filter 2.','IP4'],
    ['p5','As filter 2 is rotated, only the component of the light in the plane of filter 2 is allowed through, so the intensity decreases.','IP5'],
    ['p6','At 90° all the light is absorbed, because the planes of polarisation are at right angles.','IP6']
  ],
  wrong: [
    ['x1','Light is a longitudinal wave, so it can be polarised.','Wrong: light is a transverse wave. Only transverse waves can be polarised.',['longitudinal']],
    ['x2','Each filter halves the intensity, so with both filters it is always I₀/4.','Wrong: filter 2 lets through all, part or none of the light from filter 1, depending on the angle. That is why the graph varies.',['always[^.;]*(i0/4|quarter)','each filter halves']]
  ],
  irr: [
    ['i1','The light detector gives a reading proportional to the intensity.','True, but it doesn’t explain the effect of the filters.'],
    ['i2','Polarising filters are used in sunglasses.','True, but not relevant.']
  ],
  chains: [['Through the filters','p1|p2 p3|p4|p5|p6']],
  concl: null,
  gaps: [
    ['p3','Missing link: how does filter 1 halve the intensity?', [['absorbs / transmits',['absorb','transmit','block','let through']],['perpendicular / parallel components',['perpendicular','parallel','right angles','one plane']]]],
    ['p5','Missing link: what happens as filter 2 is rotated?', [['component',['component','part','some']],['intensity decreases',['decrease','less','reduc','falls']]]]
  ],
  ms: [
    ['IP1','light from the source is unpolarised, or has oscillations in all planes', [[['unpolari','all planes','all directions','every plane','many planes']]]],
    ['IP2','intensity is reduced to ½ by filter 1', [[['half','halves','halved','½','i0/2','50%'],['filter 1','first filter','intensity']]]],
    ['IP3','by absorbing the perpendicular components, or by transmitting the parallel components', [[['absorb','block','remove'],['perpendicular','at right angles']],[['transmit','let through','allow','pass'],['parallel','same plane','one plane']]]],
    ['IP4','at 0° / 180° filter 2 is aligned with filter 1, so all light through filter 1 passes through filter 2', [[['0°','180','aligned','parallel'],['all','maximum','i0/2','same intensity']]]],
    ['IP5','as filter 2 is rotated only the component of the light from filter 1 in the plane of filter 2 is allowed through, so the intensity reduces', [[['rotat','turn'],['component','only part','less','reduc','decrease']]]],
    ['IP6','at 90°, all light is absorbed because their planes (of polarisation) are at right angles', [[['90'],['absorb','zero','no light','none','block','dark','minimum']]]]
  ],
  ex: {
    s: ['Light from the bulb is unpolarised.',
        'Filter 1 halves the intensity to I₀/2.',
        'Light is a longitudinal wave, so it can be polarised.',
        'As filter 2 is rotated, less of the light passes through.',
        'At 90° no light passes because the filters are at right angles.'],
    credit: {IP1:[0], IP2:[1], IP5:[3], IP6:[4]},
    missing: {IP3:'Never says how filter 1 halves the intensity: it absorbs the components perpendicular to its plane.', IP4:'Never explains the maximum at 0° and 180°: the filters are aligned, so all the light from filter 1 passes.'},
    wrong: {2:'Light is a transverse wave. Longitudinal waves can’t be polarised.'},
    rb: 1, r: 1, rwhy: 'Four indicative points allow at most 1 linkage mark (mark scheme table), and the answer is linked, so it gets 1. The wrong statement in sentence 3 earns nothing, but it doesn’t cost a mark.'
  },
  prompts: [['Filter 1','What is the light like before filter 1, and what does filter 1 do to it?'],['Filter 2 aligned','What happens at 0° and 180°?'],['Rotating','What happens as filter 2 is rotated, and at 90°?']]
});

defQ('as-8PH0-02-nov-2021_q13', {
  shape: 'Two chains: bright at 180° (oscillations parallel → all transmitted) and dark at 270° (perpendicular → all absorbed), resting on the screen’s light being polarised, with a gradual change between',
  text: `A student views a laptop screen through a polarising filter. Initially the screen appears normal brightness. He rotates the filter to 90° and observes that the screen appears dark.
Explain what the student observes as he gradually rotates the filter to 180° and then to 270°.`,
  decode: [
    [1,'Why the filter makes any difference','Light from the screen is (partially) polarised.'],
    [1,'What he sees at 180°','The screen is normal brightness again.'],
    [1,'Why it is bright at 180°','The oscillations are parallel to the filter, so all the light is transmitted.'],
    [1,'What he sees at 270°','The screen is dark again.'],
    [1,'Why it is dark at 270°, and what happens in between','The oscillations are perpendicular, so all the light is absorbed. The change is gradual.'],
    [0,'How a laptop screen makes light','Not part of the explanation.'],
    [0,'What happens at 360°','Not asked, though it would be bright again.'],
    [0,'Why sunglasses use polarising filters','Not relevant.']
  ],
  ok: [
    ['p1','Light from the laptop screen is polarised.','IP6'],
    ['b1','At 180° the screen appears normal brightness again.','IP1'],
    ['b2','The oscillations of the light are parallel to the filter, so all the light is transmitted.','IP2'],
    ['d1','At 270° the screen appears dark again.','IP3'],
    ['d2','The oscillations are perpendicular to the filter, so all the light is absorbed.','IP4'],
    ['g1','Between these angles the brightness changes gradually.','IP5']
  ],
  wrong: [
    ['x1','At 180° the screen is dark again, because the filter has turned through another 90°.','Wrong: at 180° the filter is back in line with the light’s plane of polarisation, so the screen is bright. It is dark at 90° and 270°.',['180[^.;]*dark','dark[^.;]*180']],
    ['x2','The screen gives out unpolarised light, so it goes dark at 90°.','Wrong: unpolarised light would look the same at every angle. The screen goes dark at 90° because its light is polarised.',['screen[^.;]*unpolari','unpolari[^.;]*screen']]
  ],
  irr: [
    ['i1','Laptop screens use liquid crystals.','True, but it doesn’t explain what the student sees.'],
    ['i2','Light is an electromagnetic wave.','True, but it doesn’t explain what the student sees.']
  ],
  chains: [['Bright at 180°','b1|b2'],['Dark at 270°','d1|d2'],['Why it changes','p1 g1']],
  concl: null,
  gaps: [
    ['b2','Missing link: why is the screen bright at 180°?', [['parallel / aligned',['parallel','aligned','same direction']],['all transmitted',['transmit','pass','through']]]],
    ['d2','Missing link: why is the screen dark at 270°?', [['perpendicular',['perpendicular','right angles']],['absorbed',['absorb','block','no light']]]]
  ],
  ms: [
    ['IP1','at 180° the screen is normal / bright', [[['180'],['bright','normal','same as']]]],
    ['IP2','when oscillations / vibrations are parallel to the filter all the light is transmitted (or no light is absorbed)', [[['parallel','same direction','aligned','line up'],['transmit','pass','through','not absorbed','no light is absorbed']]]],
    ['IP3','at 270° the screen is dark / darkest / black', [[['270'],['dark','black']]]],
    ['IP4','when oscillations / vibrations are perpendicular to the filter all the light is absorbed (or no light is transmitted)', [[['perpendicular','right angles'],['absorb','block','no light','not transmitted','none']]]],
    ['IP5','the idea of a gradual change as the filter is rotated', [[['gradual','steadily','progressively','gets darker','gets brighter','becomes darker','becomes brighter','smoothly','slowly']]]],
    ['IP6','light from the screen is (partially) polarised', [[['screen','laptop','light from'],['polarised','polarized']]]]
  ],
  ex: {
    s: ['Light from a laptop screen is polarised.',
        'At 180° the screen is bright again.',
        'The screen gives out unpolarised light, so it goes dark at 90°.',
        'At 270° the screen is dark.',
        'Then the oscillations are perpendicular to the filter, so the light is absorbed.'],
    credit: {IP6:[0], IP1:[1], IP3:[3], IP4:[4]},
    missing: {IP2:'Never explains why the screen is bright at 180°: the oscillations are parallel to the filter, so all the light is transmitted.', IP5:'Never mentions the gradual change between the bright and dark positions.'},
    wrong: {2:'If the light were unpolarised, rotating the filter would make no difference. This contradicts the first sentence.'},
    rb: 1, r: 1, rwhy: 'Four indicative points allow at most 1 linkage mark (mark scheme table), and the answer is linked, so it gets 1. The wrong statement in sentence 3 earns nothing, but it doesn’t cost a mark.'
  },
  prompts: [['The screen’s light','Why does rotating the filter make any difference?'],['180°','What does he see at 180°, and why?'],['270° and between','What does he see at 270°, and how does the brightness change in between?']]
});

defQ('as-8PH0-02-jun-2016_q13~a', {
  shape: 'Two chains: electrons (diffraction pattern → waves → faster gives smaller rings → shorter wavelength, by nλ = d sin θ and λ = h/p) and graphite (regular structure)',
  text: `An electron beam is directed onto crystalline graphite. A fluorescent screen on the other side of the crystal shows the pattern in Figure 1 (left). The brighter areas correspond to higher electron intensity.
The speed of the electrons is increased and the resulting pattern is shown in Figure 2 (right).
[img:graphite]
Discuss the conclusions that can be drawn from this information about the behaviour of electrons and the structure of graphite.`,
  decode: [
    [1,'What the rings are','A diffraction (interference) pattern.'],
    [1,'What that says about electrons','Electrons behave as waves.'],
    [1,'What happens when the electrons go faster','The rings get smaller.'],
    [1,'Why the rings get smaller','nλ = d sin θ: smaller angles mean a shorter wavelength, which fits λ = h/p as the momentum increases.'],
    [1,'What it says about graphite','It has a regular, layered structure with uniform spacing.'],
    [0,'How the fluorescent screen glows','Not part of the conclusions.'],
    [0,'Calculating the de Broglie wavelength','No values are given.'],
    [0,'Why graphite conducts electricity','Not relevant.']
  ],
  ok: [
    ['e1','The rings are a diffraction pattern.','IP1'],
    ['e2','So the electrons are behaving as waves.','IP2'],
    ['e3','When the speed of the electrons increases, the rings get smaller.','IP3'],
    ['e4','Using nλ = d sin θ, a smaller angle θ means a smaller wavelength.','IP4'],
    ['e5','This fits the de Broglie equation λ = h/p: as the momentum increases, the wavelength decreases.','IP5'],
    ['g1','The graphite must have a regular, layered structure, with gaps at uniform distances.','IP6']
  ],
  wrong: [
    ['x1','Faster electrons have a longer wavelength, so the rings get smaller.','Wrong: faster electrons have more momentum, so λ = h/p gives a shorter wavelength. That is why the rings get smaller.',['faster[^.;]*longer wavelength','longer wavelength[^.;]*faster']],
    ['x2','The rings are caused by electrons bouncing off the atoms like particles.','Wrong: a ring pattern of bright and dark areas is a diffraction pattern, which shows wave behaviour.',['(bounc|rebound)[^.;]*(like|as) particles']]
  ],
  irr: [
    ['i1','The screen glows where electrons hit it.','True, but it is how the pattern is seen, not a conclusion.'],
    ['i2','Graphite is a form of carbon.','True, but not a conclusion from the patterns.']
  ],
  chains: [['Electrons','e1|e2|e3|e4 e5'],['Graphite','g1']],
  concl: null,
  gaps: [
    ['e2','Missing link: what does a diffraction pattern show about electrons?', [['electrons',['electron']],['behave as waves',['wave']]]],
    ['e5','Missing link: why does a higher speed give a shorter wavelength?', [['de Broglie / λ = h/p',['de broglie','h/p','λ = h']],['wavelength decreases',['decrease','smaller','shorter']]]]
  ],
  ms: [
    ['IP1','this is a diffraction / interference pattern', [[['diffraction','interference'],['pattern','rings','circles']]]],
    ['IP2','electrons behave as waves (not ‘waves or particles’ on its own)', [[['electron'],['wave','wavelike','wave-like']]]],
    ['IP3','as speed / momentum increases the circles get smaller', [[['speed','momentum','faster','velocity'],['smaller','closer','condensed','shrink']]]],
    ['IP4','nλ = d sin θ used to justify that as θ decreases λ decreases', [[['dsin','d sin','sinθ','sin θ'],['angle','θ','wavelength','smaller','decrease']]]],
    ['IP5','refers to the de Broglie equation (λ = h/p) to confirm that as speed / momentum increases, wavelength decreases', [[['de broglie','h/p','λ = h','λ=h'],['decrease','smaller','shorter','increase']]]],
    ['IP6','crystal has a regular / layered structure (small gaps at uniform distances)', [[['regular','layer','uniform','evenly spaced','lattice','ordered','repeating'],['structure','spacing','atoms','gaps','arrange','graphite','crystal']]]]
  ],
  ex: {
    s: ['The rings are a diffraction pattern.',
        'So the electrons are behaving as waves.',
        'When the speed increases, the rings get smaller.',
        'Faster electrons have a longer wavelength, so the rings get smaller.',
        'Graphite must have a regular structure.'],
    credit: {IP1:[0], IP2:[1], IP3:[2], IP6:[4]},
    missing: {IP4:'Never uses nλ = d sin θ to link the smaller rings (smaller angles) to a smaller wavelength.', IP5:'Never uses λ = h/p: faster electrons have more momentum, so a shorter wavelength.'},
    wrong: {3:'Faster electrons have more momentum, so their wavelength is shorter (λ = h/p), not longer.'},
    rb: 1, r: 1, rwhy: 'Four indicative points allow at most 1 linkage mark (mark scheme table), and the answer is linked, so it gets 1. The wrong statement in sentence 4 earns nothing, but it doesn’t cost a mark.'
  },
  prompts: [['The pattern','What kind of pattern is this, and what does it show about electrons?'],['Faster electrons','What happens to the rings when the electrons go faster, and why?'],['Graphite','What does the pattern tell you about the structure of graphite?']]
});

defQ('ial-WPH12-jan-2020_q13', {
  shape: 'Two chains: reflection (boundaries → change in density) and distance (time measured → known speed → distance = speed × time, halved)',
  text: `A pulse‑echo technique, using ultrasound, can be used to produce images of an unborn baby.
Explain how the ultrasound scan of the unborn baby is produced.`,
  decode: [
    [1,'What happens to ultrasound at the baby','It is reflected from the boundaries.'],
    [1,'What causes the reflection','A change in density at the boundary.'],
    [1,'What is measured','The time between sending the pulse and receiving the echo.'],
    [1,'What else must be known','The speed of ultrasound in the body.'],
    [1,'How the distance is found','distance = speed × time, using half the time (there and back).'],
    [0,'Why ultrasound is safe for the baby','Not asked.'],
    [0,'The frequency of the ultrasound','Not needed for the explanation.'],
    [0,'How the image is printed','Not part of the physics.']
  ],
  ok: [
    ['r1','Ultrasound pulses are reflected from the boundaries of the baby and the tissues.','IP1'],
    ['r2','The reflection is caused by a change in density at each boundary.','IP2'],
    ['t1','The time taken between a pulse being sent and the echo being received is measured.','IP3'],
    ['t2','The speed of ultrasound in the body is known.','IP4'],
    ['t3','So the distance to each boundary can be calculated with distance = speed × time.','IP5'],
    ['t4','The time must be halved, because the pulse travels to the boundary and back.','IP6']
  ],
  wrong: [
    ['x1','Ultrasound is used because it is a type of electromagnetic wave.','Wrong: ultrasound is a sound wave (longitudinal, mechanical), not an electromagnetic wave.',['ultrasound[^.;]*electromagnetic','electromagnetic wave']],
    ['x2','The ultrasound passes straight through the baby without being reflected.','Wrong: some ultrasound is reflected at every boundary. The echoes are what make the image.',['without being reflected']]
  ],
  irr: [
    ['i1','Ultrasound is safer than X-rays for an unborn baby.','True, but it doesn’t explain how the scan is produced.'],
    ['i2','Ultrasound has a frequency above 20 kHz.','True, but it doesn’t explain how the scan is produced.']
  ],
  chains: [['Reflection','r1|r2'],['Distance','t1 t2|t3|t4']],
  concl: null,
  gaps: [
    ['r2','Missing link: what causes the ultrasound to reflect?', [['density',['density']],['changes at the boundary',['change','different','differ']]]],
    ['t4','Missing link: why must the time be halved?', [['half',['half','halve','½','divide']],['there and back',['back','return','twice','both ways']]]]
  ],
  ms: [
    ['IP1','ultrasound is reflected from boundaries / baby', [[['reflect'],['boundar','baby','tissue','surface','interface','organ','bone']]]],
    ['IP2','(the reflection is caused by a) change in density', [[['density'],['change','different','differ']]]],
    ['IP3','time taken between pulse being sent and received measured', [[['time'],['sent','emit','transmit','pulse','sending'],['receiv','return','detect','echo','back']]]],
    ['IP4','speed of ultrasound is known', [[['speed'],['known','given','constant','1500','1540']]]],
    ['IP5','speed = distance / time can be used (to calculate the distance to the boundary)', [[['distance'],['speed'],['time']]]],
    ['IP6','clear indication that this calculation includes ½ time or ½ distance', [[['half','halve','halved','½','divide by 2','divided by 2','/2','twice'],['time','distance','there and back']]]]
  ],
  ex: {
    s: ['Pulses of ultrasound are sent into the body.',
        'Some ultrasound is reflected at each boundary between tissues.',
        'Ultrasound is used because it is a type of electromagnetic wave.',
        'The time between sending a pulse and receiving the echo is measured.',
        'The distance to each boundary is calculated using distance = speed × time, using half the time.'],
    credit: {IP1:[1], IP3:[3], IP5:[4], IP6:[4]},
    missing: {IP2:'Never says what causes the reflection: a change in density at the boundary.', IP4:'Never says that the speed of ultrasound in the body must be known.'},
    wrong: {2:'Ultrasound is a sound wave, not an electromagnetic wave.'},
    rb: 1, r: 1, rwhy: 'Four indicative points allow at most 1 linkage mark (mark scheme table). This mark scheme gives one linkage mark for IP1 and IP2 together, and one for 3 of IP3–IP6: this answer has the second. The wrong statement in sentence 3 earns nothing, but it doesn’t cost a mark.'
  },
  prompts: [['Echoes','What happens to the ultrasound at each boundary, and why?'],['Timing','What is measured, and what else must be known?'],['Distance','How is the distance to each boundary calculated?']]
});

defQ('as-8PH0-02-jun-2022_q10', {
  shape: 'One chain: pulses sent → reflected by the mirrors → time to return measured → distance = speed × time with c → halved',
  text: `In 1969, astronauts placed an array of mirrors on the surface of the Moon. Scientists can use these to monitor the distance from Earth to the Moon. Light from a laser is used with a pulse‑echo technique.
Describe how the distance of the Moon from Earth can be determined using a pulse‑echo technique.`,
  decode: [
    [1,'What is sent from Earth','Pulses of light from a laser.'],
    [1,'What happens at the Moon','The light reflects from the mirrors.'],
    [1,'What is measured','The time for the reflected light to return.'],
    [1,'How the distance is calculated','distance = speed × time, with the speed of light c.'],
    [1,'Why there is a factor of 2','The light travels there and back, so halve the time (or the distance).'],
    [0,'How the mirrors were placed on the Moon','Not part of the method.'],
    [0,'Why lasers give a narrow beam','Not part of the method.'],
    [0,'The distance to the Moon in km','No values are asked for.']
  ],
  ok: [
    ['m1','A laser on Earth emits short pulses of light towards the Moon.','IP1'],
    ['m2','The light reflects from the mirrors on the Moon.','IP2'],
    ['m3','The time taken for the reflected light to return is measured.','IP3'],
    ['m4','The distance is calculated using distance = speed × time.','IP4'],
    ['m5','The speed used is the speed of light, c = 3.00 × 10⁸ m/s.','IP5'],
    ['m6','The measured time must be halved, because the light travels there and back.','IP6']
  ],
  wrong: [
    ['x1','The light slows down as it travels through space.','Wrong: light travels at c in a vacuum. It doesn’t slow down in space.',['slows? down[^.;]*space','space[^.;]*slows? down']],
    ['x2','Sound pulses could be used instead of light.','Wrong: sound can’t travel through the vacuum of space.',['sound (pulses?|waves?)[^.;]*(could|would|instead)']]
  ],
  irr: [
    ['i1','The mirrors were placed on the Moon in 1969.','True, but it isn’t part of how the distance is found.'],
    ['i2','A laser produces a narrow beam.','True, but it isn’t one of the steps.']
  ],
  chains: [['Pulse-echo','m1|m2|m3|m4 m5|m6']],
  concl: null,
  gaps: [
    ['m3','Missing link: what is measured?', [['time',['time']],['to return',['return','back','receiv','detect']]]],
    ['m6','Missing link: why must the time be halved?', [['half',['half','halve','½','divide']],['there and back',['back','return','both ways','twice']]]]
  ],
  ms: [
    ['IP1','pulses of light are emitted from the laser / Earth, or sent to the Moon / mirror', [[['pulse'],['emit','sent','send','fire','towards','to the moon','laser']]]],
    ['IP2','light reflects from the mirrors', [[['reflect'],['mirror','moon']]]],
    ['IP3','measure the time taken for the reflected light to return', [[['time'],['return','back','receiv','detect']]]],
    ['IP4','calculate distance = speed × time', [[['distance'],['speed'],['time']]]],
    ['IP5','use the speed of light c', [[['speed of light','3 × 10','3.0 × 10','3.00 × 10','3x10','3 x 10','c =','= c']]]],
    ['IP6','measured time must be divided by 2, or calculated distance must be divided by 2', [[['half','halve','halved','½','divide by 2','divided by 2','/2','twice'],['time','distance']]]]
  ],
  ex: {
    s: ['A laser sends pulses of light to the Moon.',
        'The light reflects off the mirrors.',
        'The light slows down as it travels through space.',
        'The time taken for the light to return is measured.',
        'The distance is found using distance = speed × time.'],
    credit: {IP1:[0], IP2:[1], IP3:[3], IP4:[4]},
    missing: {IP5:'Never says which speed to use: the speed of light, c.', IP6:'Never halves the time: the light travels to the Moon and back.'},
    wrong: {2:'Light travels at c through the vacuum of space. It doesn’t slow down.'},
    rb: 1, r: 1, rwhy: 'Four indicative points allow at most 1 linkage mark (mark scheme table), and the answer is linked, so it gets 1. The wrong statement in sentence 3 earns nothing, but it doesn’t cost a mark.'
  },
  prompts: [['Sending','What is sent from Earth, and what happens at the Moon?'],['Measuring','What is measured?'],['Calculating','How is the distance calculated, and why is there a factor of 2?']]
});
// Topic 2.3 – photons, the photoelectric effect and energy levels

defQ('as-8PH0-02-jun-2017_q15', {
  shape: 'Two chains: the photon model (one photon, one electron → E = hf → emitted only above the work function → the rest becomes kinetic energy) and why the wave model fails (energy builds up; kinetic energy would depend on intensity)',
  text: `The behaviour of electromagnetic radiation can be described in terms of a photon model or a wave model.
In the photoelectric effect, electromagnetic radiation is incident on a metal plate and under certain conditions electrons are emitted.
It is observed that, for a given metal,
- no electrons are emitted if the frequency of the incident radiation is below a certain threshold frequency
- electrons are emitted instantaneously if the frequency of the incident radiation is above a certain threshold frequency
- the kinetic energy of the emitted electrons depends only on the frequency of the incident radiation.
Discuss how the photon model of electromagnetic radiation can explain these observations and why the wave model of electromagnetic radiation cannot.`,
  decode: [
    [1,'How radiation and electrons interact in the photon model','One photon interacts with one electron.'],
    [1,'What decides the energy of a photon','E = hf: it is proportional to the frequency.'],
    [1,'When an electron can be emitted','Only if the photon energy is greater than the work function: this explains the threshold.'],
    [1,'Where the extra photon energy goes','It becomes kinetic energy of the electron, so the kinetic energy depends on frequency.'],
    [1,'What the wave model would predict','Energy would build up over time (a delay), and the kinetic energy would depend on intensity.'],
    [0,'How to measure the threshold frequency','The question asks you to explain the observations.'],
    [0,'The value of the Planck constant','No calculation is asked for.'],
    [0,'Uses of photocells','Not relevant.']
  ],
  ok: [
    ['p1','In the photon model, one photon interacts with one electron.','IP1'],
    ['p2','Each photon has energy E = hf, proportional to its frequency.','IP2'],
    ['p3','An electron is emitted instantly, but only if the photon energy is greater than the work function of the metal.','IP3'],
    ['p4','Any photon energy above the work function becomes kinetic energy of the electron.','IP4'],
    ['w1','In the wave model, the energy would build up gradually, so electrons would eventually be emitted at any frequency.','IP5'],
    ['w2','In the wave model, the kinetic energy of the electrons would depend on the intensity of the wave, not the frequency.','IP6']
  ],
  wrong: [
    ['x1','One photon can release several electrons if it has enough energy.','Wrong: each photon gives all its energy to a single electron.',['one photon[^.;]*(several|many|more than one|two) electrons']],
    ['x2','Photons with energy below the work function release electrons more slowly.','Wrong: a photon with energy below the work function releases no electrons at all, however long you wait.',['below the work function[^.;]*(release|emit)[^.;]*slow']]
  ],
  irr: [
    ['i1','The photoelectric effect is used in solar cells.','True, but it doesn’t explain the observations.'],
    ['i2','Electrons are negatively charged.','True, but it doesn’t explain the observations.']
  ],
  chains: [['Photon model','p1|p2|p3|p4'],['Wave model','w1 w2']],
  concl: null,
  gaps: [
    ['p3','Missing link: when can a photon release an electron?', [['work function',['work function']],['photon energy greater',['greater','more','larger','exceed','above','enough']]]],
    ['w2','Missing link: what would the wave model predict about the kinetic energy?', [['wave model',['wave']],['depends on intensity',['intensity','brightness']]]]
  ],
  ms: [
    ['IP1','one photon interacts with one electron', [[['one photon','a single photon','each photon','a photon'],['one electron','a single electron','an electron','each electron']]]],
    ['IP2','each photon has energy proportional to the frequency, or E = hf', [[['photon'],['hf','proportional to','depends on the frequency','depends on frequency']]]],
    ['IP3','the electron is emitted (instantly) only if the energy of the photon is greater than the work function (of the metal)', [[['work function','energy needed','energy to escape','break free'],['greater','more','larger','exceed','enough','above']]]],
    ['IP4','any photon energy over and above the work function is gained by the electron as kinetic energy', [[['kinetic'],['extra','excess','left over','remaining','rest','above the work function','minus']]]],
    ['IP5','(wave model) the energy of the electron would build up and eventually it would be emitted', [[['wave'],['build up','builds up','accumulat','gradually','eventually','delay']]]],
    ['IP6','(wave model) the (kinetic) energy of the emitted electrons would depend on the intensity of the wave (and not the frequency)', [[['wave'],['intensity','brightness'],['kinetic','energy']]]]
  ],
  ex: {
    s: ['In the photon model, one photon gives all its energy to one electron.',
        'Photons with energy below the work function release electrons more slowly.',
        'An electron is only emitted if the photon energy is greater than the work function.',
        'In the wave model, energy would build up over time, so there would be a delay before electrons were emitted.'],
    credit: {IP1:[0], IP3:[2], IP5:[3]},
    missing: {IP2:'Never says that the photon energy depends on the frequency (E = hf), which is why there is a threshold frequency.', IP4:'Never explains the kinetic energy: the photon energy above the work function becomes kinetic energy.', IP6:'Never says what the wave model predicts for the kinetic energy: it would depend on the intensity.'},
    wrong: {1:'A photon with energy below the work function releases no electrons at all. It doesn’t release them slowly.'},
    rb: 1, r: 1, rwhy: 'Three indicative points with some linkage earn 1 linkage mark. In this mark scheme, 2 linkage marks need 4 or more points, from both models. The wrong statement in sentence 2 earns nothing, but it doesn’t cost a mark.'
  },
  prompts: [['One photon','How does radiation interact with electrons in the photon model, and what decides a photon’s energy?'],['The observations','How does this explain the threshold frequency and the kinetic energy?'],['The wave model','What would the wave model predict instead?']]
});

defQ('a2-9PH0-02-oct-2020_q17~a', {
  shape: 'Observations linked to models: instant emission and the threshold (one photon, one electron) against the wave model (energy builds up); the intensity observations',
  text: `In 1905 Einstein published his equation for the photoelectric effect. In 1916 Millikan demonstrated that the maximum kinetic energy of photoelectrons is consistent with Einstein’s equation.
Discuss the extent to which our current understanding of observations of the photoelectric effect supports the idea that light behaves as photons rather than as waves.`,
  decode: [
    [1,'When photoelectrons are emitted','Instantly, when the radiation hits the surface.'],
    [1,'What happens below the threshold frequency','No photoemission, however bright the light.'],
    [1,'What the maximum kinetic energy depends on','Not on the intensity.'],
    [1,'What the intensity does change','The rate of photoemission, which is proportional to the intensity.'],
    [1,'How each model explains these','Photons: one photon gives all its energy to one electron. Waves: energy would be supplied continuously and build up.'],
    [0,'Calculating the Planck constant from Millikan’s graph','That is part (b).'],
    [0,'Mercury energy levels','That is part (c).'],
    [0,'The history of Einstein’s Nobel Prize','Not part of the physics.']
  ],
  ok: [
    ['o1','Photoelectrons are emitted instantaneously when radiation hits the surface.','IP1'],
    ['o2','There is no photoemission below the threshold frequency.','IP2'],
    ['o3','The maximum kinetic energy of the photoelectrons is independent of the intensity of the radiation.','IP3'],
    ['o4','The rate of photoemission is proportional to the intensity of the radiation.','IP4'],
    ['m1','In the photon model, one photon is absorbed by one electron, giving it all its energy at once.','IP5'],
    ['m2','With waves, energy would be supplied to the electron continuously and build up, so there would be a delay and no threshold.','IP6']
  ],
  wrong: [
    ['x1','The wave model explains the threshold frequency.','Wrong: in the wave model, energy builds up at any frequency, so there should be no threshold. Only the photon model explains it.',['wave model (explains|predicts|can explain)[^.;]*threshold']],
    ['x2','A brighter light gives the photoelectrons a greater maximum kinetic energy.','Wrong: the maximum kinetic energy is independent of the intensity. A brighter light gives more photoelectrons per second.',['(brighter|more intense|higher intensity|greater intensity)[^.;]*(greater|more|higher|larger) (maximum )?kinetic']]
  ],
  irr: [
    ['i1','Einstein published his equation in 1905.','True (the question says so), but it isn’t evidence for either model.'],
    ['i2','Light shows diffraction and interference.','True, but the question asks about the photoelectric effect.']
  ],
  chains: [['Photons','o1 o2|m1'],['Waves','m2'],['Intensity','o3 o4']],
  concl: null,
  gaps: [
    ['m1','Missing link: how does the photon model explain instant emission and the threshold?', [['one photon',['one photon','a photon','each photon','single photon']],['one electron',['one electron','an electron','single electron']]]],
    ['m2','Missing link: what would happen if light were a wave?', [['wave',['wave']],['energy builds up / continuous',['build','continuous','accumulat','gradual']]]]
  ],
  ms: [
    ['IP1','photoelectrons are emitted instantaneously when radiation is incident on the surface', [[['instant','immediate','straight away','no delay','no time delay','without delay']]]],
    ['IP2','there is no photoemission below the threshold frequency', [[['threshold'],['below','less than','under','lower than']]]],
    ['IP3','the maximum kinetic energy of the photoelectrons is independent of the intensity of the incident radiation', [[['kinetic'],['independent','does not depend','doesn\'t depend','not depend','unchanged','not affected'],['intensity','brightness']]]],
    ['IP4','the rate of photoemission is proportional to the intensity of the incident radiation', [[['rate','number of electrons','number of photoelectrons','more electrons','electrons per second','more photoelectrons'],['intensity','brightness'],['proportional','increase','more','depends']]]],
    ['IP5','one photon is absorbed by one electron, or all of the energy of one photon is transferred to one electron', [[['one photon','a single photon','each photon','a photon'],['one electron','a single electron','an electron','each electron']]]],
    ['IP6','with waves, energy can be supplied to the electron continuously, or energy can ‘build up’', [[['wave'],['continuous','build up','builds up','accumulat','gradually','over time']]]]
  ],
  ex: {
    s: ['Photoelectrons are emitted instantly when light hits the surface.',
        'No electrons are emitted below the threshold frequency.',
        'The wave model explains the threshold frequency.',
        'One photon is absorbed by one electron, so this supports the photon model.',
        'With waves, energy would build up gradually, so there would be a delay.'],
    credit: {IP1:[0], IP2:[1], IP5:[3], IP6:[4]},
    missing: {IP3:'Never mentions that the maximum kinetic energy is independent of the intensity.', IP4:'Never mentions that the rate of photoemission is proportional to the intensity.'},
    wrong: {2:'The wave model can’t explain the threshold: energy would build up at any frequency.'},
    rb: 1, r: 1, rwhy: 'Four indicative points allow at most 1 linkage mark (mark scheme table), and the answer links observations to both models, so it gets 1. The wrong statement in sentence 3 earns nothing, but it doesn’t cost a mark.'
  },
  prompts: [['Observations','What is observed about when electrons are emitted, and how intensity affects them?'],['Photons','How does the photon model explain these?'],['Waves','What would the wave model predict instead?']]
});

defQ('a2-9PH0-02-jun-2017_q17~a', {
  shape: 'Two chains: which light works (E = hf → must exceed the work function → UV does, lab light doesn’t) and how fast (one photon, one electron → larger sheet, more photons → more electrons per second)',
  text: `A coulombmeter is used to measure charge. In a laboratory demonstration of the photoelectric effect, a sheet of zinc was placed on top of a coulombmeter and the zinc was given a negative charge.
The following observations were made:
- under normal lighting conditions the charge remained constant
- when the zinc was illuminated with ultraviolet light, the magnitude of the charge on the zinc decreased as time passed
- when a larger sheet of zinc was used the charge on the zinc decreased more rapidly.
In each case the initial charge on the zinc was the same.
Explain these observations.`,
  decode: [
    [1,'What decides the energy of a photon','E = hf.'],
    [1,'When a photon can release an electron','Its energy must be greater than the work function of zinc.'],
    [1,'Why UV works but lab light doesn’t','UV photons have enough energy; visible light photons don’t.'],
    [1,'How many electrons one photon releases','One photon interacts with one electron.'],
    [1,'Why the larger sheet loses charge faster','More photons are absorbed per second, so more electrons are emitted per second.'],
    [0,'How a coulombmeter works','Not part of the explanation.'],
    [0,'Whether the decrease is exponential','That is part (b).'],
    [0,'Why zinc is used','Not asked.']
  ],
  ok: [
    ['e1','Each photon has energy E = hf.','IP1'],
    ['e2','An electron is only released if the photon energy is greater than the work function of zinc.','IP2'],
    ['e3','Ultraviolet photons have enough energy to release electrons, but photons of normal light do not.','IP3'],
    ['r1','One photon interacts with one electron.','IP4'],
    ['r2','With a larger sheet, more photons are absorbed in a given time.','IP5'],
    ['r3','So more electrons are emitted per second, and the charge is lost more quickly.','IP6']
  ],
  wrong: [
    ['x1','Normal light has too low an intensity to release electrons.','Wrong: no intensity of normal light will release electrons, because each photon has too little energy. It is the frequency that matters.',['(intensity|brightness)[^.;]*(too low|not (high|bright) enough)','too low an? (intensity|brightness)','too (dim|faint)'],{neg:false}],
    ['x2','The ultraviolet light heats the zinc, so the electrons evaporate off.','Wrong: the electrons are released by single photons (the photoelectric effect), not by heating.',['evaporat','heats? the zinc']]
  ],
  irr: [
    ['i1','Zinc is a metal.','True, but it doesn’t explain the observations.'],
    ['i2','A coulombmeter measures charge.','True (the question says so), but it doesn’t explain the observations.']
  ],
  chains: [['Which light works','e1|e2|e3'],['How fast','r1|r2|r3']],
  concl: null,
  gaps: [
    ['e2','Missing link: when can a photon release an electron?', [['work function',['work function','threshold']],['greater than / enough',['greater','more','enough','exceed','above']]]],
    ['r3','Missing link: what do more photons per second do?', [['more electrons',['electron']],['per second / faster',['per second','each second','given time','faster','more quickly','rate']]]]
  ],
  ms: [
    ['IP1','photon energy E = hf', [[['e = hf','e=hf','hf']],[['photon'],['energy'],['frequency','proportional']]]],
    ['IP2','photon energy must be greater than the work function (of the metal) for the photon to provide enough energy for photoemission (accept threshold frequency)', [[['work function','threshold'],['greater','more','larger','exceed','enough','above']]]],
    ['IP3','UV photons have sufficient energy for photoemission but lab light photons do not', [[['uv','ultraviolet'],['enough','sufficient','high enough','more energy']],[['lab','normal','visible','room'],['not enough','too low','less than','insufficient','below','do not','don\'t']]]],
    ['IP4','one photon interacts with one electron', [[['one photon','a single photon','each photon','a photon'],['one electron','a single electron','an electron','each electron']]]],
    ['IP5','with a larger area more photons are absorbed / incident in a given time', [[['larger','bigger','more area','larger area'],['photon']]]],
    ['IP6','more electrons are emitted in a given time (so the charge is lost more quickly)', [[['electrons'],['given time','per second','each second','faster','more quickly','rate']]]]
  ],
  ex: {
    s: ['Photons of ultraviolet light have enough energy to release electrons.',
        'Normal light has too low an intensity to release electrons.',
        'Each photon releases one electron.',
        'A larger sheet absorbs more photons.'],
    credit: {IP3:[0], IP4:[2], IP5:[3]},
    missing: {IP1:'Never says that the photon energy is E = hf, so depends on frequency.', IP2:'Never compares the photon energy with the work function.', IP6:'Never says that more electrons are emitted per second, which is why the charge falls faster.'},
    wrong: {1:'Intensity doesn’t matter here: each photon of normal light has too little energy, however bright the light.'},
    rb: 1, r: 1, rwhy: 'Three indicative points with some linkage earn 1 linkage mark (in this mark scheme, 2 or 3 points allow 1 linkage mark). The wrong statement in sentence 2 earns nothing, but it doesn’t cost a mark.'
  },
  prompts: [['Photon energy','What decides the energy of a photon, and when can it release an electron?'],['UV and lab light','Why does UV discharge the zinc but normal light doesn’t?'],['The larger sheet','Why does a larger sheet lose its charge faster?']]
});

defQ('ial-WPH12-jun-2021_q15~b', {
  shape: 'Two chains: what the photon energies show (A below both work functions; B between copper and zinc → limits on the work functions) and what the intensity shows (more photons per second, one electron each)',
  text: `A student used two sources, A and B, of electromagnetic radiation to investigate the photoelectric effect for two different metals, copper and zinc. Radiation from A has a photon energy of 2.0 eV, and radiation from B has a photon energy of 4.4 eV.
The following statements were made by the student.
- When radiation of photon energy 2.0 eV from source A is directed towards either of the metal plates no electrons are released, even when the intensity of the radiation is increased.
- When radiation of photon energy 4.4 eV from source B is directed towards the copper plate, no electrons are released. However, when the radiation is directed towards the zinc plate, electrons are released. As the intensity of radiation is increased, electrons are released at a greater rate.
Explain the conclusions that can be made from these statements.`,
  decode: [
    [1,'What source A’s result shows about its frequency','It is below the threshold frequency of both metals.'],
    [1,'What it shows about the photon energy','2.0 eV is less than the work function of either metal.'],
    [1,'What source B’s results show','4.4 eV is less than copper’s work function but greater than zinc’s.'],
    [1,'What you can conclude about the work functions','Zinc’s is between 2.0 eV and 4.4 eV; copper’s is greater than 4.4 eV.'],
    [1,'What the intensity result shows','Intensity is the number of photons per second, and each photon releases one electron.'],
    [0,'Calculating the wavelength of source B','That was part (a).'],
    [0,'Which metal is more reactive','Not relevant.'],
    [0,'The speed of the released electrons','Not asked.']
  ],
  ok: [
    ['a1','The frequency of source A is less than the threshold frequency of either metal.','IP1'],
    ['a2','So the photon energy of source A, 2.0 eV, is less than the work function of either metal.','IP2'],
    ['b1','The photon energy of source B is less than the work function of copper but greater than the work function of zinc.','IP3'],
    ['b2','So the work function of zinc must be between 2.0 eV and 4.4 eV, and the work function of copper is greater than 4.4 eV.','IP4'],
    ['n1','The intensity is linked to the number of photons per second.','IP5'],
    ['n2','Each photon releases one electron, so a greater intensity releases more electrons per second.','IP6']
  ],
  wrong: [
    ['x1','Copper has a lower work function than zinc.','Wrong: B releases electrons from zinc but not copper, so copper’s work function is higher.',['copper[^.;]*(lower|smaller|less) work function','zinc[^.;]*(higher|greater|larger) work function']],
    ['x2','Increasing the intensity of source A would eventually release electrons.','Wrong: the student found no electrons even at higher intensity. Each photon from A has too little energy, however many there are.',['intensity of (source )?a[^.;]*(would|will|eventually|could) release']]
  ],
  irr: [
    ['i1','Copper is a better electrical conductor than zinc.','True, but it isn’t a conclusion from these statements.'],
    ['i2','Electromagnetic radiation travels at 3.00 × 10⁸ m/s in a vacuum.','True, but it isn’t a conclusion from these statements.']
  ],
  chains: [['Photon energy','a1|a2|b1|b2'],['Intensity','n1|n2']],
  concl: null,
  gaps: [
    ['b2','Missing link: what do the two sources tell you about the work function of zinc?', [['zinc',['zinc']],['between 2.0 and 4.4 eV',['between','2.0','4.4']]]],
    ['n2','Missing link: why does a greater intensity release electrons at a greater rate?', [['one photon',['one photon','each photon','a photon']],['one electron',['one electron','an electron']]]]
  ],
  ms: [
    ['IP1','frequency of source A is less than the threshold frequency for either metal (or source B’s is less than copper’s but greater than zinc’s)', [[['frequency'],['threshold']]]],
    ['IP2','(photon) energy of source A is less than the work function for either metal', [[['source a','a\'s','2.0 ev','2 ev','2.0ev'],['work function'],['less','smaller','lower','below']]]],
    ['IP3','(photon) energy of source B is less than the work function for copper but greater than the work function for zinc', [[['source b','b\'s','4.4'],['work function'],['copper'],['zinc']]]],
    ['IP4','work function of zinc must be between 2.0 eV and 4.4 eV, or work function of copper must be greater than 4.4 eV', [[['work function'],['between','greater than 4.4','more than 4.4','above 4.4','> 4.4']]]],
    ['IP5','intensity is (linked to) the number of photons per second', [[['intensity'],['number of photons','photons per second','more photons','photons each second']]]],
    ['IP6','each photon releases one electron (so greater intensity leads to a greater number of electrons per second)', [[['one photon','each photon','a photon','a single photon'],['one electron','an electron','a single electron']]]]
  ],
  ex: {
    s: ['Source A has a frequency below the threshold frequency of both metals.',
        'So the photon energy of 2.0 eV is less than the work function of either metal.',
        'Copper has a lower work function than zinc.',
        'Increasing the intensity increases the number of photons per second.',
        'Each photon releases one electron, so more electrons are released per second.'],
    credit: {IP1:[0], IP2:[1], IP5:[3], IP6:[4]},
    missing: {IP3:'Never compares source B’s photon energy with the work functions of copper and zinc.', IP4:'Never states the conclusion about the work functions: zinc’s is between 2.0 eV and 4.4 eV, copper’s above 4.4 eV.'},
    wrong: {2:'B releases electrons from zinc but not from copper, so copper has the higher work function.'},
    rb: 1, r: 1, rwhy: 'Four indicative points allow at most 1 linkage mark (mark scheme table), and the answer is linked, so it gets 1. The wrong statement in sentence 3 earns nothing, but it doesn’t cost a mark.'
  },
  prompts: [['Source A','What does source A’s result tell you about its frequency and photon energy?'],['Source B','What does source B tell you about the two work functions?'],['Intensity','Why does a higher intensity release electrons at a greater rate?']]
});

defQ('a2-9PH0-03-jun-2023_q7~a', {
  shape: 'One chain: current of electrons → collide with neon atoms → energy transferred → atomic electrons excited → return to a lower state → photon emitted',
  text: `The neon lamp shown is a glass bulb filled with neon gas at low pressure, with two electrodes inside.
When in use, the neon gas between the electrodes emits electromagnetic radiation.
Explain why this happens when there is an electric current between the electrodes.`,
  decode: [
    [1,'What the current is','A movement of electrons between the electrodes.'],
    [1,'What the moving electrons do to the gas','They collide with neon atoms, transferring energy to them.'],
    [1,'What happens inside the neon atoms','Electrons are excited to higher energy states.'],
    [1,'What happens next','The electrons return to lower (ground) states.'],
    [1,'Where the radiation comes from','A photon is emitted each time an electron drops to a lower state.'],
    [0,'The colour of a neon lamp','Not needed for the explanation.'],
    [0,'Why the gas is at low pressure','Not asked.'],
    [0,'Calculating the photon energy','That is part (b).']
  ],
  ok: [
    ['n1','The electric current is a movement of electrons between the electrodes.','IP1'],
    ['n2','These electrons collide with the neon atoms.','IP2'],
    ['n3','In the collisions, energy is transferred to the neon atoms.','IP3'],
    ['n4','Electrons in the neon atoms are excited to higher energy states.','IP4'],
    ['n5','After a short time the electrons return to their ground state.','IP5'],
    ['n6','When an electron returns to a lower energy state, it emits a photon.','IP6']
  ],
  wrong: [
    ['x1','The current heats the neon until it glows, like a filament.','Wrong: the gas glows because of photons emitted as excited atoms de-excite, not because it is hot like a filament.',['glows?[^.;]*(like a filament|because it is hot)','heats? the (neon|gas)[^.;]*glow']],
    ['x2','A photon is emitted when an electron moves up to a higher energy state.','Wrong: an electron absorbs energy to move up. It emits a photon when it drops back down.',['emit[^.;]*(moves?|jumps?|goes) up','(moves?|jumps?|goes) up[^.;]*emit']]
  ],
  irr: [
    ['i1','Neon lamps glow orange-red.','True, but it doesn’t explain why radiation is emitted.'],
    ['i2','The gas is at low pressure.','True (the question says so), but it doesn’t explain the emission.']
  ],
  chains: [['Current to light','n1|n2|n3|n4|n5|n6']],
  concl: null,
  gaps: [
    ['n3','Missing link: what do the collisions do to the neon atoms?', [['energy',['energy']],['transferred to the atoms',['transfer','given','gain','absorb','pass']]]],
    ['n5','Missing link: what happens to the excited electrons?', [['return / drop down',['return','drop','fall','de-excit','down']],['lower / ground state',['lower','ground']]]]
  ],
  ms: [
    ['IP1','the electric current is a movement of electrons (between the electrodes) (accept charge carriers)', [[['current'],['electrons','charge carriers','charged particles'],['flow','movement','moving','move']]]],
    ['IP2','the electrons collide with neon atoms (accept interact)', [[['collide','collision','interact','hit'],['neon','atom']]]],
    ['IP3','energy is transferred to the neon atoms (in the collisions)', [[['energy'],['transfer','given','gain','absorb','pass'],['neon','atom']]]],
    ['IP4','electrons in the neon atoms are promoted to higher energy states, or are excited', [[[' excit','higher energy','higher level','higher state','promoted','move up','moves up','jump up','jumps up']]]],
    ['IP5','(after a short time) electrons in the neon atoms return to their normal / ground state, or de-excite', [[['de-excit','deexcit','return','fall','drop','come back','comes back','move down','moves down','lower energy','lower level','ground state']]]],
    ['IP6','when an electron returns to a lower energy state it emits a photon (of electromagnetic radiation)', [[['photon'],['emit','release','given out','produce']]]]
  ],
  ex: {
    s: ['The current is a flow of electrons between the electrodes.',
        'The electrons collide with the neon atoms.',
        'The current heats the neon until it glows, like a filament.',
        'This excites electrons in the neon atoms to higher energy levels.',
        'They then emit photons.'],
    credit: {IP1:[0], IP2:[1], IP4:[3], IP6:[4]},
    missing: {IP3:'Never says that energy is transferred to the neon atoms in the collisions.', IP5:'Never says that the excited electrons return to a lower (ground) state, which is when the photon is emitted.'},
    wrong: {2:'The gas doesn’t glow because it is hot. It emits photons as excited atoms de-excite.'},
    rb: 1, r: 1, rwhy: 'Four indicative points allow at most 1 linkage mark (mark scheme table), and the answer is linked, so it gets 1. The wrong statement in sentence 3 earns nothing, but it doesn’t cost a mark.'
  },
  prompts: [['The current','What is the current, and what do its electrons do to the neon atoms?'],['Excitation','What happens to the electrons in the neon atoms?'],['Emission','What happens next, and where does the radiation come from?']]
});

defQ('a2-9PH0-02-jun-2024_q18~a', {
  shape: 'One chain: discrete levels → absorbing a photon moves an electron up → photon energy hf must equal the gap → each element has its own levels → its own absorbed wavelengths (dark lines)',
  text: `In 1864, William Huggins and William Miller used dark lines in the spectrum of the Sun to identify elements in the Sun’s atmosphere.
Explain how gases in the Sun’s atmosphere cause dark lines in the spectrum corresponding to different elements.`,
  decode: [
    [1,'What the energy levels of electrons are like','Discrete: only certain energies.'],
    [1,'What absorbing a photon does','It moves an electron to a higher energy level.'],
    [1,'What decides a photon’s energy','E = hf.'],
    [1,'Which photons can be absorbed','Only those whose energy equals a difference between levels.'],
    [1,'Why each element gives its own lines','The levels are specific to each element, so different wavelengths are absorbed.'],
    [0,'How the Doppler effect shifts the lines','That is part (c).'],
    [0,'The temperature of the Sun’s surface','Not part of the explanation.'],
    [0,'How a spectrometer works','Not asked.']
  ],
  ok: [
    ['s1','Electrons in the atoms can only have discrete energy levels.','IP1'],
    ['s2','Absorbing a photon causes an electron to move to a higher energy level.','IP2'],
    ['s3','The energy of a photon is E = hf.','IP3'],
    ['s4','A photon is only absorbed if its energy equals the difference between two energy levels.','IP4'],
    ['s5','The energy levels are specific to each element.','IP5'],
    ['s6','So each element absorbs its own set of frequencies, giving dark lines at different wavelengths.','IP6']
  ],
  wrong: [
    ['x1','The dark lines are caused by the gases emitting light of those wavelengths.','Wrong: dark lines are where light has been absorbed. Emission gives bright lines.',['dark lines?[^.;]*(emit|emission)','gases? emit[^.;]*dark']],
    ['x2','Any photon can be absorbed, as long as it has enough energy.','Wrong: only photons whose energy exactly equals a gap between energy levels are absorbed.',['any photon[^.;]*absorb']]
  ],
  irr: [
    ['i1','The Sun’s spectrum is a continuous spectrum crossed by dark lines.','True, but it describes the spectrum rather than explaining the lines.'],
    ['i2','Hydrogen is the most common element in the Sun.','True, but it doesn’t explain how the lines form.']
  ],
  chains: [['Absorption','s1|s2|s3 s4|s5|s6']],
  concl: null,
  gaps: [
    ['s4','Missing link: which photons can be absorbed?', [['photon energy',['energy']],['equals the difference between levels',['equal','same','match']]]],
    ['s5','Missing link: why does each element give different lines?', [['each element',['element']],['its own levels',['own','specific','different','unique']]]]
  ],
  ms: [
    ['IP1','electrons are in (discrete) energy levels', [[['discrete','fixed','certain','specific','particular','only certain','quantised','quantized'],['energy level','level','energy state']]]],
    ['IP2','absorption of (a single) photon causes an electron to move to a higher energy level', [[['absorb'],['photon'],[' excit','higher','move up','moves up','jump','promot']]]],
    ['IP3','photon energy = hf, or photon energy is proportional to frequency', [[['e = hf','e=hf','hf','proportional to frequency','proportional to the frequency']]]],
    ['IP4','energy of the (absorbed) photon must equal the difference in energy levels', [[['energy'],['equal','same as','match'],['difference','gap','between']]]],
    ['IP5','the (changes in) energy levels are specific to each element', [[['element'],['different','own','specific','unique','particular','each']]]],
    ['IP6','different wavelengths / frequencies of light are absorbed', [[['wavelength','frequenc','colour','color'],['absorb','missing','removed']]]]
  ],
  ex: {
    s: ['Electrons in the gas atoms can only have discrete energy levels.',
        'An electron absorbs a photon and moves to a higher energy level.',
        'Any photon can be absorbed, as long as it has enough energy.',
        'The energy levels are different for each element.',
        'So each element absorbs different wavelengths, giving dark lines in different places.'],
    credit: {IP1:[0], IP2:[1], IP5:[3], IP6:[4]},
    missing: {IP3:'Never links the photon’s energy to its frequency: E = hf.', IP4:'Never says that the photon energy must equal the difference between two energy levels. The answer says the opposite.'},
    wrong: {2:'Only photons whose energy equals a gap between energy levels are absorbed. That is why the lines are sharp.'},
    rb: 1, r: 1, rwhy: 'Four indicative points allow at most 1 linkage mark (mark scheme table), and the answer is linked, so it gets 1. The wrong statement in sentence 3 earns nothing, but it doesn’t cost a mark.'
  },
  prompts: [['Energy levels','What are the energy levels of electrons in an atom like?'],['Absorption','What happens when an electron absorbs a photon, and which photons can be absorbed?'],['Elements','Why does each element give its own dark lines?']]
});

defQ('ial-WPH12-oct-2021_q16~a', {
  shape: 'One chain: absorb energy → move up → drop down, emitting photons → levels are discrete → hydrogen has few level differences → E = hf and v = fλ give only certain wavelengths',
  text: `After an atom of hydrogen has been exposed to suitable electromagnetic radiation, the atom can emit visible light. The emitted light contains a small number of different wavelengths of visible light.
Explain the process that results in the emission of different wavelengths of visible light. Your answer should include reference to energy levels in atoms.`,
  decode: [
    [1,'What the atom does with the radiation','It absorbs photons (energy).'],
    [1,'What happens to its electrons','They move to higher energy levels.'],
    [1,'How the light is emitted','The electrons drop down energy levels, releasing photons.'],
    [1,'What the energy levels are like','Discrete.'],
    [1,'Why only a few wavelengths','Hydrogen has only a few possible level differences; E = hf and v = fλ link each to one wavelength.'],
    [0,'Why air emits many wavelengths','That is part (b).'],
    [0,'The colour of hydrogen light','Not needed.'],
    [0,'How a diffraction grating separates the colours','Not asked.']
  ],
  ok: [
    ['h1','The hydrogen atoms absorb photons from the radiation.','IP1'],
    ['h2','Electrons move up to higher energy levels.','IP2'],
    ['h3','They then drop down energy levels, releasing photons.','IP3'],
    ['h4','The energy levels are discrete.','IP4'],
    ['h5','For hydrogen there is only a small number of possible energy level differences that give visible light.','IP5'],
    ['h6','Since E = hf and v = fλ, only certain wavelengths are emitted.','IP6']
  ],
  wrong: [
    ['x1','A photon is emitted when an electron moves up to a higher energy level.','Wrong: moving up needs energy to be absorbed. A photon is emitted when the electron drops down.',['emit[^.;]*(moves?|jumps?|goes) up','(moves?|jumps?|goes) up[^.;]*emit']],
    ['x2','The hydrogen emits light of all wavelengths, giving a continuous spectrum.','Wrong: hydrogen emits only a few wavelengths (a line spectrum), because the energy levels are discrete.',['all wavelengths','continuous spectrum']]
  ],
  irr: [
    ['i1','Hydrogen is the simplest atom, with one proton and one electron.','True, but it doesn’t explain the emission.'],
    ['i2','Visible light has wavelengths from about 400 nm to 700 nm.','True, but it doesn’t explain the emission.']
  ],
  chains: [['Emission','h1|h2|h3|h4|h5|h6']],
  concl: null,
  gaps: [
    ['h3','Missing link: how is the light emitted?', [['drop down',['drop','fall','down','de-excit','lower']],['photon released',['photon','emit','releas']]]],
    ['h5','Missing link: why only a small number of wavelengths for hydrogen?', [['few / small number',['few','small number','limited']],['level differences',['difference','transition','gap']]]]
  ],
  ms: [
    ['IP1','atoms / electrons absorb energy / photons (not ‘gain energy’)', [[['absorb'],['energy','photon','radiation']]]],
    ['IP2','electrons move to higher energy levels (allow excited)', [[['higher','move up','moves up','jump up','promot',' excit'],['level','state','electron']]]],
    ['IP3','then drop down energy levels, releasing photons (allow de-excited)', [[['drop','fall','return','move down','de-excit','come down','lower'],['photon','emit','releas']]]],
    ['IP4','energy levels are discrete (allow atoms only have certain energy levels)', [[['discrete','fixed','certain','specific','only certain','quantised'],['level','state']]]],
    ['IP5','for hydrogen atoms, there are only a small number of possible energy level differences', [[['small number','few','limited','not many'],['difference','transition','gap']]]],
    ['IP6','since E = hf and v = fλ, only certain wavelengths are emitted', [[['e = hf','e=hf','hf'],['wavelength','v = fλ','c = fλ','fλ']]]]
  ],
  ex: {
    s: ['The hydrogen atoms absorb photons.',
        'A photon is emitted when an electron moves up to a higher energy level.',
        'The electron then drops down to a lower level, releasing a photon.',
        'The energy levels are discrete.',
        'Hydrogen has only a few possible energy differences between levels.'],
    credit: {IP1:[0], IP3:[2], IP4:[3], IP5:[4]},
    missing: {IP2:'The only sentence about moving up is the wrong one, so the excitation step earns nothing.', IP6:'Never links the energy differences to wavelengths: E = hf and v = fλ.'},
    wrong: {1:'Moving up needs energy to be absorbed. The photon is emitted when the electron drops back down.'},
    rb: 1, r: 1, rwhy: 'Four indicative points allow at most 1 linkage mark (mark scheme table), and the answer is linked, so it gets 1. The wrong statement in sentence 2 earns nothing, but it doesn’t cost a mark.'
  },
  prompts: [['Absorbing','What does the atom absorb, and what happens to its electrons?'],['Emitting','How is the light emitted?'],['Few wavelengths','Why are only a small number of wavelengths emitted?']]
});

defQ('a2-9PH0-02-jun-2022_q19~b', {
  shape: 'One chain: collisions give energy → electrons excited → drop down, releasing photons → discrete levels → frequency set by the difference → only certain frequencies',
  text: `A fine-beam tube is used for investigating properties of electrons. An electron beam is produced inside a spherical glass bulb. The bulb contains neon gas at a very low pressure.
Interactions between electrons and the neon atoms in the tube make the beam visible. Part of the spectrum of visible light produced by these interactions is a set of separate coloured lines.
Explain the process that results in the emission of this spectrum. Your answer should include reference to energy levels in atoms.`,
  decode: [
    [1,'How the neon atoms gain energy','By collisions with electrons in the beam.'],
    [1,'What happens inside the neon atoms','Electrons move to higher energy levels (are excited).'],
    [1,'How the light is produced','A photon is released when an electron drops down a level.'],
    [1,'What the energy levels are like','Discrete.'],
    [1,'Why only certain colours','Each photon’s frequency is set by a level difference (E₂ − E₁ = hf), and only certain differences are possible.'],
    [0,'Calculating the number of neon atoms','That was part (a).'],
    [0,'How the beam is bent by a magnetic field','Not part of this question.'],
    [0,'Why the gas is at low pressure','Not asked.']
  ],
  ok: [
    ['f1','Neon atoms absorb energy from collisions with the electrons in the beam.','IP1'],
    ['f2','Electrons in the neon atoms move to higher energy levels.','IP2'],
    ['f3','A photon is released when an electron drops down energy levels.','IP3'],
    ['f4','The atoms have discrete energy levels.','IP4'],
    ['f5','The frequency of each photon is determined by the difference in energy levels: E₂ − E₁ = hf.','IP5'],
    ['f6','There is only a limited number of possible level differences, so only certain frequencies are emitted.','IP6']
  ],
  wrong: [
    ['x1','The neon emits light of all wavelengths, giving a continuous spectrum.','Wrong: the spectrum is a set of lines, because only certain energy changes are possible.',['all wavelengths','continuous spectrum']],
    ['x2','The light comes from the electrons in the beam as they slow down.','Wrong: the light comes from electrons inside the neon atoms dropping between energy levels.',['electrons in the beam[^.;]*(emit|give out|light)','light comes from the (beam|electrons in the beam)']]
  ],
  irr: [
    ['i1','The fine-beam tube is used to find the specific charge of the electron.','True, but it doesn’t explain the spectrum.'],
    ['i2','Neon is a noble gas.','True, but it doesn’t explain the spectrum.']
  ],
  chains: [['Emission','f1|f2|f3|f4|f5|f6']],
  concl: null,
  gaps: [
    ['f2','Missing link: what does the absorbed energy do inside the atom?', [['electrons move up / excited',['higher',' excit','move up','promot']],['energy levels',['level','state']]]],
    ['f5','Missing link: what decides the frequency of each photon?', [['frequency',['frequency','hf']],['difference in energy levels',['difference','e2','gap']]]]
  ],
  ms: [
    ['IP1','electrons in neon atoms (or neon atoms) absorb energy due to electron collisions', [[['collision','collide','hit'],['energy','absorb',' excit']],[['absorb'],['energy'],['neon','atom']]]],
    ['IP2','electrons in neon atoms move to higher energy levels / states, or are excited', [[[' excit','higher'],['level','state','electron','atom']]]],
    ['IP3','a photon is released when an electron drops down energy levels, or de-excites', [[['photon'],['drop','fall','return','de-excit','down','lower']]]],
    ['IP4','electrons / atoms have discrete energy levels / states', [[['discrete','fixed','certain','specific','quantised'],['level','state']]]],
    ['IP5','frequency / wavelength (of emitted photon) is determined by the difference in energy levels, or E₂ − E₁ = hf', [[['frequency','wavelength'],['difference','e2','δe','gap']]]],
    ['IP6','limited number of possible energy levels, and so only certain frequencies / wavelengths are emitted', [[['only','limited','particular','few'],['frequenc','wavelength','lines','colours']]]]
  ],
  ex: {
    s: ['Electrons in the beam collide with neon atoms and give them energy.',
        'Electrons in the neon atoms are excited to higher energy levels.',
        'The neon emits light of all wavelengths, giving a continuous spectrum.',
        'When an electron drops back down, it releases a photon.',
        'The frequency of the photon depends on the difference between the energy levels.'],
    credit: {IP1:[0], IP2:[1], IP3:[3], IP5:[4]},
    missing: {IP4:'Never says that the energy levels are discrete.', IP6:'Never explains why only certain frequencies are emitted: there is only a limited number of level differences. The answer says the opposite.'},
    wrong: {2:'The spectrum is a set of separate lines, not continuous, because only certain energy changes are possible.'},
    rb: 1, r: 1, rwhy: 'Four indicative points allow at most 1 linkage mark (mark scheme table), and the answer is linked, so it gets 1. The wrong statement in sentence 3 earns nothing, but it doesn’t cost a mark.'
  },
  prompts: [['Energy in','How do the neon atoms gain energy, and what happens to their electrons?'],['Light out','How is each photon produced?'],['Separate lines','Why are only certain frequencies emitted?']]
});

defQ('as-8PH0-02-jun-2023_q15~d', {
  shape: 'One chain: discrete levels → excited electron falls → photon emitted → photon energy = level difference → only certain transitions → only certain wavelengths',
  text: `A laser produces light with discrete wavelengths.
The laser contains a gas. A current in the gas causes the atoms in the gas to move to an excited state.
Explain why the excited atoms emit light with discrete wavelengths.`,
  decode: [
    [1,'What the energy levels of the electrons are like','Discrete: only certain energies.'],
    [1,'What an excited electron does','It falls back down to a lower level.'],
    [1,'What is emitted','A photon.'],
    [1,'What decides the photon’s energy','It equals the difference between the two energy levels.'],
    [1,'Why only certain wavelengths','Only certain transitions are possible, and the wavelength depends on the energy change.'],
    [0,'How the standing wave in the laser forms','That is part (a).'],
    [0,'Why laser light is coherent','Not asked.'],
    [0,'How the current excites the atoms','The question tells you this happens.']
  ],
  ok: [
    ['l1','Electron energy levels in the atoms are discrete.','IP1'],
    ['l2','An excited electron falls back down to a lower energy level.','IP2'],
    ['l3','As it does, a photon is emitted.','IP3'],
    ['l4','The photon energy is equal to the difference in energy between the two levels.','IP4'],
    ['l5','Only certain transitions are possible, so only certain photon energies are possible.','IP5'],
    ['l6','The wavelength is inversely proportional to the photon energy, so only discrete wavelengths are emitted.','IP6']
  ],
  wrong: [
    ['x1','The atoms emit light because they are hot, like a filament lamp.','Wrong: the light comes from electrons dropping between discrete energy levels, not from the gas being hot.',['(because|as) (they are|it is) hot','like a filament']],
    ['x2','An electron emits a photon as it moves up to the excited state.','Wrong: moving up needs energy to be absorbed. The photon is emitted when the electron falls back down.',['emit[^.;]*(moves?|jumps?|goes) up','(moves?|jumps?|goes) up[^.;]*emit']]
  ],
  irr: [
    ['i1','Laser light is coherent and monochromatic.','True, but it doesn’t explain why the wavelengths are discrete.'],
    ['i2','The gas is inside a glass tube.','True, but not relevant.']
  ],
  chains: [['Emission','l1|l2|l3|l4|l5|l6']],
  concl: null,
  gaps: [
    ['l4','Missing link: what decides the energy of the emitted photon?', [['photon energy',['energy']],['equal to the level difference',['difference','gap','between']]]],
    ['l6','Missing link: how does the photon energy decide the wavelength?', [['wavelength',['wavelength']],['inversely / depends on energy',['inversely','depends','proportional','corresponds','hc']]]]
  ],
  ms: [
    ['IP1','electron energy levels are discrete, or electrons can only have certain energy states', [[['discrete','fixed','certain','specific','quantised'],['level','state']]]],
    ['IP2','(an excited) electron falls back down (to a lower energy level)', [[['fall','drop','return','move down','moves down','de-excit','come down','comes down','lower']]]],
    ['IP3','a photon is emitted', [[['photon'],['emit','releas','given out','produced']]]],
    ['IP4','the photon energy is equal to the difference in energy between the energy levels', [[['photon','energy'],['equal','same as','match'],['difference','gap','between']]]],
    ['IP5','only certain (energy level) transitions are possible, so only discrete amounts of (photon) energy are possible', [[['only certain','only some','only particular','limited','only specific'],['transition','change','jump','energies','amounts']]]],
    ['IP6','wavelength is inversely proportional to energy (difference), or the wavelength emitted corresponds to the change in energy', [[['wavelength'],['inversely','proportional','corresponds','depends','determined','related','hc']]]]
  ],
  ex: {
    s: ['Electrons in the atoms can only have discrete energy levels.',
        'An excited electron falls back down to a lower level.',
        'The atoms emit light because they are hot, like a filament lamp.',
        'It emits a photon.',
        'The wavelength of the photon depends on the change in energy.'],
    credit: {IP1:[0], IP2:[1], IP3:[3], IP6:[4]},
    missing: {IP4:'Never says that the photon energy equals the difference between the energy levels.', IP5:'Never says that only certain transitions are possible, which is why the wavelengths are discrete.'},
    wrong: {2:'The light doesn’t come from the gas being hot. It comes from electrons falling between discrete energy levels.'},
    rb: 1, r: 1, rwhy: 'Four indicative points allow at most 1 linkage mark (mark scheme table), and the answer is linked, so it gets 1. The wrong statement in sentence 3 earns nothing, but it doesn’t cost a mark.'
  },
  prompts: [['Energy levels','What are the energy levels of the electrons like, and what does an excited electron do?'],['The photon','What is emitted, and what decides its energy?'],['Discrete wavelengths','Why are only certain wavelengths emitted?']]
});

// Topic 2.4 – DC electricity

defQ('a2-9PH0-03-jun-2024_q3', {
  shape: 'One chain: before (equal) → S2 closed (current in bulb 3) → parallel pair has less resistance → p.d. shifts to bulb 2 → bulb 2 brighter, bulb 1 dimmer',
  text: `A student connects three identical 3 V bulbs to a 6 V battery of negligible internal resistance. The circuit includes two switches, S1 and S2, as shown.
[img:bulbs3]
The student closes S1 and records the brightness of each bulb. With S1 still closed, the student closes S2.
Explain how the brightness of bulb 1 compares with the brightness of bulb 2 before and after S2 is closed.`,
  decode: [
    [1,'How bulbs 1 and 2 compare before S2 is closed','They are in series with the same current and p.d., so equally bright.'],
    [1,'What closing S2 does','It lets current flow in bulb 3, which has the same p.d. as bulb 1.'],
    [1,'What happens to the resistance of bulbs 1 and 3 together','They are in parallel, so their combined resistance is lower.'],
    [1,'How the 6 V is now shared','The p.d. across bulb 1 decreases and the p.d. across bulb 2 increases.'],
    [1,'What that does to the brightness','Bulb 2 gets brighter, bulb 1 dimmer: bulb 1 is no longer as bright as bulb 2.'],
    [0,'The internal resistance of the battery','The question says it is negligible.'],
    [0,'Calculating the resistance of each bulb','No calculation is needed.'],
    [0,'How a filament bulb’s resistance changes with temperature','Not needed here.']
  ],
  ok: [
    ['c1','Before S2 is closed, bulbs 1 and 2 have the same current and potential difference, so they are equally bright.','IP1'],
    ['c2','Closing S2 allows a current in bulb 3.','IP2'],
    ['c3','Bulbs 1 and 3 are in parallel, so the resistance of that combination decreases.','IP3'],
    ['c4','So the potential difference across bulb 1 decreases and the potential difference across bulb 2 increases.','IP4'],
    ['c5','The current in bulb 2 increases, so its power increases.','IP5'],
    ['c6','So after S2 is closed, bulb 1 is not as bright as bulb 2.','IP6']
  ],
  wrong: [
    ['x1','Closing S2 increases the resistance of the circuit, so the current decreases.','Wrong: adding bulb 3 in parallel with bulb 1 gives another path, so the total resistance decreases and the current increases.',['(increas|more|greater|higher)[^.;]*resistance of the (whole )?circuit','resistance of the (whole )?circuit (increases|goes up)']],
    ['x2','Bulbs 1 and 2 are in parallel with each other.','Wrong: bulbs 1 and 2 are in series. It is bulbs 1 and 3 that are in parallel once S2 is closed.',['bulbs? 1 and (bulb )?2 (are )?in parallel']]
  ],
  irr: [
    ['i1','The bulbs are rated at 3 V.','True (the question says so), but it doesn’t explain the change.'],
    ['i2','The ammeter reads the current from the battery.','True, but it doesn’t explain the change in brightness.']
  ],
  chains: [['Before and after','c1|c2|c3|c4|c5|c6']],
  concl: null,
  gaps: [
    ['c3','Missing link: what happens to the resistance when bulb 3 is added?', [['parallel',['parallel']],['resistance decreases',['decrease','less','lower','smaller']]]],
    ['c4','Missing link: how is the 6 V now shared between the bulbs?', [['potential difference',['potential difference','voltage','p.d','pd']],['bulb 1 less, bulb 2 more',['decrease','increase','less','more']]]]
  ],
  ms: [
    ['IP1','before closing S2, bulb 1 and bulb 2 have the same p.d. / current, so both bulbs have equal brightness', [[['equal','same'],['brightness','bright']],[['before','at first','initially','only s1'],['same','equal'],['current','p.d','pd','potential difference','voltage','3 v']]]],
    ['IP2','closing switch S2 allows current to flow in bulb 3, or places the same p.d. across bulb 3 as bulb 1', [[['bulb 3'],['current','p.d','pd','potential difference','voltage','lights']]]],
    ['IP3','bulb 1 and bulb 3 are in parallel, so the resistance of the combination decreases', [[['parallel'],['resistance'],['decrease','less','lower','smaller','halve','reduc']]]],
    ['IP4','the p.d. across bulb 1 (and bulb 3) decreases, or the p.d. across bulb 2 increases', [[['p.d','pd','potential difference','voltage'],['bulb 1','bulb 2'],['decrease','increase','less','more','lower','higher','smaller','greater']]]],
    ['IP5','the current in the circuit / bulb 2 increases, so the brightness / power of bulb 2 increases (or the reverse for bulb 1)', [[['current','power'],['bulb 2','bulb 1'],['increase','decrease','more','less','higher','lower']]]],
    ['IP6','(when S2 is closed) bulb 1 is not as bright as bulb 2', [[['bulb 1','bulb 2'],['not as bright','dimmer than','less bright','brighter than','fainter']]]]
  ],
  ex: {
    s: ['Before S2 is closed, bulbs 1 and 2 have the same current, so they are equally bright.',
        'Closing S2 increases the resistance of the circuit, so the current decreases.',
        'Bulbs 1 and 3 are in parallel, so their combined resistance is lower.',
        'So the potential difference across bulb 2 increases.',
        'So bulb 1 is now dimmer than bulb 2.'],
    credit: {IP1:[0], IP3:[2], IP4:[3], IP6:[4]},
    missing: {IP2:'Never says that closing S2 lets current flow through bulb 3.', IP5:'Never links the change in p.d. to the current or power of each bulb, which is what sets the brightness.'},
    wrong: {1:'Adding a parallel path lowers the total resistance, so the current increases. This contradicts sentence 3.'},
    rb: 1, r: 1, rwhy: 'Four indicative points allow at most 1 linkage mark (mark scheme table), and the answer is linked, so it gets 1. The wrong statement in sentence 2 earns nothing, but it doesn’t cost a mark.'
  },
  prompts: [['Before','How do bulbs 1 and 2 compare with only S1 closed?'],['Closing S2','What happens to the resistance when bulb 3 is added, and how is the 6 V shared?'],['After','What happens to the current and power in each bulb, so how do they compare?']]
});

defQ('as-8PH0-01-jun-2023_q14', {
  shape: 'Two chains: dimmer (less resistance → more current → more lost volts → lower terminal p.d.) and warmer (more power in the internal resistance → more thermal energy)',
  text: `A student connects a filament bulb to a battery. The battery has internal resistance. The student connects an identical bulb in parallel with the first bulb, as shown.
[img:parallelbulbs]
He continues to connect identical bulbs in parallel.
The student observes that the bulbs get dimmer as more bulbs are connected. He also observes that the temperature of the battery increases.
Explain these observations.`,
  decode: [
    [1,'What adding bulbs in parallel does to the circuit','The total resistance decreases (more paths).'],
    [1,'What happens to the current from the battery','It increases.'],
    [1,'What happens across the internal resistance','The p.d. across it (the lost volts) increases.'],
    [1,'Why the bulbs get dimmer','The terminal p.d. decreases, so each bulb has a smaller p.d.'],
    [1,'Why the battery gets warmer','More power is transferred in the internal resistance as thermal energy.'],
    [0,'How a filament’s resistance depends on temperature','Not needed here.'],
    [0,'The e.m.f. of the battery changing','The e.m.f. stays the same: it is the terminal p.d. that falls.'],
    [0,'Calculating the internal resistance','No values are given.']
  ],
  ok: [
    ['d1','As more bulbs are added in parallel, the resistance of the circuit decreases.','IP1'],
    ['d2','So the current in the battery increases.','IP2'],
    ['d3','So the potential difference across the internal resistance (the lost volts) increases.','IP3'],
    ['d4','So the terminal potential difference decreases, and the bulbs get dimmer.','IP4'],
    ['w1','More power is transferred in the battery’s internal resistance.','IP5'],
    ['w2','So the thermal energy in the battery increases, and its temperature rises.','IP6']
  ],
  wrong: [
    ['x1','The current is used up by the bulbs, so each bulb gets less.','Wrong: current is not used up. The current from the battery increases; the bulbs are dimmer because the terminal p.d. falls.',['used up','current is (used|consumed)']],
    ['x2','The battery warms up because the bulbs heat it.','Wrong: the battery heats up because of the energy transferred in its own internal resistance.',['bulbs? (heat|warm)[^.;]*battery','battery[^.;]*because (of )?the bulbs? (heat|warm)']]
  ],
  irr: [
    ['i1','Filament bulbs get hot when they are lit.','True, but it doesn’t explain the observations.'],
    ['i2','The bulbs are identical.','True (the question says so), but it doesn’t explain the observations.']
  ],
  chains: [['Dimmer','d1|d2|d3|d4'],['Warmer','w1|w2']],
  concl: null,
  gaps: [
    ['d3','Missing link: what does a larger current do across the internal resistance?', [['internal resistance / lost volts',['internal','lost volts']],['p.d. increases',['increase','more','greater','larger']]]],
    ['w2','Missing link: why does the battery get warmer?', [['thermal energy / heating',['thermal','heat']],['in the battery',['battery','internal']]]]
  ],
  ms: [
    ['IP1','the resistance of the circuit decreases (as more bulbs are added), or there are more paths for the current', [[['resistance'],['decrease','less','lower','smaller','reduc','falls']],[['more paths','more routes']]]],
    ['IP2','(so) current in the battery increases', [[['current'],['battery','cell','total','drawn','supply'],['increase','more','greater','larger','higher','bigger','goes up','rises']]]],
    ['IP3','p.d. across the internal resistance increases', [[['internal resistance','lost volts'],['p.d','pd','potential difference','voltage','lost volts'],['increase','more','greater','larger','higher','bigger','goes up','rises']]]],
    ['IP4','terminal p.d. of the battery decreases and the bulbs get dimmer', [[['terminal'],['decrease','less','lower','smaller','reduc','falls','drops']]]],
    ['IP5','(more) energy / power transferred in the battery', [[['energy','power'],['battery','internal'],['more','increase','greater','transferred','dissipated','wasted']]]],
    ['IP6','so thermal energy increases in the battery', [[['thermal','heat'],['battery','internal']]]]
  ],
  ex: {
    s: ['Adding bulbs in parallel decreases the resistance of the circuit.',
        'So the current in the battery increases.',
        'The current is used up by the bulbs, so each bulb gets less.',
        'The terminal potential difference decreases, so the bulbs get dimmer.',
        'More power is wasted in the battery.'],
    credit: {IP1:[0], IP2:[1], IP4:[3], IP5:[4]},
    missing: {IP3:'Never explains why the terminal p.d. falls: the larger current means a larger p.d. across the internal resistance.', IP6:'Never says that the power in the battery becomes thermal energy, which is why its temperature rises.'},
    wrong: {2:'Current is not used up. The current from the battery increases; the bulbs are dimmer because the terminal p.d. falls.'},
    rb: 1, r: 1, rwhy: 'Four indicative points allow at most 1 linkage mark (mark scheme table), and the answer is linked, so it gets 1. The wrong statement in sentence 3 earns nothing, but it doesn’t cost a mark.'
  },
  prompts: [['More bulbs','What happens to the resistance and the current as bulbs are added?'],['Dimmer','Why does the terminal p.d. fall?'],['Warmer','Why does the battery get warmer?']]
});

defQ('as-8PH0-01-jun-2024_q14~b', {
  shape: 'Two halves of the cycle: A to B (positive p.d. → current → lit) and B to C (negative p.d. → no current → not lit)',
  text: `A light emitting diode (LED) is placed in a circuit with a fixed resistor. The power supply is replaced by a signal generator and an oscilloscope, as shown.
[img:ledcct]
The output from the signal generator is shown on the oscilloscope screen below. The output varies between +6 V and –6 V. Points A, B and C represent instants of time.
[img:ledscope]
Explain why the LED flashes. Your answer should refer to the output between times A and C.`,
  decode: [
    [1,'The p.d. from A to B','It is positive: the LED is forward biased.'],
    [1,'What that gives in the LED','A current, so the LED is lit.'],
    [1,'The p.d. from B to C','It is negative: the LED is reverse biased.'],
    [1,'What that gives in the LED','No current (the LED has a very high resistance), so it is not lit.'],
    [0,'Calculating the resistance of the fixed resistor','That was part (a).'],
    [0,'Why LEDs are efficient','Not relevant.'],
    [0,'The frequency of the signal generator','Not needed to explain the flashing.'],
    [0,'The colour of the LED','Not relevant.']
  ],
  ok: [
    ['p1','From A to B the potential difference is positive.','IP1'],
    ['p2','So there is a current in the LED.','IP2'],
    ['p3','Therefore the LED is lit.','IP3'],
    ['n1','From B to C the potential difference is negative.','IP4'],
    ['n2','So the resistance of the LED is very high and there is no current in it.','IP5'],
    ['n3','Therefore the LED is not lit, so it flashes on and off.','IP6']
  ],
  wrong: [
    ['x1','The LED is lit for the whole cycle because the current flows in both directions.','Wrong: an LED only conducts in one direction. With a negative p.d. there is no current, so it goes off.',['both directions','whole (cycle|time)[^.;]*lit']],
    ['x2','The LED flashes because the signal generator switches on and off at random.','Wrong: the output is a regular square wave, positive then negative. The LED only conducts when the p.d. is positive.',['random']]
  ],
  irr: [
    ['i1','LEDs are more efficient than filament lamps.','True, but it doesn’t explain the flashing.'],
    ['i2','The oscilloscope shows how the p.d. varies with time.','True, but it doesn’t explain the flashing.']
  ],
  chains: [['A to B','p1|p2|p3'],['B to C','n1|n2|n3']],
  concl: null,
  gaps: [
    ['p2','Missing link: what does a positive p.d. give in the LED?', [['a current',['current']],['in the LED',['led','diode']]]],
    ['n2','Missing link: what happens in the LED when the p.d. is negative?', [['no current / very high resistance',['no current','high resistance','zero','does not conduct']]]]
  ],
  ms: [
    ['IP1','positive potential difference from A (to B)', [[['positive','+6','forward'],['a to b','a and b','from a','between a']]]],
    ['IP2','so there is a current (12.5 mA) in the LED', [[['current'],['led','diode'],['is a','there is','flows','12.5']]], {neg:true}],
    ['IP3','therefore the LED is lit', [[['led','diode'],['lit','lights','glows','switches on','turns on','is on','emits light']]], {neg:true}],
    ['IP4','negative potential difference from B (to C)', [[['negative','-6','reverse'],['b to c','b and c','from b','between b']]]],
    ['IP5','so there is no current in the LED, or the resistance of the LED is (very) high', [[['no current','current is zero','zero current','doesn\'t conduct','does not conduct','high resistance','very high','infinite resistance']]]],
    ['IP6','therefore the LED is not lit', [[['led','diode'],['not lit','off','not on','does not light','doesn\'t light','unlit','no light']]]]
  ],
  ex: {
    s: ['Between A and B the potential difference is positive.',
        'So there is a current in the LED.',
        'The LED is lit for the whole cycle because the current flows in both directions.',
        'Between B and C the potential difference is negative.',
        'So the LED is off.'],
    credit: {IP1:[0], IP2:[1], IP4:[3], IP6:[4]},
    missing: {IP3:'Never says that the LED is lit from A to B.', IP5:'Never says why the LED is off from B to C: there is no current (its resistance is very high).'},
    wrong: {2:'An LED only conducts in one direction. This contradicts the last sentence.'},
    rb: 1, r: 1, rwhy: 'Four indicative points with linkage earn 1 linkage mark (in this mark scheme, 3 or 4 points allow 1, and 5 or 6 allow 2). The wrong statement in sentence 3 earns nothing, but it doesn’t cost a mark.'
  },
  prompts: [['A to B','What is the p.d. from A to B, and what happens in the LED?'],['B to C','What is the p.d. from B to C, and what happens in the LED?'],['Flashing','So why does the LED flash?']]
});

defQ('a2-9PH0-03-jun-2022_q9~a', {
  shape: 'Discuss both circuits: both work; circuit 1 gives 0 V up to the supply p.d.; circuit 2 shares the p.d., so its minimum depends on the variable resistor; so circuit 1 is better',
  text: `A student is planning to collect data to produce a current-potential difference graph for a filament lamp. Her teacher suggests two circuits that she could use.
[img:twocircuits]
Circuit 1 uses a potential divider and circuit 2 uses a variable resistor to vary the potential difference across the filament lamp.
Discuss the suitability of each circuit to collect the data.`,
  decode: [
    [1,'Whether both circuits work at all','Yes: both let her measure the p.d. and current for the lamp.'],
    [1,'The range of circuit 1','From 0 V (slider at one end) up to the supply p.d. (slider at the other).'],
    [1,'How circuit 2 varies the p.d.','The variable resistor changes the circuit resistance, sharing the battery p.d. with the lamp.'],
    [1,'Circuit 2’s smallest p.d.','It can’t reach 0 V: it depends on the maximum resistance of the variable resistor.'],
    [1,'Which is better','Circuit 1, because it gives a bigger range, down to 0 V.'],
    [0,'Calculating the p.d. across the lamp','That is part (b).'],
    [0,'How the lamp’s resistance changes','Not what the question asks.'],
    [0,'The resistance of the voltmeter','That is part (b)(ii).']
  ],
  ok: [
    ['c1','Both circuits are suitable, because they allow readings of p.d. and current for the lamp.','IP1'],
    ['c2','In circuit 1 the minimum p.d. across the lamp is 0 V, with the slider at one end.','IP2'],
    ['c3','In circuit 1 the maximum p.d. across the lamp is the supply p.d., with the slider at the other end.','IP3'],
    ['c4','In circuit 2, adjusting the variable resistor changes the circuit resistance, and the battery p.d. is shared between the lamp and the resistor.','IP4'],
    ['c5','So in circuit 2 the minimum p.d. depends on the resistance of the variable resistor, and it can’t reach 0 V.','IP5'],
    ['c6','Circuit 1 is better because it allows a bigger range, down to 0 V.','IP6']
  ],
  wrong: [
    ['x1','Circuit 2 is better because the variable resistor can reduce the potential difference across the lamp to zero.','Wrong: in circuit 2 the lamp always shares the battery p.d. with the resistor, so its p.d. can’t reach 0 V. Circuit 1 can.',['circuit 2[^.;]*(reduce|bring|lower|go|goes|down)[^.;]*(to zero|to 0 ?v)','variable resistor[^.;]*(reduce|bring|lower)[^.;]*(to zero|to 0 ?v)']],
    ['x2','A potential divider can only give one fixed potential difference.','Wrong: moving the slider of a potential divider varies the output p.d. continuously from 0 V to the supply p.d.',['potential divider[^.;]*(one|single|a) fixed'],{neg:false}]
  ],
  irr: [
    ['i1','The current–potential difference graph of a filament lamp is a curve.','True, but it doesn’t judge the circuits.'],
    ['i2','The battery has negligible internal resistance.','True for part (b), but it doesn’t judge the circuits.']
  ],
  chains: [['Circuit 1','c1|c2 c3|c6'],['Circuit 2','c4|c5']],
  concl: null,
  gaps: [
    ['c2','Missing link: what is the smallest p.d. circuit 1 can give the lamp?', [['circuit 1',['circuit 1']],['0 V',['0 v','zero']]]],
    ['c5','Missing link: what limits the smallest p.d. in circuit 2?', [['minimum p.d.',['minimum','lowest','smallest']],['depends on the variable resistor',['depends','resistance of the variable','maximum resistance']]]]
  ],
  ms: [
    ['IP1','both circuits are suitable because they allow readings of p.d. / current for the lamp', [[['both'],['suitable','work','can be used','allow','measure','readings']]]],
    ['IP2','for circuit 1 the minimum p.d. across the lamp is 0 V, or for circuit 2 the minimum p.d. across the lamp is greater than 0 V', [[['circuit 1'],['0 v','0v','zero']],[['circuit 2'],['minimum','lowest'],['greater','more','above','not zero','cannot reach','can\'t reach','never']]]],
    ['IP3','for circuit 1 the maximum p.d. across the lamp is the supply p.d.', [[['circuit 1'],['maximum','max','highest','up to'],['supply','battery','full','emf']]]],
    ['IP4','for circuit 2 adjusting the resistor changes the circuit resistance (so the current is varied), or the battery p.d. is shared between the lamp and the variable resistor', [[['circuit 2','variable resistor'],['share','changes the resistance','circuit resistance','total resistance','changes the current','varies the current']]]],
    ['IP5','so for circuit 2 the minimum p.d. depends on the resistance of the variable resistor', [[['minimum','lowest','smallest'],['depends','maximum resistance','resistance of the variable resistor','largest resistance']]]],
    ['IP6','circuit 1 is better because it allows a bigger range, or p.d.s down to 0 V', [[['circuit 1'],['better','more suitable','best','preferred','larger range','bigger range','wider range','greater range']]]]
  ],
  ex: {
    s: ['Both circuits can be used to measure the current and potential difference for the lamp.',
        'In circuit 1 the potential difference across the lamp can go down to 0 V.',
        'Circuit 2 is better because the variable resistor can reduce the potential difference across the lamp to zero.',
        'In circuit 1 the potential difference can also go up to the supply voltage.',
        'So circuit 1 gives a bigger range of readings.'],
    credit: {IP1:[0], IP2:[1], IP3:[3], IP6:[4]},
    missing: {IP4:'Never explains how circuit 2 works: the variable resistor shares the battery p.d. with the lamp.', IP5:'Never says what limits circuit 2: its minimum p.d. depends on the resistance of the variable resistor.'},
    wrong: {2:'In circuit 2 the lamp always shares the battery p.d. with the resistor, so its p.d. can’t reach zero. It also contradicts the conclusion.'},
    rb: 1, r: 1, rwhy: 'Four indicative points allow at most 1 linkage mark (mark scheme table), and the answer is linked, so it gets 1. The wrong statement in sentence 3 earns nothing, but it doesn’t cost a mark.'
  },
  prompts: [['Both circuits','Can both circuits be used at all?'],['Circuit 1','What range of p.d. does the potential divider give?'],['Circuit 2','What limits the range in circuit 2, so which circuit is better?']]
});

defQ('ial-WPH12-jan-2021_q16', {
  shape: 'Two chains: filament bulb (hotter → ions vibrate more → more collisions → resistance increases) and thermistor (hotter → more conduction electrons → I = nAqv → resistance decreases)',
  text: `The graphs show how current I varies with potential difference V for a filament bulb and for a negative temperature coefficient thermistor.
[img:ivgraphs]
Explain the shape of each graph. Your answer should include reference to the movement of conduction electrons in each component.`,
  decode: [
    [1,'What happens to the filament bulb’s resistance as V increases','It increases: the current rises less and less.'],
    [1,'Why, in terms of the ions','The temperature rises, so the ions (lattice) vibrate more.'],
    [1,'What that does to the conduction electrons','They collide with the ions more often.'],
    [1,'What happens to the thermistor’s resistance as V increases','It decreases: the current rises more and more.'],
    [1,'Why, in terms of electrons','More conduction electrons are released, so I = nAqv increases.'],
    [0,'Finding the resistance from the gradient','R = V/I at a point. The gradient of an I–V curve is not the resistance.'],
    [0,'Uses of thermistors as temperature sensors','Not asked.'],
    [0,'Calculating the resistance at a point','No values are given.']
  ],
  ok: [
    ['f1','As the temperature of the filament increases, the ions in the lattice vibrate more.','IP2'],
    ['f2','So the conduction electrons collide with the ions more often.','IP3'],
    ['f3','So for the filament bulb the resistance increases as the potential difference increases.','IP1'],
    ['t1','In the thermistor, a higher temperature increases the number of conduction electrons.','IP5'],
    ['t2','Since I = nAqv, the current increases more quickly.','IP6'],
    ['t3','So for the thermistor the resistance decreases as the potential difference increases.','IP4']
  ],
  wrong: [
    ['x1','For the filament bulb, the gradient of the graph is the resistance.','Wrong: the resistance at any point is R = V/I. The gradient of a curved I–V graph is not the resistance.',['gradient[^.;]*(is|equals|=|gives) (the )?resistance','resistance[^.;]*(is|equals|=) (the )?gradient']],
    ['x2','In the thermistor, the electrons vibrate more, so the resistance decreases.','Wrong: it is the ions in the lattice that vibrate. In the thermistor, more conduction electrons are released, which lowers the resistance.',['electrons? vibrat']]
  ],
  irr: [
    ['i1','Thermistors are used as temperature sensors.','True, but it doesn’t explain the shape of the graph.'],
    ['i2','A filament bulb gives out light when it is hot.','True, but it doesn’t explain the shape of the graph.']
  ],
  chains: [['Filament bulb','f1|f2|f3'],['Thermistor','t1|t2|t3']],
  concl: null,
  gaps: [
    ['f2','Missing link: what do the vibrating ions do to the conduction electrons?', [['collisions',['collision','collide']],['more often',['more','frequent','rate']]]],
    ['t2','Missing link: why does the current increase more quickly in the thermistor?', [['I = nAqv / more charge carriers',['naqv','i = n','number','more']],['current increases',['current']]]]
  ],
  ms: [
    ['IP1','for the filament bulb, resistance increases (as p.d. increases), or the rate of increase of current decreases', [[['filament','bulb','lamp'],['resistance'],['increase','more','greater','larger','higher','bigger','goes up','rises']]]],
    ['IP2','increased temperature leads to increased vibration of ions / atoms / lattice', [[['vibrat','oscillat'],['ion','atom','lattice'],['increase','more','greater','larger','higher','bigger','faster']]]],
    ['IP3','increased rate of collision between electrons and ions / atoms / lattice', [[['collision','collide'],['ion','atom','lattice'],['increase','more often','more','frequent','rate']]]],
    ['IP4','for a thermistor, resistance decreases (as p.d. increases), or the rate of increase of current increases', [[['thermistor'],['resistance'],['decrease','less','lower','smaller','reduc','falls','drops']]]],
    ['IP5','increased number of conduction electrons', [[['conduction electrons','free electrons','charge carriers','number of electrons','more electrons'],['increase','more','greater','released','freed']]]],
    ['IP6','I = nAqv, so current increases', [[['naqv','nqva','i = n','i=n'],['current','increase']]]]
  ],
  ex: {
    s: ['For the filament bulb, the resistance increases as the potential difference increases.',
        'This is because the temperature rises, so the ions vibrate more.',
        'For the filament bulb, the gradient of the graph is the resistance.',
        'For the thermistor, the resistance decreases as it gets hotter.',
        'This is because more conduction electrons are released.'],
    credit: {IP1:[0], IP2:[1], IP4:[3], IP5:[4]},
    missing: {IP3:'Never links the vibrating ions to the conduction electrons: they collide more often.', IP6:'Never uses I = nAqv to explain why more conduction electrons give a larger current.'},
    wrong: {2:'The resistance at a point is R = V/I. The gradient of a curved I–V graph is not the resistance.'},
    rb: 1, r: 1, rwhy: 'Four indicative points allow at most 1 linkage mark (mark scheme table), and the answer is linked, so it gets 1. The wrong statement in sentence 3 earns nothing, but it doesn’t cost a mark.'
  },
  prompts: [['Filament bulb','What happens to the ions as the filament heats up, and what does that do to the electrons?'],['Thermistor','What happens to the number of conduction electrons as the thermistor heats up?'],['Resistance','So what happens to the resistance of each one as V increases?']]
});

defQ('as-8PH0-01-jun-2017_q14~c', {
  shape: 'One chain: higher V → electrons gain energy → more energy given to the lattice → hotter → larger vibrations → more collisions → resistance increases, so I is not proportional to V',
  text: `The graph shows how the current through a filament bulb varies with the potential difference across the bulb: the current increases less and less steeply as the potential difference increases.
Explain the variation of resistance with potential difference for the filament bulb in terms of particle behaviour.`,
  decode: [
    [1,'What a higher p.d. does to the electrons','They gain more energy (they accelerate more).'],
    [1,'What happens in collisions with the lattice','More energy is transferred to the ions.'],
    [1,'What happens to the temperature','The filament gets hotter.'],
    [1,'What happens to the ions','They vibrate with a larger amplitude.'],
    [1,'What that does to the electrons, and so to the resistance','More collisions, so the resistance increases and I is no longer proportional to V.'],
    [0,'Finding the resistance from the gradient','R = V/I at a point, not the gradient.'],
    [0,'How bright the bulb is','Not part of the particle explanation.'],
    [0,'The material of the filament','Not needed.']
  ],
  ok: [
    ['b1','As the p.d. increases, the electrons gain more energy.','IP1'],
    ['b2','So more energy is transferred to the lattice ions in collisions.','IP2'],
    ['b3','This increases the temperature of the filament.','IP3'],
    ['b4','So the amplitude of vibration of the lattice ions increases.','IP4'],
    ['b5','So the rate of collisions between the electrons and the ions increases.','IP5'],
    ['b6','The resistance increases, so the current doesn’t increase in proportion to the p.d.','IP6']
  ],
  wrong: [
    ['x1','The electrons collide with each other more often, so the resistance increases.','Wrong: the resistance comes from conduction electrons colliding with the vibrating ions of the lattice, not with each other.',['electrons? (collide|collides|colliding|collisions?) (with|between) (each other|one another|other electrons)','collisions? between (the )?electrons(?! and)']],
    ['x2','The resistance increases because the filament gets longer when it is hot.','Wrong: the expansion is tiny. The resistance increases because the ions vibrate more.',['(gets|becomes|is) longer','expands?']]
  ],
  irr: [
    ['i1','The filament glows white-hot.','True, but it doesn’t explain the resistance in terms of particles.'],
    ['i2','Tungsten has a very high melting point.','True, but not relevant.']
  ],
  chains: [['Particles','b1|b2|b3|b4|b5|b6']],
  concl: null,
  gaps: [
    ['b4','Missing link: what does the higher temperature do to the lattice ions?', [['vibrate',['vibrat','oscillat']],['larger amplitude / more',['amplitude','more','larger','faster']]]],
    ['b5','Missing link: what do the larger vibrations do to the electrons?', [['collisions',['collision','collide']],['more often',['more','rate','frequent','chance']]]]
  ],
  ms: [
    ['IP1','(as V increases) acceleration / velocity / energy of the electrons increases', [[['electron'],['speed','velocit','accelerat','energy','faster','kinetic'],['increase','more','greater','larger','higher','bigger','faster','gain']]]],
    ['IP2','greater energy transfer in collisions with the lattice / ions', [[['energy'],['transfer','given','pass'],['lattice','ion','atom','collision']]]],
    ['IP3','increasing the temperature of the metal / filament / ions', [[['temperature','hotter','heats up','warmer'],['increase','more','greater','higher','rises','hotter','heats','warmer']]]],
    ['IP4','amplitude of vibrations of the lattice / ions increases', [[['vibrat','oscillat'],['ion','lattice','atom'],['increase','more','greater','larger','faster','amplitude']]]],
    ['IP5','collision (rate) between lattice / ions and electrons increases (or shorter distance between collisions, or greater chance of collision)', [[['collision','collide'],['rate','more often','frequent','chance','shorter distance','more collisions','collide more']]]],
    ['IP6','due to the increase in resistance, current doesn’t increase in proportion to potential difference (or the ratio I/V decreases)', [[['proportion','i/v','ratio'],['not','doesn\'t','decreas','less']]]]
  ],
  ex: {
    s: ['As the potential difference increases, the electrons move faster.',
        'The electrons collide with each other more often, so the resistance increases.',
        'The filament gets hotter, so the ions vibrate with a larger amplitude.',
        'So the resistance of the bulb increases.'],
    credit: {IP1:[0], IP3:[2], IP4:[2]},
    missing: {IP2:'Never says that the faster electrons transfer more energy to the lattice in collisions, which is why it gets hotter.', IP5:'Never links the larger vibrations to more collisions between the electrons and the ions.', IP6:'Never says what this means for the graph: the current doesn’t increase in proportion to the p.d.'},
    wrong: {1:'The resistance comes from electrons colliding with the lattice ions, not with each other.'},
    rb: 1, r: 1, rwhy: 'Three indicative points allow at most 1 linkage mark (mark scheme table), and the answer has some linkage, so it gets 1. The wrong statement in sentence 2 earns nothing, but it doesn’t cost a mark.'
  },
  prompts: [['The electrons','What happens to the electrons as the p.d. increases, and where does their energy go?'],['The lattice','What happens to the temperature and to the ions?'],['Resistance','What does that do to the collisions, and so to the resistance and the graph?']]
});

defQ('as-8PH0-01-oct-2020_q14~b', {
  shape: 'One chain: R = ρl/A → wide part has half the resistance → 1.5 V shared 0.5 V and 1.0 V → same current, so the potential rises linearly in each part → 0 V to 1.5 V end to end',
  text: `Carbon paper is an electrically conducting paper. A student cut a sheet of this paper into the shape shown, to carry out an investigation.
[img:carbonshape]
The student set up a potential divider circuit: the 16 cm and 8 cm wide ends were connected to a 1.5 V cell, with the 16 cm wide end connected to the negative (0 V) terminal. A voltmeter measured the potential at points along the shape.
The following graph was plotted from an investigation in which the potential was measured at various distances from the 16.0 cm wide end of the shape.
[img:carbongraph]
Explain the shape of this graph.`,
  decode: [
    [1,'How the resistance of each part depends on its width','R = ρl/A: the same length but twice the width gives half the resistance.'],
    [1,'How the 1.5 V is shared','In proportion to resistance: 0.5 V across the wide part, 1.0 V across the narrow part.'],
    [1,'Why the current matters','It is the same throughout, because the two parts are in series.'],
    [1,'Why each part of the graph is a straight line','R ∝ l in each part, so the potential rises linearly.'],
    [1,'The readings at the two ends','0 V at the 16 cm end, 1.5 V across the whole length.'],
    [0,'How to connect the voltmeter','That was part (a).'],
    [0,'The resistivity of carbon','No value is needed.'],
    [0,'Why carbon conducts','Not asked.']
  ],
  ok: [
    ['c1','Using R = ρl/A, the resistance of each part depends on its cross-sectional area.','IP1'],
    ['c2','The wider section has twice the width, so it has half the resistance of the narrow section.','IP2'],
    ['c3','So the cell’s p.d. is divided into 0.5 V across the wide section and 1.0 V across the narrow section.','IP3'],
    ['c4','The current is the same throughout the length, because the sections are in series.','IP5'],
    ['c5','So the potential varies linearly along each section, because R is proportional to length.','IP4'],
    ['c6','At the end of the narrow section the voltmeter reads the full 1.5 V of the cell.','IP6']
  ],
  wrong: [
    ['x1','The current is larger in the wide section.','Wrong: the two sections are in series, so the current is the same in both.',['current[^.;]*(larger|greater|bigger|more)[^.;]*wide','wide[^.;]*(larger|greater|bigger|more) current']],
    ['x2','The potential rises faster in the wide section because it has more resistance.','Wrong: the wide section has less resistance (half), so less p.d. across it and a smaller gradient.',['wide(r)? (section|part)[^.;]*(has|have) (more|greater|higher|larger|a larger|a greater) resistance']]
  ],
  irr: [
    ['i1','Carbon is a conductor.','True, but it doesn’t explain the shape of the graph.'],
    ['i2','The cell has an e.m.f. of 1.5 V.','True (the question says so), but on its own it doesn’t explain the shape.']
  ],
  chains: [['The graph','c1|c2|c3 c4|c5|c6']],
  concl: null,
  gaps: [
    ['c2','Missing link: how do the resistances of the two sections compare?', [['wide section',['wide','16']],['half the resistance',['half','twice','double']]]],
    ['c5','Missing link: why is each part of the graph a straight line?', [['linear / straight',['linear','straight','constant gradient','uniform']],['R proportional to length',['proportional','length']]]]
  ],
  ms: [
    ['IP1','use of R = ρl/A', [[['ρl/a','r = ρ','r=ρ','ρ l/a','resistivity']],[['resistance'],['cross-sectional area','area','width'],['inversely','depends','half']]]],
    ['IP2','the wider section will be half the resistance of the narrow section', [[['wide','wider','16'],['half','½','twice','double']]]],
    ['IP3','the p.d. will be divided into 0.5 V across the wide section and 1.0 V across the narrow section', [[['0.5'],['1.0','1 v']],[['wide','wider'],['0.5']]]],
    ['IP4','the potential will vary linearly along each resistance section (as R is proportional to l)', [[['linear','straight line','constant gradient','steady','uniform'],['potential','distance','each section','graph','length']]]],
    ['IP5','this is because the current is constant throughout the length', [[['current'],['same','constant','equal']]]],
    ['IP6','when the voltmeter is across the whole length it will read the p.d. across the cell / 1.5 V, or with its terminals together it reads 0 V', [[['1.5'],['end','whole','total','full','across the cell']],[['0 v','zero'],['start','0 cm','negative','16 cm end','together']]]]
  ],
  ex: {
    s: ['The wider section has a larger cross-sectional area, so using R = ρl/A its resistance is half that of the narrow section.',
        'So the cell voltage is shared: 0.5 V across the wide section and 1.0 V across the narrow section.',
        'The current is larger in the wide section.',
        'The potential rises linearly along each section.'],
    credit: {IP1:[0], IP2:[0], IP3:[1], IP4:[3]},
    missing: {IP5:'Never says the current is the same throughout, which is why the potential rises steadily in each section.', IP6:'Never links the ends of the graph to the cell: 0 V at the start and the full 1.5 V at the end.'},
    wrong: {2:'The two sections are in series, so the current is the same in both.'},
    rb: 1, r: 1, rwhy: 'Four indicative points allow at most 1 linkage mark (mark scheme table), and the answer is linked, so it gets 1. The wrong statement in sentence 3 earns nothing, but it doesn’t cost a mark.'
  },
  prompts: [['Resistance','How do the resistances of the wide and narrow sections compare, and why?'],['Sharing the p.d.','How is the 1.5 V shared between them?'],['Straight lines','Why is each part of the graph a straight line, and what are the readings at the ends?']]
});

defQ('ial-WPH12-oct-2019_q14~a', {
  shape: 'One chain: hotter → electrons gain energy → more conduction electrons → thermistor resistance falls → p.d. across YZ falls, across XY rises → connect the air conditioner across XY',
  text: `The circuit shown includes a fixed resistor and a negative temperature coefficient thermistor.
[img:thermcct]
A potential divider circuit can be created by making connections to a secondary circuit across the resistor (XY) or across the thermistor (YZ). As the temperature changes, the potential differences (p.d.) across XY and YZ both change.
Such a circuit can be used to operate an air conditioning unit in a hot classroom in order to keep the classroom cool. The air conditioning unit starts operating when the p.d. in the secondary circuit exceeds a certain value.
Explain how the circuit should be set up to keep the classroom cool. Your answer should include details of how a negative temperature coefficient thermistor works, in terms of particles.`,
  decode: [
    [1,'What a higher temperature does to the electrons in the thermistor','They gain energy.'],
    [1,'What that does to the number of conduction electrons','It increases.'],
    [1,'What happens to the thermistor’s resistance','It decreases.'],
    [1,'How the p.d.s change','The p.d. across the thermistor (YZ) falls; the p.d. across the fixed resistor (XY) rises.'],
    [1,'Where to connect the air conditioner','Across XY, where the p.d. rises as the room gets hotter.'],
    [0,'How an air conditioner cools a room','Not part of the physics asked.'],
    [0,'Calculating the change in resistance of an LDR','That is part (b).'],
    [0,'Why the battery has negligible internal resistance','Not relevant.']
  ],
  ok: [
    ['t1','When the temperature is higher, the electrons in the thermistor gain energy.','IP1'],
    ['t2','So more conduction electrons are released.','IP2'],
    ['t3','So the resistance of the thermistor decreases.','IP3'],
    ['t4','So the p.d. across the thermistor, YZ, decreases.','IP4'],
    ['t5','So the p.d. across the fixed resistor, XY, increases.','IP5'],
    ['t6','So the secondary circuit for the air conditioning should be connected across XY.','IP6']
  ],
  wrong: [
    ['x1','As the temperature rises, the resistance of the thermistor increases.','Wrong: in an NTC thermistor, more conduction electrons are released as it warms, so its resistance decreases.',['(temperature (rises|increases|goes up)|hotter|warmer)[^.;]*resistance[^.;]*(increase|goes up|rises|higher)']],
    ['x2','The air conditioner should be connected across YZ, because the thermistor is the sensor.','Wrong: the p.d. across the thermistor falls as the room heats up. The p.d. across XY rises, so the air conditioner goes across XY.',['(connect|connected|put|placed)[^.;]*(across|to) yz']]
  ],
  irr: [
    ['i1','Air conditioning units use a lot of electrical power.','True, but it doesn’t explain how to set up the circuit.'],
    ['i2','Thermistors are made of semiconductor material.','True, but on its own it doesn’t explain how the thermistor works.']
  ],
  chains: [['Hotter to switching on','t1|t2|t3|t4|t5|t6']],
  concl: null,
  gaps: [
    ['t2','Missing link: what does the extra energy do in the thermistor?', [['conduction electrons',['electron','charge carrier']],['more released',['more','released','increase','freed']]]],
    ['t5','Missing link: what happens to the p.d. across the fixed resistor?', [['fixed resistor / XY',['xy','fixed resistor']],['increases',['increase','more','greater','higher','rise']]]]
  ],
  ms: [
    ['IP1','when temperature is higher, greater energy to electrons (in the thermistor) (allow converse)', [[['temperature','hotter','warmer','heat'],['energy'],['electron']]]],
    ['IP2','when temperature is higher, more conduction / free electrons (allow converse)', [[['conduction electrons','free electrons','charge carriers','more electrons','number of electrons','electrons are released','electrons released'],['increase','more','greater','released','freed']]]],
    ['IP3','when temperature is higher, lower resistance in the thermistor (allow converse)', [[['thermistor'],['resistance'],['decrease','less','lower','smaller','reduc','falls','drops']]]],
    ['IP4','decreased p.d. across the thermistor / YZ, or current in the circuit / thermistor increases', [[['yz','thermistor'],['p.d','pd','potential difference','voltage'],['decrease','less','lower','smaller','reduc','falls','drops']],[['current'],['increase','more','greater','larger','higher','goes up','rises']]]],
    ['IP5','increased p.d. across the fixed resistor / XY', [[['xy','fixed resistor'],['p.d','pd','potential difference','voltage'],['increase','more','greater','larger','higher','bigger','goes up','rises']]]],
    ['IP6','so for the air conditioning application, the secondary circuit should be across XY', [[['xy','fixed resistor'],['secondary','air con','air-con','connected','connect the']]]]
  ],
  ex: {
    s: ['When the room gets hotter, more conduction electrons are released in the thermistor.',
        'So the resistance of the thermistor decreases.',
        'The air conditioner should be connected across YZ, because the thermistor is the sensor.',
        'So the potential difference across the fixed resistor XY increases.'],
    credit: {IP2:[0], IP3:[1], IP5:[3]},
    missing: {IP1:'Never says why more conduction electrons are released: they gain energy at the higher temperature.', IP4:'Never says what happens to the p.d. across the thermistor (it falls).', IP6:'The only sentence about where to connect the air conditioner gives the wrong place: it should be across XY.'},
    wrong: {2:'The p.d. across YZ falls as the room heats up, so the air conditioner would never switch on. It belongs across XY.'},
    rb: 1, r: 1, rwhy: 'Three indicative points allow at most 1 linkage mark (mark scheme table), and the answer is linked, so it gets 1. The wrong statement in sentence 3 earns nothing, but it doesn’t cost a mark.'
  },
  prompts: [['The thermistor','What happens to the electrons in the thermistor when the room gets hotter, and so to its resistance?'],['The p.d.s','How do the p.d.s across YZ and XY change?'],['Setting it up','Where should the air conditioner be connected?']]
});

// ---------- 9PH0/01 home papers (added 17 Dec 2026, TODO 6af) ----------
const EMFW = ['e.m.f','emf','voltage','potential difference'];
const INDW = ['induce','induction'];

// Topic 4.4 – Electric and magnetic fields (9PH0/01)

defQ('a2-9PH0-01-specimen_q15~a', {
  shape: 'One chain: balanced forces at terminal velocity → upward electric force → it grows with the p.d. → upward resultant force, so the drop decelerates → the drag falls → stationary when the electric force equals the weight',
  text: `In an experiment to determine the charge on an electron, negatively charged oil drops are allowed to fall between two parallel metal plates separated by a distance <i>d</i>.
A potential difference (p.d.) is applied across the plates. The diagram shows one oil drop between the plates.
[img:oilplates]
When the p.d. is 0 V the oil drop accelerates to terminal velocity. The p.d. is increased. It is observed that at a particular p.d. <i>V</i> the oil drop stops falling and remains stationary between the plates.
Explain the motion of the oil drop in terms of the forces acting on it as the p.d. is increased from 0 to <i>V</i>.`,
  decode: [
    [1,'The forces on the drop at terminal velocity','Its weight and the drag are equal, so the forces are balanced.'],
    [1,'What the p.d. across the plates does to the drop','It gives an upward electric force on the charged drop.'],
    [1,'What happens to that force as the p.d. rises','It gets bigger.'],
    [1,'What an upward resultant force does to a falling drop','It decelerates the drop.'],
    [1,'What happens to the drag as the drop slows','The drag gets smaller.'],
    [1,'Why the drop ends up stationary','The electric force equals the weight.'],
    [0,'Calculating the charge on the drop','That is part (b).'],
    [0,'How the drop became charged','Not asked: the question is about the forces as the p.d. rises.']
  ],
  ok: [
    ['o1','With no potential difference, the drop falls at terminal velocity because its weight is equal to the drag, so the forces are balanced.','IP1'],
    ['o2','The potential difference across the plates gives an upward electrostatic force on the negatively charged drop.','IP2'],
    ['o3','As the potential difference increases, the electrostatic force increases.','IP3'],
    ['o4','The resultant force on the drop is now upwards, so it decelerates.','IP4'],
    ['o5','As the drop slows down, the drag on it decreases.','IP5'],
    ['o6','The drop becomes stationary when the electrostatic force is equal to its weight.','IP6']
  ],
  wrong: [
    ['x1','The electric force acts downwards on the negative drop, so it falls faster.','Wrong: the drop stops falling, so the electric force on it must be upwards.',['(electric|electrostatic) force[^.;]*down','falls? faster']],
    ['x2','Once the drop is stationary, the electric force is greater than its weight.','Wrong: a stationary drop has no resultant force, so the electric force equals the weight.',['stationary[^.;]*(greater|larger|bigger|more) than']],
    ['x3','The drag increases as the drop slows down.','Wrong: the drag depends on the speed, so it gets smaller as the drop slows.',['drag[^.;]*(increase|bigger|larger|greater|rises)']]
  ],
  irr: [
    ['i1','The charge on the drop is a whole-number multiple of the electron charge.','True, but it doesn’t explain the motion as the p.d. rises.'],
    ['i2','Oil is used because the drops evaporate very slowly.','True, but it doesn’t explain the forces on the drop.']
  ],
  chains: [['Zero to V','o1|o2|o3|o4|o5|o6']],
  concl: null,
  gaps: [
    ['o4','Missing link: what does an upward resultant force do to a falling drop?', [['resultant force',['resultant','net','unbalanced']],['it decelerates',['decelerat','slows']]]],
    ['o5','Missing link: what happens to the drag as the drop slows?', [['the drag',['drag','air resistance']],['decreases',['decrease','smaller','less']]]]
  ],
  ms: [
    ['IP1','at terminal velocity the forces on the drop are balanced, or weight = drag', [[['terminal velocity','terminal speed','constant velocity','constant speed'],['balanced','equal','no resultant','zero resultant','resultant force is zero']],[['weight','gravit'],['drag','air resistance','viscous'],['equal','balanced','same as']]]],
    ['IP2','the p.d. creates an electrostatic force acting upwards on the drop', [[['electric','electrostatic'],['force'],['up']]]],
    ['IP3','the electrostatic force increases as the p.d. increases', [[['electric','electrostatic'],['force'],['increase','larger','bigger','greater','grows','stronger']]]],
    ['IP4','the net upward force causes the drop to have a negative acceleration', [[['resultant','net force','net upward','unbalanced'],['decelerat','slows','slow down','negative acceleration','upward acceleration','accelerates upward']]]],
    ['IP5','as the speed decreases the drag decreases', [[['drag','air resistance','viscous'],['decrease','smaller','reduce','less','lower']]]],
    ['IP6','the drop remains stationary when weight = electrostatic force', [[['stationary','at rest','stops moving','stops falling','stops'],['equal','balanced','same as','no resultant','zero resultant']]]]
  ],
  ex: {
    s: ['With no potential difference, the drop falls at terminal velocity because its weight equals the drag.',
        'When the potential difference is switched on, there is an upward electric force on the drop.',
        'The electric force acts downwards on the negative drop, so it falls faster.',
        'The drop slows down, so the drag decreases.',
        'Finally the drop is stationary when the electric force equals the weight.'],
    credit: {IP1:[0], IP2:[1], IP5:[3], IP6:[4]},
    missing: {IP3:'Never says that the electric force grows as the p.d. is increased, which is why the motion changes.', IP4:'Says the drop slows down, but not why: the resultant force is now upwards, so it decelerates.'},
    wrong: {2:'The drop stops falling, so the electric force on it is upwards, not downwards.'},
    rb: 1, r: 1, rwhy: 'Four indicative points allow at most 1 linkage mark (mark scheme table), and the answer is linked, so it gets 1. The wrong statement in sentence 3 earns nothing, but it doesn’t cost a mark. It also contradicts sentence 2.'
  },
  prompts: [['At the start','What are the forces on the drop at terminal velocity?'],['The p.d. rises','What force does the p.d. give, which way, and how does it change as the p.d. rises?'],['Slowing to a stop','What does the resultant force do, what happens to the drag, and when does the drop stop?']]
});

defQ('a2-9PH0-01-specimen_q16~a', {
  shape: 'One chain: a.c. in the charger coil → changing field in the core → same rate of change of flux in the toothbrush coil → e.m.f. induced → fewer turns steps it down → larger than the battery e.m.f. → the diode stops the battery discharging',
  text: `The diagram shows the inside of an electric toothbrush and a charger.
The charger contains a coil wrapped around an iron core. The coil is plugged into the mains a.c. supply.
The toothbrush also contains a coil that sits around the iron core when the toothbrush is placed on the charger to recharge the battery of the toothbrush.
[img:toothbrush]
Describe how the charger is able to charge the low-voltage battery.`,
  decode: [
    [1,'What the a.c. supply does in the iron core','It makes a changing magnetic field in the core.'],
    [1,'How the flux in the toothbrush coil compares','For an ideal transformer the rate of change of flux is the same in both coils.'],
    [1,'What a changing flux linkage causes','An e.m.f. is induced in the toothbrush coil (Faraday’s law).'],
    [1,'How the e.m.f. is made low','The toothbrush coil has fewer turns, so the e.m.f. is stepped down.'],
    [1,'How big the e.m.f. must be','Larger than the e.m.f. of the battery, or it can’t charge it.'],
    [1,'Why there is a diode','It lets current through one way only, so the battery isn’t discharged.'],
    [0,'How the motor in the toothbrush works','Not asked: the question is about charging.'],
    [0,'Calculating the resistance of the motor','That is part (b).']
  ],
  ok: [
    ['c1','The alternating current in the charger coil creates a changing magnetic field in the iron core.','IP1'],
    ['c2','For an ideal transformer, the rate of change of flux in the toothbrush coil is the same as in the charger coil.','IP2'],
    ['c3','This changing flux linkage induces an emf in the toothbrush coil, by Faraday’s law.','IP3'],
    ['c4','The emf is proportional to the number of turns, so the toothbrush coil has fewer turns than the charger coil to step the emf down.','IP4'],
    ['c5','The emf in the toothbrush coil must be larger than the emf of the battery, so that it can charge it.','IP5'],
    ['c6','The diode only lets current through in one direction, so the alternating emf cannot discharge the battery.','IP6']
  ],
  wrong: [
    ['x1','The current flows through the iron core from the charger to the toothbrush.','Wrong: the two coils are not connected. The core carries a changing magnetic flux, which induces an e.m.f. in the toothbrush coil.',['current[^.;]*(through|along|via) the (iron )?core','core[^.;]*conducts?']],
    ['x2','The toothbrush coil needs more turns than the charger coil to charge a low-voltage battery.','Wrong: more turns would step the e.m.f. up. To step it down, the toothbrush coil has fewer turns.',['toothbrush coil[^.;]*more turns','more turns (on|in) the toothbrush']],
    ['x3','A steady direct current in the charger coil would charge the battery just as well.','Wrong: a steady current gives a steady flux, so no e.m.f. is induced in the toothbrush coil.',['(steady|direct|constant) (current|voltage|potential difference)[^.;]*(would|also|as well|just as)']]
  ],
  irr: [
    ['i1','The charger is plugged into the 230 V mains.','True, but it doesn’t describe how the battery is charged.'],
    ['i2','Iron is used for the core because it is easily magnetised.','True, but it is not one of the steps in the description.']
  ],
  chains: [['Mains to battery','c1|c2|c3|c4 c5|c6']],
  concl: null,
  gaps: [
    ['c2','Missing link: how does the flux in the toothbrush coil compare with the charger coil?', [['rate of change of flux',['rate of change','changing flux','same flux']],['the same',['same','equal']]]],
    ['c5','Missing link: how big must the e.m.f. be to charge the battery?', [['larger than',['larger','greater','bigger','higher','more']],['the battery',['battery']]]]
  ],
  ms: [
    ['IP1','the supply creates a changing magnetic field in the iron core', [[['magnetic field','flux'],['changing','alternating','varying','changes','varies'],['core','iron']]]],
    ['IP2','rate of change of flux in the toothbrush coil is equal to the rate of change of flux in the charger coil (for an ideal transformer)', [[['rate of change','same changing flux','same flux'],['same','equal'],['toothbrush','both coils','secondary','second coil']]]],
    ['IP3','the changing flux linkage in the coil of the toothbrush induces an e.m.f. according to Faraday’s law', [[INDW,['e.m.f','emf','voltage','potential difference']]]],
    ['IP4','E = −N dΦ/dt, so to step down the e.m.f. there must be fewer turns in the toothbrush coil', [[['fewer turns','less turns','smaller number of turns','fewer coils','fewer windings','more turns on the charger','more turns in the charger']]]],
    ['IP5','the e.m.f. in the toothbrush coil must be larger than the e.m.f. of the battery', [[['larger than','greater than','bigger than','higher than','more than'],['battery'],['e.m.f','emf','voltage','potential difference']]]],
    ['IP6','a diode is included so the battery is not discharged by the alternating e.m.f. (allow: provides d.c. to charge the battery)', [[['diode'],['one direction','one way','direct','d.c','discharg','rectif','only allows','only lets']]]]
  ],
  ex: {
    s: ['The mains supply makes an alternating current in the charger coil, which creates a changing magnetic field in the iron core.',
        'The current flows through the iron core to the toothbrush coil.',
        'This induces an emf in the toothbrush coil.',
        'The toothbrush coil has fewer turns, so the emf is stepped down.',
        'The diode stops the battery discharging.'],
    credit: {IP1:[0], IP3:[2], IP4:[3], IP6:[4]},
    missing: {IP2:'Never links the two coils: the rate of change of flux in the toothbrush coil is the same as in the charger coil.', IP5:'Never says the induced e.m.f. must be larger than the e.m.f. of the battery, or it couldn’t charge it.'},
    wrong: {1:'No current flows through the core: the coils are not connected. The core carries a changing magnetic flux.'},
    rb: 1, r: 1, rwhy: 'Four indicative points allow at most 1 linkage mark (mark scheme table), and the answer is linked, so it gets 1. The wrong statement in sentence 2 earns nothing, but it doesn’t cost a mark.'
  },
  prompts: [['The charger coil','What does the a.c. supply do in the charger coil and the iron core?'],['The toothbrush coil','How does the flux there compare, what is induced, and why is it a low e.m.f.?'],['Charging','How big must the e.m.f. be, and what is the diode for?']]
});

defQ('a2-9PH0-01-jun-2018_q12', {
  shape: 'One chain: switch closed → current → the coil rotates → it cuts flux → e.m.f. induced (Faraday) → it opposes the battery e.m.f. (Lenz) → faster rotation, larger back e.m.f., smaller current',
  text: `A simple electric motor consists of a coil that is free to rotate in a magnetic field.
A student connects the motor to an ammeter and a battery.
[img:motor18]
The graph shows how the current <i>I</i> in the coil varies with time <i>t</i>. The switch is closed at time <i>T</i>.
[img:igraph18]
Explain why the current rises to a maximum then decreases.
Your answer should include a reference to Faraday and Lenz’s laws.`,
  decode: [
    [1,'Why the current jumps up at time T','The switch completes the circuit, so the battery drives a current.'],
    [1,'What the current does to the coil','There is a force on it in the magnetic field, so it rotates.'],
    [1,'What the rotating coil does to the flux','It cuts the flux, so the flux linkage changes.'],
    [1,'What Faraday’s law says happens next','An e.m.f. is induced in the coil.'],
    [1,'What Lenz’s law says about that e.m.f.','It opposes the battery e.m.f. (a back e.m.f.).'],
    [1,'Why the current keeps falling','The faster the coil turns, the bigger the back e.m.f., so the smaller the current.'],
    [0,'The coil heating up','Not why the current falls here: the back e.m.f. is.'],
    [0,'How the split ring works','Not needed to explain the shape of the graph.']
  ],
  ok: [
    ['m1','When the switch is closed, there is a current in the coil from the battery.','IP1'],
    ['m2','There is a force on the current-carrying coil in the magnetic field, so the coil rotates.','IP2'],
    ['m3','As the coil rotates, it cuts the magnetic flux, so the flux linkage changes.','IP3'],
    ['m4','This induces an emf in the coil, by Faraday’s law.','IP4'],
    ['m5','By Lenz’s law, the induced emf opposes the battery emf.','IP5'],
    ['m6','The faster the coil rotates, the larger this back emf, so the current decreases.','IP6']
  ],
  wrong: [
    ['x1','The current decreases because the coil heats up and its resistance increases.','Wrong: the current falls because the rotating coil induces a back e.m.f. that opposes the battery.',['resistance[^.;]*(increase|goes up|rises|higher)','heats? up']],
    ['x2','The induced emf adds to the battery emf, so the current rises.','Wrong: by Lenz’s law the induced e.m.f. opposes the change that causes it, so it acts against the battery e.m.f.',['(adds to|adds on to|in the same direction as|helps|supports) the (battery|supply)']],
    ['x3','The current is largest when the coil is rotating fastest.','Wrong: the faster the coil turns, the larger the back e.m.f., so the current is smallest then.',['current is (largest|greatest|biggest|a maximum|highest)[^.;]*fast']]
  ],
  irr: [
    ['i1','The ammeter must be connected in series with the coil.','True, but it doesn’t explain the shape of the graph.'],
    ['i2','The split ring reverses the current every half turn.','True, but it doesn’t explain why the size of the current falls.']
  ],
  chains: [['Switch to smaller current','m1|m2|m3|m4|m5|m6']],
  concl: null,
  gaps: [
    ['m3','Missing link: what does the rotating coil do to the flux?', [['flux',['flux','field lines']],['cuts / changes',['cut','change','changing']]]],
    ['m5','Missing link: which way does the induced e.m.f. act?', [['opposes',['oppos','against','back emf']],['the battery e.m.f. / current',['battery','supply','current']]]]
  ],
  ms: [
    ['IP1','(maximum / initial) current is equal to the battery e.m.f. divided by R, or current as the switch is closed / complete circuit / due to the battery', [[['current'],['switch is closed','switch closed','switch is turned on','at first','initially','to begin with','switched on','complete circuit','circuit is complete','circuit is completed','divided by the resistance','emf/r','e/r','initial current','maximum current']]]],
    ['IP2','coil rotates', [[['coil','motor'],['rotate','rotates','rotating','turn','spin']]]],
    ['IP3','(movement of the) coil cuts / changes the (magnetic) flux (linkage) (needs a link to the coil moving)', [[['flux','field lines','magnetic field'],['cut','change','changing','linkage'],['rotat','mov','turn','spin']]]],
    ['IP4','which induces an e.m.f. (according to Faraday’s law)', [[INDW,EMFW]]],
    ['IP5','opposes the original e.m.f. / current according to Lenz’s law', [[['oppos','lenz','back emf','back e.m.f','against'],['battery','supply','original','current','change','emf','e.m.f']]]],
    ['IP6','the faster the coil rotates, the larger this (back) e.m.f., the smaller the current', [[['faster','speed','speeds up','rate of rotation'],['current'],['decrease','smaller','reduce','less','lower','falls']]]]
  ],
  ex: {
    s: ['When the switch is closed, a current flows in the coil.',
        'The coil rotates because of the force from the magnetic field.',
        'The current decreases because the coil heats up and its resistance increases.',
        'As it rotates, the coil cuts the magnetic flux and induces an emf.'],
    credit: {IP1:[0], IP2:[1], IP3:[3], IP4:[3]},
    missing: {IP5:'Never uses Lenz’s law: the induced e.m.f. opposes the battery e.m.f.', IP6:'Never links the speed to the current: the faster the coil turns, the bigger the back e.m.f., so the smaller the current.'},
    wrong: {2:'The current falls because of the back e.m.f., not because the resistance rises. The question asks you to use Faraday’s and Lenz’s laws.'},
    rb: 1, r: 1, rwhy: 'Four indicative points allow at most 1 linkage mark (mark scheme table), and the answer is linked, so it gets 1. The wrong statement in sentence 3 earns nothing, but it doesn’t cost a mark. It stops the chain just before Lenz’s law.'
  },
  prompts: [['The rise','Why is there a current as soon as the switch is closed, and what does it make the coil do?'],['Faraday','What does the rotating coil do to the flux, and what is induced?'],['Lenz and the fall','Which way does the induced e.m.f. act, and why does the current keep falling as the coil speeds up?']]
});

defQ('a2-9PH0-01-oct-2020_q17~a', {
  shape: 'Two chains: generator (the coil is turned → it cuts flux → e.m.f. induced) and motor (current supplied → force on the sides of the coil in the field → the forces give a moment, so it rotates)',
  text: `Hybrid electric vehicles (HEV) use the same device both as a generator to charge the car battery and as an electric motor to support the propulsion system. A simplified diagram of the device is shown. The coil can rotate freely around the axis.
[img:hev20]
Describe how the device can be used as both a generator and an electric motor.`,
  decode: [
    [1,'What must happen to the coil for it to be a generator','It has to be turned (by the car’s motion).'],
    [1,'What the turning coil does to the flux','It cuts the flux, so the flux linkage changes.'],
    [1,'What a changing flux linkage causes','An e.m.f. is induced.'],
    [1,'What is supplied to the coil for it to be a motor','A current, from the battery.'],
    [1,'What acts on the sides of the coil','A force, as they carry a current perpendicular to the magnetic field.'],
    [1,'Why the coil turns','The forces on the two sides give a moment about the axis.'],
    [0,'How the battery stores energy','Not asked.'],
    [0,'The petrol engine of the car','Not part of the device.']
  ],
  ok: [
    ['g1','To use it as a generator, the coil is rotated by the motion of the car.','IP1'],
    ['g2','As the coil rotates, it cuts the magnetic flux, so the flux linkage changes.','IP2'],
    ['g3','This induces an emf in the coil, which can charge the battery.','IP3'],
    ['e1','To use it as a motor, a current is supplied to the coil from the battery.','IP4'],
    ['e2','There is a force on each side of the coil that is perpendicular to the magnetic field.','IP5'],
    ['e3','The forces on opposite sides act in opposite directions, giving a moment that rotates the coil.','IP6']
  ],
  wrong: [
    ['x1','A steady magnetic field through a stationary coil induces an emf.','Wrong: an e.m.f. is induced only when the flux linkage changes, so the coil has to be turned.',['(stationary|still|stopped|fixed) coil[^.;]*induc','induc[^.;]*(stationary|still) coil']],
    ['x2','As a motor, the current makes the magnets rotate.','Wrong: the magnets are fixed. The forces act on the current-carrying coil, which rotates.',['magnets? (rotate|rotates|spin|spins|turn|turns)','makes? the magnets? (rotate|spin|turn)']],
    ['x3','The force on the coil is parallel to the magnetic field.','Wrong: the force on a current-carrying wire is perpendicular to both the current and the field.',['force[^.;]*parallel to the (magnetic )?field']]
  ],
  irr: [
    ['i1','Hybrid cars also have a petrol engine.','True, but it doesn’t describe how the device works.'],
    ['i2','The battery stores chemical energy.','True, but it isn’t a step in either description.']
  ],
  chains: [['Generator','g1|g2|g3'],['Motor','e1|e2|e3']],
  concl: null,
  gaps: [
    ['g2','Missing link: what does turning the coil do to the flux?', [['flux',['flux']],['cuts / changes',['cut','change','changing']]]],
    ['e3','Missing link: how do the forces on the sides make the coil turn?', [['moment / torque',['moment','torque','couple','turning']],['rotates',['rotat','turn']]]]
  ],
  ms: [
    ['IP1','generator: the coil has to be rotated', [[['coil'],['is rotated','is turned','be rotated','be turned','is spun','made to rotate','rotated by','turned by','driven by']]]],
    ['IP2','cuts magnetic flux, or rate of change of flux linkage', [[['flux'],['cut','change','changing','linkage']],[['cut'],['field line','magnetic field']]]],
    ['IP3','induces an e.m.f.', [[INDW,EMFW]]],
    ['IP4','motor: current provided to the coil', [[['current'],['from the battery','supplied','provided','passed through','battery supplies','battery drives']]]],
    ['IP5','force on the sides of the coil that are perpendicular to the magnetic field', [[['force'],['side','wire','coil'],['perpendicular','magnetic field','f = bil','f=bil']]]],
    ['IP6','rotates the coil as the forces provide a moment', [[['moment','torque','couple','turning effect'],['rotat','turn','spin']]]]
  ],
  ex: {
    s: ['For the generator, the coil is turned by the wheels.',
        'This induces an emf in the coil.',
        'For the motor, a current is supplied to the coil from the battery.',
        'The current makes the magnets rotate.',
        'There is a force on each side of the coil in the magnetic field.'],
    credit: {IP1:[0], IP3:[1], IP4:[2], IP5:[4]},
    missing: {IP2:'Jumps from turning the coil to the e.m.f. The link is that the coil cuts the flux, so the flux linkage changes.', IP6:'Never says how the forces turn the coil: they give a moment about the axis.'},
    wrong: {3:'The magnets don’t move. The forces act on the current-carrying coil, which rotates.'},
    rb: 1, r: 1, rwhy: 'Four indicative points allow at most 1 linkage mark (mark scheme table), and the answer is linked, so it gets 1. The wrong statement in sentence 4 earns nothing, but it doesn’t cost a mark.'
  },
  prompts: [['Generator','What has to happen to the coil, what does that do to the flux, and what is induced?'],['Motor','What is supplied to the coil, and what acts on its sides?'],['Turning','How do the forces on the sides make the coil rotate?']]
});

defQ('a2-9PH0-01-jun-2023_q16~a', {
  shape: 'One chain: current D to C → force on a current in a magnetic field → down on DC, up on BA → moment, so it rotates → the split ring reverses the current each half turn → it keeps rotating the same way',
  text: `Electric vehicles use a direct current (d.c.) electric motor powered by a battery for propulsion. A simplified diagram of a d.c. electric motor is shown.
A split ring consists of two semi-circular sections that are attached to a coil. The coil is labelled ABCD. Two brushes, made of carbon, rub against and make electrical contact with the split ring.
[img:dcmotor23]
Describe how this arrangement can lead to the coil rotating.`,
  decode: [
    [1,'Which way the current goes round the coil','From D to C (and from B to A).'],
    [1,'Why there is a force on the sides of the coil','They carry a current in a magnetic field.'],
    [1,'Which way the forces act','Down on side DC, up on side BA.'],
    [1,'What the two forces do together','They give a moment about the axis, so the coil rotates.'],
    [1,'What the split ring does every half turn','It reverses the current in each side of the coil.'],
    [1,'Why that matters','The coil keeps rotating in the same direction.'],
    [0,'Why the brushes are made of carbon','Not needed to explain the rotation.'],
    [0,'Calculating the power of the motor','That is part (b).']
  ],
  ok: [
    ['d1','The current in the coil flows from D to C, and from B to A.','IP1'],
    ['d2','There is a force on each side because it is a current-carrying conductor in a magnetic field.','IP2'],
    ['d3','The force on side DC is vertically downwards and the force on side BA is upwards.','IP3'],
    ['d4','These forces produce a moment about the axis, so the coil rotates anticlockwise.','IP4'],
    ['d5','After each half turn, the split ring reverses the current in each side of the coil.','IP5'],
    ['d6','So the forces keep producing a moment in the same direction, and the coil continues to rotate.','IP6']
  ],
  wrong: [
    ['x1','The magnets attract the coil, so it rotates.','Wrong: the coil is not magnetic. The forces come from the current in the coil being in the magnetic field.',['magnets?[^.;]*attract']],
    ['x2','The split ring keeps the current in the coil in the same direction all the time.','Wrong: the split ring reverses the current in the coil every half turn. That is what keeps the coil turning the same way.',['split ring[^.;]*same direction','current[^.;]*same direction all the time']],
    ['x3','The brushes rotate with the coil.','Wrong: the brushes are fixed. The split ring turns with the coil and slides against them.',['brushes[^.;]*(rotate|turn|spin)']]
  ],
  irr: [
    ['i1','The brushes are made of carbon, which conducts electricity.','True, but it doesn’t explain why the coil rotates.'],
    ['i2','Electric vehicles produce no exhaust gases.','True, but it has nothing to do with how the motor works.']
  ],
  chains: [['Current to rotation','d1|d2|d3|d4|d5|d6']],
  concl: null,
  gaps: [
    ['d3','Missing link: which way do the forces on the two sides act?', [['down on DC',['down']],['up on BA',['up']]]],
    ['d6','Missing link: what does reversing the current do to the rotation?', [['keeps rotating',['continu','keeps','carries on']],['same direction',['same direction','rotat']]]]
  ],
  ms: [
    ['IP1','current direction is D to C in the coil, or B to A', [[['d to c','b to a','d towards c','b towards a']]]],
    ['IP2','there is a force due to a current-carrying conductor in a magnetic field (accept F = BIl)', [[['force'],['current','f = bil','f=bil'],['magnetic field','field']],[['force'],['f = bil','f=bil']]]],
    ['IP3','the force is vertically down on side DC, or up on side BA', [[['down','downward'],['side dc','side cd','on dc','on cd',' dc ']],[['up','upward'],['side ba','side ab','on ba','on ab',' ba ']]]],
    ['IP4','the moment of the force (about the axis) produces rotation (anticlockwise)', [[['moment','torque','couple','turning effect'],['rotat','turn','anticlockwise','spin']]]],
    ['IP5','as the coil moves through half a turn the split ring makes the current switch direction (for a particular side)', [[['split ring','commutator'],['revers','switch','change','swap']]]],
    ['IP6','this results in the coil continuing to rotate (in the same direction)', [[['continu','keeps','carries on','same direction'],['rotat','turn','spin']]]]
  ],
  ex: {
    s: ['Current flows through the coil from D to C.',
        'There is a force on the wire because it carries a current in a magnetic field.',
        'The magnets attract the coil, so it rotates.',
        'The forces produce a moment, so the coil rotates.',
        'The split ring reverses the current every half turn.'],
    credit: {IP1:[0], IP2:[1], IP4:[3], IP5:[4]},
    missing: {IP3:'Never says which way the forces act (down on DC, up on BA), which is why they turn the coil.', IP6:'Stops at the split ring. The point is what it leads to: the coil keeps rotating in the same direction.'},
    wrong: {2:'The coil isn’t attracted by the magnets: the forces come from the current in the magnetic field.'},
    rb: 1, r: 1, rwhy: 'Four indicative points allow at most 1 linkage mark (mark scheme table), and the answer is linked, so it gets 1. The wrong statement in sentence 3 earns nothing, but it doesn’t cost a mark.'
  },
  prompts: [['The forces','Which way is the current in the coil, and why is there a force on each side?'],['Turning','Which way do the forces act, and what do they do together?'],['Keeping going','What does the split ring do every half turn, and what does that lead to?']]
});

defQ('a2-9PH0-01-jun-2025_q17~a', {
  shape: 'One chain: the rotating magnet changes the flux linked with the disc → e.m.f. induced → current in the disc → force on the disc (current in a magnetic field) → it moves to reduce the change in flux → Lenz’s law',
  text: `The diagram shows a section through the components of a speedometer for a bicycle. The front wheel axle of the bicycle is connected to a cable. The cable rotates as the bicycle wheel rotates. The other end of the cable is connected to a magnet which also rotates, as shown.
[img:speedo25]
An aluminium disc is shaped so that it is close to, but not touching, the magnet. The disc is connected to a pointer by a shaft. A spring prevents the disc and shaft from freely rotating.
Explain why the aluminium disc rotates in the same direction as the magnet.`,
  decode: [
    [1,'What the rotating magnet does to the disc','The flux linked with the disc changes (the disc cuts the field).'],
    [1,'What a changing flux linkage causes','An e.m.f. is induced in the disc.'],
    [1,'Why there is a current','The disc is a conductor, so there is a current (eddy currents) in it.'],
    [1,'What acts on the disc','A force, as there is a current in a magnetic field.'],
    [1,'Why it turns the same way as the magnet','That reduces the relative motion, and so the change in flux.'],
    [1,'Which law says so','Lenz’s law: the induced effect opposes the change causing it.'],
    [0,'How the spring and pointer show the speed','That is part (b).'],
    [0,'Whether aluminium is magnetic','It isn’t. The effect comes from induced currents.']
  ],
  ok: [
    ['s1','As the magnet rotates, the magnetic flux linked with the aluminium disc changes.','IP1'],
    ['s2','This induces an emf in the disc.','IP2'],
    ['s3','The disc is a conductor, so there is a current in the disc.','IP3'],
    ['s4','The current in the disc is in the magnetic field of the magnet, so there is a force on the disc.','IP4'],
    ['s5','The disc turns the same way as the magnet, which reduces the relative motion and so reduces the change in flux.','IP5'],
    ['s6','This is Lenz’s law: the induced effect opposes the change that causes it.','IP6']
  ],
  wrong: [
    ['x1','Aluminium is magnetic, so the magnet attracts the disc.','Wrong: aluminium is not magnetic. The force comes from the currents induced in the disc.',['aluminium is (a )?(magnetic|ferromagnetic)','attracts? the (aluminium )?disc','disc[^.;]*(magnetised|magnetized)']],
    ['x2','The disc rotates in the opposite direction to the magnet, by Lenz’s law.','Wrong: Lenz’s law says the disc moves so as to reduce the change in flux, so it follows the magnet round.',['opposite (direction|way) to the magnet']],
    ['x3','The magnet rubs on the disc, so friction turns the disc.','Wrong: the disc is close to the magnet but not touching it. The force comes from the induced current.',['friction']]
  ],
  irr: [
    ['i1','The spring stops the pointer going round and round.','True, but it doesn’t explain why the disc turns.'],
    ['i2','Aluminium has a low density, so the disc is light.','True, but it isn’t a step in the explanation.']
  ],
  chains: [['Magnet to disc','s1|s2|s3|s4|s5|s6']],
  concl: null,
  gaps: [
    ['s3','Missing link: why is there a current?', [['current',['current']],['in the disc',['disc','conductor','aluminium']]]],
    ['s5','Missing link: why does the disc turn the same way as the magnet?', [['reduces / opposes',['reduce','oppos']],['the change / relative motion',['change','relative']]]]
  ],
  ms: [
    ['IP1','there is a change in the (magnetic) field / flux (linkage with the aluminium disc), or the disc is cutting the field / flux', [[['flux','field'],['change','changing','cut','cuts','varies','linkage']]]],
    ['IP2','so an e.m.f. is induced', [[INDW,EMFW]]],
    ['IP3','there is a current (in the disc)', [[['current','eddy'],['disc','aluminium']]]],
    ['IP4','a force acts on the disc, as there is a current in a magnetic field (or the field due to the current interacts with the field of the magnet)', [[['force','pull'],['disc'],['current','field']]]],
    ['IP5','the disc moves to reduce the change in field / flux', [[['reduce','oppose','opposes','smaller','less'],['change','relative','motion','movement']]]],
    ['IP6','according to Lenz’s law (needs IP5)', [[['lenz']]]]
  ],
  ex: {
    s: ['As the magnet rotates, the disc cuts the magnetic field.',
        'This induces an emf in the disc, so there is a current in it.',
        'Aluminium is magnetic, so the magnet attracts the disc.',
        'The current in the magnetic field gives a force on the disc.'],
    credit: {IP1:[0], IP2:[1], IP3:[1], IP4:[3]},
    missing: {IP5:'Never says why the force turns the disc the same way: that reduces the relative motion and so the change in flux.', IP6:'Never names Lenz’s law, which is what decides the direction.'},
    wrong: {2:'Aluminium is not magnetic, so the magnet doesn’t attract it. The force comes from the induced current.'},
    rb: 1, r: 1, rwhy: 'Four indicative points allow at most 1 linkage mark (mark scheme table), and the answer is linked, so it gets 1. The wrong statement in sentence 3 earns nothing, but it doesn’t cost a mark. The question asks why the disc turns the same way, and this answer never gets there.'
  },
  prompts: [['Induction','What does the rotating magnet do to the flux linked with the disc, and what is induced?'],['The force','Why is there a current, and why is there a force on the disc?'],['The direction','Why does the disc turn the same way as the magnet, and which law is this?']]
});

// Topic 4.5 – Nuclear and particle physics (9PH0/01)

defQ('a2-9PH0-01-jun-2017_q13~a', {
  shape: 'Two chains: the electric field (alternating p.d. → accelerates the protons in the gap) and the magnetic field (perpendicular to the dees → curved path → radius grows with speed → time in a dee stays the same)',
  text: `Proton beam therapy is being introduced in the UK as a new cancer treatment.
A beam of protons is accelerated by a cyclotron to an energy of 23 MeV and is then focused onto a tumour.
[img:cyclo17]
Explain how the cyclotron produces the high-energy proton beam.`,
  decode: [
    [1,'What is connected across the dees','An alternating p.d., so there is an electric field in the gap.'],
    [1,'Where the protons gain energy','In the gap between the dees, from the electric field.'],
    [1,'Which way the magnetic field points','Perpendicular to the plane of the dees.'],
    [1,'What the magnetic field does to the protons','It curves their path inside the dees.'],
    [1,'What happens to the path as they speed up','The radius increases (r = p/BQ).'],
    [1,'Why one frequency works all the way out','The time in each dee stays the same, so the frequency of the p.d. is constant.'],
    [0,'Why protons are better than X-rays for a tumour','That is part (b).'],
    [0,'Converting 23 MeV into joules','Not needed to explain how the beam is made.']
  ],
  ok: [
    ['p1','There is an alternating potential difference between the dees.','IP1'],
    ['p2','The protons are accelerated by the electric field in the gap between the dees.','IP2'],
    ['p3','A magnetic field acts perpendicular to the plane of the dees.','IP3'],
    ['p4','Inside a dee, the magnetic force makes the path of the protons curve into a semicircle.','IP4'],
    ['p5','As the speed of the protons increases, the radius of their path increases, as r = p/BQ.','IP5'],
    ['p6','The time a proton spends in each dee stays the same, so the frequency of the potential difference can stay constant.','IP6']
  ],
  wrong: [
    ['x1','The magnetic field speeds the protons up each time they go round.','Wrong: the magnetic force is perpendicular to the velocity, so it changes the direction but not the speed. The electric field in the gap speeds them up.',['magnetic (field|force)[^.;]*(speeds?( the protons)? up|accelerates? the protons|increases? (the |their |its )?(speed|kinetic))']],
    ['x2','The protons are accelerated inside the dees.','Wrong: there is no electric field inside a dee. The protons speed up only in the gap between the dees.',['accelerat[^.;]*inside the dees?','speeds? up inside the dees?']],
    ['x3','As the protons speed up, the time they take to go round each dee gets longer.','Wrong: the radius grows in step with the speed, so the time in each dee stays the same.',['time[^.;]*(longer|increases|gets bigger)']]
  ],
  irr: [
    ['i1','Protons deposit most of their energy in the tumour.','True, but it doesn’t explain how the cyclotron works.'],
    ['i2','The energy of the beam is 23 MeV.','It is given in the question. It doesn’t explain how the beam is produced.']
  ],
  chains: [['Electric field','p1|p2'],['Magnetic field','p3|p4|p5|p6']],
  concl: null,
  gaps: [
    ['p2','Missing link: where and how do the protons gain energy?', [['accelerated',['accelerat','speed up','gain']],['in the gap / by the electric field',['gap','electric field','between the dees']]]],
    ['p5','Missing link: what happens to the path as the protons speed up?', [['the radius',['radius']],['increases',['increase','larger','bigger']]]]
  ],
  ms: [
    ['IP1','there is an alternating p.d. / electric field', [[['alternat'],['p.d','potential difference','voltage','electric field','e-field','field']]]],
    ['IP2','the p.d. / electric field accelerates the protons between the dees (accept in the gap; accept increases Eₖ)', [[['accelerat','speed up','speeds up','gains energy','gains kinetic','kinetic energy increases','increases the kinetic'],['gap','between the dees','electric field','potential difference']]]],
    ['IP3','magnetic field perpendicular to the plane of the dees (accept vertical or upwards)', [[['magnetic field'],['perpendicular','right angles','90','vertical','upward']]]],
    ['IP4','proton path curved by the magnetic field', [[['magnetic'],['curve','circular','circle','semicircle','bends','centripetal']]]],
    ['IP5','as the velocity of the protons increases, the radius of the path in the dees increases (accept r = p/BQ)', [[['radius','spiral','r = p/bq','r=p/bq'],['increase','larger','bigger','greater','outward']]]],
    ['IP6','the time for which a proton is in a dee remains constant, or the frequency of the p.d. / electric field is constant', [[['time','frequency','period'],['constant','same','does not change','doesn\'t change','fixed','unchanged']]]]
  ],
  ex: {
    s: ['There is an alternating potential difference between the dees.',
        'The protons are accelerated in the gap between the dees.',
        'The magnetic field speeds the protons up each time they go round.',
        'The magnetic field makes the protons move in a circular path.',
        'They leave the cyclotron as a high-energy beam.'],
    credit: {IP1:[0], IP2:[1], IP4:[3]},
    missing: {IP3:'Never says which way the magnetic field points: perpendicular to the plane of the dees.', IP5:'Never says that the radius of the path grows as the protons speed up, which is how they spiral out to the exit.', IP6:'Never explains why a fixed frequency works: the time in each dee stays the same.'},
    wrong: {2:'The magnetic force is perpendicular to the velocity, so it can’t change the speed. Only the electric field in the gap speeds the protons up.'},
    rb: 1, r: 1, rwhy: 'Three indicative points allow at most 1 linkage mark (this paper’s table: 2–3 points allow 1), and the answer is linked, so it gets 1. The wrong statement in sentence 3 earns nothing, but it doesn’t cost a mark.'
  },
  prompts: [['Electric field','What is connected across the dees, and where do the protons speed up?'],['Magnetic field','Which way does the magnetic field point, and what does it do to the path?'],['Spiralling out','What happens to the radius as the protons speed up, and why can the frequency stay the same?']]
});

defQ('a2-9PH0-01-jun-2019_q16~b(iv)', {
  shape: 'Two chains: the anomaly (time = distance/speed → about 3.4 × 10⁻⁵ s → much longer than 2.2 μs) and the explanation (relativistic speed → time dilation → longer lifetime measured from the Earth)',
  text: `Muons are produced from the decay of pions in the upper atmosphere.
The muons are produced at a height of 10 km in the atmosphere. The velocity of the muons is 0.99c. The average lifetime for muons is normally 2.2 μs and yet muons produced in the upper atmosphere are found in significant numbers at sea level.
Discuss this apparent anomaly.`,
  decode: [
    [1,'How long the muons take to travel 10 km','Time = distance/speed at 0.99c: about 3.4 × 10⁻⁵ s.'],
    [1,'How that compares with the lifetime','About 15 times longer than 2.2 μs, so most should decay first: the anomaly.'],
    [1,'Why relativity matters here','0.99c is close to the speed of light.'],
    [1,'What time dilation does','Time for the moving muons passes more slowly, as measured from the Earth.'],
    [1,'The result','Their lifetime measured from the Earth is longer, so many reach sea level.'],
    [0,'The conservation laws in the pion decay','Those were earlier parts.'],
    [0,'Calculating the Lorentz factor','IAL needs no relativistic equations here (spec point 120): the idea is enough.'],
    [0,'Why the muons are made 10 km up','It is given. You need to explain why they reach the ground.']
  ],
  ok: [
    ['u1','The muons travel 10 km at 0.99c, and time = distance / speed.','IP1'],
    ['u2','So the time they take is 3.4 × 10⁻⁵ s.','IP2'],
    ['u3','This is about 15 times longer than 2.2 μs, so most muons should decay before they reach sea level.','IP3'],
    ['u4','The muons travel at a relativistic speed, close to the speed of light.','IP4'],
    ['u5','So time dilation occurs: time for the moving muons passes more slowly, as measured from the Earth.','IP5'],
    ['u6','So the muon lifetime, measured from the Earth, increases, and many muons reach sea level.','IP6']
  ],
  wrong: [
    ['x1','The muons travel faster than the speed of light, so they reach the ground in time.','Wrong: nothing travels faster than light. At 0.99c the muons still take about 3.4 × 10⁻⁵ s.',['faster than (the speed of )?light','faster than c\\b']],
    ['x2','The muons speed up as they fall through the atmosphere, so they reach sea level.','Wrong: the question gives their velocity as 0.99c. The explanation is time dilation, not a change of speed.',['(muons?|they)[^.;]*(speed up|accelerat)']],
    ['x3','The muon lifetime is shorter at high speed, so it decays sooner.','Wrong: time dilation makes the lifetime measured from the Earth longer, not shorter.',['lifetime[^.;]*(shorter|decreases|smaller|less)']]
  ],
  irr: [
    ['i1','Muons are leptons, like electrons.','True, but it doesn’t explain why they reach sea level.'],
    ['i2','A muon has a mass of 106 MeV/c².','True, but it isn’t needed for this explanation.']
  ],
  chains: [['The anomaly','u1|u2|u3'],['The explanation','u4|u5|u6']],
  concl: null,
  gaps: [
    ['u3','Missing link: how does the travel time compare with the muon lifetime?', [['2.2 μs',['2.2']],['compares',['longer','larger','greater','times','more']]]],
    ['u6','Missing link: what does time dilation do to the muon lifetime?', [['lifetime',['lifetime','life time']],['longer',['longer','increase','extended','greater']]]]
  ],
  ms: [
    ['IP1','uses velocity = distance / time', [[['distance/time','distance / time','distance divided by','distance ÷','speed = distance','velocity = distance','time = distance','v = d/t','v = s/t','t = d/v','t = s/v','d/v','s/v']]]],
    ['IP2','calculates a time = 3 × 10⁻⁵ s (alternative: calculates the height of atmosphere = 653 m)', [[['3.4','3.37','3.36','3.3'],['10^-5','10-5','e-5']],[['34 μs','34 µs','34 us','34 microsecond']],[['653','650 m','0.65 km']]]],
    ['IP3','compares with 2.2 μs, which is (15 times) smaller (alternative: compares with 10 km, which is larger)', [[['2.2'],['15 times','fifteen','much smaller','much shorter','much less','smaller than','shorter than','less than','longer than','greater than','more than']],[['10 km','10 000','10000'],['larger than','greater than','longer than','further than','more than','much further']]]],
    ['IP4','identifies relativistic speed / effects (as the velocity is close to c)', [[['relativ'],['speed','velocity','0.99','close to c','close to the speed of light','effect']]]],
    ['IP5','time (between events is much) slower / longer, or mentions time dilation', [[['time dilation','time is dilated','dilat','time runs slower','time passes more slowly','time passes slower','clocks run slow','time slows','slower time']]]],
    ['IP6','so the muon lifetime increases', [[['lifetime','life time','half-life','live longer','lives longer','survive longer'],['increase','longer','extended','greater','more']]]]
  ],
  ex: {
    s: ['The muons travel 10 km at 0.99c, so the time taken is distance divided by speed.',
        'This gives a time of 3.4 × 10⁻⁵ s, much longer than 2.2 μs.',
        'The muons travel faster than the speed of light, so they reach the ground in time.',
        'Time dilation means time passes more slowly for the muons.'],
    credit: {IP1:[0], IP2:[1], IP3:[1], IP5:[3]},
    missing: {IP4:'Never says why relativity matters here: 0.99c is a relativistic speed, close to the speed of light.', IP6:'Stops at time dilation. The point is what it leads to: the muon lifetime measured from the Earth is longer, so many reach sea level.'},
    wrong: {2:'Nothing travels faster than light. At 0.99c the muons still take about 3.4 × 10⁻⁵ s, so this can’t be the explanation.'},
    rb: 1, r: 1, rwhy: 'Four indicative points allow at most 1 linkage mark (mark scheme table), and the answer is linked, so it gets 1. The wrong statement in sentence 3 earns nothing, but it doesn’t cost a mark.'
  },
  prompts: [['The anomaly','How long do the muons take to reach sea level, and how does that compare with 2.2 μs?'],['Relativity','Why does relativity matter at 0.99c, and what is time dilation?'],['The result','What happens to the muon lifetime measured from the Earth?']]
});

defQ('a2-9PH0-01-nov-2021_q16~a', {
  shape: 'Two chains: the charge (no track before the decay, tracks curve opposite ways → the lambda is neutral) and the momentum (measure the radius → p = BQr → momentum conserved → the lambda’s momentum)',
  text: `The bubble chamber photograph shows tracks made by a proton and a pion. The proton and pion were both created by the decay of a lambda particle. No other particles were produced.
[img:bubble21]
Explain how observations and measurements from the photograph can be used to establish information about the lambda particle.`,
  decode: [
    [1,'What the photograph shows before the decay point','No track, so the lambda particle is uncharged.'],
    [1,'Which ways the proton and pion tracks curve','Opposite ways, so they have opposite charges, which add to zero.'],
    [1,'What you measure on each track','Its radius of curvature.'],
    [1,'How the radius gives the momentum','p = BQr.'],
    [1,'Which conservation law links the particles','Conservation of momentum.'],
    [1,'What that tells you about the lambda','Its momentum (and so its energy) can be found.'],
    [0,'What a bubble chamber contains','Not information about the lambda.'],
    [0,'The quarks in a proton','Not asked.']
  ],
  ok: [
    ['k2','There is no track before the decay point, and the proton and pion tracks curve in opposite directions.','IP2'],
    ['k1','So the lambda particle is neutral, as the charges of the proton and pion cancel.','IP1'],
    ['k3','The radius of each track can be measured from the photograph to find each particle’s momentum.','IP3'],
    ['k4','The momentum is found using p = BQr, with the magnetic flux density and the charge.','IP4'],
    ['k5','Momentum is conserved in the decay.','IP5'],
    ['k6','So the momentum of the lambda particle is the vector sum of the momenta of the proton and pion, which gives its size and direction.','IP6']
  ],
  wrong: [
    ['x1','The lambda particle is positively charged because it curves.','Wrong: the lambda leaves no track, so it is neutral.',['lambda[^.;]*(positive|negative)(ly)? charged','lambda[^.;]*curves']],
    ['x2','A larger radius means a smaller momentum.','Wrong: r = p/BQ, so a larger radius means a larger momentum.',['(larger|bigger|greater) radius[^.;]*(smaller|less|lower) momentum']],
    ['x3','Kinetic energy is conserved in the decay, so it gives the lambda’s mass directly.','Wrong: kinetic energy is not conserved in a decay, as mass is converted to energy. Momentum is the conserved quantity to use.',['kinetic energy[^.;]*conserved']]
  ],
  irr: [
    ['i1','A bubble chamber contains a superheated liquid.','True, but it isn’t information about the lambda particle.'],
    ['i2','The proton is a baryon made of three quarks.','True, but it doesn’t come from the photograph.']
  ],
  chains: [['Charge','k2|k1'],['Momentum','k3|k4|k5|k6']],
  concl: null,
  gaps: [
    ['k3','Missing link: what can be measured on the photograph to find the momentum?', [['radius',['radius','radii','curvature']],['measured',['measur']]]],
    ['k6','Missing link: what does conservation of momentum tell you about the lambda?', [['the lambda',['lambda']],['its momentum',['momentum']]]]
  ],
  ms: [
    ['IP1','the lambda particle is neutral', [[['neutral','no charge','uncharged','zero charge','not charged']]]],
    ['IP2','because it does not leave a track, or the two tracks are oppositely charged', [[['no track','not leave a track','doesn\'t leave a track','does not leave a track','leaves no track','no visible track','not visible','invisible']],[['opposite'],['charge','curve','direction','ways']]]],
    ['IP3','the momentum of the proton / pion can be determined by measuring the radius of the curve', [[['radius','curvature','radii'],['measur','momentum']]]],
    ['IP4','using p = BQr', [[['p = bqr','p=bqr','bqr','r = p/bq','r=p/bq']]]],
    ['IP5','the law of conservation of momentum can then be applied', [[['conserv'],['momentum']]]],
    ['IP6','so the momentum / energy of the lambda particle can be determined', [[['lambda'],['momentum','energy','mass','speed','velocity','direction'],['determin','found','find','work out','calculat','deduce','equal','sum']]]]
  ],
  ex: {
    s: ['The lambda particle leaves no track, so it is neutral.',
        'The radius of each track can be measured.',
        'A larger radius means a smaller momentum.',
        'Momentum is conserved in the decay.'],
    credit: {IP1:[0], IP2:[0], IP3:[1], IP5:[3]},
    missing: {IP4:'Never says how the radius gives the momentum: p = BQr.', IP6:'Stops at conservation of momentum. The point is what it tells you: the momentum (and energy) of the lambda particle.'},
    wrong: {2:'r = p/BQ, so a larger radius means a larger momentum, not a smaller one.'},
    rb: 1, r: 1, rwhy: 'Four indicative points allow at most 1 linkage mark (mark scheme table), and the answer is linked, so it gets 1. The wrong statement in sentence 3 earns nothing, but it doesn’t cost a mark.'
  },
  prompts: [['Charge','What does the photograph show about the charge of the lambda particle?'],['Measuring','What can you measure on the tracks, and how does it give the momentum?'],['The lambda','Which law links the three particles, and what can you then find?']]
});

defQ('a2-9PH0-01-jun-2022_q15~a', {
  shape: 'One chain: a line of drift tubes → adjacent tubes at opposite polarity → the electric field accelerates the electrons → only in the gaps → the p.d. alternates, so the next tube is always positive → tubes get longer to keep the time in each the same',
  text: `A series of experiments was carried out in the 1970s to investigate the structure of protons using the linac at Stanford, USA.
Explain how an electron is accelerated in a linac.`,
  decode: [
    [1,'What a linac is made of','A line of metal drift tubes.'],
    [1,'How the tubes are connected','Adjacent tubes go to opposite terminals of the supply.'],
    [1,'What accelerates the electrons','The electric field (the p.d.) between the tubes.'],
    [1,'Where they are accelerated','In the gaps between the tubes, not inside them.'],
    [1,'Why the p.d. must alternate','So that each time an electron leaves a tube, the next tube is positive.'],
    [1,'Why the tubes get longer','The electrons get faster, and the time in each tube must stay the same.'],
    [0,'What the electrons revealed about protons','That is a later part.'],
    [0,'The de Broglie wavelength of the electrons','That is part (b).']
  ],
  ok: [
    ['l1','A linac is a line of metal drift tubes, connected to a power supply.','IP1'],
    ['l2','Adjacent tubes are connected to opposite terminals of the supply, so they have opposite polarity.','IP4'],
    ['l3','The electrons are accelerated by the electric field.','IP2'],
    ['l4','This acceleration happens in the gaps between the tubes, as there is no field inside a tube.','IP3'],
    ['l5','The potential difference alternates, so each time an electron leaves a tube, the next tube is positive.','IP5'],
    ['l6','The time in each tube must be the same, so as the electrons speed up, the tubes must get longer.','IP6']
  ],
  wrong: [
    ['x1','The electrons are accelerated inside the tubes.','Wrong: there is no electric field inside a tube. The electrons speed up only in the gaps.',['accelerat[^.;]*inside (the |each |a )?tubes?','speeds? up inside']],
    ['x2','The tubes get shorter as the electrons speed up.','Wrong: faster electrons go further in the same time, so the tubes get longer.',['tubes?[^.;]*shorter']],
    ['x3','A magnetic field accelerates the electrons.','Wrong: a linac uses an electric field. A magnetic force is perpendicular to the velocity, so it can’t speed the electrons up.',['magnetic (field|force)[^.;]*accelerat']]
  ],
  irr: [
    ['i1','The Stanford linac was about 3 km long.','True, but it doesn’t explain how the electrons are accelerated.'],
    ['i2','Electrons are leptons.','True, but it isn’t a step in the explanation.']
  ],
  chains: [['Tubes to acceleration','l1|l2|l3|l4|l5|l6']],
  concl: null,
  gaps: [
    ['l3','Missing link: what accelerates the electrons?', [['electric field / p.d.',['electric field','potential difference','voltage']],['accelerates',['accelerat','speed']]]],
    ['l4','Missing link: where are the electrons accelerated?', [['the gaps',['gap','between']],['between the tubes',['tube']]]]
  ],
  ms: [
    ['IP1','set of (metal drift) tubes (in a line)', [[['tube','cylinder','electrode'],['series of','line of','row of','set of','drift','metal']]]],
    ['IP2','electrons accelerated by the electric field / potential difference', [[['accelerat','speed up','speeds up','gains energy','gain energy','gains kinetic'],['electric field','potential difference','p.d','voltage','e-field']]]],
    ['IP3','acceleration takes place in the gaps between the tubes', [[['accelerat','speed up','speeds up','gain'],['gap','between the tubes','between tubes','between adjacent']]]],
    ['IP4','adjacent tubes are connected to opposite terminals of the power supply, or have opposite charge / polarity', [[['adjacent','neighbouring','next tube','consecutive','each tube'],['opposite','positive and negative','different polarity']]]],
    ['IP5','the power supply / p.d. / electric field is alternating (so that as the electron emerges from one tube the next tube is positive)', [[['alternat','reverses','switches'],['p.d','potential difference','voltage','supply','polarity','electric field','charge']]]],
    ['IP6','the time spent in each tube must be the same, so as the electrons travel faster the tubes must be longer / the gaps between them get longer', [[['longer','further apart'],['tube','gap']]]]
  ],
  ex: {
    s: ['A linac is a line of tubes.',
        'The electrons are accelerated inside the tubes.',
        'Adjacent tubes have opposite charges.',
        'The potential difference alternates so the electrons are attracted to the next tube.',
        'The tubes get longer because the electrons are moving faster.'],
    credit: {IP1:[0], IP4:[2], IP5:[3], IP6:[4]},
    missing: {IP2:'Never says what does the accelerating: the electric field between the tubes.', IP3:'Never says where the electrons speed up: in the gaps between the tubes.'},
    wrong: {1:'There is no electric field inside a tube, so the electrons can’t be accelerated there. They speed up in the gaps.'},
    rb: 1, r: 1, rwhy: 'Four indicative points allow at most 1 linkage mark (mark scheme table), and the answer is linked, so it gets 1. The wrong statement in sentence 2 earns nothing, but it doesn’t cost a mark.'
  },
  prompts: [['The set-up','What is a linac made of, and how are the tubes connected?'],['Accelerating','What accelerates the electrons, and where?'],['Keeping in step','Why must the p.d. alternate, and why do the tubes get longer?']]
});

// Topic 2.4 – DC electricity (9PH0/01)

defQ('a2-9PH0-01-jun-2024_q16~b', {
  shape: 'One chain: at A the bulb is short-circuited (not lit) → moving to B the resistance in series with the bulb falls → the p.d. across the bulb rises → brighter → at B lit normally, with the full 1.5 V',
  text: `A student is investigating circuits that include a filament bulb. The filament bulb is labelled ‘1.5 V, 0.50 W’.
The student wishes to control the brightness of the filament bulb using a potentiometer. The student connects the circuit shown. The total resistance of the potentiometer is very much larger than the resistance of the filament bulb.
[img:potcct24]
Explain how the brightness of the filament bulb changes as the potentiometer slider is moved from A to B.`,
  decode: [
    [1,'The bulb when the slider is at A','It is short-circuited: no p.d. across it, so it is not lit.'],
    [1,'What changes as the slider moves towards B','The resistance between the slider and B, in series with the bulb, falls.'],
    [1,'What happens to the p.d. across the bulb','It increases.'],
    [1,'What happens to the brightness','It increases.'],
    [1,'The bulb when the slider is at B','The p.d. is 1.5 V, so it is lit normally.'],
    [0,'Calculating the resistance of the bulb','That is part (a).'],
    [0,'Whether a filament bulb is ohmic','Not needed to explain the brightness.'],
    [0,'How a potentiometer is made','You need what it does in this circuit.']
  ],
  ok: [
    ['b1','When the slider is at A, the bulb is short-circuited, so the potential difference across it is zero and it is not lit.','IP1'],
    ['b2','As the slider moves towards B, the resistance of the section between the slider and B, which is in series with the bulb, decreases.','IP6'],
    ['b3','So the potential difference across the bulb increases.','IP5'],
    ['b4','So the bulb gets brighter as the slider moves towards B.','IP4'],
    ['b5','When the slider is at B, the bulb is lit normally, at full brightness.','IP2'],
    ['b6','At B, the potential difference across the bulb is 1.5 V, the supply voltage.','IP3']
  ],
  wrong: [
    ['x1','The bulb gets dimmer as the slider moves towards B.','Wrong: the p.d. across the bulb rises from zero at A to 1.5 V at B, so it gets brighter.',['dimmer','less bright','brightness decreases']],
    ['x2','The total resistance of the potentiometer changes as the slider moves.','Wrong: the total resistance of the track is fixed. What changes is how it is shared either side of the slider.',['total resistance[^.;]*(changes|increases|decreases)']],
    ['x3','The bulb has its normal brightness all the way from A to B.','Wrong: at A the bulb is short-circuited and not lit. It only reaches normal brightness at B.',['(same|normal|constant) brightness[^.;]*(all the way|from a to b|throughout)','brightness (stays|remains) the same']]
  ],
  irr: [
    ['i1','The resistance of the bulb is about 5 Ω when it works normally.','True (part (a)), but it doesn’t explain how the brightness changes.'],
    ['i2','A filament bulb is a non-ohmic component.','True, but it isn’t a step in the explanation.']
  ],
  chains: [['A to B','b1|b2|b3|b4|b5 b6']],
  concl: null,
  gaps: [
    ['b2','Missing link: why does the p.d. across the bulb change as the slider moves?', [['resistance',['resistance']],['in series with the bulb / between the slider and B',['series','slider and b','right']]]],
    ['b5','Missing link: how bright is the bulb at B?', [['at B',['at b']],['normal / full brightness',['normal','full','maximum']]]]
  ],
  ms: [
    ['IP1','when the slider is at A the bulb is not lit, or the p.d. (across the bulb) is zero', [[['at a ','at a,','at a.','is at a','at end a','near a'],['not lit','off','zero','0 v','no current','does not light','unlit','no potential difference','dark']]]],
    ['IP2','when the slider is at B the bulb will be lit normally / at maximum brightness', [[['at b ','at b,','at b.','is at b','reaches b','at end b','at point b'],['normal','full brightness','fully lit','maximum brightness','brightest','most bright']]]],
    ['IP3','when the slider is at B the p.d. (across the bulb) is 1.5 V (accept the supply voltage)', [[['1.5','supply voltage','emf of the cell','all of the voltage','whole of the voltage'],['bulb','across','potential difference','voltage']]]],
    ['IP4','the brightness of the bulb will increase as the slider moves towards B', [[['bright'],['increase','brighter','more bright']]]],
    ['IP5','the p.d. / current in the bulb increases as the slider is moved towards B', [[['p.d','potential difference','voltage','current'],['bulb','lamp','filament'],['increase','rises','goes up','larger','greater','bigger','higher']]]],
    ['IP6','resistance to the right of the slider decreases, or resistance of the section of the potentiometer in series with the bulb decreases, or the bulb lights just before B (accept resistance to the left of the slider increases)', [[['resistance'],['right of','in series','between the slider and b','slider and b'],['decrease','smaller','less','reduce','falls']],[['resistance'],['left of','in parallel','between a and the slider','a and the slider'],['increase','larger','bigger','greater']],[['just before b','close to b','near b','only near']]]]
  ],
  ex: {
    s: ['When the slider is at A, the bulb is not lit.',
        'As the slider moves towards B, the potential difference across the bulb increases.',
        'The total resistance of the potentiometer changes as the slider moves.',
        'So the bulb gets brighter.',
        'At B, the potential difference across the bulb is 1.5 V.'],
    credit: {IP1:[0], IP5:[1], IP4:[3], IP3:[4]},
    missing: {IP2:'Says the p.d. at B is 1.5 V, but not what that means for the bulb: it is lit normally.', IP6:'Never says why the p.d. across the bulb rises: the resistance in series with it (between the slider and B) decreases.'},
    wrong: {2:'The total resistance of the potentiometer is fixed. Moving the slider changes how it is shared either side of the slider.'},
    rb: 1, r: 1, rwhy: 'Four indicative points allow at most 1 linkage mark (mark scheme table), and the answer is linked, so it gets 1. The wrong statement in sentence 3 earns nothing, but it doesn’t cost a mark. It sits where the reason for the rising p.d. should be.'
  },
  prompts: [['At A','What is the p.d. across the bulb when the slider is at A?'],['Moving to B','Which resistance changes as the slider moves, and what does that do to the p.d. across the bulb and its brightness?'],['At B','What is the p.d. across the bulb at B, and how bright is it?']]
});
