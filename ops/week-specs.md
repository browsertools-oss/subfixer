# Week specs: 12-03-2026 to 12-09-2026

Written by the boss on 12-02-2026. The rows in ops/week-plan.md point here. Never Read this file whole: `grep -n "^## S" ops/week-specs.md`, then Read only your section (at most 60 lines with offset and limit). Every fact below was checked in the code on 12-02-2026; line numbers can drift, so grep for the text first.

## S1 Raw link text on pages (row 1)

The bug: `src/components/ToolPage.astro` line 60 prints about paragraphs with `{t}`, which escapes HTML. So the about text on /sync-subtitles/ and /convert-25-fps-to-23976/ shows a literal `<a href="/shift-subtitles-from-a-line/">` to visitors. Check: `grep -c "&lt;a href" dist/sync-subtitles/index.html` prints 1 today.
1. In ToolPage.astro change `{page.about.p.map((t) => <p>{t}</p>)}` to `{page.about.p.map((t) => <p set:html={t} />)}`.
2. In src/site.ts, the vtt-to-ass about text (`grep -n "turns into {" src/site.ts`) has a literal `<i>` meant as text. Change `<i> turns into` to `&lt;i&gt; turns into`.
3. In scripts/check-links.mjs, inside the `for (const file ...)` loop, after `const html = ...`, add:
   `if (/&lt;a href/.test(html)) rawLinks.push("/" + path.relative(root, file).split(path.sep).join("/"));`
   Declare `const rawLinks = [];` before the loop. Before the `if (broken.size)` block add:
   `if (rawLinks.length) { console.log("Raw link markup shown as text on: " + rawLinks.join(", ")); process.exit(1); }`
4. Done = `npm run build` passes and prints `links ok`, `grep -c "&lt;a href" dist/sync-subtitles/index.html` prints 0, `grep -c 'href="/shift-subtitles-from-a-line/"' dist/sync-subtitles/index.html` prints at least 1, `npm test` passes. One commit: ToolPage.astro, src/site.ts, scripts/check-links.mjs.

From now on an about paragraph may hold a plain `<a href="/slug/">text</a>` link. FAQ answers still print as plain text: never put HTML in a `faq` answer.

## S2 qa 49 and qa 45 (row 1)

1. microdvd-sub-to-srt about text (`grep -n "If the end frame is empty" src/site.ts`). The code (src/lib/formats.ts line 43) sets the end to the start when the end frame is empty. Replace that sentence with: `A line with an empty end frame, like {1025}{}, gets the same end time as its start, so it would not show. Fix overlapping and flickering subtitles can give such lines a shortest time on screen.`
2. srt-to-word about text (`grep -n "Running text puts each cue" src/site.ts`): replace the last two sentences (from "Running text puts" to the end of that string) with `Pick running text for translation or review, and the table when you need the times beside each line.`
3. srt-to-excel about text (`grep -n "The file is written in the browser as an .xlsx" src/site.ts`): delete the two sentences "The file is written in the browser as an .xlsx workbook, so nothing is uploaded." and "The sheet name and the column order are fixed, so an export from one file opens the same way as an export from another."
4. Build. If srt-to-word or srt-to-excel is back on the `Thin pages:` list, add one true sentence to it from the writer code (src/lib/export.ts), for example what the file name of the download is.
5. Comment on qa 49: `gh issue comment 49 --body "<hashes>. About: the Chrome claim is backed by test/browser.test.ts (openPage on /mkv-to-mp4/, /extract-subtitles-from-mkv/, /extract-subtitles-from-mp4/, /add-subtitles-to-mkv/, /remove-subtitles-from-mkv/, /srt-to-vtt/), kept. Padded about blocks trimmed. MicroDVD end-frame sentence reworded to match formats.ts. Link check: every npm run build runs scripts/check-links.mjs on the full dist (links ok: 90 pages checked)."`
6. qa 45 already has its answer (decode check in test/ffmpeg.test.ts). The foreman closes 45 and 49; workers only comment.

## S3 Home list and the timing pages (row 2)

1. src/site.ts line 67, replace the `HOME_TOP` array with exactly:
   `['/sup-to-srt/', '/sync-subtitles/', '/fix-subtitle-timing/', '/vtt-to-srt/', '/sbv-to-srt/', '/srt-editor/', '/remove-duplicate-subtitles/', '/mkv-to-mp4/', '/extract-subtitles-from-mkv/', '/guides/plex-subtitles-out-of-sync/']`
   These are the pages Google already shows (growth brief 12-02). Done = `grep -c 'href="/sup-to-srt/"' dist/index.html` at least 1, build passes.
