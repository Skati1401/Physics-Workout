/* Escape-room engine (Physics Workout, TODO 12c, 12 Dec 2026; case rooms added 21 Dec 2026, TODO 12l; rounds rooms 23 Dec 2026, TODO 12v and 12ab).
   One engine for every HTML escape room: a room is window.ROOM (made by build_room.py from the
   room's source on Alex's PC) plus its pictures. The room page loads engine.css, room.js, then this.
   Locks hold salted SHA-256 hashes only. The clean-up of an answer here must match build_room.py:
     number: the first number once spaces and thousands commas are removed (any other comma is a
             decimal point: 12,34), as floor(x*10^dp + 0.5 + 1e-9)
     code:   digits only        pick: the chosen letters in order
     word:   letters only, in capitals        choice: the chosen option of each set, joined with /
     hash:   first 16 hex of sha256(salt|lockId|canon), lockId = size-player-question-lock
   A lock may also have figs {h, m} (TODO 12di, Alex, 28 Dec 2026): h holds a hash of each right value rounded to fewer
     figures than the lock takes (salt|lockId|f|figures|value in millionths; for a code lock salt|lockId|f|code), and m is
     the message for such an entry. Every other wrong entry gets the lock's own hint, which does not mention figures.
     A case room's step has a list of them, each with p, its part (lockId is then the step's id and -p with the part).
   A room in the first flow can seal its finale (TODO 12dj, Alex, 30 Dec 2026): R.finale is then {sealed}, one entry for each team
     size, {t: the sealed {title, body}, w: its key under the teacher passphrase}, and the lock that seals it has fin: the key
     under each answer it takes, in the order of its hashes. See finale(). Without it R.finale is the plain {title, body}.
   Two more things a lock in the first flow can ask for (TODO 12bu, 31 Dec 2026), both off unless it does:
     lockout: seconds it stays closed after a wrong try (15 at most: Alex, 28 Dec 2026). Kept in the saved progress, so a reload
       doesn't open it. The room's ui has closedFor ({s} counts down) and closedForOne (the last second).
     same: for a lock of a check question that takes more than one answer (50 or 0.5). It holds one value sealed under each
       answer, in the order of its hashes, and the check code uses that value, so it doesn't depend on which answer was typed.
   When a lock in the first flow opens, what is typed or chosen in the other boxes stays (TODO 12bw, 31 Dec 2026). It isn't saved until
     its own Unlock is pressed, so a reload still clears it.
   Six more things a room in the first flow can ask for (TODO 12dd, 2 Jan 2027: Epicentre), each off unless its data has them:
     levels (the room): ['SL', 'HL']. The welcome screen asks for the level, which goes on the report and to the live teacher screen. A card
       may have levels {SL, HL}, a text that follows its body, and a link under it that changes the level; a lock may have hints {SL, HL}.
       The lock's id, hashes and check code are the same at every level.
     after (a lock): the locks of its question that have to be open first, by number. Until then it shows ui.waiting and no box.
     when (a lock): {q, li}. The lock is on the card only if the teacher's passphrase opened lock li of question q.
     figures (a question or a card): several pictures, placed in the text by [[name figure]]; a picture may have phone, a second file for
       a narrow screen.
     map (a question): a picture with circles drawn on it by the page. See "the map" below. A lock's circle is the place its circle goes round.
     figs.sf (a lock): a value that opens the lock once it is rounded to sf significant figures gets the message figs.m (too many figures).
   A hint or a message may hold <sup> and <sub>.
   Progress is saved on the device (localStorage), never sent anywhere. */
