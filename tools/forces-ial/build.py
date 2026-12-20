"""Build the Forces and Newton's Laws Workout (TODO 6n, 18 Dec 2026), IAL 8-10 and 12, in the IAL/IB format of 6 Dec 2026: three
animation tabs, Calculations and three multiple-choice tabs.

    python3 tools/forces-ial/build.py

page.html holds the shell and engine (copied from tools/vectors-ial/page.html); content.js holds the content. This script fills in
the title, description, tabs and panels and writes forces-newtons-laws-ial.html in the repo root, then runs tools/review/drafts.py
sync so the Draft tag is back, and tools/display/sync.py for the Aa · Display button. IAL only: IB A.2 is not in Alex's IB order
(tools/handoffs/ial-workouts.md, Unit 1). Edit page.html, content.js or this file, never the built page.
"""
import json, os, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
SEP = '<span class="sep" aria-hidden="true">›</span>'

# (id, tab label, panel heading, spec badges HTML, HL tab?), or ('cp', href, label, title) for a practical link
LEVELS = {
    'ial': {
        'file': 'forces-newtons-laws-ial.html',
        'title': "Forces and Newton's Laws Workout",
        'store': 'ial-8-forces-newtons-laws-v1',
        'desc': "Edexcel International A Level Physics Unit 1 revision (spec 8 to 10 and 12) with the free-body diagram, Newton's laws and skydiver animations and their questions, calculations and exam-style multiple-choice questions: "
                "free-body force diagrams and the centre of gravity, ΣF = ma and Newton's first law, terminal velocity, weight and gravitational field strength, and Newton's third law pairs Links to core practical 1.",
        'crumbs': '<a href="index.html">Workouts</a>' + SEP + '<a href="ial.html">IAL</a>' + SEP + '<a href="ial.html#unit-1">Unit 1</a>' + SEP,
        'note': '',
        'tabs': [
            ('fbd', 'Free-Body Diagrams', 'Free-Body Diagrams', '<b>8</b>', False),
            ('laws', "Newton's Laws", "Newton's Laws", '<b>9</b><b>12</b>', False),
            ('skydiver', 'Terminal Velocity', 'Terminal Velocity', '<b>9</b>', False),
            ('calc', 'Calculations', 'Calculations', '<b>9</b><b>10</b>', False),
            ('diagram', 'Pick the Diagram MCQs', 'Pick the Diagram', '<b>8</b><b>9</b>', False),
            ('equation', 'Which Equation? MCQs', 'Which Equation?', '<b>9</b><b>10</b>', False),
            ('explain', 'Explain MCQs', 'Laws and Definitions', '<b>9</b><b>10</b><b>12</b>', False),
            ('cp', 'free-fall-practical.html', 'CP1 Practical &rarr;', 'Core practical 1: the acceleration of free fall'),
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
        s = s.replace('<html lang="en"><head>', '<!-- Built by tools/forces-ial/build.py from page.html and content.js: edit the source and rebuild, never this file. -->\n<html lang="en"><head>', 1)
        open(os.path.join(ROOT, c['file']), 'w', encoding='utf-8').write(s)
        print('wrote', c['file'])
    subprocess.run([sys.executable, os.path.join(ROOT, 'tools', 'review', 'drafts.py'), 'sync'], cwd=ROOT, check=False)
    subprocess.run([sys.executable, os.path.join(ROOT, 'tools', 'display', 'sync.py')], cwd=ROOT, check=False)   # the Aa · Display button


if __name__ == '__main__':
    main()
