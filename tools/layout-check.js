// Layout check (Alex, 11 Dec 2026): finds wasted space on the workout pages at laptop width.
//   node tools/layout-check.js [page.html ...]      (no pages: every workout on the four course lists)
// Writes tools/layout-report.json and prints a ranked list. Three kinds:
//   uneven  - cards side by side whose columns end at very different heights (gap under the shorter one)
//   narrow  - a full-width card whose content uses under 60% of its width
//   stack   - two narrow full-width cards in a row that could sit side by side
// It only finds candidates: the fix is a judgement (and pages built by tools/<topic>/build.py are fixed in their sources).
const {chromium} = require('playwright');
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const W = 1366, H = 768;

function listPages(){
  const skip = /practical|^(index|igcse|ial|ib|year-9)\.html$/;
  const set = new Set();
  for (const f of ['igcse.html','ial.html','ib.html','year-9.html']){
    const s = fs.readFileSync(path.join(ROOT,f),'utf8');
    for (const m of s.matchAll(/href="([a-z0-9-]+\.html)/g)) if(!skip.test(m[1])) set.add(m[1]);
  }
  return [...set].sort();
}

// Runs in the page: measures the open panel.
function measure(){
  const W = window.innerWidth;
  const vis = el => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  const panel = [...document.querySelectorAll('.panel')].find(p => !p.hidden && vis(p)) || document.body;
  const out = [];
  const used = card => {           // fraction of the card's width its content reaches
    const cr = card.getBoundingClientRect(); let right = cr.left;
    const walker = document.createTreeWalker(card, NodeFilter.SHOW_TEXT);
    let n; while ((n = walker.nextNode())) {
      if (!n.textContent.trim()) continue;
      const rg = document.createRange(); rg.selectNodeContents(n);
      for (const r of rg.getClientRects()) if (r.width) right = Math.max(right, r.right);
    }
    card.querySelectorAll('input,select,textarea,button,svg,canvas,img,iframe,.slot,.chip').forEach(e => {
      if (e.closest('svg') && e.tagName.toLowerCase() !== 'svg') return;
      const r = e.getBoundingClientRect(); if (r.width) right = Math.max(right, r.right);
    });
    return (right - cr.left) / cr.width;
  };
  const title = c => ((c.querySelector('h3,.act-title,h2') || {}).textContent || '').trim().slice(0, 60);
  // 1. side-by-side columns
  panel.querySelectorAll('.act-pair,.graph-row,.acts').forEach(row => {
    const kids = [...row.children].filter(vis); if (kids.length < 2) return;
    const tops = kids.map(k => Math.round(k.getBoundingClientRect().top));
    // group children that share a row (same top within 4px)
    const rows = {};
    kids.forEach((k,i) => { const t = Object.keys(rows).find(x => Math.abs(x - tops[i]) < 5) ?? tops[i]; (rows[t] = rows[t] || []).push(k); });
    Object.values(rows).forEach(g => {
      if (g.length < 2) return;
      const hs = g.map(k => k.getBoundingClientRect().height), gap = Math.max(...hs) - Math.min(...hs);
      if (gap > 220) out.push({kind:'uneven', px:Math.round(gap*g[0].getBoundingClientRect().width/W),
        what: g.map(k => (k.classList.contains('act') ? title(k) : (title(k.querySelector('.act')||k)+'…')) + ' (' + Math.round(k.getBoundingClientRect().height) + 'px)').join(' | ')});
    });
  });
  // 2 and 3. full-width cards with narrow content
  const full = [...panel.querySelectorAll('.act')].filter(c => vis(c) && c.getBoundingClientRect().width > 0.75*panel.getBoundingClientRect().width && !c.querySelector('iframe'));
  let prev = null;
  full.forEach(c => {
    const u = used(c), r = c.getBoundingClientRect();
    if (u < 0.6 && r.height > 150) {
      out.push({kind:'narrow', px:Math.round((1-u)*r.width*r.height/W), what: title(c) + ' (content uses ' + Math.round(u*100) + '% of the width, ' + Math.round(r.height) + 'px tall)'});
      if (prev && prev.u < 0.6 && Math.abs(prev.bottom - r.top) < 40)
        out.push({kind:'stack', px:Math.round(Math.min(prev.h, r.height)), what: prev.t + ' + ' + title(c) + ' could sit side by side'});
    }
    prev = {u, bottom:r.bottom, h:r.height, t:title(c)};
  });
  return out;
}

(async () => {
  const pages = process.argv.slice(2).length ? process.argv.slice(2) : listPages();
  const b = await chromium.launch();
  const ctx = await b.newContext({viewport:{width:W, height:H}});
  await ctx.route(/fonts\.(googleapis|gstatic)\.com|gc\.zgo\.at|goatcounter/, r => r.abort());
  const found = [];
  for (const f of pages){
    const p = await ctx.newPage();
    try {
      await p.goto('file://' + path.join(ROOT, f), {waitUntil:'load', timeout:30000});
      await p.waitForTimeout(600);
      const tabs = await p.$$eval('.tab-btn[data-tab]:not(.tab-cp)', bs => bs.map(b => [b.dataset.tab, b.textContent.trim()]));
      for (const [id, label] of (tabs.length ? tabs : [['', '']])){
        if (id) { await p.click('.tab-btn[data-tab="'+id+'"]'); await p.waitForTimeout(400); }
        for (const x of await p.evaluate(measure)) found.push({page:f, tab:id, label, ...x});
      }
    } catch(e) { console.error(f, e.message.split('\n')[0]); }
    await p.close();
  }
  await b.close();
  found.sort((a,b) => b.px - a.px);
  fs.writeFileSync(path.join(__dirname, 'layout-report.json'), JSON.stringify(found, null, 1));
  for (const x of found) console.log(String(x.px).padStart(5), x.kind.padEnd(6), x.page + (x.tab ? '#' + x.tab : ''), '-', x.what);
  console.log(found.length + ' candidates on ' + pages.length + ' pages');
})();
