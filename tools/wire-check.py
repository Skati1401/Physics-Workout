#!/usr/bin/env python3
"""wire-check.py: find wires in the animation pictures that are longer than they need to be.

Run a local server in the repo root first:  python3 -m http.server 8765
Usage:  python3 tools/wire-check.py                 every animation, at every link on the animation lists
        python3 tools/wire-check.py magnet-and-coil  just these pages (bare names or animations/<page>.html)
Options: --long 0.35   flag a wire longer than this fraction of its picture's width
         --detour 1.5  flag a wire more than this many times the shortest right-angled route between its ends
         --shots DIR   save a screenshot of each flagged picture, flagged wires outlined (default /tmp/wire-check)

A wire is a <polyline>, or a <path> made only of straight moves (M L H V Z), with no fill,
2 to 12 corners, and at least 80% of its length running across or up and down (so field
lines, graph traces and curved arrows are left out). Lengths are in the picture's own
viewBox units, after any transforms. Each page is loaded at 1366x657 and 390x800, as opened
from each animation list (?level=...), in its opening view only (not Questions or Experiment).
Two wires drawn on top of each other (a wire and its highlight) count once.
"""
import argparse, os, re, sys, math, json
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LISTS = ['igcse', 'ial', 'ib', 'year-9', 'extension']
SIZES = [(1366, 657), (390, 800)]

JS = r"""(opt) => {
  const out = [];
  const svgs = [...document.querySelectorAll('svg')].filter(s => s.viewBox && s.viewBox.baseVal && s.viewBox.baseVal.width > 0 && s.getBoundingClientRect().width > 40);
  svgs.forEach((svg, si) => {
    if (svg.ownerSVGElement) return;
    const vb = svg.viewBox.baseVal, inv = svg.getScreenCTM().inverse(), seen = new Set();
    svg.querySelectorAll('polyline, path').forEach(el => {
      const cs = getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity === 0) return;
      if (cs.fill && cs.fill !== 'none' && !/rgba\(0, 0, 0, 0\)/.test(cs.fill)) return;
      if (!cs.stroke || cs.stroke === 'none' || parseFloat(cs.strokeWidth) < 1) return;
      let pts = [];
      if (el.tagName === 'polyline') {
        pts = [...el.points].map(p => [p.x, p.y]);
      } else {
        const d = el.getAttribute('d') || '';
        if (/[^MLHVZmlhvz0-9eE.,\s+-]/.test(d)) return;
        const toks = d.match(/[MLHVZmlhvz]|-?[\d.]+(?:e-?\d+)?/g) || [];
        let x = 0, y = 0, c = 'M', i = 0, sub = 0;
        while (i < toks.length) {
          if (/[A-Za-z]/.test(toks[i])) { c = toks[i++]; if (/[Zz]/.test(c)) return; if (/[Mm]/.test(c) && pts.length) { sub++; if (sub > 0) return; } continue; }
          const n = () => +toks[i++];
          if (c === 'M' || c === 'L') { x = n(); y = n(); } else if (c === 'm' || c === 'l') { x += n(); y += n(); }
          else if (c === 'H') x = n(); else if (c === 'h') x += n(); else if (c === 'V') y = n(); else if (c === 'v') y += n();
          pts.push([x, y]);
        }
      }
      if (pts.length < 2 || pts.length > 13) return;
      const m = inv.multiply(el.getScreenCTM());
      pts = pts.map(p => { const q = new DOMPoint(p[0], p[1]).matrixTransform(m); return [q.x, q.y]; });
      let len = 0, ax = 0;
      for (let k = 1; k < pts.length; k++) { const dx = pts[k][0] - pts[k-1][0], dy = pts[k][1] - pts[k-1][1], l = Math.hypot(dx, dy); len += l; if (Math.abs(dx) < 0.5 || Math.abs(dy) < 0.5) ax += l; }
      if (len < 10 || ax / len < 0.8) return;
      if (pts.length === 2 && opt.skipStraight) return;
      const key = pts.map(p => p[0].toFixed(0) + ',' + p[1].toFixed(0)).join(' ');
      if (seen.has(key)) return; seen.add(key);
      const a = pts[0], b = pts[pts.length - 1], man = Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]);
      const long = len / vb.width, detour = man > 1 ? len / man : 99;
      if (long > opt.long || (detour > opt.detour && len > 0.12 * vb.width)) {
        const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
        out.push({svg: si, id: svg.id || '', vw: Math.round(vb.width), len: Math.round(len), long: +long.toFixed(2), detour: +detour.toFixed(2), corners: pts.length - 2,
                  box: [Math.min(...xs), Math.min(...ys), Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)], pts: key});
      }
    });
  });
  return out;
}"""

