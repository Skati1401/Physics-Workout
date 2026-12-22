#!/usr/bin/env python3
"""Site review step 2 (TODO 18): inventory of every listed page.

Reads the course lists (workouts and animations), opens every page they link to in
headless Chromium (Playwright) and writes two CSV files:

  inventory-activities.csv  one row per activity (tab rows with no activity too):
                            page, level, tab, the tab's claimed spec points, activity kind,
                            title, item count and a time estimate
  inventory-pages.csv       one row per page: kind, level, list section, tabs, activities,
                            minutes, spec points claimed, frames, which workouts frame it,
                            and for animations the level switch, modes and Questions mode

Time estimate (tools/WORKOUTS.md section 5): 1.5 min per Calculate question, 0.3 min per
sort, order or match card or gap, 0.75 min per multiple-choice question, 3 min per framed
animation or written exam answer, 0.6 min per crossword clue, plus 0.3 min per tab.
IAL and IB workouts: a Calculations tab counts as 3 cards, 4.5 min (Alex, 20 Dec 2026, 18l decision 2).
Kinds the rule does not cover get a rough figure and est_note says so.

Usage: python3 tools/site-review/inventory.py [--levels IGCSE,KS3] [--out DIR]
"""
import argparse, csv, json, os, re, subprocess, sys, time, socket
from html.parser import HTMLParser
from urllib.parse import urljoin, urlparse, parse_qs

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
LISTS = {
    'year-9.html': ('KS3', 'workout'), 'igcse.html': ('IGCSE', 'workout'),
    'ial.html': ('IAL', 'workout'), 'ib.html': ('IB', 'workout'),
    'animations/year-9.html': ('KS3', 'animation'), 'animations/igcse.html': ('IGCSE', 'animation'),
    'animations/ial.html': ('IAL', 'animation'), 'animations/ib.html': ('IB', 'animation'),
    'animations/extension.html': ('Extension', 'animation'),
}

class ListParser(HTMLParser):
    """Cards on a course list: href, the unit or theme heading above it, card text, teacher-only."""
    def __init__(self):
        super().__init__(); self.sec = None; self.stack = []; self.li = []; self.inh = False
        self.h = ''; self.a = None; self.at = ''; self.cards = []; self.svg = 0
    def handle_starttag(self, t, a):
        a = dict(a)
        if t in ('section', 'details'): self.stack.append('data-teacher-only' in a)
        if t in ('h2', 'summary'): self.inh = True; self.h = ''
        if t == 'li': self.li.append('data-teacher-only' in a)
        if t == 'svg': self.svg += 1   # picture numbers in a card's SVG are not spec points (18l f51, 18f item 20)
        if t == 'a':
            h = a.get('href') or ''
            c = a.get('class') or ''
            if h and not h.startswith(('http', '#', 'mailto', 'data:')) and 'home-link' not in c and 'back' not in c:
                self.a = h; self.at = ''
    def handle_endtag(self, t):
        if t in ('h2', 'summary') and self.inh: self.inh = False; self.sec = ' '.join(self.h.split())
        if t in ('section', 'details') and self.stack: self.stack.pop()
        if t == 'li' and self.li: self.li.pop()
        if t == 'svg' and self.svg: self.svg -= 1
        if t == 'a' and self.a is not None:
            self.cards.append({'href': self.a, 'section': self.sec or '', 'card': ' '.join(self.at.split()),
                               'teacher_only': any(self.stack) or any(self.li)})
            self.a = None
    def handle_data(self, d):
        if self.inh: self.h += d
        if self.a is not None and not self.svg: self.at += d

def read_lists():
    cards = []
    for f, (level, kind) in LISTS.items():
        p = ListParser(); p.feed(open(os.path.join(ROOT, f), encoding='utf-8').read())
        for c in p.cards:
            url = urljoin('http://x/' + f, c['href'])
            path = urlparse(url).path.lstrip('/')
            q = parse_qs(urlparse(url).query)
            if not path.endswith('.html') or path in LISTS or path == 'index.html':
                continue
            c.update(list=f, level=level, listkind=kind, path=path,
                     query=urlparse(url).query, qlevel=(q.get('level') or [''])[0])
            cards.append(c)
    return cards

