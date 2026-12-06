# Week specs: 12-06-2026 to 12-13-2026

Written by the boss (Opus) on 12-06-2026. Rows in ops/week-plan.md name these specs. Read only your section: `grep -n "^## S" ops/week-specs.md`, then Read from that line, at most 90 lines. Every fact below was checked by the boss on 12-06-2026, either by running the code or on the web; you can't search the web, so use these facts as written and don't add new claims about other apps.

## S1 qa 57: five fixes from the quality review (row 1)

All five are small. One commit for all of them, then comment the hash on qa 57 (`gh issue comment 57 --body "..."`). The foreman closes it.
1. src/pages/guides/davinci-resolve-srt-import/index.astro line 4: `datePublished: '2026-12-07'` becomes `datePublished: '2026-12-05'` (the day it went live).
2. Same file, section "The subtitles are an hour off" (grep -n "Forum users report subtitles landing"): replace the sentence "Forum users report subtitles landing an hour away from the picture for this reason." with: `This is the most common report in the <a href="https://forum.blackmagicdesign.com/viewtopic.php?p=736627">Blackmagic forum</a>: the subtitles land an hour away from the picture.` Then in the paragraph that tells the reader to set the timeline's start to 00:00:00:00, name the menu path, as two sentences: `For a timeline you already have, right-click it in the Media Pool, choose Timelines, then Starting Timecode, and enter 00:00:00:00. For new timelines, set Start Timecode to 00:00:00:00 in Preferences, on the User tab under Editing.` Hedge only with "In recent versions of Resolve" in front of the first of these two sentences.
3. Same file: in the codes section, replace "Forum users report this when a file came from a player or a converter that stores styling inside the text." with "This happens when a file came from a player or a converter that stores styling inside the text." In the lede, replace "Each section below names the cause and the fix you can do in the browser." with "Each section below gives the cause and a fix you can do in the browser." In the first section, replace "The short version: run the checker" with "In short, run the checker". Nothing else in this file.
4. src/site.ts line about 339 (`grep -n "What happens to positions and colour tags" src/site.ts`): delete the repeated sentence "Italic, bold and underline tags are kept." from that answer. Keep the rest exactly.
5. src/pages/guides/premiere-pro-srt-import-error/index.astro:
   - In cause 1 of the five causes (the one about a blank line or text before the first "1"), add this sentence at the end of the item: `When the message says header error, this is the usual cause: Premiere expects the file to open with the number 1 and, on the next line, a time.`
   - In "What is not the file" (grep -n "25.6 beta"), replace the sentence that starts "If the same file imported in an older Premiere" up to "failed in the beta." with: `If the same file imported in an older version of Premiere and fails only in a newer one, it may be a bug in that version.` Keep the sentence after it ("Try the file in another version...").
   - In "What the generic error means" (grep -n "One beta build did show more detail"), delete the sentence "One beta build did show more detail, a line like ... on line 2", which points at one bad time." It has no source we can link.
Done = `npm run build` (91 pages, links ok, thin pages 2 of 90) and `npm test` (176 pass). `grep -c "header error" src/pages/guides/premiere-pro-srt-import-error/index.astro` is at least 2. `grep -c "Forum users report" src/pages/guides/davinci-resolve-srt-import/index.astro` prints 0.

## S2 Blank line inside a subtitle: keep the words, report the line (row 2)

