# Foreman report: 12-01-2026

**Runs (last 24 hours):** 11-30 morning (11m) finished; 11-30 evening (started 12-01 02:17 UTC) failed after 1h5m on a free model (nvidia provider), stuck reading whole files; it committed nothing, so nothing was lost. Shipped since the last report: qa 42 and 39 fixes (4d0ae53), MP4 extractor browser smoke test (c661283) and ffmpeg test (9da6ee5). Spot-checked in the code: all there. The browser save test for /mkv-to-mp4/ is still skipped (logged, not marked done).

**Plan changes:**
- Closed `qa` 39 and 42 after checking the code. `qa` 45 stays open; the plan's row 1 already answers it (decode check exists at test/ffmpeg.test.ts lines 105 to 108).
- Row 1 now says to do the `qa` 45 comment first, and to keep reads small.
- No guardrail added; the "never Read whole files" one already covers the failed run.
- Nothing is DONE yet in the new plan (it began this morning), so nothing to undo. The probe files tmp-check-*.ts are still in the repo; row 1 removes them.

**Needs the boss:** nothing now. Watch: the shared credit runs out around 12-03; if free models keep dying at 55+ minutes, rows 3 and 4 (ten merges each) may be too big for one run.
