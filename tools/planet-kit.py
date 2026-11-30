#!/usr/bin/env python3
"""Copies the planet kit (the planets as lit, shaded balls; see tools/ANIMATION-STYLE.md, "The planet kit")
from tools/planet-kit/kit.js into the animation pages named, or into every page that already has it when none is named.

  python3 tools/planet-kit.py                  # after editing tools/planet-kit/kit.js
  python3 tools/planet-kit.py new-page.html    # add the kit to a new page in animations/

It adds or replaces only the marked block <script id="planet-kit-js">…</script>, which goes just before the
page's first <script> inside <body>, so the page's own script can use PK. Pages stay self-contained.
"""
import re, sys, glob, os
HERE = os.path.dirname(os.path.abspath(__file__))
A = os.path.join(HERE, '..', 'animations')
KIT = open(os.path.join(HERE, 'planet-kit', 'kit.js'), encoding='utf-8').read().strip()
BLOCK = '<script id="planet-kit-js">\n' + KIT + '\n</script>\n'
names = sys.argv[1:] or [os.path.basename(f) for f in glob.glob(os.path.join(A, '*.html'))
                         if 'id="planet-kit-js"' in open(f, encoding='utf-8').read()]
for n in sorted(names):
    p = os.path.join(A, os.path.basename(n)); s = o = open(p, encoding='utf-8').read()
    if 'id="planet-kit-js"' in s:
        s = re.sub(r'<script id="planet-kit-js">.*?</script>\n?', lambda m: BLOCK, s, count=1, flags=re.S)
    else:
        b = s.find('<body')
        j = s.find('<script', b)
        if b < 0 or j < 0: print('no <script> in <body>: ' + n); continue
        s = s[:j] + BLOCK + s[j:]
    if s != o: open(p, 'w', encoding='utf-8').write(s)
    print(('changed  ' if s != o else 'same     ') + n)
