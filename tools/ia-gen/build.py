#!/usr/bin/env python3
"""Build an IA practice page (ia-<slug>.html) from the shared IA engine and one experiment's data file.

    python3 tools/ia-gen/build.py pendulum            # writes ia-pendulum.html
    python3 tools/ia-gen/build.py --all               # rebuilds every IA page
    python3 tools/ia-gen/build.py --check pendulum    # builds, then runs node --check on the script

Files:
    engine.js                     the step-by-step engine: state, checks, checklists, the nine steps, Excel in and out, the Word report
    ia.css                        the IA page styles (added after the practical template's style.css)
    experiments/<slug>/page.json  file, title, description, store key, accent
    experiments/<slug>/data.js    everything about the experiment (const X = {...}): the model method and diagram, the DRAFT
                                  checklists, the table columns, the Excel layout and formulas, the physics checks, the conclusion
                                  and evaluation questions, and the wording the engine shows for it. A new experiment is a
                                  new folder: pendulum (5 Dec 2026) and yds, Young's double slit (20 Dec 2026, 9ap).

The page shell (head, fonts, design tokens, tabs, buttons, tables) is the practical template's head.html and style.css,
so the IA pages look like the practical pages. The finished page is an ordinary self-contained HTML file in the repo
root; only the two vendored libraries (vendor/exceljs, vendor/docx) load from the site, and only when a button is pressed.
"""
import html, json, os, re, subprocess, sys, tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(os.path.dirname(HERE))
PT = os.path.join(REPO, 'tools', 'practical-gen', 'template')

STEPS = [('s1', '1 Method', 'Method and Diagram'), ('s2', '2 Variables', 'Variables'), ('s3', '3 Results', 'Results'),
         ('s4', '4 Excel', 'Processing in Excel'), ('s5', '5 Graph', 'Graph in Excel'), ('s6', '6 Max and Min', 'Max and Min Lines'),
         ('s7', '7 Conclusion', 'Conclusion'), ('s8', '8 Evaluation', 'Evaluation'), ('s9', '9 Report', 'Your Report')]


def read(*p):
    with open(os.path.join(*p), encoding='utf-8') as f:
        return f.read()


def build(slug):
    d = os.path.join(HERE, 'experiments', slug)
    cfg = json.loads(read(d, 'page.json'))
    head = read(PT, 'head.html').replace('{{TITLE}}', cfg['title'])
    head = head.replace('{{DESCRIPTION}}', '\n<meta name="description" content="%s">' % html.escape(cfg['description'], quote=True))
    head = head.replace('{{NOINDEX}}', '<meta name="robots" content="noindex">' if cfg.get('noindex') else '')
    acc = cfg['accent']
    style = (read(PT, 'style.css').replace('{{ACCENT}}', acc['light'][0]).replace('{{ACCENT_SOFT}}', acc['light'][1])
             .replace('{{ACCENT_DARK}}', acc['dark'][0]).replace('{{ACCENT_SOFT_DARK}}', acc['dark'][1]))
    style += '\n' + read(HERE, 'ia.css')
    sep = '<span class="sep" aria-hidden="true">›</span>'
    crumbs = ('<nav class="eyebrow crumbs" aria-label="Breadcrumb"><a href="index.html">Workouts</a>%s'
              '<a href="ib.html">IB</a>%s<a href="ib.html#unit-ia">Internal Assessment</a>%s</nav>' % (sep, sep, sep))
    tabs = '\n'.join('<button class="tab-btn%s" role="tab" id="tab-%s" data-tab="%s" aria-selected="%s" aria-controls="panel-%s">%s</button>'
                     % (' is-active' if i == 0 else '', s, s, 'true' if i == 0 else 'false', s, lab) for i, (s, lab, _) in enumerate(STEPS))
    panels = '\n'.join('<section id="panel-%s" class="panel" role="tabpanel" aria-labelledby="tab-%s"%s>\n'
                       '<div class="panel-head"><h2>%s</h2><div class="spec"><b>IA</b></div></div>\n<div class="ia-split"><div class="ia-main"></div>'
                       '<aside class="ia-aside" aria-label="Checklist"></aside></div>\n<div class="ia-nav"></div>\n</section>'
                       % (s, s, '' if i == 0 else ' hidden', t) for i, (s, _, t) in enumerate(STEPS))
    engine = read(HERE, 'engine.js').replace('{{STORE_KEY}}', cfg['storeKey']).replace('{{TAB_IDS}}', json.dumps([s[0] for s in STEPS]))
    data = read(d, 'data.js')
    out = (head + '<style>\n' + style + '</style>\n<div class="page">\n<header class="page-head">\n' + crumbs + '\n<h1>' + cfg['title']
           + '</h1>\n<span class="ia-progress" aria-live="polite"></span>\n</header>\n'
           + '<nav class="tabs" role="tablist" aria-label="Steps">\n' + tabs + '\n</nav>\n' + panels + '\n</div>\n'
           + read(REPO, 'tools', 'licence', 'footer.html') + '<script>\n(function(){\n"use strict";\n' + data + '\n' + engine + '\n})();\n</script>\n</body>\n</html>\n')
    leftover = re.findall(r'\{\{[A-Z_]+\}\}', out)
    assert not leftover, 'unfilled placeholders: %s' % leftover
    sys.path.insert(0, os.path.join(REPO, 'tools', 'review'))
    import drafts  # Draft tag and reviewer button, from tools/REVIEW.md
    out = drafts.add_block(out, cfg['file'])
    path = os.path.join(REPO, cfg['file'])
    with open(path, 'w', encoding='utf-8') as f:
        f.write(out)
    return path


def node_check(path):
    js = re.findall(r'<script>(.*?)</script>', read(path), re.S)[-1]
    with tempfile.NamedTemporaryFile('w', suffix='.js', delete=False) as f:
        f.write(js)
    r = subprocess.run(['node', '--check', f.name], capture_output=True, text=True)
    os.unlink(f.name)
    if r.returncode:
        sys.exit('node --check failed for %s:\n%s' % (path, r.stderr))


if __name__ == '__main__':
    args = sys.argv[1:]
    check = '--check' in args
    args = [a for a in args if a != '--check']
    if args == ['--all']:
        args = sorted(os.listdir(os.path.join(HERE, 'experiments')))
    if not args:
        sys.exit(__doc__)
    for slug in args:
        p = build(slug)
        if check:
            node_check(p)
        print('built', os.path.relpath(p, REPO))
