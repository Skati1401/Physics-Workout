#!/usr/bin/env python3
"""Checks for the Aa · Display panel (TODO 3o). Decides which pages get dark mode.

Run a local server in the repo root first:  python3 -m http.server 8765
  python3 tools/display/check.py dark   [PAGES...] [--out DIR] [--fonts DIR]
  python3 tools/display/check.py layout [PAGES...] [--out DIR] [--fonts DIR]
  python3 tools/display/check.py report [--out DIR]       # summary of the JSON results
  python3 tools/display/check.py write  [--out DIR]       # rewrite dark-pages.txt from the dark results
--resume skips pages that already have a result in DIR; --keep keeps every screenshot.
With no PAGES it checks every page that has the panel (tools/display/sync.py list).

dark: each page loads twice, light and dark (standard font and size, 1366 wide, reduced motion,
Math.random seeded so both loads deal the same questions), and steps through every tab. It reports
  - text whose contrast is below WCAG AA (4.5:1, or 3:1 for large text) in dark but not in light;
  - "fades": places where something drawn is clear in light but almost gone in dark: a stroke or
    label in a fixed colour (#333, black) left on the dark background, in SVG, canvas, images or
    framed animations. The two full-page screenshots are cut into 24 px cells; a cell fades when
    it has 20+ pixels that are the same colour in light and dark, thin (not the edge of a big
    fixed area such as a black picture box, a spectrum or a photo) and stand out in light (80 of
    255 from the cell's median), while in dark under a quarter as many pixels stand out (25 away).
    Three or more touching cells make a place.
  - JavaScript errors.
  A page passes when it has none of these; its frames are checked as part of each tab.
layout: each page in light at 1366x768 and 390x800, standard font and size first (the baseline),
then the other fonts and sizes. It reports only what the baseline does not have:
  - sideways scrolling; text cut off by a box with overflow hidden; a button or chip whose text
    spills out; a stacked fraction wider than its box; SVG text clipped or overlapping.
--fonts DIR: serve Google Fonts from local @fontsource copies (npm i @fontsource/lexend ... in DIR),
for machines that cannot reach fonts.googleapis.com. Without it the real Google Fonts load.
What a script cannot reach (mid-drag, late animation frames, Questions rounds, real iPads and
phones) is listed in tools/REVIEW.md under "Display panel" for Alex or students to report.
"""
import io
import json
import os
import re
import subprocess
import sys
import urllib.parse

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
BASE = 'http://localhost:8765/'
KEY = 'pw-display-v1'
SKIP_DONE = False  # --resume: skip pages that already have a result
KEEP_SHOTS = False  # --keep: keep every light and dark screenshot in DIR/dark/shots

SEED = "(()=>{let s=20261209;Math.random=()=>{s=(s*1103515245+12345)%2147483648;return s/2147483648;};})();"

TEXT_JS = r"""()=>{
 const lum=c=>{const m=c.match(/[\d.]+/g);if(!m)return null;const a=m.length>3?+m[3]:1;
   const f=v=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)};return {L:0.2126*f(+m[0])+0.7152*f(+m[1])+0.0722*f(+m[2]),a}};
 const path=el=>{const p=[];while(el&&el.nodeType===1&&p.length<6){let s=el.tagName.toLowerCase();if(el.id){s+='#'+el.id;p.unshift(s);break}
   if(el.classList.length)s+='.'+[...el.classList].slice(0,2).join('.');const sib=el.parentElement?[...el.parentElement.children].filter(x=>x.tagName===el.tagName):[];
   if(sib.length>1)s+=':nth-of-type('+(sib.indexOf(el)+1)+')';p.unshift(s);el=el.parentElement}return p.join('>')};
 const out=[];
 document.querySelectorAll('body *').forEach(el=>{
  if(el.closest('svg')||el.closest('.pw-disp')||el.closest('.pw-disp-btn'))return;
  const own=[...el.childNodes].some(n=>n.nodeType===3&&n.textContent.trim().length>1);if(!own)return;
  if(el.closest(':disabled,[aria-disabled="true"]'))return; // WCAG exempts disabled controls
  const r=el.getBoundingClientRect();if(r.width<2||r.height<2)return;
  const cs=getComputedStyle(el);if(cs.visibility==='hidden'||+cs.opacity===0)return;
  const fg=lum(cs.color);if(!fg||fg.a<0.5)return;
  let bg=null,e=el,skip=false;
  while(e&&e.nodeType===1){const s=getComputedStyle(e);
    if(s.backgroundImage&&s.backgroundImage!=='none'&&!/^(linear|radial)-gradient\(/.test(s.backgroundImage)){skip=true;break}
    if(+s.opacity<1&&e!==el){}
    const b=lum(s.backgroundColor);if(b&&b.a>0.85){bg=b;break}e=e.parentElement}
  if(skip)return; if(!bg)bg=lum(getComputedStyle(document.documentElement).backgroundColor)||lum(getComputedStyle(document.body).backgroundColor);
  if(!bg)return;
  const hi=Math.max(fg.L,bg.L),lo=Math.min(fg.L,bg.L),ratio=(hi+0.05)/(lo+0.05);
  const px=parseFloat(cs.fontSize),bold=+cs.fontWeight>=700,large=px>=24||(bold&&px>=18.66);
  const need=large?3:4.5;
  if(ratio<need-0.05)out.push({key:path(el),ratio:+ratio.toFixed(2),need,text:el.textContent.trim().slice(0,50),box:[r.left+scrollX,r.top+scrollY,r.width,r.height]});
 });
 return out;}"""

