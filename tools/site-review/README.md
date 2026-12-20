# Site review scripts (TODO 18)

`inventory.py` is step 2 of the site review in `TODO.md` section 18. It opens every page the course lists link to
(workouts, practicals, exam-skills pages and animations) in headless Chromium and writes:

- `inventory-pages.csv`: one row per page and `?level=` link: kind, levels, list section, card, tabs, number of activities,
  time estimate, spec points the tabs claim (`.panel-head .spec`), practical links, frames, which workouts or practicals
  frame it (`framed_by`), and for animations the level switch, modes, buttons and whether it has a Questions mode.
- `inventory-activities.csv`: one row per activity (and per framed animation): page, tab, the tab's spec claim, Triple
  Award tab, kind, title, item counts and minutes.

Run from the repo root (needs Playwright with Chromium; about 4 minutes for the whole site):

    python3 tools/site-review/inventory.py --levels IGCSE,KS3 --out <folder>   # 18a and 18b
    python3 tools/site-review/inventory.py --levels IAL,IB --out <folder>      # 18g and 18h

Every list is always visited, so `framed_by` sees every workout; `--levels` only filters the rows written.

Time estimates follow `tools/WORKOUTS.md` section 5 (1.5 min per Calculate question, 0.3 min per sort, order or match
card or gap, 0.75 min per multiple-choice question, 3 min per framed animation or written answer, 0.6 min per crossword
clue, 0.3 min per tab). An Easy | Hard Calculate card counts as 2 questions; an activity hidden until its option is chosen
counts 0; kinds the rule does not cover (practical Your turn and Record, Explore without a frame, Year 9 project tasks) get
a rough 2 minutes, and `est_note` says so. Generator pages (`calculation-generator.html`, `calculations.html`,
`multi-step.html`, `graphs.html`) and `graph-trainer.html` build their questions on demand, so they get no estimate.

The outputs and the spec lists (step 1) are kept on Alex's PC in `D:\Claude\Animated\Site review\`, not in this public repo.
