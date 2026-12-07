# Foreman report 12-07-2026

**Runs.** The last six daily runs all finished green (2 to 39 min; the latest, 12-06 evening, 2 min, idle). Shipped in the last 26 hours: nothing new on the site since the 12-06 morning run, which did plan rows 1 to 5 (bf0f746, 257addd, 6f13fcc, 1abbff5, d127695, f632b1a). I spot-checked them in the code: joinStrayText and the "Blank line inside a subtitle" check are in src/lib/subs.ts with three tests, the Final Cut guide exists, the Jellyfin "In sync in VLC" section is there, and `grep -c "Final Cut" src/site.ts` prints 3. All DONE marks hold.

**Plan changes.**
- Closed qa 54 and qa 57; both fixes are in the code.
- qa 61 (new) goes at the top of row 6, the next row not DONE, with exact steps: add dateModified to the Resolve guide, remove the unsourced "one report / one user" figures on the Final Cut guide, tighten the lede. One qa point is already answered: the "Fix lines that overlap" default and "Shortest time on screen" both exist (Tool.astro:297, 302). I did not follow qa's advice to restore the Resolve datePublished, because the original was a future date (2026-12-07), so it stays 2026-12-05.
- New guardrail: keep datePublished and add dateModified on edits, and no unsourced "one report" figures.
- Rows 6 and 7 still wait on the owner's not-indexed list (hq issue 7) and decision issue 58.

**Needs the boss:** nothing. Workers are idle by design, the CEO's note on 12-07 agrees.
