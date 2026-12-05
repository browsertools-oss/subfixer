# Week specs: 12-05-2026 to 12-11-2026

Written by the boss on 12-04-2026. The rows in ops/week-plan.md point here. Never Read this file whole: `grep -n "^## S" ops/week-specs.md`, then Read only your section (at most 70 lines with offset and limit). Every fact below was checked by running the code on 12-04-2026; line numbers can drift, so grep for the text first.

## S1 Two reader bugs that break Premiere and Resolve imports (row 1)

What I found by running `parse()` on 12-04:
- `00:00:01,5 --> 00:00:02.25` is read as 1.005 s and 2.025 s. It should be 1.5 s and 2.25 s. The cause is subsrt-ts (node_modules/subsrt-ts/dist/format/srt.js line 18): it reads the digits after the comma as milliseconds without padding them.
- A line with only a space, or stray text such as `x`, before the first `1` makes the reader drop the first subtitle without a word. With one subtitle in the file the tool says "No subtitle lines were found". `checkSrtRaw` says nothing about it.
- A dot with three digits (`00:00:03.000`) is read correctly and the download writes `00:00:03,000`. Plain blank lines before the first `1` are fine.

Fix, all in src/lib/subs.ts:
1. Above `export function parse(`, add:
```ts
// Start of the first SRT cue: a number on its own line, then a timestamp.
const FIRST_CUE = /^\d+[ \t]*\r?\n[ \t]*\d{1,2}:\d{1,2}:\d{1,2}/m;

/** SRT text the reader can take: short fractions such as ,5 padded to ,500, and anything before the first cue dropped. */
function tidySrt(t: string): string {
  const s = t.replace(/(\d{1,2}:\d{1,2}:\d{1,2}[.,])(\d{1,2})(?!\d)/g, (_m, a, f) => a + f.padEnd(3, '0'));
  const i = s.search(FIRST_CUE);
  return i > 0 ? s.slice(i) : s;
}
```
2. In `parse()`, change `const parsed: any[] = subsrt.parse(text, { format, fps } as any);` to
   `const parsed: any[] = subsrt.parse(format === 'srt' ? tidySrt(text) : text, { format, fps } as any);`
   Leave `raw: text` in the returned Doc unchanged.
3. In `checkSrtRaw`, after `const lines = ...split(...)`, add a report for text before the first cue, and start the loop at that cue:
```ts
  const firstCue = lines.findIndex((l, i) => /^\d+$/.test(l.trim()) && /^\s*\d{1,2}:\d{1,2}:\d{1,2}/.test(lines[i + 1] ?? ''));
  for (let i = 0; i < firstCue; i++) {
    const l = lines[i].trim();
    if (l) out.push({ line: i + 1, text: `Text before the first subtitle: ${l.slice(0, 40)}` });
  }
```
   and change the loop start from `let i = 0` to `let i = Math.max(0, firstCue)`. Inside the loop, `isBlockStart` must be true at `i === Math.max(0, firstCue)`: change `i === 0 ||` to `i === Math.max(0, firstCue) ||`.
4. Four tests at the end of test/core.test.ts, same style as the file (`test(...)`, `assert`):
   - `parse('1\n00:00:01,5 --> 00:00:02.25\nHi\n', 23.976, { name: 'a.srt' })`: captions[0].start is 1500, end is 2250, and `build(captions, 'srt')` contains `00:00:01,500 --> 00:00:02,250`.
   - `parse(' \n1\n00:00:01,000 --> 00:00:02,000\nHi\n', 23.976, { name: 'b.srt' })` has 1 caption.
   - `parse('x\n1\n00:00:01,000 --> 00:00:02,000\nHi\n\n2\n00:00:03,000 --> 00:00:04,000\nYo\n', 23.976, { name: 'c.srt' })` has 2 captions.
   - `checkSrtRaw('x\n1\n00:00:01,000 --> 00:00:02,000\nHi\n')` deep-equals `[{ line: 1, text: 'Text before the first subtitle: x' }]`.
