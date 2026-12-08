const INDEX = [
 {"id":"ial-WPH15-oct-2020_q17~b","ref":"WPH15 Oct 2020 Q17(b)","unit":5,"topic":"5.3","cw":"Explain"},
 {"id":"a2-9PH0-02-jun-2025_q14","ref":"9PH0/02 Jun 2025 Q14","unit":5,"topic":"5.3","cw":"Explain"},
 {"id":"ial-WPH15-jun-2021_q18~e","ref":"WPH15 Jun 2021 Q18(e)","unit":5,"topic":"5.4","cw":"Explain"},
 {"id":"ial-WPH15-oct-2021_q15","ref":"WPH15 Oct 2021 Q15","unit":5,"topic":"5.4","cw":"Explain"},
 {"id":"a2-9PH0-02-jun-2018_q16~a","ref":"9PH0/02 Jun 2018 Q16(a)","unit":5,"topic":"5.5","cw":"Explain"},
 {"id":"a2-9PH0-02-jun-2019_q13","ref":"9PH0/02 Jun 2019 Q13","unit":5,"topic":"5.5","cw":"Explain"},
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
 title:'Six-Mark Reasoning Trainer – Physics',
 intro:'IAL Physics six-mark questions, built up step by step: decode the question, order the reasoning, write the links, mark an answer, then write your own.',
 group:'Unit', groups:'units', topicWord:'Topic', qWord:'six-mark question',
 homeHead:'Choose a unit', homeNote:'Questions are grouped by IAL unit. Some come from Edexcel A level (9PH0) papers, which use the same style of mark scheme.',
 groupNote:'Choose a topic. Topic numbers follow the IAL specification.',
 none:'Coming soon'
};
const UNITS = [
 {n:1, name:'Mechanics and materials'},
 {n:2, name:'Waves and electricity'},
 {n:4, name:'Further mechanics, fields and particles'},
 {n:5, name:'Thermodynamics, radiation, oscillations and cosmology'}
];
const TOPICS = {'5.3':'Thermodynamics','5.4':'Nuclear decay','5.5':'Oscillations','5.6':'Astrophysics and cosmology'};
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
