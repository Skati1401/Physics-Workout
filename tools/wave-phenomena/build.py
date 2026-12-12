"""Build the IB C.3 Wave Phenomena Workout (TODO 6y, 13 Dec 2026) in the IAL/IB format of 6 Dec 2026:
animation tabs (nothing under the frames), Calculations, then three multiple-choice tabs.

    python3 tools/wave-phenomena/build.py

page.html holds the shell and engine (copied from tools/quantum-physics/page.html); content.js holds the content.
IB only: IAL waves are Unit 2, which waits (TODO 6s). Writes wave-phenomena.html in the repo root, then runs
tools/review/drafts.py sync so the Draft tag is back. Edit page.html, content.js or this file, never the built page.
"""
import json, os, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
SEP = '<span class="sep" aria-hidden="true">›</span>'
HL = '<b class="ta" title="Higher level only">HL</b>'

# (id, tab label, panel heading, spec badges HTML, HL tab?)
C = {
    'file': 'wave-phenomena.html',
    'title': 'C.3 Wave Phenomena Workout',
    'store': 'ib-c3-wave-phenomena-v1',
    'desc': 'IB Diploma Physics C.3 Wave Phenomena revision with animations and their questions, calculations on every equation and exam-style multiple-choice questions: '
            'wavefronts and rays, reflection, refraction and diffraction, Snell&rsquo;s law, the critical angle and total internal reflection, superposition of pulses, '
            'coherent sources, path difference and double-slit interference with s = &lambda;D/d; at HL, single-slit diffraction with &theta; = &lambda;/b and the diffraction grating with n&lambda; = d sin &theta;.',
    'crumbs': '<a href="index.html">Workouts</a>' + SEP + '<a href="ib.html">IB</a>' + SEP + '<a href="ib.html#theme-c">Theme C</a>' + SEP,
    'note': '<span class="head-note">HL = higher level only</span>',
    'tabs': [
        ('ripple', 'Ripple Tank', 'Wavefronts and Rays', '<b>C.3</b>', False),
        ('refraction', 'Refraction', 'Snell&rsquo;s Law and Total Internal Reflection', '<b>C.3</b>', False),
        ('superposition', 'Superposition', 'Superposition of Pulses', '<b>C.3</b>', False),
        ('doubleslit', 'Double Slit', 'Double-Slit Interference', '<b>C.3</b>', False),
        ('grating', 'Grating', 'Diffraction Grating', HL + '<b>C.3</b>', True),
        ('calc', 'Calculations', 'Calculations', '<b>C.3</b>', False),
        ('explain', 'Explain MCQs', 'Definitions and Statements', '<b>C.3</b>', False),
        ('whichrow', 'Which Row? MCQs', 'Which Row?', '<b>C.3</b>', False),
        ('expression', 'Which Expression? MCQs', 'Which Expression?', '<b>C.3</b>', False),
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
    for i, (tid, lab, head, spec, hl) in enumerate(c['tabs']):
        out.append('<button class="tab-btn%s" role="tab" id="tab-%s" data-tab="%s" data-grp=""%s aria-selected="%s" aria-controls="panel-%s">%s</button>'
                   % (' is-active' if i == 0 else '', tid, tid, ' data-hl' if hl else '', 'true' if i == 0 else 'false', tid, lab))
    out.append('</nav>')
    for i, (tid, lab, head, spec, hl) in enumerate(c['tabs']):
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
                 ('%%TABIDS%%', json.dumps([t[0] for t in C['tabs']]).replace('"', "'").replace(' ', '')),
                 ('%%LV%%', 'ib'), ('%%MARKUP%%', markup(C))):
        assert k in s, k
        s = s.replace(k, v)
    s = s.replace('<html lang="en"><head>', '<!-- Built by tools/wave-phenomena/build.py from page.html and content.js: edit the source and rebuild, never this file. -->\n<html lang="en"><head>', 1)
    open(os.path.join(ROOT, C['file']), 'w', encoding='utf-8').write(s)
    print('wrote', C['file'])
    subprocess.run([sys.executable, os.path.join(ROOT, 'tools', 'review', 'drafts.py'), 'sync'], cwd=ROOT, check=False)


if __name__ == '__main__':
    main()
