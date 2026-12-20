/* Live teacher progress screen for the escape-room engine (Physics Workout, TODO 12d, 20 Dec 2026).
   Paste this whole file into a new Apps Script project made from the Google Sheet "Escape room progress"
   (Extensions > Apps Script), run setup() once, then Deploy > New deployment > Web app
   (Execute as: Me, Who has access: Anyone). Steps and the teacher page: escape-rooms/progress/README.md.

   Sheet tabs (made by setup): Lessons (code, label, opened, status), Live (one row per player, always the
   latest state), Log (one row per report, newest at the bottom).
   Student pages POST a snapshot of their own state (group name, player number, how far, wrong tries; never a
   student name). The teacher page READS through GET with the teacher key. Both go through this script, so the
   Sheet itself stays private. Only lessons that are open accept reports. */

var TABS = {
  Lessons: ['code', 'label', 'room', 'opened', 'status'],
  Live: ['key', 'lesson', 'room', 'team', 'size', 'player', 'system', 'at', 'done', 'tries', 'teacher', 'started', 'finished', 'updated', 'moved', 'event'],
  Log: ['time', 'lesson', 'room', 'team', 'player', 'event', 'at', 'done', 'tries']
};
var MAX_LOG = 5000;   // oldest Log rows are dropped past this
var CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

function setup() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  Object.keys(TABS).forEach(function (n) {
    var sh = ss.getSheetByName(n) || ss.insertSheet(n);
    sh.getRange(1, 1, 1, TABS[n].length).setValues([TABS[n]]).setFontWeight('bold');
    sh.setFrozenRows(1);
  });
  var first = ss.getSheetByName('Sheet1');
  if (first && ss.getSheets().length > 1 && first.getLastRow() === 0) ss.deleteSheet(first);
  var props = PropertiesService.getScriptProperties();
  if (!props.getProperty('TEACHER_KEY')) props.setProperty('TEACHER_KEY', randomCode_(10));
  Logger.log('Teacher key (type it once on the teacher page): ' + props.getProperty('TEACHER_KEY'));
}

function randomCode_(n) {
  var s = '';
  for (var i = 0; i < n; i++) s += CODE_CHARS.charAt(Math.floor(Math.random() * CODE_CHARS.length));
  return s;
}
function sheet_(n) { return SpreadsheetApp.getActiveSpreadsheet().getSheetByName(n); }
function rows_(n) {
  var sh = sheet_(n), last = sh.getLastRow();
  if (last < 2) return [];
  var head = TABS[n];
  return sh.getRange(2, 1, last - 1, head.length).getValues().map(function (r, i) {
    var o = { _row: i + 2 };
    head.forEach(function (h, j) { o[h] = r[j]; });
    return o;
  });
}
function lessonOpen_(code) {
  var cache = CacheService.getScriptCache(), hit = cache.get('open:' + code);
  if (hit !== null) return hit === '1';
  var open = rows_('Lessons').some(function (l) { return l.code === code && l.status === 'open'; });
  cache.put('open:' + code, open ? '1' : '0', 60);
  return open;
}
function clip_(v, n) { return String(v == null ? '' : v).slice(0, n); }

/* ---------- student pages: POST a snapshot (text/plain JSON; the page never reads the answer) ---------- */
function doPost(e) {
  try {
    var d = JSON.parse(e.postData.contents);
    var lesson = clip_(d.lesson, 12).toUpperCase();
    if (!lesson || !lessonOpen_(lesson)) return out_({ ok: false, why: 'closed' });
    var team = clip_(d.team, 40), player = Number(d.player) || 0;
    if (!team || !player) return out_({ ok: false, why: 'bad' });
    var room = clip_(d.room, 40), now = new Date();
    var done = JSON.stringify((d.done || []).slice(0, 12).map(Number));
    var tries = JSON.stringify(d.tries || {}).slice(0, 200);
    var teacher = JSON.stringify((d.teacher || []).slice(0, 12).map(Number));
    var lock = LockService.getScriptLock();
    lock.waitLock(8000);
    try {
      var sh = sheet_('Live'), key = lesson + '|' + room + '|' + team.toLowerCase() + '|' + player;
      var vals = [key, lesson, room, team, Number(d.size) || 0, player, clip_(d.system, 30), Number(d.at) || 0,
        done, tries, teacher, Number(d.started) || '', Number(d.finished) || '', now, now, clip_(d.ev, 20)];
      var last = sh.getLastRow(), row = 0;
      if (last >= 2) {
        var keys = sh.getRange(2, 1, last - 1, 1).getValues();
        for (var i = 0; i < keys.length; i++) if (keys[i][0] === key) { row = i + 2; break; }
      }
      if (!row) row = last + 1;
      else if (d.ev === 'beat') vals[14] = sh.getRange(row, 15).getValue() || now;   // a heartbeat shows the page is open, not that anything moved
      sh.getRange(row, 1, 1, vals.length).setValues([vals]);
      var lg = sheet_('Log');
      lg.appendRow([now, lesson, room, team, player, clip_(d.ev, 20), Number(d.at) || 0, done, tries]);
      if (lg.getLastRow() > MAX_LOG + 1) lg.deleteRows(2, 500);
    } finally { lock.releaseLock(); }
    return out_({ ok: true });
  } catch (err) {
    return out_({ ok: false, why: String(err) });
  }
}