SPEC_RE = re.compile(r'\b(\d{1,2}\.\d{1,2}P?|[A-E]\.\d(?:\.\d+)?|CP\d{1,2}|8[KL][a-e]?)\b')
# a number in a card's text that is a value, not a spec point: after = or a minus sign, or before a unit,
# a degree sign, a slash or "light years" (0.05 s, 23.5°, n = 1.40, 3.0 V, −13.6/n², 4.22 light years; 18l f51, 18f item 20)
VALUE_RE = re.compile(r'(?:[=−-]\s*)(\d{1,2}\.\d{1,2})\b|\b(\d{1,2}\.\d{1,2})(?=\s*(?:°|/|%|Ω|light\b|(?:s|ms|V|mV|kV|eV|MeV|m|mm|cm|km|kg|g|N|J|kJ|W|kW|Hz|kHz|MHz|mA|K|Pa|kPa)\b))')
def card_specs(text):
    vals = {a or b for a, b in VALUE_RE.findall(text)}
    return [s for s in SPEC_RE.findall(text) if s not in vals]

# per activity: count items in the DOM, then minutes per item by kind
ACT_JS = r'''() => {
 const out=[]; const vis=e=>!!(e.offsetWidth||e.offsetHeight||e.getClientRects().length);
 const tabs=[...document.querySelectorAll('[role=tab][data-tab], .tab-btn[data-tab]')];
 const seen=new Set();
 const tabList=tabs.filter(t=>{if(seen.has(t.dataset.tab))return false;seen.add(t.dataset.tab);return true;})
   .map(t=>({id:t.dataset.tab,label:t.textContent.replace(/\s+/g,' ').trim(),ta:t.hasAttribute('data-ta')}));
 const cps=[...document.querySelectorAll('a.tab-cp')].map(a=>a.getAttribute('href'));
 const panels=[...document.querySelectorAll('.panel[id^="panel-"], [role=tabpanel][id^="panel-"]')];
 const n=(a,s)=>a.querySelectorAll(s).length;
 for(const p of panels){
   const id=p.id.slice(6), head=p.querySelector('.panel-head h2'), spec=[...p.querySelectorAll('.panel-head .spec b')].map(b=>b.textContent.trim());
   const acts=[...p.querySelectorAll('article.act')];
   const frames=[...p.querySelectorAll('iframe')].map(f=>f.getAttribute('src'));
   const base={tab:id,tab_title:head?head.textContent.replace(/\s+/g,' ').trim():'',tab_spec:spec.join(' '),frames:frames};
   // frames outside an activity (frameAct puts them in div.anim-wrap): one row each
   const loose=[...p.querySelectorAll('iframe')].filter(f=>!f.closest('article.act'));
   for(const f of loose){out.push(Object.assign({},base,{kind:'Framed animation',title:f.getAttribute('title')||'',counts:{frame:1},frames:[f.getAttribute('src')]}));}
   if(!acts.length&&!loose.length){out.push(Object.assign({kind:'',title:'',counts:{}},base,{frames:[]}));continue;}
   for(const a of acts){
     const k=a.querySelector('.act-title .kind'), tt=a.querySelector('.act-title span:last-child');
     const c={calc:n(a,'.calc-input-row'),eqf:n(a,'.eqf-row'),mcq:n(a,'.pred-q'),qc:n(a,'.qc-item'),sort:n(a,'.sort-item'),
       order:n(a,'.reorder-row'),match:n(a,'.match-card'),mem:n(a,'.mem-card'),gap:n(a,'.slot, .blank:not(:has(.slot))'),
       clue:n(a,'.xw-clue'),err:n(a,'.err-block'),plot:n(a,'.plot-row'),mx:n(a,'.mx-item'),hg:n(a,'.hg-cell:not(.is-given)'),
       write:n(a,'.wr-item'),dt:n(a,'.dt'),rd:n(a,'.rd'),frame:n(a,'iframe'),sim:n(a,'.sim')};
     c.levels=n(a,'.calc-level');
     let dtp=a.querySelector('.dt-prog, .rd-prog'); c.steps=0; if(dtp){const m=dtp.textContent.match(/of\s+(\d+)/);if(m)c.steps=+m[1];}
     // an activity for an option the student has not chosen (e.g. another method) sits under a hidden element
     let hid=false;for(let e=a;e&&e!==p;e=e.parentElement){if(e.hidden){hid=true;break;}}
     out.push(Object.assign({},base,{hidden_option:hid,kind:k?k.textContent.trim():'',title:tt?tt.textContent.replace(/\s+/g,' ').trim():'',counts:c,
       frames:[...a.querySelectorAll('iframe')].map(f=>f.getAttribute('src'))}));
   }
 }
 const groups=[...document.querySelectorAll('[role=group][aria-label]')].map(g=>({label:g.getAttribute('aria-label'),
   opts:[...g.querySelectorAll('button')].map(b=>b.textContent.replace(/\s+/g,' ').trim()).filter(Boolean)}));
 const btns=[...document.querySelectorAll('.btn-group button, .under button')].map(b=>b.textContent.replace(/\s+/g,' ').trim()).filter(Boolean);
 const h1=document.querySelector('h1');
 const desc=document.querySelector('meta[name=description]');
 return {tabs:tabList,cps,rows:out,groups,btns,h1:h1?h1.textContent.replace(/\s+/g,' ').trim():'',title:document.title,
   desc:desc?desc.content:'',draft:!!document.querySelector('meta[name=pw-draft]'),noindex:!!document.querySelector('meta[name=robots][content*=noindex]'),
   questions:!!document.querySelector('[data-v=predict]')||[...document.querySelectorAll('button')].some(b=>/^Questions\b/.test(b.textContent.trim()))};
}'''

