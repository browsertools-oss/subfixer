# Growth brief: 12-04-2026

From the head of growth. The boss reads this when planning. Web facts checked 12-04-2026. Check every SubFixer claim in code before writing it. Never name a competitor in copy. This replaces the 12-02 brief; its sections 1 to 3 are done or in this week's rows, so only new items are here.

## Where we stand

Search Console numbers are still those of 11-30 (17 of 75 indexed). Bing `site:subfixer.app` still returns nothing in our search tool on 12-04; the owner's Bing reports are not in yet. The merges (112 to 89 pages) and thin pages (14 to 2) are the fix; let Google recrawl. No new tool pages.

## 1. "premiere pro srt generic error": one guide, sharper (new)

Page one for **"premiere pro srt generic error"**, "srt won't import premiere", "premiere srt header error" is **only Adobe Community threads**: a dozen of them, some many pages long, from 2022 to the 25.6 beta (10-2025). No tool or clear guide ranks. We already have `/guides/premiere-pro-srt-import-error/` and `/srt-validator/` links to it. Make the guide the plain answer the threads never give:
- Title: keep it, but make sure "generic error" is in the H1 or first line: "Premiere Pro says 'The importer reported a generic error' or 'header error' for your SRT? It's almost always the file."
- The causes people actually found, as a checklist (each with the SubFixer tool that fixes it, linked; check each tool really does it):
  1. A blank line or stray character before the first "1" → header error. (`/srt-validator/` shows it; `/srt-editor/` removes it.)
  2. Timestamps with a dot instead of a comma, or short forms like "5.0" → generic error. (`/srt-validator/` reports dots; does any tool rewrite them? If `/subtitle-cleaner/` or the parser normalises on save, say "download it again from SubFixer and the timestamps are rewritten in the standard form".)
  3. Saved by macOS TextEdit or in a non-UTF-8 encoding → re-save as UTF-8. (`/fix-subtitle-encoding/`, anchor "re-save the SRT as UTF-8".)
  4. Import stops partway: the cue after the last imported line is broken. (`/srt-validator/` names the line.)
  5. Captions exported from YouTube fail: convert through SubFixer so the format is standard (`/sbv-to-srt/` if they have .sbv).
- One line at the end for what isn't the file: clear the media cache, update Premiere. No more than that.
- FAQ: "Does Premiere need UTF-8 with or without BOM?" only if we know; otherwise leave it out.

## 2. "sup to srt" (no change)

Page one (12-04, "sup to srt online free no install"): an archive-tool site that says it converts in the browser, a subtitle site, an AI vendor's guide, desktop-app articles. Our row 3/4 copy (no limit, italics, MKV path) is the right answer; wait for Google.

## 3. Cross-links

None new that a reader needs. The stayfile links from the 11-20 brief stand.

## 4. Store idea, held

The CEO asked for a non-search money idea. Subtitle-loader extensions are crowded in Chrome and Firefox (Substital, Subreveal, +Sub, VoxSub, Local Subtitles, YouTube SRT loaders). Nothing for the crew to build now.
