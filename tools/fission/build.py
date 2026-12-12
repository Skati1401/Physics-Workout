"""Build the two nuclear energy workouts from one source (TODO 6x IB E.4 Fission and its IAL twin 6i, 13 Dec 2026), in the
IAL/IB format of 6 Dec 2026: animation tabs, Calculations, then three multiple-choice tabs.

    python3 tools/fission/build.py

page.html is the shell and engine (copied from tools/radioactive-decay/page.html); content.js branches on LV ('ib' or 'ial').
This script fills in the title, description, tabs and panels for each level and writes fission.html (IB E.4) and
fission-and-fusion-ial.html (IAL 133 to 136) in the repo root, then runs tools/review/drafts.py sync so the Draft tags are
back. Edit page.html, content.js or this file, never the built pages.
"""
import json, os, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
SEP = '<span class="sep" aria-hidden="true">›</span>'
HL = '<b class="ta" title="Higher level only">HL</b>'

# (id, tab label, panel heading, spec badges HTML, HL tab?), or ('cp', href, label, title) for a practical link
LEVELS = {
    'ib': {
        'file': 'fission.html',
        'title': 'E.4 Fission Workout',
        'store': 'ib-e4-fission-v1',
        'desc': 'IB Diploma Physics E.4 fission revision with animations and their questions, calculations on every equation and exam-style multiple-choice questions: '
                'the energy released in fission from the change in mass and from binding energy per nucleon, chain reactions, '
                'the moderator, control rods, heat exchanger and shielding of a nuclear power station, fuel use, specific energy and fission products.',
        'crumbs': '<a href="index.html">Workouts</a>' + SEP + '<a href="ib.html">IB</a>' + SEP + '<a href="ib.html#theme-e">Theme E</a>' + SEP,
        'note': '',
        'tabs': [
            ('binding', 'Energy from Fission', 'Energy from Fission', '<b>E.3</b><b>E.4</b>', False),
            ('chain', 'Chain Reactions', 'Chain Reactions', '<b>E.4</b>', False),
            ('calc', 'Calculations', 'Calculations', '<b>E.4</b>', False),
            ('explain', 'Explain MCQs', 'Definitions and Statements', '<b>E.4</b>', False),
            ('whichrow', 'Which Row? MCQs', 'Which Row?', '<b>E.4</b>', False),
            ('ratio', 'Ratio MCQs', 'Ratios', '<b>E.4</b>', False),
        ],
    },
    'ial': {
        'file': 'fission-and-fusion-ial.html',
        'title': 'Binding Energy, Fission and Fusion Workout',
        'store': 'ial-133-nuclear-v1',
        'desc': 'Edexcel International A Level Physics Unit 5 revision (spec 133 to 136) with animations and their questions, calculations on every equation and exam-style multiple-choice questions: '
                'mass deficit and binding energy with &Delta;E = c&sup2;&Delta;m, the atomic mass unit, the binding energy per nucleon curve, '
                'fission and chain reactions, and fusion with the very high temperature and density it needs.',
        'crumbs': '<a href="index.html">Workouts</a>' + SEP + '<a href="ial.html">IAL</a>' + SEP + '<a href="ial.html#unit-5">Unit 5</a>' + SEP,
        'note': '',
        'tabs': [
            ('binding', 'Binding Energy', 'Binding Energy, Fission and Fusion', '<b>133</b><b>134</b><b>135</b>', False),
            ('chain', 'Chain Reaction', 'Fission Chain Reaction', '<b>135</b>', False),
            ('fusion', 'Fusion', 'Conditions for Fusion', '<b>136</b>', False),
            ('calc', 'Calculations', 'Calculations', '<b>133</b><b>134</b><b>135</b>', False),
            ('explain', 'Explain MCQs', 'Definitions and Statements', '<b>133</b><b>135</b><b>136</b>', False),
            ('whichrow', 'Which Row? MCQs', 'Which Row?', '<b>135</b><b>136</b>', False),
            ('readgraph', 'Read the Graph MCQs', 'Read the Graph', '<b>133</b><b>135</b>', False),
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
        s = s.replace('<html lang="en"><head>', '<!-- Built by tools/fission/build.py from page.html and content.js: edit the source and rebuild, never this file. -->\n<html lang="en"><head>', 1)
        open(os.path.join(ROOT, c['file']), 'w', encoding='utf-8').write(s)
        print('wrote', c['file'])
    subprocess.run([sys.executable, os.path.join(ROOT, 'tools', 'review', 'drafts.py'), 'sync'], cwd=ROOT, check=False)


if __name__ == '__main__':
    main()