def estimate(kind, c, nframes):
    """Minutes for one activity, and a note when the rule does not cover the kind."""
    k = kind.lower(); note = ''
    if not kind:  # a tab with nothing in it (or content the script cannot see)
        return 0.0, 'no activities found in this tab'
    if k == 'framed animation':
        return 3.0, ''
    if k == 'in this workout':
        return 0.0, ''
    if c.get('eqf'):  # nuclear equations: each row also carries a calc-input-row
        return 1.5 * c['eqf'], ''
    if c.get('calc'):
        if c.get('levels') and c['calc'] < 2:  # Easy | Hard card: one question shown at a time, New problem deals more
            return 3.0, 'Easy | Hard card counted as 2 questions'
        return 1.5 * c['calc'], ''
    if c.get('clue'):
        return 0.6 * c['clue'], ''
    if c.get('qc'):
        return 0.75 * c['qc'], ''
    if c.get('mcq') and k in ('multiple choice', 'predict', 'which answer?', 'quick check', 'look'):
        m = 0.75 * c['mcq'] + (3.0 * c['frame'] if c.get('frame') else 0)
        return m, ''
    # match and memory cards come in pairs: count a pair as one card
    cards = c.get('sort', 0) + c.get('order', 0) + c.get('match', 0) // 2 + c.get('mem', 0) // 2 + c.get('gap', 0)
    if cards:
        return 0.3 * cards + (3.0 * c['frame'] if c.get('frame') else 0), ''
    if c.get('frame') or c.get('sim'):
        return 3.0 * max(c.get('frame', 0), 1), ''
    if c.get('write'):
        return 3.0 * c['write'], ''
    if c.get('mcq'):
        return 0.75 * c['mcq'], ''
    if c.get('err'):
        return 1.0 * c['err'], 'rough: 1 min per Spot the error block'
    if c.get('steps') or c.get('dt') or c.get('rd'):
        s = c.get('steps') or max(c.get('dt', 0), c.get('rd', 0))
        return 1.0 * s, 'rough: 1 min per drawing step'
    if c.get('plot'):
        return 0.3 * c['plot'] + 1.0, 'rough: 0.3 min per point + 1 min line'
    if c.get('mx'):
        return 0.75 * c['mx'], ''
    if c.get('hg'):
        return 0.3 * c['hg'], ''
    return 2.0, 'rough: kind not in the size rule, 2 min'