/* ---------- teacher page: GET with ?key=TEACHER_KEY&action=...&callback=fn (JSONP, so no CORS worries) ---------- */
function doGet(e) {
  var p = e.parameter || {}, cb = /^[A-Za-z_][\w.]*$/.test(p.callback || '') ? p.callback : '';
  var send = function (o) { return out_(o, cb); };
  var key = PropertiesService.getScriptProperties().getProperty('TEACHER_KEY');
  if (!key || p.key !== key) return send({ ok: false, why: 'key' });
  var a = p.action || 'view';
  if (a === 'ping') return send({ ok: true });
  if (a === 'lessons') return send({ ok: true, lessons: rows_('Lessons').slice(-30).reverse().map(pubLesson_) });
  if (a === 'new') {
    var code = randomCode_(5), taken = rows_('Lessons').map(function (l) { return l.code; });
    while (taken.indexOf(code) >= 0) code = randomCode_(5);
    sheet_('Lessons').appendRow([code, clip_(p.label, 40), clip_(p.room, 40), new Date(), 'open']);
    CacheService.getScriptCache().remove('open:' + code);
    return send({ ok: true, code: code });
  }
  var code = clip_(p.lesson, 12).toUpperCase();
  if (a === 'view') {
    var live = rows_('Live').filter(function (r) { return r.lesson === code; }).map(function (r) {
      return { team: r.team, size: r.size, player: r.player, system: r.system, at: r.at, done: parse_(r.done, []),
        tries: parse_(r.tries, {}), teacher: parse_(r.teacher, []), started: r.started, finished: r.finished,
        updated: r.updated instanceof Date ? r.updated.getTime() : 0,
        moved: r.moved instanceof Date ? r.moved.getTime() : 0, ev: r.event, room: r.room };
    });
    var l = rows_('Lessons').filter(function (x) { return x.code === code; })[0];
    return send({ ok: true, now: Date.now(), lesson: l ? pubLesson_(l) : null, rows: live });
  }
  if (a === 'end' || a === 'reopen') {
    rows_('Lessons').forEach(function (l) { if (l.code === code) sheet_('Lessons').getRange(l._row, 5).setValue(a === 'end' ? 'ended' : 'open'); });
    CacheService.getScriptCache().remove('open:' + code);
    return send({ ok: true });
  }
  if (a === 'clear') {   // forget one lesson's live rows (the Log keeps its history)
    var sh = sheet_('Live'), all = rows_('Live');
    for (var i = all.length - 1; i >= 0; i--) if (all[i].lesson === code) sh.deleteRow(all[i]._row);
    return send({ ok: true });
  }
  return send({ ok: false, why: 'action' });
}
function pubLesson_(l) {
  return { code: l.code, label: l.label, room: l.room, status: l.status, opened: l.opened instanceof Date ? l.opened.getTime() : 0 };
}
function parse_(s, dflt) { try { return JSON.parse(s); } catch (x) { return dflt; } }
function out_(o, cb) {
  var txt = JSON.stringify(o);
  return cb ? ContentService.createTextOutput(cb + '(' + txt + ');').setMimeType(ContentService.MimeType.JAVASCRIPT)
            : ContentService.createTextOutput(txt).setMimeType(ContentService.MimeType.JSON);
}
