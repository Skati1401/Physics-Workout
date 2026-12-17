---
name: "workout-page-shell"
description: "Use with interactive-revision-lab or teaching-animations when building a new page for Alex's physics-workout site or changing its shell: page structure, design tokens, layout, interaction engine, animation rules, stacked-fraction equations."
---

# Workout page shell, engine, animation and equations

Shared by `interactive-revision-lab` and `teaching-animations`. The repo docs own these rules (since 17 Dec 2026): this skill gives the order to read them in and the details they do not hold. Read it when building a new page from scratch or changing how the shell, the engine or the movement works; for an edit to an existing page, that page's own code is the shell, so copy from it. Read "Equations" for any page that shows an equation or a calculation. A new rule goes in the repo doc that owns it, not here.

## What to read, in order

1. **`CLAUDE.md`** (in context whenever the repo is attached): "Before you start any task" (copy the engine from `density-pressure-state.html` and the page builders from `motion.html`), "Site structure" (breadcrumb header, course lists, visit counter and tab counts), "Page shell" (structure, design tokens, fonts, Aa · Display panel, no capitals-only text, layout, same-height cards, licence footer), "Animation", "Equations", "Slider explores" and "Check before you commit".
2. **`tools/WORKOUT-RULES.md`**, for a workout, a Units and Key Terms page or a practical page: "Workout size and core practicals", "Tabs and activity layouts" (tabs, when to split one, the order inside a tab, side-by-side layouts, saving answers), "How activities behave" (drag and drop, Check, Show answer, Fill in, keyboard) and "Calculate questions".
3. **This skill**, for what those sections lack.

**Escape-room pages** (`escape-rooms/`) are not workouts, and none of this skill applies to them: load `escape-room-engine` (personal account only).

## Page shell: what the docs lack

- **Header**: every breadcrumb level is followed by `<span class="sep" aria-hidden="true">›</span>`. Crumb links are at least 44px tall.
- **Tabs on phones**: the one row that swipes sideways is `flex-wrap:nowrap; overflow-x:auto`, with a hidden scrollbar and a fade on the right edge to show there is more, not 4–5 wrapped rows. The tabs scroll away with the page; they are not pinned.
- **Splitting a tab** (when to split is in `tools/WORKOUT-RULES.md`): split it into separate, specifically-named tabs ("Force Definitions" vs "Free Body Diagram", "s–t Graph" vs "v–t Graph") rather than keep stacking `.section-label` dividers inside one panel. This is cheap: create the new `<section id="panel-newid">`, move the relevant HTML block into it, add one nav button, add the id to `TAB_IDS`, and re-point that activity's `addReflow`/game registration at the new panel id. Do this proactively when a tab is clearly doing two jobs, not just when asked.
- **Aa · Display panel (Alex, 9 Dec 2026, TODO 3o)**: what the button offers is in `CLAUDE.md`, "Page shell". It comes from `tools/display/snippet.html`, which `python3 tools/display/sync.py` puts between `<!-- pw-display -->` markers before `</head>` (the build-sets workflow runs it on every push; `gen.py` and `tools/sets/build.py` add it to the pages they build). Never write the panel into a page or edit a page's copy. For it to work, a new page must:
  - set its fonts only through the tokens `--font-body` (body), `--font-display` (headings) and `--font-mono` (labels), defined in `:root`, and use `var(--font-body)` / `var(--font-display)` in every rule (never `'IBM Plex Sans'` or `'Big Shoulders'` written into a rule): the panel swaps the body and heading tokens; mono stays;
  - draw every SVG and canvas colour from the tokens (`var(--ink)`, `getComputedStyle(document.documentElement).getPropertyValue('--ink')` for canvas, read at draw time) and redraw on `resize` (the panel fires one after a change), never fixed dark strokes or text such as `#333` or `black`, which vanish in dark;
  - survive 125% zoom (Extra large zooms `.page`): flat pixel sizes are fine, but nothing may overflow at 1366 px wide with Lexend at Extra large, or at 390 px wide with Lexend at Large (on phones Extra large shows as Large: Alex, 11 Dec 2026, TODO 3p).
  Dark mode is off on a new page (it stays light whatever the device says) until it passes `python3 tools/display/check.py dark <page>` (server on port 8765; `layout` checks fonts and sizes): then add it to `tools/display/dark-pages.txt` and run sync.
- **Layout**: page width, match columns and intro paragraphs are in `CLAUDE.md`, "Page shell"; the side-by-side rules (`.act-pair`, Calculate questions two to a row, `.sim-small`, Label the graph) are in `tools/WORKOUT-RULES.md`, "Tabs and activity layouts". Only here:
  - A small decorative diagram may sit in its own full-width strip above the content instead of floating small (≤130px).
  - A Calculate card with a graph (`.graph-split`) has its questions directly under the graph, one under the other, and the card sits beside the card after it (or the card before it, if it is last), in a two-column `.graph-row`; on workouts the graph card shows on the right at two-column width and first on phones (CSS grid placement; Alex, 11 Dec 2026, replaces graph-on-the-left), and `balanceGraphRows()` moves the pair of cards above into the side stack while that levels the two columns; a pair of cards beside it stacks in one column (Alex, 10 Dec 2026). Workouts do this with `graphRows()`, called after `pairPredicts()`; IGCSE practicals do it on the Graph Analysis tab in `tail.js`. Graph paper with the table being plotted sits beside it (`.plot-split`).
  - Bar readouts (`.vfill`) get `min-width:max-content` so a short bar never cuts off its label.
  - A short data table is only as wide as its content (`width:fit-content`), not a full-width strip.