RECTS_JS = r"""()=>{const out=[];const sx=scrollX,sy=scrollY;
 document.querySelectorAll('svg,canvas,img,iframe,.card,[id]').forEach(el=>{if(el.closest('svg')&&el.tagName.toLowerCase()!=='svg')return;
  const r=el.getBoundingClientRect();if(r.width<8||r.height<8)return;
  let d=el.tagName.toLowerCase();if(el.id)d+='#'+el.id;else if(el.classList.length)d+='.'+[...el.classList].slice(0,2).join('.');
  if(el.tagName==='IFRAME')d+='['+(el.getAttribute('src')||'').split('?')[0]+']';
  out.push({d,x:r.left+sx,y:r.top+sy,w:r.width,h:r.height})});return out;}"""

FRAMES_JS = r"""()=>[...document.querySelectorAll('iframe')].map(f=>(f.getAttribute('src')||'').split('?')[0].replace(/^\.\//,'')).filter(x=>x)"""

LAYOUT_JS = r"""()=>{
 const path=el=>{const p=[];while(el&&el.nodeType===1&&p.length<5){let s=el.tagName.toLowerCase();if(el.id){s+='#'+el.id;p.unshift(s);break}
   if(el.classList.length)s+='.'+[...el.classList].slice(0,2).join('.');p.unshift(s);el=el.parentElement}return p.join('>')};
 const vis=el=>{const r=el.getBoundingClientRect();if(r.width<1||r.height<1)return null;const cs=getComputedStyle(el);if(cs.visibility==='hidden')return null;return r};
 const out=[];
 const W=document.documentElement.clientWidth;
 if(document.scrollingElement.scrollWidth>W+2)out.push({k:'sideways',key:'page',v:document.scrollingElement.scrollWidth-W});
 // text clipped by overflow:hidden/clip, or spilling out of a button or chip
 document.querySelectorAll('button,a,label,.chip,[draggable],td,th,.frac,h1,h2,h3,p,li,span,div').forEach(el=>{
  if(el.closest('svg')||el.closest('.pw-disp'))return;const r=vis(el);if(!r)return;
  const own=[...el.childNodes].some(n=>n.nodeType===3&&n.textContent.trim());if(!own&&!el.classList.contains('frac'))return;
  const cs=getComputedStyle(el);
  if(el.scrollWidth>el.clientWidth+2&&el.clientWidth>0&&/(hidden|clip)/.test(cs.overflowX)&&cs.textOverflow!=='ellipsis')out.push({k:'clipped',key:path(el),text:el.textContent.trim().slice(0,40)});
  if(/^(BUTTON|LABEL)$/.test(el.tagName)||el.classList.contains('chip')){if(el.scrollWidth>el.clientWidth+3&&el.clientWidth>0)out.push({k:'spills',key:path(el),text:el.textContent.trim().slice(0,40)})}
 });
 document.querySelectorAll('.frac').forEach(f=>{const r=vis(f);if(!r)return;let p=f.parentElement;while(p&&getComputedStyle(p).display==='inline')p=p.parentElement;
  if(!p)return;const q=p.getBoundingClientRect();if(r.right>q.right+2)out.push({k:'fraction',key:path(f),text:f.textContent.trim().slice(0,30)})});
 document.querySelectorAll('svg').forEach(svg=>{const V=svg.getBoundingClientRect();if(V.width<20)return;
  const T=[...svg.querySelectorAll('text')].filter(t=>t.textContent.trim()&&t.getBoundingClientRect().width>0);
  const hit=(a,b)=>!(a.right<=b.left+1||b.right<=a.left+1||a.bottom<=b.top+2||b.bottom<=a.top+2);
  T.forEach((t,i)=>{const r=t.getBoundingClientRect();
   if(r.left<V.left-1||r.right>V.right+1||r.top<V.top-1||r.bottom>V.bottom+1)out.push({k:'svg-clipped',key:path(svg)+'|'+t.textContent.trim().slice(0,30)});
   T.slice(i+1).forEach(u=>{if(hit(r,u.getBoundingClientRect()))out.push({k:'svg-overlap',key:path(svg)+'|'+t.textContent.trim().slice(0,20)+'|'+u.textContent.trim().slice(0,20)})})})});
 return out;}"""


