"""Build the C.5 Doppler Effect workout (IB, SL and HL) in the IAL/IB format of 6 Dec 2026 (TODO 6aa, 13 Dec 2026):
animation tabs, Calculations and three multiple-choice tabs.

    python3 tools/doppler/build.py

page.html holds the shell and engine (copied from tools/wave-model/page.html); content.js holds the content.
This script fills in the title, description, tabs and panels and writes doppler-effect.html in the repo root, then
runs tools/review/drafts.py sync so the Draft tag is back. Edit page.html, content.js or this file, never the built page.
"""
import json, os, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
SEP = '<span class="sep" aria-hidden="true">›</span>'

# (id, tab label, panel heading, spec badges HTML, HL tab?), or ('cp', href, label, title) for a practical link
C = {
    'file': 'doppler-effect.html',
    'title': 'C.5 Doppler Effect Workout',
    'store': 'ib-c5-doppler-effect-v3',
    'desc': 'IB Diploma Physics C.5 Doppler effect revision with animations, calculations and exam-style multiple-choice questions: '
            'wavefront diagrams for a moving source or observer, frequency&ndash;time graphs, red-shift and blue-shift of spectral lines with '
            '&Delta;f/f = &Delta;&lambda;/&lambda; &asymp; v/c, radar, and at HL the Doppler equations for sound from a moving source or to a moving observer.',
    'crumbs': '<a href="index.html">Workouts</a>' + SEP + '<a href="ib.html">IB</a>' + SEP + '<a href="ib.html#theme-c">Theme C</a>' + SEP,
    'note': '',
    'tabs': [
        ('sound', 'Sound', 'The Doppler Effect for Sound', '<b>C.5</b>', False),
        ('light', 'Light', 'The Doppler Effect for Light', '<b>C.5</b>', False),
        ('calc', 'Calculations', 'Calculations', '<b>C.2</b><b>C.5</b>', False),
        ('pickgraph', 'Pick the Graph MCQs', 'Pick the Graph', '<b>C.5</b>', False),
        ('whichrow', 'Which Row? MCQs', 'Which Row?', '<b>C.5</b>', False),
        ('explain', 'Explain MCQs', 'Explain', '<b>C.5</b>', False),
    ],
}


def markup(c):
    out = ['<div class="page">', '<header class="page-head">',
           '<nav class="eyebrow crumbs" aria-label="Breadcrumb">' + c['crumbs'] + '</nav>',
           '<h1>' + c['title'] + '</h1>']
    if c['note']:
        out.append(c['note'])
    out.append('</header>')
    out.append('<nav class="tabs" role="tablist" aria-label="Activities">')
    first = True
    for t in c['tabs']:
        if t[0] == 'cp':
            out.append('<a class="tab-btn tab-cp" href="%s" title="%s. Opens the practical page." aria-label="%s: open the practical page">%s</a>' % (t[1], t[3], t[3], t[2]))
            continue
        tid, lab, head, spec, hl = t
        out.append('<button class="tab-btn%s" role="tab" id="tab-%s" data-tab="%s" data-grp=""%s aria-selected="%s" aria-controls="panel-%s">%s</button>'
                   % (' is-active' if first else '', tid, tid, ' data-hl' if hl else '', 'true' if first else 'false', tid, lab))
        first = False
    out.append('</nav>')
    for i, (tid, lab, head, spec, hl) in enumerate(t for t in c['tabs'] if t[0] != 'cp'):
        out.append('<section id="panel-%s" class="panel" role="tabpanel" aria-labelledby="tab-%s"%s>' % (tid, tid, '' if i == 0 else ' hidden'))
        out.append('<div class="panel-head"><h2>%s</h2><div class="spec">%s</div></div>' % (head, spec))
        out.append('<div class="acts"></div>')
        out.append('</section>')
    out.append('</div>')
    return '\n'.join(out)


def main():
    s = open(os.path.join(HERE, 'page.html'), encoding='utf-8').read()
    s = s.replace('%%CONTENT%%', open(os.path.join(HERE, 'content.js'), encoding='utf-8').read())
    for k, v in (('%%TITLE%%', C['title']), ('%%DESC%%', C['desc']), ('%%STORE%%', C['store']),
                 ('%%TABIDS%%', json.dumps([t[0] for t in C['tabs'] if t[0] != 'cp']).replace('"', "'").replace(' ', '')),
                 ('%%LV%%', 'ib'), ('%%MARKUP%%', markup(C))):
        assert k in s, k
        s = s.replace(k, v)
    s = s.replace('<html lang="en"><head>', '<!-- Built by tools/doppler/build.py from page.html and content.js: edit the source and rebuild, never this file. -->\n<html lang="en"><head>', 1)
    open(os.path.join(ROOT, C['file']), 'w', encoding='utf-8').write(s)
    print('wrote', C['file'])
    subprocess.run([sys.executable, os.path.join(ROOT, 'tools', 'review', 'drafts.py'), 'sync'], cwd=ROOT, check=False)


if __name__ == '__main__':
    main()
