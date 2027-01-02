#!/usr/bin/env python3
"""Aa · Display panel (TODO 3o, Alex, 8-9 Dec 2026).

Puts tools/display/snippet.html in every page, between <!-- pw-display --> markers just before
</head>: an "Aa · Display" button by the page's <h1> opening Light | Dark | Match my device,
Font (Standard, Atkinson Hyperlegible Next, Lexend, Andika, each backed up with IBM Plex Sans
for Greek letters), Text size (Standard, Large, Extra large) and Reset display. Saved per device
under localStorage pw-display-v1. In a frame (?embed) there is no button and the page follows
the saved choice.

Dark mode only on the pages listed in tools/display/dark-pages.txt (they passed the checks in
tools/display/check.py); sync writes <meta name="pw-dark" content="ok"> into their block. Every
other page stays light whatever the device or the panel says.

  python3 tools/display/sync.py          # make every page match snippet.html and dark-pages.txt
  python3 tools/display/sync.py list     # pages that get the panel, with dark or light

Which pages: every .html in the root and animations/ that has the visit counter and a body-font
token (--font-body, --f-body or --fb). Left out: redirects, pages with no font token (the
language games) and 6-mark-linkage-questions.html (it has its own panel, key trainer-display-v1).
Never edit a page's copy by hand. The build-sets workflow runs sync on every push to main;
tools/practical-gen/gen.py and tools/sets/build.py call add_block() for the pages they build.
"""
import os
import re
import sys
from urllib.parse import quote

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
HERE = os.path.dirname(os.path.abspath(__file__))
START, END = '<!-- pw-display -->', '<!-- /pw-display -->'
SKIP = {'6-mark-linkage-questions.html', 'six-mark-reasoning-trainer.html'}  # own panel (key trainer-display-v1)
# Raised 0, 4 to 9, + and − are not in Google's usual IBM Plex files (only ¹²³ are), so the device drew them in another, heavier
# font. A page that holds any of them asks Google for just those characters, in the same font (2 Jan 2027).
RAISED = '⁰⁴⁵⁶⁷⁸⁹⁺⁻'
RAISED_LINK = ('<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600&amp;'
               'family=IBM+Plex+Mono:wght@400;500;600&amp;text=' + quote(RAISED) + '&amp;display=swap">\n')
FONT_TOKEN = re.compile(r'--(font-body|f-body|fb)\s*:')


def read(p):
    with open(p, encoding='utf-8') as f:
        return f.read()


def dark_pages():
    out = set()
    for line in read(os.path.join(HERE, 'dark-pages.txt')).splitlines():
        line = line.split('#', 1)[0].strip()
        if line:
            out.add(line)
    return out


def wants(page, s):
    if page in SKIP or 'goatcounter' not in s or 'http-equiv="refresh"' in s:
        return False
    return bool(FONT_TOKEN.search(s))


def add_block(s, page, dark=None):
    """Return page text s with the display block (re)written for PAGE (path from the repo root)."""
    if dark is None:
        dark = page in dark_pages()
    body = s[:s.index(START)] + s[s.index(END):] if START in s else s
    raised = RAISED_LINK if any(c in body for c in RAISED) else ''
    block = START + '\n' + ('<meta name="pw-dark" content="ok">\n' if dark else '') + raised + read(os.path.join(HERE, 'snippet.html')).strip() + '\n' + END
    if START in s:
        a, b = s.index(START), s.index(END) + len(END)
        return s[:a] + block + s[b:]
    return s.replace('</head>', block + '\n</head>', 1)


def pages():
    out = []
    for d in ('', 'animations'):
        for f in sorted(os.listdir(os.path.join(ROOT, d) if d else ROOT)):
            if f.endswith('.html'):
                out.append(d + '/' + f if d else f)
    return out


def main():
    cmd = sys.argv[1] if len(sys.argv) > 1 else 'sync'
    dark = dark_pages()
    changed = 0
    for p in pages():
        path = os.path.join(ROOT, p)
        s = read(path)
        if not wants(p, s):
            if START in s:  # no longer wanted: take the block out
                a, b = s.index(START), s.index(END) + len(END)
                s = s[:a].rstrip('\n') + '\n' + s[b:].lstrip('\n')
                open(path, 'w', encoding='utf-8').write(s)
                changed += 1
            continue
        if cmd == 'list':
            print(('dark ' if p in dark else 'light') + '  ' + p)
            continue
        t = add_block(s, p, p in dark)
        if t != s:
            open(path, 'w', encoding='utf-8').write(t)
            changed += 1
    if cmd != 'list':
        missing = sorted(dark - set(pages()))
        if missing:
            print('dark-pages.txt names pages that do not exist:', ', '.join(missing))
        print('display sync: %d page(s) changed' % changed)


if __name__ == '__main__':
    main()