def all_pages():
    out = subprocess.run([sys.executable, os.path.join(ROOT, 'tools', 'display', 'sync.py'), 'list'],
                         capture_output=True, text=True).stdout.split('\n')
    return [l.split()[1] for l in out if l.strip()]


# ---- local fonts (optional) ----
GF = {'IBM Plex Sans': 'ibm-plex-sans', 'IBM Plex Mono': 'ibm-plex-mono', 'Lexend': 'lexend', 'Andika': 'andika',
      'Atkinson Hyperlegible Next': 'atkinson-hyperlegible-next', 'Big Shoulders': 'big-shoulders',
      'Big Shoulders Display': 'big-shoulders'}


def font_router(fsdir):
    fsdir = os.path.join(fsdir, 'node_modules', '@fontsource')

    def css(url):
        q = urllib.parse.parse_qs(urllib.parse.urlparse(url).query)
        out = []
        for fam in q.get('family', []):
            name, _, spec = fam.partition(':')
            d = GF.get(name.replace('+', ' '))
            if not d:
                continue
            ws = re.findall(r'\d{3}', spec) or ['400']
            for f in os.listdir(os.path.join(fsdir, d, 'files')):
                m = re.match(r'.*-(latin|latin-ext|greek|greek-ext)-(\d{3})-normal\.woff2$', f)
                if m and m.group(2) in ws:
                    rng = {'latin': 'U+0000-00FF,U+0131,U+0152-0153,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215',
                           'latin-ext': 'U+0100-024F,U+0259,U+1E00-1EFF,U+2020,U+20A0-20AB,U+20AD-20CF,U+2113,U+2C60-2C7F,U+A720-A7FF',
                           'greek': 'U+0370-03FF', 'greek-ext': 'U+1F00-1FFF'}[m.group(1)]
                    out.append("@font-face{font-family:'%s';font-weight:%s;font-display:block;src:url(http://fonts.local/%s/%s) format('woff2');unicode-range:%s}"
                               % (name.replace('+', ' '), m.group(2), d, f, rng))
        return '\n'.join(out)

    def handle(route):
        u = route.request.url
        if 'fonts.googleapis.com' in u:
            return route.fulfill(status=200, content_type='text/css', body=css(u))
        if u.startswith('http://fonts.local/'):
            d, f = u[len('http://fonts.local/'):].split('/', 1)
            with open(os.path.join(fsdir, d, 'files', f), 'rb') as fh:
                return route.fulfill(status=200, content_type='font/woff2', body=fh.read(),
                                     headers={'Access-Control-Allow-Origin': '*'})
        if u.startswith(BASE) or u.startswith('data:') or u.startswith('blob:'):
            return route.continue_()
        return route.abort()
    return handle


