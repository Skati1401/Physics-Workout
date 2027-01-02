"""Build the three radioactive decay workouts from one source (TODO 6d, 1 Dec 2026; rebuilt to the IAL/IB format of
6 Dec 2026: animation tabs with questions, Calculations, Explain, Which Row? and Pick the Graph or Read the Graph).

    python3 tools/radioactive-decay/build.py

page.html holds the whole page: the shell and engine (copied from tools/shm/page.html, with the nuclide and
complete-the-equation CSS and an optional q.tol on Calculate answers added), and the content, content.js, which branches
on LV ('ib' or 'ial'). This script fills in the title, description, tabs and panels for each level and writes
radiation-and-decay-equations.html and radioactive-decay.html (IB E.3, the decay half, parts 1 and 2, split on 2 Jan 2027: content.js
branches on PG, 'nuc' or 'dec') and radioactive-decay-ial.html (IAL 137 to 142) in the repo root, then runs
tools/review/drafts.py sync so the Draft tags are back. Edit page.html, content.js or this file, never the built pages.
A tab given as ('cp', href, label, title) is a practical link on the tab row, not a panel.
"""
import json, os, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
SEP = '<span class="sep" aria-hidden="true">›</span>'
HL = '<b class="ta" title="Higher level only">HL</b>'

