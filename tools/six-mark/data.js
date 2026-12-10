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
 {"id":"a2-9PH0-03-jun-2024_q8~a","ref":"9PH0/03 Jun 2024 Q8(a)","unit":4,"topic":"4.3","cw":"Describe"},
 {"id":"a2-9PH0-03-jun-2019_q8~b","ref":"9PH0/03 Jun 2019 Q8(b)","unit":4,"topic":"4.3","cw":"Discuss"},
 {"id":"a2-9PH0-03-nov-2021_q6~a","ref":"9PH0/03 Nov 2021 Q6(a)","unit":4,"topic":"4.3","cw":"Explain"},
 {"id":"ial-WPH14-oct-2020_q15~b(i)","ref":"WPH14 Oct 2020 Q15(b)(i)","unit":4,"topic":"4.4","cw":"Explain"},
 {"id":"ial-WPH14-jun-2021_q14","ref":"WPH14 Jun 2021 Q14","unit":4,"topic":"4.4","cw":"Explain"},
 {"id":"a2-9PH0-03-jun-2018_q10~c","ref":"9PH0/03 Jun 2018 Q10(c)","unit":4,"topic":"4.4","cw":"Explain"},
 {"id":"a2-9PH0-03-jun-2022_q5","ref":"9PH0/03 Jun 2022 Q5","unit":4,"topic":"4.4","cw":"Explain"},
 {"id":"ial-WPH14-jan-2020_q15~b","ref":"WPH14 Jan 2020 Q15(b)","unit":4,"topic":"4.5","cw":"Discuss"},
 {"id":"ial-WPH14-jan-2021_q15~a","ref":"WPH14 Jan 2021 Q15(a)","unit":4,"topic":"4.5","cw":"Explain"},
 {"id":"ial-WPH14-oct-2021_q13~a","ref":"WPH14 Oct 2021 Q13(a)","unit":4,"topic":"4.5","cw":"Explain"},
 {"id":"a2-9PH0-03-jun-2023_q4","ref":"9PH0/03 Jun 2023 Q4","unit":4,"topic":"4.5","cw":"Describe"},
 {"id":"a2-9PH0-03-jun-2025_q11~b","ref":"9PH0/03 Jun 2025 Q11(b)","unit":4,"topic":"4.5","cw":"Explain"},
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
