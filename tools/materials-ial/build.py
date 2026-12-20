"""Build the Materials Workout (TODO 6r, 19 Dec 2026), IAL 27-32, in the IAL/IB format of 6 Dec 2026: the Stretching to Breaking
animation tab (animations/stretching-materials.html, framed 20 Dec 2026, TODO 9ao), Calculations and three multiple-choice tabs. The tab
row ends with the link to core practical 3, the Young modulus (added 20 Dec 2026, TODO 5j).

    python3 tools/materials-ial/build.py

page.html holds the shell and engine (copied unchanged from tools/fluids-ial/page.html); content.js holds the content. This script
fills in the title, description, tabs and panels and writes materials-ial.html in the repo root, then runs tools/review/drafts.py sync
so the Draft tag is back, and tools/display/sync.py for the Aa · Display button. IAL only: IB A.2 and A.3 are not in Alex's IB order
(tools/handoffs/ial-workouts.md, Unit 1). Edit page.html, content.js or this file, never the built page.
"""
import json, os, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
SEP = '<span class="sep" aria-hidden="true">›</span>'

# (id, tab label, panel heading, spec badges HTML, HL tab?), or ('cp', href, label, title) for a practical link
LEVELS = {
    'ial': {
        'file': 'materials-ial.html',
        'title': 'Materials Workout',
        'store': 'ial-27-materials-v1',
        'desc': 'Edexcel International A Level Physics Unit 1 revision (spec 27 to 32) with the stretching to breaking animation and its questions, calculations and exam-style multiple-choice questions: '
                'Hooke&rsquo;s law ΔF = kΔx and stiffness, springs in series and in parallel, stress, strain and the Young modulus, force&ndash;extension '
                'and stress&ndash;strain graphs, the limit of proportionality, elastic limit, yield point and breaking stress, and elastic strain energy '
                'ΔE = ½FΔx and the area under the graph. Links to core practical 3.',
        'crumbs': '<a href="index.html">Workouts</a>' + SEP + '<a href="ial.html">IAL</a>' + SEP + '<a href="ial.html#unit-1">Unit 1</a>' + SEP,
        'note': '',
        'tabs': [
            ('stretch', 'Stretching', 'Stretching to Breaking', '<b>27</b><b>28</b><b>29</b><b>30</b><b>32</b>', False),
            ('calc', 'Calculations', 'Calculations', '<b>27</b><b>28</b><b>32</b>', False),
            ('ratio', 'Ratio MCQs', 'Springs and Wires: Ratios', '<b>27</b><b>28</b><b>30</b><b>32</b>', False),
            ('readgraph', 'Read the Graph MCQs', 'Force&ndash;Extension and Stress&ndash;Strain Graphs', '<b>27</b><b>28</b><b>29</b><b>30</b><b>32</b>', False),
            ('explain', 'Explain MCQs', 'Terms and Properties', '<b>28</b><b>29</b><b>30</b>', False),
            ('cp', 'young-modulus-practical.html', 'CP3 Practical &rarr;', 'Core practical 3: determine the Young modulus of a material'),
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
        s = s.replace('<html lang="en"><head>', '<!-- Built by tools/materials-ial/build.py from page.html and content.js: edit the source and rebuild, never this file. -->\n<html lang="en"><head>', 1)
        open(os.path.join(ROOT, c['file']), 'w', encoding='utf-8').write(s)
        print('wrote', c['file'])
    subprocess.run([sys.executable, os.path.join(ROOT, 'tools', 'review', 'drafts.py'), 'sync'], cwd=ROOT, check=False)
    subprocess.run([sys.executable, os.path.join(ROOT, 'tools', 'display', 'sync.py')], cwd=ROOT, check=False)   # the Aa · Display button


if __name__ == '__main__':
    main()