2. No 301 between /sync-subtitles/ and /fix-subtitle-timing/: they are different tools (two-point resync versus overlaps and flicker). Instead, fix-subtitle-timing gets impressions for "srt resync", so send those visitors on. Add to its entry (`grep -n "slug: 'fix-subtitle-timing'" src/site.ts`) the field `related: ['/sync-subtitles/', '/shift-subtitle-timing/', '/guides/subtitles-out-of-sync/'],` and change its lede to:
   `Lines that cover each other, blink past or hang on screen after the talking stops are tidied at once, and start times stay. If every line is early, late or drifting instead, use Sync subtitles or Shift timing.`
3. srt-editor entry: change `h1: 'Edit subtitle lines'` to `h1: 'SRT editor: edit subtitle lines online'`. The phrase "srt editor" has impressions.
One commit for 1 to 3.

## S4 SUP to SRT page, the flagship (row 3)

Facts from the code (src/lib/ocr.ts, sup.ts, Tool.astro), checked 12-02:
- OCR is tesseract.js, loaded only when a .sup arrives, engine and language data from a public CDN. 24 languages (OCR_LANGS). The pictures never leave the page.
- Nothing counts uses and there is no account, so "no daily limit, no sign-up" is true. Size: Tool.astro line 712 caps a .sup at 100 MB (other subtitle files at 20 MB), and up to 100 files at once.
- Italics: the reader outputs plain letters only. No `<i>` tags come out. The editor in Check and edit is a plain textarea, and SRT output keeps the text as typed, so a person can type `<i>` and `</i>` around a line by hand.
- The reader turns a lone `|` into the letter I by itself (ocr.ts `tidy`).
- The MKV page saves a PGS track as .sup (/extract-subtitles-from-mkv/); /add-subtitles-to-mkv/ puts an SRT back as a soft track without re-encoding.
Edit the `sup-to-srt` entry (`grep -n "slug: 'sup-to-srt'" src/site.ts`, then Read 30 lines):
1. `lede`: `A .sup file stores each line as a picture. The tool reads the words with OCR in your browser and gives you an SRT you can edit. No daily limit, no sign-up, and nothing is uploaded.`
2. `description`: `Convert Blu-ray PGS .sup subtitles to SRT online with OCR in your browser. No daily limit, no sign-up, 24 languages, and nothing is uploaded.` (check 120 to 155 characters).
3. Add FAQ `{ q: 'Is there a daily limit or a file size limit?', a: 'There is no daily limit and no account. One .sup can be up to 100 MB, which is more than a film\'s subtitle track usually needs. A full film takes a minute or more because every line is a picture to read.' }`
4. Add FAQ `{ q: 'Are italics kept?', a: 'No. The reader sees letters, not their slant, so every line comes out as plain text. If a few lines should be italic, type <i> before them and </i> after them in Check and edit; the SRT keeps what you type.' }` (FAQ text is plain, so `<i>` shows as typed, which is what we want here.)
5. Change the FAQ "How do I get the .sup file out of an MKV?" answer to: `Drop the MKV on the MKV subtitle extractor on this site and press Save as .sup next to the PGS track. After you have the SRT, add subtitles to MKV puts it back into the film as a track you can turn on and off, without re-encoding. All three steps run in your browser. For DVD (VobSub) tracks you still need the free MKVToolNix.`
6. Add `related: ['/extract-subtitles-from-mkv/', '/add-subtitles-to-mkv/', '/guides/sup-to-srt-guide/'],`
7. Add an `about` block (links allowed after S1):
   h2 `From MKV to SRT and back, in the browser`
   p1 `Most .sup files start inside an MKV rip. Open the film in the <a href="/extract-subtitles-from-mkv/">MKV subtitle extractor</a> and save the PGS track as .sup. Drop that file here, wait while each line is read, and check the words.`
   p2 `When the SRT looks right, <a href="/add-subtitles-to-mkv/">add the SRT back to the MKV</a> as a soft track. The video and audio are copied as they are, so nothing is re-encoded, and TVs and phones that skip picture subtitles can show the text.`
   p3 `What to check before you save: l, I and 1 mixed up, rn read as m, and accented letters that came out wrong because the track language was not picked. A lone | is already turned into I. Lines that were italic on the disc come out plain.`
Done = build passes, sup-to-srt is not on the thin list, `grep -c "No daily limit" dist/sup-to-srt/index.html` at least 1, `grep -c 'href="/add-subtitles-to-mkv/"' dist/sup-to-srt/index.html` at least 1, no dashes. One commit.

## S5 SUP guide (row 4)

