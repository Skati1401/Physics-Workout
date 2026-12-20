/* Escape-room engine (Physics Workout, TODO 12c, 12 Dec 2026).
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
})();
