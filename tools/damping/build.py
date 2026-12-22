"""Build the Damping and Resonance Workout (TODO 6e, 12 Dec 2026) from one source, in the IAL/IB format of 6 Dec 2026:
animation tabs (nothing under the frames), Calculations, then three multiple-choice tabs.

    python3 tools/damping/build.py

page.html holds the shell and engine (copied from tools/shm/page.html); content.js holds the content and branches on
LV. It writes two pages in the repo root: damping-resonance-ial.html (IAL 148, 150 to 153) and, since TODO 6z
(14 Dec 2026), its IB twin standing-waves-resonance.html (IB C.4: the same damping, resonance and bridge frames, plus a
Standing Waves tab and IB-only Calculations and MCQs), then runs tools/review/drafts.py sync. Edit page.html,
content.js or this file, never the built page. A tab given as ('cp', href, label, title) is a core practical link on the
tab row, not a panel.
"""
import json, os, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
SEP = '<span class="sep" aria-hidden="true">›</span>'

# (id, tab label, panel heading, spec badges HTML, HL tab?), or ('cp', href, label, title) for a practical link
LEVELS = {
    'ib': {
        'file': 'standing-waves-resonance.html',
        'title': 'C.4 Standing Waves and Resonance Workout',
        'store': 'ib-c4-standing-waves-v2',
        'desc': 'IB Diploma Physics C.4 revision with animations and their questions, calculations and exam-style multiple-choice questions: '
                'how standing waves form from two identical waves travelling in opposite directions, nodes and antinodes, amplitude and phase along a standing wave, '
                'harmonics on strings and in pipes open at both ends or closed at one end, resonance and natural frequency, '
                'and the effect of light, critical and heavy damping on a system and on its resonance curve.',
        'crumbs': '<a href="index.html">Workouts</a>' + SEP + '<a href="ib.html">IB</a>' + SEP + '<a href="ib.html#theme-c">Theme C</a>' + SEP,
        'note': '',
        'tabs': [
            ('strings', 'Strings', 'Standing Waves on a String', '<b>C.4</b>', False),
            ('pipes', 'Pipes', 'Standing Waves in Pipes', '<b>C.4</b>', False),
            ('damping', 'Damping', 'Types of Damping', '<b>C.4</b>', False),
            ('resonance', 'Resonance', 'Forced Oscillations and Resonance', '<b>C.4</b>', False),
            ('bridge', 'Bridge Game', 'Stop the Bridge Wobbling', '<b>C.4</b>', False),
            ('calc', 'Calculations', 'Calculations', '<b>C.1</b><b>C.4</b>', False),
            ('expression', 'Which Expression? MCQs', 'Which Expression?', '<b>C.4</b>', False),
            ('whichrow', 'Which Row? MCQs', 'Which Row Is Correct?', '<b>C.4</b>', False),
            ('explain', 'Explain MCQs', 'Definitions and Statements', '<b>C.4</b>', False),
        ],
    },
    'ial': {
        'file': 'damping-resonance-ial.html',
        'title': 'Damping and Resonance Workout',
        'store': 'ial-148-damping-v2',
        'desc': 'Edexcel International A Level Physics Unit 5 revision (spec 148 and 150 to 153) with animations and their questions, calculations and exam-style multiple-choice questions: '
                'free, forced and damped oscillations, light, critical and heavy damping, energy in a damped oscillator, resonance when the driving frequency equals the natural frequency, '
                'how damping changes the resonance peak, and damping in buildings and bridges, including ductile materials in earthquake zones.',
        'crumbs': '<a href="index.html">Workouts</a>' + SEP + '<a href="ial.html">IAL</a>' + SEP + '<a href="ial.html#unit-5">Unit 5</a>' + SEP,
        'note': '',
        'tabs': [
            ('damping', 'Damping', 'Types of Damping', '<b>150</b><b>153</b>', False),
            ('resonance', 'Resonance', 'Forced Oscillations and Resonance', '<b>148</b><b>151</b><b>152</b>', False),
            ('cp', 'resonance-practical.html', 'CP16 Practical &rarr;', 'Core practical 16: an unknown mass from the oscillations of known masses'),
            ('bridge', 'Bridge Game', 'Stop the Bridge Wobbling', '<b>148</b><b>152</b><b>153</b>', False),
            ('calc', 'Calculations', 'Calculations', '<b>145</b><b>148</b><b>150</b><b>152</b><b>153</b>', False),
            ('pickgraph', 'Pick the Graph MCQs', 'Pick the Graph', '<b>147</b><b>152</b><b>153</b>', False),
            ('ratios', 'Ratio MCQs', 'Ratios and Scaling', '<b>145</b><b>148</b><b>150</b>', False),
            ('explain', 'Explain MCQs', 'Definitions and Statements', '<b>148</b><b>151</b><b>153</b>', False),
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
        s = s.replace('<html lang="en"><head>', '<!-- Built by tools/damping/build.py from page.html and content.js: edit the source and rebuild, never this file. -->\n<html lang="en"><head>', 1)
        open(os.path.join(ROOT, c['file']), 'w', encoding='utf-8').write(s)
        print('wrote', c['file'])
    subprocess.run([sys.executable, os.path.join(ROOT, 'tools', 'review', 'drafts.py'), 'sync'], cwd=ROOT, check=False)


if __name__ == '__main__':
    main()
