# 9h Fusion and Stars: hand-off for the Opus half (personal account, 27 Nov 2026)

`animations/fusion-and-stars.html` holds the two pictures (IGCSE 7.24 to 7.26, IAL 136, IB E.5). How they work and how to drive them (`window.FS`) is in the page's note in `tools/PAGE-NOTES.md`. No past paper was read for the Fable half: the notes on the page use the 7b workout's fusion chain and the `star-life-cycle.html` stage notes, which were checked against mark schemes when those pages were built.

## Before writing the questions (school account, `alex-school-drive`)

Read the three question indexes for these spec points and list, as in `9f-isotope-choice.md`, each question kind with the mark schemes' words and the papers:

- **IGCSE 7.23 to 7.26:** what fusion is (larger nucleus, loss of mass, release of energy), fusion against fission, why it needs a very high temperature and pressure (electrostatic repulsion of protons), fusion as the energy source of stars.
- **IAL 136** (with 135): the conditions for fusion (very high temperature, very high density) and why each is needed, why fusion is hard to maintain in a reactor on Earth, and any estimate of the temperature from the energy needed to bring two nuclei together.
- **IB E.5:** equilibrium between radiation pressure and gravity, the conditions for fusion in a star in terms of temperature and density, the effect of the star's mass, what happens when the hydrogen in the core runs out.

Reserved papers (Mock, Topic test): their wording and the same kind of question, never the same question.

## What the pictures can already show

- **Gas:** `FS.box({T, n, nuc})` then `FS.play()`; a run lasts 30 s and `FS.onEnd(state)` gives the collisions and fusions. Good pairs to compare: the same pressure at 5 and 30 million K; 30 million K at n = 1 and n = 8; hydrogen and helium at 35 million K; the Sun's core (15 million K, n = 7) against a reactor (150 million K, n = 1).
- **Star:** `FS.jump('proto' | 'ms' | 'out' | 'contract' | 'giant')`, `FS.squeeze(0.75)` or `FS.squeeze(1.3)`, `FS.play()`; `state().qCore` and `qSurface` are under 1 when gravity is greater and over 1 when the outward pressure is greater.
- Predict on the picture where it can be done there: click the longer arrow, or click whether the surface moves in or out, before Play.

## Still open

- No `Show working`: there is no calculation on the page. If the indexes have one (IAL: the temperature from the energy two nuclei need; IB: energy released), add it with the questions.
- Alex's points are in the page's row of `tools/REVIEW.md`.

## Read from the three indexes (29 Nov 2026, personal account, from Alex's PC) and built

What the mark schemes reward, by question kind, with the papers. TT = topic test, Mock = mock (reserved: wording and kind only, never the question).

| Kind | Mark scheme words | Papers |
|---|---|---|
| IGCSE 7.24: describe fusion | small nuclei join (fuse) to make a larger nucleus; loss of mass; energy released | 4PH1 May 2019 1P TZ2 Q2(b)(i); May 2021 2P Q6(a) (TT); Nov 2020 1PR Q4(c) (TT); May 2026 1P Q1(b)(i) (Mock) |
| IGCSE 7.26: why fusion needs high temperature and pressure | nuclei are positive, so they repel (electrostatic repulsion); high temperature: high speed / KE; high pressure: nuclei close together, collide more often; so they get close enough to fuse | 4PH1 May 2019 1P TZ1 Q9(b)(iv), TZ2 Q2(b)(iii); Nov 2023 2P Q1(b) (TT); Jan 2022 2PR Q5(a)(iii) (TT); Nov 2025 2P Q8(d) (Mock) |
| IGCSE 7.26: two nearby nuclei move apart | positively charged; like charges repel | 4PH1 Jan 2022 2P Q3(b) (TT) |
| IGCSE 7.23, 7.25: fission or fusion; where fusion happens | fusion joins nuclei, fission splits one; stars | tick tables and MCQs, 2019 to 2026 (the 7b Sort covers them) |
| IAL 136: conditions to bring about and maintain fusion (6-mark linked answer) | IC1 very high temperature; IC2 nuclei have enough kinetic energy; IC3 get close enough to fuse (or for the strong force to act); IC4 electrostatic repulsion between nuclei; IC5 very high density (or pressure); IC6 high collision rate to maintain fusion | WPH15 Oct 2024 Q20(b), Jan 2024 Q21(a) (TT); Oct 2021 Q15 (TT); Jan 2026 Q14(b) (Mock); 9PH0/02 Nov 2021 Q13 |
| IAL 136: why fusion is hard on Earth | very high temperatures lead to containment problems; contact with the container cools the plasma and fusion stops (or the container melts); very strong magnetic fields needed; in a star, gravity gives the high temperature and density | WPH05 Jan 2019 Q16; 6PH05 June 2011 Q17(b)(i), Jan 2012 Q19(a), June 2015 Q18(d); WPH05 June 2019 Q1 (MCQ) |
| IB E.5: which data make fusion possible | core temperature and density (not radius or surface temperature); high KE to overcome repulsion; density increases the frequency of collisions; close enough for the strong nuclear force | IB P2 May 2025 TZ2 Q7(a)(i) (Mock); Nov 2025 TZ1 Q7(a)(ii) (Mock); May 2021 TZ1 Q7(d)(i) |
| IB E.5: equilibrium | outward radiation (thermal) pressure balances the inward gravitational force or pressure; "gravity" alone is not accepted | IB P3 May 2018 TZ2 Q16(a); P2 May 2025 TZ2 Q7(a)(ii), Nov 2025 TZ1 Q7(a)(i) (Mock) |
| IB E.5: towards a red giant | core hydrogen fusion stops; the core contracts and heats up; the Sun expands and its surface cools; helium fusion starts in the core | IB P3 May 2019 TZ2 Q20(b) |
| IB E.5, IAL 168: effect of mass | heavier nuclei need higher temperatures (greater repulsion); high-mass stars have greater core pressure, so higher temperature and density; shorter main-sequence life | IB P3 Nov 2023 TZ2 Q19(a)(i) (TT); WPH05 June 2019 Q18(c), Oct 2017 Q16(d) |
| IAL, IB: fusions each second from a power | number each second = power ÷ energy per fusion | IB P2 May 2025 TZ2 Q7(c) (Mock); WPH15 June 2024 Q19(a)(ii) (TT); 4PH1 Jan 2022 2PR Q5(a)(ii) (TT) |

**Built (29 Nov 2026):** Explore | Questions on the page, rounds in the order of the table in `tools/PAGE-NOTES.md`. IGCSE has the four gas rounds and two star rounds and no explain-chain round, because the 7b Fusion tab's cloze already gives the fixed explanation. The 6i frame is still to do with 6i (`?embed&show=box&level=ial`: the gas rounds, the reactor, the 6-mark chain and the calculation).