def new_ctx(browser, fonts, w, h, setting):
    ctx = browser.new_context(viewport={'width': w, 'height': h}, reduced_motion='reduce')
    if fonts:
        ctx.route('**/*', font_router(fonts))
    else:
        ctx.route('**/*goatcounter*', lambda r: r.abort())
    ctx.add_init_script(SEED + "try{localStorage.setItem('%s',%s)}catch(e){}" % (KEY, json.dumps(json.dumps(setting))))
    return ctx


def settle(pg, ms=500):
    try:
        pg.wait_for_function("()=>[...document.querySelectorAll('iframe')].every(f=>{try{return f.contentDocument&&f.contentDocument.readyState==='complete'}catch(e){return true}})", timeout=6000)
    except Exception:
        pass
    try:
        pg.evaluate("()=>document.fonts&&document.fonts.ready")
    except Exception:
        pass
    pg.wait_for_timeout(ms)


def tabs(pg):
    return pg.evaluate("()=>[...document.querySelectorAll('nav.tabs [role=tab][data-tab], nav.tabs button[data-tab]')].filter(b=>b.getBoundingClientRect().width>0).map(b=>b.dataset.tab)")


def open_tab(pg, t):
    pg.evaluate("t=>{const b=document.querySelector('nav.tabs [data-tab=\"'+t+'\"]');if(b)b.click();window.scrollTo(0,0)}", t)
    settle(pg, 600)


def visit(ctx, page, each, errors):
    pg = ctx.new_page()
    pg.on('pageerror', lambda e: errors.append(str(e)[:160]))
    pg.goto(BASE + page, wait_until='load', timeout=30000)
    settle(pg, 900)
    ts = tabs(pg) or [None]
    for t in ts:
        if t:
            open_tab(pg, t)
        each(pg, t)
    pg.close()


# ---- dark ----
def fades(light_png, dark_png, rects, cell=24):
    import numpy as np
    from PIL import Image
    a = np.asarray(Image.open(io.BytesIO(light_png)).convert('RGB')).astype(np.int16)
    b = np.asarray(Image.open(io.BytesIO(dark_png)).convert('RGB')).astype(np.int16)
    h, w = min(a.shape[0], b.shape[0]), min(a.shape[1], b.shape[1])
    a, b = a[:h, :w], b[:h, :w]

    la_ = 0.2126 * a[..., 0] + 0.7152 * a[..., 1] + 0.0722 * a[..., 2]
    lb_ = 0.2126 * b[..., 0] + 0.7152 * b[..., 1] + 0.0722 * b[..., 2]
    nh, nw = h // cell, w // cell

    def ink(L, t):  # pixels per cell that stand out from the cell's median brightness by more than t
        B = L[:nh * cell, :nw * cell].reshape(nh, cell, nw, cell).transpose(0, 2, 1, 3).reshape(nh, nw, cell * cell)
        med = np.median(B, axis=2, keepdims=True)
        return (np.abs(B - med) > t).sum(axis=2)
    ib = ink(lb_, 25)  # pixels still visible in dark
    # cells mostly the same in both (a photo, or a picture with its own background) are left out
    same = (np.abs(a[:nh * cell, :nw * cell] - b[:nh * cell, :nw * cell]).sum(axis=2) < 12)
    same = same.reshape(nh, cell, nw, cell).transpose(0, 2, 1, 3).reshape(nh, nw, cell * cell).mean(axis=2)
    # What fades is a fixed colour (the same pixel in light and dark: a stroke or label drawn in, say,
    # #333 instead of var(--ink)) that stood out in light and does not in dark. Only thin fixed parts
    # count: the edge of a big fixed area (a black picture box, a spectrum, a photo) meeting the
    # dark page is not fading. Thin = fixed pixels not within 3 px of a fixed core 5 px thick.
    A, B = a[:nh * cell, :nw * cell], b[:nh * cell, :nw * cell]
    fixed = np.abs(A - B).sum(axis=2) < 12
    core = fixed.copy()
    for k in (1, 2):
        core[k:, :] &= fixed[:-k, :]; core[:-k, :] &= fixed[k:, :]; core[:, k:] &= fixed[:, :-k]; core[:, :-k] &= fixed[:, k:]
    near = core.copy()
    for k in (1, 2, 3):
        near[k:, :] |= core[:-k, :]; near[:-k, :] |= core[k:, :]; near[:, k:] |= core[:, :-k]; near[:, :-k] |= core[:, k:]
    L = la_[:nh * cell, :nw * cell]
    med = np.repeat(np.repeat(np.median(L.reshape(nh, cell, nw, cell), axis=(1, 3)), cell, 0), cell, 1)
    thin = (np.abs(L - med) > 80) & fixed & ~near
    ia = thin.reshape(nh, cell, nw, cell).sum(axis=(1, 3))
    ys, xs = np.nonzero((ia >= 20) & (ib < ia * 0.25) & (same < 0.4))
    flagged = [(int(x) * cell, int(y) * cell) for y, x in zip(ys, xs)]
    # group into regions
    seen, regions = set(), []
    fs = set(flagged)
    for c in flagged:
        if c in seen:
            continue
        stack, cells = [c], []
        seen.add(c)
        while stack:
            x, y = stack.pop()
            cells.append((x, y))
            for dx, dy in ((cell, 0), (-cell, 0), (0, cell), (0, -cell), (cell, cell), (-cell, -cell), (cell, -cell), (-cell, cell)):
                n = (x + dx, y + dy)
                if n in fs and n not in seen:
                    seen.add(n)
                    stack.append(n)
        if len(cells) >= 3:
            x0, y0 = min(c[0] for c in cells), min(c[1] for c in cells)
            x1, y1 = max(c[0] for c in cells) + cell, max(c[1] for c in cells) + cell
            cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
            inside = [r for r in rects if r['x'] <= cx <= r['x'] + r['w'] and r['y'] <= cy <= r['y'] + r['h']]
            inside.sort(key=lambda r: r['w'] * r['h'])
            regions.append({'cells': len(cells), 'box': [x0, y0, x1 - x0, y1 - y0], 'in': inside[0]['d'] if inside else ''})
    return regions


