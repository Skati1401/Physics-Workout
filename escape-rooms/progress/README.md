# Live teacher progress screen (TODO 12d)

Every escape room on the engine can report each group's progress to a Google Sheet, and `escape-rooms/teacher.html` shows every group at once.

**What is sent:** only when a student's page was opened with the teacher's `?lesson=CODE` link. Each report is a snapshot of that player: group name, player number, system, which questions are unlocked, wrong tries per question, which questions the teacher opened, start and finish times. Never the student's name, never an answer. A report goes out on start, each wrong try, each unlock, next question, finish, and a heartbeat every 30 s while the page is open. Reports are fire-and-forget: if the network or the script is blocked the room plays exactly as before and the next report carries the same facts.

**Safety:** the script accepts reports only for a lesson code that is open (codes are 5 random characters made on the teacher page); reading the Sheet through the script needs the teacher key. The Sheet itself stays private. The script URL in `progress-config.js` is not a secret.

## One-off setup (Alex, at school, school Google account)
1. Make a new Google Sheet called "Escape room progress".
2. Extensions > Apps Script. Delete the sample code and paste all of `Code.gs` (a copy is in `D:\Claude\Group Work\Progress screen\`). Save.
3. Choose the function `setup` and press Run. Allow the permissions. It makes the tabs Lessons, Live and Log and a teacher key (Execution log shows it; also Project Settings > Script properties > TEACHER_KEY).
4. Deploy > New deployment > type Web app > Execute as: Me, Who has access: Anyone > Deploy. Copy the web app URL (ends `/exec`).
5. Give the URL to a Claude session ("12d: the script URL is ...") to put in `escape-rooms/progress-config.js` and push; or edit that one line on GitHub. If the school's Google settings refuse "Anyone", tell Claude: the fallback is to deploy from the personal account.
6. If you edit `Code.gs` later: Deploy > Manage deployments > edit > New version (the URL stays the same).

## Each lesson
1. Open `escape-rooms/teacher.html` (on the projector or your own screen), or, on any room's welcome screen, open Teacher at the bottom, type that room's passphrase and press Teacher screen. The page opens without asking for the teacher key, because `PW_TEACHER_KEY` is set in `progress-config.js` (Alex's choice, 21 Dec 2026; the file is public). If it is empty, the page asks for the key once per browser.
2. New lesson: type the class and date, Start lesson. It gives a student link ending `?lesson=CODE`.
3. Give students that link (the code is remembered on their device for 6 hours; a different code replaces it).
4. Watch the table: groups needing help come first (red: no unlock for 5 minutes while the page is open, or the page went offline), then groups behind their target times (amber: "Behind: Question 2 was due by minute 21"). The minutes count from the group's own start, or from Start lesson if the game was begun before it, so start a new lesson on the day. A student whose teammate has finished the question gets 3 more minutes. Green number = unlocked, amber = opened by you, blue = working on. Wrong tries turn red at 6 or more.
5. End lesson when done. Clear groups removes the lesson's rows from the screen; the Log tab keeps the history. Delete old rows in the Sheet whenever you like.

New rooms: add a line to `ROOMS` in `teacher.html` (with `by`, the minute each question or stage is due, from the room's checkpoints), and add `<script src="../progress-config.js"></script>` before the engine in the room's page.
