"""Build the IAL Gravitational Fields workout (TODO 6f, 12 Dec 2026) in the IAL/IB format of 6 Dec 2026:
animation tabs with questions, Calculations, then Ratio, Explain and Which Row? MCQs.

    python3 tools/gravitational-fields/build.py

page.html holds the whole page: the shell and engine (copied from tools/radioactive-decay/page.html), and the content,
content.js. There is no IB twin (IB D.1 is not in Alex's IB order), so LV is always 'ial'; the LEVELS table is kept so an
IB D.1 page can be added later the way tools/shm/ does. This script fills in the title, description, tabs and panels and
writes gravitational-fields-ial.html (IAL 154 to 160) in the repo root, then runs tools/review/drafts.py sync so the Draft
tag is back. Edit page.html, content.js or this file, never the built page.
"""
import json, os, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
SEP = '<span class="sep" aria-hidden="true">›</span>'

# (id, tab label, panel heading, spec badges HTML, HL tab?), or ('cp', href, label, title) for a practical link
LEVELS = {
    'ial': {
        'file': 'gravitational-fields-ial.html',
        'title': 'Gravitational Fields Workout',
        'store': 'ial-154-gravity-v2',
        'desc': 'Edexcel International A Level Physics Unit 5 revision (spec 154 to 160) with animations and their questions, calculations on every equation and exam-style multiple-choice questions: '
                'gravitational fields and field strength g = F/m, Newton&rsquo;s law of gravitation F = Gm&#8321;m&#8322;/r&sup2;, g = Gm/r&sup2; for a point mass, '
                'gravitational potential V = &minus;Gm/r and changes in gravitational potential energy, gravitational and electric fields compared, and orbits with gravity as the centripetal force.',
        'crumbs': '<a href="index.html">Workouts</a>' + SEP + '<a href="ial.html">IAL</a>' + SEP + '<a href="ial.html#unit-5">Unit 5</a>' + SEP,
        'note': '',
        'tabs': [
            ('field', 'Field Strength', 'Gravitational Field Strength', '<b>154</b><b>155</b><b>157</b>', False),
            ('potential', 'Potential', 'Field Lines and Potential', '<b>154</b><b>157</b><b>158</b>', False),
            ('orbits', 'Orbits', 'Orbits', '<b>156</b><b>160</b>', False),
            ('calc', 'Calculations', 'Calculations', '<b>155</b><b>156</b><b>157</b><b>158</b><b>160</b>', False),
            ('ratios', 'Ratio MCQs', 'Ratios and Scaling', '<b>156</b><b>157</b><b>158</b>', False),
            ('explain', 'Explain MCQs', 'Definitions and Statements', '<b>154</b><b>158</b><b>159</b><b>160</b>', False),
            ('whichrow', 'Which Row? MCQs', 'Which Row?', '<b>156</b><b>158</b><b>159</b><b>160</b>', False),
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
        s = s.replace('<html lang="en"><head>', '<!-- Built by tools/gravitational-fields/build.py from page.html and content.js: edit the source and rebuild, never this file. -->\n<html lang="en"><head>', 1)
        open(os.path.join(ROOT, c['file']), 'w', encoding='utf-8').write(s)
        print('wrote', c['file'])
    subprocess.run([sys.executable, os.path.join(ROOT, 'tools', 'review', 'drafts.py'), 'sync'], cwd=ROOT, check=False)


if __name__ == '__main__':
    main()
