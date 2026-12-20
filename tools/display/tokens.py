#!/usr/bin/env python3
"""Dark tokens must match: "Match my device" on a dark device uses the
@media (prefers-color-scheme: dark){ :root:not([data-theme="light"]){...} } block, and Dark in the
panel uses :root[data-theme="dark"]{...}. A token missing from one of them shows its light value.
Loads each page both ways and lists every custom property whose value on :root differs
(also in the page's frames). Run a server in the repo root first: python3 -m http.server 8765
  python3 tools/display/tokens.py [PAGES...]
"""
import os, subprocess, sys
from playwright.sync_api import sync_playwright
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
JS = r"""()=>{const names=new Set();for(const s of document.styleSheets){let rules;try{rules=s.cssRules}catch(e){continue}
 const walk=rs=>{for(const r of rs){if(r.style)for(const p of r.style)if(p.startsWith('--'))names.add(p);if(r.cssRules)walk(r.cssRules)}};walk(rules)}
 const cs=getComputedStyle(document.documentElement);const o={};names.forEach(n=>o[n]=cs.getPropertyValue(n).trim());return o}"""
def main():
    pages = sys.argv[1:] or [l.split()[1] for l in subprocess.run([sys.executable, os.path.join(ROOT, 'tools', 'display', 'sync.py'), 'list'], capture_output=True, text=True).stdout.splitlines() if l.strip()]
    bad = 0
    with sync_playwright() as p:
        b = p.chromium.launch()
        for page in pages:
            vals = []
            for scheme, theme in (('dark', 'system'), ('light', 'dark')):
                c = b.new_context(color_scheme=scheme)
                c.route('**/*', lambda r: r.continue_() if r.request.url.startswith('http://localhost') else r.abort())
                c.add_init_script("try{localStorage.setItem('pw-display-v1',JSON.stringify({theme:'%s'}))}catch(e){}" % theme)
                pg = c.new_page()
                pg.goto('http://localhost:8765/' + page, wait_until='load')
                vals.append(pg.evaluate(JS))
                c.close()
            diff = sorted(k for k in set(vals[0]) | set(vals[1]) if vals[0].get(k) != vals[1].get(k) and not k.startswith('--font') and not k.startswith('--f-'))
            if diff:
                bad += 1
                print(page + ': ' + ', '.join('%s (device %s, panel %s)' % (k, vals[0].get(k), vals[1].get(k)) for k in diff[:8]), flush=True)
        b.close()
    print('%d page(s) with dark tokens that differ' % bad)
if __name__ == '__main__':
    main()