(function () {
  'use strict';
  var R = window.ROOM;
  if (!R) return;
  var UI = R.ui || {};
  var KEY = 'pw-escape-' + R.room + '-' + R.version;
  var app = document.getElementById('room-app');
  var strip = document.getElementById('room-strip');
  var QS = R.questions;

  /* ---------- SHA-256 (sync, so it works from a file:// copy too) ---------- */
  var K = [];
  (function () {
    var n = 2, c = 0;
    function frac(x) { return ((x - Math.floor(x)) * 4294967296) | 0; }
    while (c < 64) {
      var p = true;
      for (var f = 2; f * f <= n; f++) if (n % f === 0) { p = false; break; }
      if (p) { K[c++] = frac(Math.pow(n, 1 / 3)); }
      n++;
    }
  })();
  function sha256hex(str) {
    var b = unescape(encodeURIComponent(str)), len = b.length, i, j;
    var words = [];
    for (i = 0; i < len; i++) words[i >> 2] |= b.charCodeAt(i) << (24 - (i % 4) * 8);
    words[len >> 2] |= 0x80 << (24 - (len % 4) * 8);
    words[((len + 8) >> 6 << 4) + 15] = len * 8;
    var H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
    var W = new Array(64);
    function ror(x, n) { return (x >>> n) | (x << (32 - n)); }
    for (i = 0; i < words.length; i += 16) {
      var a = H[0], bb = H[1], c = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7];
      for (j = 0; j < 64; j++) {
        if (j < 16) W[j] = words[i + j] | 0;
        else {
          var s0 = ror(W[j - 15], 7) ^ ror(W[j - 15], 18) ^ (W[j - 15] >>> 3);
          var s1 = ror(W[j - 2], 17) ^ ror(W[j - 2], 19) ^ (W[j - 2] >>> 10);
          W[j] = (W[j - 16] + s0 + W[j - 7] + s1) | 0;
        }
        var t1 = (h + (ror(e, 6) ^ ror(e, 11) ^ ror(e, 25)) + ((e & f) ^ (~e & g)) + K[j] + W[j]) | 0;
        var t2 = ((ror(a, 2) ^ ror(a, 13) ^ ror(a, 22)) + ((a & bb) ^ (a & c) ^ (bb & c))) | 0;
        h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = bb; bb = a; a = (t1 + t2) | 0;
      }
      H[0] = (H[0] + a) | 0; H[1] = (H[1] + bb) | 0; H[2] = (H[2] + c) | 0; H[3] = (H[3] + d) | 0;
      H[4] = (H[4] + e) | 0; H[5] = (H[5] + f) | 0; H[6] = (H[6] + g) | 0; H[7] = (H[7] + h) | 0;
    }
    var out = '';
    for (i = 0; i < 8; i++) out += ('00000000' + (H[i] >>> 0).toString(16)).slice(-8);
    return out;
  }
  function hsh() { return sha256hex(Array.prototype.join.call(arguments, '|')); }

  /* ---------- answers ---------- */
  function numText(s) {   // the first number in an entry, as text, with its sign and every figure typed
    s = String(s).replace(/[−–—]/g, '-').replace(/\s/g, '');   // a dash typed for a minus sign is one
    // a comma straight after a single leading 0 is a decimal comma (0,125), because no grouped number starts that way
    s = s.replace(/(^|[^\d.,])0,(?=\d)/g, function (m, before) { return before + '0.'; });
    // a comma followed by exactly three digits is a thousands comma (1,234.5); any other comma is a decimal point (12,34)
    s = s.replace(/(\d),(?=\d{3}(?!\d))/g, '$1').replace(/,/g, '.');
    var m = s.match(/-?(?:\d+\.?\d*|\.\d+)/);
    return m ? m[0] : null;
  }
  function firstNumber(s) { var m = numText(s); return m === null ? null : parseFloat(m); }
  function sigFigs(s) {   // how many significant figures an entry may have been given to: zeros at the end of a whole number are doubtful
    var d = s.replace(/[-.]/g, '').replace(/^0+/, ''), out = [];
    if (s.indexOf('.') >= 0) return [d.length];
    for (var n = Math.max(1, d.replace(/0+$/, '').length); n <= d.length; n++) out.push(n);
    return out;
  }
  function roundedTooFar(L, id, raw, c) {   // a right value with too few figures, or with too many (L: the lock, for its figs and hashes; c: a code lock's digits, null for a number)
    var F = L.figs;
    if (!F) return false;
    if (F.sf) {
      var x = firstNumber(raw), f = x ? Math.pow(10, F.sf - 1 - Math.floor(Math.log(Math.abs(x)) / Math.LN10 + 1e-9)) : 0;
      if (f && x > 0 && L.hashes.indexOf(hsh(R.salt, id, numCanon(Math.floor(x * f + 0.5 + 1e-9) / f, L.dp)).slice(0, 16)) >= 0) return true;
    }
    if (!F.h) return false;
    function has() { return F.h.indexOf(hsh.apply(null, [R.salt, id, 'f'].concat([].slice.call(arguments))).slice(0, 16)) >= 0; }
    if (c !== null) return has(c);
    var s = numText(raw);
    return s !== null && sigFigs(s).some(function (n) { return has(n, Math.floor(parseFloat(s) * 1e6 + 0.5 + 1e-9)); });
  }
  function lockHint(L, s) { return s.hint === 'f' && L.figs ? L.figs.m : L.hints && L.hints[st.level] || L.hint; }
  function canon(lock, raw) {
    if (lock.kind === 'number') {
      var x = firstNumber(raw);
      return x === null ? null : String(Math.floor(x * Math.pow(10, lock.dp) + 0.5 + 1e-9));
    }
    if (lock.kind === 'code') { var d = String(raw).replace(/\D/g, ''); return d || null; }
    if (lock.kind === 'word') { var w = String(raw).toUpperCase().replace(/[^A-Z]/g, ''); return w || null; }
    return raw;
  }
  function checkCode(size, player, canons) {
    var hex = hsh.apply(null, [R.salt, 'check', size, player].concat(canons));
    var A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', out = '';
    for (var i = 0; i < 6; i++) out += A[parseInt(hex.substr(i * 2, 2), 16) % 32];
    return out;
  }

  /* ---------- saved progress ---------- */
  var st = load();
  function fresh() { return { at: 0, locks: {}, tries: {}, teacher: [] }; }
  function load() {
    try { var s = JSON.parse(localStorage.getItem(KEY)); if (s && s.locks) return s; } catch (e) {}
    return fresh();
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }

  /* ---------- helpers ---------- */
  function t(key, vars) {
    var s = UI[key] || key;
    if (vars) for (var k in vars) s = s.split('{' + k + '}').join(vars[k]);
    return s;
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function el(html) { var d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstChild; }
  function sizeKey() { return String(st.size); }
  function lockId(q, li) { return st.size + '-' + st.player + '-' + q.n + '-' + li; }
  function myCard(q) { return q.players[sizeKey()][st.player - 1]; }
  function onCard(L) { return !L.when || !!(st.locks[lockId(QS[L.when.q - 1], L.when.li)] || {}).teacher; }   // a lock that is there only after a teacher's opening
  function waiting(q, L) {   // does this lock still wait for others of its question?
    return !!L.after && L.after.some(function (i) { return onCard(myCard(q).locks[i]) && !(st.locks[lockId(q, i)] || {}).ok; });
  }
  function qDone(q) {
    var c = myCard(q);
    for (var i = 0; i < c.locks.length; i++) if (onCard(c.locks[i]) && !(st.locks[lockId(q, i)] || {}).ok) return false;
    return true;
  }
  var SVG_LOCK = '<svg class="lock-ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="4.5" y="10.5" width="15" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/></svg>';
  var SVG_OPEN = '<svg class="lock-ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="4.5" y="10.5" width="15" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 7.6-1.7"/></svg>';

  function table(T) {
    var h = '<div class="tbl-wrap"><table class="data">';
    if (T.head) h += '<thead><tr>' + T.head.map(function (c) { return '<th scope="col">' + c + '</th>'; }).join('') + '</tr></thead>';
    h += '<tbody>' + T.rows.map(function (r) {
      return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>';
    }).join('') + '</tbody></table></div>';
    return h;
  }
  /* Source text: blocks split by blank lines, lines by \n; [[name table]] places a table and [[name figure]] a picture;
     a line that is only "Something:" becomes a small sub-head. Room text is trusted (it comes from the source). */
  function rich(text, tables, figs) {
    if (!text) return '';
    return text.split(/\n\n+/).map(function (block) {
      var m = block.trim().match(/^\[\[(\w+) table\]\]$/);
      if (m) return tables && tables[m[1]] ? table(tables[m[1]]) : '';
      m = figs && block.trim().match(/^\[\[([\w-]+) figure\]\]$/);
      if (m) return figure(figs[m[1]]);
      var lines = block.split('\n'), head = '';
      if (/^[A-Z][^.]{0,40}:$/.test(lines[0].trim())) head = '<h4 class="subhead">' + lines.shift() + '</h4>';
      return head + (lines.length ? '<p>' + lines.join('<br>') + '</p>' : '');
    }).join('');
  }
  function figure(F) {
    if (!F) return '';
    var img = '<img src="' + F.src + '" alt="' + esc(F.alt || '') + '" loading="lazy" decoding="async">';
    if (F.phone) img = '<picture><source media="(max-width:640px)" srcset="' + F.phone + '">' + img + '</picture>';
    return '<figure class="datasheet"><figcaption>' + F.caption + '</figcaption>' + img + '</figure>';
  }
  function scene(key) {
    var src = R.art && R.art[key];
    return src ? '<img class="scene" src="' + src + '" alt="" decoding="async">' : '';
  }
  function alarm(text) {
    return text ? '<div class="alarm" role="alert"><span class="alarm-dot" aria-hidden="true"></span><span>' + text + '</span></div>' : '';
  }

  /* ---------- sealed data and packed lists, used by case rooms, rounds rooms and a sealed finale ---------- */
  function hx(a, b) {   // xor of two 32-hex strings
    var o = '';
    for (var i = 0; i < 32; i += 8) o += ('00000000' + ((parseInt(a.substr(i, 8), 16) ^ parseInt(b.substr(i, 8), 16)) >>> 0).toString(16)).slice(-8);
    return o;
  }
  function unseal(key, b64) {
    try {
      var d = atob(b64), out = '', block = '', bi = 0;
      for (var i = 0; i < d.length; i++) {
        if (i % 32 === 0) { block = sha256hex(key + '|' + bi); bi++; }
        out += String.fromCharCode(d.charCodeAt(i) ^ parseInt(block.substr((i % 32) * 2, 2), 16));
      }
      return decodeURIComponent(escape(out));
    } catch (e) { return null; }
  }
  function h16() { return hsh.apply(null, arguments).slice(0, 16); }
  // a packed list (build_room.py, "L.okp"): the secret this canon gives, null if it isn't in the list, '' if it carries none
  function unpack(P, id, tag, keyIn, canon, number) {
    var x = hsh(R.salt, id, tag, keyIn, canon).slice(0, 10), hit = false, i;
    for (i = 0; i < P.h.length; i += 10) if (P.h.substr(i, 10) === x) { hit = true; break; }
    if (!hit) return null;
    var c = number ? String(Math.floor(+canon / 10)) : canon, tg = hsh(R.salt, 't', id, tag, keyIn, c).slice(0, 8), w = P.w || '';
    for (i = 0; i < w.length; i += 40) if (w.substr(i, 8) === tg) return hx(w.substr(i + 8, 32), hsh(R.salt, 'w', id, tag, keyIn, c).slice(0, 32));
    return '';
  }
  function numCanon(x, dp) { return String(Math.floor(x * Math.pow(10, dp) + 0.5 + 1e-9)); }
  function msgHTML(m) { return esc(m).replace(/&lt;(\/?su[bp])&gt;/g, '<$1>'); }   // a hint may hold <sup> or <sub>

  /* ---------- live progress to the teacher screen (TODO 12d, 20 Dec 2026) ----------
   Only when the page was opened with ?lesson=CODE (the teacher's link; remembered on this device for 6 hours)
   and progress-config.js gives a script URL. Each report is a snapshot of this player's own state (group name,
   player number, system, how far, wrong tries; never the student's name and never an answer), so a lost report
   costs nothing: the next one carries the same facts. Sent fire-and-forget; the room never waits for it. */
  var PURL = window.PW_PROGRESS_URL || '';
  var LKEY = 'pw-lesson';
  function lessonCode() {
    var m = location.search.match(/[?&]lesson=([A-Za-z0-9]{3,12})/);
    if (m) {
      if (m[1].toLowerCase() === 'off') { try { localStorage.removeItem(LKEY); } catch (e) {} return ''; }
      try { localStorage.setItem(LKEY, JSON.stringify({ c: m[1].toUpperCase(), t: Date.now() })); } catch (e) {}
      return m[1].toUpperCase();
    }
    try { var s = JSON.parse(localStorage.getItem(LKEY)); if (s && s.c && Date.now() - s.t < 6 * 3600e3) return s.c; } catch (e) {}
    return '';
  }
  var LESSON = PURL ? lessonCode() : '';
  function report(ev) {
    if (!LESSON || !st.player) return;
    var body = JSON.stringify({
      lesson: LESSON, room: R.room, ev: ev, team: st.team, size: st.size, player: st.player,
      system: ((R.systems[sizeKey()] || [])[st.player - 1] || '') + (R.levels && st.level ? ' ' + st.level : ''), at: st.at,
      done: QS.filter(qDone).map(function (q) { return q.n; }), tries: st.tries, teacher: st.teacher,
      started: st.started || 0, finished: st.finished || 0
    });
    try { fetch(PURL, { method: 'POST', mode: 'no-cors', keepalive: true, headers: { 'Content-Type': 'text/plain' }, body: body }).catch(function () {}); } catch (e) {}
  }
  if (R.kind === 'case') { caseRoom(); return; }   // a case room (whodunnit) has its own flow, at the end of this file
  if (R.kind === 'rounds') { roundsRoom(); return; }   // a rounds room (investigation chain) too
  if (LESSON) setInterval(function () { if (!document.hidden) report('beat'); }, 30000);

  /* ---------- progress strip ---------- */
  function renderStrip() {
    if (!st.player) { strip.hidden = true; return; }
    strip.hidden = false;
    var cur = st.view != null ? st.view : st.at;
    strip.innerHTML = QS.map(function (q, i) {
      var done = qDone(q), state = done ? 'done' : (i === st.at ? 'now' : 'locked');
      var label = t('question', { n: q.n }) + ': ' + q.title.replace(/^\d+\)\s*/, '');
      return '<li><button type="button" class="step ' + state + (i === cur ? ' is-current' : '') + '" data-step="' + i + '"' +
        (done || i === st.at ? '' : ' disabled') + ' aria-label="' + esc(label) + (done ? ' (unlocked)' : '') + '"' +
        (i === cur ? ' aria-current="step"' : '') + '><span class="step-n">' + q.n + '</span></button></li>';
    }).join('') + '<li><button type="button" class="step step-report ' + (st.at >= QS.length ? 'done' : 'locked') +
      (cur >= QS.length ? ' is-current' : '') + '" data-step="' + QS.length + '"' + (st.at >= QS.length ? '' : ' disabled') +
      '><span class="step-n">' + esc(t('report')) + '</span></button></li>';
  }
  strip.addEventListener('click', function (e) {
    var b = e.target.closest('[data-step]');
    if (!b || b.disabled) return;
    var i = +b.dataset.step;
    st.view = i === st.at ? null : i;
    save(); render(true);
  });

  /* ---------- link to the teacher screen, on every room's welcome screen (Alex, 21 Dec 2026) ----------
     The room's teacher passphrase opens teacher.html. Only shown when the live screen is switched on. */
  function screenLink() {
    if (!PURL) return;
    var d = document.createElement('details');
    d.className = 'teacher'; d.id = 'screen-link';
    d.innerHTML = '<summary>' + esc(t('teacherLink')) + '</summary><div class="teacher-row"><label for="sp">' + esc(t('teacherPrompt')) + '</label>' +
      '<input id="sp" type="password" autocomplete="off"><button type="button" class="btn btn-small">Teacher screen</button></div><p class="lock-msg" aria-live="polite"></p>';
    app.querySelector('.welcome').appendChild(d);
    var inp = d.querySelector('input'), msg = d.querySelector('.lock-msg');
    var go = function () {
      if (hsh(R.salt, 'teacher', inp.value.trim().toLowerCase()).slice(0, 16) !== R.teacherHash) {
        msg.className = 'lock-msg bad'; msg.textContent = t('teacherWrong'); inp.select(); return;
      }
      location.href = '../teacher.html';
    };
    d.querySelector('button').addEventListener('click', go);
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); go(); } });
  }

  /* ---------- welcome ---------- */
  function renderWelcome() {
    var size = st.pickSize || R.teamSizes[0];
    var W = R.welcome[String(size)];
    var sizes = R.teamSizes.map(function (n) {
      return '<label class="seg-opt"><input type="radio" name="size" value="' + n + '"' + (n === size ? ' checked' : '') + '><span>' + esc(t('sizeOption', { n: n })) + '</span></label>';
    }).join('');
    var players = R.systems[String(size)].map(function (sys, i) {
      return '<label class="pick-player"><input type="radio" name="player" value="' + (i + 1) + '"><span>' + t('playerOption', { p: i + 1, system: sys }) + '</span></label>';
    }).join('');
    var levels = !R.levels ? '' : '<fieldset class="field"><legend>' + esc(t('level')) + '</legend><div class="seg">' + R.levels.map(function (v) {
      return '<label class="seg-opt"><input type="radio" name="level" value="' + v + '"' + (v === st.draftLevel ? ' checked' : '') + '><span>' + esc(t('level' + v)) + '</span></label>';
    }).join('') + '</div></fieldset>';
    app.innerHTML =
      '<section class="screen welcome">' + alarm(W.alarm) +
      '<div class="cols"><div class="briefing">' + scene('welcome') + rich(W.text) +
      '<ul class="notes">' + W.notes.map(function (n) { return '<li>' + n + '</li>'; }).join('') + '</ul></div>' +
      '<form class="console signin" novalidate>' +
      '<label class="field"><span>' + esc(t('teamName')) + '</span><input name="team" autocomplete="off" maxlength="40" value="' + esc(st.draftTeam || '') + '"></label>' +
      '<label class="field"><span>' + esc(t('yourName')) + '</span><input name="name" autocomplete="off" maxlength="40" value="' + esc(st.draftName || '') + '"></label>' +
      '<fieldset class="field"><legend>' + esc(t('teamSize')) + '</legend><div class="seg">' + sizes + '</div></fieldset>' + levels +
      '<fieldset class="field"><legend>' + esc(t('player')) + '</legend><div class="players">' + players + '</div></fieldset>' +
      '<p class="form-msg" aria-live="polite"></p>' +
      '<button type="submit" class="btn btn-go">' + esc(t('start')) + '</button></form></div></section>';
    var form = app.querySelector('form');
    screenLink();
    form.addEventListener('change', function (e) {
      if (e.target.name === 'size') {
        st.pickSize = +e.target.value; st.draftTeam = form.team.value; st.draftName = form.name.value;
        if (R.levels) st.draftLevel = (form.querySelector('input[name=level]:checked') || {}).value;
        renderWelcome();
        var r = app.querySelector('input[name=size]:checked'); if (r) r.focus();
      }
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var msg = form.querySelector('.form-msg'), team = form.team.value.trim(), name = form.name.value.trim();
      var p = form.querySelector('input[name=player]:checked'), lv = R.levels && form.querySelector('input[name=level]:checked');
      var bad = !team ? ['team', 'needTeam'] : !name ? ['name', 'needName'] : R.levels && !lv ? ['level', 'needLevel'] : !p ? [null, 'needPlayer'] : null;
      if (bad) {
        msg.textContent = t(bad[1]);
        (bad[0] === 'level' ? form.querySelector('input[name=level]') : bad[0] ? form[bad[0]] : form.querySelector('input[name=player]')).focus();
        return;
      }
      st = fresh();
      st.team = team; st.name = name; st.size = size; st.player = +p.value; st.started = Date.now();
      if (lv) st.level = lv.value;
      save(); render(true); report('start');
    });
  }

  /* ---------- a question ---------- */
  function lockHTML(q, L, li) {
    var id = lockId(q, li), s = st.locks[id] || {}, done = !!s.ok, dom = 'lk-' + q.n + '-' + li;
    var input;
    if (!onCard(L)) return '';
    if (!done && waiting(q, L)) return '<div class="lock is-waiting" data-li="' + li + '"><div class="lock-head">' + SVG_LOCK + '<span class="lock-prompt">' + L.prompt + '</span></div><p class="step-wait">' + esc(t('waiting')) + '</p></div>';
    if (L.kind === 'pick') {
      input = '<div class="pickers">';
      for (var j = 0; j < L.count; j++) {
        input += '<fieldset class="picker"><legend>' + esc(t('pickerLabel', { j: j + 1 })) + '</legend><div class="seg">' +
          L.options.map(function (o) {
            var on = s.entry && s.entry[j] === o;
            return '<label class="seg-opt"><input type="radio" name="' + dom + '-' + j + '" value="' + o + '"' + (on ? ' checked' : '') + (done ? ' disabled' : '') + '><span>' + o + '</span></label>';
          }).join('') + '</div></fieldset>';
      }
      input += '</div>';
    } else if (L.kind === 'choice') {   // one row of options per set, each set with its own label (blank for none)
      input = '<div class="pickers choices">' + L.sets.map(function (S, j) {
        return '<fieldset class="picker">' + (S.label ? '<legend>' + esc(S.label) + '</legend>' : '') + '<div class="seg">' + S.options.map(function (o) {
          return '<label class="seg-opt"><input type="radio" name="' + dom + '-' + j + '" value="' + esc(o) + '"' + (s.entry && s.entry[j] === o ? ' checked' : '') + (done ? ' disabled' : '') + '><span>' + esc(o) + '</span></label>';
        }).join('') + '</div></fieldset>';
      }).join('') + '</div>';
    } else {
      // 'signed': an answer on this card can be negative, and an iPhone's number pad has no minus sign
      input = '<input id="' + dom + '" class="answer" type="text" ' + (L.kind === 'word' ? 'autocapitalize="characters" maxlength="20"' : 'inputmode="' + (L.signed ? 'text' : 'decimal') + '"') + ' autocomplete="off" spellcheck="false" value="' + esc(s.entry || '') + '"' + (done ? ' disabled' : '') + '>';
    }
    return '<div class="lock' + (done ? ' is-open' : '') + '" data-li="' + li + '">' +
      '<div class="lock-head">' + (done ? SVG_OPEN : SVG_LOCK) + '<label class="lock-prompt"' + (L.kind === 'pick' || L.kind === 'choice' ? '' : ' for="' + dom + '"') + '>' + L.prompt + '</label></div>' +
      '<div class="lock-row">' + input + (done ? '' : '<button type="button" class="btn btn-unlock" data-unlock="' + li + '">' + esc(t('unlock')) + '</button>') + '</div>' +
      '<p class="lock-msg' + (done ? ' ok' : (s.hint ? ' bad' : '')) + '" aria-live="polite">' +
      (done ? esc(s.teacher ? t('openedByTeacher') : t('unlocked')) : (s.hint ? msgHTML(lockHint(L, s)) : '')) + '</p>' +
      (L.lockout && !done ? '<p class="lock-wait" hidden></p>' : '') + '</div>';
  }

  /* a lock that closes for some seconds after a wrong try (L.lockout) */
  var waits = [];   // [lock, its id, its box] for each such lock on the screen
  function closedLeft(L, s) {   // seconds left; a clock put back can't keep a lock closed for longer than its wait
    var n = s.until ? Math.ceil((s.until - Date.now()) / 1000) : 0;
    return n > 0 && n < L.lockout + 5 ? Math.min(n, L.lockout) : 0;   // the device's clock may step back a little
  }
  function showWaits() {
    waits.forEach(function (w) {
      var n = closedLeft(w[0], st.locks[w[1]] || {}), b = w[2].querySelector('[data-unlock]'), p = w[2].querySelector('.lock-wait');
      if (!b) return;
      if (n) b.setAttribute('aria-disabled', 'true'); else b.removeAttribute('aria-disabled');   // not 'disabled', which would drop the focus
      p.hidden = !n;
      p.textContent = n ? t(n === 1 && UI.closedForOne ? 'closedForOne' : 'closedFor', { s: n }) : '';
    });
  }
  if (QS.some(function (q) { return Object.keys(q.players).some(function (z) { return q.players[z].some(function (c) { return c.locks.some(function (L) { return L.lockout; }); }); }); })) setInterval(showWaits, 250);

  function renderQuestion(i) {
    var q = QS[i], card = myCard(q), size = sizeKey(), review = i !== st.at, done = qDone(q);
    var resume = st.resumed && !review ? '<div class="resume"><span>' + esc(t('resume', { q: q.n })) + '</span></div>' : '';
    st.resumed = false;
    var next = '';
    if (review) next = '<button type="button" class="btn btn-go" data-back>' + esc(t('backTo', { n: QS[Math.min(st.at, QS.length - 1)].n })) + '</button>';
    else if (done) next = '<button type="button" class="btn btn-go" data-next>' + esc(i === QS.length - 1 ? t('finish') : t('next')) + '</button>';
    app.innerHTML =
      '<section class="screen question" aria-labelledby="q-title">' + resume +
      alarm(q.alarm && q.alarm[size]) +
      '<h2 id="q-title" class="q-title" tabindex="-1">' + q.title + '</h2>' +
      (review ? '<p class="viewing">' + esc(t('viewing')) + '</p>' : '') +
      '<div class="cols"><div class="briefing">' + scene('q' + q.n) + rich(q.intro[size], q.tables, q.figures) + figure(q.figure) + mapHTML(q.map) + '</div>' +
      '<div class="console"><h3 class="console-head">' + esc(t('yourStation')) + '</h3>' +
      '<div class="station">' + rich(card.body, card.tables, card.figures) + (card.levels ? rich(card.levels[st.level || R.levels[0]], card.tables, card.figures) : '') + figure(card.figure) + '</div>' +
      (card.levels ? '<p class="level-row"><button type="button" class="link-btn" data-level="' + otherLevel() + '">' + esc(t('changeLevel', { level: otherLevel() })) + '</button></p>' : '') +
      card.locks.map(function (L, li) { return lockHTML(q, L, li); }).join('') +
      '<div class="next-row">' + next + '</div></div></div>' +
      (review || done ? '' : teacherHTML()) + '</section>';
    wireQuestion(q, i);
  }

  function otherLevel() { return R.levels[(R.levels.indexOf(st.level) + 1 || 1) % R.levels.length]; }

  /* ---------- the map (TODO 12dd) ----------
     q.map: fig (the picture), size [w, h] (the picture's own units), box [x, y, w, h] (the grid on it, in the same units), km [w, h], cols and
     rows (the squares' names; row 1 is at the bottom), places [{n, x, y}] in km from the bottom left corner. Each lock with circle: k draws a
     circle round place k once it is open, with the radius typed; card.own {at, q, li} does the same from a lock of an earlier question. A lock
     opened by the teacher has no typed value, so it draws none. A choice lock with tap: true has two sets, column and row, and a tap fills both. */
  function mapHTML(M) {
    if (!M) return '';
    return '<figure class="datasheet map"><figcaption>' + M.fig.caption + '</figcaption><div class="map-pic"><img src="' + M.fig.src + '" alt="' + esc(M.fig.alt || '') + '" decoding="async">' +
      '<svg viewBox="0 0 ' + M.size.join(' ') + '" role="img"></svg></div><p class="map-tip" hidden>' + esc(t('mapTip')) + '</p></figure>';
  }
  function drawMap(q) {
    var M = q.map, card = myCard(q), svg = app.querySelector('.map-pic svg'), B = M.box, k = B[2] / M.km[0], said = [], at = -1;
    var out = '<defs><clipPath id="map-clip"><rect x="' + B[0] + '" y="' + B[1] + '" width="' + B[2] + '" height="' + B[3] + '"/></clipPath></defs>';
    card.locks.forEach(function (L, li) { if (L.tap) at = li; });
    var box = app.querySelector('.lock[data-li="' + at + '"]'), on = [0, 1].map(function (j) {
      var e = box && box.querySelector('input[name="lk-' + q.n + '-' + at + '-' + j + '"]:checked');
      return e ? card.locks[at].sets[j].options.indexOf(e.value) : -1;
    });
    if (on[0] >= 0 && on[1] >= 0) out += '<rect class="map-sq" x="' + (B[0] + on[0] * B[2] / M.cols.length) + '" y="' + (B[1] + B[3] - (on[1] + 1) * B[3] / M.rows) + '" width="' + B[2] / M.cols.length + '" height="' + B[3] / M.rows + '"/>';
    function circle(n, id) {
      var s = st.locks[id] || {}, r = s.ok && !s.teacher ? firstNumber(s.entry) : null, P = M.places[n];
      if (!r) return;
      var c = ' cx="' + (B[0] + P.x * k).toFixed(2) + '" cy="' + (B[1] + B[3] - P.y * k).toFixed(2) + '" r="' + (r * k).toFixed(2) + '"/>';
      out += '<g clip-path="url(#map-clip)"><circle class="map-halo"' + c + '<circle class="map-c map-c' + n + '" data-km="' + r + '"' + c + '</g>';
      said.push(t('mapCircle', { name: P.n, r: r }));
    }
    if (card.own) circle(card.own.at, lockId(QS[card.own.q - 1], card.own.li));
    card.locks.forEach(function (L, li) { if (L.circle != null) circle(L.circle, lockId(q, li)); });
    svg.innerHTML = out; svg.setAttribute('aria-label', said.join(' ') || t('mapNone'));
    var free = !!box && !box.classList.contains('is-open') && !box.classList.contains('is-waiting');
    svg.classList.toggle('can-tap', free); app.querySelector('.map-tip').hidden = !free;
  }
  function wireMap(q) {
    var M = q.map, B = M.box, svg = app.querySelector('.map-pic svg');
    drawMap(q);
    app.querySelectorAll('.lock input[type=radio]').forEach(function (e) { e.addEventListener('change', function () { drawMap(q); }); });
    svg.addEventListener('click', function (e) {
      if (!svg.classList.contains('can-tap')) return;
      var r = svg.getBoundingClientRect(), x = ((e.clientX - r.left) / r.width * M.size[0] - B[0]) / B[2], y = ((e.clientY - r.top) / r.height * M.size[1] - B[1]) / B[3];
      if (x < 0 || y < 0 || x >= 1 || y >= 1) return;
      var li = myCard(q).locks.map(function (L) { return !!L.tap; }).indexOf(true);
      [Math.floor(x * M.cols.length), M.rows - 1 - Math.floor(y * M.rows)].forEach(function (n, j) { app.querySelectorAll('input[name="lk-' + q.n + '-' + li + '-' + j + '"]')[n].checked = true; });
      drawMap(q);
    });
  }

  function teacherHTML() {
    return '<details class="teacher"><summary>' + esc(t('teacherLink')) + '</summary>' +
      '<div class="teacher-row"><label for="tp">' + esc(t('teacherPrompt')) + '</label>' +
      '<input id="tp" type="password" autocomplete="off"><button type="button" class="btn btn-small" data-teacher>' + esc(t('teacherOpen')) + '</button></div>' +
      '<p class="lock-msg" aria-live="polite"></p></details>';
  }

  function wireQuestion(q, i) {
    var card = myCard(q);
    waits = [];
    app.querySelectorAll('[data-unlock]').forEach(function (b) {
      var li = +b.dataset.unlock, box = b.closest('.lock');
      if (card.locks[li].lockout) waits.push([card.locks[li], lockId(q, li), box]);
      b.addEventListener('click', function () { tryLock(q, card.locks[li], li, box); });
      var inp = box.querySelector('input.answer');
      if (inp) inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); tryLock(q, card.locks[li], li, box); } });
    });
    showWaits();
    if (q.map) wireMap(q);
    var lb = app.querySelector('[data-level]');
    if (lb) lb.addEventListener('click', function () {
      st.level = lb.dataset.level; save();
      keepTyped(-1, function () { render(false); }); report('level');
      app.querySelector('[data-level]').focus();
    });
    var nx = app.querySelector('[data-next]');
    if (nx) nx.addEventListener('click', function () {
      st.at = i + 1; st.view = null;
      if (st.at >= QS.length && !st.finished) st.finished = Date.now();
      save(); render(true); report(st.finished && st.at >= QS.length ? 'finish' : 'next');
    });
    var bk = app.querySelector('[data-back]');
    if (bk) bk.addEventListener('click', function () { st.view = null; save(); render(true); });
    var tb = app.querySelector('[data-teacher]');
    if (tb) {
      var tp = app.querySelector('#tp');
      var go = function () {
        var msg = tb.parentNode.nextElementSibling;
        if (hsh(R.salt, 'teacher', tp.value.trim().toLowerCase()).slice(0, 16) !== R.teacherHash) {
          msg.className = 'lock-msg bad'; msg.textContent = t('teacherWrong'); tp.select(); return;
        }
        card.locks.forEach(function (L, li) {
          var id = lockId(q, li);
          if ((st.locks[id] || {}).ok || !onCard(L)) return;
          st.locks[id] = { ok: true, teacher: true, canon: 'T' };
          if (L.fin) st.locks[id].pad = hsh(R.salt, 'finale', 'teacher', st.size, tp.value.trim().toLowerCase()).slice(0, 32);   // opens the sealed finale, after a reload too
        });
        if (st.teacher.indexOf(q.n) < 0) st.teacher.push(q.n);
        save(); render(false); report('teacher');
        var n = app.querySelector('[data-next]'); if (n) n.focus();
      };
      tb.addEventListener('click', go);
      tp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); go(); } });
    }
  }

  function keepTyped(li, redraw) {   // what is typed or chosen but not checked yet in the boxes other than li, kept while the screen is drawn again
    var typed = [];
    app.querySelectorAll('.lock:not(.is-open)').forEach(function (b) {
      if (+b.dataset.li !== li) b.querySelectorAll('input').forEach(function (e, k) { typed.push([b.dataset.li, k, e.value, e.checked]); });
    });
    redraw();
    typed.forEach(function (x) {
      var e = app.querySelectorAll('.lock[data-li="' + x[0] + '"] input')[x[1]];
      if (!e || e.disabled) return;
      if (e.type === 'radio') e.checked = x[3]; else e.value = x[2];
    });
    if (app.querySelector('.map-pic')) drawMap(QS[st.view != null ? st.view : st.at]);
  }
  function tryLock(q, L, li, box) {
    var id = lockId(q, li), msg = box.querySelector('.lock-msg'), raw, c;
    var many = L.kind === 'pick' || L.kind === 'choice', picked;
    if (L.lockout && closedLeft(L, st.locks[id] || {})) return;   // still closed after a wrong try
    if (many) {
      raw = [];
      for (var j = 0; j < (L.sets ? L.sets.length : L.count); j++) {
        var r = box.querySelector('input[name="lk-' + q.n + '-' + li + '-' + j + '"]:checked');
        if (!r) { msg.className = 'lock-msg'; msg.textContent = t('pickAll'); return; }
        raw.push(r.value);
      }
      picked = L.kind === 'choice' ? raw : raw.join('');
      raw = raw.join(L.kind === 'choice' ? '/' : '');
    } else {
      raw = box.querySelector('input.answer').value;
    }
    c = String(raw).trim() ? canon(L, raw) : null;
    if (c === null) { msg.className = 'lock-msg'; msg.textContent = t('empty'); return; }
    var s = st.locks[id] || {};
    s.entry = many ? picked : raw.trim();
    if (L.hashes.indexOf(hsh(R.salt, id, c).slice(0, 16)) >= 0) {
      s.ok = true; s.canon = c; delete s.hint; delete s.until;
      st.locks[id] = s; save();
      keepTyped(li, function () { render(false); report('ok'); });
      var next = app.querySelector('.lock:not(.is-open) input:not([disabled]), [data-next]');
      var open = app.querySelector('.lock[data-li="' + li + '"]');
      if (open) open.classList.add('just-opened');
      if (next) next.focus();
    } else {
      s.hint = roundedTooFar(L, id, raw, L.kind === 'number' ? null : c) ? 'f' : true; st.locks[id] = s;
      if (L.lockout) s.until = Date.now() + L.lockout * 1000;
      st.tries[q.n] = (st.tries[q.n] || 0) + 1; save(); report('wrong');
      msg.className = 'lock-msg bad'; msg.innerHTML = msgHTML(lockHint(L, s));
      box.classList.remove('wrong'); void box.offsetWidth; box.classList.add('wrong');
      showWaits();
    }
  }

  /* ---------- the report ---------- */
  function duration(ms) {
    var s = Math.max(0, Math.round(ms / 1000)), h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60);
    return h ? t('hours', { h: h, m: ('0' + m).slice(-2) }) : t('minutes', { m: m, s: s % 60 });
  }
  function when(ms) {
    var d = new Date(ms), M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return d.getDate() + ' ' + M[d.getMonth()] + ' ' + d.getFullYear() + ', ' + ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2);
  }
  function finale() {   // {title, body}; a sealed one is null until its lock is open on this device
    var F = R.finale, X = F.sealed && F.sealed[sizeKey()], out = null;
    if (!F.sealed) return F;
    QS.forEach(function (q) {
      myCard(q).locks.forEach(function (L, li) {
        var id = lockId(q, li), s = st.locks[id] || {};
        if (!L.fin || !s.ok) return;
        try {
          out = JSON.parse(unseal(s.teacher ? hx(X.w, s.pad) : hx(L.fin[L.hashes.indexOf(h16(R.salt, id, s.canon))], hsh(R.salt, 'finale', id, s.canon).slice(0, 32)), X.t));
        } catch (e) {}   // saved progress that doesn't hold a right answer opens nothing
      });
    });
    return out;
  }
  function codePart(L, id) {   // what this lock gives the check code: the answer, or the one value behind all its answers (L.same)
    var s = st.locks[id] || {}, i = L.same && s.ok && !s.teacher ? L.hashes.indexOf(h16(R.salt, id, s.canon)) : -1;
    return i < 0 ? s.canon || 'T' : hx(L.same[i], hsh(R.salt, 'same', id, s.canon).slice(0, 32));
  }
  function renderReport() {
    var canons = [], F = finale() || { title: t('reportTitle'), body: '' };
    (R.checkQuestions || []).forEach(function (n) {
      var q = QS[n - 1];
      myCard(q).locks.forEach(function (L, li) { canons.push(codePart(L, lockId(q, li))); });
    });
    var code = checkCode(st.size, st.player, canons);
    var tries = QS.map(function (q) { return '<span class="try"><b>Q' + q.n + '</b> ' + (st.tries[q.n] || 0) + '</span>'; }).join('');
    var teach = st.teacher.length ? st.teacher.slice().sort().map(function (n) { return 'Q' + n; }).join(', ') : t('none');
    var row = function (k, v, cls) { return '<tr' + (cls ? ' class="' + cls + '"' : '') + '><th scope="row">' + esc(t(k)) + '</th><td>' + v + '</td></tr>'; };
    app.innerHTML =
      '<section class="screen report" aria-labelledby="q-title">' +
      '<h2 id="q-title" class="q-title" tabindex="-1">' + esc(F.title) + '</h2>' +
      '<div class="cols"><div class="briefing finale">' + scene('finale') + rich(F.body) + '</div>' +
      '<div class="console"><h3 class="console-head">' + esc(t('reportTitle')) + '</h3><p class="report-show">' + esc(t('reportShow')) + '</p>' +
      '<table class="report-table">' +
      row('reportTeam', esc(st.team)) +
      row('reportPlayer', esc(st.name) + ' &middot; ' + t('playerOption', { p: st.player, system: R.systems[sizeKey()][st.player - 1] })) +
      row('reportSize', esc(t('sizeOption', { n: st.size }))) +
      (R.levels ? row('reportLevel', esc(st.level || R.levels[0])) : '') +
      row('reportTime', esc(duration((st.finished || Date.now()) - st.started))) +
      (st.finished && UI.reportFinished ? row('reportFinished', esc(when(st.finished))) : '') +
      row('reportTries', '<span class="tries">' + tries + '</span>') +
      row('reportTeacher', esc(teach), st.teacher.length ? 'flag' : '') +
      row('reportCode', '<span class="check-code">' + code + '</span>') +
      '</table></div></div></section>';
  }

  /* ---------- page ---------- */
  function render(focus) {
    renderStrip();
    if (!st.player) renderWelcome();
    else {
      var i = st.view != null ? st.view : st.at;
      if (i >= QS.length) renderReport(); else renderQuestion(i);
    }
    var tools = document.getElementById('room-tools');
    tools.hidden = !st.player;
    if (focus) {
      var h = app.querySelector('.q-title');
      if (h) h.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
  }

  (function wireRestart() {
    var tools = document.getElementById('room-tools');
    tools.innerHTML = (LESSON ? '<span class="lesson-tag" title="This game is reporting to your teacher\'s screen">Lesson ' + esc(LESSON) + '</span>' : '') +
      '<button type="button" class="btn btn-small btn-ghost" data-restart>' + esc(t('restart')) + '</button>' +
      '<div class="confirm" hidden><p>' + esc(t('restartConfirm')) + '</p><button type="button" class="btn btn-small btn-danger" data-yes>' + esc(t('confirmRestart')) +
      '</button><button type="button" class="btn btn-small btn-ghost" data-no>' + esc(t('cancel')) + '</button></div>';
    var box = tools.querySelector('.confirm'), rb = tools.querySelector('[data-restart]');
    rb.addEventListener('click', function () { box.hidden = false; rb.hidden = true; tools.querySelector('[data-no]').focus(); });
    tools.querySelector('[data-no]').addEventListener('click', function () { box.hidden = true; rb.hidden = false; rb.focus(); });
    tools.querySelector('[data-yes]').addEventListener('click', function () {
      box.hidden = true; rb.hidden = false;
      try { localStorage.removeItem(KEY); } catch (e) {}
      st = fresh(); render(true);
      var f = app.querySelector('input[name=team]'); if (f) f.focus();
    });
  })();

  if (st.player && st.at < QS.length && st.at + Object.keys(st.locks).length > 0) st.resumed = true;
  st.view = null;
  render(false);
  report('resume');
  window.__room = { state: function () { return st; }, sha256hex: sha256hex };

  /* ================= case rooms (TODO 12l, 21 Dec 2026): the Tea Room Cold Case and later whodunnits =================
   A case room (R.kind === 'case') has case letters, a case board of suspects, one evidence card per expert (a group
   of 3 has one player holding two cards), then the team's case: team code, accusation, case report, explanation,
   bonus. Each step is one lock of one or more parts (number boxes, picks, ticks), and opens only when every part
   is right. build_room.py makes the room and must match this exactly:
     part canon: number floor(x*10^dp+0.5+1e-9) · pick the key · picks keys joined ',' · ticks the suspect keys
                 sorted, joined '+' · text letters and digits in capitals;   lock canon: parts joined '|'
     keyIn: '' or the key K of the earlier lock the step names (step.key), so a tick can't be tried offline alone
     accepted: first 16 hex of sha256(salt|id|keyIn|canon); with a key, [hash, K xor sha256(salt|w|id|keyIn|canon)]
     sealed text: base64(UTF-8 xor sha256(key|0) sha256(key|1) ...)
   A wrong try at a step with a lockout closes it for that many seconds and is counted. Progress stays on the device. */
  function caseRoom() {
    var CKEY = 'pw-escape-' + R.room + '-' + R.version;
    var S = (function () {
      try { var s = JSON.parse(localStorage.getItem(CKEY)); if (s && s.locks && s.keys) return s; } catch (e) {}
      return cfresh();
    })();
    function cfresh() { return { screen: 'welcome', locks: {}, keys: {}, tries: {}, cross: {}, teacher: [] }; }
    function csave() { try { localStorage.setItem(CKEY, JSON.stringify(S)); } catch (e) {} }
    var NAMES = {}; R.suspects.forEach(function (s) { NAMES[s.key] = s.name; });
    var resumed = !!(S.player && Object.keys(S.locks).length);

    /* ---- where things are ---- */
    /* A room can have more than one level (R.levels: the Tea Room's IGCSE, IAL and IB layer, TODO 12p). The first level
       is the room itself; the others have their own cards and finale in byCase[case].levels. A level marked draft shows
       only in reviewer mode (open the page once with ?reviewer), and with one level to show there is no Course field. */
    var REVIEWER = (function () {
      var m = /[?&]reviewer(?:=([^&]*))?/.exec(location.search);
      try {
        if (m) { if (m[1] === 'off') localStorage.removeItem('pw-reviewer'); else localStorage.setItem('pw-reviewer', '1'); }
        return m ? m[1] !== 'off' : localStorage.getItem('pw-reviewer') === '1';
      } catch (e) { return !!m && m[1] !== 'off'; }
    })();
    var LEVELS = (R.levels || []).filter(function (l) { return !l.draft || REVIEWER; });
    function level() { return S.level || (R.levels ? R.levels[0].key : ''); }
    function levelInfo() { return (R.levels || []).filter(function (l) { return l.key === level(); })[0]; }
    function showLevel() { return !!R.levels && (LEVELS.length > 1 || level() !== R.levels[0].key); }
    function CASE() { return R.byCase[S.caseLetter]; }
    function LAYER() { return R.levels && level() !== R.levels[0].key ? CASE().levels[level()] : CASE(); }
    // a player's device shows one or two cards ("views"); a view lists its steps by lock id, numbered 1, 2, ... on screen
    function views() { return LAYER().views[String(S.size)][S.player - 1]; }
    function view(key) { return views().filter(function (v) { return v.key === key; })[0]; }
    function vsteps(v) { return v.steps.map(function (id) { return CASE().locks[id]; }); }
    function fin() { var F = LAYER().finale; return typeof F === 'string' ? CASE().finales[F] : F; }
    function accuseStep() { return fin().steps.filter(function (s) { return s.parts[0].kind === 'accuse'; })[0]; }
    function bonuses() { return fin().steps.filter(function (s) { return s.optional; }); }
    function ls(id) { return S.locks[id] || {}; }
    function isOpen(id) { return !!ls(id).ok; }
    function cardDone(v) { return v.steps.every(isOpen); }
    function allCards() { return views().every(cardDone); }
    function caseDone() { return fin().steps.every(function (s) { return s.optional || isOpen(s.id); }); }
    function stepById(id) {
      var C = CASE(), out = C.locks[id] || null;
      fin().steps.forEach(function (s) { if (s.id === id) out = s; });
      return out;
    }
    function screens() { return ['file'].concat(views().map(function (v) { return v.key; }), ['case', 'report']); }
    function canGo(sc) {
      if (sc === 'file') return true;
      if (/^e\d$/.test(sc)) return !!S.hunch && !!view(sc);
      if (sc === 'case') return !!S.hunch && allCards();
      if (sc === 'report') return !!S.finished;
      return false;
    }

    /* ---- strip ---- */
    function renderStrip() {
      if (!S.player) { strip.hidden = true; return; }
      strip.hidden = false;
      strip.setAttribute('aria-label', 'Case file, evidence, case and report');
      strip.innerHTML = screens().map(function (sc) {
        var label, done, n = '';
        if (sc === 'file') { label = t('stripFile'); done = !!S.hunch; }
        else if (sc === 'case') { label = t('stripCase'); done = caseDone(); }
        else if (sc === 'report') { label = t('report'); done = !!S.finished; }
        else {
          var v = view(sc), k = v.steps.filter(isOpen).length;
          label = v.short; done = k === v.steps.length; n = ' ' + k + '/' + v.steps.length;
        }
        var ok = canGo(sc), cur = S.screen === sc;
        var cls = done && sc !== 'report' ? 'done' : (ok ? 'now' : 'locked');
        return '<li><button type="button" class="step ' + cls + (cur ? ' is-current' : '') + (sc === 'report' ? ' step-report' : '') + '" data-sc="' + sc + '"' +
          (ok ? '' : ' disabled') + (cur ? ' aria-current="step"' : '') + '><span class="step-n">' + esc(label) + (n ? '<small class="step-k">' + n + '</small>' : '') + '</span></button></li>';
      }).join('');
    }
    strip.addEventListener('click', function (e) {
      var b = e.target.closest('[data-sc]');
      if (!b || b.disabled) return;
      go(b.dataset.sc);
    });
    function go(sc) { S.screen = sc; csave(); crender(true); }

    /* ---- text ---- */
    function richC(text, tables, figs) {
      if (!text) return '';
      return text.split(/\n\n+/).map(function (block) {
        var m = block.trim().match(/^\[\[(\w+) (table|figure)\]\]$/);
        if (m) return m[2] === 'table' ? (tables && tables[m[1]] ? table(tables[m[1]]) : '') : (figs && figs[m[1]] ? figure(figs[m[1]]) : '');
        var lines = block.split('\n'), head = '';
        if (/^[A-Z][^.]{0,48}:$/.test(lines[0].trim())) head = '<h4 class="subhead">' + lines.shift() + '</h4>';
        return head + (lines.length ? '<p>' + lines.join('<br>') + '</p>' : '');
      }).join('');
    }
    function portrait(key) { var s = R.art && R.art[key]; return s ? '<img class="portrait" src="' + s + '" alt="" loading="lazy" decoding="async">' : ''; }

    /* ---- welcome ---- */
    function renderWelcome() {
      var size = S.pickSize || R.teamSizes[0];
      var segs = function (name, vals, cur, lab) {
        return '<div class="seg">' + vals.map(function (v) {
          return '<label class="seg-opt"><input type="radio" name="' + name + '" value="' + v + '"' + (String(v) === String(cur) ? ' checked' : '') + '><span>' + esc(lab(v)) + '</span></label>';
        }).join('') + '</div>';
      };
      var course = LEVELS.length > 1 ? '<fieldset class="field"><legend>' + esc(t('course')) + '</legend><div class="seg">' + LEVELS.map(function (l) {
        return '<label class="seg-opt"><input type="radio" name="course" value="' + l.key + '"' + (S.pickLevel === l.key ? ' checked' : '') + '><span>' + esc(l.name) + '</span></label>';
      }).join('') + '</div></fieldset>' : '';
      var players = R.playerNames[String(size)].map(function (nm, i) {
        return '<label class="pick-player"><input type="radio" name="player" value="' + (i + 1) + '"' + (S.pickPlayer === i + 1 ? ' checked' : '') + '><span>' + esc(nm) + '</span></label>';
      }).join('');
      app.innerHTML =
        '<section class="screen welcome"><div class="cols"><div class="briefing">' + scene('welcome') + richC(R.welcome.text) +
        '<ul class="notes">' + R.welcome.notes.map(function (n) { return '<li>' + n + '</li>'; }).join('') + '</ul></div>' +
        '<form class="console signin" novalidate>' +
        '<label class="field"><span>' + esc(t('teamName')) + '</span><input name="team" autocomplete="off" maxlength="40" value="' + esc(S.draftTeam || '') + '"></label>' +
        '<label class="field"><span>' + esc(t('yourName')) + '</span><input name="name" autocomplete="off" maxlength="40" value="' + esc(S.draftName || '') + '"></label>' + course +
        '<fieldset class="field"><legend>' + esc(t('caseLetter')) + '</legend>' + segs('caseLetter', R.cases, S.pickCase || '', function (c) { return t('caseOption', { c: c }); }) + '</fieldset>' +
        '<fieldset class="field"><legend>' + esc(t('teamSize')) + '</legend>' + segs('size', R.teamSizes, size, function (n) { return t('sizeOption', { n: n }); }) + '</fieldset>' +
        '<fieldset class="field"><legend>' + esc(t('player')) + '</legend><div class="players">' + players + '</div></fieldset>' +
        '<p class="form-msg" aria-live="polite"></p>' +
        '<button type="submit" class="btn btn-go">' + esc(t('start')) + '</button></form></div></section>';
      var form = app.querySelector('form');
    screenLink();
      form.addEventListener('change', function (e) {
        S.draftTeam = form.team.value; S.draftName = form.name.value;
        if (e.target.name === 'caseLetter') S.pickCase = e.target.value;
        if (e.target.name === 'course') S.pickLevel = e.target.value;
        if (e.target.name === 'player') S.pickPlayer = +e.target.value;
        if (e.target.name === 'size') {
          S.pickSize = +e.target.value; S.pickPlayer = null;
          renderWelcome();
          var r = app.querySelector('input[name=size]:checked'); if (r) r.focus();
        }
      });
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var msg = form.querySelector('.form-msg'), team = form.team.value.trim(), name = form.name.value.trim();
        var c = form.querySelector('input[name=caseLetter]:checked'), p = form.querySelector('input[name=player]:checked');
        var lv = form.querySelector('input[name=course]:checked');
        var bad = !team ? [form.team, 'needTeam'] : !name ? [form.name, 'needName'] : course && !lv ? [form.querySelector('input[name=course]'), 'needCourse'] : !c ? [form.querySelector('input[name=caseLetter]'), 'needCase'] :
          !p ? [form.querySelector('input[name=player]'), 'needPlayer'] : null;
        if (bad) { msg.textContent = t(bad[1]); bad[0].focus(); return; }
        S = cfresh();
        S.team = team; S.name = name; S.caseLetter = c.value; S.size = size; S.player = +p.value; if (R.levels) S.level = lv ? lv.value : LEVELS[0].key; S.started = Date.now(); S.screen = 'file';
        csave(); crender(true); creport('start');
      });
    }

    /* ---- the case file and the hunch ---- */
    function renderFile() {
      var opts = R.suspects.map(function (s) {
        return '<label class="suspect-pick"><input type="radio" name="hunch" value="' + s.key + '"' + (S.hunch === s.key ? ' checked' : '') + '><span>' + portrait(s.key) + '<b>' + esc(s.name) + '</b></span></label>';
      }).join('');
      app.innerHTML = '<section class="screen question" aria-labelledby="q-title">' + resumeHTML() +
        '<h2 id="q-title" class="q-title" tabindex="-1">' + esc(R.caseFile.title) + '</h2>' +
        '<div class="cols"><div class="briefing">' + richC(R.caseFile.text) + '</div>' +
        '<div class="console"><fieldset class="field hunch"><legend>' + esc(R.caseFile.hunch) + '</legend><div class="suspects">' + opts + '</div></fieldset>' +
        '<p class="form-msg" aria-live="polite"></p><div class="next-row"><button type="button" class="btn btn-go" data-evidence>' + esc(t('toEvidence')) + '</button></div></div></div></section>';
      if (S.hunch) app.querySelectorAll('input[name=hunch]').forEach(function (r) { r.disabled = true; });
      app.querySelector('[data-evidence]').addEventListener('click', function () {
        if (!S.hunch) {
          var r = app.querySelector('input[name=hunch]:checked');
          if (!r) { app.querySelector('.form-msg').textContent = t('hunchNeed'); app.querySelector('input[name=hunch]').focus(); return; }
          S.hunch = r.value; creport('hunch');
        }
        go((views().filter(function (v) { return !cardDone(v); })[0] || views()[0]).key);
      });
    }
    function resumeHTML() {
      if (!resumed) return '';
      resumed = false;
      return '<div class="resume"><span>' + esc(t('resume')) + '</span></div>';
    }

    /* ---- a step (one lock) ---- */
    function partHTML(L, p, pi, s, done) {
      var dom = 'lk-' + L.id + '-' + pi, e = (s.entry || [])[pi], dis = done ? ' disabled' : '', lab = p.label ? esc(p.label) : '';
      if (p.kind === 'number' || p.kind === 'text') {
        return '<div class="part"><label class="part-label" for="' + dom + '">' + lab + '</label><input id="' + dom + '" class="answer' + (p.kind === 'text' ? ' answer-code' : '') +
          '" type="text" ' + (p.kind === 'number' ? 'inputmode="decimal"' : 'autocapitalize="characters" maxlength="12"') + ' autocomplete="off" spellcheck="false" value="' + esc(e || '') + '"' + dis + '></div>';
      }
      var radio = function (name, k, label, on, type) {
        return '<label class="seg-opt"><input type="' + (type || 'radio') + '" name="' + name + '" value="' + k + '"' + (on ? ' checked' : '') + dis + '><span>' + label + '</span></label>';
      };
      if (p.kind === 'pick') {
        var long = p.options.some(function (o) { return o[1].length > 26; });
        return '<fieldset class="part picker' + (long ? ' long' : '') + '">' + (lab ? '<legend>' + lab + '</legend>' : '') + '<div class="' + (long ? 'choice-list' : 'seg') + '">' +
          p.options.map(function (o) { return radio(dom, o[0], o[1], e === o[0]); }).join('') + '</div></fieldset>';
      }
      if (p.kind === 'picks') {
        var items = p.items === 'innocents' ? innocents().map(function (k) { return NAMES[k]; }) : p.items;
        return '<div class="part">' + (lab ? '<p class="part-label">' + lab + '</p>' : '') + '<div class="pickers">' + items.map(function (it, j) {
          return '<fieldset class="picker"><legend>' + esc(it) + '</legend><div class="seg">' +
            p.options.map(function (o) { return radio(dom + '-' + j, o[0], o[1], e && e[j] === o[0]); }).join('') + '</div></fieldset>';
        }).join('') + '</div></div>';
      }
      if (p.kind === 'ticks') {
        return '<fieldset class="part picker">' + (lab ? '<legend>' + lab + '</legend>' : '') + '<div class="seg ticks">' +
          R.suspects.map(function (su) { return radio(dom, su.key, esc(su.name), e && e.indexOf(su.key) >= 0, 'checkbox'); }).join('') + '</div></fieldset>';
      }
      if (p.kind === 'accuse') {
        return '<fieldset class="part picker"><div class="seg">' + R.suspects.map(function (su) { return radio(dom, su.key, esc(su.name), e === su.key); }).join('') + '</div></fieldset>';
      }
      return '';
    }
    function innocents() {
      var acc = accuseStep(), who = acc && ls(acc.id).who;
      return R.suspects.map(function (s) { return s.key; }).filter(function (k) { return k !== who; });
    }
    function closedLeft(s) { return s.until ? Math.ceil((s.until - Date.now()) / 1000) : 0; }
    function stepHTML(L, waiting, label) {
      var s = ls(L.id), done = !!s.ok;
      var head = '<div class="lock-head">' + (done ? SVG_OPEN : SVG_LOCK) + '<span class="lock-prompt">' + esc(label) + '</span></div>';
      if (waiting) return '<div class="lock is-waiting" data-id="' + L.id + '">' + head + '<p class="step-wait">' + esc(waiting) + '</p></div>';
      var reveal = '';
      if (L.reveal) {
        var key = S.keys[L.reveal.by], r = key ? unseal(key, L.reveal.c) : null;
        if (r) { r = JSON.parse(r); reveal = '<div class="reveal">' + richC(r.text, r.tables) + '</div>'; }
      }
      var text = L.text ? '<p class="step-text">' + L.text + '</p>' : '';
      var parts = L.parts.map(function (p, pi) { return partHTML(L, p, pi, s, done); }).join('');
      var left = closedLeft(s), btn = done ? '' : '<button type="button" class="btn btn-unlock" data-unlock="' + L.id + '"' + (left > 0 ? ' disabled data-closed' : '') + '>' +
        esc(left > 0 ? t('closedFor', { s: left }) : t('unlock')) + '</button>';
      var msg = done ? (s.teacher ? t('openedByTeacher') + (s.okMsg ? ' ' + s.okMsg : '') : (s.okMsg || t('unlocked'))) : (s.msg || '');
      var code = '';
      if (done && L.code && S.keys[L.id]) { var c = unseal(S.keys[L.id], L.code); if (c) code = '<p class="code-piece">' + esc(c) + '</p>'; }
      return '<div class="lock' + (done ? ' is-open' : '') + '" data-id="' + L.id + '">' + head + reveal + text + '<div class="parts">' + parts + '</div>' +
        (btn ? '<div class="lock-row">' + btn + '</div>' : '') +
        '<p class="lock-msg' + (done ? ' ok' : (s.msg ? ' bad' : '')) + '" aria-live="polite">' + msgHTML(msg) + '</p>' + code + '</div>';
    }

    function readEntry(L, box) {
      var entry = [], problem = null;
      L.parts.forEach(function (p, pi) {
        var dom = 'lk-' + L.id + '-' + pi, v;
        if (p.kind === 'number' || p.kind === 'text') { v = box.querySelector('#' + dom).value; if (!v.trim()) problem = problem || 'empty'; }
        else if (p.kind === 'pick' || p.kind === 'accuse') { var r = box.querySelector('input[name="' + dom + '"]:checked'); v = r ? r.value : null; if (!v) problem = problem || 'pickAll'; }
        else if (p.kind === 'ticks') { v = []; box.querySelectorAll('input[name="' + dom + '"]:checked').forEach(function (c) { v.push(c.value); }); if (!v.length) problem = problem || 'tickOne'; }
        else if (p.kind === 'picks') {
          var n = p.items === 'innocents' ? innocents().length : p.items.length;
          v = [];
          for (var j = 0; j < n; j++) { var q = box.querySelector('input[name="' + dom + '-' + j + '"]:checked'); v.push(q ? q.value : null); if (!q) problem = problem || 'pickAll'; }
        }
        entry.push(v);
      });
      return { entry: entry, problem: problem };
    }
    function partCanon(p, v) {
      if (p.kind === 'number') { var x = firstNumber(v); return x === null ? null : numCanon(x, p.dp); }
      if (p.kind === 'text') return String(v).toUpperCase().replace(/[^A-Z0-9]/g, '') || null;
      if (p.kind === 'picks') return v.join(',');
      if (p.kind === 'ticks') return v.slice().sort().join('+');
      return v;
    }

    function tryStep(L, box) {
      var s = S.locks[L.id] || {}, msgEl = box.querySelector('.lock-msg');
      if (s.ok || closedLeft(s) > 0) return;
      var got = readEntry(L, box);
      if (got.problem) { msgEl.className = 'lock-msg'; msgEl.textContent = t(got.problem); return; }
      var canons = got.entry.map(function (v, pi) { return partCanon(L.parts[pi], v); });
      if (canons.some(function (c) { return c === null; })) { msgEl.className = 'lock-msg'; msgEl.textContent = t('empty'); return; }
      var canon = canons.join('|'), keyIn = L.key ? (S.keys[L.key] || '') : '', hh = h16(R.salt, L.id, keyIn, canon), hit = null, key = '';
      if (L.okp) {   // a list per part: every part has to be in its list, and each gives a share of the key
        var got2 = canons.map(function (c, pi) { return unpack(L.okp[pi], L.id, 'p' + pi, keyIn, c, L.parts[pi].kind === 'number'); });
        hit = got2.indexOf(null) < 0 ? 'okp' : null;
        if (hit && got2[0]) key = got2.reduce(hx);
      } else L.ok.forEach(function (e) { if ((typeof e === 'string' ? e : e[0]) === hh) hit = e; });
      s.entry = got.entry;
      if (hit) {
        s.ok = true; s.canon = canon; delete s.msg; delete s.until;
        if (key) S.keys[L.id] = key;
        else if (typeof hit !== 'string') S.keys[L.id] = hx(hit[1], hsh(R.salt, 'w', L.id, keyIn, canon).slice(0, 32));
        if (L.parts[0].kind === 'accuse') { s.who = canon; s.okMsg = L.right.split('{name}').join(NAMES[canon]); }
        S.locks[L.id] = s; csave(); crender(false); creport('ok');
        var open = app.querySelector('.lock[data-id="' + L.id + '"]');
        if (open) open.classList.add('just-opened');
        var nx = app.querySelector('.lock:not(.is-open):not(.is-waiting) input:not([disabled]), [data-next]');
        if (nx) nx.focus();
        return;
      }
      // wrong: a planned slip's own hint, an accusation's reply, or the step's hint
      var hint = L.hint;
      (L.slips || []).forEach(function (sl) {
        var pc = canons[sl[0]];
        if (h16(R.salt, L.id, 'slip', sl[0], pc) === sl[1]) { var u = unseal(hsh(R.salt, 'sk', L.id, sl[0], pc).slice(0, 32), sl[2]); if (u) hint = u; }
      });
      (L.slipg || []).some(function (g, gi) {   // planned slips given as ranges or tick sets, at the slip's own rounding
        var num = L.parts[g.p].kind === 'number', c = num ? numCanon(firstNumber(got.entry[g.p]), g.dp) : canons[g.p];
        var SK = unpack(g, L.id, 'slip' + gi, num ? 'd' + g.dp : 'd', c, num), u = SK ? unseal(SK, g.c) : null;
        if (u) hint = u;
        return !!u;
      });
      (L.figs || []).forEach(function (F) { if (roundedTooFar({ figs: F }, L.id + '-p' + F.p, got.entry[F.p], null)) hint = F.m; });   // 12di: before a slip, because a slip may round to the same whole number
      (L.replies || []).forEach(function (rp) {
        if (h16(R.salt, L.id, 'r', keyIn, canon) === rp[0]) { var u = unseal(hsh(R.salt, 'rk', L.id, keyIn, canon).slice(0, 32), rp[1]); if (u) hint = u; }
      });
      s.msg = hint;
      S.tries[L.id] = (S.tries[L.id] || 0) + 1;
      if (L.lockout) s.until = Date.now() + L.lockout * 1000;
      S.locks[L.id] = s; csave(); creport('wrong');
      crender(false);
      var nb = app.querySelector('.lock[data-id="' + L.id + '"]');
      if (nb) { nb.classList.add('wrong'); var fi = nb.querySelector('input:not([disabled])'); if (fi) fi.focus({ preventScroll: true }); }
    }

    function wireSteps() {
      app.querySelectorAll('[data-unlock]').forEach(function (b) {
        var L = stepById(b.dataset.unlock), box = b.closest('.lock');
        b.addEventListener('click', function () { tryStep(L, box); });
        box.querySelectorAll('input.answer').forEach(function (inp) {
          inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); tryStep(L, box); } });
        });
      });
    }

    /* ---- an evidence card ---- */
    function renderCard(key) {
      var v = view(key), Ls = vsteps(v), prevOpen = true;
      var steps = Ls.map(function (L, i) {
        var waiting = prevOpen ? null : t('stepWaits', { p: i });
        prevOpen = prevOpen && isOpen(L.id);
        return stepHTML(L, waiting, t('step', { n: i + 1 }));
      }).join('');
      var next = '';
      if (cardDone(v)) {
        var other = views().filter(function (x) { return x !== v && !cardDone(x); })[0];
        next = other ? '<button type="button" class="btn btn-go" data-next data-to="' + other.key + '">' + esc(t('next')) + ': ' + esc(other.title) + '</button>'
          : (allCards() ? '<button type="button" class="btn btn-go" data-next data-to="case">' + esc(t('toCase')) + '</button>' : '');
      }
      app.innerHTML = '<section class="screen question" aria-labelledby="q-title">' + resumeHTML() +
        '<h2 id="q-title" class="q-title" tabindex="-1">' + esc(v.title) + '</h2>' +
        '<div class="cols"><div class="briefing">' + '<p>' + v.intro + '</p>' + richC(v.body, v.tables, v.figures) + '</div>' +
        '<div class="console"><h3 class="console-head">' + esc(t('yourEvidence')) + '</h3>' + steps + '<div class="next-row">' + next + '</div></div></div>' +
        (cardDone(v) ? '' : teacherBox()) + '</section>';
      wireSteps(); wireNext(); wireTeacher(Ls);
    }

    /* ---- the team's case ---- */
    function renderCase() {
      var F = fin(), prevOpen = true;
      var steps = F.steps.map(function (L) {
        var waiting = prevOpen ? null : t('finaleStepWaits');
        prevOpen = prevOpen && (isOpen(L.id) || L.optional);
        if (L.optional && !waiting && !caseDone()) waiting = t('finaleStepWaits');
        return stepHTML(L, waiting, L.title);
      }).join('');
      var done = caseDone();
      var next = done ? '<button type="button" class="btn btn-go" data-next data-to="report">' + esc(t('finish')) + '</button>' : '';
      app.innerHTML = '<section class="screen question" aria-labelledby="q-title">' + resumeHTML() +
        '<h2 id="q-title" class="q-title" tabindex="-1">' + esc(F.title) + '</h2>' +
        '<div class="cols"><div class="briefing">' + scene('welcome') + richC(F.intro) + '</div>' +
        '<div class="console"><h3 class="console-head">' + esc(t('yourCase')) + '</h3>' + steps + '<div class="next-row">' + next + '</div></div></div>' +
        (F.steps.every(function (s) { return isOpen(s.id); }) ? '' : teacherBox()) + '</section>';
      wireSteps(); wireNext(); wireTeacher(F.steps);
    }
    function wireNext() {
      var nx = app.querySelector('[data-next]');
      if (nx) nx.addEventListener('click', function () {
        if (nx.dataset.to === 'report' && !S.finished) { S.finished = Date.now(); creport('finish'); }
        go(nx.dataset.to);
      });
    }

    /* ---- teacher unlock: opens the first locked step on this screen ---- */
    function teacherBox() {
      return '<details class="teacher"><summary>' + esc(t('teacherLink')) + '</summary>' +
        '<div class="teacher-row"><label for="tp">' + esc(t('teacherPrompt')) + '</label>' +
        '<input id="tp" type="password" autocomplete="off"><button type="button" class="btn btn-small" data-teacher>' + esc(t('teacherOpen')) + '</button></div>' +
        '<p class="lock-msg" aria-live="polite"></p></details>';
    }
    function wireTeacher(steps) {
      var tb = app.querySelector('[data-teacher]');
      if (!tb) return;
      var tp = app.querySelector('#tp');
      var goT = function () {
        var msg = tb.parentNode.nextElementSibling, pass = tp.value.trim().toLowerCase();
        if (h16(R.salt, 'teacher', pass) !== R.teacherHash) { msg.className = 'lock-msg bad'; msg.textContent = t('teacherWrong'); tp.select(); return; }
        var L = steps.filter(function (x) { return !isOpen(x.id); })[0];
        if (!L) return;
        var s = S.locks[L.id] || {};
        s.ok = true; s.teacher = true; s.canon = 'T'; delete s.msg; delete s.until;
        if (L.wt) S.keys[L.id] = hx(L.wt, hsh(R.salt, 'w', L.id, 'teacher', pass).slice(0, 32));
        if (L.who && S.keys[L.id]) { s.who = unseal(S.keys[L.id], L.who); s.okMsg = L.right.split('{name}').join(NAMES[s.who]); }   // 12n: the student still sees who did it
        S.locks[L.id] = s;
        if (S.teacher.indexOf(L.id) < 0) S.teacher.push(L.id);
        csave(); crender(false); creport('teacher');
        var d = app.querySelector('details.teacher'); if (d) d.open = true;
      };
      tb.addEventListener('click', goT);
      tp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); goT(); } });
    }

    /* ---- the Mission report ---- */
    function stepName(id) {
      var out = id;
      if (/^F/.test(id.split('-')[1])) { var L = stepById(id); return L ? L.title : id; }
      views().forEach(function (v) { var i = v.steps.indexOf(id); if (i >= 0) out = v.short + ' ' + (i + 1); });
      return out;
    }
    function myLocks() { var o = []; views().forEach(function (v) { o = o.concat(vsteps(v)); }); return o; }
    function codeCanons() {
      var out = [];
      myLocks().forEach(function (L) { if (L.chk) out.push(ls(L.id).canon || 'T'); });
      fin().steps.forEach(function (L) { if (L.chk) out.push(ls(L.id).canon || 'T'); });
      return out;
    }
    function caseCheckCode() {
      var hex = hsh.apply(null, [R.salt, 'check', S.caseLetter, S.size, S.player].concat(LAYER() === CASE() ? [] : [level()], codeCanons()));
      var A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', out = '';
      for (var i = 0; i < 6; i++) out += A[parseInt(hex.substr(i * 2, 2), 16) % 32];
      return out;
    }
    function answersHTML() {
      var lines = [];
      myLocks().forEach(function (L) {
        var s = ls(L.id), bits = [];
        if (!s.ok) return;
        if (s.teacher) { lines.push('<li><b>' + esc(stepName(L.id)) + '</b> ' + esc(t('openedByTeacher')) + '</li>'); return; }
        L.parts.forEach(function (p, pi) {
          var v = (s.entry || [])[pi];
          if (p.kind === 'number') bits.push(esc(v));
          else if (p.kind === 'ticks') bits.push(esc(v.map(function (k) { return NAMES[k]; }).join(', ')));
        });
        if (bits.length) lines.push('<li><b>' + esc(stepName(L.id)) + '</b> ' + bits.join(' · ') + '</li>');
      });
      return lines.length ? '<ul class="answers">' + lines.join('') + '</ul>' : esc(t('none'));
    }
    function renderReport() {
      var F = fin(), accId = accuseStep().id, acc = ls(accId);
      var ticks = 0, accuse = S.tries[accId] || 0, rows = [];
      myLocks().forEach(function (L) { if (L.parts.some(function (p) { return p.kind === 'ticks'; })) ticks += S.tries[L.id] || 0; });
      var tries = [];
      myLocks().forEach(function (L) { tries.push('<span class="try"><b>' + esc(stepName(L.id)) + '</b> ' + (S.tries[L.id] || 0) + '</span>'); });
      F.steps.forEach(function (L) { tries.push('<span class="try"><b>' + esc(L.title) + '</b> ' + (S.tries[L.id] || 0) + '</span>'); });
      var row = function (k, v, cls) { return '<tr' + (cls ? ' class="' + cls + '"' : '') + '><th scope="row">' + esc(t(k)) + '</th><td>' + v + '</td></tr>'; };
      var who = acc.who ? NAMES[acc.who] : t('none');
      app.innerHTML = '<section class="screen report" aria-labelledby="q-title">' +
        '<h2 id="q-title" class="q-title" tabindex="-1">' + esc(t('reportTitle')) + '</h2>' +
        '<div class="cols"><div class="briefing finale">' + scene('finale') + (acc.okMsg ? '<p>' + esc(acc.okMsg) + '</p>' : '') + '</div>' +
        '<div class="console"><p class="report-show">' + esc(t('reportShow')) + '</p><table class="report-table">' +
        row('reportTeam', esc(S.team)) +
        row('reportPlayer', esc(S.name) + ' &middot; ' + esc(R.playerNames[String(S.size)][S.player - 1])) +
        (showLevel() ? row('reportCourse', esc(levelInfo().name)) : '') +
        row('reportCase', esc(S.caseLetter)) +
        row('reportSize', esc(t('sizeOption', { n: S.size }))) +
        row('reportTime', esc(duration((S.finished || Date.now()) - S.started))) +
        (S.finished ? row('reportFinished', esc(when(S.finished))) : '') +
        row('reportHunch', esc(t('hunchVs', { h: NAMES[S.hunch] || t('none'), a: who }))) +
        row('reportAnswers', answersHTML()) +
        row('reportTries', '<span class="tries">' + tries.join('') + '</span>') +
        row('reportTicks', String(ticks), ticks ? 'flag' : '') +
        row('reportAccuse', String(accuse), accuse ? 'flag' : '') +
        row('reportBonus', esc(bonuses().map(function (b) {
          return (b.tag ? b.tag + ' ' : '') + (isOpen(b.id) ? (ls(b.id).teacher ? t('openedByTeacher') : t('bonusDone')) : t(S.tries[b.id] ? 'bonusTried' : 'bonusNot'));
        }).join(' · '))) +
        row('reportTeacher', esc(S.teacher.length ? S.teacher.map(stepName).join(', ') : t('none')), S.teacher.length ? 'flag' : '') +
        row('reportCode', '<span class="check-code">' + caseCheckCode() + '</span>') +
        '</table></div></div></section>';
    }

    /* ---- the case board ---- */
    var dlg = null;
    function openBoard() {
      if (!dlg) { dlg = document.createElement('dialog'); dlg.className = 'board'; dlg.setAttribute('aria-labelledby', 'board-title'); document.body.appendChild(dlg); }
      var B = CASE().board;
      dlg.innerHTML = '<div class="board-head"><h2 id="board-title">' + esc(R.board.title) + ' &middot; ' + esc(t('caseOption', { c: S.caseLetter })) + '</h2>' +
        '<button type="button" class="btn btn-small btn-ghost" data-close>' + esc(t('boardClose')) + '</button></div>' +
        '<p>' + esc(R.board.intro) + '</p><p class="board-cross">' + esc(R.board.cross) + '</p><ul class="suspect-cards">' +
        R.suspects.map(function (s) {
          var b = B[s.key], x = !!S.cross[s.key];
          return '<li class="suspect-card' + (x ? ' crossed' : '') + '">' + portrait(s.key) + '<div class="sc-body"><h3>' + esc(s.name) + '</h3><dl>' +
            '<dt>' + esc(t('boardJob')) + '</dt><dd>' + esc(b.job) + '</dd><dt>' + esc(t('boardSource')) + '</dt><dd>' + esc(b.source) + '</dd>' +
            '<dt>' + esc(t('boardBench')) + '</dt><dd>' + esc(t('benchN', { n: b.bench })) + '</dd><dt>' + esc(t('boardMotive')) + '</dt><dd>' + esc(s.motive) + '</dd></dl>' +
            '<button type="button" class="btn btn-small btn-ghost" data-cross="' + s.key + '" aria-pressed="' + x + '">' + esc(x ? t('crossedOff') : t('crossOff')) + '</button></div></li>';
        }).join('') + '</ul>' + figure(R.boardFigure);
      dlg.querySelector('[data-close]').addEventListener('click', function () { dlg.close(); });
      dlg.querySelectorAll('[data-cross]').forEach(function (b) {
        b.addEventListener('click', function () {
          var k = b.dataset.cross; S.cross[k] = !S.cross[k]; csave();
          b.setAttribute('aria-pressed', String(S.cross[k])); b.textContent = S.cross[k] ? t('crossedOff') : t('crossOff');
          b.closest('.suspect-card').classList.toggle('crossed', S.cross[k]);
        });
      });
      if (!dlg.open) { if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', ''); }
      dlg.querySelector('[data-close]').focus();
    }

    /* ---- live progress to the teacher screen (12d): stage k (1 to 4) is every one of this player's locks from
       step k of a 4-player card (the lock's stage, or the lock id's last number), stage 5 the accusation ---- */
    function stages() {
      var done = [], tries = {}, teach = [];
      for (var k = 1; k <= 4; k++) {
        var all = true, any = false;
        myLocks().forEach(function (L) {
          if ((L.stage || +L.id.split('-')[2]) !== k) return;
          any = true;
          if (!isOpen(L.id)) all = false;
          tries[k] = (tries[k] || 0) + (S.tries[L.id] || 0);
          if (ls(L.id).teacher && teach.indexOf(k) < 0) teach.push(k);
        });
        if (all && any) done.push(k);
      }
      fin().steps.forEach(function (L) { tries[5] = (tries[5] || 0) + (S.tries[L.id] || 0); if (ls(L.id).teacher && teach.indexOf(5) < 0) teach.push(5); });
      if (isOpen(accuseStep().id)) done.push(5);
      var at = 0; while (done.indexOf(at + 1) >= 0) at++;
      return { done: done, tries: tries, teacher: teach, at: at };
    }
    function creport(ev) {
      if (!LESSON || !S.player) return;
      var g = stages();
      var body = JSON.stringify({
        lesson: LESSON, room: R.room, ev: ev, team: S.team, size: S.size, player: S.player,
        system: R.playerNames[String(S.size)][S.player - 1] + ' · ' + S.caseLetter + (showLevel() ? ' · ' + levelInfo().tag : ''), at: g.at, done: g.done, tries: g.tries, teacher: g.teacher,
        started: S.started || 0, finished: S.finished || 0
      });
      try { fetch(PURL, { method: 'POST', mode: 'no-cors', keepalive: true, headers: { 'Content-Type': 'text/plain' }, body: body }).catch(function () {}); } catch (e) {}
    }
    if (LESSON) setInterval(function () { if (!document.hidden) creport('beat'); }, 30000);

    /* ---- page ---- */
    function crender(focus) {
      if (S.player && !canGo(S.screen)) S.screen = 'file';
      renderStrip();
      if (!S.player) renderWelcome();
      else if (S.screen === 'file') renderFile();
      else if (S.screen === 'case') renderCase();
      else if (S.screen === 'report') renderReport();
      else renderCard(S.screen);
      var tools = document.getElementById('room-tools');
      tools.hidden = !S.player;
      // the case letter and team size on every screen: one device on the wrong case refuses right numbers (12n)
      tools.querySelector('.case-tag').textContent = !S.player ? '' : showLevel() ? t('caseTagCourse', { c: S.caseLetter, n: S.size, l: levelInfo().tag }) : t('caseTag', { c: S.caseLetter, n: S.size });
      if (focus) {
        var hd = app.querySelector('.q-title');
        if (hd) hd.focus({ preventScroll: true });
        window.scrollTo(0, 0);
      }
    }
    // lockout countdowns
    setInterval(function () {
      app.querySelectorAll('[data-closed]').forEach(function (b) {
        var s = ls(b.dataset.unlock), left = closedLeft(s);
        if (left > 0) b.textContent = t('closedFor', { s: left });
        else { b.disabled = false; b.removeAttribute('data-closed'); b.textContent = t('unlock'); }
      });
    }, 500);

    (function tools() {
      var tl = document.getElementById('room-tools');
      tl.innerHTML = (LESSON ? '<span class="lesson-tag" title="This game is reporting to your teacher\'s screen">' + esc(t('lessonTag', { c: LESSON })) + '</span>' : '') +
        '<span class="case-tag"></span>' +
        '<button type="button" class="btn btn-small" data-board>' + esc(t('board')) + '</button>' +
        '<button type="button" class="btn btn-small btn-ghost" data-restart>' + esc(t('restart')) + '</button>' +
        '<div class="confirm" hidden><p>' + esc(t('restartConfirm')) + '</p><button type="button" class="btn btn-small btn-danger" data-yes>' + esc(t('confirmRestart')) +
        '</button><button type="button" class="btn btn-small btn-ghost" data-no>' + esc(t('cancel')) + '</button></div>';
      var box = tl.querySelector('.confirm'), rb = tl.querySelector('[data-restart]');
      tl.querySelector('[data-board]').addEventListener('click', openBoard);
      rb.addEventListener('click', function () { box.hidden = false; rb.hidden = true; tl.querySelector('[data-no]').focus(); });
      tl.querySelector('[data-no]').addEventListener('click', function () { box.hidden = true; rb.hidden = false; rb.focus(); });
      tl.querySelector('[data-yes]').addEventListener('click', function () {
        box.hidden = true; rb.hidden = false;
        try { localStorage.removeItem(CKEY); } catch (e) {}
        S = cfresh(); crender(true);
        var f = app.querySelector('input[name=team]'); if (f) f.focus();
      });
    })();

    // a saved game that can't be shown must not leave a blank page: try its case file, then the welcome screen (12n)
    try { crender(false); } catch (e1) {
      try { S.screen = 'file'; crender(false); } catch (e2) { S = cfresh(); crender(false); }
    }
    creport('resume');
    window.__room = { state: function () { return S; }, sha256hex: sha256hex };
  }

  /* ================= rounds rooms (TODO 12v, 23 Dec 2026): the Roller Coaster Load Test and later investigation chains =================
   A rounds room (R.kind === 'rounds') has version letters, any team sizes, and one job per device in each round. The device's
   cards (R.devices[size][player].sets) are the same data whichever team size uses them. Each round opens when the device's own steps
   for the one before are right; a finished round can be opened to read. Then every device fills in one report: team code,
   evidence rows, ticks and three values, the verdict, and what the verdict unseals.
     step      one or more locks. A step waits for the steps above it; in a step, a calculation waits for its Collect boxes
     lock      parts: number, pick, ticks, text. Opens when every part is right. A Collect box (L.collect) is a lock of its own
     packing   build_room.py's docstring: cards are wrapped (out of sight, not secret); what must not be read early is sealed
               with the key K of the lock that comes before it
     message   a planned slip's (L.slips), else "that looks rounded" (L.r), else the step's own (L.hint); texts in R.shared
   The Results Board holds the values this device has found or collected. Nothing is sent to other devices.
   Added for the deep-space probe (12ab). Each is used only where a room's data asks for it:
     number part   post, note: what is printed beside the box (a power of ten and the unit; how to round) · dc: one comma is a decimal
                   comma (a box that asks for 3 decimal places) · fix: a right entry is kept, and shown on the board, at the box's places
     pick part     rot: the options are moved round by the player's number less one · how: 'from' asks "Where does it come from?"
     ticks part    no count: one tick or more
     lock          rule: 'calc' or 'box': which message shows is worked out by ruleCode(), below · fill: {player: [[lock, part], ...]}
     text          blocks(): a card's body, a data panel, the briefing's two halves or the formula list as paragraphs, lists, figures, tables
     report        with no budget and no last calculation; a row that fills in from any step on the device and opens by itself
     after it      the last screen's words, and extra screens opened from it, all sealed with the verdict's key (A.final, A.extras) */
  function roundsRoom() {
    var S = (function () {
      try { var s = JSON.parse(localStorage.getItem(KEY)); if (s && s.locks && s.keys && s.drafts) return s; } catch (e) {}
      return rfresh();
    })();
    // at: 0 the briefing, 1 to N the round in hand, N + 1 the report, N + 2 sent. screen: which of them is on show
    function rfresh() { return { screen: 0, at: 0, locks: {}, keys: {}, drafts: {}, texts: {}, tries: {}, teacher: [] }; }
    function rsave() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
    var resumed = !!(S.player && S.at > 0), memo = {}, LK = {};
    var N = R.devices[String(R.teamSizes[0])][0].sets.length, REP = N + 1, SENT = N + 2;
    var live = el('<p class="sr" aria-live="polite" id="room-live"></p>');
    document.body.appendChild(live);
    if (R.ahead) app.classList.add('roomy');

    /* ---- the packed data ---- */
    function open_(name, b64) {
      if (!memo[name]) memo[name] = JSON.parse(unseal(hsh(R.salt, 'wrap', name), b64));
      return memo[name];
    }
    function msg(code) { return open_('shared', R.shared).messages[code]; }
    function D() { return R.data[S.version]; }
    function me() { return R.devices[String(S.size)][S.player - 1]; }
    function card(k) { var c = me().sets[k - 1]; return open_(S.version + '.' + c, D().sets[c]); }
    function rep() { return open_(S.version + '.report' + S.size, D().reports[String(S.size)]); }
    function sealed(X) {   // {by: lock id, c: sealed JSON}: null until that lock is open
      var K = S.keys[X.by], n = 'seal|' + X.by + '|' + K;
      if (!K) return null;
      if (!memo[n]) memo[n] = JSON.parse(unseal(K, X.c));
      return memo[n];
    }
    function ls(id) { return S.locks[id] || {}; }
    function isOpen(L) { return !!ls(L.id).ok; }
    function steps(k) { return card(k).steps.map(function (st) { return st.c ? sealed(st) : st; }); }   // null: not shown yet
    function stepOpen(st) { return !!st && st.locks.every(isOpen); }
    function roundOpen(k) { return steps(k).every(stepOpen); }
    // the report's locks in page order, those that can be seen now
    function repLocks() {
      var P = rep(), out = [P.code.lock], b, v;
      P.evidence.groups.forEach(function (g) { g.rows.forEach(function (r) { out = out.concat(r.collect || [], [r.lock]); }); });
      if (P.budget) {
        out.push(P.budget.ticks);
        b = sealed(P.budget.after); if (b) out.push(b.lock);
      }
      out.push(P.verdict.lock);
      v = sealed(P.verdict.after); if (v && v.back) out.push(v.back.lock);
      return out;
    }
    function rows() { var o = []; rep().evidence.groups.forEach(function (g) { o = o.concat(g.rows); }); return o; }

    /* ---- text ---- */
    function rt(s) {   // [[top|bottom]] is a stacked fraction
      return String(s).replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g, '<span class="frac"><span>$1</span><span class="sr"> over </span><span>$2</span></span>');
    }
    function para(s) { return s.split('\n').map(function (l) { return '<p>' + rt(l) + '</p>'; }).join(''); }
    function list(a, tag) { return '<' + tag + ' class="facts">' + a.map(function (x) { return '<li>' + rt(x) + '</li>'; }).join('') + '</' + tag + '>'; }
    function blocks(B) {
      return B.map(function (b) {
        return b.h ? '<h3 class="subhead">' + b.h + '</h3>' : b.sh ? '<h4 class="subhead minor">' + b.sh + '</h4>' : b.fig ? figure(b.fig) : b.table ? table2(b.table) :
          b.beside ? '<div class="fig-beside">' + blocks([b.beside[0]]) + '<div>' + blocks(b.beside.slice(1)) + '</div></div>' : b.ul ? list(b.ul, 'ul') : b.ol ? list(b.ol, 'ol') : para(b.p);
      }).join('');
    }
    function table2(T) {   // rows with their label first; on a phone each row stands on end, beside the next
      return '<table class="flip">' + T.map(function (r) { return '<tr><th scope="row">' + r[0] + '</th>' + r.slice(1).map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</table>';
    }
    function shownNumber(raw) {   // as the papers print it: no space in four figures, a space before each three in a longer number, a true minus sign
      var s = numText(raw);          // the number the page read, so 0,125 shows as 0.125
      if (s === null) return esc(raw);
      var m = s.match(/(-?)0*(\d+\.?\d*|\.\d+)/);
      var p = m[2].replace(/\.$/, '').split('.'), w = p[0] || '0';
      if (w.length > 4) w = w.replace(/(\d)(?=(\d{3})+$)/g, '$1\u00a0');
      return (m[1] ? '−' : '') + w + (p[1] ? '.' + p[1] : '');
    }

    /* ---- strip ---- */
    function renderStrip() {
      if (!S.player || !S.at) { strip.hidden = true; return; }
      strip.hidden = false;
      strip.setAttribute('aria-label', t('stripLabel'));
      var h = '';
      for (var k = 1; k <= SENT; k++) {
        var ok = k <= S.at, cur = S.screen === k, n = '', done = k < S.at || k === SENT && S.at === SENT;
        if (k <= N && ok) { var a = steps(k); n = '<small class="step-k"> ' + a.filter(stepOpen).length + '/' + a.length + '</small>'; done = a.every(stepOpen); }
        h += '<li><button type="button" class="step ' + (ok ? (done ? 'done' : 'now') : 'locked') + (cur ? ' is-current' : '') + '" data-sc="' + k + '"' + (ok ? '' : ' disabled') +
          (cur ? ' aria-current="step"' : '') + '><span class="step-n">' + esc(k <= N ? t('round', { n: k }) : k === REP ? t('safety') : t('sent')) + n + '</span></button></li>';
      }
      strip.innerHTML = h;
    }
    strip.addEventListener('click', function (e) {
      var b = e.target.closest('[data-sc]');
      if (b && !b.disabled) go(+b.dataset.sc);
    });
    function go(sc) { S.screen = sc; delete S.extra; rsave(); rrender(true); }
    function name(k) { return k <= N ? t('round', { n: k }) : 'the ' + t('safety'); }

    /* ---- welcome ---- */
    function renderWelcome() {
      var opt = function (nm, v, on, lab, cls) {
        return '<label class="' + cls + '"><input type="radio" name="' + nm + '" value="' + v + '"' + (on ? ' checked' : '') + '><span>' + esc(lab) + '</span></label>';
      };
      var ps = '';
      for (var p = 1; p <= (S.pickSize || R.teamSizes[0]); p++) ps += opt('player', p, S.pickPlayer === p, t('playerOption', { p: p }), 'seg-opt');
      app.innerHTML = '<section class="screen welcome"><div class="cols"><div class="briefing">' + scene('welcome') + '<h2 class="q-title" tabindex="-1">' + esc(R.title) + '</h2>' + para(R.welcome.text) + '</div>' +
        '<form class="console signin" novalidate>' +
        '<label class="field"><span>' + esc(t('teamName')) + '</span><input name="team" autocomplete="off" maxlength="40" value="' + esc(S.draftTeam || '') + '"></label>' +
        '<label class="field"><span>' + esc(t('yourName')) + '</span><input name="name" autocomplete="off" maxlength="40" value="' + esc(S.draftName || '') + '"></label>' +
        '<fieldset class="field"><legend>' + esc(t('versionLetter')) + '</legend><div class="seg">' + R.versions.map(function (v) { return opt('version', v, S.pickVersion === v, v, 'seg-opt'); }).join('') + '</div></fieldset>' +
        '<fieldset class="field"><legend>' + esc(t('teamSize')) + '</legend><div class="seg">' + R.teamSizes.map(function (n) { return opt('size', n, S.pickSize === n, String(n), 'seg-opt'); }).join('') + '</div></fieldset>' +
        '<fieldset class="field"><legend>' + esc(t('player')) + '</legend><div class="seg">' + ps + '</div></fieldset>' +
        '<p class="form-msg" aria-live="polite"></p><button type="submit" class="btn btn-go">' + esc(t('open')) + '</button>' +
        '<p class="under"><b>' + esc(R.welcome.under) + '</b></p></form></div></section>';
      var form = app.querySelector('form');
      screenLink();
      form.addEventListener('input', function () { S.draftTeam = form.team.value; S.draftName = form.name.value; });
      form.addEventListener('change', function (e) {
        var v = e.target.value;
        if (e.target.name === 'version') S.pickVersion = v;
        if (e.target.name === 'player') S.pickPlayer = +v;
        if (e.target.name === 'size') {
          S.pickSize = +v;
          if (S.pickPlayer > S.pickSize) S.pickPlayer = null;
          renderWelcome();
          app.querySelector('input[name=size]:checked').focus();
        }
      });
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var team = form.team.value.trim(), nm = form.name.value.trim(), q = function (n) { return form.querySelector('input[name=' + n + ']:checked'); };
        var bad = !team ? ['team', 'needTeam'] : !nm ? ['name', 'needName'] : !q('version') ? ['version', 'needVersion'] : !q('size') ? ['size', 'needSize'] : !q('player') ? ['player', 'needPlayer'] : null;
        if (bad) { form.querySelector('.form-msg').textContent = t(bad[1]); form.querySelector('input[name=' + bad[0] + ']').focus(); return; }
        var v = q('version').value, size = +q('size').value, pl = +q('player').value;
        S = rfresh();
        S.team = team; S.name = nm; S.version = v; S.size = size; S.player = pl; S.started = Date.now();
        rsave(); rrender(true); rreport('start');
      });
    }

    /* ---- the incident report, the formula sheet, the Results Board ---- */
    function briefHTML() {   // the two halves of the incident report
      var B = R.brief;
      if (B.left) return [blocks(B.left), blocks(B.right)];
      var qs = B.questions.slice();
      if (S.size === 7 && B.question3of7) qs[2] = B.question3of7;
      return [B.story.map(para).join('') + list(qs, 'ol') + '<h3 class="subhead">' + B.trackHead + '</h3>' + figure(B.figure) + list(B.track, 'ol'),
        '<h3 class="subhead">' + B.factsHead + '</h3>' + list(B.facts, 'ul') + '<h3 class="subhead">' + B.howHead + '</h3>' + list(B.how, 'ul')];
    }
    function renderBrief() {
      var B = R.brief, H = briefHTML();
      app.innerHTML = '<section class="screen question" aria-labelledby="q-title"><h2 id="q-title" class="q-title" tabindex="-1">' + esc(B.title) + '</h2><div class="cols"><div class="briefing">' + H[0] + '</div>' +
        '<div class="console">' + H[1] + '<div class="words"><label for="tx-prediction"><b>' + B.predictionHead + '</b> ' + B.prediction + '</label>' + area('prediction', false) + '</div>' +
        '<div class="next-row"><button type="button" class="btn btn-go" data-next="1">' + esc(B.start) + '</button></div></div></div></section>';
      wire();
    }
    function formulaHTML() {
      var F = R.formula;
      if (F.blocks) return '<div class="datalist">' + blocks(F.blocks) + '</div>';
      return para(F.intro) + '<ul class="formulae">' + F.lines.map(function (l) { return '<li><span>' + rt(l[0]) + ',</span> <span class="sym">' + rt(l[1]) + '</span></li>'; }).join('') + '</ul>' + para(F.after);
    }
    function boardLines(Ls) {
      var h = '';
      Ls.forEach(function (L) {
        var s = ls(L.id);
        if (!s.ok || s.filled || s.own) return;
        L.parts.forEach(function (p, i) {
          if (p.k !== 'number' || !p.board || !s.entry || !s.entry[i]) return;
          var pf = L.parts[1] && L.parts[1].pf ? ' · ' + (s.entry[1] === 'p' ? t('pass') : t('fail')) : '';
          h += '<li><span>' + p.board + '</span> <b>' + shownNumber(s.entry[i]) + (p.post != null ? '\u00a0' + p.post : p.unit ? (p.unit === '%' ? '%' : '\u00a0' + p.unit) : '') + pf + '</b></li>';
        });
      });
      return h;
    }
    function boardHTML() {
      var out = '';
      for (var k = 1; k <= Math.min(S.at, REP); k++) {
        var Ls = [];
        if (k <= N) steps(k).forEach(function (st) { if (st) Ls = Ls.concat(st.locks); }); else Ls = repLocks();
        var h = boardLines(Ls);
        if (h) out += '<h3 class="subhead">' + esc(k <= N ? t('round', { n: k }) : t('safety')) + '</h3><ul class="results">' + h + '</ul>';
      }
      return para(R.board.intro) + (out || '<p class="board-empty">' + esc(R.board.empty) + '</p>');
    }
    var dlg = null;
    function sheet(title, html, wide) {
      if (!dlg) { dlg = document.createElement('dialog'); dlg.setAttribute('aria-labelledby', 'board-title'); document.body.appendChild(dlg); }
      dlg.className = 'board' + (wide ? '' : ' board-narrow');
      dlg.innerHTML = '<div class="board-head"><h2 id="board-title">' + esc(title) + '</h2><button type="button" class="btn btn-small btn-ghost" data-close>' + esc(t('close')) + '</button></div>' + html;
      dlg.querySelector('[data-close]').addEventListener('click', function () { dlg.close(); });
      if (!dlg.open) { if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', ''); }
      dlg.scrollTop = 0;
      dlg.querySelector('[data-close]').focus();
    }
    function area(key, locked) {
      return '<textarea id="tx-' + key + '" data-text="' + key + '" rows="3" maxlength="1200"' + (locked ? ' readonly' : '') + '>' + esc(S.texts[key] || '') + '</textarea>';
    }

    /* ---- a lock ---- */
    function left(s) { return s.until ? Math.ceil((s.until - Date.now()) / 1000) : 0; }
    function lockHTML(L, o) {   // o: {label: id of a text that names a box with no label of its own, waiting, own: a value filled in, row}
      LK[L.id] = L;
      var s = ls(L.id), done = !!s.ok, e = done ? s.entry || [] : S.drafts[L.id] || [], dis = done ? ' disabled' : '', one = L.parts.length === 1;
      if (o.waiting) return '<div class="box is-waiting" data-id="' + L.id + '">' + (L.parts[0].label ? '<p class="part-label">' + L.parts[0].label + '</p>' : '') + '<p class="step-wait">' + esc(o.waiting) + '</p></div>';
      var parts = L.parts.map(function (p, i) {
        var dom = 'lk-' + L.id + '-' + i, v = e[i], lab = p.label || (p.how ? t(p.how === 'from' ? 'from' : 'how') : p.pf ? t('passFail') : '');
        if (p.k === 'number' || p.k === 'text') {
          var fixed = i === 0 && o.own != null && !done;
          if (fixed) v = o.own;
          var by = p.post != null ? '<span class="post" id="' + dom + '-u">' + (p.post ? '<b>' + p.post + '</b>' : '') + (p.note ? (p.post ? p.note.charAt(0) === '(' ? ' ' : ', ' : '') + p.note : '') + '</span></div>' : '';
          return '<div class="part">' + (p.label ? '<label class="part-label" for="' + dom + '">' + lab + '</label>' : '') + (by ? '<div class="entry">' : '') + '<input id="' + dom + '" class="answer' + (p.k === 'text' ? ' answer-code' : '') + '" type="text" ' +
            (p.k === 'text' ? 'autocapitalize="characters" maxlength="14"' : 'inputmode="' + (p.sign ? 'text' : 'decimal') + '"') + (p.label ? '' : ' aria-labelledby="' + o.label + '"') + (by ? ' aria-describedby="' + dom + '-u"' : '') +
            ' autocomplete="off" spellcheck="false" value="' + esc(done && p.k === 'number' && v ? shownNumber(v) : v || '') + '"' + dis + (fixed ? ' readonly' : '') + '>' + by + '</div>';
        }
        var many = p.k === 'ticks', long = p.options.some(function (x) { return x[1].length > 26; });
        return '<fieldset class="part picker' + (p.pf ? ' pf' : '') + (!lab ? ' bare' : '') + '"' + (lab ? '' : ' aria-labelledby="' + o.label + '"') + '>' + (lab ? '<legend' + (p.pf ? ' class="sr"' : '') + '>' + lab + '</legend>' : '') +
          '<div class="' + (long ? 'choice-list' : 'seg') + '">' + order(p).map(function (x) {
            var on = many ? (v || []).indexOf(x[0]) >= 0 : v === x[0];
            return '<label class="seg-opt' + (many ? ' tick' : '') + '"><input type="' + (many ? 'checkbox' : 'radio') + '" name="' + dom + '" value="' + x[0] + '"' + (on ? ' checked' : '') + dis + '><span>' + (/</.test(x[1]) ? '<bdi>' + x[1] + '</bdi>' : x[1]) + '</span></label>';
          }).join('') + '</div></fieldset>';
      }).join('');
      var l = left(s), after = done && L.seals && S.keys[L.id] ? unseal(S.keys[L.id], L.seals) : done && L.opens ? L.opens : '';
      return '<div class="box' + (done ? ' is-open' : '') + (one ? ' one' : '') + (o.row ? ' row' : '') + '" data-id="' + L.id + '"><div class="parts">' + parts + '</div>' +
        (done ? '' : '<button type="button" class="btn btn-unlock" data-unlock="' + L.id + '"' + (l > 0 ? ' disabled data-closed' : '') + '>' + esc(l > 0 ? t('closedFor', { s: l }) : t('check')) + '</button>') +
        '<p class="lock-msg' + (done ? ' ok' + (s.filled ? ' filled' : '') : s.msg ? ' bad' : '') + '">' + esc(done ? (s.teacher ? t('openedByTeacher') : s.filled ? t(L.filledAs || 'filled') : t('correct')) : s.msg || '') + '</p>' +
        (after ? '<p class="code-piece note">' + after + '</p>' : '') + '</div>';
    }
    function order(p) {   // the options in this device's order
      var k = p.rot ? (S.player - 1) % p.options.length : 0;
      return p.options.slice(k).concat(p.options.slice(0, k));
    }
    function ahead(st) {   // R.ahead: a step that waits also says what its boxes will ask for, so a value can be asked for early
      var a = [];
      st.locks.forEach(function (L) { L.parts.forEach(function (p) { if (p.label) a.push(p.label); }); });
      return (st.locks.some(function (L) { return L.collect; }) ? '<p class="collect-line">' + esc(t('collect')) + '</p>' : '') + (a.length ? list(a, 'ul') : '');
    }
    function stepHTML(st, waiting) {
      var done = stepOpen(st), id = 'st-' + st.n, col = st.locks.some(function (L) { return L.collect; });
      var tx = st.text ? '<p class="step-text" id="' + id + '">' + rt(st.text) + '</p>' : '', body = '', ready = st.locks.every(function (L) { return !L.collect || isOpen(L); }), said = false;
      if (waiting) body = (R.ahead ? ahead(st) : '') + '<p class="step-wait">' + esc(waiting) + '</p>';
      else st.locks.forEach(function (L) {
        if (L.collect && !said) { said = true; body += '<p class="collect-line">' + esc(t('collect')) + '</p>'; }
        body += lockHTML(L, { label: id, waiting: !L.collect && col && !ready ? t('boxWaits') : null });
      });
      return '<div class="lock step-card' + (done ? ' is-open' : '') + (waiting ? ' is-waiting' : '') + '"><div class="lock-head">' + (done ? SVG_OPEN : SVG_LOCK) + '<h3 class="lock-prompt">' + esc(t('step', { n: st.n })) + '</h3></div>' + tx + body + '</div>';
    }

    /* ---- checking an answer ---- */
    function typed(p, v) {   // the number in this box, as text
      v = String(v);
      return numText(p.dc && v.indexOf('.') < 0 && v.split(',').length === 2 ? v.replace(',', '.') : v);
    }
    function numOf(p, v) { var m = typed(p, v); return m === null ? null : parseFloat(m); }
    function partCanon(p, v) {
      if (p.k === 'number') { var x = numOf(p, v); return x === null ? null : numCanon(x, p.dp); }
      if (p.k === 'text') return String(v).toUpperCase().replace(/[^A-Z0-9]/g, '') || null;
      if (p.k === 'ticks') return v.slice().sort().join('+');
      return v;
    }
    function inList(hs, x) { for (var i = 0; i < hs.length; i += 10) if (hs.substr(i, 10) === x) return i / 10; return -1; }
    function h10() { return hsh.apply(null, arguments).slice(0, 10); }
    function read(L, box) {
      return L.parts.map(function (p, i) {
        var dom = 'lk-' + L.id + '-' + i;
        if (p.k === 'number' || p.k === 'text') return box.querySelector('[id="' + dom + '"]').value;
        var on = [].map.call(box.querySelectorAll('input[name="' + dom + '"]:checked'), function (c) { return c.value; });
        return p.k === 'ticks' ? on : on[0] || null;
      });
    }
    function tryLock(L, box) {
      var s = S.locks[L.id] || {}, m = box.querySelector('.lock-msg'), e = read(L, box), need = null;
      if (s.ok || left(s) > 0) return;
      L.parts.forEach(function (p, i) {
        if (need) return;
        if (p.k === 'number' || p.k === 'text') { if (!e[i].trim() || partCanon(p, e[i]) === null) need = 'empty'; }
        else if (p.k === 'ticks') { if (p.count ? e[i].length !== p.count : !e[i].length) need = p.count ? 'tickThree' : 'tickOne'; }
        else if (!e[i]) need = 'pickAll';
      });
      if (need) { m.className = 'lock-msg'; m.textContent = t(need); live.textContent = t(need); return; }
      var cs = e.map(function (v, i) { return partCanon(L.parts[i], v); }), canon = cs.join('|'), ki = L.key ? S.keys[L.key] || '' : '';
      var at = inList(L.ok.h, h10(R.salt, L.id, ki, canon));
      s.entry = e;
      if (at >= 0) {
        s.ok = true; delete s.msg; delete s.until;
        if (L.ok.w) S.keys[L.id] = hx(L.ok.w.substr(at * 32, 32), hsh(R.salt, 'w', L.id, ki, canon).slice(0, 32));
        L.parts.forEach(function (p, i) { if (p.fix) e[i] = (+cs[i] / Math.pow(10, p.dp)).toFixed(p.dp); });
        if (box.querySelector('input.answer[readonly]')) s.own = true;
        S.locks[L.id] = s; delete S.drafts[L.id];
        rsave(); rrender(false); rreport('ok');
        var nb = boxOf(L.id); if (nb) nb.classList.add('just-opened');
        live.textContent = t('correct');
        focusNext(L.id);
        return;
      }
      var code = null;
      if (L.rule) code = ruleCode(L, e, cs, canon, ki);
      else (L.slips || []).some(function (g, i) {
        var c = g.p < 0 ? canon : g.dp != null ? numCanon(firstNumber(e[g.p]), g.dp) : cs[g.p];
        var x = g.p < 0 ? h10(R.salt, L.id, 's' + i, ki, c) : h10(R.salt, L.id, 's' + i, c);
        if (inList(g.h, x) >= 0) code = g.m;
        return !!code;
      });
      if (!code && !L.rule && L.r && inList(L.r, h10(R.salt, L.id, 'r', canon)) >= 0) code = 'R-1';
      if (!code && L.ownHint && box.querySelector('input.answer[readonly]')) code = L.ownHint;   // the value is the student's own, already filled in
      s.msg = msg(code || L.hint) + (L.tail ? ' ' + msg(L.tail) : '') + (code === 'R-1' && L.close ? ' ' + t(L.close) : '');
      if (L.lockout) s.until = Date.now() + L.lockout * 1000;
      S.tries[L.id] = (S.tries[L.id] || 0) + 1;
      S.locks[L.id] = s; S.drafts[L.id] = e;
      rsave(); rreport('wrong'); rrender(false);
      live.textContent = s.msg;
      var b2 = boxOf(L.id);
      if (b2) { b2.classList.add('wrong'); var f = b2.querySelector('input:not([disabled]):not([readonly])'); if (f) f.focus({ preventScroll: true }); }
    }
    /* Which message a wrong entry gets where a room's messages go by rule (L.rule). null: the step's own.
       calc: for the first number that is wrong: R-1 (an accepted answer to fewer figures: L.r), R-2 (a right answer with a minus sign), a
             planned slip, R-3 (the right figures with another power of ten), a near miss (L.late), a negative answer (L.neg); if every
             number is right, a slip of the whole entry (p: -1)
       box:  a Collect box or a row: a slip of the whole entry, then R-1; both only when everything else in the box is right
       L.a: the accepted entries of each number, where a lock has more than one part. L.count: a whole number that is counted, so no R-3 */
    function ruleCode(L, e, cs, canon, ki) {
      var bad = false, code = null, calc = L.rule === 'calc';
      function hit(hs, tag, c) { return !!hs && inList(hs, h10(R.salt, L.id, tag, c)) >= 0; }
      function figures(s) {   // how many significant figures it may have been rounded to: zeros at the end of a whole number are doubtful
        var d = s.replace(/[-.]/g, '').replace(/^0+/, ''), out = [];
        if (s.indexOf('.') >= 0) return [d.length];
        for (var n = d.replace(/0+$/, '').length; n <= d.length; n++) out.push(n);
        return out.concat('w');
      }
      function fewer(i, s, rest) { return !!(L.r || [])[i] && figures(s).some(function (n) { return hit(L.r[i], 'r' + i, n + '|' + numCanon(parseFloat(s), 6) + rest); }); }
      function takes(i, c) { return L.a ? hit(L.a[i], 'a' + i, c) : inList(L.ok.h, h10(R.salt, L.id, ki, c)) >= 0; }
      function listed(G, tag, i, x) { G = G || []; for (var j = 0; j < G.length; j++) if (G[j].p === i && hit(G[j].h, tag + j, numCanon(x, G[j].dp))) return G[j].m; return null; }
      function whole() { var m = null; (L.slips || []).some(function (g, j) { if (g.p < 0 && inList(g.h, h10(R.salt, L.id, 's' + j, ki, canon)) >= 0) m = g.m; return !!m; }); return m; }
      if (!calc) return whole() || (fewer(0, typed(L.parts[0], e[0]), '|' + cs.slice(1).join('|')) ? 'R-1' : null);
      L.parts.forEach(function (p, i) {
        if (code || p.k !== 'number' || takes(i, cs[i])) return;
        var s = typed(p, e[i]), x = parseFloat(s), minus = s.charAt(0) === '-', q;
        bad = true;
        if (fewer(i, s, '')) code = 'R-1';
        else if (minus && (takes(i, numCanon(-x, p.dp)) || fewer(i, s.slice(1), ''))) code = 'R-2';
        else code = listed(L.slips, 's', i, x);
        if (!code && x && !L.count) for (q = -27; q <= 27; q++) if (q && takes(i, numCanon(parseFloat(s + 'e' + q), p.dp))) { code = 'R-3'; break; }
        code = code || listed(L.late, 'l', i, x) || (x < 0 && L.neg) || null;
      });
      return code || (bad ? null : whole());
    }
    function boxOf(id) { return app.querySelector('.box[data-id="' + id + '"]'); }
    function focusNext(id) {
      var all = [].slice.call(app.querySelectorAll('.box, [data-next]')), i = all.indexOf(boxOf(id)), f = null;
      all.slice(i + 1).concat(all.slice(0, i)).some(function (b) {
        f = b.matches('[data-next]') ? b : b.matches('.is-open, .is-waiting') ? null : b.querySelector('input:not([disabled]):not([readonly])');
        return !!f;
      });
      if (f) f.focus();
    }
    function wire() {
      app.querySelectorAll('.box').forEach(function (box) {
        var L = LK[box.dataset.id], b = box.querySelector('[data-unlock]');
        if (!b) return;
        b.addEventListener('click', function () { tryLock(L, box); });
        box.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.matches('input')) { e.preventDefault(); tryLock(L, box); } });
        var keep = function () { S.drafts[L.id] = read(L, box); rsave(); };   // what is typed but not checked survives another box opening, or a reload
        box.addEventListener('input', keep); box.addEventListener('change', keep);
      });
      app.querySelectorAll('[data-text]').forEach(function (a) { a.addEventListener('input', function () { S.texts[a.dataset.text] = a.value; rsave(); }); });
      app.querySelectorAll('[data-extra]').forEach(function (b) { b.addEventListener('click', function () { S.extra = b.dataset.extra; rsave(); rrender(true); }); });
      app.querySelectorAll('[data-next]').forEach(function (b) {
        b.addEventListener('click', function () {
          var to = +b.dataset.next, was = S.at;
          if (to > S.at) S.at = to;
          if (S.at === SENT && !S.finished) S.finished = Date.now();
          go(to);
          if (S.at > was) rreport(to === SENT ? 'finish' : 'next');
        });
      });
    }

    /* ---- a round ---- */
    function renderRound(k) {
      var C = card(k), past = k < S.at, ok = true, foot = '';
      var html = steps(k).map(function (st, i) {
        if (!st) { ok = false; return ''; }
        var h = stepHTML(st, ok ? null : t('stepWaits', { p: i }));
        ok = ok && stepOpen(st);
        return h;
      }).join('');
      var pw = C.piece || k === N && (D().pieces || {})[S.size + '-' + S.player], pc = ok && pw ? sealed(pw) : null;
      if (ok && k < N && !past) foot = '<div class="done-box"><p>' + esc(t('roundDone', { n: k })) + '</p><button type="button" class="btn btn-go" data-next="' + (k + 1) + '">' + esc(t('startRound', { n: k + 1 })) + '</button></div>';
      if (pc) foot = '<div class="done-box"><p class="code-piece">' + esc(t('piece', { c: pc.c, pos: UI.positions[pc.pos - 1] })) + '</p>' + (past ? '' : '<p>' + esc(t('pieceMore')) + '</p><button type="button" class="btn btn-go" data-next="' + REP + '">' + esc(t('openReport')) + '</button>') + '</div>';
      var hold = me().holds ? '<div class="holds"><h3 class="subhead">' + esc(R.holds.title) + '</h3>' + me().holds.map(function (x) { var q = open_(S.version + '.sheet' + x, D().sheets[x]); return typeof q === 'string' ? '<p>' + q + '</p>' : blocks(q); }).join('') + (R.holds.after ? '<p>' + esc(R.holds.after) + '</p>' : '') + '</div>' : '';
      app.innerHTML = '<section class="screen question" aria-labelledby="q-title">' + resumeHTML() + '<h2 id="q-title" class="q-title" tabindex="-1">' + esc(t('roundTitle', { n: k, title: C.title })) + '</h2>' + reading(past) +
        '<div class="cols"><div class="briefing stay">' + scene(C.scene) + (C.body ? blocks(C.body) : para(C.intro) + (C.facts ? list(C.facts, 'ul') : '')) + hold + '</div><div class="console">' + html + foot +
        '<div class="lock waitbox words"><label for="tx-wait' + k + '"><b>' + esc(t('wait')) + '</b> ' + rt(C.wait) + '</label>' + area('wait' + k, past) + '<p class="small-note">' + esc(t('notMarked')) + '</p></div></div></div>' +
        (ok || past ? '' : teacherBox()) + '</section>';
      wire(); wireTeacher();
    }
    function reading(past) {
      return past ? '<p class="viewing">' + esc(t('reading')) + ' <button type="button" class="btn btn-small btn-ghost" data-next="' + S.at + '">' + esc(t('backTo', { x: S.at === SENT ? UI.sentBack || 'your report' : name(S.at) })) + '</button></p>' : '';
    }
    function resumeHTML() {
      if (!resumed) return '';
      resumed = false;
      return '<div class="resume"><span>' + esc(t('resume')) + '</span></div>';
    }

    /* ---- the report every device fills in ---- */
    function from(ref) {   // [lock id, part] of a step on this device: its value, if that step is open
      var s = ref && ls(ref[0]);
      return s && s.ok && s.entry && s.entry[ref[1]] ? s.entry[ref[1]] : null;
    }
    function fillIn(Ls) {   // a box whose value (or every value) is already on this device's board opens by itself
      Ls.forEach(function (L) {
        var ref = isOpen(L) ? null : (L.fill || {})[S.player];
        if (!ref) return;
        var v = (Array.isArray(ref[0]) ? ref : [ref]).map(from);
        if (v.every(function (x) { return x != null; })) { S.locks[L.id] = { ok: true, filled: true, entry: v }; rsave(); }
      });
    }
    function fillBoxes() { rows().forEach(function (r) { fillIn((r.collect || []).concat(r.lock)); }); }
    function renderReport() {
      var P = rep(), past = S.at > REP, ok = isOpen(P.code.lock), wait = t('sectionWaits');
      if (ok) fillBoxes();
      var sec = function (title, body, done, waits) {
        return '<div class="lock step-card' + (done ? ' is-open' : '') + (waits ? ' is-waiting' : '') + '"><div class="lock-head">' + (done ? SVG_OPEN : SVG_LOCK) + '<h3 class="lock-prompt">' + esc(title) + '</h3></div>' + (waits ? '<p class="step-wait">' + esc(wait) + '</p>' : body) + '</div>';
      };
      var tx = function (id, s) { return '<p class="step-text" id="' + id + '">' + s + '</p>'; };
      var html = sec(P.code.title, tx('rp-code', P.code.text) + lockHTML(P.code.lock, {}), ok, false);
      var E = P.evidence, evid = E.groups.map(function (g) {
        return '<h4 class="subhead">' + esc(g.head) + '</h4>' + g.rows.map(function (r) {
          var cs = r.collect || [], ready = cs.every(isOpen);
          return (r.intro ? '<p class="step-text">' + r.intro + '</p><p class="collect-line">' + esc(t('collect')) + '</p>' : '') + cs.map(function (L) { return lockHTML(L, { row: true }); }).join('') +
            lockHTML(r.lock, { row: true, own: from((r.own || {})[S.player]), waiting: ready ? null : t('boxWaits') });
        }).join('');
      }).join('');
      var eok = ok && rows().every(function (r) { return isOpen(r.lock); });
      html += sec(E.title, tx('rp-ev', E.text) + evid, eok, !ok);
      var B = P.budget, tk = B && isOpen(B.ticks), V3 = B && sealed(B.after), bok = B ? tk && V3 && isOpen(V3.lock) : eok;
      if (B) html += sec(B.title, tx('rp-tick', B.text) + lockHTML(B.ticks, { label: 'rp-tick' }) + (V3 ? tx('rp-val', V3.text) + lockHTML(V3.lock, {}) : ''), bok, !eok);
      var V = P.verdict, A = sealed(V.after);
      html += sec(V.title, (V.text ? tx('rp-verdict', V.text) : '') + (V.judge ? lockHTML(V.lock, {}).replace('<fieldset', '<p class="step-text">' + esc(V.judge) + '</p><fieldset') : lockHTML(V.lock, {})) + (A ? '<p class="code-piece note">' + esc(A.accepted) + '</p>' : ''), isOpen(V.lock), !bok);
      if (A) {
        var done = !A.back || isOpen(A.back.lock);
        if (A.back) html += sec(A.back.title, tx('rp-back', A.back.text) + lockHTML(A.back.lock, { label: 'rp-back' }), done, false);
        html += '<div class="lock waitbox words"><h3 class="lock-prompt">' + esc(A.words.title) + '</h3><label for="tx-words">' + A.words.text + '</label>' + area('words', past) + '</div>';
        if (done && !past) html += '<div class="done-box"><button type="button" class="btn btn-go" data-next="' + SENT + '">' + esc(A.send) + '</button></div>';
      }
      app.innerHTML = '<section class="screen question" aria-labelledby="q-title">' + resumeHTML() + '<h2 id="q-title" class="q-title" tabindex="-1">' + esc(P.title) + '</h2>' + reading(past) +
        '<div class="cols report-cols"><div class="briefing stay">' + scene('review') + '<h3 class="subhead board-h">' + esc(R.board.title) + '</h3>' + boardHTML() + '</div><div class="console">' + html + '</div></div>' + (past || A && (!A.back || isOpen(A.back.lock)) ? '' : teacherBox()) + '</section>';
      wire(); wireTeacher();
    }

    /* ---- teacher unlock: opens the first box on this screen that isn't open yet, with the Master Map's value in it ---- */
    function teacherBox() {
      return '<details class="teacher"><summary>' + esc(t('teacherLink')) + '</summary><div class="teacher-row"><label for="tp">' + esc(t('teacherPrompt')) + '</label>' +
        '<input id="tp" type="password" autocomplete="off"><button type="button" class="btn btn-small" data-teacher>' + esc(t('teacherOpen')) + '</button></div><p class="lock-msg" aria-live="polite"></p></details>';
    }
    function wireTeacher() {
      var tb = app.querySelector('[data-teacher]'), tp = app.querySelector('#tp');
      if (!tb) return;
      var goT = function () {
        var m = tb.parentNode.nextElementSibling, pass = tp.value.trim().toLowerCase(), b = app.querySelector('.box:not(.is-open):not(.is-waiting)');
        if (h16(R.salt, 'teacher', pass) !== R.teacherHash) { m.className = 'lock-msg bad'; m.textContent = t('teacherWrong'); tp.select(); return; }
        if (!b) return;
        var L = LK[b.dataset.id], K = hx(L.wt, hsh(R.salt, 'w', L.id, 'teacher', pass).slice(0, 32));
        if (L.ok.w) S.keys[L.id] = K;
        S.locks[L.id] = { ok: true, teacher: true, entry: JSON.parse(unseal(K, L.ans)) };
        S.teacher.push(L.id); delete S.drafts[L.id];
        rsave(); rrender(false); rreport('teacher');
        var d = app.querySelector('details.teacher'); if (d) { d.open = true; d.querySelector('input').focus(); }
      };
      tb.addEventListener('click', goT);
      tp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); goT(); } });
    }

    /* ---- the last screen ---- */
    function whereIs(id) {   // "Round 2, step 3", or the report's part
      var out = '', P = rep();
      for (var k = 1; k <= N; k++) steps(k).forEach(function (st) { if (st) st.locks.forEach(function (L) { if (L.id === id) out = t('stepName', { r: k, n: st.n }); }); });
      if (out) return out;
      var B = P.budget, b = B && sealed(B.after), v = sealed(P.verdict.after), part = id === P.code.lock.id ? P.code : id === P.verdict.lock.id ? P.verdict : v && v.back && id === v.back.lock.id ? v.back : B && (id === B.ticks.id || b && id === b.lock.id) ? B : P.evidence;
      for (var x in v && v.extras) if (extraSteps(v.extras[x]).some(function (st) { return st.locks.some(function (L) { return L.id === id; }); })) return v.extras[x].title;
      return t('safety') + ', ' + part.title.replace(/^\d\. /, '').replace(/^T/, 't');
    }
    function stageLocks(k) { var o = []; if (k <= N) steps(k).forEach(function (st) { if (st) o = o.concat(st.locks); }); else o = repLocks(); return o; }
    function stageTries(k) { return stageLocks(k).reduce(function (a, L) { return a + (S.tries[L.id] || 0); }, 0); }
    // from the Master Map's value of every number this device worked out in its rounds, so any accepted answer gives the same code
    function roundsCode() {
      var out = [];
      for (var k = 1; k <= N; k++) stageLocks(k).forEach(function (L) {
        if (!L.chk) return;
        if (ls(L.id).teacher || !S.keys[L.id]) { out.push('T'); return; }
        JSON.parse(unseal(S.keys[L.id], L.ans)).forEach(function (a, i) { if (L.parts[i].k === 'number') out.push(String(firstNumber(a))); });
      });
      var hex = hsh.apply(null, [R.salt, 'check', S.version, S.size, S.player].concat(out)), A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', c = '';
      for (var i = 0; i < 6; i++) c += A[parseInt(hex.substr(i * 2, 2), 16) % 32];
      return c;
    }
    function said(key) { var x = (S.texts[key] || '').trim(); return x ? esc(x).replace(/\n/g, '<br>') : '<span class="nothing">' + esc(t('nothing')) + '</span>'; }
    function renderSent() {
      var F = (sealed(rep().verdict.after) || {}).final || R.final, tries = '', waits = '', row = function (k, v, cls) { return '<tr' + (cls ? ' class="' + cls + '"' : '') + '><th scope="row">' + esc(t(k)) + '</th><td>' + v + '</td></tr>'; };
      for (var k = 1; k <= REP; k++) tries += '<span class="try"><b>' + esc(k <= N ? t('round', { n: k }) : t('safety')) + '</b> ' + stageTries(k) + '</span>';
      for (k = 1; k <= N; k++) waits += '<p><b>' + esc(t('round', { n: k })) + '.</b> <span class="asked">' + rt(card(k).wait) + '</span><br>' + said('wait' + k) + '</p>';
      app.innerHTML = '<section class="screen report" aria-labelledby="q-title"><h2 id="q-title" class="q-title" tabindex="-1">' + esc(F.title) + '</h2>' +
        '<div class="cols"><div class="console"><p class="report-show">' + esc(F.show) + '</p><table class="report-table">' +
        row('rTeam', esc(S.team)) + row('rName', esc(S.name) + ' &middot; ' + esc(t('playerOption', { p: S.player }))) + row('rVersion', esc(S.version)) + row('rSize', String(S.size)) +
        row('rFinished', esc(when(S.finished))) + row('rTime', esc(duration(S.finished - S.started))) + row('rTries', '<span class="tries">' + tries + '</span>') +
        row('rTeacher', esc(S.teacher.length ? S.teacher.map(whereIs).filter(function (x, i, a) { return a.indexOf(x) === i; }).join('; ') : t('none')), S.teacher.length ? 'flag' : '') +
        row('rCode', '<span class="check-code">' + roundsCode() + '</span>') + '</table>' + (F.more ? '<div class="done-box more"><p>' + F.more.text + '</p>' + F.more.buttons.map(function (b) { return '<button type="button" class="btn btn-go" data-extra="' + b[0] + '">' + esc(b[1]) + '</button> '; }).join('') + '</div>' : '') + '</div>' +
        '<div class="briefing">' + scene('final') + '<div class="beside"><div><h3 class="subhead">' + esc(t('rPrediction')) + '</h3><p>' + said('prediction') + '</p></div><div><h3 class="subhead">' + esc(t('rWords')) + '</h3><p>' + said('words') + '</p></div></div>' + (F.found ? '<p class="code-piece note found">' + F.found + '</p>' : '') +
        '<h3 class="subhead">' + esc(t('rWaits')) + '</h3>' + waits +
        '<div class="words extension"><label for="tx-extension"><b>' + esc(F.extensionHead) + '</b> ' + rt(F.extension) + '</label>' + area('extension', false) + '</div></div></div></section>';
      wire();
    }

    /* ---- extra screens, opened from the last one: optional, sealed with the verdict's key, never needed for the check code ---- */
    function extraSteps(X) { return X.steps.filter(function (st) { return !st.who || st.who.indexOf(S.player) >= 0; }); }
    function renderExtra() {
      var X = sealed(rep().verdict.after).extras[S.extra], sts = extraSteps(X), ok = true, card = (X.cards || []).filter(function (c) { return c.who.indexOf(S.player) >= 0; })[0];
      var html = sts.map(function (st, i) {
        if (ok) fillIn(st.locks);
        var q = {}, k, done = ok && stepOpen(st);
        if (!ok && st.hide) return '';
        for (k in st) q[k] = st[k];
        q.n = i + 1;
        var h = stepHTML(q, ok ? null : t('stepWaits', { p: i })) + (done && st.sums ? '<p class="code-piece note sums">' + sums(st) + '</p>' : '');
        ok = done;
        return h;
      }).join('');
      app.innerHTML = '<section class="screen question" aria-labelledby="q-title">' + resumeHTML() + '<h2 id="q-title" class="q-title" tabindex="-1">' + esc(X.title) + '</h2>' +
        '<div class="cols"><div class="briefing stay">' + scene(X.scene) + blocks(X.body) + (card ? blocks(card.body) : '') + '</div><div class="console">' + html + '<div class="done-box"><button type="button" class="btn btn-go" data-next="' + SENT + '">' + esc(t('backTo', { x: UI.sentBack })) + '</button></div></div></div>' + (ok ? '' : teacherBox()) + '</section>';
      wire(); wireTeacher();
    }
    function sums(st) {   // the page adds the values in the boxes: {0}, {1} ... are the groups' sums and {t} the total of the groups in total
      var tenth = function (x) { return String(Math.round(x * 10) / 10); };
      var g = st.sums.of.map(function (a) { return a.reduce(function (s, i) { return s + firstNumber(ls(st.locks[i].id).entry[0]); }, 0); }), out = st.sums.text;
      g.forEach(function (x, i) { out = out.replace('{' + i + '}', tenth(x)); });
      return out.replace('{t}', tenth(st.sums.total.reduce(function (s, i) { return s + g[i]; }, 0)));
    }

    /* ---- live progress to the teacher screen (12d): stages 1 to N are the rounds, N + 1 the report once it is sent ---- */
    function rreport(ev) {
      if (!LESSON || !S.player) return;
      var done = [], tries = {}, teach = [], at = 0;
      for (var k = 1; k <= Math.min(S.at, REP); k++) {
        if (k <= N ? roundOpen(k) : S.at === SENT) done.push(k);
        tries[k] = stageTries(k);
        if (stageLocks(k).some(function (L) { return ls(L.id).teacher; })) teach.push(k);
      }
      while (done.indexOf(at + 1) >= 0) at++;
      var body = JSON.stringify({ lesson: LESSON, room: R.room, ev: ev, team: S.team, size: S.size, player: S.player, system: t('versionTag', { v: S.version }), at: at, done: done, tries: tries, teacher: teach, started: S.started || 0, finished: S.finished || 0 });
      try { fetch(PURL, { method: 'POST', mode: 'no-cors', keepalive: true, headers: { 'Content-Type': 'text/plain' }, body: body }).catch(function () {}); } catch (e) {}
    }
    if (LESSON) setInterval(function () { if (!document.hidden) rreport('beat'); }, 30000);

    /* ---- page ---- */
    function rrender(focus) {
      if (S.screen > S.at || S.at && !S.screen) S.screen = S.at;
      LK = {};
      renderStrip();
      if (!S.player) renderWelcome();
      else if (!S.at) renderBrief();
      else if (S.screen <= N) renderRound(S.screen);
      else if (S.screen === REP) renderReport();
      else if (S.extra) renderExtra();
      else renderSent();
      var tools = document.getElementById('room-tools');
      tools.hidden = !S.player;
      tools.querySelector('.case-tag').textContent = S.player ? t('tag', { v: S.version, n: S.size }) : '';
      if (focus) {
        var hd = app.querySelector('.q-title');
        if (hd) hd.focus({ preventScroll: true });
        window.scrollTo(0, 0);
      }
    }
    setInterval(function () {   // lockout countdowns
      app.querySelectorAll('[data-closed]').forEach(function (b) {
        var l = left(ls(b.dataset.unlock));
        if (l > 0) b.textContent = t('closedFor', { s: l });
        else { b.disabled = false; b.removeAttribute('data-closed'); b.textContent = t('check'); }
      });
    }, 500);

    (function tools() {
      var tl = document.getElementById('room-tools');
      tl.innerHTML = (LESSON ? '<span class="lesson-tag" title="This game is reporting to your teacher\'s screen">' + esc(t('lessonTag', { c: LESSON })) + '</span>' : '') +
        '<span class="case-tag"></span><button type="button" class="btn btn-small" data-sheet="board">' + esc(t('board')) + '</button>' +
        '<button type="button" class="btn btn-small btn-ghost" data-sheet="formula">' + esc(t('formula')) + '</button><button type="button" class="btn btn-small btn-ghost" data-sheet="brief">' + esc(t('brief')) + '</button>' +
        '<button type="button" class="btn btn-small btn-ghost" data-restart>' + esc(t('restart')) + '</button>' +
        '<div class="confirm" hidden><p>' + esc(t('restartConfirm')) + '</p><button type="button" class="btn btn-small btn-danger" data-yes>' + esc(t('confirmRestart')) + '</button><button type="button" class="btn btn-small btn-ghost" data-no>' + esc(t('cancel')) + '</button></div>';
      tl.classList.add('many');
      tl.addEventListener('click', function (e) {
        var b = e.target.closest('[data-sheet]');
        if (!b) return;
        if (b.dataset.sheet === 'board') sheet(R.board.title, boardHTML());
        else if (b.dataset.sheet === 'formula') sheet(R.formula.title, formulaHTML(), !!R.formula.blocks);
        else { var H = briefHTML(); sheet(R.brief.title, '<div class="cols"><div>' + H[0] + '</div><div>' + H[1] + '</div></div>', true); }
      });
      var box = tl.querySelector('.confirm'), rb = tl.querySelector('[data-restart]');
      rb.addEventListener('click', function () { box.hidden = false; rb.hidden = true; tl.querySelector('[data-no]').focus(); });
      tl.querySelector('[data-no]').addEventListener('click', function () { box.hidden = true; rb.hidden = false; rb.focus(); });
      tl.querySelector('[data-yes]').addEventListener('click', function () {
        box.hidden = true; rb.hidden = false;
        try { localStorage.removeItem(KEY); } catch (e) {}
        S = rfresh(); rrender(true);
        var f = app.querySelector('input[name=team]'); if (f) f.focus();
      });
    })();

    // a saved game that can't be shown must not leave a blank page
    try { rrender(false); } catch (e1) { S = rfresh(); rrender(false); }
    rreport('resume');
    window.__room = { state: function () { return S; }, sha256hex: sha256hex };
  }
})();
