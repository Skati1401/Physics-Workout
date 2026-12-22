"""Build the Distances and the Expanding Universe Workout (TODO 6h, 13 Dec 2026), IAL 164-166 and 169-171, in the IAL/IB
format of 6 Dec 2026: animation tabs, Calculations and three multiple-choice tabs.

    python3 tools/distances/build.py

page.html holds the shell and engine (copied from tools/stars/page.html unchanged); content.js holds the content. This script
fills in the title, description, tabs and panels and writes expanding-universe-ial.html in the repo root, then runs
tools/review/drafts.py sync so the Draft tag is back. IAL only: the IB 2025 guide has no cosmology. Edit page.html, content.js
or this file, never the built page.
"""
import json, os, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
SEP = '<span class="sep" aria-hidden="true">›</span>'

# (id, tab label, panel heading, spec badges HTML, HL tab?)
LEVELS = {
    'ial': {
        'file': 'expanding-universe-ial.html',
        'title': 'Distances and the Expanding Universe Workout',
        'store': 'ial-164-distances-v2',
        'desc': 'Edexcel International A Level Physics Unit 5 revision (spec 164 to 166 and 169 to 171) with animations and their questions, calculations on every equation and exam-style multiple-choice questions: '
                'the inverse square law I = L/4&pi;d&sup2;, trigonometric parallax, standard candles and the distance ladder, the Doppler effect and red-shift z = &Delta;&lambda;/&lambda; &asymp; v/c, '
                'Hubble&rsquo;s law v = H<sub>0</sub>d and the age of the universe, and the uncertain fate of the universe and dark matter.',
        'crumbs': '<a href="index.html">Workouts</a>' + SEP + '<a href="ial.html">IAL</a>' + SEP + '<a href="ial.html#unit-5">Unit 5</a>' + SEP,
        'note': '',
        'tabs': [
            ('parallax', 'Parallax', 'Trigonometric Parallax', '<b>165</b>', False),
            ('candles', 'Standard Candles', 'Standard Candles', '<b>164</b><b>166</b>', False),
            ('ladder', 'Distance Ladder', 'The Distance Ladder', '<b>165</b><b>166</b><b>170</b><b>171</b>', False),
            ('doppler', 'Doppler Effect', 'The Doppler Effect', '<b>169</b>', False),
            ('redshift', 'Red-Shift', 'Red-Shift and Hubble&rsquo;s Law', '<b>169</b><b>170</b><b>171</b>', False),
            ('calc', 'Calculations', 'Calculations', '<b>164</b><b>165</b><b>166</b><b>169</b><b>170</b><b>171</b>', False),
            ('explain', 'Explain MCQs', 'Definitions and Statements', '<b>165</b><b>166</b><b>171</b>', False),
            ('ratio', 'Ratio MCQs', 'Ratios', '<b>164</b><b>165</b><b>170</b>', False),
            ('whichrow', 'Which Row? MCQs', 'Which Row?', '<b>164</b><b>165</b><b>169</b><b>170</b><b>171</b>', False),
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
        s = s.replace('<html lang="en"><head>', '<!-- Built by tools/distances/build.py from page.html and content.js: edit the source and rebuild, never this file. -->\n<html lang="en"><head>', 1)
        open(os.path.join(ROOT, c['file']), 'w', encoding='utf-8').write(s)
        print('wrote', c['file'])
    subprocess.run([sys.executable, os.path.join(ROOT, 'tools', 'review', 'drafts.py'), 'sync'], cwd=ROOT, check=False)


if __name__ == '__main__':
    main()
