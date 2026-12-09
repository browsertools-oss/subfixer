# Foreman report 12-09-2026

**Runs.** The last six daily runs all finished green (1 to 33 min). The 12-08 evening run (1m31s) was idle by design: no code changed, only ops/log.md and ops/next.md. Nothing shipped in the last 26 hours except log updates and the daily metrics row. No qa issues are open.

**Checked in the code.** Rows 4 and 5 hold: the Jellyfin heading "In sync in VLC, out of sync in Jellyfin" is at src/pages/guides/jellyfin-subtitles-fix/index.astro:44, the Final Cut FAQs are at src/site.ts:593 and :891, and commits 1abbff5, f632b1a and ecb74e3 exist.

**Plan changes.** None. Row 6 already says to log one line and stop if the owner's list is missing, and no worker mistake repeated, so no new guardrail.

**Needs the boss:** nothing. The only blockers are the owner items: the not-indexed list (hq issue 7, no comments seen in the workers' logs) and decision issue 58 on the visitor meter (no reply). Rows 6 and 7 will stop idle until the list arrives.
