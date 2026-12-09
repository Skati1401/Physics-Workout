"""Build the two IB B.5 workouts in the IAL/IB format of 6 Dec 2026 (TODO 6u, 9 Dec 2026): animation tabs,
Calculations and three multiple-choice tabs on each page.

    python3 tools/circuits-ib/build.py

B.5 has seven animations, too many for one page in the new format (Alex, 9 Dec 2026: two pages from one source):
  electric-current-ib.html   B.5 Current and Resistance Workout (charge carriers, I-V characteristics, resistivity)
  electric-circuits-ib.html  B.5 Circuits Workout (series and parallel, circuit builder, potential dividers, emf)
page.html holds the shell and engine (copied from tools/quantum-physics/page.html, plus the .cir circuit-diagram CSS);
content.js holds the content of both pages and branches on PG ('current' or 'circuits').
This script fills in the title, description, tabs and panels, writes both pages in the repo root, then runs
tools/review/drafts.py sync so the Draft tags are back. Edit page.html, content.js or this file, never the built pages.
"""
import json, os, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
SEP = '<span class="sep" aria-hidden="true">›</span>'
CRUMBS = '<a href="index.html">Workouts</a>' + SEP + '<a href="ib.html">IB</a>' + SEP + '<a href="ib.html#theme-b">Theme B</a>' + SEP
B5 = '<b>B.5</b>'

# (id, tab label, panel heading, spec badges HTML, HL tab?)
PAGES = {
    'current': {
        'file': 'electric-current-ib.html',
        'title': 'B.5 Current and Resistance Workout',
        'store': 'ib-b5-resistance-v1',
        'desc': 'IB Diploma Physics B.5 revision, part 1, with animations and their questions, calculations on every equation and exam-style multiple-choice questions: '
                'current as a flow of charge carriers, I = &Delta;q/&Delta;t, V = W/q, conductors and insulators, the origin of resistance, R = V/I and Ohm&rsquo;s law, '
                'ohmic and non-ohmic I&ndash;V characteristics, resistivity &rho; = RA/L, and power P = IV = I&sup2;R = V&sup2;/R.',
        'note': '<span class="head-note">Part 1 of 2 &middot; <a href="electric-circuits-ib.html">Part 2: Circuits &rarr;</a></span>',
        'tabs': [
            ('carriers', 'Charge Carriers', 'Charge Carriers in a Wire', B5, False),
            ('iv', 'I&ndash;V Characteristics', 'Current&ndash;Voltage Characteristics', B5, False),
            ('resistivity', 'Resistivity', 'Resistivity', B5, False),
            ('calc', 'Calculations', 'Calculations', B5, False),
            ('explain', 'Explain MCQs', 'Definitions and Statements', B5, False),
            ('readgraph', 'Read the Graph MCQs', 'Read the Graph', B5, False),
            ('ratio', 'Ratio MCQs', 'Ratios', B5, False),
        ],
    },
    'circuits': {
        'file': 'electric-circuits-ib.html',
        'title': 'B.5 Circuits Workout',
        'store': 'ib-b5-circuits-v2',
        'desc': 'IB Diploma Physics B.5 revision, part 2, with animations and their questions, calculations on every equation and exam-style multiple-choice questions: '
                'series and parallel circuits, ammeters and voltmeters, potential dividers with LDRs, thermistors and potentiometers, '
                'chemical and solar cells, emf and internal resistance with &epsilon; = I(R + r), and power in circuits.',
        'note': '<span class="head-note">Part 2 of 2 &middot; <a href="electric-current-ib.html">&larr; Part 1: Current and Resistance</a></span>',
        'tabs': [
            ('series', 'Series and Parallel', 'Series and Parallel Circuits', B5, False),
            ('builder', 'Circuit Builder', 'Build and Predict', B5, False),
            ('divider', 'Potential Dividers', 'Potential Dividers and Sensors', B5, False),
            ('emf', 'Emf and Internal Resistance', 'Emf and Internal Resistance', B5, False),
            ('calc', 'Calculations', 'Calculations', B5, False),
            ('whichrow', 'Which Row? MCQs', 'Which Row?', B5, False),
            ('explain', 'Explain MCQs', 'Definitions and Statements', B5, False),
            ('ratio', 'Ratio MCQs', 'Ratios', B5, False),
        ],
    },
}


def markup(c):
    out = ['<div class="page">', '<header class="page-head">',
           '<nav class="eyebrow crumbs" aria-label="Breadcrumb">' + CRUMBS + '</nav>',
           '<h1>' + c['title'] + '</h1>']
    if c['note']:
        out.append(c['note'])
    out.append('</header>')
    out.append('<nav class="tabs" role="tablist" aria-label="Activities">')
    for i, (tid, lab, head, spec, hl) in enumerate(c['tabs']):
        out.append('<button class="tab-btn%s" role="tab" id="tab-%s" data-tab="%s" data-grp=""%s aria-selected="%s" aria-controls="panel-%s">%s</button>'
                   % (' is-active' if i == 0 else '', tid, tid, ' data-hl' if hl else '', 'true' if i == 0 else 'false', tid, lab))
    out.append('</nav>')
    for i, (tid, lab, head, spec, hl) in enumerate(c['tabs']):
        out.append('<section id="panel-%s" class="panel" role="tabpanel" aria-labelledby="tab-%s"%s>' % (tid, tid, '' if i == 0 else ' hidden'))
        out.append('<div class="panel-head"><h2>%s</h2><div class="spec">%s</div></div>' % (head, spec))
        out.append('<div class="acts"></div>')
        out.append('</section>')
    out.append('</div>')
    return '\n'.join(out)


def main():
    src = open(os.path.join(HERE, 'page.html'), encoding='utf-8').read()
    src = src.replace('%%CONTENT%%', open(os.path.join(HERE, 'content.js'), encoding='utf-8').read())
    for pg, c in PAGES.items():
        s = src
        for k, v in (('%%TITLE%%', c['title']), ('%%DESC%%', c['desc']), ('%%STORE%%', c['store']),
                     ('%%TABIDS%%', json.dumps([t[0] for t in c['tabs']]).replace('"', "'").replace(' ', '')),
                     ('%%PG%%', pg), ('%%MARKUP%%', markup(c))):
            assert k in s, k
            s = s.replace(k, v)
        s = s.replace('<html lang="en"><head>', '<!-- Built by tools/circuits-ib/build.py from page.html and content.js: edit the source and rebuild, never this file. -->\n<html lang="en"><head>', 1)
        open(os.path.join(ROOT, c['file']), 'w', encoding='utf-8').write(s)
        print('wrote', c['file'])
    subprocess.run([sys.executable, os.path.join(ROOT, 'tools', 'review', 'drafts.py'), 'sync'], cwd=ROOT, check=False)


if __name__ == '__main__':
    main()