5. Done = `npm test` passes with 4 more tests than before (162 to 166 here, 172 to 176 with Chrome and ffmpeg), `npm run build` prints `links ok` and `Thin pages: 2 of 89`. One commit: src/lib/subs.ts, test/core.test.ts. If an older test fails, read it: if it expected the old 5 ms reading, the old test was wrong; fix it and say so in the log.

## S2 qa 54: the overlap guide example and the VLC guide (row 2)

I ran the example in src/pages/guides/subtitles-overlapping-lines/index.astro through `fixTiming` with the tool's real defaults (gap 83, shortest 1000, longest 7000, reading speed 17) and again with reading speed off. Both give exactly the After block on the page (01,917 / 02,917 / 04,417 / 06,000). So the example is right; the page only has to say so.
1. Line 21 (`grep -n "the defaults on the tool" ...`): replace the sentence with: `Here is a short file with each kind of problem. The timing fixer runs with its defaults: Fix lines that overlap ticked, a gap of 2 frames (83 ms), a shortest time of 1 s, a longest time of 7 s, and the reading speed option ticked at 17 characters a second. Every line here is short enough to read in its time, so the reading speed option changes nothing in this example; the output is the same with it ticked or not.`
2. Line 73 (`grep -n "uncheck the overlap option"`): change `uncheck the overlap option` to `untick Fix lines that overlap`.
3. src/pages/guides/vlc-subtitles-not-showing/index.astro: read it in two parts of at most 90 lines. Fix only clipped lines (full sentences), dashes, and sentences about SubFixer the code does not back (check with grep in src/components/Tool.astro and src/lib/subs.ts). If nothing is wrong, change nothing and say so in the qa comment.
4. Build, test, one commit, then `gh issue comment 54 --body "..."` with the hash and one line per point.

## S3 Premiere Pro guide: the checklist (row 3)

Target searches: "premiere pro srt generic error", "srt won't import premiere", "premiere srt header error". Page one (checked 12-04) is only Adobe Community threads, 2022 to the 25.6 beta (10-2025). No tool or clear guide ranks. File: src/pages/guides/premiere-pro-srt-import-error/index.astro (about 1,000 words now). S1 must be DONE first.
1. Title (both the `title` const and the GUIDES line in src/site.ts, `grep -n "premiere-pro-srt-import-error', topic" src/site.ts`): `Premiere Pro SRT generic error or header error: the fix` (55 characters). Slug stays. New description, 120 to 155 characters: `Premiere Pro says the importer reported a generic error for your SRT? It is almost always the file. Five checks, each with a free fix in your browser.`
2. Lede, first sentence: `Premiere Pro says "The importer reported a generic error", or an error about the header, when you import your SRT? It is almost always the file, not Premiere.` Then one sentence that the checklist below goes from most to least common.
3. Replace "The common causes" with `<h2>The five causes, in order</h2>` and an `<ol>`, one item per cause, each with a bold first sentence, then what to check, then the fix with a link:
   1. Something before the first "1": a blank line with a space in it, or stray text. Premiere wants the file to start with the number 1. The <a href="/srt-validator/">SRT checker</a> now reports "Text before the first subtitle" with the line. The fix: open the file in the <a href="/srt-editor/">SRT editor</a> and download it; the copy starts at "1" (S1 test 2 and 3).
   2. Timestamps with a dot instead of a comma, or short ones such as 00:00:05,5. The checker reports "Timestamp is not in standard SRT form" with the line. Downloading a copy from any SubFixer tool writes every time in the full form 00:00:05,500 (S1 test 1).
   3. The wrong encoding, or not plain text. Notepad's ANSI and other old code pages break accents; TextEdit on a Mac saves rich text unless you choose Format, Make Plain Text before saving. Fix: re-save the SRT as UTF-8 with <a href="/fix-subtitle-encoding/">the encoding fixer</a> (UTF-8 is its default).
   4. The import stops partway. The cue after the last one that imported is broken: a missing number, a timestamp Premiere can not read, or two cues with no blank line between. The checker lists those lines with their line numbers. Fix them in the SRT editor. Say plainly: a cue whose time SubFixer can not read is left out of the downloaded copy, so check the list first and fix those lines by hand.
   5. Captions exported from YouTube. A .sbv file is not SRT: convert it with <a href="/sbv-to-srt/">SBV to SRT</a>. A YouTube .vtt goes through <a href="/vtt-to-srt/">VTT to SRT</a>. Either way the copy uses the standard SRT form.
