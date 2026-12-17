# 9aj and 9ak: round lists for Alex to agree (school account, 17 Dec 2026)

Both games are rebuilt on the 9ai pattern (Power the Town): three rounds that get harder (one clear answer, a trade-off, no perfect answer), about 5 minutes, learning by matching chips in the mark schemes' words, and the Fable picture showing a wrong pick going wrong instead of extra question stages. The Fable pictures and `IC.set`/`IC.play` (9aj) and `BR.set`/`BR.result()` (9ak) stay.

Scenarios and chip wording come from the index reads already on file: `tools/handoffs/9f-isotope-choice.md` (IGCSE 7.14, IAL 138/142, IB E.3) and the paper list at the top of the game code in `animations/bridge-resonance.html` (IAL 148, 151 to 153, IB C.4). The build session re-checks the chip wording against those mark schemes. Reserved papers: their wording only, never their scenario with its numbers.

## 9aj Which Isotope? (now 8 rounds, about 25 stages)

| Round | Kind | What the student does | The picture shows | Chips (mark scheme words) |
|---|---|---|---|---|
| 1 | One clear answer: the radiation | Drag α, β or γ onto three jobs: smoke alarm (α), paper-thickness gauge (β), sterilising packaged instruments (γ). Run each. | A wrong pick failing: γ passes through the foil unchanged, β passes through the smoke, α stopped by the packaging | One reason per job from a shared pool: "smoke absorbs alpha, so fewer reach the detector"; "beta is partly absorbed, and how much depends on the thickness"; "gamma passes through the packaging"; plus "irradiated, not contaminated, so not made radioactive" on the steriliser |
| 2 | Trade-off: the half-life | The radiation is given. Drag half-life chips onto three jobs: medical tracer (hours), seed implant in a tumour for six weeks (months), smoke alarm (years). | Too short: the activity is gone before the job ends; too long: the tracer is still active in the body | "long enough for the scan, short enough to fall to a safe level quickly"; "stays active through the treatment, then decays"; "replaced less often" |
| 3 | Both at once: pick and justify | One job, four isotope cards (radiation × half-life): find a leak in a pipe under a road. Pick, Run, then build the reason. | The count above the road: no peak with α or β (stopped by the soil), the count fading too fast or lasting in the water supply | "gamma penetrates the soil to reach the detector"; "the count is higher where the tracer leaks out"; "short enough half-life not to stay in the water supply" |
| IAL, IB | One calculation | Activity of the round 2 tracer left after 24 hours, A = A₀e^(−λt) | | Intermediate lines to 4 s.f., answer to 3 |

Cut: the brain-tumour beam (5), dating (now taught on `carbon-dating.html`, 2y), the six separate follow-ups (made at the hospital, digestive system, irradiation, steady count, water, waste: their best words become chips in rounds 1 to 3), and the other three calculations.

## 9ak Stop the Bridge Wobbling (now 5 rounds at IAL, 6 at IB, about 15 stages; estimated 10 to 15 minutes, to be timed in the build)

| Round | Kind | What the student does | The picture shows | Chips (mark scheme words) |
|---|---|---|---|---|
| 1 | One clear answer: resonance | Soldiers march at 2.0 steps per second over the footbridge (natural frequency 2.0 Hz). Predict, Run, then build the explanation in order. | The deck past the safe limit, red | Resonance chain: "forces the bridge to oscillate" → "driving frequency equals the natural frequency" → "maximum transfer of energy" → "maximum amplitude"; tempting wrong chip: "oscillates at its natural frequency, whatever the driving frequency" (covers forced oscillation) |
| 2 | Trade-off: the fix | Same bridge: pick one fix (light dampers, heavier dampers, stiffen the deck, break step, fewer people). Several work; then Sweep with dampers fitted. | The fixed bridge staying safe; the sweep drawing the lower, broader peak over the dashed one | "energy is transferred to the dampers and dissipated"; "the peak is lower and broader, at a slightly lower frequency" |
| 3 | No perfect answer: the building | Earthquake shaking at 1.0 Hz; a 10-storey block at 1.0 Hz. Choose a design (dampers, 5 or 20 storeys); any safe design passes, each with its cost shown. | The tower swaying past the limit, or not | IAL 153: "steel is ductile: it deforms plastically and dissipates energy". IB: sort useful and destructive resonance (instrument, greenhouse gases, tuned damper against bridge, building, car over speed bumps) |

Cut: the driving-frequency calculation (no spec point), the stiffness calculation (the 6e and 6z Calculations tabs cover T = 2π√(m/k)), the slender-deck and big-crowd rounds (repeat round 1), and IB critical damping (repeats `damping.html` in the same workout).

## Agreed (Alex, 17 Dec 2026)

9aj and 9ak built 17 Dec 2026 (see `tools/PAGE-NOTES.md`).

1. 9aj as above (dating not kept).
2. 9ak as above (stiffness calculation not kept).
