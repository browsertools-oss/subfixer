# Foreman report 12-11-2026

**Runs.** The last six daily runs all finished green (1 to 34 min); the two since yesterday took about 3 minutes each. Row 8 (1b398d2: five timing FAQs plus the one-hour drift test) and row 9 (bbdef98: five FAQs on microdvd-sub-to-srt, smi-to-srt, xml-to-srt, stl-to-srt, txt-to-srt) are really in src/site.ts; the FAQ count is now 184. Metrics now show 160 visitors for 12-09; the 12-10 row has an empty visitors cell.

**Checked.** The drift number is right: 25/23.976 gives 2.56 s a minute, and 1:00:00 maps to 1:02:33.750 (test passes per the log).

**Plan changes.** Open qa issue 67 (the 23.976 vs 25 fps guide says 2.46 s a minute, the new FAQ says 2.6, the math says 2.56). I put the one-word fix at the top of row 10 with an exact file, line and check. I left issue 67 open until the fix is in the code. No rows un-DONE and no new guardrail needed.

**Needs the boss:** nothing.