The bug (the boss ran it on 12-06): in an SRT like the one below, the reader ends subtitle 1 at the blank line and silently drops "there". The SRT checker reports nothing. Final Cut Pro rejects the same file as "invalid characters" (Apple: SRT captions can't have multiple adjacent line breaks), so the Final Cut guide in row 3 needs this fixed first.
```
1
00:00:01,000 --> 00:00:02,000
Hello

there

2
00:00:03,000 --> 00:00:04,000
World
```
1. src/lib/subs.ts, function tidySrt (grep -n "function tidySrt"). Change its last line `return i > 0 ? s.slice(i) : s;` to `return joinStrayText(i > 0 ? s.slice(i) : s);` and add right after the closing `}` of tidySrt:
```ts
const CUE_START = (lines: string[], i: number) => /^\d+$/.test(lines[i].trim()) && /^\s*\d{1,2}:\d{1,2}:\d{1,2}/.test(lines[i + 1] ?? '');
const TIME_LINE = /\d+:\d+:\d+[,.:]\d+\s*-+>\s*\d+:\d+:\d+[,.:]\d+/;

/** A blank line inside a subtitle ends it early, and the words after it are lost. Join them back to the subtitle above. */
function joinStrayText(t: string): string {
  const lines = t.split(/\r?\n/);
  const out: string[] = [];
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    if (l.trim() && i > 0 && !lines[i - 1].trim() && !CUE_START(lines, i) && !TIME_LINE.test(l)) {
      while (out.length && !out[out.length - 1].trim()) out.pop();
    }
    out.push(l);
  }
  return out.join('\n');
}
```
2. Same file, function checkSrtRaw (grep -n "Line number missing before this timestamp"). After the `else if (loose.test(l)) { ... expect++; }` block, add:
```ts
    } else {
      out.push({ line: i, text: 'Blank line inside a subtitle' });
```
so the chain ends `} else if (loose.test(l)) { ...; expect++; } else { out.push(...); }`. `line: i` (not i + 1) is on purpose: it points at the blank line above the stray text.
3. test/core.test.ts, append three tests at the end (same style as the tests at lines 820 to 832):
   - `srt: a blank line inside a subtitle keeps the words after it`: parse the file above; expect 2 captions, texts `Hello\nthere` and `World`.
   - `srt: extra blank lines between subtitles become one`: parse `1\n00:00:01,000 --> 00:00:02,000\nHello\n\n\n\n2\n00:00:03,000 --> 00:00:04,000\nWorld\n`, then build it as 'srt'; expect the output not to contain `\r\n\r\n\r\n` and to contain exactly two `-->`.
   - `checkSrtRaw: a blank line inside a subtitle is reported`: checkSrtRaw on the file above returns `[{ line: 4, text: 'Blank line inside a subtitle' }]`.
4. The boss ran this exact patch against the current suite on a copy: all 137 non-browser tests pass, and the three cases give exactly the results above. If your results differ, `git checkout -- src/lib/subs.ts test/core.test.ts`, write what you saw in the log and ask the boss once.
5. In src/site.ts, the srt-validator entry (grep -n "slug: 'srt-validator'"): where its about text lists what it reports (the list that now includes "text before the first subtitle"), add "a blank line inside a subtitle" to that list. One clause, nothing else.
Done = `npm test` 179 pass (176 + 3), build 91 pages, links ok. One commit: `SRT reader: keep words after a blank line inside a subtitle`.

## S3 New guide: Final Cut Pro SRT import (row 3, needs row 2 DONE)

Target searches: "final cut pro srt import error", "final cut pro captions invalid characters", "final cut pro srt only part imports". Page one (checked 12-06) is only Apple Community threads plus Apple's short caption validation note. No SubFixer page covers Final Cut, so this is the week's one new page.

Facts you may use (checked 12-06):
- Final Cut Pro imports an SRT with File > Import > Captions. Apple's user guide says the file must be a valid CEA-608, iTT or SRT caption file.
- Apple's note "About Final Cut Pro caption validation" (https://support.apple.com/en-us/101629, published 03-03-2025): SRT captions have two validation warnings, overlap errors and invalid characters errors. "Captions can't overlap in time." Fix: change the caption's position or duration, or choose Edit > Captions > Resolve Overlaps. Invalid characters: "SRT captions can't have multiple adjacent line breaks." Fix: remove the extra line breaks. Invalid captions turn red in the caption lane, and the Captions inspector shows a Validation section.
- Apple Community threads report files where only the first part imports (one says only the first two minutes, another about 2.5 hours of a 4 hour file), and one user traced a partial import to a caption shorter than 2 milliseconds. Hedge these as "users report".
- SubFixer facts (code, after row 2): the SRT checker names the file line of a blank line inside a subtitle, text before the first subtitle, a missing number and an unreadable timestamp, and counts overlaps, zero length lines and lines under half a second (subs.ts validate and checkSrtRaw). A SubFixer copy writes one blank line between subtitles and joins words after a stray blank line back to their subtitle (row 2 tests). The timing fixer /fix-subtitle-timing/ has "Fix lines that overlap" ticked by default and a "Shortest time on screen" setting (Tool.astro:297 and 302). The cleaner /subtitle-cleaner/ has "Fix overlapping lines" (Tool.astro:290), which ends a line 1 ms before the next one starts (subs.ts fixCommon).
1. New file src/pages/guides/final-cut-pro-srt-import/index.astro. Copy the frame (imports, `title`, `jsonld`, `<Base ...>`, `<article class="guide">`) from the DaVinci Resolve guide. Title: `Final Cut Pro SRT import errors and how to fix them` (51 characters). Description (151 characters): `Final Cut Pro flags invalid characters or overlaps in your SRT, or imports only part of it? Find the cause in the file and fix it free in your browser.` datePublished 2026-12-07 (or the date you ship it).
2. GUIDES in src/site.ts, right after the davinci-resolve-srt-import line: `{ slug: 'final-cut-pro-srt-import', topic: 'editing', title: 'Final Cut Pro SRT import errors and how to fix them' },`. SUMMARIES in src/pages/guides/index.astro, next to the Resolve one: `'final-cut-pro-srt-import': 'Final Cut Pro shows invalid characters or overlap errors, or imports only part of an SRT: what each warning means and how to fix the file.',`
3. Sections, each 2 to 4 short paragraphs of full sentences, at least 800 words in all:
   - Lede: Final Cut Pro checks every caption in an SRT as it imports it. When a caption fails, it turns red, and the message says little. Almost every failure is in the file.
   - "How Final Cut Pro checks an SRT": the import path, the two warnings, red captions and the Validation section, with a link to Apple's note.
   - "Invalid characters: an extra blank line": a blank line inside a subtitle, or two blank lines between subtitles. Why it happens (a line break typed twice in a text editor, a transcript pasted in). Fix: open the file in the <a href="/srt-validator/">SRT checker</a>, which names the line; then download a copy from the <a href="/srt-editor/">SRT editor</a>, which joins the words back and writes one blank line between subtitles.
   - "Overlap errors": two captions on screen at once. In Final Cut, Resolve Overlaps works for a few. For a whole file, the <a href="/fix-subtitle-timing/">timing fixer</a> ends each line before the next starts, with a small gap. Say "Fix lines that overlap" is ticked by default.
   - "Only part of the file imports": users report imports that stop partway. Check the line where it stops in the SRT checker: a missing number, an unreadable time, a blank line inside a subtitle, or a caption with almost no length. The timing fixer's "Shortest time on screen" lengthens very short lines.
   - "Accents show as strange letters": re-save as UTF-8 with <a href="/fix-subtitle-encoding/">the encoding fixer</a>, link /guides/subtitles-weird-characters/.
   - "The captions are early or late": a fixed gap, use <a href="/shift-subtitle-timing/">the shift tool</a>; a gap that grows, <a href="/change-subtitle-frame-rate/">change the frame rate</a>.
   - "A quick check after import": no red captions in the caption lane, then play the first and the last minute.
   - See also: the Premiere and Resolve guides.
4. Write `<` as `&lt;` and `{` as `&#123;` in .astro text. Never name another subtitle tool. No dashes. Claim nothing about Final Cut menus beyond the facts above.
5. Links to it: in the Premiere guide's "See also" paragraph and the Resolve guide's last paragraph, one sentence each: `The <a href="/guides/final-cut-pro-srt-import/">Final Cut Pro SRT import guide</a> covers the invalid characters and overlap warnings.`
Done = build 92 pages, links ok, the URL is in dist/sitemap-0.xml, not on the thin list, tests pass. One commit: `New guide: Final Cut Pro SRT import errors`.

## S4 Jellyfin: subtitles out of sync in Jellyfin but fine in VLC (row 4)

Target searches: "jellyfin subtitles out of sync", "jellyfin srt out of sync". Page one (checked 12-06) is entirely Jellyfin forum threads plus one Jellyfin Android TV GitHub issue, many without a solution. Our guide /guides/jellyfin-subtitles-fix/ already has "Out of sync: the player offset is not a fix" (line 39). It misses the case the threads are about: the same file plays in sync in VLC or Plex and drifts only in Jellyfin.

Facts (from the threads, hedge each as "users report" or "in the forum"):
- A thread titled "subtitles out of sync, srt file ok on Plex, VLC" (https://forum.jellyfin.org/t-solved-subtitles-out-of-sync-srt-file-ok-on-plex-vlc): the same SRT is fine elsewhere and drifts in Jellyfin.
- One user found the drift only while the server transcoded (a DTS audio track), never in Direct Play, and turning on the server option "Always burn in subtitle when transcoding" stopped it. Others report the subtitles go off only after seeking or after resuming playback.
- A forum reply notes SRT is more widely supported by clients than ASS, so ASS can force the server to transcode.
1. src/pages/guides/jellyfin-subtitles-fix/index.astro: add a new section right after the "Out of sync: the player offset is not a fix" section: `<h2>In sync in VLC, out of sync in Jellyfin</h2>`, 150 to 220 words: first test the same file in VLC. If it is in sync there, the file is fine and shifting it will not help. Users report the drift when the server transcodes; check the playback info for Direct Play vs transcoding, try a client that plays the video directly, or the burn-in option above (link the thread once). If it happens only after seeking or resuming, restart playback from the start. If the subtitle is ASS, an SRT copy from <a href="/ass-to-srt/">ASS to SRT</a> is read by more clients. If it is off in VLC too, the file is the problem: a fixed gap goes to the shift tool, a gap that grows to <a href="/change-subtitle-frame-rate/">the frame rate tool</a>.
2. Add `dateModified: '2026-12-08'` to the jsonld (or the date you ship). Don't change the title or the URL.
3. src/pages/guides/plex-subtitles-out-of-sync/index.astro, in "First, work out which kind of out of sync you have": add one sentence: `If the same file plays in sync in VLC, the file is fine and the problem is in playback; the <a href="/guides/jellyfin-subtitles-fix/">Jellyfin guide</a> covers the same case on a media server.`
Done = build 92 pages, links ok, tests pass. One commit: `Jellyfin guide: in sync in VLC, out of sync in Jellyfin`.

## S5 Two Final Cut answers on the tool pages (row 5, needs row 3 DONE)

1. src/site.ts fix-subtitle-timing entry (grep -n "slug: 'fix-subtitle-timing'"), new FAQ: q `Final Cut Pro says my captions overlap. Will this fix it?` a: `Yes. With Fix lines that overlap ticked, which is the default, each line ends before the next one starts, with a small gap. Download the copy and import it again; the overlap warnings should be gone.` Plain text.
2. src/site.ts srt-validator entry, new FAQ: q `Final Cut Pro says invalid characters. What does that mean?` a: `Final Cut Pro rejects an SRT with two line breaks in a row inside a caption. The checker names that line as a blank line inside a subtitle. A copy you download from the SRT editor joins the words back into one subtitle.` Plain text.
One commit each. Done = build, links ok, tests pass, `grep -c "Final Cut" src/site.ts` at least 2.

## S6 Owner's not-indexed list (rows 6 and 7, only if it arrives)

Check `gh issue list --repo browsertools-oss/hq --state all --search "indexed" --limit 5` and the top of ops/ceo-notes.md for the URL list. If it is there: for each listed URL that is a guide or tool page, check its word count in the build output and whether another page answers the same search. Merge a near duplicate with a 301 in `public/_redirects` (one merge per commit, links ok), or give it one real answer. At most five pages per run. Log each URL and what you did. If the list isn't there, write one log line and stop.
