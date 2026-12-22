"""Build the two Ideal Gases workouts from one source (TODO 6k, 13 Dec 2026), in the IAL/IB format of 6 Dec 2026: animation tabs,
Calculations and three multiple-choice tabs.

    python3 tools/ideal-gases/build.py

page.html holds the shell and engine (copied from tools/stars/page.html, with one line added for the taller graph sketches);
content.js holds the content, which branches on LV ('ib' or 'ial'). This script fills in the title, description, tabs and panels
for each level and writes ideal-gases-ial.html (IAL 129 to 132) and ideal-gases.html (IB B.3 Gas Laws) in the repo root, then runs
tools/review/drafts.py sync so the Draft tags are back. Edit page.html, content.js or this file, never the built pages.
After building, run python3 tools/display/sync.py to put the Aa · Display panel back.
"""
import json, os, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
SEP = '<span class="sep" aria-hidden="true">›</span>'
HL = '<b class="ta" title="Higher level only">HL</b>'

# (id, tab label, panel heading, spec badges HTML, HL tab?), or ('cp', href, label, title) for a practical link
LEVELS = {
    'ial': {
        'file': 'ideal-gases-ial.html',
        'title': 'Ideal Gases Workout',
        'store': 'ial-129-gases-v1',
        'desc': 'Edexcel International A Level Physics Unit 5 revision (spec 129 to 132) with animations and their questions, calculations on every equation and exam-style multiple-choice questions: '
                'absolute zero and the mean kinetic energy of molecules, the gas laws and pV = NkT, how molecules colliding with the walls make a pressure, '
                'deriving and using &frac12;m&lang;c&sup2;&rang; = &frac32;kT, and Boyle&rsquo;s law (core practical 14).',
        'crumbs': '<a href="index.html">Workouts</a>' + SEP + '<a href="ial.html">IAL</a>' + SEP + '<a href="ial.html#unit-5">Unit 5</a>' + SEP,
        'note': '',
        'tabs': [
            ('molecules', 'Molecules', 'Molecules and Pressure', '<b>129</b><b>130</b>', False),
            ('laws', 'Gas Laws', 'The Gas Laws', '<b>129</b><b>130</b><b>131</b>', False),
            ('cp', 'boyles-law-practical.html', 'CP14 Practical &rarr;', 'Core practical 14: Boyle&rsquo;s law'),
            ('derive', 'Derivation', 'Kinetic Theory: &frac12;m&lang;c&sup2;&rang; = &frac32;kT', '<b>132</b>', False),
            ('calc', 'Calculations', 'Calculations', '<b>128</b><b>129</b><b>130</b><b>132</b>', False),
            ('explain', 'Explain MCQs', 'Explanations and Statements', '<b>129</b><b>130</b><b>132</b>', False),
            ('ratio', 'Ratio MCQs', 'Ratios', '<b>129</b><b>130</b><b>132</b>', False),
            ('graph', 'Graph MCQs', 'Pick and Read the Graph', '<b>129</b><b>130</b><b>131</b>', False),
        ],
    },
    'ib': {
        'file': 'ideal-gases.html',
        'title': 'B.3 Gas Laws Workout',
        'store': 'ib-b3-gases-v1',
        'desc': 'IB Diploma Physics B.3 Gas Laws revision with animations and their questions, calculations on every equation and exam-style multiple-choice questions: '
                'pressure from molecules colliding with the walls, the gas laws, pV = nRT = Nk<sub>B</sub>T, the amount of substance n = N/N<sub>A</sub>, the assumptions of the kinetic model, '
                'p = &#8531;&rho;v&#772;&sup2;, the mean kinetic energy E<sub>k</sub> = &frac32;k<sub>B</sub>T, the internal energy of an ideal gas and how real gases differ from ideal gases.',
        'crumbs': '<a href="index.html">Workouts</a>' + SEP + '<a href="ib.html">IB</a>' + SEP + '<a href="ib.html#theme-b">Theme B</a>' + SEP,
        'note': '',
        'tabs': [
            ('molecules', 'Molecules', 'Molecules and Pressure', '<b>B.3</b>', False),
            ('laws', 'Gas Laws', 'The Gas Laws', '<b>B.3</b>', False),
            ('derive', 'Derivation', 'The Kinetic Model: E<sub>k</sub> = &frac32;k<sub>B</sub>T', '<b>B.1</b><b>B.3</b>', False),
            ('calc', 'Calculations', 'Calculations', '<b>B.1</b><b>B.3</b>', False),
            ('explain', 'Explain MCQs', 'Explanations and Statements', '<b>B.3</b>', False),
            ('ratio', 'Ratio MCQs', 'Ratios', '<b>B.3</b>', False),
            ('whichrow', 'Which Row? MCQs', 'Which Row?', '<b>B.3</b>', False),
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
        s = s.replace('<html lang="en"><head>', '<!-- Built by tools/ideal-gases/build.py from page.html and content.js: edit the source and rebuild, never this file. -->\n<html lang="en"><head>', 1)
        open(os.path.join(ROOT, c['file']), 'w', encoding='utf-8').write(s)
        print('wrote', c['file'])
    subprocess.run([sys.executable, os.path.join(ROOT, 'tools', 'review', 'drafts.py'), 'sync'], cwd=ROOT, check=False)


if __name__ == '__main__':
    main()