4. Keep the sections on timing after import, frame rate and reading speed (they are backed). Cut "Check the real format first" if it only repeats point 5; merge anything new from it into the list.
5. One short section for what is not the file: clear the media cache and import again; if the same file imported in an older Premiere, it may be a version bug (a bug report against the 25.6 beta in October 2025 says SRTs that imported in 25.5 failed in the beta). No more than three sentences.
6. Add `dateModified: '2026-12-06'` to the jsonld. No FAQ about BOM (we do not know). Never name another subtitle tool.
7. Done = build passes, `links ok`, the page is over 1,000 words, `grep -c "generic error" dist/guides/premiere-pro-srt-import-error/index.html` is at least 3, test passes. One commit.

## S4 New guide: DaVinci Resolve SRT import (row 4)

Target searches: "davinci resolve srt import not working", "davinci resolve subtitles offset", "davinci resolve srt one hour". Page one (checked 12-04) is all Blackmagic forum threads plus one transcription vendor's blog. Nothing on SubFixer covers Resolve, so this is the one new page this week (CEO: new guide only when nothing covers it).
1. New file src/pages/guides/davinci-resolve-srt-import/index.astro. Copy the frame (imports, `title`, `jsonld`, `<Base ...>`, `<article class="guide">`) from the Premiere guide. Title: `DaVinci Resolve SRT import problems and how to fix them` (55 characters). Description (120 to 155): `SRT subtitles missing, an hour off, drifting or showing codes in DaVinci Resolve? What causes each problem and how to fix the file free in your browser.` datePublished 2026-12-07.
2. Add to GUIDES in src/site.ts right after the Premiere line: `{ slug: 'davinci-resolve-srt-import', topic: 'editing', title: 'DaVinci Resolve SRT import problems and how to fix them' },` and a SUMMARIES line in src/pages/guides/index.astro: `'davinci-resolve-srt-import': 'Subtitles that will not import into DaVinci Resolve, land an hour off, drift, or show codes like {\\an8}: the cause and the fix for each.',` (check how the existing `\\an8` summary escapes it and copy that).
3. Sections (each 2 to 4 short paragraphs, full sentences):
   - Lede: Resolve imports SRT onto a subtitle track, but the five problems below come up again and again in its forum. Most are in the file.
   - "Nothing imports, or lines are missing": the same file faults as Premiere. Link the Premiere guide's checklist (`/guides/premiere-pro-srt-import-error/`), the SRT checker and the SRT editor. Mention dots for commas and text before the first subtitle, and that a SubFixer copy writes the standard form.
   - "The subtitles are an hour off": Resolve timelines start at 01:00:00:00 by default, while most SRT files start at 00:00:00. Forum users report subtitles landing an hour away from the picture. Two fixes: set the timeline's starting timecode to 00:00:00:00 in Resolve, or shift the SRT by one hour with <a href="/shift-subtitle-timing/">the shift tool</a> (type 3600 or 1:00:00 in "By how many seconds", choose "Too early" so the lines move later). The reverse also happens: an SRT exported from a timeline that starts at one hour plays an hour late in VLC or on YouTube; shift it with "Too late" and 3600.
   - "A fixed delay of a few seconds": shift the whole file (same tool), or in Resolve move the whole subtitle track.
   - "The subtitles drift further off as the video plays": a frame rate mismatch (23.976, 24 and 25 fps). Link <a href="/change-subtitle-frame-rate/">change the frame rate</a> and the 23.976 vs 25 fps guide.
   - "Codes like {\an8} or &lt;font&gt; show as text": Resolve shows position and colour codes as words. Link /remove-tags-from-subtitles/ (check the tool: `stripTags` in subs.ts removes angle-bracket tags and curly codes; say it also removes italic tags). Write `{` as `&#123;` and `<` as `&lt;` in the .astro text.
   - "Accents show as strange letters": re-save as UTF-8 with the encoding fixer, link /guides/subtitles-weird-characters/.
   - "A quick check after import": play the first minute and the last few minutes.
