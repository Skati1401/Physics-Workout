# Job queue (holiday run, Dec 2026 to Jan 2027)

The order the open items in [`TODO.md`](../TODO.md) are run in, split into lanes. Each job is an item ID: the task itself, with its detail, is that ID's entry in `TODO.md`, and its model is its `MODEL` entry in [`tools/todo.html`](todo.html) ([live to-do page](https://skati1401.github.io/Physics-Workout/tools/todo.html)). This file holds only the order and who runs it.

## How to call a job

Alex says one line in a new session with this repo attached:

- **"School IGCSE: run the lane"** or **"School IB: run the lane"** on the school account, with this repo attached (no PC needed): the session becomes that lane's runner ("Lane runners on the school account" in the School lane; Alex, 22 Dec 2026). **"School: next job"** does one job and stops
- **"School help pages: run the lane, 100"** (any number; 50 if he gives none) on the school account: the session writes that many help pages for the MCQ app, 25 at a time ("The School help pages lane" in the School lane; Alex, 30 Dec 2026). "School: help pages, 50" means the same
- **"<Lane>: run the lane"** on the personal account, with this repo attached and the home PC linked, for the nine run lanes (Alex, 22 Dec 2026; Card restyles and Maths ChatGPT checks added 23 Dec 2026): **Decks**, **DT cards**, **CS cards**, **Card checks**, **Card rebuilds**, **Card restyles**, **Maths ChatGPT checks**, **Group tasks** and **Odds**. The session becomes that lane's runner ("The two-day run" below). "<Lane>: next job" does one job from the lane and stops.
- **"Home: next job"** on the personal account, for the few jobs still in the Home lane
- The Duet lane is closed (Alex, 22 Dec 2026: its free credit is not needed); its jobs are in the CS cards and Card checks lanes.
- **"PC: next job"** on the personal account with the home PC linked, for the few jobs still in the PC lane

The session then:

