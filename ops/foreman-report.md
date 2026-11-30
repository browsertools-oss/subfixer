# Foreman report: 11-30-2026

**Runs (last 24 hours):** daily-agent runs of 11-29 morning (48m) and 11-29 evening (8m) both finished successfully; the last six runs all succeeded. Shipped: browser end-to-end tests for add, remove, extract and SRT to VTT (f577067, 52cb40c) and the claims check on three MKV guides (1ddd7d7). Commits and the code are there; I spot-checked qa 39 and 36 fixes in the source.

**Checked, not as claimed:** row 10 is marked DONE but its /mkv-to-mp4/ save test is skipped unconditionally (test/browser.test.ts line 121), so "browser test saves an MP4" is not really hit. Row 2 and 3 are done a day early, so today's morning and evening runs land on row 4 onward. Row 4 is still gated: ops/growth-brief.md is dated 11-27, not 11-30 (the head of growth reports tonight).

**Plan changes:**
- Row 4 now starts with `qa` 42 (two FAQ wording fixes, a new "How is it tested?" FAQ, a more specific H2 on the iPhone/TV guide) and the `qa` 39 leftovers (table captions, parameter types), with exact files and checks.
- Backlog 4b: make the row 10 save test run, or log the measured time.
- Two guardrails: keep copy about tests narrow and true; an unconditional skip is not DONE.
- Closed `qa` 36 and 37 (fix in code, /mkv-to-mp4/ returns 200). `qa` 39 stays open (captions and types still missing), `qa` 42 open.

**Needs the boss:** nothing urgent. The plan runs dry again soon: rows 4, 9 (done) and 13 depend on the growth brief; if the brief arrives tonight the CEO's replan should put its items in. Otherwise workers fall to backlog 2 to 5.
