# 5o IAL CP10, collisions in two dimensions: hand-off for the Opus half (30 Nov 2026)

`animations/collisions-2d.html` is built (Fable, personal account): IAL CP10 (statements 83 to 86) and IB A.2 (collisions in two dimensions are HL only), with an IAL | IB switch. How it works and how to drive it (`window.C2`) is in its note in `tools/PAGE-NOTES.md`; the measure mode and its fixed readings are in `tools/CORE-PRACTICALS.md`, "Measure modes". No past paper and no practical sheet was read for this half: the method on the page is the usual one (ball bearing down a ramp at a second one at rest, videoed from directly above with a rule in the shot, tracked frame by frame).

## Still to do (school account)

1. **Read first** (`alex-school-drive`): the IAL question index for statements 83 to 86 and CP10 (WPH14, WPH16 and the old 6PH04), and list each question kind with the mark schemes' words and the papers, as in `9f-isotope-choice.md`. Reserved papers: their wording and the same kind of question, never the same question. If Alex has a CP10 sheet, the method follows it (point 1 of the page's row in `tools/REVIEW.md`).
2. **The practical page** `collisions-2d-practical.html`, generated with `tools/practical-gen/gen.py` from `tools/practical-gen/practicals/collisions-2d/`, on the CP15 model (`ial-ib-practical-pages` skill; copy `force-and-momentum/` as the nearest page). Card on `ial.html` after CP9, row in `tools/REVIEW.md` (Core practicals), row in the tracker in `tools/CORE-PRACTICALS.md`.
3. **Then** give the animation's `teachPage` its `q` link if a page ends up framing it with questions, and tick 5o.

## Do Experiment: what the frame gives and what the table checks

Frame `animations/collisions-2d.html?embed&show=measure`. Ball A is 40 g, ball B is 20 g (the note says so). The student steps the video to four times and clicks each ball; the displays show t, x and y to 0.1 cm.

| t / s | A: x / cm | A: y / cm | B: x / cm | B: y / cm |
|---|---|---|---|---|
| 0.00 | 3.0 | 14.0 | 19.0 | 15.2 |
| 0.20 | 13.0 | 14.0 | 19.0 | 15.2 |
| 0.40 | 21.3 | 12.6 | 22.4 | 18.1 |
| 0.60 | 28.2 | 9.9 | 28.5 | 23.4 |

Put these in `content.js` as `C2_T`, `C2_A` and `C2_B`, with a comment naming `MEAS_T`, `MEAS_A` and `MEAS_B` in the animation (the animation's comment already names `content.js`). The collision is at t = 0.29 s, between the second and third rows.

Processed values from those readings (each velocity is a change of position over 0.20 s):

| | v_x / m s⁻¹ | v_y / m s⁻¹ | p_x / kg m s⁻¹ | p_y / kg m s⁻¹ | speed / m s⁻¹ | E_k / mJ |
|---|---|---|---|---|---|---|
| A before | 0.500 | 0 | 0.0200 | 0 | 0.500 | 5.00 |
| B before | 0 | 0 | 0 | 0 | 0 | 0 |
| A after | 0.345 | −0.135 | 0.0138 | −0.0054 | 0.370 | 2.745 |
| B after | 0.305 | 0.265 | 0.0061 | 0.0053 | 0.404 | 1.633 |

Totals: momentum along x 0.0200 before and 0.0199 after; along y 0 before and −0.0001 after; kinetic energy 5.00 mJ before and 4.38 mJ after (12% lost, so inelastic). A leaves at 21.4° below its original direction and B at 41.0° above it. Each position is read to 0.1 cm, so each velocity is good to about 0.005 m s⁻¹ and each total momentum to about 0.0005 kg m s⁻¹: the two totals agree within that.

## Where the CP15 layout does not fit

CP10 has no straight-line graph, so three parts of the Do Experiment tab change (Alex to confirm when he checks the page):

- **The "Why plot …?" card** becomes a "Why two directions?" card: momentum is a vector, so it is conserved along the original direction and at right angles to it, with the two component equations lined up as on the animation's Show working.
- **The plot and the gradient Calculate** have nothing to plot. Use the marked table in two steps instead (positions, then the velocity components and momenta), and a Calculate for the totals and the kinetic energies. Show answer stays visible on the table, as on CP15.
- **Analysis:** the momentum vector triangle (scale drawing or components) and the test for elastic or inelastic, with E_k = p²/2m (statement 86) for one ball; the animation's Explore view can be framed here (`?embed`), and Watch Experiment frames `?embed&show=exp` (the same set-up and the same readings, with x and y against time plotted a frame at a time).

## Questions on the picture (only if the index shows the kinds)

The switch `#c2-mode` and the "Try the questions" button are in the page, `hidden`. `C2.set({mA:20, mB:20, u:0.5, k:0.5, type:'elastic', lock:true, hide:{diag:true}, picks:{from:'B', angles:[60, 30, 0, -35]}})` deals a collision with four dashed paths lettered P to S from ball B; `C2.onPick` gives the choice, `C2.play()` runs it, `C2.onDone` gives every value (`thA`, `thB` in degrees, positive above A's line; speeds, momenta and energies in SI) and `C2.mark(i, ok)` colours the chosen path. Likely kinds, to be checked against the index before any is built: which way B (or A) goes; find a speed or an angle from the two component equations; complete the vector triangle; elastic or inelastic from the kinetic energies; and at equal masses, why the paths are at 90°. While a question is open, hide `#c2-note`, `#c2-stats` and `#working`.
