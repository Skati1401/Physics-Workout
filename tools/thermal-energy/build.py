"""Build the two Thermal Energy workouts from one source (TODO 6j, 13 Dec 2026), in the IAL/IB format of 6 Dec 2026: animation
tabs, Calculations and three multiple-choice tabs.

    python3 tools/thermal-energy/build.py

page.html holds the shell and engine (copied from tools/stars/page.html unchanged); content.js holds the content, which branches
on LV ('ib' or 'ial'). This script fills in the title, description, tabs and panels for each level and writes
thermal-energy-ial.html (IAL 125, 128, 129) and thermal-energy.html (IB B.1 Thermal Energy Transfers) in the repo root, then runs
tools/review/drafts.py sync so the Draft tags are back. Edit page.html, content.js or this file, never the built pages.
"""
import json, os, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
SEP = '<span class="sep" aria-hidden="true">›</span>'
HL = '<b class="ta" title="Higher level only">HL</b>'

# (id, tab label, panel heading, spec badges HTML, HL tab?), or ('cp', href, label, title) for a practical link
B1 = '<b>B.1</b>'
LEVELS = {
    'ib': {
        'file': 'thermal-energy.html',
        'title': 'B.1 Thermal Energy Transfers Workout',
        'store': 'ib-b1-thermal-energy-v2',
        'desc': 'IB Diploma Physics B.1 Thermal Energy Transfers revision with animations, calculations on every equation and exam-style multiple-choice questions: '
                'internal energy and the kelvin temperature, specific heat capacity Q = mc&Delta;T, specific latent heat Q = mL, heating curves and changes of state, '
                'mixing problems, thermal conduction &Delta;Q/&Delta;t = kA&Delta;T/&Delta;x, convection, black-body radiation, L = &sigma;AT&#8308; and Wien&rsquo;s displacement law.',
        'crumbs': '<a href="index.html">Workouts</a>' + SEP + '<a href="ib.html">IB</a>' + SEP + '<a href="ib.html#theme-b">Theme B</a>' + SEP,
        'note': '',
        'tabs': [
            ('heating', 'Heating', 'Specific Heat Capacity', B1, False),
            ('state', 'Changing State', 'Changing State and Internal Energy', B1, False),
            ('transfer', 'Heat Transfer', 'Conduction, Convection and Radiation', B1, False),
            ('blackbody', 'Black Bodies', 'Black-Body Radiation', B1, False),
            ('calc', 'Calculations', 'Calculations', B1, False),
            ('explain', 'Explain MCQs', 'Definitions and Statements', B1, False),
            ('ratio', 'Ratio MCQs', 'Ratios and Expressions', B1, False),
            ('readgraph', 'Read the Graph MCQs', 'Read the Heating Curve', B1, False),
        ],
    },
    'ial': {
        'file': 'thermal-energy-ial.html',
        'title': 'Thermal Energy Workout',
        'store': 'ial-125-thermal-energy-v2',
        'desc': 'Edexcel International A Level Physics Unit 5 revision (spec 125, 128 and 129) with animations and their questions, calculations on every equation and exam-style multiple-choice questions: '
                'specific heat capacity &Delta;E = mc&Delta;&theta;, specific latent heat &Delta;E = L&Delta;m, heating curves, two-stage and mixing problems, '
                'internal energy as the sum of the random kinetic and potential energies of the molecules, and absolute zero.',
        'crumbs': '<a href="index.html">Workouts</a>' + SEP + '<a href="ial.html">IAL</a>' + SEP + '<a href="ial.html#unit-5">Unit 5</a>' + SEP,
        'note': '',
        'tabs': [
            ('heating', 'Heating', 'Specific Heat Capacity', '<b>125</b>', False),
            ('state', 'Changing State', 'Changing State and Internal Energy', '<b>125</b><b>128</b>', False),
            ('cp', 'thermistor-practical.html', 'CP12 Practical &rarr;', 'Core practical 12: calibrate a thermistor in a potential divider circuit as a thermostat'),
            ('cp', 'latent-heat-practical.html', 'CP13 Practical &rarr;', 'Core practical 13: the specific latent heat of a substance'),
            ('calc', 'Calculations', 'Calculations', '<b>125</b><b>127</b>', False),
            ('whichrow', 'Which Row? MCQs', 'Which Row?', '<b>125</b><b>128</b><b>129</b>', False),
            ('explain', 'Explain MCQs', 'Definitions and Statements', '<b>125</b><b>128</b><b>129</b>', False),
            ('readgraph', 'Read the Graph MCQs', 'Read the Heating Curve', '<b>125</b><b>128</b>', False),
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
        s = s.replace('<html lang="en"><head>', '<!-- Built by tools/thermal-energy/build.py from page.html and content.js: edit the source and rebuild, never this file. -->\n<html lang="en"><head>', 1)
        open(os.path.join(ROOT, c['file']), 'w', encoding='utf-8').write(s)
        print('wrote', c['file'])
    subprocess.run([sys.executable, os.path.join(ROOT, 'tools', 'review', 'drafts.py'), 'sync'], cwd=ROOT, check=False)


if __name__ == '__main__':
    main()
