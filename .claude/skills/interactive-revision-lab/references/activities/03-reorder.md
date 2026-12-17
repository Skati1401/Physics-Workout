# Activity 3: Reorder (interactive-revision-lab)

The site's rules are in the repo docs (`CLAUDE.md`, `tools/WORKOUT-RULES.md`): SKILL.md gives the order to read them in, and the `workout-page-shell` skill has the engine, layout and equation details the docs lack. Where this file and a doc differ, the doc wins. Some code shapes described here come from the old artifact labs: copy the factory from the repo page (`density-pressure-state.html`, `motion.html`), which is newer.

A single ordered list (`steps` + `correctOrder`) with drag-to-reorder (see "Reorder-specific" in the `workout-page-shell` skill) plus accessible ▲▼ buttons per row as a non-drag alternative. One "Check Order" button reveals a score, not per-row correctness, since position is relative.