1. Pulls `main` and reads this file. If its lane has a PAUSED line whose time has not passed, it says so and stops. It takes the first `[ ]` job in its lane that isn't waiting on anything (a job marked *after X* waits until X is `[x]`). The Group tasks lane has its own rule until 9 Jan 2027, at the top of its list.
2. Claims it straight away: changes `[ ]` to `[>]`, adds `(running, <lane>, <date>)`, commits and pushes. If the push clashes, it pulls and claims the next free job instead, so two sessions never take the same job.
3. Reads that ID's entry in `TODO.md` and does it. Alex isn't watching, so it asks him nothing. It makes the reasonable call and lists its decisions at the top of its hand-off. It uses the model and effort in `MODEL`; if the session runs on a different model, it says so in its first line.
4. When it's done, it ticks the item in `TODO.md` (and its row in `tools/todo.html`) and marks the job `[x]` here. If something needs Alex, it marks the job `[?]` and adds a "For Alex:" line under it here, saying exactly what to decide.
   **Nothing it leaves may live only in its hand-off** (Alex, 16 Dec 2026: he doesn't read every summary). Every job ends in one of these, or a mix: (a) the task is complete; (b) the next step is a new open item in `TODO.md`, with a row in `tools/todo.html`, its `MODEL` entry and a line in the right lane here; (c) the leftover is added to an existing open item's text; (d) Alex's decisions go in one numbered list (recommendation first) in a "For Alex:" line here, which the to-do page shows at the top. Notes like "left for later", "still to do", "Alex to check" or "not yet checked" inside a ticked item don't count: use (b), (c) or (d).
5. **Its last message says what to open next.** It names the next free job in the same lane, with the model and effort in square brackets on its line, for example: "Next School job: 9n, Opus high. Open a new session on Opus, set effort to high, and type 'School: next job'." Alex reads this on his phone, so it goes first in that message, on one line. If the lane is empty, or every remaining job is waiting, it says so.

**Ced's card jobs (the DT cards, CS cards, Card checks, Card rebuilds, Card restyles and Maths ChatGPT checks lanes).** The procedure is in the `ced-revision-cards` skill ("Who checks" and "Without the PC"), which wins over this note (skills audit, 17 Dec 2026). **Exception, which wins over the skill (Alex, 23 Dec 2026): the last four physics sets, P6 to P9 (15o to 15r, 15dz to 15ec), take the same route as every other subject.** Alex is asked nothing on the way and checks only the finished cards (15ed), to see how good the build process is. In short: Alex checked the earlier physics cards himself; for every other subject the session is the checker (the stage 1 ChatGPT check, which is always run (Alex, 21 Dec 2026), then a Sonnet tightening pass, a fresh Opus fact check, then the print file); without the PC a session reads the synced Claude folder on the school Drive and saves only new files there. This file holds only the order of the jobs.

**Alex reviewed the two-day run's card decisions (22 Dec 2026).** Every "Taken as recommended" list in the DT cards, CS cards and Card checks lanes is accepted as taken (D6b to D13, CS8 to CS14, B6, B8 to B11, D6a, CS7); the English plan's review is closed (on hold). Two rulings for every later card job, so no check reopens them: (1) Computer Science topics the school teaches that are not in the 8525 specification version 1.5 (exams from June 2027) stay off the cards: lossy and lossless compression, Von Neumann by name, optical storage, star and bus topologies, FTP, UDP, worms, ransomware and DDoS, `SELECT *`, LIKE and BETWEEN, the Copyright, Designs and Patents Act. No "school tests only" card. (2) The card counts of the first builds are accepted (100 cards in the 14 sets, about 63 planned); a 1b check does not merge cards to cut the number.

**Alex reviewed the 1b checks, the pictures and the Riverside write (23 Dec 2026).** Accepted as taken, and their "To review:" lines removed: the 1b lists of 15by, 15ca, 15cl, 15da, 15dc, 15de, 15dg, 15di, 15dk and 15cp (C8a, C8b, CS8 to CS14, D6b); 15ba and 15bb (B8, B9); the picture choices of 12t, 12z part 1 and 12af part 1; and all 17 choices at the top of the Riverside Master Map v2 (12ag), including the seven that change the design or the Logic Check's answers or affect how the task is run (1, 2, 4, 5, 6, 7 and 17). No later job asks him about these again. 12ao still checks the Riverside choices for logic.

**Alex reviewed the DT 1b checks, the rebuilt sets, the SVG pictures and 12ao (23 Dec 2026, in a Cedric project chat).** Their "To review:" lines are removed: the 1b lists of 15cr, 15ct, 15cv, 15cx, 15do, 15dq and 15dt (D7 to D13); the lists applied by 15bc, 15bd, 15bk, 15bv, 15bz, 15cb, 15cm, 15db, 15dd and 15df (B10, B11, D6a, CS7, C8a, C8b, CS8 to CS11); the SVG picture choices of 12z part 2 and 12af part 2; and 12ao's 13 decisions. All are accepted as taken except four. Each of the four is written into its report under "Alex's decisions (23 Dec 2026)", and the report's lists and apply script are already changed to match: (1) D7 decision 9 is not taken: "(not LDPE)" stays on card 3 (15cs). (2) D9 decisions 5 and 10: the two Watch out lines stay, "A castle is mass, not a frame" and "On a diving board, say bending, not compression"; the new shear and torsion lines are still added (15cw checks the fit). (3) D10 decision 12: "Smaller area in contact" is cut from card 5 (15cy). (4) 12ao decision 1: the crash-force lock takes the answer ± 1%, there is no C1b-round slip, and the bonus window widens to ± 60 N (12bb). Also settled: CS11 card 8's 3 marks for the four layers are right (specimen Paper 2 Q3.9); D11's feedback arrow and D13's scoring and creasing stand as taken, because the school's files show neither. **One ruling for every later card job:** an answer that is wrong physics stays off the cards even when a mark scheme accepts it, because the board may refuse it in another paper. "The mark scheme overrules" covers the guide, the textbook and the slides, not correct physics. No later job asks him about these again.

**Claude went through 16 "To review:" lists for Alex (24 Dec 2026, in a Cedric project chat).** He asked what he needs to look at in them; the reports and check lists were read, not the finished cards or rooms. Eleven lines are removed because nothing in them needs him: 15cc and 15ce (B5, B7), 12au, 12av, 12v, 12ax and 12ab, and 15o to 15r (P6 to P9), whose points to look at are now in 15ed. **He has not approved those choices one by one**, so he can still change any of them; the lists stay in their reports. Five lines are cut to the numbers that are his to decide: 12aw, 12w, 12ay, 12az and 12ac. **One decision is his:** 12az's number 21, so question 1 of the Halcyon follow-up sheets uses plutonium-238, not curium-244. A follow-up question may share an isotope with an exam question; use the one that matches best. The three sheets and the Answer Key are rebuilt on the PC; the room and the check codes did not change.

**Alex's answers on the group tasks (24 Dec 2026, same chat): all as recommended.** (1) A right answer typed with a minus sign is refused, with its message (12w number 2, 12ay number 20). (2) Both teacher passphrases stay (12w number 8, 12ac number 13). (3) The Word files' layout and the follow-up sheets stay as built (12aw 15 to 17, 12az 19, 20, 22 and 24). (4) "telemetry (readings sent to Earth)" goes on Controller 5's Round 2 card in a team of 5 (12ba number 17; done, room and Word files). (5) 12ba's numbers 14 to 16 are kept as they are (Alex, 27 Dec 2026). Their "To review:" lines are removed. 12ac's number 12, the Flight Review's length, waits for his play-through (12ad has it). No later job asks him about these again.

**Claude went through the 22 "To review:" lists of the two-day run for Alex (29 and 30 Dec 2026, in an Escape Rooms and Group Work project chat).** He asked what he really needs to look at or decide; the lists and the Unit 4 Energy, Earthquake, Motion Vault and Riverside check docs were read, not the rooms or the Games files. Ten lines are removed because nothing in them needs him: 21l, 21u, 12bb, 12ah, 12ai, 12aj, 12bc, 12bl, 12bm and 12bn. **He has not approved those choices one by one**, so he can still change any of them; the lists stay in their reports. **Three decisions are his, all as recommended (30 Dec 2026):** (1) Unit 4 Energy keeps six questions; whether Question 4 stays is decided at his play-through (12bp number 4, 12bs number 5). (2) Earthquake keeps four questions, with Question 1 opened by the clock and the welcome screen done the lesson before (12cy numbers 7 and 8, 12db number 9). (3) The longest round in KS3 Territory is 20 minutes, because a 30 minute round runs out of harder questions; 21v takes the 30 minute choice out, and 21x's line is removed. **Two more, the same day:** (4) the two finales print their designs' closing lines after all: 12dj adds a sealed finale to the Reactor flow, and 12bt and 12dc put the lines back (12br's choice 2 and 12da's choice 9 are not kept). (5) The 20 minute limit holds for KS4 Territory too (21w). No later job asks him about these five again. **Alex cleared the other eleven lines on 30 Dec 2026** (21q, 16j, 12bj, 12bp, 12bq, 12br, 12bs, 12cy, 12cz, 12da and 12db), after seeing the main points of each in the chat; the smaller wording and lock choices of 12br, 12da and 12db were not shown to him one by one, and the lists stay in their reports.

Each job's model and effort is in square brackets on its line, copied from `MODEL` in `tools/todo.html`. If the two differ, `MODEL` wins. In the two-day run, "Alex checks" and "decisions list for Alex" in a card job are read as "Go ahead as recommended" below says.

Marks: `[ ]` to do, `[>]` running, `[?]` waiting for Alex, `[x]` done, `[p]` parked (never claimed; "Parked" at the end of this file).

**Order within a lane (Alex, 20 Dec 2026).** Nice-to-have jobs always go last in their lane: needed jobs first, then the Battleships and other games jobs, then nice to have (the lowest priority, such as Units 2 and 4, at the very end). When you add a job, put it in the right group.

## The two-day run (22 to 24 Dec 2026)

**Why (Alex, 22 Dec 2026).** The personal account's usage resets in two days and tokens are half cost until then, so the aim is as much unattended work as possible: first-stage scans, first-step builds and checks, without waiting for Alex. His choices, all 22 Dec 2026: lanes split by what the jobs share (six, then seven when Card rebuilds was split from Card checks); lane runners; cards and group tasks go ahead as recommended; judgement jobs move up a model. The Duet lane is closed. The School lane has the same system with two runners of its own, on the school account ("Lane runners on the school account" in its section).

**The nine lanes** (each has its own section below; Card restyles and Maths ChatGPT checks were added on 23 Dec 2026). All can run at once; inside a lane, one job at a time. The card lanes share only `Ced\Revision Card Index.xlsx` ("Shared card files" below).

| Lane | What it holds | Say |
|---|---|---|
| Decks | Stage 1 deck scans: report only, no deck changed | "Decks: run the lane" |
| DT cards | Ced's DT first builds (D6b to D12) | "DT cards: run the lane" |
| CS cards | Ced's Computer Science first builds (CS8 to CS14) | "CS cards: run the lane" |
| Card checks | Ced's 1b checks, the ones with no Chrome step first | "Card checks: run the lane" |
| Card rebuilds | Ced's step 2 rebuilds and apply jobs, each freed by its check (no Chrome since 15dx) | "Card rebuilds: run the lane" |
| Card restyles | Ced's Maths cards first (15fn to 15gf, no Chrome), and the 33 older finished sets redone in the own style | "Card restyles: run the lane" |
| Maths ChatGPT checks | The ChatGPT step of each maths set (15gg to 15gl), in Chrome; only Alex starts it | "Maths ChatGPT checks: run the lane" |
| Group tasks | The four group tasks, step by step; in the Escape Rooms and Group Work project | "Group tasks: run the lane" |
| Odds | Small jobs that fit nowhere else | "Odds: run the lane" |

**Pausing (Alex, 22 Dec 2026).** A lane with a line starting "**PAUSED until" under its heading claims nothing before that time, whether it has a runner or a one-job session. Look for the line every time you pull, before every claim. The sub-agent that is already running finishes its job and saves and pushes as usual; no job is stopped half-way and no sub-agent is started, not even to retake a `[>]` job. The runner then sets one check-in with `send_later` for the time on the line, tells Alex in one sentence that the lane is paused, and ends its turn; any other check-in that fires before then does nothing. At that time it pulls, deletes its own lane's PAUSED line if the time has passed (or waits again if the time was moved), retakes a `[>]` job of its lane that has no live sub-agent, and carries on. **If the line gives no time ("until Alex says to carry on"), nothing restarts by itself:** a check-in that was set earlier pulls, sees the line, sets no new check-in and ends; the lane carries on only when Alex says so in that chat, and the runner then deletes the line. To pause: add the line under each lane's heading with the time in UTC. To end a pause early: delete the lines and tell each runner to carry on.

**How a lane runner works.** Alex opens one session per lane on the personal account, with this repo attached and the home PC linked, and says the lane's line. That session is the runner. It does no job itself:

1. It pulls `main`. **If its lane has a PAUSED line, it follows "Pausing" above and goes no further.** If a job in its lane is `[>]`, an earlier runner stopped part-way: it takes that job again first, and tells the sub-agent to check what is already saved before redoing anything. Otherwise it takes and claims the first free job in the lane (steps 1 and 2 of "How to call a job").
2. It starts **one fresh sub-agent** for that job, on the job's model and effort from `MODEL`. It gives the sub-agent: the job's ID; its entry in `TODO.md` (for an R- job, its line here) and steps 3 and 4 of "How to call a job" to follow; the skills the entry names; the PC folder; and the run rules below. A fresh sub-agent per job keeps each job's context clean, and makes every check "a session that wrote none of it".
   The sub-agent may run in the background: the runner then ends its turn and is woken when it finishes. Before ending that turn it sets itself a check-in with `send_later`, 45 minutes on; if the check-in finds the sub-agent gone and the job still `[>]`, it starts the job again as in step 1.
3. When the sub-agent returns, the runner pulls and checks that the job's line is `[x]` or `[?]` here and that the files its hand-off names exist (md5 for files on the PC). If the sub-agent stopped early, the runner marks the job `[?]` with a "For Alex:" line saying what is left.
4. It takes the next job. **If every job left waits on another lane's job or on a Chrome slot, it doesn't stop:** it sets itself a check-in with `send_later`, 20 minutes on, ends its turn, then pulls and looks again. Card checks also does this while DT cards or CS cards has jobs left, and Card rebuilds while Card checks has, because those lanes add jobs to it. It stops when the lane is empty and nothing more is coming, or every job left waits on Alex, and ends as step 5 of "How to call a job" says, listing the jobs done, every "To review:" line and every `[?]`.

One runner per lane, and never two sub-agents at once in a lane.

**Run rules** (the runner passes these to every sub-agent):

- **Go ahead as recommended (DT cards, CS cards, Card checks, Card rebuilds, Card restyles, Maths ChatGPT checks, Group tasks and the two School lanes; until Alex says the run is over).** A job that would end in a decisions list for Alex takes its own recommended option for every decision. It records them in its findings or check doc under "Taken as recommended (two-day run)", adds one indented line under its job here starting "To review:" with how many decisions and the doc's name (the to-do page shows these lines), and marks the job `[x]`. The jobs that waited for Alex's answers are then free: wherever a job line or `TODO.md` says "Alex's answers", "your answers" or "sign-off", read "the recommended options". A job still stops with `[?]` and "For Alex:" for: a decision with no clear recommendation; anything that deletes files, sends a message, or shows a room's card or a page to students; and each task's play-through (12o, 12r, 12x, 12ad, 12ak), which stays Alex's.
- **Decks are scan only, and deck rewrites are never automated (Alex, 22 Dec 2026).** No runner, in any lane, edits a lesson deck, its student notes or its question pack, or adds a job that does to a run lane. A scan's follow-on (the stage 1 batch, stage 2, notes, close-off) goes in the Alex lane and starts only when Alex asks for it. A Decks lane job writes the deck's review doc and review page rows, and changes nothing in any deck, notes file or pack. Alex chooses the rows as usual, one deck at a time, in his own lane's order.
- **Chrome.** At most 2 Chrome and ChatGPT jobs at once, across all lanes. The Chrome jobs are any new 1b check with a ChatGPT step, and the pictures 12t, 12z and 12af. Before claiming one, the runner pulls and counts the Chrome jobs marked `[>]` in this file; if there are 2, it takes the next free job with no Chrome step, or waits as in step 4. If a Chrome prompt on the PC goes unanswered for 10 minutes, the job is marked `[?]` with "For Alex: be at the PC for the first Chrome prompts, then set this back to `[ ]`", and the runner takes the next free job. **Fewer prompts: upload drafts directly (Alex, 22 Dec 2026: "please keep it up").** Stage the draft PNGs with `device_stage_files` and attach them in ChatGPT with the Chrome `file_upload` tool on the "Attach photos" input. Don't make a claude.ai upload page: its screenshots caused most of the slow prompts. Method: the "Direct upload" note in 15as, `TODO.md`.
- **Models (Alex, 22 Dec 2026).** Judgement jobs moved up: stage 1 deck scans and the group tasks' design and write steps run on Fable high (Opus high again from 10 Jan 2027); the card fact checks (1b) run on Opus high. Builds, Word files, apply jobs and pictures stay as they were. **If Fable's own weekly limit stops a sub-agent**, a ★ job waits, and any other Fable job runs on Opus high instead, with "(ran on Opus high: Fable limit)" on its line.
- **The PC stays on and awake.** Every run lane reads the home PC (the DT textbook, the guides and the decks are too big for the Drive connector). If the PC can't be reached, the runner waits 10 minutes, tries once more, then stops and says so.
- **Shared card files.** Each card job re-reads `Ced\Revision Card Index.xlsx` just before every save, names every download with its set code first (all downloads land in `D:\Users\alexg\Downloads`), and uses its own ChatGPT tab and its own private upload page.
- **Follow-on jobs** a job creates (step 4b) go in the same lane, except anything that changes a lesson deck, which goes in the Alex lane, card 1b checks, which go in the Card checks lane (above its Chrome checks if they need no Chrome), and step 2 rebuilds and apply jobs, which go in the Card rebuilds lane.

## School lane (school account)

**Running School jobs in parallel (Alex, 16 Dec 2026).** Two or three School sessions can run at once; the claim step stops two taking the same job. Limits:

- 9o, 9p and 9s are separate animation pages and can run alongside anything.
- 6l to 6r (IAL workouts): one at a time and in order, 6l first; they share `ial.html` and the build files.
- 18m to 18u (the site review fixes, split from R-site on 22 Dec 2026): one IGCSE and KS3 job (18m, 18n, 18o, 18p, 18q, 18w, 18x) can run alongside one IB and IAL job (18r, 18s, 18t, 18u), but never two from the same group: they change the same pages and lists.
- A session that would break one of these rules skips to the next free job.

**Lane runners on the school account (Alex, 22 Dec 2026).** Two runners, one per group, because two jobs from the same group change the same pages (the third, School help pages, has its own rules below):

| Lane | Its jobs, in order | Say |
|---|---|---|
| School IGCSE | 18n, 18o, 18p, 18q, 18w, 18v (only while School IB runs nothing), 18x, 21h, 21j, 21r, 21l, 21q (all done), 21u, 21x, 16j (all done), then 21t and 21v after 21s, and 21w after 21s and 16n | "School IGCSE: run the lane" |
| School IB | 18t, 18s | "School IB: run the lane" |
| School help pages | 16m only, as many pages as Alex says | "School help pages: run the lane, 100" |

They work as "How a lane runner works" and the run rules in "The two-day run" say (one fresh sub-agent per job on its `MODEL` model and effort, one at a time, "Go ahead as recommended", "To review:" lines, waiting with `send_later` instead of stopping), with these differences:

- **A job already running.** A job marked `(running, School, ...)` was claimed by a one-job session, not by a runner: never take it again while that session may be alive. Wait for it as in step 4 and start nothing else in the lane meanwhile. If its line has not changed 3 hours after the claim commit, mark it `[?]` with "For Alex: is the session that claimed this still running?". A runner writes its own claims as `(running, School IGCSE runner, <date>)` or `(running, School IB runner, <date>)`, and only those are taken again after a stop.
- **Files.** There is no PC and no Fable. Papers, mark schemes, indexes and the Site review folder are read from the school Drive (the `alex-school-drive` skill); a sub-agent that can't reach a file it needs stops its job with `[?]` and says which file. The PC, Chrome and card rules don't apply.
- **The site is live.** Every sub-agent follows `CLAUDE.md` ("Check before you commit" included) and sets each changed page's row in `tools/REVIEW.md` to 🔍 with what to look at. The runner checks after each job that the commit is on `main`, that the rows are there and that the "build-sets" workflow run on that push has not failed. A job that would remove a page, a tab or a question kind that Alex's recorded answers don't already cover stops with `[?]`.
- **Pushing.** Both runners push to `main`, so pull and rebase before every push, and never force-push. In a file both change (`TODO.md`, this file, `tools/todo.html`, `tools/REVIEW.md`, `tools/PAGE-NOTES.md`), keep both sides.
- **Follow-on jobs** go in this lane, and in the table above under the right group.

**The School help pages lane (Alex, 30 Dec 2026).** One job, 16m, done in batches. It touches no page of the site, so it can run beside the other lanes, but **never two sessions of it at once**, in a chat or in Duet: two would give their files the same numbers. It works as "How a lane runner works" says, with these differences:

1. **Claim.** The runner marks 16m `[>] (running, School help pages runner, <date>, <pages asked for>)` and pushes. If it is `[>]` already and Alex has not said the other session has stopped, it does nothing and tells him.
2. **Set-up.** The runner does part A of the README in the newest `Help page tools v….zip` (`Tests\MCQ Practice App\app`) and splits the list into batches of 25. If Alex named a course or topics, only those. **Otherwise every run is a mix (Alex, 30 Dec 2026):** often-wrong questions first, whatever the course, then the rest shared equally between IGCSE, IB and IAL (`MIX=` in pick.py for other shares); in each course hard ones come before medium.
3. **One fresh sub-agent (Opus, high) for each batch, one after another.** It gets its 25 lines (no answers in them), the work folder, part B of the README and the rule never to change or delete a file on Drive. It works every answer out from the picture before any list is opened. The pictures stay in its context, never in the runner's.
4. **After each batch** the runner checks on Drive that the new index is there with the right size and lists every earlier file, updates "Done so far" under 16m (date, pages for each course, index names; never a question or an answer) and pushes. Then the next batch.
5. **Answers that differ from the key, or pictures that can't be read:** no page. The runner saves them, with the working, as a new file `Help pages - answers to check <date>.md` in the app folder on Drive, and adds one "For Alex:" line here with the number and the file's name. pick.py lists those questions again next time: leave out any that such a file names, until Alex has answered.
6. **Stopping.** At the number Alex gave, or when a batch fails its test (its index is not uploaded). 16m goes back to `[ ]`, because there are always more. After a stop part-way (usage limit), the check-in carries on: whatever the newest index lists is done, and the rest of that batch is done again.
7. **The last message:** pages written for each course, the date of the counts, how many differ and where the list is, and how many often-wrong and hard questions are left.

- [x] 2y **[Opus medium]** Carbon dating questions (Y11 Unit 7) (done, School at home, 16 Dec 2026)
- [x] 9n **[Opus high]** Electric Fields: browser check, IB wording (done, PC, 16 Dec 2026)
- [x] 9o **[Opus high]** Circular Motion questions (done, Duet, 16 Dec 2026; checked by Alex 16 Dec)
- [x] 9p **[Opus high]** Greenhouse Effect questions (done, Duet, 16 Dec 2026)
- [x] 9s **[Opus high]** Rotation questions (done, Duet, 16 Dec 2026; checked by Alex 16 Dec)
- [x] 6l **[Opus high]** Motion Workout (IAL) (done, PC, 16 Dec 2026)
- [x] 6m **[Opus high]** Vectors and Projectiles Workout (IAL) (done, School, 17 Dec 2026)
- [x] 6n **[Opus high]** Forces and Newton's Laws Workout (IAL) (done, School, 18 Dec 2026)
- [x] 6o **[Opus high]** Momentum and Moments Workout (IAL) (done, School, 18 Dec 2026)
- [x] 6p **[Opus high]** Work, Energy and Power Workout (IAL) (done, School, 18 Dec 2026)
- [x] 6q **[Opus high]** Fluids Workout (IAL) (done, School, 19 Dec 2026)
- [x] 6r **[Opus high]** Materials Workout (IAL) (done, School, 19 Dec 2026: `materials-ial.html` is live as a Draft)
  - Alex, 20 Dec 2026: option 2, a new animation framed as the first tab: jobs 9an (Home lane, Fable) and 9ao (this lane, after 9an).
- [x] 11f **[Sonnet medium]** mcq-exam-to-slides years fix (done 16 Dec 2026)
- [x] 9ad **[Opus high]** IB IA practice: Alex's DRAFT blocks (done, School, 20 Dec 2026; the rest split into 9ap and 9aq)
- [x] 9ap **[Opus high]** Young's double slit IA practice (done, School, 20 Dec 2026)
- [x] 9aq **[Opus high]** Pendulum practical tabs (no Do Experiment) (done, School, 20 Dec 2026)
- [x] 9aj **[Opus high]** Which Isotope? rebuild (round list agreed 17 Dec 2026) (done, School, 17 Dec 2026)
- [x] 9ak **[Opus medium]** Bridge game rebuild (round list agreed 17 Dec 2026) (done, School, 17 Dec 2026)
- [x] 5h **[Opus high]** IAL CP1 (nice to have) (done, School, 19 Dec 2026)
- [x] 5j **[Opus high]** IAL CP3 (nice to have) (done, School, 20 Dec 2026; Alex chose A1 and B1 on 20 Dec: the starting load is in, with its reason, and there are no questions on the animation)
- [x] 19e **[Sonnet medium]** command-words.html: match cards too wide at phone width (done, School, 20 Dec 2026)
- [x] 9af **[Sonnet medium]** Frame the IB games (done, School, 20 Dec 2026: the C.4 half is framed, and Power the Town is IGCSE only, so no IB A.3 frame is needed)
- [x] 21h **[Sonnet medium]** Battleships card on the site (done, School, 27 Dec 2026: on `year-9.html`, shown to students since 21f passed)
- [x] 5o **[Opus high]** IAL CP10 (nice to have) (done, School, 20 Dec 2026)
- [x] 5p **[Opus high]** IAL CP11 (nice to have) (done, School, 20 Dec 2026; Alex chose 1.1 and 2.1 on 20 Dec: no questions on the animation this year, and the plot keeps its half-a-small-square tolerance)
- [x] 10i **[Opus high]** Practical Paper trainer, IAL and IB: merge Data Skills and Uncertainties, add the missing kinds (18l) (done, School, 21 Dec 2026; to check: its row in `tools/REVIEW.md`)
- [x] 9ar **[Opus medium]** Drag written F_D at IAL on free-body-diagrams, inclined-plane and newtons-laws (from 9am, Alex 20 Dec 2026) (done, School, 21 Dec 2026)
- [x] 9am **[Opus high]** Upthrust animation: Questions and the Fluids Workout tab (nice to have: Unit 1 taught, Alex 20 Dec 2026) (done, School, 20 Dec 2026)
- [x] 9ao **[Opus high]** Materials animation: Questions and the Materials Workout tab (nice to have: Unit 1 taught) (done, School, 20 Dec 2026; to check: the two rows in `tools/REVIEW.md`)
- [x] R-site **[Opus high]** Act on the 18f and 18l findings for taught topics (10i already did decisions 14 and 16 and took the Graph Trainer’s IAL and IB cards off `ial.html` and `ib.html`; still for R-site from group 6: make `graph-trainer.html` itself IGCSE and Year 9 only) (done, School, 22 Dec 2026: 18l groups 5 to 7 and decisions 2 and 9 done, the rest split into 18m to 18u below; moved from the Home lane by Alex, 22 Dec 2026)
- [x] 18m **[Opus medium]** IGCSE and KS3: off spec, level and small fixes (18f) (done, School, 22 Dec 2026; to check: its rows in `tools/REVIEW.md`)
- [x] 18r **[Opus high]** IB and IAL: off spec, level and level switches (18l groups 2, 8) (done, School, 22 Dec 2026; to check: its rows in `tools/REVIEW.md`)
- [x] 18n **[Opus high]** IGCSE and KS3: repeats (18f 1, 6, 25 to 31) (done, School, 22 Dec 2026; to check: its rows in `tools/REVIEW.md`)
- [x] 19g **[Opus high]** IAL Stars Workout: a question that reads the peak off an intensity–frequency graph (done, School, 22 Dec 2026; to check: its row in `tools/REVIEW.md`)
- [x] 18u **[Opus high]** IB and IAL: repeats (18l decisions 10 to 13, 15) (done, School, 22 Dec 2026; to check: its rows in `tools/REVIEW.md`)
- [x] 18t **[Opus high]** IB: markable practical Exam parts, which-expression MCQs, E.3.1 and E.3.5 (18l group 4, decisions 6, 18) (done, School, 22 Dec 2026; to check: its rows in `tools/REVIEW.md`)
- [x] 18o **[Opus high]** IGCSE and KS3: workout size, splits and frames (18f 2 to 4, 8 to 11, 24) (done, School, 22 Dec 2026; to check: its rows in `tools/REVIEW.md`)
  - Alex, 22 Dec 2026: cut both remaining Spot the error tasks from the KS3 Energy Workout (done; about 32 minutes).
- [x] 18s **[Opus medium]** IB and IAL: HL marks and the 145 claim fixes (18l group 3, decision 1) (done, School, 22 Dec 2026; to check: its rows in `tools/REVIEW.md`)
- [x] 18p **[Opus medium]** IGCSE and KS3: the 121 claim fixes (18f 22) (done, School, 22 Dec 2026; to check: its rows in `tools/REVIEW.md`)
- [x] 18q **[Opus high]** IGCSE method and evaluate practice, markable (18f 34) (done, School, 22 Dec 2026; to check: its rows in `tools/REVIEW.md`; the trainer is 18x)
- [x] 18w **[Opus medium]** One question on 7.17 in the Fission and Fusion Workout (from 18p) (done, School, 22 Dec 2026; to check: its row in `tools/REVIEW.md`)
- [x] 18v **[Sonnet medium]** Fraction bars across the site (from 18t): run it alone, as it touches every page (done, School, 22 Dec 2026)
- [x] 18x **[Opus high]** IGCSE plan-an-experiment trainer (18f 34, from 18q) (done, School, 22 Dec 2026; to check: its row in `tools/REVIEW.md`)
- [x] 21j **[Opus high]** Battleships fixes from 21f (done, 27 Dec 2026: the pair test passed, nothing to fix)
- [x] 21r **[Opus high]** (done 27 Dec 2026: version 1.12) Battleships questions: balance the two levels and write extra ones (ready now, Alex 27 Dec 2026; no PC needed; stops for Alex's OK on the list before the Sheet is changed)
- [x] 21l **[Opus high]** Games engine split out of Battleships (done, School IGCSE runner, 27 Dec 2026: engine 1.0 on Drive, groups of 2 to 4, goes in turn or all at once; Battleships rebuilt on it as 1.14, not live; tested with stand-ins only)
  - For Alex: answer with a number; option 1 is the recommended one. If the trial copy of Battleships in 21s plays well: (1) say yes, and 21t makes it the live version, so that a fix is made once for every game, or (2) keep Battleships on its own code. (Switching the engine on: Alex is doing 21s, 30 Dec 2026. The loader for the MCQ Practice app is 16j, done.)
- [x] 21q **[Opus high]** Territory game: the build (done, School IGCSE runner, 28 Dec 2026: Territory 1.0 saved as a trial, with the Double move, free wall and halfway boost; games engine 1.2; all 13 checks pass, with stand-ins for Google and Firebase only; to open it, 21s first, then `?game=territory-trial`)
  - For Alex: answer with a number; option 1 is the recommended one. 1. After you have played the trial of Territory (21s): (1) say yes, and 21v makes it live for students, or (2) say what to change first. (2, the time limit in Play by yourself: Alex, 28 Dec 2026: keep 10 and 15 minutes.)
- [x] 21x **[Opus high]** KS3 Territory: one shared pool of 35 questions and a question limit (done, School IGCSE runner, 28 Dec 2026: Territory 1.1 saved as a trial in place of 1.0, on games engine 1.3; tested with stand-ins for Google and Firebase only; to open it, 21s first, then `?game=territory-trial`)
  - Alex, 30 Dec 2026: option 1 for both. KS3 Territory keeps the students' orders as built (everyone's first 10 normal and first 8 harder questions are the same ones, each student in their own order), and KS4 Territory (21w) does the same.
- [x] 16j **[Opus high]** MCQ Practice app: the loader (no more pasting), the link that opens a game, and what KS4 Territory needs from the app (done, School IGCSE runner, 28 Dec 2026: version 12.5 is on Drive, installed by Alex, 30 Dec 2026, 16k)
  - Alex, 30 Dec 2026: option 1. He installs 12.5 (16k): part 1, the separate copy, in the holiday, and part 2, the real app, before lessons start again.
- [ ] 21t **[Opus medium]** Battleships onto the games engine: publish 1.16, which has the 1.15 pictures (built in 21o, 28 Dec 2026) *after 21s and Alex's yes* (no PC needed; never publish 1.14 as it is: it has no pictures)
- [x] 21u **[Opus high]** Territory for KS4, with IAL and IB in mind: the design only (done, 28 Dec 2026: Alex signed it off; the design to build is `Territory KS4 - Design v3.md`)
- [ ] 21v **[Opus medium]** Territory: make it live for students *after 21s and Alex's yes to the trial (1.1)* (no PC needed) **Alex, 30 Dec 2026:** the longest round in KS3 Territory is 20 minutes: take the 30 minute choice (35 questions) out before it goes live
- [ ] 16m **[Opus high]** MCQ help pages *only when Alex asks: "School help pages: run the lane, 100"* (no PC needed; no other runner and no "School: next job" session takes it)
  - Done so far: batch 1, 30 Dec 2026, a trial of 20 hard questions (10 IB, 10 IGCSE), all answers agreed with the key. Batch 2, 30 Dec 2026 (50 pages, IGCSE 30, IAL 20): all 47 questions students kept getting wrong on the 27 Dec counts, and 3 hard IGCSE ones; all answers agreed with the key; indexes `help index IGCSE 20261230-1131.json` and `help index IAL 20261230-1131.json`. Batch 3, 30 Dec 2026: 25 hard IGCSE, all answers agreed with the key; index `help index IGCSE 20261230-1137.json`. Batch 4, 30 Dec 2026: 25 hard IB, all answers agreed with the key; index `help index IB 20261230-1215.json`. Batch 5, 30 Dec 2026: 25 hard IB, all answers agreed with the key; index `help index IB 20261230-1220.json`. Batch 6, 30 Dec 2026: 23 medium IAL (Unit 5; IAL has no hard ones left), all answers agreed with the key, two left out (below); index `help index IAL 20261230-1224.json`. Left: no often-wrong ones until home next updates the counts; hard, taught: 79 IGCSE and 111 IB; hard, not taught: 93 IB; medium: 491 IGCSE, 1292 IB, 390 IAL. How to add a batch: `Help page tools v5.zip` in `Tests\MCQ Practice App\app` (README inside); the newest index in the help folder lists the questions done
  - For Alex: 2 IAL questions have no page and 1 more needs its picture replaced: the pictures are cropped too tightly and a graph is missing (the key is right). They are in `Help pages - answers to check 2026-12-30.md` in `Tests\MCQ Practice App\app` on Drive. Leave those 2 out of the next runs until the pictures are replaced.
- [ ] 21w **[Opus high]** Territory for KS4: the build *after 21s and 16n* (no PC needed; the app's part is built in 16j, and the pool and question limit in engine 1.3 by 21x) **Alex, 30 Dec 2026:** the longest round is 20 minutes, as in the KS3 game; the students' orders are as in KS3 Territory 1.1 (21x), not all 35 shuffled together

## Decks lane (personal account, home PC linked)

Stage 1 = the whole-deck pass (`deck-review-whole-deck` with `deck-review-report-and-fix`), **scan only**: the review doc and the review page rows, nothing in the deck changed. One at a time, never two at once (Alex, 17 Dec 2026). A refresh scan (the R- lines, split from the Home lane's refresh jobs on 22 Dec 2026) is the same pass on a deck that is already taught: it reads the deck's existing review doc first and reports only what falls short of today's skills and House style, never a row that is already settled. **Equipment (Alex, 20 Dec 2026):** every deck gets one hidden “Equipment Orders” table after the contents slide, not a slide after each practical; E4's page (scanned 16 Dec) predates this, so its batch adds the table too.

- [?] 2l **[Fable high]** E4 Fission, stage 1 review only (the scan was already done on 16 Dec 2026, in another project, and never recorded here: nothing left for this lane)
  - For Alex: choose the 14 rows on the E4 Fission review page, https://claude.ai/artifact/FGJK5GSXZDywkL4Q4t5HbF (D02, the section split, and D12, the IGCSE leftovers, first); then a session makes the stage 1 batch
- [?] 2m **[Fable high]** E5 Fusion and Stars, stage 1 review only (scan done, Decks, 22 Dec 2026)
  - For Alex: choose the 24 rows on the E5 Fusion and Stars review page, https://claude.ai/artifact/KizPpB9yxs8Z5VjmE9ahkf (F01, the six sections, and F02, the 41 slides outside the guide or repeated, first; then the five priority 1 rows: F10 Sirius's temperature, F16 three wrong facts on the nebula slides, F17 “fission” for fusion and the CNO changeover, F22 the r-process line, F07 Chandrasekhar's flag and medal); then a session makes the stage 1 batch
- [?] 2n **[Fable high]** A5 Relativity, stage 1 review only (scan done, Decks, 22 Dec 2026)
  - For Alex: choose the 20 rows on the A5 Relativity review page, https://claude.ai/artifact/8hgTmEDuzbtcLfPLfGPQxg (G01, the eight sections, G02, the slides outside the guide, and G03, the 14 multiple-choice questions, none from an IB paper, first; then the four priority 1 rows: G10 a working line on 58 that gives the wrong number, G12 the interval written with the opposite sign to the data booklet, G13 the twin paradox “resolved by general relativity”, G16 a wrong answer on 112 and a wrong formula on 125); then a session makes the stage 1 batch
- [?] R-thermal-a **[Fable high]** Unit 5 Solids, Liquids and Gases (IG): refresh scan (scan done, Decks, 22 Dec 2026)
  - For Alex: choose the 18 rows on the Unit 5 Solids, Liquids and Gases review page, https://claude.ai/artifact/PMXuGeuFCHdviXTTAT6EeF (S01 first: Lesson 2, Pressure, is too long and Lesson 3, Hydraulics, is off the spec, and S03, S05 and the contents lines depend on it; then the two priority 1 rows: S12 the notes say “Pressure is the same at all points in a fluid”, S14 the specific heat capacity practical finds c as gradient × mass, when it is gradient ÷ mass); then the fixes are made in R-thermal (Alex lane)
- [?] R-thermal-b **[Fable high]** IAL Thermodynamics: refresh scan (scan done, Decks, 22 Dec 2026)
  - For Alex: choose the 18 rows on the 5.1 Thermodynamics review page, https://claude.ai/artifact/7YkfQXQxa4E1NhQLjeCLWC (T01 first: the contents lines and sections don't match, and two sections of 30 and 38 slides are split into three each, which the multiple-choice rows T12, T14 and T16 depend on; then the one priority 1 row: T13 slide 55's working reads “140 × 103” for 140 × 10³, so the sum as shown gives 72 J, not 700 J; then T11 Core Practical 12 misses the main reason for the series resistor and never reaches “as a thermostat”, T15 Core Practical 14's “cool to room temperature”, and T05 the Student Notes are missing the new gas-pressure slide 77); then the fixes are made in R-thermal (Alex lane)
- [?] R-thermal-c **[Fable high]** IB B.5: refresh scan (scan done, Decks, 22 Dec 2026)
  - For Alex: choose the 13 rows on the B5 Current and Circuits review page, https://claude.ai/artifact/2xYKSkd6U5cSUz1jjmv4TF (the one priority 1 row first: B10 slide 88's parallel-resistor derivation has ρ where 1/ρ should be; then B02 the 14 multiple-choice questions, five of which repeat pack questions since the packs were merged, with a plan for which seven stay and where; B01 emf is used from slide 33 and taught on 157; B04 the hidden Equipment Orders table is missing (seven practicals and demos); B08 the Student Notes file is the 9 Sep one, not the 21 Nov rebuild); then the fixes are made in R-thermal (Alex lane)
- [?] R-nuclear-a **[Fable high]** Unit 7 Lessons 1 to 5 (IG): refresh scan (the whole deck was rescanned with the newer skills and fixed on 21 and 22 Dec 2026, item 2u, so this may find nothing: then tick it) (scan done, Decks, 22 Dec 2026)
  - For Alex: choose the 3 rows on the Unit 7 Lessons 1 to 5 Refresh Scan review page, https://claude.ai/artifact/RmMZnyC3JFFtWjXTpHveeM (U01 first: the To Do slides for Lessons 3 to 5 still say “7a Workout” for Background and Half-Life, which moved to the new 7b page when the site was split on 22 Dec; then U02: two short notes lines, for spec 7.8 on slide 50 and 7.12 on slide 87; U03 is the Auto-fix row; no physics errors were found); then the fixes are made in R-nuclear (Alex lane)
- [?] R-nuclear-b **[Fable high]** IAL Nuclear Decay: refresh scan (scan done, Decks, 22 Dec 2026)
  - For Alex: choose the 16 rows on the 5.2 Nuclear Decay review page, https://claude.ai/artifact/XPUxeMxC7SNJHertxpai2X (N01 first: your Revision section has no contents line and its Question Pack slide belongs after 117, and N14 and N15 depend on it; then the one priority 1 row: N13 slide 97 gives the carbon-14 mass as 1.003241 u, when it is 14.003241 u; then N02 the hidden Equipment Orders table is missing, N03 the Student Notes are older than the deck in six places, N08 fusion and fission are never defined in notes text, and N09 “Caesium-140” on slide 21 is cerium-140, which the spreadsheet's answer key also gets wrong); then the fixes are made in R-nuclear (Alex lane)
- [?] R-magnetism-a **[Fable high]** Unit 6 Magnetism and Electromagnetism (IG): refresh scan (scan done, Decks, 22 Dec 2026)
  - For Alex: choose the 13 rows on the Unit 6 Magnetism and Electromagnetism review page, https://claude.ai/artifact/KK4gG2qBo8oTJGNnKAKsQQ (M101 first: Lesson 6, Transformers, is two lessons, as your contents line “Lesson 06 & 7” already says, and the contents and Spec lines in the Auto-fix row depend on it; then the one priority 1 row: M112 the Transformers worksheet's answer list gives 3 V where VpIp = VsIs gives 8.3 V, and no slide links the sheet any more; then M102 the To Do slides still say “6a Workout” and “6b Workout” for tabs that moved to 6b and 6c when the site was split on 22 Dec, M107 three spec points in Lesson 2 have no notes text (the fields of wires and coils, why the force acts, the left-hand rule), M103 the hidden Equipment Orders table is missing (four practicals and ten demos), and M104 the Student Notes need the Equation Booklet section and lose their Key words section; no physics errors were found on the slides); then the fixes are made in R-magnetism (Alex lane)
- [?] R-oscillations-a **[Fable high]** 5.3 Oscillations (IAL): refresh scan (scan done, Decks, 22 Dec 2026)
  - For Alex: choose the 4 rows on the 5.3 Oscillations Refresh Scan review page, https://claude.ai/artifact/SSF2En5RE1JsVp2VVNECn4 (P01 first: the worked answers on 12 slides are given to 3 figures where the question's data have 2, and nine answers are out by one in the last figure, such as t = 1.66 s on slide 48 for a third of a 5.0 s period; then P02: answers and highlights on 16 slides are still theme orange, not amber; P03: one link to the Stop the Bridge Wobbling animation on slide 135; P04 is the Auto-fix row; the structure, notes, section-end questions and Equipment Orders table need nothing, and the Student Notes still match); then the fixes are made in R-oscillations (Alex lane)
- [x] R-quantum-a **[Fable high]** IB E.1: refresh scan (scan done, Decks, 22 Dec 2026; Alex chose all 17 rows and they were fixed 24 Dec 2026)
- [x] R-quantum-b **[Fable high]** IB E.2: refresh scan (scan done, Decks, 22 Dec 2026; Alex chose all 11 rows and they were fixed 24 Dec 2026)
- [?] R-forces-a **[Fable high]** Unit 1 Forces 1 (IG, the Forces 1a deck, 190 slides): refresh scan (scan done, Decks, 22 Dec 2026)
  - For Alex: choose the 19 rows on the Forces 1a review page, https://claude.ai/artifact/6c3Hvm8ZAmkiCL2yKtWktW (the three priority 1 rows first: F113 the notes on slide 68 say the gradient of a velocity–time graph is the distance, F114 the Falcon launch answer on slide 82 is 66 km where it is about 9 km, F116 the answer circles on slides 155 and 186 are on the wrong option; then, for revision now, F117 two F = ma questions that cannot happen, F118 the notes on Newton's second law and g, F105 Key Words, F110 the site's pages on the revision slides and F115 a 2024 exam question on slide 71; F101, your own note to combine Lessons 8 and 9, and the other lesson rows can wait until the unit is next taught); then the fixes are made in R-forces (Alex lane)
- [?] R-forces-b **[Fable high]** Unit 1 Forces 2 (IG, the Forces 1b deck, 202 slides): refresh scan, last (split from R-forces-a on 22 Dec 2026: Unit 1 is two decks) (scan done, Decks, 22 Dec 2026)
  - For Alex: choose the 15 rows on the Forces 1b refresh scan page, https://claude.ai/artifact/GrGbSwZX6agfgFhuaHr4tw (the priority 1 row first: G101 ten answer circles on the Settle and Exit slides sit on a wrong answer since the master move of 15 November, on slides 6, 24, 36, 39, 75, 76, 105 and 154; then, for revision now, G102 the notes for v² = u² + 2as on slide 12 are red text on the red box, G104 the empty Key Words slide, G107 the revision lesson and the site's pages, G112 two questions with impossible numbers and G113 mass missing from the braking-distance factors; the aims, equipment table, font and the other rows can wait until the unit is next taught; the 10 November page, https://claude.ai/artifact/VBXzjpKw7QjfmMHFm8SitC, is left as it was); then the fixes are made in R-forces (Alex lane)

## DT cards lane (personal account, home PC linked)

Ced's DT first builds (1 Build), in order. Each one's 1b check is a new job in the Card checks lane, and its step 2 rebuild in the Card rebuilds lane.

- [x] 15ah **[Opus high]** D6b Making processes 2 (done, DT cards, 22 Dec 2026: 7 cards, Draft v1; 1b is now 15cp; the 10 decisions accepted by Alex, 22 Dec 2026)
- [x] 15ai **[Opus high]** D7 Commercial manufacturing (done, DT cards, 22 Dec 2026: 8 cards, Draft v1; 1b is now 15cr) (decisions accepted by Alex, 22 Dec 2026)
- [x] 15aj **[Opus high]** D8 Product analysis (done, DT cards, 22 Dec 2026: 8 cards, Draft v1; 1b is now 15ct) (decisions accepted by Alex, 22 Dec 2026)
- [x] 15ak **[Opus high]** D9 Structures (done, DT cards, 22 Dec 2026: 4 cards, Draft v1; 1b is now 15cv) (decisions accepted by Alex, 22 Dec 2026)
- [x] 15al **[Opus high]** D10 Mechanisms (done, DT cards, 22 Dec 2026: 6 cards, Draft v1; 1b is now 15cx) (decisions accepted by Alex, 22 Dec 2026)
- [x] 15am **[Opus high]** D11 Electronics (done, DT cards, 22 Dec 2026: 7 cards, Draft v1; 1b is now 15do) (decisions accepted by Alex, 22 Dec 2026)
- [x] 15an **[Opus high]** D12 Designing and communicating (done, DT cards, 22 Dec 2026: 12 cards, Draft v1; 1b is now 15dq) (decisions accepted by Alex, 22 Dec 2026)
- [x] 15ds **[Opus high]** D13 Papers and boards (done, DT cards, 22 Dec 2026: 3 cards, Draft v1; 1b is now 15dt) (decisions accepted by Alex, 22 Dec 2026)

## CS cards lane (personal account, home PC linked)

**PAUSED until Alex says to carry on (22 Dec 2026; this replaces the 07:50 UTC restart). Finish the job that is running, then claim nothing: see "Pausing" above.**

Ced's Computer Science first builds (1 Build), in order (from the Duet lane, 22 Dec 2026; the sources are read from the PC now). English cards are not in this lane (Alex, 22 Dec 2026: they are parked), and Maths cards are in the Card restyles lane. Each build's 1b check is a new job in the Card checks lane, and its step 2 rebuild in the Card rebuilds lane. New jobs this lane adds take IDs from 15da on, so they never clash with another lane's (two lanes took the same IDs on 22 Dec 2026).

- [x] 15aa **[Opus high]** CS8 (done, CS cards, 22 Dec 2026: 4 cards, Draft v1; 1b is now 15cl) (decisions accepted by Alex, 22 Dec 2026)
- [x] 15ab **[Opus high]** CS9 (done, CS cards, 22 Dec 2026: 5 cards, Draft v1; 1b is now 15da) (decisions accepted by Alex, 22 Dec 2026)
- [x] 15ac **[Opus high]** CS10 (done, CS cards, 22 Dec 2026: 9 cards, Draft v1; 1b is now 15dc) (decisions accepted by Alex, 22 Dec 2026)
- [x] 15ad **[Opus high]** CS11 (done, CS cards, 22 Dec 2026: 8 cards, Draft v1; 1b is now 15de) (decisions accepted by Alex, 22 Dec 2026)
- [x] 15ae **[Opus high]** CS12 (done, CS cards, 22 Dec 2026: 7 cards, Draft v1; 1b is now 15dg) (decisions accepted by Alex, 22 Dec 2026)
- [x] 15af **[Opus high]** CS13 (done, CS cards, 22 Dec 2026: 5 cards, Draft v1; 1b is now 15di) (decisions accepted by Alex, 22 Dec 2026)
- [x] 15ag **[Opus high]** CS14 (done, CS cards, 22 Dec 2026: 7 cards, Draft v1; 1b is now 15dk) (decisions accepted by Alex, 22 Dec 2026)
- [x] 15ap **[Opus high]** Klara and the Sun card plan (done, CS cards, 22 Dec 2026: 5 sets, 31 cards; first build is 15dm, the rest wait in 15dn; review closed by Alex, 22 Dec 2026: English cards are on hold)

## Card checks lane (personal account, home PC linked)

Ced's 1b checks. The rebuild each one frees is in the Card rebuilds lane. Chrome jobs follow the Chrome limit in the run rules (at most 2 at once, across all lanes).

*1b checks with no Chrome step*
- [x] 15cd **[Opus high]** B6 Transport and excretion, fresh 1b check: Sonnet tightening + Opus Duet check, decisions list for Alex, weighing the 20 Dec ChatGPT check points (frees 15ay) (done, Card checks, 22 Dec 2026: 5 errors, 7 points to confirm; the 20 Dec ChatGPT points are weighed in the report) (decisions accepted by Alex, 22 Dec 2026)
- [x] 15cf **[Opus high]** B8 Reproduction, fresh 1b check: Sonnet tightening + Opus Duet check, decisions list for Alex, weighing the 20 Dec ChatGPT check points (frees 15ba) (done, Card checks, 22 Dec 2026: 3 errors, 7 points to confirm; the 20 Dec ChatGPT points are weighed in the report) (decisions accepted by Alex, 22 Dec 2026)
- [x] 15cg **[Opus high]** B9 Inheritance and evolution, fresh 1b check: Sonnet tightening + Opus Duet check, decisions list for Alex, weighing the 20 Dec ChatGPT check points (frees 15bb) (done, Card checks, 22 Dec 2026: 1 error, 6 points to confirm; the 20 Dec ChatGPT points are weighed in the report) (decisions accepted by Alex, 22 Dec 2026)
- [x] 15ch **[Opus high]** B10 Ecology and the environment, fresh 1b check: Sonnet tightening + Opus Duet check, decisions list for Alex, weighing the 20 Dec ChatGPT check points (frees 15bc) (done, Card checks, 22 Dec 2026: 1 error, 9 points to confirm; the 20 Dec ChatGPT points are weighed in the report) (decisions accepted by Alex, 22 Dec 2026)
- [x] 15ci **[Opus high]** B11 Use of biological resources, fresh 1b check: Sonnet tightening + Opus Duet check, decisions list for Alex, weighing the 20 Dec ChatGPT check points (frees 15bd) (done, Card checks, 22 Dec 2026: 2 errors, both in diagrams, 6 points to confirm; the 20 Dec ChatGPT points are weighed in the report) (decisions accepted by Alex, 22 Dec 2026)
- [x] 15cj **[Opus high]** D6a Making processes 1, fresh 1b check: Sonnet tightening + Opus Duet check, decisions list for Alex (frees 15bk) (done, Card checks, 22 Dec 2026: 2 errors, 11 points to confirm; the "draft 2" files are old ChatGPT restyles) (decisions accepted by Alex, 22 Dec 2026)

**The ChatGPT checks are done for every job below, the physics ones 15o to 15r included (22 and 23 Dec 2026):** points saved in the Cedric project doc `claude/Ced cards - ChatGPT rounds 22 Dec 2026.md`. Each job is now a tightening pass and a fact check, with no Chrome, so this lane holds no Chrome slot. (ChatGPT takes about 85 card images before its attachment limit.)

*1b checks that start with a ChatGPT check in Chrome*
- [x] 15ck **[Opus medium]** CS7, stage 1 ChatGPT check in Chrome (none was run at the Duet build; counts toward the 2 Chrome jobs; you at hand for the first Chrome prompts); frees 15bt (done, Card checks, 22 Dec 2026: ChatGPT's points on the 8 cards saved in the check doc, not yet weighed: 15bt does that)
- [x] 15bt **[Opus high]** CS7, 1b: Sonnet tightening + fresh Opus check, decisions list for Alex (flags 1–5); applying his answers and step 2 are 15bv (Card rebuilds lane) (ready: 15ck done 22 Dec 2026; weigh its ChatGPT points from the check doc; no Chrome step; frees 15bv) (done, Card checks, 22 Dec 2026: no wrong facts, 4 layout errors, 9 points to confirm; ChatGPT's points are weighed in the report) (decisions accepted by Alex, 22 Dec 2026)
- [x] 15by **[Opus high]** C8a, 1b: stage 1 ChatGPT check in Chrome first (none was run at the build; counts toward the 2 Chrome jobs), then Sonnet tightening + fresh Opus Duet check, decisions list for Alex (flags 1–6); applying his answers and step 2 are 15bz (done, Card checks, 22 Dec 2026: 6 errors, 2 of them in drawings, 11 points to confirm; ChatGPT's points are weighed in the report)
- [x] 15ca **[Opus high]** C8b, 1b: stage 1 ChatGPT check in Chrome first (none was run at the build; counts toward the 2 Chrome jobs), then Sonnet tightening + fresh Opus Duet check, decisions list for Alex (flags 1–4); applying his answers and step 2 are 15cb (done, Card checks, 22 Dec 2026: 8 errors, 2 of them in drawings, 11 points to confirm; ChatGPT's points are weighed in the report)
- [x] 15cl **[Opus high]** CS8, 1b: stage 1 ChatGPT check in Chrome first (none was run at the build; counts toward the 2 Chrome jobs), then Sonnet tightening + fresh Opus Duet check, decisions list for Alex (flags 1–7); applying his answers and step 2 are 15cm (done, Card checks, 22 Dec 2026: no wrong facts, 1 error (the back of card 3 is too long for the Word file), 7 points to confirm; ChatGPT had no corrections)
- [x] 15da **[Opus high]** CS9, 1b: stage 1 ChatGPT check in Chrome first (none was run at the build; counts toward the 2 Chrome jobs), then Sonnet tightening + fresh Opus Duet check, decisions list for Alex (flags 1–7); applying his answers and step 2 are 15db (done, Card checks, 22 Dec 2026: no wrong facts, 2 errors (the back of card 5 is too long for the Word file; two arrows on card 4 miss the Assembler box), 11 points to confirm; ChatGPT's points are weighed in the report)
- [x] 15dc **[Opus high]** CS10, 1b: stage 1 ChatGPT check in Chrome first (none was run at the build; counts toward the 2 Chrome jobs), then Sonnet tightening + fresh Opus Duet check, decisions list for Alex (flags 1–7); applying his answers and step 2 are 15dd (done, Card checks, 22 Dec 2026: no wrong facts, no errors, 10 points to confirm; ChatGPT's points are weighed in the report)
- [x] 15de **[Opus high]** CS11, 1b: stage 1 ChatGPT check in Chrome first (none was run at the build; counts toward the 2 Chrome jobs), then Sonnet tightening + fresh Opus Duet check, decisions list for Alex (flags 1–7); applying his answers and step 2 are 15df (done, Card checks, 23 Dec 2026: 1 error, 12 points to confirm; ChatGPT's points are weighed in the report)
- [x] 15dg **[Opus high]** CS12, 1b: stage 1 ChatGPT check in Chrome first (none was run at the build; counts toward the 2 Chrome jobs), then Sonnet tightening + fresh Opus Duet check, decisions list for Alex (flags 1–7); applying his answers and step 2 are 15dh (done, Card checks, 23 Dec 2026: no wrong facts, 2 errors, 8 points to confirm; ChatGPT's points are weighed in the report)
- [x] 15di **[Opus high]** CS13, 1b: stage 1 ChatGPT check in Chrome first (none was run at the build; counts toward the 2 Chrome jobs), then Sonnet tightening + fresh Opus Duet check, decisions list for Alex (flags 1–7); applying his answers and step 2 are 15dj (done, Card checks, 23 Dec 2026: no wrong facts, no errors, 4 points to confirm; ChatGPT's points are weighed in the report)
- [x] 15dk **[Opus high]** CS14, 1b: stage 1 ChatGPT check in Chrome first (none was run at the build; counts toward the 2 Chrome jobs), then Sonnet tightening + fresh Opus Duet check, decisions list for Alex (flags 1–7); applying his answers and step 2 are 15dl (done, Card checks, 23 Dec 2026: no wrong facts, 1 layout error, 9 points to confirm; ChatGPT's points are weighed in the report)
- [x] 15cp **[Opus high]** D6b, 1b: stage 1 ChatGPT check in Chrome first (none was run at the build; counts toward the 2 Chrome jobs), then Sonnet tightening + fresh Opus Duet check, decisions list for Alex (flags 1–5); applying his answers and step 2 are 15cq (done, Card checks, 23 Dec 2026: 6 errors, three of them on the safety card, 12 points to confirm; ChatGPT's points are weighed in the report)
- [x] 15cr **[Opus high]** D7, 1b: stage 1 ChatGPT check in Chrome first (none was run at the build; counts toward the 2 Chrome jobs), then Sonnet tightening + fresh Opus Duet check, decisions list for Alex (flags 1–7); applying his answers and step 2 are 15cs (done, Card checks, 23 Dec 2026: 4 errors, three of them in drawings, 11 points to confirm; ChatGPT's points are weighed in the report)
- [x] 15ct **[Opus high]** D8, 1b: stage 1 ChatGPT check in Chrome first (none was run at the build; counts toward the 2 Chrome jobs), then Sonnet tightening + fresh Opus Duet check, decisions list for Alex (flags 1–6); applying his answers and step 2 are 15cu (done, Card checks, 23 Dec 2026: 3 errors, 12 points to confirm; ChatGPT's points are weighed in the report)
- [x] 15cv **[Opus high]** D9, 1b: stage 1 ChatGPT check in Chrome first (none was run at the build; counts toward the 2 Chrome jobs), then Sonnet tightening + fresh Opus Duet check, decisions list for Alex (flags 1–4); applying his answers and step 2 are 15cw (done, Card checks, 23 Dec 2026: no wrong facts, 1 error in a drawing, 8 points to confirm; ChatGPT's points are weighed in the report)
- [x] 15cx **[Opus high]** D10, 1b: stage 1 ChatGPT check in Chrome first (none was run at the build; counts toward the 2 Chrome jobs), then Sonnet tightening + fresh Opus Duet check, decisions list for Alex (flags 1–3); applying his answers and step 2 are 15cy (done, Card checks, 23 Dec 2026: no errors, 8 points to confirm, 11 changes; ChatGPT's points are weighed in the report)
- [x] 15do **[Opus high]** D11, 1b: stage 1 ChatGPT check in Chrome first (none was run at the build; counts toward the 2 Chrome jobs), then Sonnet tightening + fresh Opus Duet check, decisions list for Alex (flags 1–3); applying his answers and step 2 are 15dp (done, Card checks, 23 Dec 2026: no wrong facts, 4 errors (3 in drawings, 1 back question), 11 points to confirm, 18 changes; ChatGPT's points are weighed in the report)
- [x] 15dq **[Opus high]** D12, 1b: stage 1 ChatGPT check in Chrome first (none was run at the build; counts toward the 2 Chrome jobs), then Sonnet tightening + fresh Opus Duet check, decisions list for Alex (flags 1–5); applying his answers and step 2 are 15dr (done, Card checks, 23 Dec 2026: no wrong facts, 3 errors (all in drawings), 10 points to confirm, 20 changes; ChatGPT's points are weighed in the report)
- [x] 15dt **[Opus high]** D13, 1b: stage 1 ChatGPT check in Chrome first (none was run at the build; counts toward the 2 Chrome jobs), then Sonnet tightening + fresh Opus Duet check, decisions list for Alex (flags 1–5); applying his answers and step 2 are 15du (done, Card checks, 23 Dec 2026: no wrong facts, 2 errors (both in drawings), 9 points to confirm, 13 changes; ChatGPT's points are weighed in the report)
- [x] 15cc **[Opus high]** B5 Respiration and gas exchange, fresh 1b check: Sonnet tightening + Opus Duet check, decisions list for Alex, plus the stage 1 ChatGPT check in Chrome (counts toward the 2 Chrome jobs; you at hand for the first Chrome prompts) (frees 15ax) (done, Card checks, 23 Dec 2026: no wrong facts, 5 errors (4 in drawings, 1 back question), 10 points to confirm, 18 changes; ChatGPT's points are weighed in the report)
- [x] 15ce **[Opus high]** B7 Co-ordination and response, fresh 1b check: Sonnet tightening + Opus Duet check, decisions list for Alex, plus the stage 1 ChatGPT check in Chrome (counts toward the 2 Chrome jobs; you at hand for the first Chrome prompts) (frees 15az) (done, Card checks, 23 Dec 2026: no wrong facts, 3 errors (2 in drawings, 1 back question), 8 points to confirm, 15 changes; ChatGPT's points are weighed in the report)
- [x] 15o **[Opus high]** P6 Solids, liquids and gases, 1b: stage 1 ChatGPT check in Chrome first (the last one was in Nov, before the later cuts; counts toward the 2 Chrome jobs), then Sonnet tightening + fresh Opus Duet check, options taken as recommended (flags 7–9, and 3 and 4); no questions to Alex; ChatGPT check done 23 Dec 2026, so no Chrome step; frees 15dz (done, Card checks, 23 Dec 2026: no wrong physics in the text, 5 errors (3 in drawings, 1 label, 1 back pointer), 10 points to confirm, 17 changes; ChatGPT's points are weighed in the report)
- [x] 15p **[Opus high]** P7 Magnetism and electromagnetism, 1b: stage 1 ChatGPT check in Chrome first (the last one was in Nov, before the later cuts; counts toward the 2 Chrome jobs), then Sonnet tightening + fresh Opus Duet check, options taken as recommended (flags 1–7); no questions to Alex; ChatGPT check done 23 Dec 2026, so no Chrome step; frees 15ea (done, Card checks, 23 Dec 2026: no wrong physics in the text, 6 errors (all in drawings), 9 points to confirm, 15 changes; ChatGPT's points are weighed in the report)
- [x] 15q **[Opus high]** P8 Radioactivity and particles, 1b: stage 1 ChatGPT check in Chrome first (the last one was in Nov, before the later cuts; counts toward the 2 Chrome jobs), then Sonnet tightening + fresh Opus Duet check, options taken as recommended (flags 1–7); no questions to Alex; ChatGPT check done 23 Dec 2026, so no Chrome step; frees 15eb (done, Card checks, 23 Dec 2026: no wrong physics, 3 errors (2 cut-off labels, 1 back question the front did not answer), 12 points to confirm, 14 changes; ChatGPT's points are weighed in the report)
- [x] 15r **[Opus high]** P9 Astrophysics, 1b: stage 1 ChatGPT check in Chrome first (the last one was in Nov, before the later cuts; counts toward the 2 Chrome jobs), then Sonnet tightening + fresh Opus Duet check, options taken as recommended (flags 1–5); no questions to Alex; ChatGPT check done 23 Dec 2026, so no Chrome step; frees 15ec (done, Card checks, 23 Dec 2026: calculations and life cycles right, 3 errors (2 in wording, 1 in a drawing), 9 points to confirm, 12 changes; ChatGPT's points are weighed in the report)

## Card rebuilds lane (personal account, home PC linked)

**Method (Alex, 22 Dec 2026):** own-style fronts, no ChatGPT restyles and no Chrome in this lane. Each job applies the options taken in its check's doc, makes the fronts with the shared tools (`Ced\_scripts\own_style\README.md`; `ced-revision-cards`, section 7), has a Fable final check, then builds the Word file. **The runner starts the Fable check itself** (a sub-agent can't start a helper): the job's sub-agent stops with the fronts and backs ready, the runner has a fresh Fable helper read them (report only), the sub-agent fixes and finishes. The stage 1 ChatGPT check stays, in the Card checks lane.

Ced's step 2 rebuilds and apply jobs (split from Card checks, Alex 22 Dec 2026). None of them uses Chrome (since 15dx, 22 Dec 2026). Each is free once its check in the Card checks lane is `[x]`: it applies the options taken in that check's doc, then rebuilds.

- [x] 15ay **[Opus medium]** B6 Transport and excretion, step 2 Rebuild (restyles, Word file), one chat; first apply the "Taken as recommended" options in 15cd's report (ChatGPT points already weighed there), then the restyles (free: 15cd done 22 Dec 2026) (done, Card rebuilds, 22 Dec 2026: 11 cards, Word file 12 pages, index Final; wrong icons painted out on cards 4 and 11, no ChatGPT fix rounds)
- [x] 15ba **[Opus medium]** B8 Reproduction, step 2 Rebuild (restyles, Word file), one chat; first apply the "Taken as recommended" options in 15cf's report (ChatGPT points already weighed there), then the restyles (free: 15cf done 22 Dec 2026) (done, Card rebuilds, 22 Dec 2026: 12 cards, Word file 12 pages, index Final; six cards repaired by hand, no ChatGPT fix rounds)
- [x] 15bb **[Opus medium]** B9 Inheritance and evolution, step 2 Rebuild (restyles, Word file), one chat; first apply the "Taken as recommended" options in 15cg's report (ChatGPT points already weighed there), then the restyles (free: 15cg done 22 Dec 2026) (done, Card rebuilds, 22 Dec 2026: 10 cards, Word file 10 pages, index Final; one card repaired by hand)
- [x] 15dv **[Opus high]** Own-style cards, part 1: finish the look on B9 (dense cards laid out afresh for larger text), side by side with the ChatGPT versions for Alex and Ced; ends with a For Alex line; no Chrome (done, Card rebuilds, 22 Dec 2026: Alex approved the look and chose headings the same size as the text)
- [x] 15dx **[Opus high]** Own-style cards, part 2: shared tools, B9 Word file rebuilt, the method written into the card skills and this file, Fable final check added; **don't split 15dw** (Alex, 22 Dec 2026: on hold, see its line) (done, Card rebuilds, 22 Dec 2026: shared tools in `Ced\_scripts\own_style\`, Fable check of B9 (no factual errors, 5 small points fixed), B9 Word file rebuilt, skill cards offered to Alex)
- [x] 15dy **[Opus medium]** Card skills: check the live copies against the offered text and save their zips *after Alex saves the two cards* (done, Card rebuilds, 23 Dec 2026: both live skills match what was offered; zips saved, old ones backed up)
- [x] 15bc **[Opus medium]** B10 Ecology and the environment, step 2 Rebuild (own-style fronts, Fable final check, Word file), one chat; first apply the "Taken as recommended" options in 15ch's report (ChatGPT points already weighed there), then the own-style fronts (free: 15ch done 22 Dec 2026) (done, Card rebuilds, 23 Dec 2026: 11 cards at 26 to 32 px, Word file 12 pages, index Final; Fable check: no factual errors)
- [x] 15bd **[Opus medium]** B11 Use of biological resources, step 2 Rebuild (own-style fronts, Fable final check, Word file), one chat; first apply the "Taken as recommended" options in 15ci's report (ChatGPT points already weighed there), then the own-style fronts (free: 15ci done 22 Dec 2026) (done, Card rebuilds, 23 Dec 2026: 10 cards at 26 to 32 px, Word file 10 pages, index Final; Fable check: no factual errors)
- [x] 15bk **[Opus medium]** D6a Making processes 1, step 2 Rebuild (own-style fronts, Fable final check, Word file), one chat; first apply the "Taken as recommended" options in 15cj's report, then the own-style fronts (the "draft 2" files are out of date) (free: 15cj done 22 Dec 2026) (done, Card rebuilds, 23 Dec 2026: 6 cards at 27 and 28 px, Word file 6 pages, index Final; Fable check: no wrong facts)
- [x] 15ax **[Opus medium]** B5 Respiration and gas exchange, step 2 Rebuild (own-style fronts, Fable final check, Word file), one chat; first apply the "Taken as recommended" options in 15cc's report (ChatGPT's round already weighed there), then the own-style fronts (free: 15cc done 23 Dec 2026) (done, Card rebuilds, 23 Dec 2026: 10 cards at 26 to 29 px, Word file 10 pages, index Final; Fable check: no wrong facts, every drawing right)
- [x] 15az **[Opus medium]** B7 Co-ordination and response, step 2 Rebuild (own-style fronts, Fable final check, Word file), one chat; first apply the "Taken as recommended" options in 15ce's report (ChatGPT's round already weighed there), then the own-style fronts (free: 15ce done 23 Dec 2026) (done, Card rebuilds, 23 Dec 2026: 11 cards at 27 to 31 px, Word file 12 pages, index Final; Fable check: no wrong facts, every drawing right)
- [x] 15bv **[Opus medium]** CS7, step 2 Rebuild (own-style fronts, Fable final check, Word file), one chat; first apply the "Taken as recommended" options in 15bt's report (ChatGPT points already weighed there), then the own-style fronts (free: 15bt done 22 Dec 2026) (done, Card rebuilds, 23 Dec 2026: 8 cards at 28 and 30 px, Word file 8 pages, index Final; Fable check: every calculation and code right)
- [x] 15bz **[Opus medium]** C8a: step 2 Rebuild (own-style fronts, Fable final check, Word file), one chat; first apply the "Taken as recommended" options in 15by's report (ChatGPT points already weighed there), then the own-style fronts (free: 15by done 22 Dec 2026) (done, Card rebuilds, 23 Dec 2026: 11 cards at 28 to 34 px, Word file 12 pages, index Final; Fable check: every structure and equation right)
- [x] 15cb **[Opus medium]** C8b: step 2 Rebuild (own-style fronts, Fable final check, Word file), one chat; first apply the "Taken as recommended" options in 15ca's report (ChatGPT points already weighed there), then the own-style fronts (free: 15ca done 22 Dec 2026) (done, Card rebuilds, 23 Dec 2026: 7 cards at 27 to 31 px, Word file 8 pages, index Final; Fable check: every structure and equation right)
- [x] 15cm **[Opus medium]** CS8: step 2 Rebuild (own-style fronts, Fable final check, Word file), one chat; first apply the "Taken as recommended" options in 15cl's report (ChatGPT's round already weighed there), then the own-style fronts (free: 15cl done 22 Dec 2026) (done, Card rebuilds, 23 Dec 2026: 4 cards at 28 and 30 px, Word file 4 pages, index Final; Fable check: every gate, truth table and expression right)
- [x] 15db **[Opus medium]** CS9: step 2 Rebuild (own-style fronts, Fable final check, Word file), one chat; first apply the "Taken as recommended" options in 15da's report (ChatGPT's round already weighed there), then the own-style fronts (free: 15da done 22 Dec 2026) (done, Card rebuilds, 23 Dec 2026: 5 cards at 26 and 27 px, Word file 6 pages, index Final; Fable check: no wrong facts)
- [x] 15dd **[Opus medium]** CS10: step 2 Rebuild (own-style fronts, Fable final check, Word file), one chat; first apply the "Taken as recommended" options in 15dc's report (ChatGPT's round already weighed there), then the own-style fronts (free: 15dc done 22 Dec 2026) (done, Card rebuilds, 23 Dec 2026: 9 cards at 26 to 28 px, Word file 10 pages, index Final; Fable check: no wrong facts)
- [x] 15df **[Opus medium]** CS11: step 2 Rebuild (own-style fronts, Fable final check, Word file), one chat; first apply the "Taken as recommended" options in 15de's report (ChatGPT's round already weighed there), then the own-style fronts (free: 15de done 23 Dec 2026) (done, Card rebuilds, 23 Dec 2026: 8 cards at 26 and 27 px, Word file 8 pages, index Final; Fable check: no wrong facts)
- [x] 15dh **[Opus medium]** CS12: step 2 Rebuild (own-style fronts, Fable final check, Word file), one chat; first apply the "Taken as recommended" options in 15dg's report (ChatGPT's round already weighed there), then the own-style fronts (free: 15dg done 23 Dec 2026) (done, Card rebuilds, 23 Dec 2026: 7 cards at 26 and 27 px, Word file 8 pages, index Final; Fable check: no wrong facts)
- [x] 15dj **[Opus medium]** CS13: step 2 Rebuild (own-style fronts, Fable final check, Word file), one chat; first apply the "Taken as recommended" options in 15di's report (ChatGPT's round already weighed there), then the own-style fronts (free: 15di done 23 Dec 2026) (done, Card rebuilds, 23 Dec 2026: 5 cards at 26 and 27 px, Word file 6 pages, index Final; Fable check: no wrong facts, every SQL statement run again)
  - Reworded questions (decisions already accepted by Alex, 23 Dec 2026): the last note in `Ced\Computer Science\CS13 Relational databases and SQL Revision Cards - Duet check.md` gives the new answers to card 4 back Q4 and card 5 back Q4
- [x] 15dl **[Opus medium]** CS14: step 2 Rebuild (own-style fronts, Fable final check, Word file), one chat; first apply the "Taken as recommended" options in 15dk's report (ChatGPT's round already weighed there), then the own-style fronts (free: 15dk done 23 Dec 2026) (done, Card rebuilds, 23 Dec 2026: 7 cards at 26 and 27 px, Word file 8 pages, index Final; Fable check: no wrong facts)
  - Reworded questions (decisions already accepted by Alex, 23 Dec 2026): card 5 back Q7 is a new question (smartphones, not the tracking app); see `Ced\Computer Science\CS14 Ethical, legal and environmental impacts Revision Cards - Duet check.md`
- [x] 15cq **[Opus medium]** D6b: step 2 Rebuild (own-style fronts, Fable final check, Word file), one chat; first apply the "Taken as recommended" options in 15cp's report (ChatGPT's round already weighed there), then the own-style fronts (free: 15cp done 23 Dec 2026) (done, Card rebuilds, 23 Dec 2026: 7 cards at 26 to 28 px, Word file 8 pages, index Final; Fable check: no wrong facts)
- [x] 15cs **[Opus medium]** D7: step 2 Rebuild (own-style fronts, Fable final check, Word file), one chat; first apply the "Taken as recommended" options in 15cr's report (ChatGPT's round already weighed there), then the own-style fronts (free: 15cr done 23 Dec 2026) (done, Card rebuilds, 23 Dec 2026: 8 cards at 26 to 28 px, Word file 8 pages, index Final; Fable check: no wrong facts)
  - Rebuilt 23 Dec 2026 to match Alex's review: "(not LDPE)" is on card 3 (decision 9 not taken)
- [x] 15cu **[Opus medium]** D8: step 2 Rebuild (own-style fronts, Fable final check, Word file), one chat; first apply the "Taken as recommended" options in 15ct's report (ChatGPT's round already weighed there), then the own-style fronts (free: 15ct done 23 Dec 2026) (done, Card rebuilds, 23 Dec 2026: 8 cards at 26 to 28 px, Word file 8 pages, index Final; Fable check: no wrong facts)
  - Reworded questions (decisions already accepted by Alex, 23 Dec 2026): the last note in `Ced\DT\DT Product Analysis and Technology Revision Cards - Duet check.md` lists the back questions that were reworded
- [x] 15cw **[Opus medium]** D9: step 2 Rebuild (own-style fronts, Fable final check, Word file), one chat; first apply the "Taken as recommended" options in 15cv's report (ChatGPT's round already weighed there), then the own-style fronts (free: 15cv done 23 Dec 2026) **Alex, 23 Dec 2026:** decision 5 is not taken and the diving board line stays in decision 10; the report's lists and script are already changed ("Alex's decisions" at its end). Check the fit of card 1 box 4 and card 3 box 4. (done, Card rebuilds, 23 Dec 2026: 4 cards at 26 to 28 px, Word file 4 pages, index Final; both lines Alex kept are on the cards; Fable check: no wrong facts, every force diagram right)
- [x] 15cy **[Opus medium]** D10: step 2 Rebuild (own-style fronts, Fable final check, Word file), one chat; first apply the "Taken as recommended" options in 15cx's report (ChatGPT's round already weighed there), then the own-style fronts (free: 15cx done 23 Dec 2026) **Alex, 23 Dec 2026:** decision 12 becomes "cut 'Smaller area in contact'"; the report's lists and script are already changed ("Alex's decisions" at its end). (done, Card rebuilds, 23 Dec 2026: 6 cards at 26 and 28 px, Word file 6 pages, index Final; Fable check: no wrong facts, every mechanism and ratio right)
- [x] 15dw **[Opus medium]** Ask Alex whether he still wants the 33 finished sets (275 cards; B9 is done) redone in the own style (done, 23 Dec 2026: Alex said yes to all 33; one job per set, 15eg to 15fm, in the Card restyles lane, not started until he says so)
- [x] 15dp **[Opus medium]** D11: step 2 Rebuild (own-style fronts, Fable final check, Word file), one chat; first apply the "Taken as recommended" options in 15do's report (ChatGPT's round already weighed there), then the own-style fronts (free: 15do done 23 Dec 2026) (done, Card rebuilds, 23 Dec 2026: 7 cards at 26 to 28 px, Word file 8 pages, index Final; Fable check: no wrong facts, every circuit traced)
- [x] 15dr **[Opus medium]** D12: step 2 Rebuild (own-style fronts, Fable final check, Word file), one chat; first apply the "Taken as recommended" options in 15dq's report (ChatGPT's round already weighed there), then the own-style fronts (free: 15dq done 23 Dec 2026) (done, Card rebuilds, 23 Dec 2026: 12 cards at 26 to 28 px, Word file 12 pages, index Final; Fable check: no wrong facts, every drawing measured)
- [x] 15du **[Opus medium]** D13: step 2 Rebuild (own-style fronts, Fable final check, Word file), one chat; first apply the "Taken as recommended" options in 15dt's report (ChatGPT's round already weighed there), then the own-style fronts (free: 15dt done 23 Dec 2026) (done, Card rebuilds, 23 Dec 2026: 3 cards at 27 px, Word file 4 pages, index Final; Fable check: no wrong facts, the net folds and every join holds)
- [x] 15dz **[Opus medium]** P6 Solids, liquids and gases, step 2 Rebuild (own-style fronts, Fable final check, Word file), one chat; first apply the "Taken as recommended" options in 15o's report (ChatGPT's round already weighed there), then the own-style fronts (free: 15o done 23 Dec 2026) (done, Card rebuilds, 23 Dec 2026: 8 cards at 27 to 31 px, Word file 8 pages, index Final; Fable check: no wrong facts, every calculation worked again)
- [x] 15ea **[Opus medium]** P7 Magnetism and electromagnetism, step 2 Rebuild (own-style fronts, Fable final check, Word file), one chat; first apply the "Taken as recommended" options in 15p's report (ChatGPT's round already weighed there), then the own-style fronts (free: 15p done 23 Dec 2026) (done, Card rebuilds, 23 Dec 2026: 8 cards at 26 to 30 px, Word file 8 pages, index Final (card 4 now P 6.8, 6.12a); Fable check: the physics is right on every card)
- [x] 15eb **[Opus medium]** P8 Radioactivity and particles, step 2 Rebuild (own-style fronts, Fable final check, Word file), one chat; first apply the "Taken as recommended" options in 15q's report (ChatGPT's round already weighed there), then the own-style fronts (free: 15q done 23 Dec 2026) (done, Card rebuilds, 23 Dec 2026: 12 cards at 26 to 30 px, Word file 12 pages, index Final; Fable check: every equation balances and every calculation is right)
- [x] 15ec **[Opus medium]** P9 Astrophysics, step 2 Rebuild (own-style fronts, Fable final check, Word file), one chat; first apply the "Taken as recommended" options in 15r's report (ChatGPT's round already weighed there), then the own-style fronts (free: 15r done 23 Dec 2026) (done, Card rebuilds, 23 Dec 2026: 5 cards at 27 to 29 px, Word file 6 pages, index Final; Fable check: no wrong facts, orbits and tangent measured, every calculation right)

## Card restyles lane (personal account, home PC linked)

**PAUSED until Alex says to carry on (27 Dec 2026).** Nothing is running. All 42 maths cards are finished (15fn to 15gf); Alex looked at them and they look good, no changes (27 Dec 2026). What is left is part 2, the 33 older sets, which start only when Alex says so.

*Part 1: Maths cards, before the restyles (Alex, 23 Dec 2026)*

Ced's Maths cards (Edexcel 4MA1 Higher): 6 sets, 42 cards. Plan, card lists and maths rules: `Ced\Maths\Maths Card Plan.md` (read it before any job here). Alex agreed the plan on 24 Dec 2026: all 42 cards, and the final answers in one small line on the backs (maths only). Builds, fact checks and rebuilds are here; **the ChatGPT step of each set is its own job in the Maths ChatGPT checks lane below, which only Alex starts (Alex, 23 Dec 2026), so nothing in this lane uses Chrome.** When a set's ChatGPT job is `[x]`, its fact check here is free. **Don't wait for that lane:** always take the first free job from the top, so a free maths job goes first, and the restyles carry on while maths waits. If every job left waits on that lane, don't poll: tell Alex which ChatGPT jobs are ready and stop. The runner starts the Fable final check in each rebuild, as in the Card rebuilds lane. **All six sets are built straight away, one after another (Alex, 23 Dec 2026), so that he can do the six ChatGPT checks in one sitting;** M2 no longer waits for M1 to be finished. M1 is still the first set finished: when 15fq is done, add a "To review:" line for Alex to look at it with Ced. M2 to M6 don't wait for his answer, but take in any change he asks for. **For the next builds (lessons from M1 to M3, 24 Dec 2026):** copy `maths_m2_cards.py` for how much goes on a card (at most two worked examples side by side; a scratch own-style trial should reach 26 px or more) and `flat()` from `maths_m3_check.py`; measure the backs on the PC with `build_cards_docx.py` (three fraction answers overfill one); draw small graphs at their real pixel size; commit PNGs one per call.

- [x] 15fn **[Opus high]** Maths: equation tools (fractions, powers and roots on fronts and Word backs) (done, Card restyles, 24 Dec 2026: equations as real Word equations, answers line, shared maths module, checks catch a wrong power or root; finished sets unchanged; the look in Word itself is checked in 15fq)
- [x] 15fo **[Opus high]** Maths: M1 Formulae, facts and wording: first build (9 cards) *after 15fn* (done, Card restyles, 24 Dec 2026: 9 cards, Draft v1; every example and answer worked out in code; Maths tab added; 15gg is ready)
- [x] 15fp **[Opus high]** Maths: M1 Formulae, facts and wording: fact check *after 15gg* (the Maths ChatGPT checks lane) (done, Card restyles, 27 Dec 2026: no wrong facts or answers; 5 drawing or layout faults, 14 changes ready to apply; frees 15fq)
- [x] 15fq **[Opus medium]** Maths: M1 Formulae, facts and wording: finished fronts and Word file *after 15fp* (done, Card restyles, 27 Dec 2026: 9 cards, Word file 10 pages, index Final; Fable check: nothing wrong, 8 small improvements in)
- [x] 15fr **[Opus high]** Maths: M2 Algebra methods: first build (9 cards) *after 15fo* (done, Card restyles, 24 Dec 2026: 9 cards, Draft v1; every example and answer worked out in code; 15gh is ready)
- [x] 15fs **[Opus high]** Maths: M2 Algebra methods: fact check *after 15gh* (the Maths ChatGPT checks lane) (done, Card restyles, 27 Dec 2026: no wrong facts or answers; 17 changes ready to apply; frees 15ft)
- [x] 15ft **[Opus medium]** Maths: M2 Algebra methods: finished fronts and Word file *after 15fs* (done, Card restyles, 27 Dec 2026: 9 cards, Word file 10 pages, index Final; Fable check: nothing wrong, 7 small improvements in)
- [x] 15fu **[Opus high]** Maths: M3 Number and sequences: first build (6 cards) *after 15fr* (done, Card restyles, 24 Dec 2026: 6 cards, Draft v1; every example and answer worked out in code; 15gi is ready)
- [x] 15fv **[Opus high]** Maths: M3 Number and sequences: fact check *after 15gi* (the Maths ChatGPT checks lane) (done, Card restyles, 27 Dec 2026: no wrong maths; 16 changes ready to apply; frees 15fw)
- [x] 15fw **[Opus medium]** Maths: M3 Number and sequences: finished fronts and Word file *after 15fv* (done, Card restyles, 27 Dec 2026: 6 cards, Word file 6 pages, index Final; Fable check: nothing wrong, 5 small improvements in)
- [x] 15fx **[Opus high]** Maths: M4 Graphs, functions and calculus: first build (8 cards) *after 15fu* (done, Card restyles, 26 Dec 2026: 8 cards, Draft v1; every example, answer and marked point worked out in code; 15gj is ready)
- [x] 15fy **[Opus high]** Maths: M4 Graphs, functions and calculus: fact check *after 15gj* (the Maths ChatGPT checks lane) (done, Card restyles, 27 Dec 2026: no wrong facts, graphs or answers; 24 changes ready to apply; frees 15fz)
- [x] 15fz **[Opus medium]** Maths: M4 Graphs, functions and calculus: finished fronts and Word file *after 15fy* (done, Card restyles, 27 Dec 2026: 8 cards, Word file 8 pages, index Final; Fable check: nothing wrong, 7 small improvements in)
- [x] 15ga **[Opus high]** Maths: M5 Shape and trigonometry methods: first build (6 cards) *after 15fx* (done, Card restyles, 26 Dec 2026: 6 cards, Draft v1; every example, answer and drawing worked out in code; 15gk is ready)
- [x] 15gb **[Opus high]** Maths: M5 Shape and trigonometry methods: fact check *after 15gk* (the Maths ChatGPT checks lane) (done, Card restyles, 27 Dec 2026: no wrong facts, answers or drawings; 24 changes ready to apply; frees 15gc)
- [x] 15gc **[Opus medium]** Maths: M5 Shape and trigonometry methods: finished fronts and Word file *after 15gb* (done, Card restyles, 27 Dec 2026: 6 cards, Word file 6 pages, index Final; Fable check: nothing wrong, 9 small improvements in)
- [x] 15gd **[Opus high]** Maths: M6 Statistics and probability: first build (4 cards) *after 15ga* (done, Card restyles, 26 Dec 2026: 4 cards, Draft v1; every example, answer and graph worked out in code; 15gl is ready; all 42 maths cards drafted)
- [x] 15ge **[Opus high]** Maths: M6 Statistics and probability: fact check *after 15gl* (the Maths ChatGPT checks lane) (done, Card restyles, 27 Dec 2026: no wrong facts, graphs or answers; 17 changes ready to apply; frees 15gf)
- [x] 15gf **[Opus medium]** Maths: M6 Statistics and probability: finished fronts and Word file *after 15ge* (done, Card restyles, 27 Dec 2026: 4 cards, Word file 4 pages, index Final; Fable check: nothing wrong, 7 small improvements in; all 42 maths cards finished)

*Part 2: the restyles, taken whenever no maths job above is free*

The 33 older finished card sets (275 cards) redone in the own style, one job per set (Alex, 23 Dec 2026: yes to 15dw), with the refresh of Ced's 11 earliest sets (R-cards, 15ee) folded in, so no set is rebuilt twice. **All on Claude: no ChatGPT, no Chrome and no questions to Alex.** One set at a time.

**Method** (`Ced\_scripts\own_style\README.md`; `ced-revision-cards`, section 7):

1. **Start from the words on the cards Ced has now.** Later corrections to these sets were sometimes made only on the ChatGPT images, so compare the card script with every front and back in the current Word file and with the "Alex's decisions" part of the set's Duet check doc (Forces, Energy, Waves and Electricity have none). Where the Word file is right and the script is behind, correct the script (back it up first). Never bring back an old error, and never copy in a ChatGPT slip.
2. **Only for the 11 sets marked "refresh first":** read the text once against today's `ced-revision-cards` standard and fix only what falls short. These sets were fact-checked and Alex's decisions applied on 21 Dec 2026, so don't reopen those decisions or run a new ChatGPT check. Check any changed fact against the spec, guide and mark schemes, take the recommended option, and list the changes in the Duet check doc with a "To review:" line here.
3. In every other set the words don't change.
4. Make the fronts with the shared tools and look at every card.
5. **Fable final check, started by the runner** (a sub-agent can't start a helper), as in the Card rebuilds lane; then the sub-agent fixes and finishes.
6. Back up the old Word file, then rebuild it. The index stays Final.

- [ ] 15eg **[Opus medium]** Biology: Biology 1 Cells and Transport, 7 cards: new-style fronts (refresh first)
- [ ] 15eh **[Opus medium]** Biology: Human nutrition, 7 cards: new-style fronts (refresh first)
- [ ] 15ei **[Opus medium]** Biology: Biology 2b Molecules and Enzymes, 5 cards: new-style fronts
- [ ] 15ej **[Opus medium]** Biology: Variety of organisms and photosynthesis, 9 cards: new-style fronts
- [ ] 15ek **[Opus medium]** Biology: B6 Transport and excretion, 11 cards: new-style fronts
- [ ] 15el **[Opus medium]** Biology: B8 Reproduction, 12 cards: new-style fronts
- [ ] 15em **[Opus medium]** Chemistry: 1a–1b Principles of Chemistry, 8 cards: new-style fronts (refresh first)
- [ ] 15en **[Opus medium]** Chemistry: 1c–2b Atoms, Periodic Table and Groups, 10 cards: new-style fronts
- [ ] 15eo **[Opus medium]** Chemistry: 1e Formulae, equations and moles, 9 cards: new-style fronts
- [ ] 15ep **[Opus medium]** Chemistry: 1f–1g Ionic and covalent bonding, 11 cards: new-style fronts
- [ ] 15eq **[Opus medium]** Chemistry: 2c–2d Air and the reactivity series, 11 cards: new-style fronts
- [ ] 15er **[Opus medium]** Chemistry: 2f–2h Acids, salts and chemical tests, 11 cards: new-style fronts
- [ ] 15es **[Opus medium]** Chemistry: 3a–3c Energetics, rates and reversible reactions, 11 cards: new-style fronts
- [ ] 15et **[Opus medium]** Computer Science: CS1 Representing algorithms and efficiency, 5 cards: new-style fronts
- [ ] 15eu **[Opus medium]** Computer Science: CS2 Searching and sorting, 6 cards: new-style fronts
- [ ] 15ev **[Opus medium]** Computer Science: CS3 Programming basics, 7 cards: new-style fronts
- [ ] 15ew **[Opus medium]** Computer Science: CS4 Data structures, strings and random numbers, 6 cards: new-style fronts
- [ ] 15ex **[Opus medium]** Computer Science: CS5 Subroutines, robust programming and testing, 7 cards: new-style fronts
- [ ] 15ey **[Opus medium]** Computer Science: CS6 Number bases, units and binary arithmetic, 7 cards: new-style fronts
- [ ] 15ez **[Opus medium]** DT: Polymers, 5 cards: new-style fronts (refresh first)
- [ ] 15fa **[Opus medium]** DT: Timbers and boards, 7 cards: new-style fronts (refresh first)
- [ ] 15fb **[Opus medium]** DT: Metals, 6 cards: new-style fronts (refresh first)
- [ ] 15fc **[Opus medium]** DT: Composites, 3 cards: new-style fronts (refresh first)
- [ ] 15fd **[Opus medium]** DT: Smart, modern and alternative materials, 4 cards: new-style fronts
- [ ] 15fe **[Opus medium]** Physics: Forces 1b, 4 cards: new-style fronts
- [ ] 15ff **[Opus medium]** Physics: Energy, 12 cards: new-style fronts
- [ ] 15fg **[Opus medium]** Physics: Waves, 13 cards: new-style fronts
- [ ] 15fh **[Opus medium]** Physics: Electricity, 12 cards: new-style fronts
- [ ] 15fi **[Opus medium]** Physics: Forces 1a, 10 cards: new-style fronts
- [ ] 15fj **[Opus medium]** History: Weimar Republic 1918–23, 10 cards: new-style fronts (refresh first)
- [ ] 15fk **[Opus medium]** History: Recovery 1924–29, 6 cards: new-style fronts (refresh first)
- [ ] 15fl **[Opus medium]** History: Rise of Hitler 1919–33, 9 cards: new-style fronts (refresh first)
- [ ] 15fm **[Opus medium]** History: Nazi Germany 1933–39, 14 cards: new-style fronts (refresh first)

## Maths ChatGPT checks lane (personal account, home PC linked, Alex at the PC)

**Only Alex starts this lane, when he chooses (Alex, 23 Dec 2026).** It holds just the ChatGPT step of Ced's Maths cards, split out of the Card restyles lane because it needs approvals in Chrome. Say "Maths ChatGPT checks: run the lane". It does every job that is ready, one at a time, saves ChatGPT's reply in the set's Duet check doc and ticks the job, which frees that set's fact check in the Card restyles lane. When no job is ready it stops: no waiting and no check-ins. It counts toward the Chrome limit in the run rules. No other session takes a job from here.

- [x] 15gg **[Opus high]** Maths: M1 Formulae, facts and wording: ChatGPT check (9 cards) *after 15fo* (done, Maths ChatGPT checks, 27 Dec 2026: reply saved for 15fp: no wrong answers, three wording points; Pearson's page does not affect 2028; frees 15fp)
- [x] 15gh **[Opus high]** Maths: M2 Algebra methods: ChatGPT check (9 cards) *after 15fr* (done, Maths ChatGPT checks, 27 Dec 2026: reply saved for 15fs: no wrong answers, five wording points; frees 15fs)
- [x] 15gi **[Opus high]** Maths: M3 Number and sequences: ChatGPT check (6 cards) *after 15fu* (done, Maths ChatGPT checks, 27 Dec 2026: reply saved for 15fv: no wrong answers, wording points on cards 1, 4 and 5; frees 15fv)
- [x] 15gj **[Opus high]** Maths: M4 Graphs, functions and calculus: ChatGPT check (8 cards) *after 15fx* (done, Maths ChatGPT checks, 27 Dec 2026: reply saved for 15fy: no wrong answers, points on cards 2, 4 and 8; frees 15fy)
- [x] 15gk **[Opus high]** Maths: M5 Shape and trigonometry methods: ChatGPT check (6 cards) *after 15ga* (done, Maths ChatGPT checks, 27 Dec 2026: reply saved for 15gb: no wrong answers, three wording points; frees 15gb)
- [x] 15gl **[Opus high]** Maths: M6 Statistics and probability: ChatGPT check (4 cards) *after 15gd* (done, Maths ChatGPT checks, 27 Dec 2026: reply saved for 15ge: no wrong answers; card 2 must say its table is cut short; frees 15ge)

## Group tasks lane (personal account, home PC linked, in the Escape Rooms and Group Work project)

**PAUSED until Alex says to carry on (28 Dec 2026).** 12db and 12di are done and nothing is running; claim nothing. When he says to carry on, delete this line.

**Alex, 27 and 28 Dec 2026:** the pause is over (he signed off 12by). Take the jobs that need Fable first, in the order the queue allows. For a pictures job that is its Fable part; its ChatGPT part can come later.

**Group tasks, grouped by game (Alex, 22 Dec 2026), one job per step in step order;** detail in `TODO.md` section 12, "How these tasks run". Alex plans to finish all four, so Riverside is not left to the end of the lane. **★ = Fable, by 9 Jan 2027** (no Fable from 10 Jan 2027). **Until then, take the first free job below that is ★ or that a later ★ job in its game waits for (directly or through other jobs); if none is free, take the first free job.** From 10 Jan, just the first free job. Logic checks run in the Escape Rooms and Group Work project.

**Tea Room Cold Case (IGCSE, IAL and IB)**

- [x] 12i **[Fable high]** ★ Tea Room Cold Case: design logic check *after 12e* (done, Home, 20 Dec 2026; Alex's answers recorded 20 Dec 2026)
- [x] 12j **[Opus high]** Tea Room Cold Case: write *after 12i* (done, PC linked, 21 Dec 2026: Master Map v2 and Student Text v2)
- [x] 12k **[Fable high]** ★ Tea Room Cold Case: pictures *after 12i* (done: part 1, the ChatGPT scenes and portraits, PC 20 Dec 2026; part 2, the three SVG diagrams, Fable, PC linked, 21 Dec 2026)
- [x] 12f **[Opus high]** IAL and IB layer: write *after 12j* (done, PC linked, 21 Dec 2026: IAL and IB Layer and Student Text; group of 3 rebalanced at every level)
- [x] 12l **[Opus high]** Tea Room Cold Case: build and tests *after 12j and 12k* (done, PC, 21 Dec 2026; built with the 12f group-of-3 change)
- [x] 12m **[Opus medium]** Tea Room Cold Case: Word files (done, PC, 21 Dec 2026, before 12al at Alex's request; 12ar rebuilds them if Alex's answers change anything at IGCSE)
- [x] 12al **[Fable high]** ★ Tea Room Cold Case: independent check of the written design (12j and 12f docs), a session that wrote none of it *after 12f* (done, PC, 21 Dec 2026: the design holds; 14 findings, 10 decisions for Alex, applied by 12ar)
- [x] 12ar **[Opus high]** Tea Room Cold Case: apply the written-design check (done, PC, 21 Dec 2026: docs, room and Word files; all tests pass)
- [x] 12n **[Opus high]** Tea Room Cold Case: integrity check, fresh chat (done, PC, 21 Dec 2026: the room and Word files are right; 10 small findings, applied by 12as)
- [x] 12as **[Opus high]** Tea Room Cold Case: apply the integrity check (done, PC, 21 Dec 2026: the room, docs and Word files; all tests pass; next is 12o, Alex's play-through)
- [x] 12p **[Opus high]** IAL and IB layer: build and tests *after 12f, 12al, 12ar, 12l and 12as* (done, PC, 21 Dec 2026: IAL, SL and HL in the room, hidden from students until 12r; all tests pass)
- [x] 12at **[Opus medium]** IAL and IB layer: Word files (Student Text, Answer Key, Help Sheet) *after 12p* (done, PC, 21 Dec 2026: five files, one set for IAL, SL and HL; all checks pass)
- [x] 12q **[Opus high]** IAL and IB layer: integrity check per level, fresh chat *after 12p and 12at* (done, PC, 22 Dec 2026: the layer is right; 3 small wording decisions, applied by 12au)
- [x] 12au **[Opus high]** IAL and IB layer: apply the integrity check (done, Group tasks, 23 Dec 2026: hints, one label and the Word files; no answer or check code changed; all tests pass; 12r, Alex's play-through, is ready) *after 12q* (Alex answered 22 Dec 2026: all 3 decisions as recommended)

**Roller Coaster Load Test**

- [x] 12g **[Opus high]** Roller Coaster: design sign-off (done, PC, 21 Dec 2026: Master Map v1 (design) in the Project; 12s is next)
- [x] 12s **[Fable high]** ★ Roller Coaster: design logic check *after 12g* (done, PC, 22 Dec 2026: the numbers hold; 12 findings, 8 decisions; Alex's answers recorded 22 Dec 2026: all 8 as recommended; applied by 12u)
- [x] 12t **[Opus medium + Fable high]** Roller Coaster: pictures (done, Group tasks, 23 Dec 2026: five ChatGPT scenes; no SVG diagram needed): ChatGPT scenes through Chrome, then ★ Fable only for exact-position SVG diagrams, if any *after 12s* (12s changes no picture and the design names no SVG diagram, so only the ChatGPT scenes are needed)
- [x] 12u **[Fable high]** Roller Coaster: write (done, Group tasks, 22 Dec 2026: Master Map v2 and Student Text v2 in the Project and the PC folder, all 8 decisions and findings 6, 8, 9 and 10 applied, numbers checked by script; the series is v1 then v2, not v3; the 11 choices accepted by Alex, 22 Dec 2026) *after 12s*
- [x] 12am **[Fable high / Opus high]** Roller Coaster: written-design check, a session that wrote none of it (★ Fable high if by 9 Jan 2027, otherwise Opus high, fresh chat) (done, Group tasks, 22 Dec 2026: the numbers, ranges and planned slips all hold and the two docs agree; 12 findings, 3 to fix before the build; nothing changed, 12av applies it) *after 12u* (the 12 decisions accepted by Alex, 22 Dec 2026)
- [x] 12av **[Opus high]** Roller Coaster: apply the written-design check (done, Group tasks, 23 Dec 2026: decisions 1 to 10 and finding 12 in both v2 docs; no answer or range changed; both check scripts extended, all checks pass; 12v is ready) *after 12am*
- [x] 12v **[Opus high]** Roller Coaster: build and tests (done, Group tasks, 23 Dec 2026: `escape-rooms/roller-coaster-load-test/`, card hidden from students; rounds rooms added to the engine; all tests of all three rooms pass; 12aw is ready) *after 12av and 12t*
- [x] 12aw **[Opus medium]** Roller Coaster: Word files (done, Group tasks, 23 Dec 2026: eleven files, a Student Text for each version and team size, one answer key and one help sheet; all checks pass; 12w is ready) *after 12v*
- [x] 12w **[Opus high]** Roller Coaster: integrity check, fresh chat (done, Group tasks, 23 Dec 2026: the room is right and the Word files match it; 11 small findings for 12ax, no answer or check code changes; 12ax is ready) *after 12aw*
- [x] 12ax **[Opus high]** Roller Coaster: apply the integrity check (done, Group tasks, 23 Dec 2026: all 11 findings in the room, the engine, both v2 docs, the Word files and the tests; no answer, range or code changed; all tests of all three rooms pass; 12x, Alex's play-through, is ready) *after 12w*

**Deep-space probe**

- [x] 12h **[Fable high]** Space probe: design sign-off (in December, for its Fable steps) (done, Group tasks, 22 Dec 2026: Master Map v1 (design) in the Project and on the PC, signed off as recommended; 12y is next) (the 20 decisions accepted by Alex, 22 Dec 2026; 14 and 15 as changed by 12y)
- [x] 12y **[Fable high]** ★ Space probe: design logic check (done, Group tasks, 22 Dec 2026: the numbers, verdicts and planned slips hold; 16 findings, 5 to fix before writing; nothing changed, 12aa applies it) *after 12h* (the 12 decisions accepted by Alex, 22 Dec 2026)
- [x] 12z **[Opus medium + Fable high]** Space probe: pictures (part 1, the ChatGPT scenes, done 22 Dec 2026; part 2, the two SVG diagrams, done 23 Dec 2026): ChatGPT scenes through Chrome, then ★ Fable only for exact-position SVG diagrams, if any *after 12y*
- [x] 12aa **[Fable high]** Space probe: write (done, Group tasks, 22 Dec 2026: Master Map v2 and Student Text v2 in the PC folder, for the runner to upload to the Project; the Logic Check's 12 decisions and findings 11 and 13 to 16 applied; every number checked by two scripts) *after 12y* (Fable high for the judgement steps, Alex 22 Dec 2026; Opus high again from 10 Jan 2027) (the 18 choices accepted by Alex, 22 Dec 2026)
- [x] 12an **[Fable high / Opus high]** Space probe: written-design check, a session that wrote none of it (★ Fable high if by 9 Jan 2027, otherwise Opus high, fresh chat) (done, Group tasks, 22 Dec 2026: the numbers, ranges, verdicts and planned slips hold and the two docs agree; 12 findings, 5 to fix before the build; nothing changed, 12ay applies it) *after 12aa* (the 13 decisions accepted by Alex, 22 Dec 2026)
- [x] 12ay **[Opus high]** Space probe: apply the written-design check (done, Group tasks, 23 Dec 2026: decisions 1 to 10 and 12 and finding 12 in both v2 docs; the Roller Coaster's five faults looked for and fixed here too; no verdict changed; all three check scripts pass; 12ab is ready) *after 12an*
- [x] 12ab **[Opus high]** Space probe: build and tests (done, Group tasks, 23 Dec 2026: `escape-rooms/halcyon/`, card hidden from students; the engine's rounds rooms extended; all tests of all four rooms pass; 12az is ready) *after 12ay and 12z*
- [x] 12az **[Opus medium]** Space probe: Word files (done, Group tasks, 23 Dec 2026: fourteen files, a Student Text for each version and team size, three sheets of follow-up questions, one answer key and one help sheet; all checks pass; 12ac is ready) *after 12ab*
- [x] 12ac **[Opus high]** Space probe: integrity check, fresh chat (done, Group tasks, 23 Dec 2026: the room, the follow-up sheets and the Word files are right; 11 small findings for 12ba, no answer or check code changes; 12ba is ready) *after 12az*
- [x] 12ba **[Opus high]** Space probe: apply the integrity check (done, Group tasks, 23 Dec 2026: all 11 findings in the room, the engine, both v2 docs, the Word files and the tests, and the Roller Coaster's Results Board fault fixed; no answer, range or code changed; all tests of all four rooms pass; 12ad, Alex's play-through, is ready) *after 12ac*
- [x] 12be **[Sonnet low]** Space probe: put the updated integrity check (12ac), Student Text and Master Map into the Project (done, 25 Dec 2026: Alex added the two long docs by hand)

**Riverside Bank Job**

- [x] 12b **[Opus high]** Riverside: design sign-off (done, 22 Dec 2026: Master Map v1 (design) in the Project, signed off by Alex; 12ae is next)
- [x] 12ae **[Fable high]** ★ Riverside: design logic check *after 12b* (done, PC, 22 Dec 2026, on the signed-off design: the case and the forced teamwork hold; 12 findings, 9 decisions; Alex's answers recorded 22 Dec 2026: 1 to 8 as recommended, 9 no kinetic energy line; applied by 12ag)
- [x] 12af **[Opus medium + Fable high]** Riverside: pictures (part 1, the ChatGPT scenes and portraits, done 23 Dec 2026; part 2, the three SVG diagrams, done 23 Dec 2026): ChatGPT scene and portraits through Chrome, then ★ Fable only for exact-position SVG diagrams, if any *after 12ae* (Alex took 12ae's decisions 7 and 8, 22 Dec 2026: the road survey and rope diagrams change as the Logic Check doc says)
- [x] 12ag **[Fable high]** Riverside: write (done, Group tasks, 22 Dec 2026: Master Map v2 and Student Text v2 in the PC folder, uploaded to the Project; the Logic Check's 9 decisions, findings 6, 10 and 12 and court question 2's wording applied; groups of 4 and 3; every number checked by two scripts, 2597 checks passed) *after 12ae* (Fable high for the judgement steps, Alex 22 Dec 2026; Opus high again from 10 Jan 2027)
- [x] 12ao **[Fable high / Opus high]** Riverside: written-design check, a session that wrote none of it (done, Group tasks, 23 Dec 2026: every answer matches the Master Map at both group sizes, every planned slip is refused and the three diagrams agree with their cards; 10 findings, 5 to fix before the build; nothing changed, 12bb applies it) (★ Fable high if by 9 Jan 2027, otherwise Opus high, fresh chat) *after 12ag*
- [x] 12bb **[Opus high]** Riverside: apply the written-design check (done, Group tasks, 23 Dec 2026: Alex's change to decision 1, decisions 2 to 8 and findings 9 and 10 in both v2 docs; the faults of the last two rooms' final checks looked for and fixed here too; no answer changed; all three check scripts pass; 12ah is ready) *after 12ao* **Alex, 23 Dec 2026:** decision 1 changes to a ± 1% window on the crash-force lock, with the bonus at ± 60 N and one new slip at C2; the other 12 stand. Apply "Alex's decisions (23 Dec 2026)" in the 12ao findings doc, which wins over finding 1's fix.
- [x] 12ah **[Opus high]** Riverside: build and tests (done, Group tasks, 23 Dec 2026: `escape-rooms/riverside-bank-job/`, card hidden from students; the shared engine did not change; all tests pass and 40 planted faults were all caught; 12ai is ready) *after 12bb and 12af*
- [x] 12ai **[Opus medium]** Riverside: Word files (done, Group tasks, 23 Dec 2026: twelve files written from the room source, all checks pass, 51 of 51 planted faults caught; 12aj is ready) *after 12ah*
- [x] 12aj **[Opus high]** Riverside: integrity check, fresh chat (done, Group tasks, 23 Dec 2026: the room, its verdicts and the Word files are right; nine small findings for 12bc, nothing changed yet; 12bc is ready) *after 12ai*
- [x] 12bc **[Opus high]** Riverside: apply the integrity check (done, Group tasks, 23 Dec 2026: all 11 decisions in the room, both v2 docs, the Word files and the tests; two answers and two check codes changed, in one case only; the engine and the other rooms not changed; all tests pass; 12ak, Alex's play-through, is ready) *after 12aj*

**Power Lab Lockdown** (IAL Unit 2 and IB B.5)

- [x] 12bf **[Opus high]** Power Lab Lockdown: build, pictures, tests and Teacher Sheet (done, 27 Dec 2026: `escape-rooms/power-lab-lockdown/`, card hidden from students; the engine did not change)
- [x] 12bg **[Fable high / Opus high]** Power Lab Lockdown: independent check, fresh chat (done, 27 Dec 2026: the room, its locks, its check codes and the Teacher Sheet are right; 13 findings, 4 in the design to fix before the play-through; nothing changed, 12bl applies it) *after 12bf*
- [x] 12bl **[Opus high]** Power Lab Lockdown: apply the independent check *after 12bg* (done, Group tasks, 27 Dec 2026: all 13 decisions in the room, the tests and the Teacher Sheet; all seven check codes changed; the engine did not change; all tests pass) (Alex, 27 Dec 2026: all 13 decisions as recommended; the credit to the original author comes off the student page and stays on the Teacher Sheet)

**The Motion Vault** (IAL Unit 1 and IB A.1 motion)

- [x] 12bi **[Opus high]** The Motion Vault: build, tests and Word files (done, 27 Dec 2026: `escape-rooms/motion-vault/`, card hidden from students; two lock kinds added to the engine)
- [x] 12bm **[Opus high]** The Motion Vault: replace Question 6 with a two-route question *after 12bi* (done, Group tasks, 27 Dec 2026: the new Question 6 and all the 12bj decisions in the room, the tests and the five Word files; two of the seven check codes changed; the engine did not change; all tests pass) (it also applies Alex's answers to the 12bj first-pass decisions, 27 Dec 2026: all as recommended)
- [x] 12bn **[Opus high]** The Motion Vault and Power Lab Lockdown: check both rooms against IAL and IB, then relabel them for both *after 12bl and 12bm* (done, Group tasks, 27 Dec 2026: both rooms fit both courses; five small changes of wording in Power Lab Lockdown, none in The Motion Vault's student text; both relabelled; no answer or check code changed; the engine did not change; all tests pass; 12bj and 12bh are ready)
- [x] 12bj **[Fable high / Opus high]** ★ The Motion Vault: independent check, fresh chat (second pass done, Group tasks, 27 Dec 2026: the room is right and can be played; every lock swept, all 7 corridors played at three widths, all tests pass; 7 findings in words and teacher documents, none in an answer, a lock or a check code; nothing changed, 12dh applies it) (★ Fable high if by 9 Jan 2027, otherwise Opus high) *after 12bm and 12bn* (first pass done 27 Dec 2026 on the 12bi build: findings doc in the Project and the PC folder, Alex: all decisions as recommended, applied by 12bm, done; 12bn done, so the second pass is ready: it checks the new Question 6, the IAL and IB fit and what the decisions changed)
- [ ] 12dh **[Opus high]** The Motion Vault: apply the second pass *after 12bj* (PC linked: the 7 decisions of the second-pass doc in the room's PC folder; two sentences of student text and the teacher documents; no lock or check code changes)

**Every room**

- [x] 12di **[Opus high]** Every room: the hint about significant figures (done, Group tasks, 28 Dec 2026: a right value typed to too few figures gets a message of its own in Reactor Meltdown, Power Lab Lockdown, The Motion Vault and every Tea Room box that asks for 1 decimal place; reminders about figures are out of the ordinary hints in those rooms, Halcyon and the Roller Coaster; Riverside needed no change; no answer, range or check code changed; all seven rooms' tests pass) (Alex, 28 Dec 2026: it comes up only when the value is right and the number of figures is wrong, in every room, built and unbuilt)
- [ ] 12dj **[Opus high]** Every room: a sealed finale in the Reactor flow, so that Whiteout and Earthquake can print their closing lines (Alex, 30 Dec 2026) *before 12bu and 12dd* (PC linked: `engine.js` and `build_room.py`; off unless a room asks for it; the three built rooms' `room.js` files must not change; every room's tests rerun)

**Unit 4 Energy room, "Whiteout"** (IGCSE Y10 wrap-up; Alex, 27 Dec 2026; the plan is at the top of its section in `TODO.md`)

- [x] 12bo **[Fable high]** Unit 4 Energy room: one-page design for Alex's sign-off. (done, Group tasks, 27 Dec 2026: Master Map v1 (design) in the Project and on the PC, signed off by Alex, 27 Dec 2026: all 7 decisions as recommended; 12bp is next)
- [x] 12bp **[Fable high]** ★ Unit 4 Energy room: design logic check (done, Group tasks, 27 Dec 2026: "Unit 4 Energy - Logic Check (design)" and the checker's script are on the PC; the numbers and the sharing hold; 16 findings, 5 to fix before the write, each with its fix; 13 decisions taken as recommended; 12bq and 12br are next) *after 12bo*
- [x] 12bq **[Opus medium + Fable high]** Unit 4 Energy room: pictures (done, Group tasks, 27 Dec 2026: part 1, eight ChatGPT scenes for the page and two pictures for the Teacher Help Sheet; part 2, the three SVG diagrams; all on the PC, for 12bu) *after 12bp*
- [x] 12br **[Fable high]** Unit 4 Energy room: write (done, Group tasks, 27 Dec 2026: Master Map v2 and Student Text v2 are on the PC with their check script, which ends "0 problems"; all 13 Logic Check decisions applied; 16 locks and 20 or 21 marks each at both team sizes; 14 choices taken as recommended; 12bs is next, and 12bq can run) *after 12bp*
- [x] 12bs **[Fable high / Opus high]** Unit 4 Energy room: written-design check (done, Group tasks, 27 Dec 2026: "Unit 4 Energy - Written-Design Check (12bs)" is on the PC with the checker's script and answers file; every answer worked from the Student Text before the key was opened, and all agree; the room holds; 10 findings, 5 to fix before the build, each with its words or numbers; 7 decisions taken as recommended; 12bt is next), a session that wrote none of it (★ Fable high if by 9 Jan 2027, otherwise Opus high, fresh chat) *after 12br*
- [ ] 12bt **[Opus high]** Unit 4 Energy room: apply the written-design check *after 12bs* **Alex, 30 Dec 2026:** the design's closing lines go back into the finale, by team size (it will be sealed, 12dj); this replaces 12br's choice 2
- [ ] 12bu **[Opus high]** Unit 4 Energy room: build, tests and Word files *after 12bt, 12bq and 12dj*
- [ ] 12bv **[Opus high]** Unit 4 Energy room: integrity check, fresh chat *after 12bu*
- [ ] 12bw **[Opus high]** Unit 4 Energy room: apply the integrity check *after 12bv*

**Earthquake room** (IB C.1 and C.2 with B.5, Y12, with an HL switch; Alex, 27 Dec 2026: before the IB C waves room; the plan is at the top of its section in `TODO.md`)

- [x] 12cx **[Fable high]** Earthquake room: one-page design for Alex's sign-off. (done, Group tasks, 27 Dec 2026: Master Map v1 (design) in the Project and on the PC, signed off by Alex, 27 Dec 2026: all 8 decisions as recommended; 12cy is next)
- [x] 12cy **[Fable high]** ★ Earthquake room: design logic check (done, Group tasks, 27 Dec 2026: "Earthquake - Logic Check (design)" and the checker's script are on the PC; the numbers and the teamwork hold at both team sizes, and SL, HL and mixed teams play the same room; 18 findings, 6 to fix before the write, each with its fix; about 44 minutes for a typical team; 13 decisions taken as recommended; 12cz and 12da are next) *after 12cx*
- [ ] 12cz **[Opus medium + Fable high]** Earthquake room: pictures (part 2, the seismometer diagram, done, Group tasks, 28 Dec 2026; part 1, the six ChatGPT scenes, is left: Opus medium, in Chrome, with Alex at the PC): ChatGPT scenes through Chrome, then ★ Fable only for exact-position SVG diagrams, if any *after 12cy*
- [x] 12da **[Fable high]** Earthquake room: write, with the HL swap (Opus high from 10 Jan 2027) (done, Group tasks, 28 Dec 2026: "Earthquake - Master Map v2", "Earthquake - Student Text v2" and `earthquake_check_v2.py` are in the room's PC folder; the script works out every number, reads both documents and ends "0 problems"; 13 to 15 locks and 21 to 24 marks each, the same at SL and HL; no hint mentions figures, and nine kinds of lock have a figures message of their own; 16 choices taken as recommended; 12db is next) *after 12cy*
- [x] 12db **[Fable high / Opus high]** Earthquake room: written-design check, a session that wrote none of it (★ Fable high if by 9 Jan 2027, otherwise Opus high, fresh chat) (done, Group tasks, 28 Dec 2026: "Earthquake - Written-Design Check (12db)" and the checker's script `epicentre_12db_check.py` are in the room's PC folder; every answer worked out from the Student Text alone agrees with the answer key at both team sizes and both levels, and the room holds; 15 findings, 3 to fix before the build, each with its exact fix; all 16 of the writer's choices kept, three with a rider; about 47 minutes for a typical team; 10 decisions taken as recommended; 12dc is next) *after 12da*
- [ ] 12dc **[Opus high]** Earthquake room: apply the written-design check *after 12db* **Alex, 30 Dec 2026:** the design's closing lines go back into the finale (it will be sealed, 12dj); this replaces 12da's choice 9
- [ ] 12dd **[Opus high]** Earthquake room: build, tests and Word files *after 12dc, 12cz and 12dj*
- [ ] 12de **[Opus high]** Earthquake room: integrity check, fresh chat *after 12dd*
- [ ] 12df **[Opus high]** Earthquake room: apply the integrity check *after 12de*

**IB C waves room** (IB Theme C, with a Y10 Unit 3 level; Alex, 27 Dec 2026: before the castle crossbow room; the plan is at the top of its section in `TODO.md`)

- [x] 12ci **[Fable high]** IB C waves room: one-page design for Alex's sign-off, IB and Y10 levels together. (done, Group tasks, 27 Dec 2026: Master Map v1 (design) in the Project and on the PC, signed off by Alex, 27 Dec 2026: all 7 decisions as recommended; 12cj is next)
- [ ] 12cj **[Fable high]** ★ IB C waves room: design logic check *after 12ci*
- [ ] 12ck **[Opus medium + Fable high]** IB C waves room: pictures: ChatGPT scenes through Chrome, then ★ Fable only for exact-position SVG diagrams, if any *after 12cj*
- [ ] 12cl **[Fable high]** IB C waves room: write, IB SL and HL (Opus high from 10 Jan 2027) *after 12cj*
- [ ] 12cm **[Fable high]** IB C waves room: write the Y10 Unit 3 level (Opus high from 10 Jan 2027) *after 12cl*
- [ ] 12cn **[Fable high / Opus high]** IB C waves room: written-design check, both courses, a session that wrote none of it (★ Fable high if by 9 Jan 2027, otherwise Opus high, fresh chat) *after 12cm*
- [ ] 12co **[Opus high]** IB C waves room: apply the written-design check *after 12cn*
- [ ] 12cp **[Opus high]** IB C waves room: IB levels: build, tests and Word files *after 12co and 12ck*
- [ ] 12cq **[Opus high]** IB C waves room: IB levels: integrity check, fresh chat *after 12cp*
- [ ] 12cr **[Opus high]** IB C waves room: IB levels: apply the integrity check *after 12cq*
- [ ] 12ct **[Opus high]** IB C waves room: Y10 level: build, tests and Word files *after 12cr*
- [ ] 12cu **[Opus high]** IB C waves room: Y10 level: integrity check, fresh chat *after 12ct*
- [ ] 12cv **[Opus high]** IB C waves room: Y10 level: apply the integrity check *after 12cu*

**Castle crossbow murder** (IAL Unit 1 and IB A.1, projectile motion; Alex, 27 Dec 2026; the plan is at the top of its section in `TODO.md`)

- [x] 12by **[Fable high]** Castle crossbow murder: one-page design for Alex's sign-off. (done, Group tasks, 28 Dec 2026: "The Thornmere Bolt", Master Map v1 (design) in the Project and on the PC, signed off by Alex, 28 Dec 2026: all 9 decisions as recommended; 12bz is next)
- [ ] 12bz **[Fable high]** ★ Castle crossbow murder: design logic check *after 12by*
- [ ] 12ca **[Opus medium + Fable high]** Castle crossbow murder: pictures: ChatGPT scenes and portraits through Chrome, then ★ Fable only for exact-position SVG diagrams, if any *after 12bz*
- [ ] 12cb **[Fable high]** Castle crossbow murder: write *after 12bz* (Opus high from 10 Jan 2027)
- [ ] 12cc **[Fable high / Opus high]** Castle crossbow murder: written-design check, a session that wrote none of it (★ Fable high if by 9 Jan 2027, otherwise Opus high, fresh chat) *after 12cb*
- [ ] 12cd **[Opus high]** Castle crossbow murder: apply the written-design check *after 12cc*
- [ ] 12ce **[Opus high]** Castle crossbow murder: build, tests and Word files *after 12cd and 12ca*
- [ ] 12cf **[Opus high]** Castle crossbow murder: integrity check, fresh chat *after 12ce*
- [ ] 12cg **[Opus high]** Castle crossbow murder: apply the integrity check *after 12cf*

## Odds lane (personal account, home PC linked)

**PAUSED until Alex says to carry on (22 Dec 2026; this replaces the 07:50 UTC restart). Finish the job that is running, then claim nothing: see "Pausing" above.**

- [x] 19b **[Opus medium]** Sweep the "left for later" notes in ticked items: tick what is built, queue what is needed, decisions list for Alex (done, Odds, 22 Dec 2026: nearly all was already built; no new build job needed)
- [x] 19f **[Alex]** Three decisions left from finished jobs (answered 22 Dec 2026: no IB workouts for topics not taught, 6s out of the School lane, yes to the Stars graph question, now 19g in the School lane)
- [x] 11i **[Opus medium]** Student notes skill: IB SL/HL notes (already done: IB part 16 Dec 2026, KS3 part 20 Dec 2026, ticked in `TODO.md`; stale line closed by the Odds runner, 22 Dec 2026)

## Home lane (personal account; what is left after the run lanes were split off, 22 Dec 2026)

**PAUSED until Alex says to carry on (22 Dec 2026; this replaces the 07:50 UTC restart). Finish the job that is running, then claim nothing: see "Pausing" above.**

- [x] 15ar **[Opus medium]** Tick as not needed: all 39 CS lessons are in the folder, so cards cover every unit
- [x] 15b **[Opus medium]** D5 Smart materials, rebuild (done, Home, 16 Dec 2026)
- [x] 15c **[Opus medium]** B2 Variety of organisms and Photosynthesis, fixes (done, Home, 16 Dec 2026)
- [x] 15d **[Opus medium]** B5 Respiration and gas exchange, fixes (done, Home, 16 Dec 2026)
- [x] 15e **[Opus medium]** B6 Transport and excretion, fixes (done, Home, 16 Dec 2026)
- [x] 15f **[Opus medium]** B7 Co-ordination and response, fixes (done, Home, 16 Dec 2026)
- [x] 15g **[Opus medium]** B8 Reproduction, fixes (done, Home, 16 Dec 2026)
- [x] 15h **[Opus medium]** B9 Inheritance and evolution, fixes (done, Home, 16 Dec 2026)
- [x] 15i **[Opus medium]** B10 Ecology, fixes (done, Home, 16 Dec 2026)
- [x] 15j **[Opus medium]** B11 Biological resources, fixes (done, Home, 16 Dec 2026)
**Lesson resources run at home (Alex, 17 Dec 2026):** lesson decks, student notes and question packs are Home or PC jobs, never School. No deck job is in this lane (Alex, 22 Dec 2026): stage 1 scans are the Decks lane, one at a time, and every fix, stage 2, notes and close-off is in the Alex lane, in his order.
- [x] 15k **[Opus medium]** C3 Formulae, equations and moles, fixes (done, Home, 20 Dec 2026)
- [x] 15l **[Opus medium]** C4 Bonding, fixes (done, Home, 20 Dec 2026: Alex agreed all 5 decisions; cards 4, 7 and 8 changed; restyles and Word file are now 15as)
- [x] 15m **[Opus medium]** C5 Air and reactivity series, fixes (done, Home, 20 Dec 2026: Alex agreed all 7; 5 cuts applied, Draft v3; restyles and Word file are now 15as)
- [x] 15n **[Opus medium]** C6 Acids, salts and tests, fixes (done, Home, 20 Dec 2026: Alex agreed all 4 cuts and kept flags 1–7; cards 2, 6, 10, 11 changed; restyles and Word file are now 15as)
- [x] 15t **[Opus medium]** CS4, fixes (session check, flags 1–7 + 6 ChatGPT points) then step 2 (done, PC, 20 Dec 2026: no errors; Alex agreed both cuts, cards 4 and 6 changed, Draft v2; restyles and Word file are now 15as)
- [x] 15x **[Opus medium]** CS5, fixes (session check, flags 1–10) then step 2 (done, PC, 20 Dec 2026: no errors; Alex agreed all 4 fixes, cards 3 and 6 Draft v2; restyles and Word file are now 15as)
- [x] 15u **[Opus medium]** D6a Making processes 1, fixes (found done 20 Dec 2026: finished 6 Dec, flags kept by Alex, ChatGPT check run; restyles and Word file are now 15as)
- [x] 19d **[Sonnet medium]** Two practical page faults the repaired checker found (3.19 plot points, half-life option length) (done, PC, 20 Dec 2026)
- [x] 15au **[Opus medium]** Ced cards: decisions list for Alex from the 7 R2 Duet check reports (done, PC, 16 Dec 2026: Alex answered, decisions recorded in the 7 reports; apply job 15av)
- [x] 15v **[Opus high]** C7 Energetics, rates and reversible reactions (done, Home with PC, 21 Dec 2026: 1 Build, 11 cards, Draft v1; 1b is 15bw, apply + step 2 is 15bx, both PC lane)
- [x] 15w **[Opus high]** C8 Organic chemistry (done, PC, 21 Dec 2026: 1 Build, split into C8a (11 cards) and C8b (7 cards), Draft v1; 1b is 15by and 15ca, apply + step 2 is 15bz and 15cb, all PC lane)
- [x] 15y **[Opus high]** CS6 (done, PC, 20 Dec 2026: 1 Build, 7 cards, Draft v1; 1b is now 15aw)
- [x] 15aq **[Opus medium]** English Language: decide the spec (R1 done) (decided by Alex, 20 Dec 2026: 4EA1)
- [x] 18c **[Opus high]** Site review IGCSE/KS3 step 3 (done, Duet, 16 Dec 2026)
- [x] 18d **[Opus high]** Site review IGCSE/KS3 step 4 (done, Duet, 16 Dec 2026)
- [x] 18e **[Opus high]** Site review IGCSE/KS3 step 5 (done, Duet, 16 Dec 2026)
- [x] 18f **[Opus high]** Site review IGCSE/KS3 step 6 (done: decisions list Duet 17 Dec 2026, Sheet personal account 20 Dec 2026)
  - Alex answered the 34 decisions (18 Dec 2026; recorded on the 18f line in `TODO.md`): all as recommended except 6 (keep free electrons), 32 (later, as 10h), 33 (no equation practice) and 34 (only markable kinds: questions, ordering, cloze).
- [x] 18i **[Opus high]** Site review IB/IAL step 3 (done, Duet, 17 Dec 2026)
- [x] 18j **[Opus high]** Site review IB/IAL step 4 (done, Duet, 17 Dec 2026)
- [x] 18k **[Opus high]** Site review IB/IAL step 5 (done, School, 18 Dec 2026)
- [x] 18l **[Opus high]** Site review IB/IAL step 6 (done, PC, 20 Dec 2026: the Sheet and the findings list)
  - For Alex: answer the 18 decisions in `18l step 6 - findings list.md` (Site review folder), recommendation first; reply with the numbers to do differently and the rest go ahead as recommended. Real choices: 2 (IB/IAL workout size: 20 to 45 min, 9 tabs, split radioactive-decay), 8 (frame radiation-in-fields; new IAL Unit 4 workouts item), 9 (cut the Bridge Game from resonance-practical), 14 (max/min lines: cut the Data Skills tab), 16 (Graphs at IAL/IB: untick Plot and Spot an Anomaly). Decision 17 answered (20 Dec 2026): the Part 1 fixes for groups 2 to 8 are all OK as written. Alex answered the rest on 20 Dec 2026 (recorded in the findings list, "Answers to Part 2"): 1, 9 to 13, 15 as recommended; 2 IB/IAL workouts 20 to 40 min and up to 9 tabs, never remove equations from a Calculations tab, count it as 3 cards (about 4.5 min) in the time estimate, so nothing is split or trimmed, and radioactive-decay keeps its 10 tabs; 3 becomes SI base-units items, 4 dropped (new papers checked; Alex confirmed); 5 no; 8 no (no Unit 2 or 4 workouts, no radiation-in-fields frame; practicals fine); 16 yes; 18 yes if radioactive-decay stays within 40 min. Then 6: yes, swap one Which expression? MCQ into each of the 7 workouts; 7/14: merge data-skills and uncertainties into one Practical Paper trainer, now TODO 10i. All 18 answered; R-site acts on them.
- [x] 12d **[Opus high]** Live teacher progress screen for the group tasks (done, 21 Dec 2026: live and checked on the site; the trial lesson is 12aq, Alex)

**Ced's earliest card sets** (the deck refresh jobs that were here are in the Alex lane: Alex, 22 Dec 2026):

- [x] R-cards **[Opus high]** (folded into the Card restyles lane, Alex 23 Dec 2026: the 11 jobs marked "refresh first") (`TODO.md` 15ee) Ced's earliest card sets (Biology Cells and Transport and Human Nutrition, Chemistry Principles, D&T Polymers, Timbers, Metals and Composites, History x4; physics sets go to Alex)
- [x] 11l **[Sonnet medium]** House style: four stale lines (skills audit B18), in the Lesson Resources project (done, Lesson Resources project, 20 Dec 2026)
- [x] 9al **[Fable high]** Upthrust and Stokes’ Law animation: the picture and Explore (nice to have: Unit 1 taught) (done, Home, 20 Dec 2026: `animations/upthrust.html` is live as a Draft; Alex’s points are in its row of `tools/REVIEW.md`)
- [x] 9an **[Fable high]** Materials: Stretching to Breaking animation: the picture and Explore (nice to have: Unit 1 taught) (done, PC, 20 Dec 2026; to check: its row in `tools/REVIEW.md`)

## Duet lane (closed, Alex 22 Dec 2026)

Its open jobs moved to the CS cards and Card checks lanes. The note below is kept for the record.

**Running Duet jobs in parallel (Alex, 20 Dec 2026).** Up to 3 Duet jobs at once; the claim step stops two taking the same job. They share Alex's usage limits, so more than 3 mostly means hitting the limit sooner. Duet has no PC: it reads the synced Claude folder on the school Drive (10 MB per file) and saves only new files there. So only card jobs whose sources are all under 10 MB are in this lane; C7, C8, D6b to D12 and the Maths plan stay in the Home lane, as the Chemistry guide (93 MB), DT textbook (81 MB) and CGP Maths guide (211 MB) are too big. Index rows, renames, Word builds and anything that overwrites a file go into the set's next open item (or a new PC-lane item), never only into the hand-off. Every set gets the stage 1 ChatGPT check (advice only, skill section 6b) after its 1 Build and before its 1b check (Alex, 21 Dec 2026: it is always run). Duet has no Chrome, so a Duet build adds a PC-lane job for that ChatGPT check (Claude in Chrome, `ced-cards-chatgpt-helper`) and marks the set's 1b check *after* it.

- [x] R1 (done, Duet, 15 Dec 2026; Alex ran the .bat 16 Dec 2026: 59 files in `Ced\English`) Fetch Ced's missing resources into his card folder on Drive: the English Language specs (4EA1 and 4EB1, plus anything in his school files showing which he takes), the English Literature 4ET1 spec, the Maths 4MA1 spec, and the three most recent past papers with mark schemes for each. Official Pearson pages only. Save as new files; list what couldn't be found.
  - Done: Alex ran "Get Ced English specs and papers.bat" (now in Ced's card folder on Drive; read me beside it) on the home PC: it downloads the 4EA1, 4ET1 and 4EB1 specs and 59 public papers and mark schemes (Nov 2025, June 2025, Nov 2024, plus June 2024 R papers) into an English folder. Alex confirmed 15 Dec 2026 that Ced takes 4EA1 (R papers), so the 4EB1 files are not needed. Not found: June 2026 papers (centre login only). Maths 4MA1 spec and papers were already there.
- [x] R2 (done, Duet, 15 Dec 2026) Independent fact check of each finished non-physics card set (repeat this job until none are left): take the oldest finished set with no check report, check every fact against the spec and mark schemes, and save "<set> - Duet check.md" beside it.
  - Done for the 7 sets under 10 MB, each with a "Duet check" report beside it on Drive: Biology 2b Molecules and Enzymes; DT Polymers, Metals, Composites, Smart materials; CS1; CS2. The other 9 are over the Drive connector's 10 MB limit; Alex chose 15 Dec 2026 to check them on the home PC: PC lane job R2b.
- [x] R3 (dropped, Alex 22 Dec 2026: lane runners replace it, and "To review:" and "For Alex:" lines show on the to-do page) Dispatcher (once a day): start Home lane jobs so 2 or 3 are running, gather every "For Alex:" line, and send Alex one short summary.
- [x] 15aw **[Opus medium]** CS6, 1b (done, Duet, 20 Dec 2026: no fact errors, 10 decisions; Alex answered all as recommended 21 Dec)
- [x] 15z **[Opus high]** CS7 (done, Duet, 20 Dec 2026: 8 cards, Draft v1, drafts on Drive; 1b is 15bt)

## PC lane (personal account, home PC on; what is left after the run lanes were split off, 22 Dec 2026)

**PAUSED until Alex says to carry on (22 Dec 2026; this replaces the 07:50 UTC restart). Finish the job that is running, then claim nothing: see "Pausing" above.**

- [x] 14f **[Opus high]** IAL index batch H1-C (done, PC, 15 Dec 2026)

*Ced's cards: apply your decisions to Final sets, ready now (your answers recorded 16 Dec; Chrome, counts toward the 2)*
- [x] 15bl **[Opus medium]** Apply R2b decisions: History (done, PC, 21 Dec 2026: 7 fronts and 1 back question changed in 4 sets, G2.06 flags and globe redrawn, 4 Word files rebuilt)
- [x] 15bm **[Opus medium]** Apply R2b decisions: Chemistry (done, PC, 21 Dec 2026: 2 fronts remade in ChatGPT, 1 back question changed, 2 Word files rebuilt)
- [x] 15bn **[Opus medium]** Apply R2b decisions: Biology 1, Human Nutrition (done, PC, 21 Dec 2026: 4 fronts remade, 2 card backs changed, 2 Word files rebuilt)
- [x] 15bo **[Opus medium]** Apply R2b decisions: DT Timbers and Boards (done, PC, 21 Dec 2026: 3 fronts remade in ChatGPT with the quarter-sawn log redrawn, Word file rebuilt, index still Final)
- [x] 15bp **[Opus medium]** Apply R2 decisions: Biology 2b Molecules and Enzymes (done, PC, 21 Dec 2026: 2 fronts remade in ChatGPT, 1 back pointer changed, Word file rebuilt, index still Final)
- [x] 15bq **[Opus medium]** Apply R2 decisions: DT Polymers, Metals, Composites, Smart materials (done, PC, 21 Dec 2026: 12 fronts remade in ChatGPT, 4 backs changed, 4 Word files rebuilt, index still Final)
- [x] 15br **[Opus medium]** Apply R2 decisions: CS1, CS2 (done, PC, 21 Dec 2026: 3 fronts and 1 back question changed, 2 Word files rebuilt, index still Final)

*Ced's cards: done*
- [x] 15s **[Opus medium]** CS3 step 2: restyles, proofread, Word file (Duet check and Alex's 7 decisions applied, Home, 20 Dec 2026; needs Claude in Chrome for ChatGPT) (done, Home, 20 Dec 2026; ticked 21 Dec)
- [x] 15as **[Opus medium]** Ced cards step 2 Rebuild (done for B2, PC, 20 Dec 2026; split into 15ax to 15bk, one set each)
- [x] 15at **[Opus medium]** Apply Alex's R2b decisions (split 20 Dec 2026 into 15bl, 15bm, 15bn, 15bo)
- [x] 15av **[Opus medium]** Apply Alex's R2 decisions (split 20 Dec 2026 into 15bp, 15bq, 15br)
- [x] 15bs **[Opus medium]** CS6 (done, PC, 21 Dec 2026: decisions applied, step 2 Rebuild, Word file, index Final)
- [x] 15be **[Opus medium]** C3 (done, PC, 21 Dec 2026: step 2 Rebuild, 9 restyles, Word file, index Final)
- [x] 15bw **[Opus medium]** C7, 1b (done, PC, 21 Dec 2026: no fact errors; Alex approved all 3 changes and flags 1–7; applied in 15bx)
- [x] 15bf **[Opus medium]** C4 Ionic and covalent bonding (done, PC, 21 Dec 2026: 11 restyles, Word file, index Final)
- [x] 15bg **[Opus medium]** C5 Air and the reactivity series (done, PC, 21 Dec 2026: 11 restyles, Word file, index Final)
- [x] 15bh **[Opus medium]** C6 Acids, salts and chemical tests (done, PC, 21 Dec 2026: 11 restyles, Word file, index Final)
- [x] 15bi **[Opus medium]** CS4 Data structures and strings (done, PC, 21 Dec 2026: 6 restyles, Word file, index Final)
- [x] 15bj **[Opus medium]** CS5 Subroutines, robust programming and testing (done, PC, 21 Dec 2026: 7 restyles, Word file, index Final)
- [x] 15bx **[Opus medium]** C7 Energetics, rates and reversible reactions (done, PC, 21 Dec 2026: ChatGPT check, 11 restyles, Word file, index Final)
- [x] 15bu **[Opus medium]** CS7 index rows (done, PC, 21 Dec 2026: 8 Draft v1 rows added, check doc copied into the Cedric project)
- [x] R2b **[Opus high]** (done, PC, 16 Dec 2026: 9 "Duet check" reports saved beside the sets; 10 errors, 30 to confirm) Fact check of the 9 finished Ced card sets too big for the Drive connector (R2 checked the other 7 in Duet). Oldest first, in `D:\Claude\Ced\<Subject>\`: History Recovery; Chemistry 1c 1d 2a 2b Atoms Periodic Table and Groups; History Weimar Republic 1918-23; History Rise of Hitler 1919-33; History Nazi Germany 1933-39; Biology 1 Cells and Transport; Biology Human Nutrition; Chemistry 1a 1b Principles of Chemistry; DT Timbers and Boards (each the "... Revision Cards.docx" Word file). For each: read the fronts (images in word/media) and the backs, check every fact, spec wording, card ID and back question against the sources, and save a NEW file "<Word file name without .docx> - Duet check.md" beside the set, laid out like the 7 R2 reports already there (e.g. "Biology 2b Molecules and Enzymes Revision Cards - Duet check.md": Summary, Errors to fix, To confirm, Card by card, Could not check). Sources: Biology and Chemistry spec checklists and revision guides (scanned; render pages) in the subject folder, mark schemes in each subject's past-paper folders (Biology 4BI1 1B; Chemistry 4CH1 1C, Double Award); History `int-gcse-history-specification.pdf`, the textbook `German Dictator (2).pdf` (dates and figures must match it) and the 4HI1 Paper 1 mark schemes in History\Resources; DT the CIE spec and cut-down spec, `CIE IGCSE Textbook - Section 3 Resistant Materials.pdf`, the school slides and the 0445 mark schemes in DT\Resources. Never edit, rename or delete a card set or any other file; new report files only. The `ced-revision-cards` skill has the check rules (section 5).

*Other PC jobs*
- [x] 6af **[Opus high]** 6 Mark Linkage Questions from the 9PH0/01 papers (done, School, 17 Dec 2026: 11 questions added)
- [x] 19a **[Opus medium]** Browser and mark-scheme checks left by finished jobs (9p, 6j, 4q, 5f, 6a) (done, PC, 20 Dec 2026: two pages fixed, nothing for Alex)
- [x] 13h **[Opus high]** Rebuild the E1 & E2 Topic Test HL (topic-test skill). Needs Alex's new Pack Builder order: paste it with "PC: next job" (done, 22 Dec 2026: `E1 & E2 Topic Test HL v2`)
- [x] Swap **[Opus high]** (`TODO.md` 15ef) in any new index or Revision Card Index file a cloud job saved (closed as not needed, Alex, 27 Dec 2026: no new copies waiting)
- [x] 21n **[Opus medium]** Battleships: no more pasting. clasp was refused at the school sign-in; the loader (the script reads the game from Drive) was built 22 Dec 2026 and passed its first run on Google (done, Alex ran testLoader, 22 Dec 2026: "Loader OK."; 21c and 21d are next, both Alex's)
- [x] 21m **[Fable high]** Territory game: the design only (done, PC, 27 Dec 2026: Alex chose option 1 for all four decisions; the design to build is `Territory - Design v2.md`)
- [ ] 21p **[Opus high]** Classroom games skill, made from the 21l engine *after 21l* (split out of 21l, Alex 27 Dec 2026)
- [x] 21o **[Opus high]** Battleships pictures from ChatGPT: front page, sea background, and won, lost and draw screens (done, PC, 28 Dec 2026: painted set, live as 1.15; also in games engine 1.1)
- [x] 11j **[Opus medium]** Equipment slides: the first model slide (done, 20 Dec 2026: Equipment Orders table, 5.3 Oscillations slides 2–3)
- [x] 16h **[Opus high]** MCQ app admin panel: Reports tab for all courses, count badge, Fixed button (Alex pastes and deploys) (done, PC, 20 Dec 2026: v12.3 written, not yet deployed)

## Skills audit lane (personal account, Skills Audit project, home PC on)

One chat per group, in this order. To run one, open a new chat in the claude.ai **Skills Audit** project on the model shown and say "start": the project's instructions make the chat read `Audit checklist.md` and `Findings.md` in `D:\Claude\Skills-audit` and name its group first. These chats can't push to the repo, so whoever ticks a group (Alex, or any session with the repo attached) marks it `[x]` here and in `TODO.md`. 20k waits for all the others.

- [x] 20a **[Fable high]** Group H: PC workflow and housekeeping (done, 16 Dec 2026)
- [x] 20b **[Fable high]** Group A: Deck review and formatting (done, 16 Dec 2026)
  - Done 16 Dec 2026 as 11k (merge into House style, in the Lesson Resources project).
- [x] 20c **[Fable high]** Group B: Questions to slides and packs (done, 16 Dec 2026)
- [x] 20d **[Fable high]** Group C: Pages and apps (done, 16 Dec 2026)
  - Done 20 Dec 2026: cards and .skill files saved (live skills match their zips). Question 7 checked: the seven almost-white photo files in the 10D, 10Z and 9U folders are "no photo" placeholders (Alex, 20 Dec 2026).
- [x] 20e **[Opus high]** Group D: Group tasks and games (done 16 Dec 2026)
- [x] 20f **[Opus high]** Group E: Question indexes and usage (done, 16 Dec 2026)
  - Done 20 Dec 2026: every card saved, E17 included (live skills match their zips).
- [x] 20g **[Opus high]** Group F: Tests and mock exams (done, 16 Dec 2026)
  - Done 20 Dec 2026: all eight cards saved (live skills match their zips).
- [x] 20h **[Opus high]** Group G: Marking, IA and reports (done, 16 Dec 2026)
  - Done 20 Dec 2026: all nine cards and `physics-exam-marking.skill` saved (live skills match their zips).
- [x] 20i **[Opus high]** Group I: Cedric's revision cards (done, 16 Dec 2026)
  - Done 20 Dec 2026: all four cards saved (live skills match their zips).
- [x] 20j **[Opus high]** Group J: Media (Jellyfin) (done, 17 Dec 2026)
  - Done 20 Dec 2026: all four cards saved; the four zips refreshed from the live skills, which had later edition-tag and episode-naming changes (old zips backed up).
- [x] 20m **[Opus medium]** Media follow-up: database notes copy and leftover tidy, in the media project (done, 17 Dec 2026)
- [x] 20l **[Sonnet low]** Index state docs after 20f: two short chats, one in the IB and one in the IAL Spec Analysis project; the text to paste is in `TODO.md` 20l
- [x] 20k **[Fable high]** Group K: Cross-group review and held fixes (done, 17 Dec 2026; the rewrites are 20n to 20q)
- [x] 20n **[Fable high]** Follow-on: rewrite mcq-exam-to-slides, retire structured-questions-pack (done, 17 Dec 2026)
- [x] 20o **[Opus high]** Follow-on: one marking skill (done, 17 Dec 2026)
  - Done 20 Dec 2026: exam-script-transcription deleted from the account.
- [x] 20p **[Fable high]** Follow-on: deck fix mechanics into lesson-deck-formatting (done, 17 Dec 2026)
- [x] 20q **[Fable high]** Follow-on: the three site skills, repo attached (done, PC, 17 Dec 2026)
- [x] 20r **[Opus medium]** Follow-on: jellyfin-match-check database notes reference (unblocked: `Media DB notes.md` saved 17 Dec 2026) (done, PC, 17 Dec 2026)
- [x] 20s **[Opus medium]** Follow-on: MCQ Practice app notes file (no skill) (done, PC, 17 Dec 2026)
- [x] 20t **[Opus medium]** Follow-on: audit the two school-only skills *when they are in Claude/Skills* (done, 18 Dec 2026)
  - Done 20 Dec 2026: both cards here and both school cards saved.
- [x] 20v **[Opus high]** Follow-on: the deck skills against the merged House style, line by line (done, PC, 17 Dec 2026)
- [x] 20u **[Sonnet medium]** Clean-up: old backups and `_to_delete` folders, from a list Alex approves (20n to 20q done) (done, PC, 17 Dec 2026)

## Alex lane (one deck at a time, IG then IAL then IB within a topic)

Finish each deck's stage 2, notes and close-off before opening the next.

1. Nuclear: 2u Unit 7 student notes, then 2k E3 SL and HL notes, then 2l E4
2. Close-off: 2w 8L
3. Astrophysics: 2v Unit 8, then 2q 5.4b, then 2m E5
4. Energy: Unit 4 Lessons 10 to 12
5. Waves: 2s Unit 3, then 2g C2, 2h C3, 2i C4, 2j C5
6. Fields: 2p 5.4a
7. Electricity: 2r Unit 2
8. Relativity: 2n A5
9. *Not before the end of January 2027* (Alex, 21 Dec 2026): 2f C1 SHM close-off, whatever else is left above

**Refresh of decks you have already taught** (moved from the Home lane, Alex 22 Dec 2026; no session starts one until Alex asks for it by name). After the list above, in whatever order Alex chooses. Each waits for its scan in the Decks lane and his choices on the review page; then the fixes he chose with deck-review-whole-deck, then lesson-student-notes and question-pack, only where the deck falls short of today's standard.

- [ ] R-thermal **[Opus high]** (`TODO.md` 2z) Unit 5 Solids, Liquids and Gases (IG), then IAL Thermodynamics, then IB B.5 *after R-thermal-a, -b and -c (Decks lane) and Alex's choices on each review page:* the fixes he chooses, then the notes and the pack
- [ ] R-nuclear **[Opus high]** (`TODO.md` 2aa) Unit 7 Lessons 1 to 5 (IG), then IAL Nuclear Decay *after R-nuclear-a and -b (Decks lane) and Alex's choices on each review page:* the fixes he chooses, then the notes and the pack
- [ ] R-magnetism **[Opus high]** (`TODO.md` 2ab) Unit 6 (IG) *after R-magnetism-a (Decks lane) and Alex's choices on each review page:* the fixes he chooses, then the notes and the pack
- [ ] R-oscillations **[Opus high]** (`TODO.md` 2ac) 5.3 Oscillations (IAL) *after R-oscillations-a (Decks lane) and Alex's choices on each review page:* the fixes he chooses, then the notes and the pack
- [x] R-quantum **[Opus high]** (`TODO.md` 2ad) IB E.1 and E.2: the fixes Alex chose, then the notes and the pack (done, 25 Dec 2026: E.2 on 24 Dec, E.1 on 25 Dec, with stage 2 of the E.1 deck, its notes and new HL and SL packs)
- [x] 2x **[Opus medium]** E2 Quantum housekeeping (done, 24 Dec 2026: Alex says E2 is done; working files moved to `Checking\Claude outputs\E2 Quantum`)
- [ ] R-forces **[Opus high]** (`TODO.md` 2ae) Unit 1 Forces (IG), last *after R-forces-a and -b (Decks lane) and Alex's choices on each review page:* the fixes he chooses, then the notes and the pack

**Ced's English cards** (Maths came back on 23 Dec 2026: its plan is done and its jobs are in the Card restyles lane; the rest of this note is about English only) (taken out of the card lanes: Alex, 22 Dec 2026: we don't have the information to plan them). On hold. No lane runs these, and no job adds an English card job to a run lane. A session starts one only when Alex asks for it by name and has given it the information. Any plan already written (15ap, or anything from the 15ao session stopped on 22 Dec 2026) is not agreed and is not to be built from. **Parked (Alex, 23 Dec 2026): see "Parked" at the end of this file.**


Also yours: 16n (MCQ app: the two settings for KS4 Territory, 5 minutes, after 21s; part 3 of `Setup steps v12.5.txt`), 2o (5.3 Oscillations: O84, O30 and the four SHM videos in PowerPoint), 21g (open the Battleships teacher screen once so 1.17 adds the 70 new multiple choice questions, and read them, then Question stats after a few lessons; the Battleships setup and tests, 21a to 21f, are done), and signing off the Territory design (21m), 21s (switch the games engine on: 10 minutes, steps in the engine's README; then play the trials of Battleships and Territory); 12aq (trial the live progress screen in a lesson, after 12o); 12a (retire the Reactor Meltdown Forms once 12c has been played through); the group-task play-throughs 12o (Tea Room Cold Case, January), 12r, 12x, 12ad, 12ak and 12bx, each after its integrity check has been applied.

- [ ] 15ed **[Opus medium]** Your check of the finished P6 to P9 physics cards, as a test of the build process *after 15dz, 15ea, 15eb and 15ec*

Fillers while a batch is processing: 15ed (your check of the finished P6 to P9 cards, once they are ready), a page from `tools/REVIEW.md`, the 18f and 18l findings, and any `[?]` "For Alex:" line above.

## Parked (Alex, 23 Dec 2026)

No lane claims these, whatever a note elsewhere in this file says. The full list, with when each comes back, is "Parked" in `TODO.md`; these are the ones that were in a lane.

- [p] 12ap **[Opus high]** Progress screen for teachers outside school: direct connection, quick test first (nice to have, very low priority: always the last job in this lane) *after 12aq* (back when the lesson trial of the progress screen (12aq) is done and you still want it)
- [p] 11h **[Opus medium]** Revision spider diagram skill *when the next spider diagram is made* (back when the next revision spider diagram is made)
- [p] 15dm **[Opus high]** EL1 Answering the Modern Prose essay, first build (5 cards; English Literature Card Plan.md) (back when you give the information to plan the English cards)
- [p] 15dn **[Opus high]** EL2 to EL5 *Klara and the Sun*: plot, characters, themes, context and essay plans (English Literature Card Plan.md) (back when you save the two Pearson PDFs and ask for it by name)
  - For Alex: save two Pearson PDFs (the knowledge organiser and the sample assessment materials; addresses in 15dn in TODO.md) in `Ced\English\English Literature 4ET1\Klara and the Sun\`; that is enough to start all four sets. To finish EL3 and EL4, add from Ced's copy a photo of the copyright page and about 30 short quotations with page numbers and speakers. School notes too, if there are any.
