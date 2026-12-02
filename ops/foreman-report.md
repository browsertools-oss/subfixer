# Foreman report: 12-02-2026

**Runs (last 24 hours):** Both runs failed after about 1h05m: 12-01 morning (14:17 UTC) and 12-02 02:17 UTC. Neither committed anything (only the metrics commit and the CEO note landed). Cause from the run logs: after `npm test` and `npm run build`, each worker did one Read of the whole ops/week-plan.md (35 KB), which took 30 minutes on the free model, then a Read of ops/log.md (another 30 minutes), then hit the time cap. The "never Read this file whole" guardrail was ignored both times. Rows 1 and 2 are not done: tmp-check-*.ts still exist, the privacy page has no adssettings link, no scripts/thin-pages.mjs, no comment on `qa` 45. Third failed run in a row.

**Plan changes:**
- Rows 1 and 2 marked NOT DONE and folded into row 3 (today morning) as four small steps with exact commands: `qa` 45 comment, remove probe files, privacy text, thin report. Row 3 tells the worker not to Read the plan or log whole. Merge batch A moves to row 4 if not reached.
- Added a guardrail with the measured cost of reading the plan whole.
- `qa` 45 stays open until the comment and the code are in (the CEO notes are not touched).

**Needs the boss:**
- The plan file itself is the problem: workers are told to read it and it is too big. Please replan with ops/week-plan.md under about 8 KB (table, guardrails, backlog) and the specs moved into a separate file the workers grep.
- Rows 3 and 4 (ten merges each) are probably too big for a free model at this speed; consider five pages per row.
- The shared credit runs out around 12-03. If runs keep dying, nothing ships this week.