MARK = r"""(flags) => {
  const svgs = [...document.querySelectorAll('svg')].filter(s => s.viewBox && s.viewBox.baseVal && s.viewBox.baseVal.width > 0 && s.getBoundingClientRect().width > 40);
  flags.forEach((f, i) => { const svg = svgs[f.svg], NS = 'http://www.w3.org/2000/svg';
    const pl = document.createElementNS(NS, 'polyline'); pl.setAttribute('points', f.pts); pl.setAttribute('fill', 'none');
    pl.setAttribute('stroke', '#ff00cc'); pl.setAttribute('stroke-width', '5'); pl.setAttribute('opacity', '0.75'); pl.setAttribute('class', 'wire-check-mark');
    const t = document.createElementNS(NS, 'text'); t.setAttribute('x', f.box[0] + 4); t.setAttribute('y', f.box[1] - 4); t.setAttribute('fill', '#ff00cc');
    t.setAttribute('font-size', '16'); t.setAttribute('font-weight', '700'); t.setAttribute('class', 'wire-check-mark'); t.textContent = String(i + 1);
    svg.appendChild(pl); svg.appendChild(t); });
}"""


def links(pages):
    seen, out = set(), []
    for lst in LISTS:
        p = os.path.join(ROOT, 'animations', lst + '.html')
        if not os.path.exists(p): continue
        for h in re.findall(r'href="([a-z0-9-]+\.html(?:\?[^"#]*)?)"', open(p, encoding='utf-8').read()):
            name = h.split('?')[0]
            if name[:-5] in LISTS or name == 'index.html' or not os.path.exists(os.path.join(ROOT, 'animations', name)): continue
            if pages and name[:-5] not in pages: continue
            h = h.replace('&amp;', '&')
            if h not in seen: seen.add(h); out.append(h)
    for p in pages or []:
        if not any(h.split('?')[0] == p + '.html' for h in out): out.append(p + '.html')
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('pages', nargs='*')
    ap.add_argument('--long', type=float, default=0.35)
    ap.add_argument('--detour', type=float, default=1.5)
    ap.add_argument('--shots', default='/tmp/wire-check')
    ap.add_argument('--base', default='http://localhost:8765/animations/')
    a = ap.parse_args()
    pages = [re.sub(r'^animations/|\.html$', '', p) for p in a.pages]
    os.makedirs(a.shots, exist_ok=True)
    total, report = 0, []
    with sync_playwright() as pw:
        br = pw.chromium.launch()
        for w, h in SIZES:
            pg = br.new_page(viewport={'width': w, 'height': h})
            pg.route(re.compile(r'fonts\.(googleapis|gstatic)\.com|gc\.zgo\.at'), lambda r: r.abort())
            for link in links(pages):
                sep = '&' if '?' in link else '?'
                try:
                    pg.goto(a.base + link + sep + 'embed', wait_until='domcontentloaded'); pg.wait_for_timeout(600)
                    flags = pg.evaluate(JS, {'long': a.long, 'detour': a.detour, 'skipStraight': False})
                except Exception as e:
                    print(f'{link:60s} {w}x{h}  error: {e}'.splitlines()[0]); continue
                if not flags: continue
                total += len(flags)
                pg.evaluate(MARK, flags)
                shot = os.path.join(a.shots, re.sub(r'[^a-z0-9]+', '-', link.lower()).strip('-') + f'-{w}.png')
                svgs = pg.query_selector_all('svg')
                el = [s for s in svgs if s.evaluate('(s,i)=>!!s.viewBox&&s.viewBox.baseVal.width>0&&s.getBoundingClientRect().width>40&&!s.ownerSVGElement')]
                (el[flags[0]['svg']] if len(el) > flags[0]['svg'] else pg).screenshot(path=shot)
                for i, f in enumerate(flags):
                    why = []
                    if f['long'] > a.long: why.append(f"{f['long']:.0%} of picture width")
                    if f['detour'] > a.detour: why.append(f"{f['detour']:.1f}x shortest route")
                    print(f"{link:60s} {w}x{h}  #{i+1} {('#' + f['id']) if f['id'] else 'svg ' + str(f['svg'])}  {f['len']} of {f['vw']}  ({', '.join(why)})")
                report.append({'link': link, 'size': f'{w}x{h}', 'shot': shot, 'flags': flags})
        br.close()
    json.dump(report, open(os.path.join(a.shots, 'report.json'), 'w'), indent=1)
    print(f'\n{total} flagged wire(s); screenshots in {a.shots}' if total else '\nNo long wires.')


if __name__ == '__main__':
    main()