4. Hedge Resolve behaviour as "forum users report" or "by default"; claim nothing about Resolve menus you can not be sure of beyond "the timeline settings". Every SubFixer claim checked in code. At least 800 words.
5. Link it from the Premiere guide's "See also" paragraph and from src/pages/guides/srt-vtt-ass/index.astro line 40, next to the Premiere guide link.
6. Done = build passes, page count 91, `links ok`, the new URL is in dist/sitemap-0.xml (or whatever sitemap file the build writes), not on the thin list. One commit.

## S5 Plex shows the wrong letters (row 5)

Target searches: "plex subtitles weird characters", "plex subtitles wrong encoding". Page one (checked 12-04) is only forums.plex.tv threads. Plex's advice in its forum is to save text subtitles as UTF-8. Two 2025 threads report that the new Plex Android app shows Windows-1252 (ANSI) subtitles wrong while Plex Web and the old app show them right; re-saving as UTF-8 fixes it in every app.
1. src/pages/guides/plex-subtitles-not-showing/index.astro: section 4 (`grep -n "not UTF-8" ...`). Add a new `<h2>Plex shows Ã© or ? instead of letters</h2>` right after it, 120 to 180 words: what the symptom means, the Android app report (say "users reported in 2025"), the fix (encoding fixer, UTF-8 is its default), and a link to /guides/subtitles-weird-characters/. Do not change the page title. Add `dateModified`.
2. src/site.ts fix-subtitle-encoding entry (`grep -n "slug: 'fix-subtitle-encoding'"`): one new FAQ: q `Plex shows the subtitles right in the browser but wrong on Android. Why?` a: plain text, 2 or 3 sentences: some player apps read an old code page file as UTF-8, others guess; a UTF-8 copy reads the same everywhere. FAQ answers are plain text, no HTML.
3. Done = build, links ok, tests pass. One commit.

## S6 One new answer on each page with impressions (rows 6 and 7)

Facts I checked on 12-04 by running the code:
- VTT to SRT: settings after the times such as `align:start position:10%` are dropped; `<i>`, `<b>`, `<u>` are kept; other tags such as `<c.yellow>` are removed and their words kept (subs.ts cleanText, `grep -n "format === 'vtt') t = t.replace"`); short times like `00:01.000` are read as 1 s.
- SRT editor download: after S1, the copy starts at "1", uses commas and three-digit milliseconds and numbers 1, 2, 3. A cue whose time can not be read at all is left out (subsrt skips it).
Row 6:
1. srt-editor entry (`grep -n "slug: 'srt-editor'" src/site.ts`): new FAQ q `Premiere Pro or DaVinci Resolve rejected my SRT. Will a copy from here import?` a: `Often, yes. The copy you download starts with line 1, writes every time in the standard 00:00:01,500 form with a comma, and numbers the lines in order. A line whose time can not be read at all is left out, so run the file through the SRT checker first and fix the lines it names.`
2. srt-validator entry: if its about text or FAQ lists what it reports, add "text before the first subtitle" to that list (one clause). If there is no such list, skip.
Row 7:
3. vtt-to-srt entry: new FAQ q `What happens to positions and colour tags from the VTT?` a: from the facts above, 2 or 3 sentences.
4. sbv-to-srt entry: new FAQ q `Can I upload the SRT back to YouTube?` a: `Yes. YouTube Studio accepts SRT files in the Subtitles section with the upload file option, with timing. SRT also opens in video editors and players that do not read SBV.`
One commit per row. Done = build, links ok, tests pass.

## S7 Owner's not-indexed list (rows 9 and 10, only if it arrives)

Check `gh issue list --repo browsertools-oss/hq --state all --search "indexed" --limit 5` and ops/ceo-notes.md for the URL list. If it is there: for each listed URL that is a guide or tool page, check its word count in the build output and whether another page answers the same search. Merge a near duplicate with a 301 in `public/_redirects` (one merge per commit, links ok), or give it one real answer. At most five pages per run. Log each URL and what you did. If the list is not there, take the backlog.