def serve():
    s = socket.socket(); s.bind(('127.0.0.1', 0)); port = s.getsockname()[1]; s.close()
    proc = subprocess.Popen([sys.executable, '-m', 'http.server', str(port), '--bind', '127.0.0.1'], cwd=ROOT,
                            stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(1.0)
    return proc, 'http://127.0.0.1:%d/' % port

def page_kind(path, card, listkind):
    if path.startswith('animations/'): return 'animation'
    if path.endswith('-practical.html'): return 'practical'
    if path.startswith('ia-') or path == 'ia.html': return 'ia'
    if path == 'alien-life.html': return 'project'  # a two-lesson project by design (Alex, 18f decision 4)
    if 'units-and-terms' in path: return 'workout (units and terms)'
    if re.search(r'trainer|generator|calculations|multi-step|graphs\.html|data-skills|uncertainties|practical-paper|command-words|six-mark|6-mark|show-that', path): return 'exam skills'
    return 'workout'

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--levels', default='', help='comma list of list levels to keep (KS3, IGCSE, IAL, IB, Extension); default all')
    ap.add_argument('--out', default='.')
    a = ap.parse_args()
    keep = set(x.strip() for x in a.levels.split(',') if x.strip())
    cards = read_lists()  # every list is visited, so framed_by sees every workout; rows are filtered at the end
    # one visit per page + level query
    visits = {}
    for c in cards:
        key = (c['path'], c['query'])
        visits.setdefault(key, []).append(c)
    from playwright.sync_api import sync_playwright
    proc, base = serve()
    act_rows, page_rows, framed_by = [], [], {}
    try:
        with sync_playwright() as p:
            b = p.chromium.launch()
            ctx = b.new_context(viewport={'width': 1300, 'height': 900})
            ctx.route('**/*', lambda r: r.continue_() if r.request.url.startswith(base) else r.abort())
            pg = ctx.new_page()
            for (path, query), cs in sorted(visits.items()):
                url = base + path + ('?' + query if query else '')
                try:
                    pg.goto(url, wait_until='load', timeout=30000); pg.wait_for_timeout(400)
                    # open every tab once: some frames (frameAct) are only made when their tab is first shown
                    ids = pg.evaluate("()=>[...new Set([...document.querySelectorAll('[role=tab][data-tab], .tab-btn[data-tab]')].map(t=>t.dataset.tab))]")
                    for t in ids:
                        pg.evaluate("t=>{const b=document.querySelector('[data-tab=\"'+t+'\"]');if(b)b.click();}", t)
                        pg.wait_for_timeout(120)
                    d = pg.evaluate(ACT_JS)
                except Exception as e:
                    print('FAILED', url, e, file=sys.stderr); continue
                c0 = cs[0]
                kind = page_kind(path, c0['card'], c0['listkind'])
                levels = sorted({c['level'] for c in cs})
                tabs = {t['id']: t for t in d['tabs']}
                total, spec_all, frames_all = 0.0, [], []
                per_tab = {}
                for r in d['rows']:
                    m, note = estimate(r['kind'], r['counts'], len(r['frames']))
                    if r.get('hidden_option'):
                        m, note = 0.0, 'hidden until its option is chosen: not counted'
                    elif note.startswith('rough: kind') and kind == 'practical':
                        note = 'rough: practical activity, 2 min'
                    # IAL and IB workouts (Alex, 20 Dec 2026, 18l decision 2): most students do only a couple of the
                    # Calculations tab's questions, so the tab counts as 3 cards (4.5 min), not every card
                    if kind == 'workout' and set(levels) <= {'IAL', 'IB'} and \
                            re.match(r'calc', (tabs.get(r['tab'], {}).get('label', '') or r['tab']).lower()):
                        left = max(0.0, 4.5 - per_tab.get(r['tab'], 0.0))
                        if m > left:
                            m, note = left, 'IAL/IB Calculations tab counted as 3 cards (4.5 min in all)'
                    total += m
                    per_tab.setdefault(r['tab'], 0.0); per_tab[r['tab']] += m
                    spec_all += SPEC_RE.findall(r['tab_spec']) if r['tab_spec'] else []
                    for f in r['frames']:
                        if not f: continue
                        fp = urlparse(urljoin(base + path, f)).path.lstrip('/')
                        frames_all.append(fp)
                        framed_by.setdefault(fp, set()).add(path)
                    items = {k: v for k, v in r['counts'].items() if v}
                    act_rows.append({
                        'page': path, 'query': query, 'levels': ' '.join(levels), 'page_kind': kind,
                        'list_section': c0['section'], 'tab': r['tab'],
                        'tab_label': tabs.get(r['tab'], {}).get('label', ''), 'tab_title': r['tab_title'],
                        'triple_tab': 'Y' if tabs.get(r['tab'], {}).get('ta') else '',
                        'tab_spec': r['tab_spec'], 'kind': r['kind'], 'title': r['title'],
                        'items': json.dumps(items, separators=(',', ':')) if items else '',
                        'frames': ' '.join(x for x in r['frames'] if x), 'est_min': round(m, 1), 'est_note': note})
                ntabs = len(d['tabs'])
                total += 0.3 * ntabs
                page_rows.append({
                    'page': path, 'query': query, 'levels': ' '.join(levels), 'page_kind': kind,
                    'lists': ' '.join(sorted({c['list'] for c in cs})), 'list_section': ' / '.join(sorted({c['section'] for c in cs})),
                    'card': c0['card'][:160], 'h1': d['h1'], 'teacher_only': 'Y' if all(c['teacher_only'] for c in cs) else '',
                    'draft': 'Y' if d['draft'] else '', 'tabs': ntabs,
                    'tab_list': ' | '.join(t['label'] for t in d['tabs']),
                    'activities': sum(1 for r in d['rows'] if r['kind'] and r['kind'] != 'In this workout'),
                    'est_min': round(total, 1) if d['rows'] else '',
                    'spec_claimed': ' '.join(dict.fromkeys(spec_all)),
                    'card_spec': ' '.join(dict.fromkeys(card_specs(c0['card']))),
                    'practical_links': ' '.join(d['cps']),
                    'frames': ' '.join(dict.fromkeys(frames_all)),
                    'level_switch': ' | '.join(o for g in d['groups'] if g['label'] == 'Level' for o in g['opts']),
                    'modes': ' ; '.join(g['label'] + ': ' + ' | '.join(g['opts']) for g in d['groups']
                                        if g['label'] in ('Mode', 'Explore or questions', 'Explore or build', 'Explore or predict', 'Part', 'Show', 'Method', 'Graph')),
                    'buttons': ' | '.join(dict.fromkeys(d['btns']))[:200],
                    'questions_mode': 'Y' if d['questions'] else '',
                })
            b.close()
    finally:
        proc.terminate()
    for r in page_rows:
        r['framed_by'] = ' '.join(sorted(framed_by.get(r['page'], [])))
    if keep:
        ok = lambda r: bool(keep & set(r['levels'].split()))
        page_rows = [r for r in page_rows if ok(r)]; act_rows = [r for r in act_rows if ok(r)]
    os.makedirs(a.out, exist_ok=True)
    for name, rows in (('inventory-activities.csv', act_rows), ('inventory-pages.csv', page_rows)):
        with open(os.path.join(a.out, name), 'w', newline='', encoding='utf-8-sig') as f:
            w = csv.DictWriter(f, fieldnames=list(rows[0].keys())); w.writeheader(); w.writerows(rows)
    print(len(page_rows), 'pages,', len(act_rows), 'activity rows ->', os.path.abspath(a.out))

if __name__ == '__main__':
    main()
