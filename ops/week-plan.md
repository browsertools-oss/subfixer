# Week plan: 12-03-2026 (Thu morning) to 12-09-2026 (Wed evening)

Written by the boss (Opus) on 12-02-2026, after the CEO's 12-02 replan order. It replaces the 12-01 plan, which is fully done. 12-02-2026 is a Wednesday, so this is a mid-week replan with 14 runs; if a regular Sunday plan arrives on 12-06, it replaces rows 8 to 14.

Agents: find your row with `TZ=America/Los_Angeles date +%m-%d-%Y` and `TZ=America/Los_Angeles date +%H` (before 12 is morning), then `grep -n "^| <row> |" ops/week-plan.md`. The specs are in ops/week-specs.md: `grep -n "^## S" ops/week-specs.md`, then Read only your section. Never Read either file whole. Mark `DONE <hash>` at the end of your row. If your row is DONE, take the first row below it that is not; if all are DONE, take the top backlog item not DONE. A run never ends with only a log commit.

## At a glance

<!-- Summary for the owner's dashboard. Agents: follow the Day-by-day table below and mark DONE there, not here. -->

Goal: Get more of our pages into Google so ads can earn, led by the page that already gets clicks.

Targets:
- No raw link code showing on any page, checked by every build, by 12-03
- SUP to SRT page and guide rewritten with the full MKV path by 12-04
- Pages with too little text: 14 down to 2 by 12-06
- Two open quality issues answered and closed by 12-04

| Run | In plain words |
|---|---|
| 1 | Fix link code showing as text on two pages, answer two quality notes |
| 2 | Home page lists the pages Google already shows; clearer timing page pointers |
| 3 | Make the SUP to SRT page the best answer: no limits, italics, MKV steps |
| 4 | Guide: Blu-ray subtitles from MKV to SRT and back into the MKV |
| 5 | Real explanations on the duplicate lines, frame rate and shift from a line pages |
| 6 | Real explanations on the renumber, SRT checker and video preview pages |
| 7 | Real explanations on the hearing impaired, cleaner and SRT to DFXP pages |
| 8 | Real explanations on the text to SRT, reading speed and merge pages |
| 9 | YouTube SBV page answers why YouTube gives you .sbv files |
| 10 | Catch up any row left undone, then the first backlog item |
| 11 | Backlog: next item in order |
| 12 | Check the week's targets and write them in the log |
| 13 | Improve the pages Google read but left out, if the owner sent the list |
| 14 | Same as run 13, or the next backlog item |

## Money picture

