# Tests for the live progress screen (TODO 12d)

`gas_stub.js` runs `../Code.gs` unchanged against an in-memory Sheet, as an HTTP server on port 8787 that behaves like the deployed web app (plus `/__age?min=N` and `/__dump` for the test). `test_progress.py` drives the real teacher page and room page in Chromium against it (Playwright, about 2 minutes: it waits for the heartbeat and the 10 s refresh).

```
node gas_stub.js &                      # prints KEY=...
rm -rf /tmp/site && mkdir /tmp/site && cp -r ../.. /tmp/site/escape-rooms && rm -rf /tmp/site/escape-rooms/progress
echo "window.PW_PROGRESS_URL='http://localhost:8787/exec';" > /tmp/site/escape-rooms/progress-config.js
(cd /tmp/site && python3 -m http.server 8123 &)
TEACHER_KEY=<the key> python3 test_progress.py
```
Run it on a copy, never with the real script URL in the config. Covers: wrong teacher key, new lesson and link, events start/wrong/ok/next, no student name or answer in any report, team names escaped, two groups, pips, offline, quiet (heartbeat keeps a group online while its "moved" time is old), no lesson link = nothing sent, ended lesson takes no reports, room plays with the script blocked.
