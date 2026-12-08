"""Build the two structure-of-the-atom workouts from one source (TODO 5u, 22 Nov 2026; rebuilt to the IAL/IB format of
6 Dec 2026 in TODO 6ac, 8 Dec 2026: animation tabs, Calculations and three multiple-choice tabs).

    python3 tools/alpha-scattering/build.py

page.html holds the shell and engine (copied from tools/radioactive-decay/page.html, with the energy-level diagram CSS
added); content.js holds the content, which branches on LV ('ib' or 'ial'). This script fills in the title, description,
tabs and panels for each level and writes alpha-scattering.html (IB E.1, the whole of E.1) and alpha-scattering-ial.html
(IAL 112 and 98) in the repo root, then runs tools/review/drafts.py sync so the Draft tags are back. Edit page.html,
content.js or this file, never the built pages.
"""
import json, os, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
SEP = '<span class="sep" aria-hidden="true">›</span>'
HL = '<b class="ta" title="Higher level only">HL</b>'

# (id, tab label, panel heading, spec badges HTML, HL tab?), or ('cp', href, label, title) for a practical link
LEVELS = {
    'ib': {
        'file': 'alpha-scattering.html',
        'title': 'E.1 Structure of the Atom Workout',
        'store': 'ib-e1-atom-v2',
        'desc': 'IB Diploma Physics E.1 structure of the atom revision with animations and their questions, calculations on every equation and exam-style multiple-choice questions: '
                'the Geiger&ndash;Marsden&ndash;Rutherford experiment and the nuclear model, nuclear notation, emission and absorption spectra and discrete energy levels with E = hf, '
                'and at HL the distance of closest approach, R = R&#8320;A&sup1;&frasl;&sup3;, nuclear density, deviations from Rutherford scattering and the Bohr model of hydrogen.',
        'crumbs': '<a href="index.html">Workouts</a>' + SEP + '<a href="ib.html">IB</a>' + SEP + '<a href="ib.html#theme-e">Theme E</a>' + SEP,
        'note': '<span class="head-note">HL = higher level only</span>',
        'tabs': [
            ('experiment', 'The Experiment', 'The Experiment', '<b>E.1</b>', False),
            ('results', 'Results', 'The Results', '<b>E.1</b>', False),
            ('nucleus', 'Near a Nucleus', 'Near a Nucleus', '<b>E.1</b>', False),
            ('spectra', 'Energy Levels', 'Energy Levels and Spectra', '<b>E.1</b>', False),
            ('calc', 'Calculations', 'Calculations', '<b>E.1</b>', False),
            ('explain', 'Explain MCQs', 'Definitions and Statements', '<b>E.1</b>', False),
            ('readdiagram', 'Read the Diagram MCQs', 'Read the Diagram', '<b>E.1</b>', False),
            ('ratio', 'Ratio MCQs', 'Ratios', '<b>E.1</b>', False),
        ],
    },
    'ial': {
        'file': 'alpha-scattering-ial.html',
        'title': 'Alpha Particle Scattering Workout',
        'store': 'ial-112-alpha-v2',
        'desc': 'Edexcel International A Level Physics Unit 4 revision (spec 112 and 98) with animations and their questions, calculations and exam-style multiple-choice questions: '
                'the alpha particle scattering experiment, its observations and the conclusion from each, why a vacuum, a thin foil and alpha particles, '
                'how the plum pudding model gave way to the nuclear model, and the distance of closest approach from V = Q/4&pi;&epsilon;&#8320;r and W = VQ.',
        'crumbs': '<a href="index.html">Workouts</a>' + SEP + '<a href="ial.html">IAL</a>' + SEP + '<a href="ial.html#unit-4">Unit 4</a>' + SEP,
        'note': '',
        'tabs': [
            ('experiment', 'The Experiment', 'The Experiment', '<b>112</b>', False),
            ('results', 'Results', 'The Results', '<b>112</b>', False),
            ('nucleus', 'Near a Nucleus', 'Near a Nucleus', '<b>112</b>', False),
            ('calc', 'Calculations', 'Calculations', '<b>98</b><b>112</b>', False),
            ('explain', 'Explain MCQs', 'Definitions and Statements', '<b>112</b>', False),
            ('whichrow', 'Which Row? MCQs', 'Which Row?', '<b>112</b>', False),
            ('pickgraph', 'Pick the Graph MCQs', 'Pick the Graph', '<b>98</b><b>112</b>', False),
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
        s = s.replace('<html lang="en"><head>', '<!-- Built by tools/alpha-scattering/build.py from page.html and content.js: edit the source and rebuild, never this file. -->\n<html lang="en"><head>', 1)
        open(os.path.join(ROOT, c['file']), 'w', encoding='utf-8').write(s)
        print('wrote', c['file'])
    subprocess.run([sys.executable, os.path.join(ROOT, 'tools', 'review', 'drafts.py'), 'sync'], cwd=ROOT, check=False)


if __name__ == '__main__':
    main()