- **Uniform card/item height** (the rule, a flat pixel `min-height`, is "Same-height cards" in `CLAUDE.md`): with global `box-sizing:border-box` (used throughout), an em value computed off a card's own font-size can come out *smaller* than that card's own padding+border+content already requires — so it silently does nothing, and short one-line cards stay visibly shorter than wrapped two-line ones. Verify with a screenshot, not just by reading the CSS.
- **Per-viewer state** (saving answers, `track()`, `STORE_KEY` and "Shuffle Again" are in `tools/WORKOUT-RULES.md`, "Saving answers and progress"): answers never sync between students or to the teacher, and a page on the site has no shared storage at all. A factory whose `setState` writes values straight onto existing DOM (rather than re-deriving them from a `render()` call) should NOT also expose `render` to the generic post-restore render loop — that would immediately overwrite the just-restored state; only expose `render` when it's safe to call after `setState`.

## Shared interaction engine: what the docs lack

The rules are "How activities behave" in `tools/WORKOUT-RULES.md`. The engine is copied from a page, never rewritten from this text.

- **Drag and drop**: `makeDraggable(el, {onStart, onMove, onEnd, onClick})` works for mouse and touch. On drag, clone the element into a `.drag-ghost` that follows the pointer via `transform: translate(...)`; on release, find the drop target with `document.elementFromPoint(x,y).closest(...)`.
- **Every filled-but-unlocked slot must be a single click away from empty, always.** Don't gate removal behind a "select it, then click empty space elsewhere" flow (that reads as broken — a real bug found in testing: a sort-bin item's click handler only *selected* it, requiring a follow-up click precisely on the pool's own background to actually release it).
- **Reorder-specific**: don't validate the drop position at all — update the array continuously as the dragged item crosses another row's midpoint ("live reorder"), so whatever order it's released in is already the current state. This is the only way to genuinely allow a wrong order to be dropped.
- **Reusable palette for a small fixed answer-set used across many items** (e.g. 5 arrow directions applied across 9 force-balance diagrams, or any activity where the same handful of category chips get reused many times rather than consumed one-for-one): build the palette/bank ONCE, not on every `render()` — rebuilding it each render tears down and reattaches `makeDraggable`, which cancels an in-flight drag and is unnecessary churn since the palette itself never changes. On drop, *copy* the chip's value into the slot rather than removing it from the bank/pool, so any chip can be dragged again immediately. Prefer this over a 1:1 consumable pool whenever the underlying answer set is small and naturally repeats (contrast with a topic-vocabulary sort, where each pool item is a distinct term used exactly once and a consumable pool is correct).
- **Don't give the answer away** applies to bin labels too: a bin sorting "matt/dark" surfaces should be labelled by what happens — "Absorbs & Emits Well" — not by the surface description already stated in the card.
- **Keyboard**: Reorder already has ▲▼ buttons; give sort, match, fill-in-the-blank and graph-labelling the same keyboard path.

## Animation: what the docs lack

The rules are "Animation" in `CLAUDE.md`.

- **Timing**: keep feedback under about 600ms so it never delays the next attempt. Leave the wrong-answer bounce-back at 700–800ms so the student sees what was wrong first.

## Equations: what the docs lack

The rules are "Equations" in `CLAUDE.md`: never ÷ (write `[[top|bottom]]` and pass it through `FR()`), substitute then rearrange, motion answers from the graph, = signs lined up, and keep the "why it's wrong" explanations. Copy `FR()` and the `.frac` CSS from `density-pressure-state.html`.

- Where a button's text contains a fraction, give it an `aria-label` that reads the fraction as "top over bottom".
- **No × in algebra unless it is between two numbers** (IGCSE/KS3; Alex, 10 Nov 2026): `F = ma`, `p = mv`, `3v`, `2500a`; keep × between numbers and in word equations.
- **Motion: use the graph, not the equations of motion.** The working writes speed or acceleration as [[change in velocity|time taken]] with the two points read off the graph; distance = area under the velocity–time graph (rectangle = thinking distance, triangle = ½ × base × height = braking distance, total area = stopping distance). In a live readout, read the times off the graph first ("brakes on at 0.7 s, stops at 3.56 s"), then work the areas. For a "what if the speed doubles" question, draw both journeys on one graph (the old one dashed) and compare the shapes: the rectangle is twice as tall (× 2), the triangle twice as tall and twice as wide (× 4).
- **Use a real minus sign.** A number formatter like `num()` gives a hyphen ("-13"); wrap it (`sn(v)` → `'−'+num(-v)`) for every negative value in working, notes and slider outputs, and put negative values inside brackets when substituted (1 × (−3)).
- **Keep fractions narrow enough for a phone.** A fraction never wraps (`white-space:nowrap`), so a long top such as "p(gas) − p(air)" pushes the page sideways at 380px. Name it first (Δp = p(gas) − p(air)), then substitute into Δp = h × ρ × g (4000 = h × 1000 × 10), then rearrange (h = [[4000|1000 × 10]]), which also reads better, and drop the working to about 12px under 420px.
- **Line up the = signs.** `watchEquals(sel)` (in the workout engine and in the animation pages that show working) uses a MutationObserver to turn each `<br>`-separated line into a grid row of `.eqg-l | = | .eqg-r` (lines with no " = " span the row as `.eqg-full`), so readouts that re-render on every `input` stay aligned.