def pairs(lpng, dpng, boxes, path, pad=40):
    """Save the light and dark crops of each flagged place side by side, for a person to look at."""
    from PIL import Image
    a, b = Image.open(io.BytesIO(lpng)).convert('RGB'), Image.open(io.BytesIO(dpng)).convert('RGB')
    crops = []
    for (x, y, w, h) in boxes[:8]:
        box = (max(0, x - pad), max(0, y - pad), min(a.width, x + w + pad), min(a.height, y + h + pad))
        crops.append((a.crop(box), b.crop(box)))
    if not crops:
        return
    W = max(c[0].width for c in crops) * 2 + 12
    H = sum(c[0].height + 12 for c in crops)
    out = Image.new('RGB', (W, H), (255, 0, 255))
    y = 0
    for l, d in crops:
        out.paste(l, (0, y)); out.paste(d, (l.width + 12, y)); y += l.height + 12
    out.save(path)


def run_dark(pages, outdir, fonts):
    from playwright.sync_api import sync_playwright
    os.makedirs(outdir, exist_ok=True)
    with sync_playwright() as p:
        br = p.chromium.launch()
        for page in pages:
            if SKIP_DONE and os.path.exists(os.path.join(outdir, re.sub(r'[^a-z0-9]+', '-', page.lower()) + '.json')):
                continue
            res = {'page': page, 'tabs': {}, 'errors': []}
            shots, frames = {}, set()
            for theme in ('light', 'dark'):
                ctx = new_ctx(br, fonts, 1366, 768, {'theme': theme})
                errs = []

                def each(pg, t, theme=theme):
                    png = pg.screenshot(full_page=True)
                    shots[(theme, t)] = (png, pg.evaluate(RECTS_JS), pg.evaluate(TEXT_JS))
                    frames.update(pg.evaluate(FRAMES_JS))
                try:
                    visit(ctx, page, each, errs)
                except Exception as e:
                    errs.append('check failed: %s' % str(e)[:160])
                ctx.close()
                res['errors'] += ['%s: %s' % (theme, e) for e in errs]
            if KEEP_SHOTS:
                sd = os.path.join(outdir, 'shots')
                os.makedirs(sd, exist_ok=True)
                for (theme, t), (png, rects, txt) in shots.items():
                    base = re.sub(r'[^a-z0-9]+', '-', (page + '-' + (t or 'page')).lower())
                    with open(os.path.join(sd, base + '-' + theme + '.png'), 'wb') as f:
                        f.write(png)
                    with open(os.path.join(sd, base + '-' + theme + '.json'), 'w') as f:
                        json.dump({'rects': rects, 'text': txt}, f)
            for (theme, t), (png, rects, txt) in shots.items():
                if theme != 'dark' or ('light', t) not in shots:
                    continue
                lpng, _, ltxt = shots[('light', t)]
                lbad = {x['key'] for x in ltxt}
                tr = {'contrast': [x for x in txt if x['key'] not in lbad], 'fades': fades(lpng, png, rects)}
                res['tabs'][t or '-'] = tr
                if tr['fades'] or tr['contrast']:
                    safe = re.sub(r'[^a-z0-9]+', '-', (page + '-' + (t or 'page')).lower())
                    pairs(lpng, png, [x['box'] for x in tr['fades']] + [x['box'] for x in tr['contrast'] if x.get('box')],
                          os.path.join(outdir, safe + '.png'))
            res['frames'] = sorted(frames)
            res['pass'] = not res['errors'] and all(not v['fades'] and not v['contrast'] for v in res['tabs'].values())
            with open(os.path.join(outdir, re.sub(r'[^a-z0-9]+', '-', page.lower()) + '.json'), 'w') as f:
                json.dump(res, f, indent=1)
            print(('PASS ' if res['pass'] else 'fail ') + page, flush=True)
        br.close()


