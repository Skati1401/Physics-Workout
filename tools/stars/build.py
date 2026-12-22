"""Build the two Stars workouts from one source (TODO 6g, 13 Dec 2026), in the IAL/IB format of 6 Dec 2026: animation tabs,
Calculations and three multiple-choice tabs.

    python3 tools/stars/build.py

page.html holds the shell and engine (copied from tools/wave-model/page.html unchanged); content.js
holds the content, which branches on LV ('ib' or 'ial'). This script fills in the title, description, tabs and panels for each
level and writes stars.html (IB E.5 Fusion and Stars) and stars-ial.html (IAL 161 to 163, 167, 168) in the repo root, then runs
tools/review/drafts.py sync so the Draft tags are back. Edit page.html, content.js or this file, never the built pages.
"""
import json, os, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
SEP = '<span class="sep" aria-hidden="true">›</span>'
HL = '<b class="ta" title="Higher level only">HL</b>'

# (id, tab label, panel heading, spec badges HTML, HL tab?), or ('cp', href, label, title) for a practical link
LEVELS = {
    'ib': {
        'file': 'stars.html',
        'title': 'E.5 Fusion and Stars Workout',
        'store': 'ib-e5-stars-v1',
        'desc': 'IB Diploma Physics E.5 Fusion and Stars revision with animations and their questions, calculations on every equation and exam-style multiple-choice questions: '
                'black-body radiation and Wien&rsquo;s displacement law, L = &sigma;AT&#8308; and stellar radii, apparent brightness b = L/4&pi;d&sup2;, '
                'stellar parallax with d (parsec) = 1/p (arc-second), the conditions for fusion, the equilibrium of a star, the HR diagram and the effect of mass on the evolution of a star.',
        'crumbs': '<a href="index.html">Workouts</a>' + SEP + '<a href="ib.html">IB</a>' + SEP + '<a href="ib.html#theme-e">Theme E</a>' + SEP,
        'note': '',
        'tabs': [
            ('blackbody', 'Black Bodies', 'Black-Body Radiation', '<b>B.1</b><b>E.5</b>', False),
            ('fusion', 'Fusion', 'Fusion and the Stability of a Star', '<b>E.5</b>', False),
            ('lifecycle', 'HR Diagram', 'The HR Diagram and the Life of a Star', '<b>E.5</b>', False),
            ('parallax', 'Parallax', 'Stellar Parallax', '<b>E.5</b>', False),
            ('calc', 'Calculations', 'Calculations', '<b>B.1</b><b>E.3</b><b>E.5</b>', False),
            ('explain', 'Explain MCQs', 'Definitions and Statements', '<b>E.5</b>', False),
            ('whichrow', 'Which Row? MCQs', 'Which Row?', '<b>B.1</b><b>E.5</b>', False),
            ('ratio', 'Ratio MCQs', 'Ratios', '<b>B.1</b><b>E.5</b>', False),
        ],
    },
    'ial': {
        'file': 'stars-ial.html',
        'title': 'Stars Workout',
        'store': 'ial-161-stars-v2',
        'desc': 'Edexcel International A Level Physics Unit 5 revision (spec 161 to 163, 167 and 168) with animations and their questions, calculations on every equation and exam-style multiple-choice questions: '
                'black-body radiators and their radiation curves, Wien&rsquo;s law &lambda;<sub>max</sub>T = 2.898 &times; 10&#8315;&sup3; m K, the Stefan&ndash;Boltzmann law L = &sigma;AT&#8308;, '
                'sketching and interpreting the Hertzsprung&ndash;Russell diagram, and relating it to the life cycle of stars and star clusters.',
        'crumbs': '<a href="index.html">Workouts</a>' + SEP + '<a href="ial.html">IAL</a>' + SEP + '<a href="ial.html#unit-5">Unit 5</a>' + SEP,
        'note': '',
        'tabs': [
            ('blackbody', 'Black Bodies', 'Black-Body Radiation', '<b>161</b><b>163</b>', False),
            ('lifecycle', 'HR Diagram', 'The HR Diagram and the Life of a Star', '<b>162</b><b>167</b><b>168</b>', False),
            ('clusters', 'Star Clusters', 'Star Clusters', '<b>167</b><b>168</b>', False),
            ('calc', 'Calculations', 'Calculations', '<b>161</b><b>162</b><b>163</b>', False),
            ('readgraph', 'Read the Graph MCQs', 'Read the HR Diagram', '<b>167</b><b>168</b>', False),
            ('whichrow', 'Which Row? MCQs', 'Which Row?', '<b>161</b><b>162</b><b>163</b><b>167</b><b>168</b>', False),
            ('ratio', 'Ratio MCQs', 'Ratios', '<b>162</b><b>163</b>', False),
        ],
    },
}


def markup(c):
    out = ['<div class="page">', '<header class="page-head">',
           '<nav class="eyebrow crumbs" aria-label="Breadcrumb">' + c['crumbs'] + '</nav>',
           '<h1>' + c['title'] + '</h1>']
    if c['note']:
        out.append(c['note'])
    out.append('</header>')
    out.append('<nav class="tabs" role="tablist" aria-label="Activities">')
    for i, t in enumerate(c['tabs']):
        if t[0] == 'cp':
            out.append('<a class="tab-btn tab-cp" href="%s" title="%s. Opens the practical page." aria-label="%s: open the practical page">%s</a>' % (t[1], t[3], t[3], t[2]))
            continue
        tid, lab, head, spec, hl = t
        out.append('<button class="tab-btn%s" role="tab" id="tab-%s" data-tab="%s" data-grp=""%s aria-selected="%s" aria-controls="panel-%s">%s</button>'
                   % (' is-active' if i == 0 else '', tid, tid, ' data-hl' if hl else '', 'true' if i == 0 else 'false', tid, lab))
    out.append('</nav>')
    for i, (tid, lab, head, spec, hl) in enumerate(t for t in c['tabs'] if t[0] != 'cp'):
        out.append('<section id="panel-%s" class="panel" role="tabpanel" aria-labelledby="tab-%s"%s>' % (tid, tid, '' if i == 0 else ' hidden'))
        out.append('<div class="panel-head"><h2>%s</h2><div class="spec">%s</div></div>' % (head, spec))
        out.append('<div class="acts"></div>')
        out.append('</section>')
    out.append('</div>')
    return '\n'.join(out)


def main():
    src = open(os.path.join(HERE, 'page.html'), encoding='utf-8').read()
    src = src.replace('%%CONTENT%%', open(os.path.join(HERE, 'content.js'), encoding='utf-8').read())
    for lv, c in LEVELS.items():
        s = src
        for k, v in (('%%TITLE%%', c['title']), ('%%DESC%%', c['desc']), ('%%STORE%%', c['store']),
                     ('%%TABIDS%%', json.dumps([t[0] for t in c['tabs'] if t[0] != 'cp']).replace('"', "'").replace(' ', '')),
                     ('%%LV%%', lv), ('%%MARKUP%%', markup(c))):
            assert k in s, k
            s = s.replace(k, v)
        s = s.replace('<html lang="en"><head>', '<!-- Built by tools/stars/build.py from page.html and content.js: edit the source and rebuild, never this file. -->\n<html lang="en"><head>', 1)
        open(os.path.join(ROOT, c['file']), 'w', encoding='utf-8').write(s)
        print('wrote', c['file'])
    subprocess.run([sys.executable, os.path.join(ROOT, 'tools', 'review', 'drafts.py'), 'sync'], cwd=ROOT, check=False)


if __name__ == '__main__':
    main()
