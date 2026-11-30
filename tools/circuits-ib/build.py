"""Build the IB B.5 Current and Circuits workout (TODO 6t, 30 Nov 2026).

    python3 tools/circuits-ib/build.py

page.html holds the shell and engine (copied from tools/shm/page.html, plus the .cir circuit-diagram CSS) and content.js
the activities, which branch on LV so an IAL Unit 2 twin can be added to LEVELS later (6s) without a second copy.
This script fills in the title, description, tabs and panels and writes electric-circuits-ib.html in the repo root, then
runs tools/review/drafts.py sync so the Draft tags are back. Edit page.html, content.js or this file, never the built page.
The first tabs are potential dividers and sensors; the rest of B.5 (current, pd, resistance, resistivity, series and
parallel, emf and internal resistance, power) is still to be added as more tabs or a second B.5 page.
"""
import json, os, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
SEP = '<span class="sep" aria-hidden="true">›</span>'

# (id, tab label, panel heading, spec badges HTML, HL tab?)
LEVELS = {
    'ib': {
        'file': 'electric-circuits-ib.html',
        'title': 'B.5 Current and Circuits Workout',
        'store': 'ib-b5-circuits-v1',
        'desc': 'IB Diploma Physics B.5 revision: potential dividers, LDRs and thermistors. Share out the pd, read a sensor&rsquo;s resistance from its graph, '
                'explain which way the output goes as it gets hotter or darker, design a night light and a fire alarm, and see what a voltmeter or a load across the output does.',
        'crumbs': '<a href="index.html">Workouts</a>' + SEP + '<a href="ib.html">IB</a>' + SEP + '<a href="ib.html#theme-b">Theme B</a>' + SEP,
        'note': '',
        'tabs': [
            ('overview', 'Warm Up', 'Warm Up', '<b>B.5</b>', False),
            ('divider', 'Potential Dividers', 'Potential Dividers', '<b>B.5</b>', False),
            ('sensors', 'LDRs and Thermistors', 'LDRs and Thermistors', '<b>B.5</b>', False),
            ('which', 'Which Way?', 'Which Way Does the Output Go?', '<b>B.5</b>', False),
            ('design', 'Sensor Circuits', 'Designing a Sensor Circuit', '<b>B.5</b>', False),
            ('loads', 'Meters and Loads', 'Meters and Loads on the Output', '<b>B.5</b>', False),
            ('exam', 'Exam', 'Exam Question', '<b>B.5</b>', False),
            ('sumup', 'Sum Up', 'Sum Up', '<b>B.5</b>', False),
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
        s = s.replace('<html lang="en"><head>', '<!-- Built by tools/circuits-ib/build.py from page.html and content.js: edit the source and rebuild, never this file. -->\n<html lang="en"><head>', 1)
        open(os.path.join(ROOT, c['file']), 'w', encoding='utf-8').write(s)
        print('wrote', c['file'])
    subprocess.run([sys.executable, os.path.join(ROOT, 'tools', 'review', 'drafts.py'), 'sync'], cwd=ROOT, check=False)


if __name__ == '__main__':
    main()