# ---- layout ----
COMBOS = [  # (width, height, font, size); standard/standard at each width is the baseline
    (1366, 768, 'standard', 'standard'), (390, 800, 'standard', 'standard'),
    (1366, 768, 'atkinson', 'standard'), (1366, 768, 'lexend', 'standard'), (1366, 768, 'andika', 'standard'),
    (1366, 768, 'standard', 'large'), (1366, 768, 'lexend', 'large'),
    (1366, 768, 'standard', 'xl'), (1366, 768, 'atkinson', 'xl'), (1366, 768, 'lexend', 'xl'), (1366, 768, 'andika', 'xl'),
    (390, 800, 'lexend', 'standard'), (390, 800, 'standard', 'large'), (390, 800, 'lexend', 'large'),
    (390, 800, 'standard', 'xl'), (390, 800, 'lexend', 'xl'),
]


def run_layout(pages, outdir, fonts):
    """Load each page once per width; on every tab, switch font and size with pwDisplay.set and measure."""
    from playwright.sync_api import sync_playwright
    os.makedirs(outdir, exist_ok=True)
    widths = sorted({c[0] for c in COMBOS}, reverse=True)
    with sync_playwright() as p:
        br = p.chromium.launch()
        for page in pages:
            if SKIP_DONE and os.path.exists(os.path.join(outdir, re.sub(r'[^a-z0-9]+', '-', page.lower()) + '.json')):
                continue
            res = {'page': page, 'combos': {}, 'errors': []}
            for w in widths:
                combos = [c for c in COMBOS if c[0] == w]
                ctx = new_ctx(br, fonts, w, combos[0][1], {'theme': 'light'})
                found = {}

                def each(pg, t):
                    tt = t or '-'
                    for (_, _, font, size) in combos:
                        pg.evaluate("o=>window.pwDisplay&&pwDisplay.set(o)", {'font': font, 'size': size})
                        try:
                            pg.evaluate("()=>document.fonts&&document.fonts.ready")
                        except Exception:
                            pass
                        pg.wait_for_timeout(120)
                        found.setdefault((font, size), {})[tt] = pg.evaluate(LAYOUT_JS)
                    pg.evaluate("()=>window.pwDisplay&&pwDisplay.set({font:'standard',size:'standard'})")
                errs = []
                try:
                    visit(ctx, page, each, errs)
                except Exception as e:
                    errs.append('check failed: %s' % str(e)[:160])
                ctx.close()
                res['errors'] += errs
                base = {t: {(x['k'], x['key']) for x in v} for t, v in found.get(('standard', 'standard'), {}).items()}
                for (font, size), tabsfound in found.items():
                    if font == 'standard' and size == 'standard':
                        continue
                    new = {}
                    for t, v in tabsfound.items():
                        seen, nv = set(), []
                        for x in v:
                            sig = (x['k'], x['key'])
                            if sig in base.get(t, set()) or sig in seen:
                                continue
                            seen.add(sig)
                            nv.append(x)
                        if nv:
                            new[t] = nv
                    if new:
                        res['combos']['%d %s %s' % (w, font, size)] = new
            with open(os.path.join(outdir, re.sub(r'[^a-z0-9]+', '-', page.lower()) + '.json'), 'w') as f:
                json.dump(res, f, indent=1)
            print('%-4d new  %s' % (sum(len(v) for c in res['combos'].values() for v in c.values()), page), flush=True)
        br.close()


