/* Escape-room engine (Physics Workout, TODO 12c, 12 Dec 2026; case rooms added 21 Dec 2026, TODO 12l).
   One engine for every HTML escape room: a room is window.ROOM (made by build_room.py from the
   room's source on Alex's PC) plus its pictures. The room page loads engine.css, room.js, then this.
   Locks hold salted SHA-256 hashes only. The clean-up of an answer here must match build_room.py:
     number: the first number once spaces and thousands commas are removed (any other comma is a
             decimal point: 81,28), as floor(x*10^dp + 0.5 + 1e-9)
     code:   digits only        pick: the chosen letters in order
     hash:   first 16 hex of sha256(salt|lockId|canon), lockId = size-player-question-lock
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
  function firstNumber(s) {
    s = String(s).replace(/−/g, '-').replace(/\s/g, '');
    // a comma followed by exactly three digits is a thousands comma (1,012.6); any other comma is a decimal point (81,28)
    s = s.replace(/(\d),(?=\d{3}(?!\d))/g, '$1').replace(/,/g, '.');
    var m = s.match(/-?(?:\d+\.?\d*|\.\d+)/);
    return m ? parseFloat(m[0]) : null;
  }
  function canon(lock, raw) {
    if (lock.kind === 'number') {
      var x = firstNumber(raw);
      return x === null ? null : String(Math.floor(x * Math.pow(10, lock.dp) + 0.5 + 1e-9));
    }
    if (lock.kind === 'code') { var d = String(raw).replace(/\D/g, ''); return d || null; }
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
  function qDone(q) {
    var c = myCard(q);
    for (var i = 0; i < c.locks.length; i++) if (!(st.locks[lockId(q, i)] || {}).ok) return false;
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
  /* Source text: blocks split by blank lines, lines by \n; [[name table]] places a table;
     a line that is only "Something:" becomes a small sub-head. Room text is trusted (it comes from the source). */
  function rich(text, tables) {
    if (!text) return '';
    return text.split(/\n\n+/).map(function (block) {
      var m = block.trim().match(/^\[\[(\w+) table\]\]$/);
      if (m) return tables && tables[m[1]] ? table(tables[m[1]]) : '';
      var lines = block.split('\n'), head = '';
      if (/^[A-Z][^.]{0,40}:$/.test(lines[0].trim())) head = '<h4 class="subhead">' + lines.shift() + '</h4>';
      return head + (lines.length ? '<p>' + lines.join('<br>') + '</p>' : '');
    }).join('');
  }
  function figure(F) {
    if (!F) return '';
    return '<figure class="datasheet"><figcaption>' + F.caption + '</figcaption><img src="' + F.src + '" alt="" loading="lazy" decoding="async"></figure>';
  }
  function scene(key) {
    var src = R.art && R.art[key];
    return src ? '<img class="scene" src="' + src + '" alt="" decoding="async">' : '';
  }
  function alarm(text) {
    return text ? '<div class="alarm" role="alert"><span class="alarm-dot" aria-hidden="true"></span><span>' + text + '</span></div>' : '';
  }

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
      system: (R.systems[sizeKey()] || [])[st.player - 1] || '', at: st.at,
      done: QS.filter(qDone).map(function (q) { return q.n; }), tries: st.tries, teacher: st.teacher,
      started: st.started || 0, finished: st.finished || 0
    });
    try { fetch(PURL, { method: 'POST', mode: 'no-cors', keepalive: true, headers: { 'Content-Type': 'text/plain' }, body: body }).catch(function () {}); } catch (e) {}
  }
  if (R.kind === 'case') { caseRoom(); return; }   // a case room (whodunnit) has its own flow, at the end of this file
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
    app.innerHTML =
      '<section class="screen welcome">' + alarm(W.alarm) +
      '<div class="cols"><div class="briefing">' + scene('welcome') + rich(W.text) +
      '<ul class="notes">' + W.notes.map(function (n) { return '<li>' + n + '</li>'; }).join('') + '</ul></div>' +
      '<form class="console signin" novalidate>' +
      '<label class="field"><span>' + esc(t('teamName')) + '</span><input name="team" autocomplete="off" maxlength="40" value="' + esc(st.draftTeam || '') + '"></label>' +
      '<label class="field"><span>' + esc(t('yourName')) + '</span><input name="name" autocomplete="off" maxlength="40" value="' + esc(st.draftName || '') + '"></label>' +
      '<fieldset class="field"><legend>' + esc(t('teamSize')) + '</legend><div class="seg">' + sizes + '</div></fieldset>' +
      '<fieldset class="field"><legend>' + esc(t('player')) + '</legend><div class="players">' + players + '</div></fieldset>' +
      '<p class="form-msg" aria-live="polite"></p>' +
      '<button type="submit" class="btn btn-go">' + esc(t('start')) + '</button></form></div></section>';
    var form = app.querySelector('form');
    screenLink();
    form.addEventListener('change', function (e) {
      if (e.target.name === 'size') {
        st.pickSize = +e.target.value; st.draftTeam = form.team.value; st.draftName = form.name.value;
        renderWelcome();
        var r = app.querySelector('input[name=size]:checked'); if (r) r.focus();
      }
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var msg = form.querySelector('.form-msg'), team = form.team.value.trim(), name = form.name.value.trim();
      var p = form.querySelector('input[name=player]:checked');
      var bad = !team ? ['team', 'needTeam'] : !name ? ['name', 'needName'] : !p ? [null, 'needPlayer'] : null;
      if (bad) {
        msg.textContent = t(bad[1]);
        (bad[0] ? form[bad[0]] : form.querySelector('input[name=player]')).focus();
        return;
      }
      st = fresh();
      st.team = team; st.name = name; st.size = size; st.player = +p.value; st.started = Date.now();
      save(); render(true); report('start');
    });
  }

  /* ---------- a question ---------- */
  function lockHTML(q, L, li) {
    var id = lockId(q, li), s = st.locks[id] || {}, done = !!s.ok, dom = 'lk-' + q.n + '-' + li;
    var input;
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
    } else {
      input = '<input id="' + dom + '" class="answer" type="text" inputmode="decimal" autocomplete="off" spellcheck="false" value="' + esc(s.entry || '') + '"' + (done ? ' disabled' : '') + '>';
    }
    return '<div class="lock' + (done ? ' is-open' : '') + '" data-li="' + li + '">' +
      '<div class="lock-head">' + (done ? SVG_OPEN : SVG_LOCK) + '<label class="lock-prompt"' + (L.kind === 'pick' ? '' : ' for="' + dom + '"') + '>' + L.prompt + '</label></div>' +
      '<div class="lock-row">' + input + (done ? '' : '<button type="button" class="btn btn-unlock" data-unlock="' + li + '">' + esc(t('unlock')) + '</button>') + '</div>' +
      '<p class="lock-msg' + (done ? ' ok' : (s.hint ? ' bad' : '')) + '" aria-live="polite">' +
      (done ? esc(s.teacher ? t('openedByTeacher') : t('unlocked')) : (s.hint ? esc(L.hint) : '')) + '</p></div>';
  }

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
      '<div class="cols"><div class="briefing">' + scene('q' + q.n) + rich(q.intro[size], q.tables) + figure(q.figure) + '</div>' +
      '<div class="console"><h3 class="console-head">' + esc(t('yourStation')) + '</h3>' +
      '<div class="station">' + rich(card.body, card.tables) + figure(card.figure) + '</div>' +
      card.locks.map(function (L, li) { return lockHTML(q, L, li); }).join('') +
      '<div class="next-row">' + next + '</div></div></div>' +
      (review || done ? '' : teacherHTML()) + '</section>';
    wireQuestion(q, i);
  }

  function teacherHTML() {
    return '<details class="teacher"><summary>' + esc(t('teacherLink')) + '</summary>' +
      '<div class="teacher-row"><label for="tp">' + esc(t('teacherPrompt')) + '</label>' +
      '<input id="tp" type="password" autocomplete="off"><button type="button" class="btn btn-small" data-teacher>' + esc(t('teacherOpen')) + '</button></div>' +
      '<p class="lock-msg" aria-live="polite"></p></details>';
  }

  function wireQuestion(q, i) {
    var card = myCard(q);
    app.querySelectorAll('[data-unlock]').forEach(function (b) {
      var li = +b.dataset.unlock, box = b.closest('.lock');
      b.addEventListener('click', function () { tryLock(q, card.locks[li], li, box); });
      var inp = box.querySelector('input.answer');
      if (inp) inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); tryLock(q, card.locks[li], li, box); } });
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
          if (!(st.locks[id] || {}).ok) st.locks[id] = { ok: true, teacher: true, canon: 'T' };
        });
        if (st.teacher.indexOf(q.n) < 0) st.teacher.push(q.n);
        save(); render(false); report('teacher');
        var n = app.querySelector('[data-next]'); if (n) n.focus();
      };
      tb.addEventListener('click', go);
      tp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); go(); } });
    }
  }

  function tryLock(q, L, li, box) {
    var id = lockId(q, li), msg = box.querySelector('.lock-msg'), raw, c;
    if (L.kind === 'pick') {
      raw = [];
      for (var j = 0; j < L.count; j++) {
        var r = box.querySelector('input[name="lk-' + q.n + '-' + li + '-' + j + '"]:checked');
        if (!r) { msg.className = 'lock-msg'; msg.textContent = t('pickAll'); return; }
        raw.push(r.value);
      }
      raw = raw.join('');
    } else {
      raw = box.querySelector('input.answer').value;
    }
    c = String(raw).trim() ? canon(L, raw) : null;
    if (c === null) { msg.className = 'lock-msg'; msg.textContent = t('empty'); return; }
    var s = st.locks[id] || {};
    s.entry = L.kind === 'pick' ? raw : raw.trim();
    if (L.hashes.indexOf(hsh(R.salt, id, c).slice(0, 16)) >= 0) {
      s.ok = true; s.canon = c; delete s.hint;
      st.locks[id] = s; save();
      render(false); report('ok');
      var next = app.querySelector('.lock:not(.is-open) input:not([disabled]), [data-next]');
      var open = app.querySelector('.lock[data-li="' + li + '"]');
      if (open) open.classList.add('just-opened');
      if (next) next.focus();
    } else {
      s.hint = true; st.locks[id] = s;
      st.tries[q.n] = (st.tries[q.n] || 0) + 1; save(); report('wrong');
      msg.className = 'lock-msg bad'; msg.textContent = L.hint;
      box.classList.remove('wrong'); void box.offsetWidth; box.classList.add('wrong');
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
  function renderReport() {
    var canons = [];
    (R.checkQuestions || []).forEach(function (n) {
      var q = QS[n - 1];
      myCard(q).locks.forEach(function (L, li) { canons.push((st.locks[lockId(q, li)] || {}).canon || 'T'); });
    });
    var code = checkCode(st.size, st.player, canons);
    var tries = QS.map(function (q) { return '<span class="try"><b>Q' + q.n + '</b> ' + (st.tries[q.n] || 0) + '</span>'; }).join('');
    var teach = st.teacher.length ? st.teacher.slice().sort().map(function (n) { return 'Q' + n; }).join(', ') : t('none');
    var row = function (k, v, cls) { return '<tr' + (cls ? ' class="' + cls + '"' : '') + '><th scope="row">' + esc(t(k)) + '</th><td>' + v + '</td></tr>'; };
    app.innerHTML =
      '<section class="screen report" aria-labelledby="q-title">' +
      '<h2 id="q-title" class="q-title" tabindex="-1">' + esc(R.finale.title) + '</h2>' +
      '<div class="cols"><div class="briefing finale">' + scene('finale') + rich(R.finale.body) + '</div>' +
      '<div class="console"><h3 class="console-head">' + esc(t('reportTitle')) + '</h3><p class="report-show">' + esc(t('reportShow')) + '</p>' +
      '<table class="report-table">' +
      row('reportTeam', esc(st.team)) +
      row('reportPlayer', esc(st.name) + ' &middot; ' + t('playerOption', { p: st.player, system: R.systems[sizeKey()][st.player - 1] })) +
      row('reportSize', esc(t('sizeOption', { n: st.size }))) +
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

    /* ---- crypto helpers ---- */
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
})();
