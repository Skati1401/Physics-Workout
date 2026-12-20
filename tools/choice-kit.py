#!/usr/bin/env python3
"""Copies the Choice kit (see tools/ANIMATION-STYLE.md, "Choices") from its master copies,
tools/choice-kit/kit.css and tools/choice-kit/kit.js, into the animation pages named, or into
every page that already has it when none is named.

  python3 tools/choice-kit.py                 # after editing a master
  python3 tools/choice-kit.py new-page.html   # add the kit to a new page
  python3 tools/choice-kit.py --check         # change nothing; list the pages that are out of step (exit 1 if any)

It adds or replaces only the two marked blocks (<style id="choice-kit"> and <script id="choice-kit-js">).
The mode switch (class "seg tabs mode") and the .to-q button are in each page's own markup.

The style block goes straight after the page's own first </style>, before the visit counter. It must
never sit between the <!-- pw-review --> or <!-- pw-display --> markers: tools/review/drafts.py and
tools/display/sync.py rewrite everything between them, which is how every page lost the block on
10 Dec 2026 (TODO 8ad). The script stops if a page's first </style> is not before those markers.
"""
import re, sys, glob, os
HERE = os.path.dirname(os.path.abspath(__file__))
A = os.path.join(HERE, '..', 'animations')
K = os.path.join(HERE, 'choice-kit')
CSS = '<style id="choice-kit">' + open(os.path.join(K, 'kit.css'), encoding='utf-8').read() + '</style>'
JS = '<script id="choice-kit-js">' + open(os.path.join(K, 'kit.js'), encoding='utf-8').read() + '</script>'


def has_kit(s):
    return 'id="choice-kit-js"' in s or 'id="choice-kit"' in s


def with_kit(s, name):
    s = re.sub(r'\n?<style id="choice-kit">.*?</style>', '', s, flags=re.S)
    s = re.sub(r'\n?<script id="choice-kit-js">.*?</script>\n?', '', s, flags=re.S)
    i = s.find('</style>')
    m = s.find('<!-- pw-')
    if i < 0 or (0 <= m < i):
        sys.exit(name + ': its own </style> is not before the pw-review and pw-display markers; nothing written')
    i += 8
    s = s[:i] + '\n' + CSS + s[i:]
    j = s.find('<footer class="pw-licence"')
    if j < 0: j = s.rfind('</body>')
    return s[:j] + JS + '\n' + s[j:]


def main():
    args = sys.argv[1:]
    check = '--check' in args
    args = [a for a in args if a != '--check']
    names = args or [os.path.basename(f) for f in glob.glob(os.path.join(A, '*.html')) if has_kit(open(f, encoding='utf-8').read())]
    out = []
    for n in sorted(names):
        p = os.path.join(A, n)
        o = open(p, encoding='utf-8').read()
        s = with_kit(o, n)
        if s != o:
            out.append(n)
            if not check: open(p, 'w', encoding='utf-8').write(s)
    if check:
        print('\n'.join(out) if out else 'every page is in step with the Choice kit masters')
        sys.exit(1 if out else 0)
    for n in out: print('changed     ', n)
    print(len(names), 'pages,', len(out), 'changed')


if __name__ == '__main__':
    main()