# (id, tab label, panel heading, spec badges HTML, HL tab?), or ('cp', href, label, title) for a practical link
LEVELS = {
    'ib1': {
        'lv': 'ib', 'pg': 'nuc',
        'file': 'radiation-and-decay-equations.html',
        'title': 'E.3 Radiation and Decay Equations Workout',
        'store': 'ib-e3-radiation-v1',
        'desc': 'IB Diploma Physics E.3 radioactive decay revision, part 1, with animations and their questions and exam-style multiple-choice questions: '
                'the penetration and ionizing ability of alpha, beta and gamma radiation, isotopes, decay equations with &beta;&minus;, &beta;+, neutrinos and antineutrinos, '
                'the strong nuclear force, and at HL nuclear energy levels and the alpha, beta and gamma spectra.',
        'crumbs': '<a href="index.html">Workouts</a>' + SEP + '<a href="ib.html">IB</a>' + SEP + '<a href="ib.html#theme-e">Theme E</a>' + SEP,
        'note': '<span class="head-note">Part 1 of 2 &middot; <a href="radioactive-decay.html">Part 2: Radioactive Decay &rarr;</a> &middot; HL = higher level only</span>',
        'tabs': [
            ('radiation', 'Alpha, Beta, Gamma', 'Alpha, Beta and Gamma', '<b>E.3</b>', False),
            ('equations', 'Decay Equations', 'Decay Equations', '<b>E.3</b>', False),
            ('complete', 'Complete the Equations', 'Complete the Equations', '<b>E.3</b>', False),
            ('levels', 'Energy Levels', 'Nuclear Energy Levels', HL + '<b>E.3</b>', True),
            ('explain', 'Explain MCQs', 'Definitions and Statements', '<b>E.3</b>', False),
            ('whichrow', 'Which Row? MCQs', 'Which Row?', '<b>E.3</b>', False),
        ],
    },
    'ib2': {
        'lv': 'ib', 'pg': 'dec',
        'file': 'radioactive-decay.html',
        'title': 'E.3 Radioactive Decay Workout',
        'store': 'ib-e3-decay-v7',
        'desc': 'IB Diploma Physics E.3 radioactive decay revision, part 2, with animations and their questions, calculations on every equation and exam-style multiple-choice questions: '
                'random and spontaneous decay, half-life and background count rate with integer half-lives, carbon dating, and at HL the decay constant, '
                'N = N&#8320;e<sup>&minus;&lambda;t</sup>, A = &lambda;N and T&frac12; = ln 2/&lambda;.',
        'crumbs': '<a href="index.html">Workouts</a>' + SEP + '<a href="ib.html">IB</a>' + SEP + '<a href="ib.html#theme-e">Theme E</a>' + SEP,
        'note': '<span class="head-note">Part 2 of 2 &middot; <a href="radiation-and-decay-equations.html">&larr; Part 1: Radiation and Decay Equations</a> &middot; HL = higher level only</span>',
        'tabs': [
            ('random', 'Random Decay', 'Random Decay and Half-Life', '<b>E.3</b>', False),
            ('cp', 'half-life-ib-practical.html', 'Half-Life Practical &rarr;', 'E.3 practical: determining the half-life of a nuclide'),
            ('carbon', 'Carbon Dating', 'Carbon Dating', '<b>E.3</b>', False),
            ('isotope', 'Which Isotope?', 'Which Isotope?', '<b>E.3</b>', False),
            ('calc', 'Calculations', 'Calculations', '<b>E.3</b>', False),
            ('explain', 'Explain MCQs', 'Definitions and Statements', '<b>E.3</b>', False),
            ('readgraph', 'Read the Graph MCQs', 'Read the Graph', '<b>E.3</b>', False),
        ],
    },
    'ial': {
        'lv': 'ial', 'pg': 'ial',
        'file': 'radioactive-decay-ial.html',
        'title': 'Radioactive Decay Workout',
        'store': 'ial-137-decay-v5',
        'desc': 'Edexcel International A Level Physics Unit 5 revision (spec 137 to 142) with animations and their questions, calculations on every equation and exam-style multiple-choice questions: '
                'background radiation, the nature, penetration, ionising ability and range of alpha, beta and gamma radiation, nuclear equations, '
                'the spontaneous and random nature of decay, half-life from a graph, carbon dating, and A = &lambda;N, &lambda; = ln 2/t&frac12;, '
                'N = N&#8320;e<sup>&minus;&lambda;t</sup>, A = A&#8320;e<sup>&minus;&lambda;t</sup> and the log equations.',
        'crumbs': '<a href="index.html">Workouts</a>' + SEP + '<a href="ial.html">IAL</a>' + SEP + '<a href="ial.html#unit-5">Unit 5</a>' + SEP,
        'note': '',
        'tabs': [
            ('radiation', 'Alpha, Beta, Gamma', 'Alpha, Beta and Gamma', '<b>138</b>', False),
            ('cp', 'gamma-absorption-practical.html', 'CP15 Practical &rarr;', 'Core practical 15: the absorption of gamma radiation by lead'),
            ('equations', 'Nuclear Equations', 'Nuclear Equations', '<b>139</b>', False),
            ('random', 'Random Decay', 'Random Decay and Half-Life', '<b>141</b><b>142</b>', False),
            ('cp', 'half-life-ial-practical.html', 'Half-Life Practical &rarr;', 'Practical: the half-life of a radioactive isotope from a graph of ln C against t'),
            ('carbon', 'Carbon Dating', 'Carbon Dating', '<b>142</b>', False),
            ('isotope', 'Which Isotope?', 'Which Isotope?', '<b>138</b><b>142</b>', False),
            ('calc', 'Calculations', 'Calculations', '<b>137</b><b>139</b><b>142</b>', False),
            ('explain', 'Explain MCQs', 'Definitions and Statements', '<b>137</b><b>138</b><b>141</b><b>142</b>', False),
            ('whichrow', 'Which Row? MCQs', 'Which Row?', '<b>138</b><b>139</b>', False),
            ('pickgraph', 'Pick the Graph MCQs', 'Pick the Graph', '<b>137</b><b>142</b>', False),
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
    for c in LEVELS.values():
        s = src
        for k, v in (('%%TITLE%%', c['title']), ('%%DESC%%', c['desc']), ('%%STORE%%', c['store']),
                     ('%%TABIDS%%', json.dumps([t[0] for t in c['tabs'] if t[0] != 'cp']).replace('"', "'").replace(' ', '')),
                     ('%%LV%%', c['lv']), ('%%PG%%', c['pg']), ('%%MARKUP%%', markup(c))):
            assert k in s, k
            s = s.replace(k, v)
        s = s.replace('<html lang="en"><head>', '<!-- Built by tools/radioactive-decay/build.py from page.html and content.js: edit the source and rebuild, never this file. -->\n<html lang="en"><head>', 1)
        open(os.path.join(ROOT, c['file']), 'w', encoding='utf-8').write(s)
        print('wrote', c['file'])
    subprocess.run([sys.executable, os.path.join(ROOT, 'tools', 'review', 'drafts.py'), 'sync'], cwd=ROOT, check=False)


if __name__ == '__main__':
    main()