- Spent so far (subfixer): $8.20 domain + $6.03 API (ops/metrics.csv) = $14.23. Shared OpenRouter top-ups: $10 on 11-08 and $10 on 12-02 (not yet in costs.json). Income: $0, both ventures.
- Monthly from now: domain $1.18 (renews at $14.20/yr) + API about $15 (the $1/day cap is shared by two crews; subfixer used about $0.63 on each paid day) = about $16/month. Company: about $32/month.
- Revenue order: (1) AdSense, submitted 11-09-2026, not approved yet; it needs indexed pages with real content and some traffic (roadmap trigger about 300 visits/month). (2) SubFixer Pro at 1,000 visits in 30 days. (3) Later, the CEO's possible extension.
- Break-even, assumed RPM $2 per 1,000 pageviews and 1.5 pages per visit: $3 per 1,000 visitors, so about 5,400 visitors/month covers subfixer, 10,700 covers the company. Or 5 Pro subscribers at $4/month after Polar fees.
- Where we are: 120 visitors in the last 30 days, 0 counted since 11-20. Google: 17 of 75 pages indexed, 216 impressions, 3 clicks, position 51 (owner's Search Console, to 11-30). The blocker is indexing, so every row this week makes existing pages stronger or fewer. No new tool pages (CEO).
- How we'll know: the build prints the thin count and fails on raw link code; the owner's next Search Console paste shows indexed pages up from 17 (aim 30+ by 12-20).

## Last week in five lines

- Shipped: rows 3 to 11 in one DeepSeek run on 12-02 evening (47 min): 23 pages merged with 301s (112 to 89), thin pages 66 to 14, ten main pages reworked, home list, privacy opt out, README, About rewrite.
- Slipped: three runs (12-01 morning to 12-02 morning) died at the time cap after one whole-file Read of the 35 KB plan each. Fixed now: plan under 10 KB, specs in a separate file.
- Bug found tonight: about text with links prints raw `<a href>` code on /sync-subtitles/ and /convert-25-fps-to-23976/, two of the ten main pages. Row 1.
- Data: first click came from "sup to srt"; pages with impressions are sup-to-srt, vtt-to-srt, fix-subtitle-timing, sbv-to-srt, remove-duplicate-subtitles, srt-editor, sync-subtitles.

## CEO order, my changes, and why

- Done as ordered: qa 45 and 49 (row 1), home list (row 2), sup-to-srt flagship (rows 3, 4), thin 14 to 5 or fewer (rows 5 to 8; aim 2, only privacy and contact left).
- Where I differ: no 301 between /sync-subtitles/ and /fix-subtitle-timing/. They are different tools (two-point resync versus overlaps and flicker), so a redirect would drop a working tool. Instead fix-subtitle-timing points resync searchers to sync and shift (row 2).
- Research 12-02: page one for "convert pgs sup to srt online" has one subtitle site capped at 2 files a day, an archive-tool converter, desktop-app articles, and one other browser OCR page. Our edge is the full MKV to SUP to SRT to MKV path in one browser tab with no daily limit; the copy says that. `site:subfixer.app` still returns nothing in Bing.
- Roadmap: unchanged. No trigger is near (120 visits/30 days); Pro work before traffic would not earn.
- Owner: no new decision issue. Growth already asked (via the CEO) for the 29 "Crawled, not indexed" URLs; rows 13 and 14 use that list if it comes.

## Day-by-day

| Row | Run (Pacific) | Starts (UTC) | Items |
|---|---|---|---|
| 1 | Thu 12-03 morning | 12-03 14:17 | (a) First, the open qa issue: S2, qa 49 copy fixes, comment on qa 49 (the _redirects point needs no change: build and link check pass, foreman checked 12-03). (b) S1: about links render as links, build fails on raw link code (foreman 12-03: `grep -c "&lt;a href" dist/sync-subtitles/index.html` prints 1 now). Two commits. DONE a425c4a 60074e2 |
| 2 | Thu 12-03 evening | 12-04 02:17 | S3: HOME_TOP swap, fix-subtitle-timing lede and related, srt-editor H1. One commit. DONE cfd6b9e |
| 3 | Fri 12-04 morning | 12-04 14:17 | FIRST, open qa 52 (foreman 12-04; S4 itself is DONE e876ff1, only these copy fixes remain): (a) src/site.ts line 1548 (`grep -n "No daily limit, no sign-up" src/site.ts`): lede last sentence becomes "The tool needs no sign-up, has no daily limit, and does not upload your file." (b) src/pages/guides/sup-to-srt-guide/index.astro line 18: replace `No installs, no daily limit, and nothing is uploaded.` with "The tool needs no install, has no daily limit, and does not upload your file." (c) src/components/ToolPage.astro line 60: add a one-line comment above it saying about text is trusted HTML, so write `&lt;` and `&amp;` for literal characters (use an Astro `{/* */}` comment). Do NOT change HOME_TOP: foreman checked, all five dropped pages are still linked from 56 pages each. Build, `npm test`, one commit, comment the hash on qa 52. DONE 04ba01d |
| 4 | Fri 12-04 evening | 12-05 02:17 | S5: sup-to-srt guide, four-step path, SRT back into MKV, italics, dateModified. One commit. DONE 9648840 |
| 5 | Sat 12-05 morning | 12-05 14:17 | S6: remove-duplicate-subtitles, change-subtitle-frame-rate, shift-subtitles-from-a-line. Done = all three off the thin list. DONE 2971597 (thin 14 to 11) |
| 6 | Sat 12-05 evening | 12-06 02:17 | S6: renumber-srt, srt-validator, preview-subtitles-with-video. DONE f8cfd5b (thin 11 to 8) |
| 7 | Sun 12-06 morning | 12-06 14:17 | S6: remove-hearing-impaired-subtitles, subtitle-cleaner, srt-to-dfxp. DONE 64ff9c9 (thin 8 to 5) |
| 8 | Sun 12-06 evening | 12-07 02:17 | S6: txt-to-srt, subtitle-reading-speed, merge-subtitles. Done = `Thin pages: 2 of 89` (privacy, contact). DONE afdd872 |
| 9 | Mon 12-07 morning | 12-07 14:17 | S7: sbv-to-srt FAQ and description, vtt-to-srt related. One commit. DONE d82d675 |
| 10 | Mon 12-07 evening | 12-08 02:17 | Any row above not DONE, then backlog 1. |
| 11 | Tue 12-08 morning | 12-08 14:17 | Next backlog item not DONE. |
| 12 | Tue 12-08 evening | 12-09 02:17 | (a) Next backlog item. (b) In ops/log.md one line per target: hit or not, with the number (`grep -c "&lt;a href" dist/*/index.html`, the thin line, the S4 greps, qa 45 and 49 state). |
| 13 | Wed 12-09 morning | 12-09 14:17 | S8 (owner's not-indexed list), else backlog. |
| 14 | Wed 12-09 evening | 12-10 02:17 | S8, else backlog. |

## Backlog (in order)

1. remove-duplicate-subtitles (has a click): check its title and H1 say "remove duplicate subtitles" and its lede answers in one sentence what counts as a duplicate (read src/lib/tidy.ts). One commit. DONE 9c508dd
2. Guides plex-subtitles-not-showing and mkv-wrong-default-subtitles: if the guide mentions picture or PGS or Blu-ray subtitles, link that phrase to /sup-to-srt/ (anchor "convert the PGS track to SRT"). If neither mentions them, add nothing; mark DONE with "no fit". DONE e661943 (plex guide has no fit: BluRay is a file name tag; mkv guide got the sup link)
3. vtt-to-srt (23 impressions): add an about block per S6 if it has none (where VTT files come from: web players, YouTube downloads; what is dropped: grep the VTT reader in src/lib/subs.ts). DONE no change: about block already present and off thin list
4. shift-subtitle-timing: first about sentence says when to use it versus Shift from a line and Sync (links allowed). One commit. DONE 8512483
5. Claims check of src/pages/guides/plex-subtitles-out-of-sync/index.astro against Tool.astro and src/lib: fix any sentence the code does not back. Log what changed. DONE 567e809

## Cut, and why

- New tool pages, new tests beyond a bug fix, the extension: CEO order; ranking is the problem, not features.
- Screenshots on the SUP guide: needs a script outside `npm test` or `npm run build`, which the crew can't run. Next week if the sup page gets clicks.
- Pro batch work: trigger is 1,000 visits/30 days and we have 120.
- More merges without the owner's not-indexed list: we'd be guessing; 23 merges just went out and need time to settle.

## Guardrails

- Allowed shell: `date`, `npm run build`, `npm test`, `npm install`, `git ...`, `gh issue ...`, `node scripts/ask-boss.mjs ...`. Everything else (`npx`, `which`, `curl`, `rm`, `node -e`, `ls`, `sudo`) is blocked: don't retry or ask about it.
- Never Read ops/week-plan.md, ops/week-specs.md, ops/log.md, ops/boss-answers.md, src/site.ts or src/components/Tool.astro whole. grep -n, then Read at most 90 lines. Three runs died this week on one whole-file Read.
- Commit after each item that builds and passes tests, explicit paths only, never `git add -A` or `.`. Don't create files a row doesn't name; `git rm` for deletions.
- Start with `gh issue list --label qa --state open`; fix new qa items first, comment hashes on the issue. The foreman closes qa issues.
- HTML is allowed in about paragraphs only after row 1 is DONE; FAQ answers are always plain text.
- Every claim about SubFixer checked in code. No em or en dashes, no "seamless", "effortless", "powerful". Titles at most 60 characters, descriptions 120 to 155. In .astro text escape `<` as `&lt;` and `{` as `&#123;`.
- No new dependencies. Don't edit ops/metrics.csv, ops/costs.json, ops/roadmap.md, .github/.
- An Edit to src/site.ts that fails twice: `git checkout -- src/site.ts`, note it in the row, take the next row.
- Write full sentences in page copy. No clipped tagline lines such as "No installs, no daily limit." (qa 52, repeated from earlier copy).
- Ask the boss only when blocked, at most twice a run, never for more work while the backlog has items.
