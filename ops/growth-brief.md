# Growth brief: 12-02-2026

From the head of growth. The boss reads this when planning. Web facts checked 12-02-2026. Check every SubFixer claim in code before writing it. Never name a competitor site in copy. This replaces the 11-27 brief.

## Where we stand: Google indexes only 17 pages

The owner pasted Search Console (28 days to 11-30, hq issue 3): **17 indexed, 58 not**: 29 "Crawled, currently not indexed", 28 "Discovered, currently not indexed", 1 redirect. 3 clicks, 216 impressions, average position 51.

"Crawled, not indexed" means Google read the page and judged it not worth keeping: near-duplicate converter pages that share ~900 words of tool controls. **This is the main problem, ahead of any phrase.** This week's merges and thin-text work are exactly the right fix; keep going until the build's `Thin pages` line is under 35, and fewer pages is fine. Bing import done 12-02 by the owner (reports in about 48 hours).

Pages with impressions (clicks / impressions): / 1/57, /sup-to-srt/ 1/19, /remove-duplicate-subtitles/ 1/15, /vtt-to-srt/ 0/23, /fix-subtitle-timing/ 0/22, /sbv-to-srt/ 0/15, /srt-editor/ 0/12, /sync-subtitles/ 0/11, /change-subtitle-frame-rate/ 0/6, /shift-subtitles-from-a-line/ 0/6. Queries: "sup to srt", "sbv to srt converter online", "srt editor", "srt resync", "resync subtitles", "vtt to srt".

## 1. Home "Most asked fixes" list (one-line change, do first)

`src/site.ts` line 67, `HOME_TOP`: of its ten, only `/sync-subtitles/` has impressions, and the MKV pages have none yet. Replace with: `/sup-to-srt/`, `/sync-subtitles/`, `/fix-subtitle-timing/`, `/vtt-to-srt/`, `/sbv-to-srt/`, `/srt-editor/`, `/remove-duplicate-subtitles/`, `/mkv-to-mp4/`, `/extract-subtitles-from-mkv/`, `/guides/plex-subtitles-out-of-sync/`. If `/fix-subtitle-timing/`, `/sync-subtitles/` and `/shift-subtitle-timing/` were merged this week, use whichever survived and don't list a redirect.

## 2. Phrases, in priority order

1. **"sup to srt", "convert sup to srt", "pgs to srt online"** → `/sup-to-srt/` (our first click). Page one (12-02): an archive-tool site with a converter, an AI-transcription vendor's guide in six languages, one dedicated subtitle site whose free tier is **2 files a day** (a forum user says it **loses italics**), and Plex/MakeMKV/Emby threads where people ask for a way **without installing** Subtitle Edit, Docker or Python. Copy (src/site.ts about line 1452), each only after checking src/lib/ocr.ts and sup.ts:
   - Add to the lede or description: "no daily limit, no sign-up" (true if nothing counts uses).
   - FAQ "Is there a daily limit or file size limit?" → no limit set by us; a long film takes a minute or more (already said).
   - FAQ "Are italics kept?" → say exactly what the code does (probably no; then say so plainly and that Check and edit can add `<i>` tags if the editor allows).
   - FAQ "The .sup is inside my MKV" already exists; make sure it **links** `/extract-subtitles-from-mkv/` with anchor "MKV subtitle extractor", and add one sentence that the SRT can then go back into the MKV with `/add-subtitles-to-mkv/` (anchor "add the SRT back to the MKV"). That three-step chain, all in the browser, is what no page-one result offers.
2. **"vtt to srt", "sbv to srt converter online", "convert sbv to srt"** → `/vtt-to-srt/`, `/sbv-to-srt/`. Page one is video-editor vendors' articles, AI-caption vendors' converters (upload), a blogspot page, and one browser-only subtitle site on pages.dev. These are head terms; we won't win them on copy alone. One cheap angle for SBV: the file comes from **YouTube Studio** caption downloads. Make sure the lede says that, and add a FAQ "Why does YouTube give me .sbv?" with how to get .srt instead, only if the guide `youtube-subtitle-upload-error` agrees.
3. **"srt resync", "resync subtitles", "fix subtitle timing"** → whichever of `/sync-subtitles/` / `/fix-subtitle-timing/` survives the merges. Three pages competing for one phrase is part of why Google indexes so few. If both still exist after row 9, the boss should pick one (by impressions: `/fix-subtitle-timing/` 22, `/sync-subtitles/` 11, but sync has the better slug) and 301 the other.
4. **"srt editor"** → `/srt-editor/` 12 impressions. No change beyond the thin check.
5. MKV pages (11-27 brief) stand; no new facts. They have no impressions yet because they are new.

## 3. Links

- Inside: as in 2.1 (SUP → extract → add back).
- Cross-venture: none new this week. The three stayfile links from the 11-20 brief stand.

## 4. Ask the owner can answer (via the CEO)

The 29 "Crawled, currently not indexed" URLs (Search Console → Pages → that reason → the URL list). With the list the boss can merge or improve exactly those pages.