def write_dark_list(outdir):
    """tools/display/dark-pages.txt = pages that pass, and whose framed animations all pass too
    (otherwise a light frame would sit in a dark page)."""
    d = os.path.join(outdir, 'dark')
    rows = {r['page']: r for r in (json.load(open(os.path.join(d, f))) for f in os.listdir(d) if f.endswith('.json'))}
    ok = []
    for p, r in sorted(rows.items()):
        fr = [('animations/' + f.split('/')[-1]) if 'animations/' in f or p.startswith('animations/') else f for f in r.get('frames', [])]
        if r['pass'] and all(rows.get(f, {}).get('pass', False) for f in fr):
            ok.append(p)
    path = os.path.join(ROOT, 'tools', 'display', 'dark-pages.txt')
    head = [l for l in open(path, encoding='utf-8').read().splitlines() if l.startswith('#')]
    with open(path, 'w', encoding='utf-8') as f:
        f.write('\n'.join(head) + '\n' + '\n'.join(ok) + '\n')
    print('wrote %d pages to tools/display/dark-pages.txt' % len(ok))


def report(outdir):
    for sub in ('dark', 'layout'):
        d = os.path.join(outdir, sub)
        if not os.path.isdir(d):
            continue
        rows = [json.load(open(os.path.join(d, f))) for f in sorted(os.listdir(d)) if f.endswith('.json')]
        if sub == 'dark':
            ok = [r['page'] for r in rows if r['pass']]
            print('dark: %d of %d pages pass' % (len(ok), len(rows)))
            for r in rows:
                if r['pass']:
                    continue
                bits = []
                for t, v in r['tabs'].items():
                    if v['fades']:
                        bits.append('%s: fades in %s' % (t, ', '.join(sorted({x['in'] or '?' for x in v['fades']}))[:160]))
                    if v['contrast']:
                        bits.append('%s: contrast %s' % (t, '; '.join('%s %.1f' % (x['text'][:25], x['ratio']) for x in v['contrast'][:3])))
                if r['errors']:
                    bits.append('errors: ' + r['errors'][0][:120])
                print('  ' + r['page'] + ' | ' + ' | '.join(bits))
        else:
            from collections import Counter
            per = Counter()
            for r in rows:
                for c, v in r['combos'].items():
                    per[c] += sum(len(x) for x in v.values())
            print('layout: new problems by setting (all pages):')
            for (w, h, font, size) in COMBOS[2:]:
                n = '%d %s %s' % (w, font, size)
                print('  %-26s %d' % (n, per[n]))


def main():
    args = sys.argv[1:]
    cmd = args.pop(0) if args else 'report'
    out = os.path.join(ROOT, 'tools', 'display', 'results')
    fonts = None
    if '--out' in args:
        i = args.index('--out'); out = args[i + 1]; del args[i:i + 2]
    global SKIP_DONE, KEEP_SHOTS
    if '--keep' in args:
        args.remove('--keep'); KEEP_SHOTS = True
    if '--resume' in args:
        args.remove('--resume'); SKIP_DONE = True
    if '--fonts' in args:
        i = args.index('--fonts'); fonts = args[i + 1]; del args[i:i + 2]
    pages = args or all_pages()
    if cmd == 'dark':
        run_dark(pages, os.path.join(out, 'dark'), fonts)
    elif cmd == 'layout':
        run_layout(pages, os.path.join(out, 'layout'), fonts)
    elif cmd == 'write':
        write_dark_list(out)
    report(out)


if __name__ == '__main__':
    main()
