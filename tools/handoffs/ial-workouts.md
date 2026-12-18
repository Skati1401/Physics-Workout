# IAL workouts: the plan (6b, 24 Nov 2026; format changed 6 Dec 2026)

The plan for the IAL workouts, Unit 5 first, then Unit 1 (Alex's order, `TODO.md` top). Each workout is one `TODO.md` item in section 6 (6c to 6r) and one Opus chat on the school account. Units 2 and 4 are planned later (6s).

## Rules for every IAL and IB workout (Alex, 6 Dec 2026; replaces the 24 Nov rules)

The students are much older and would rather do exam questions, so an IAL or IB workout has **no Warm Up, no Sum Up, no Exam tab and no small activities** (sorts, matches, cloze, order). The same format applies to every IB workout, twin or not. 6d (Radioactive Decay) was started to the old rules before this change. **6c (Simple Harmonic Motion) was rebuilt to this format on 6 Dec 2026 and is the model:** copy its tabs and builders from `tools/shm/content.js` (the per-equation Calculations cards and the fixed "Gradients of graphs" card, `ska`/`skx`/`sk` sketches for Pick the Graph).

- **Tabs, in this order:**
  1. **One tab per animation** the workout frames (`?embed&level=ial` or `level=ib`, naming its part or show), with a short intro that ends by pointing to the animation's own **Questions** mode where it has one. **Nothing goes under the frame (Alex, 6 Dec 2026):** no quick checks, Calculate cards or other activities below an animation. A question that needs the animation goes in the animation's Questions mode (on its page in `animations/`); a multiple-choice question that can stand alone goes in one of the MCQ tabs; a calculation goes in Calculations (a fixed card such as SHM's "Gradients of graphs" when it is not one of the generated kinds). Reword a moved question so it no longer says "press Play", "switch to…" or "watch the…", and drop it if a question there already asks the same thing.
  2. **Calculations:** every equation in the topic, type in the answer. Two generated question kinds per equation (a rearrangement, then units or two steps), but **one question on screen per equation (Alex, 8 Dec 2026)**: the card shows one question and its Next question button cycles through the kinds with new numbers (`createCalc` with `cycle`: `calcAct('calc',title,intro,Object.assign([calcFix(q1,seed)],{cycle:[q1,q2]}))`, as on the SHM and Radioactive Decay pages), with hints and Show working. Cards pair two to a row.
  3. **Three multiple-choice tabs,** labelled so students can see they are questions: "Pick the Graph MCQs", "Ratio MCQs", "Explain MCQs", "Read the Graph MCQs", "Which Row? MCQs" (Alex, 6 Dec 2026). The three types the papers use most for that topic (count them in the index). **Each tab is one card with only the best 3 to 5 questions, shown one at a time with "Question n of N" (Alex, 6 Dec 2026; `quickCheck` in `tools/shm/page.html`):** the most-asked kinds first, no two on the same idea (more than 5 is fine when each tests something different: Alex, 10 Dec 2026), each level its own set where they differ:
     - **Graph or picture options** (tab "Pick the Graph"): the options are sketches, as the SHM Energy quick checks (`quickCheck` with `sk`/`skx` in `simple-harmonic-motion.html`).
     - **Ratio and scaling** (tab "Ratios"): one quantity changes by a factor; what happens to another?
     - **Definition and explain** (tab "Explain"): which statement defines, explains or is correct?
     - **Read a graph or diagram** (tab "Read the Graph"): the graph is in the question, the options are numbers (gradient, area, intercept).
     - **Which row is correct** (tab "Which Row?"): a table of 2–3 properties; each wrong row changes exactly one of them to a common mistake, so each has one reason in its feedback.
     Every wrong option says why it is wrong before the student tries again (as `quickCheck`).
- **How close to the papers:** copy the question kind, the layout, which properties a row table combines and the misconception behind each distractor; use short standard exam phrases ("Which row is correct?", "I and II only") and the mark schemes' words in feedback. Change the scenario, the numbers, the sentences and the combination. Never a past-paper question verbatim or lightly reworded, from any paper, reserved or not: the site is public and Pearson and IB own their questions.
- **Size:** about 15–30 minutes; the tab count follows from the animations (usually 2–4) plus Calculations plus three MCQ tabs.
- **Shell and engine:** copy from `simple-harmonic-motion-ial.html` / `simple-harmonic-motion.html` (`quickCheck`, `createCalc`, frames). Breadcrumb "Workouts › IAL › Unit n ›" to `ial.html#unit-n` (IB: "Workouts › IB › Theme x ›"). `STORE_KEY` `ial-<points>-<topic>-v1`.
- **IB twins:** where the same topic is in the IB guide and in Alex's IB order, build the IAL page and the IB page from one source in the same chat, the way `tools/alpha-scattering/` does (`page.html` branching on the level, `build.py` writing both pages). The IAL page is `<topic>-ial.html`, the IB page `<topic>.html` (check the root for a clash first: `radioactivity.html`, `gases.html` and `space.html` are IGCSE). Twins are marked below; HL-only questions carry an HL badge. **Alex, 24 Nov 2026: yes to the twins for 6c (C.1), 6d (E.3) and 6g (E.5), and 6d stays second** (IAL taught, but IB E.3 is third in the IB order).
- **Practicals** are links on the tab row (`.tab-btn.tab-cp`), never frames. The frame query strings are in `tools/PAGE-NOTES.md`.
- **Question kinds and wording:** from the IAL Past Paper Index and the WPH1x mark schemes, and the IB Physics Question Index, on the school Drive (load `alex-school-drive`). The index also decides which three MCQ types the topic gets. Model answers and feedback use the mark schemes' words.
- **List:** `ial.html` gets a section per unit in unit-number order (`#unit-1`, `#unit-5`; Unit 4 and Core Practicals are there already), as collapsible units like `igcse.html`. Card title "<Topic> Workout", one line saying what students do, spec points in brackets. The first chat in each unit adds the section.
- **Review:** each page 🔍 in `tools/REVIEW.md`; notes in `tools/PAGE-NOTES.md`.

**Scope and order (Alex, 6 Dec 2026):** IB B.5, C.1 to C.5, E.1 to E.5 and A.5, and IAL Unit 5 only; the IB-only workouts and the redos of old-format pages are items in `TODO.md` section 6. Unit 1 below waits.

The "Content" column below is what each workout must cover (the spec points' ideas and equations), spread across its animation, Calculations and MCQ tabs; it is no longer a list of tabs.

## Unit 5 (build order: still to teach first, then the IB twins that are still to teach)

Alex has taught Thermodynamics and Nuclear decay; Oscillations and Astrophysics are next. IB C.1 is next in the IB order, then E.3.

| ID | Workout | Points | Content | Frames | Practical links | IB twin |
|---|---|---|---|---|---|---|
| 6c | Simple Harmonic Motion | 143–147, 150 (undamped energy) | The SHM Condition (F = −kx, a = −ω²x; is it SHM?), Graphs (x, v, a against t; gradients), SHM Equations (x = A cos ωt and friends, ω = 2πf), Springs and Pendulums (T = 2π√(m/k), T = 2π√(l/g)), Energy | `simple-harmonic-motion.html` (Spring, Pendulum, graphs, energy, reference circle 9a) | CP16 resonance | **C.1** (next in IB order): HL adds x = x₀ sin(ωt + ϕ), v = ±ω√(x₀² − x²), E<sub>T</sub> = ½mω²x₀² |
| 6d | Radioactive Decay | 137–142 | Alpha, Beta, Gamma (nature, penetration, ionising, range; background), Nuclear Equations, Random Decay, Half-Life (from a graph), Decay Equations (A = λN, λ = ln 2 / t½, N = N₀e<sup>−λt</sup>, ln form) | `film-badge.html`, `gamma-radiation.html`, `decay-chart.html`, `random-decay.html`, `isotope-choice.html` | CP15 gamma absorption, IAL half-life practical | **E.3** decay half (IB order 3rd): SL integer half-lives, HL λ and the exponential |
| 6e | Damping and Resonance | 148, 150 (damped), 151–153 | Free and Forced, Resonance (amplitude around the natural frequency), Damping (light, heavy; effect on resonance; frame `animations/damping.html?embed&level=ial`, 9ab), Damping in Buildings (earthquakes, plastic deformation of ductile materials) | `oscillations.html`, `simple-harmonic-motion.html` (damping) | CP16 resonance | **Built 14 Dec 2026 (6z):** `standing-waves-resonance.html` from `tools/damping/`, with a Standing Waves tab and its own Calculations and MCQs at IB only |
| 6f | Gravitational Fields | 154–160 | Field Strength (g = F/m, g = Gm/r², derive it), Newton's Law of Gravitation, Potential (V = −Gm/r), Orbits (gravity as the centripetal force), Gravity and Electric Fields (compare) | `orbits.html`, `weight-on-planets.html` (IAL levels from 7j) | — | None (D.1 is not in the IB order) |
| 6g | Stars | 161–163, 167, 168 | Black Bodies (radiation curves), Wien's Law, Luminosity (L = σAT⁴, a star's radius), The HR Diagram, Life Cycle of a Star | `wiens-law.html`, `star-life-cycle.html`, `star-clusters.html` | — | **E.5** (IB order): adds parallax in parsecs, b = L/4πd², fusion and the instability strip at IB only |
| 6h | Distances and the Expanding Universe | 164–166, 169–171 | Parallax, Standard Candles (I = L/4πd²), Distance Ladder (parallax → Cepheids → Type Ia → Hubble's law, each calibrating the next), Red-Shift (Doppler, z = Δλ/λ ≈ v/c), Hubble's Law (v = H₀d, the age 1/H₀), The Fate of the Universe (H₀ controversy, dark matter) | `parallax.html`, `standard-candles.html`, `distance-ladder.html` (picture built 13 Dec 2026; Questions with 6h), `doppler-effect.html`, `red-shift.html` | — | None (no cosmology in IB 2025) |
| 6i | Mass Defect, Binding Energy, Fission and Fusion | 133–136 | Mass and Energy (ΔE = c²Δm, the atomic mass unit), Binding Energy (mass defect, per nucleon curve), Fission, Fusion (why very high temperature and density) | `chain-reaction.html`; the 9g curve and 9h fusion animations once built (so build 6i after them) | — | **Built 13 Dec 2026 with IB E.4 (6x)** from `tools/fission/`: shared binding energy and chain reaction frames, energy from the curve, power station and fission MCQs; IB fusion stays in E.5 |
| 6j | Thermal Energy | 125, 128, 129 (absolute zero) | Heating (ΔE = mcΔθ), Changing State (ΔE = LΔm), Internal Energy, Absolute Zero | `specific-heat.html`, `latent-heat.html`, `thermistor.html` | CP12 thermistor, CP13 latent heat | Optional: B.1 (not in IB order) |
| 6k | Ideal Gases | 129 (KE ∝ T), 130–132 | Gas Laws (p, V and T; a log graph for pV), pV = NkT, Molecules and Pressure, ½m⟨c²⟩ = 3/2 kT (the derivation from 6a) | `gas-molecules.html` (incl. `?show=derive`), `boyles-law.html` | CP14 Boyle's law | Optional: B.3 (not in IB order) |

## Unit 1 (after Unit 5; Paper 3 practicals come between in Alex's order)

| ID | Workout | Points | Content | Frames | Practical links |
|---|---|---|---|---|---|
| 6l | Motion | 1–3 | Displacement–Time (gradient, tangent, average against instantaneous), Velocity–Time (gradient, area, non-uniform), Acceleration–Time, suvat | `motion-graphs.html`, `ramp-motion.html` (**built 16 Dec 2026** as `motion-ial.html` with `motion-graphs.html` only: `ramp-motion.html` is IGCSE CP 1.5's animation) | CP1 once built (5h) |
| 6m | Vectors and Projectiles | 4–7 | Scalars and Vectors, Resolving, Adding Vectors (drawing; right angles by calculation), Projectiles | `projectile-lab.html`, `shoot-the-monkey.html`, `inclined-plane.html` | — |
| 6n | Forces and Newton's Laws | 8–10, 12 | Free-Body Diagrams (centre of gravity), ΣF = ma, Terminal Velocity, Weight and g, Newton's Third Law | `free-body-diagrams.html`, `newtons-laws.html`, `skydiver.html` | CP1 once built (5h) |
| 6o | Momentum and Moments | 13–16 | Momentum (p = mv, conservation in one dimension), Moments (Fx, perpendicular distance), Centre of Gravity and Equilibrium | `momentum-collision.html`, `seesaw-moments.html` | — |
| 6p | Work, Energy and Power | 17–22 | Work Done (incl. a force at an angle), Kinetic and Potential Energy, Conservation of Energy, Power, Efficiency | `roller-coaster-energy.html` (**built 18 Dec 2026** as `work-energy-and-power-ial.html`, with the roller coaster's IAL level) | — |
| 6q | Fluids | 23–26 | Density, Upthrust, Stokes' Law and Viscosity (laminar flow, temperature), Falling through a Fluid (weight = upthrust + drag) | `viscosity.html`, `density.html` (**built 19 Dec 2026** as `fluids-ial.html` with no frame: both are practicals’ animations, CP2 and IGCSE CP 5.3; CP2 is a link) | CP2 viscosity |
| 6r | Materials | 27–32 | Hooke's Law (stiffness), Stress, Strain and the Young Modulus, Force–Extension Graphs (limit of proportionality, elastic limit, yield point, plastic), Stress–Strain Graphs (breaking stress), Elastic Strain Energy (area, non-linear too) | `hookes-law.html` | CP3 once built (5j) |

IB twins for Unit 1 (A.1 to A.3) are left out: Theme A apart from A.5 is not in Alex's IB order.

## Gaps found while planning

No animation yet for these; each workout covers them with its own activities unless Alex wants an animation:
- L = σAT⁴ (6g): `wiens-law.html` has no Stefan–Boltzmann reading; a Luminosity part there would serve IB B.1 and E.5 too.
- Gravitational potential and field lines (6f): no picture of V = −Gm/r (a potential well) or field lines; the electric fields idea 9n could share one page.
- Upthrust (6q: covered by its Calculations and Upthrust MCQs, 19 Dec 2026) and stress–strain graphs (6r). (The IAL level for `roller-coaster-energy.html` was added with 6p, 18 Dec 2026.)
