"""Build the Momentum and Moments Workout (TODO 6o, 18 Dec 2026), IAL 13-16, in the IAL/IB format of 6 Dec 2026: two
animation tabs, Calculations and three multiple-choice tabs.

    python3 tools/momentum-ial/build.py

page.html holds the shell and engine (copied from tools/forces-ial/page.html); content.js holds the content. This script fills in
the title, description, tabs and panels and writes momentum-and-moments-ial.html in the repo root, then runs tools/review/drafts.py
sync so the Draft tag is back, and tools/display/sync.py for the Aa · Display button. IAL only: IB A.2 and A.4 are not in Alex's IB
order (tools/handoffs/ial-workouts.md, Unit 1). Edit page.html, content.js or this file, never the built page.
"""
import json, os, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
SEP = '<span class="sep" aria-hidden="true">›</span>'

# (id, tab label, panel heading, spec badges HTML, HL tab?)
LEVELS = {
    'ial': {
        'file': 'momentum-and-moments-ial.html',
        'title': 'Momentum and Moments Workout',
        'store': 'ial-13-momentum-moments-v1',
        'desc': 'Edexcel International A Level Physics Unit 1 revision (spec 13 to 16) with the collisions and seesaw animations and their questions, calculations and exam-style multiple-choice questions: '
                'momentum p = mv, the principle of conservation of linear momentum in collisions and explosions in one dimension, the moment of a force about a pivot, the centre of gravity and the principle of moments for a body in equilibrium.',
        'crumbs': '<a href="index.html">Workouts</a>' + SEP + '<a href="ial.html">IAL</a>' + SEP + '<a href="ial.html#unit-1">Unit 1</a>' + SEP,
        'note': '',
        'tabs': [
            ('momentum', 'Momentum', 'Momentum', '<b>13</b><b>14</b>', False),
            ('moments', 'Moments', 'Moments', '<b>15</b><b>16</b>', False),
            ('calc', 'Calculations', 'Calculations', '<b>13</b><b>14</b><b>15</b><b>16</b>', False),
            ('collisions', 'Collisions MCQs', 'Collisions', '<b>13</b><b>14</b>', False),
            ('equilibrium', 'Equilibrium MCQs', 'Equilibrium', '<b>15</b><b>16</b>', False),
            ('explain', 'Explain MCQs', 'Laws and Definitions', '<b>13</b><b>14</b><b>16</b>', False),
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
        s = s.replace('<html lang="en"><head>', '<!-- Built by tools/momentum-ial/build.py from page.html and content.js: edit the source and rebuild, never this file. -->\n<html lang="en"><head>', 1)
        open(os.path.join(ROOT, c['file']), 'w', encoding='utf-8').write(s)
        print('wrote', c['file'])
    subprocess.run([sys.executable, os.path.join(ROOT, 'tools', 'review', 'drafts.py'), 'sync'], cwd=ROOT, check=False)
    subprocess.run([sys.executable, os.path.join(ROOT, 'tools', 'display', 'sync.py')], cwd=ROOT, check=False)   # the Aa · Display button


if __name__ == '__main__':
    main()