File: src/pages/guides/sup-to-srt-guide/index.astro (Read in parts). Add, without removing anything true:
1. Right after the lede paragraph, an h2 `The whole path in four steps` and an ol: (1) Save the PGS track from the MKV as .sup with the MKV subtitle extractor (link /extract-subtitles-from-mkv/). (2) Read it into text with SUP to SRT (link /sup-to-srt/). (3) Check the words in Check and edit. (4) Put the SRT back into the MKV with add subtitles to MKV (link /add-subtitles-to-mkv/), or keep it next to the video with the same file name. One closing sentence: no installs, no daily limit, nothing uploaded.
2. Before "Which file is yours", an h2 `Putting the SRT back into the MKV`: two short paragraphs. Facts: /add-subtitles-to-mkv/ copies video and audio as they are, adds the SRT as a track with a language and name, and the default track can be picked (check the words on that page's entry in src/site.ts before writing). If the player wants MP4, link /mkv-to-mp4/ ("convert the MKV to MP4 without re-encoding"), which keeps text tracks.
3. In "Fixing the mistakes OCR makes", add one paragraph on italics: the reader gives plain text; type `&lt;i&gt;` and `&lt;/i&gt;` by hand in Check and edit for the few lines that need them.
4. Add `dateModified: '2026-12-04'` to the jsonld object.
Done = build passes (links ok), the three links present (`grep -c 'href="/add-subtitles-to-mkv/"'` on dist/guides/sup-to-srt-guide/index.html at least 1), no dashes, escapes right. One commit.

## S6 Thin text (rows 5 to 8)

For each page: add an `about` field to its PAGES entry: an `h2` that names the job and two or three paragraphs, 130 to 200 words in all, so the page leaves the `Thin pages:` list printed by `npm run build`.
- Write what someone who searched the page's phrase needs and the page doesn't say yet: when the problem happens, what the tool changes and what it leaves alone, what to do next. One `<a href="/slug/">` link to the closest other page is welcome (it must exist in PAGES or GUIDES).
- Every sentence about what SubFixer does must be backed by code you read this run (`grep -rn "<mode or function>" src/lib`) or by an FAQ on the same page. When unsure, leave the sentence out. Don't repeat the page's FAQ answers.
- No "seamless", "effortless", "powerful", no em or en dashes.
- Pages with impressions come first (row 5). Code hints: remove-duplicate-subtitles and subtitle-cleaner and remove-hearing-impaired-subtitles: src/lib/tidy.ts; change-subtitle-frame-rate: grep `fps` in src/lib/subs.ts and Tool.astro; shift-subtitles-from-a-line: grep `fromLine\|from a line` in src/components/Tool.astro; renumber-srt and srt-validator: grep `renumber\|validate\|checkSrtRaw` in src/lib; preview-subtitles-with-video: grep `preview` in Tool.astro; srt-to-dfxp: grep `buildTtml\|dfxp` in src/lib; txt-to-srt: parseTxt; subtitle-reading-speed: grep `cps` in Tool.astro and src/lib; merge-subtitles: grep `merge` in src/lib.
- After the batch: `npm run build`; each page you did must be gone from the thin list. One commit per batch. Log `Thin pages: N of M` before and after.
- shift-subtitles-from-a-line: make its first about sentence say how it differs from /shift-subtitle-timing/ (only lines from the one you pick onward move), so the two pages stop competing.
- /privacy/ and /contact/ stay on the list; they are not tool pages. 2 of 89 left is the finish.

## S7 SBV and VTT pages (row 9)

1. sbv-to-srt: add FAQ `{ q: 'Why does YouTube give me an .sbv file?', a: 'SBV is the caption format YouTube made for its own uploads. YouTube Studio offers SBV, SRT and VTT when you download captions for your own video, so you can pick SRT there. If you already have the .sbv, convert it here.' }` This matches the guide youtube-subtitle-upload-error line 32; recheck it before you commit.
2. sbv-to-srt description: `Convert YouTube Studio SBV captions to SRT for VLC, Plex, TVs and video editors. Free, no sign-up, and the file stays in your browser.` (check 120 to 155 characters; adjust wording, not facts).
3. vtt-to-srt: add `related: ['/srt-to-vtt/', '/fix-subtitle-encoding/', '/guides/srt-vtt-ass/']` if it has no `related` yet.
One commit.

## S8 Owner's not-indexed list (rows 13, 14)

`grep -n "Crawled" ops/ceo-notes.md ops/growth-brief.md`. If the CEO or growth has pasted the list of "Crawled, currently not indexed" URLs, work through it in that order, three pages a run: if a page is a converter for a rare format pair, ask the boss with `node scripts/ask-boss.mjs` before merging it (merges need a 301 in public/_redirects for both slash forms, the entry removed from PAGES, and every link to it changed); otherwise apply S6 and add one `<a>` link from a related page's about text to it. If no list exists, take the backlog in ops/week-plan.md.
