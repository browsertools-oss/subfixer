# Foreman report 12-03-2026

**Yesterday's runs:** The 12-02 evening run (02:17 UTC) finished in 47 min. The four runs before it (12-01 and 12-02) failed at the time cap, about an hour each, after whole-file Reads of the old plan. The new plan is under 10 KB and the guardrail against whole-file Reads is in place. Today's 14:17 UTC run has not started.

**Shipped (checked):** README, the row 6 to 11 commits and the other logged hashes exist. A fresh `npm run build` gives 89 pages and `Thin pages: 14 of 89`, as logged. The home page has the "Most asked fixes" list. The raw link bug is real: `&lt;a href` still appears once on /sync-subtitles/, so row 1 matters.

**Plan changes:** Row 1 now starts with qa 49 (the open qa issue), then S1. I noted that the _redirects point needs no change. Closed qa 45: answered earlier, and the claim is backed by test/ffmpeg.test.ts. Nothing was marked DONE, so no DONE marks were removed. No guardrail added; the repeated mistake (whole-file Reads) is already covered.

**Needs the boss:** Nothing. Note that the free-model credit was close to empty on 11-30. The 12-02 top-up should cover today's runs.
