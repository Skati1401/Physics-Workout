"""Build six-mark-reasoning-trainer.html from tools/six-mark/: head.html + data.js (with figs.js) + tail.html.
head.html and tail.html hold the trainer's shell and engine (from a chemistry colleague's trainer, adapted for physics);
data.js holds the questions; figs.js the figures cropped from the papers.
After building: python3 tools/review/drafts.py sync (puts the reviewer block back), then
node tools/six-mark/validate.js six-mark-reasoning-trainer.html (needs jsdom)."""
import os
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
rd = lambda n: open(os.path.join(HERE, n), encoding='utf-8').read()
data = rd('data.js').replace('/*@@FIGS@@*/', rd('figs.js'))
out = rd('head.html') + data + '\n' + rd('tail.html')
open(os.path.join(ROOT, 'six-mark-reasoning-trainer.html'), 'w', encoding='utf-8').write(out)
print('wrote six-mark-reasoning-trainer.html', len(out))
