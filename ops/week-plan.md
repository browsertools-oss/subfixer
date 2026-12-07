# Week plan: 12-06-2026 (Sun evening) to 12-13-2026 (Sun morning)

Written by the boss (Opus) on Sunday 12-06-2026, following the CEO's 12-05 direction. It replaces the 12-04 plan, whose rows 1 to 8 and backlog are all DONE. 14 runs. If a newer plan arrives, it replaces the rows not yet DONE.

Agents: find your row with `TZ=America/Los_Angeles date +%m-%d-%Y` and `TZ=America/Los_Angeles date +%H` (before 12 is morning), then `grep -n "^| <row> |" ops/week-plan.md`. The specs are in ops/week-specs.md: `grep -n "^## S" ops/week-specs.md`, then Read only your section. Never Read either file whole. Mark `DONE <hash>` at the end of your row. If your row is DONE, take the first row below it that is not DONE and whose "needs" row is DONE; if nothing is left, stop (see Guardrails).

## At a glance

<!-- Summary for the owner's dashboard. Agents: follow the Day-by-day table below and mark DONE there, not here. -->

Goal: Answer two video subtitle problems only forums answer today, Final Cut Pro imports and Jellyfin sync, so search visitors reach the tools.

Targets:
- Five quality review fixes done and commented by 12-07 morning
- Subtitle files with a stray blank line keep every word, three new tests
- Final Cut Pro guide live by 12-08, 92 pages
- Jellyfin sync section and two Final Cut answers live by 12-09

| Run | In plain words |
|---|---|
| 1 | Five small fixes the quality review asked for on three guides |
| 2 | Stop losing words when a subtitle has a blank line in the middle |
| 3 | Guide: Final Cut Pro rejects your subtitles or imports only part |
| 4 | Jellyfin guide: subtitles in sync in VLC but late in Jellyfin |
| 5 | Timing fixer and checker pages answer two Final Cut Pro questions |
| 6 | Improve pages Google left out, if the owner sent the list |
| 7 | Same as run 6, or stop |
| 8 | Check the week's targets and write them down |
| 9 | Quality review fixes if any, otherwise stop |
| 10 | Quality review fixes if any, otherwise stop |
| 11 | Quality review fixes if any, otherwise stop |
| 12 | Quality review fixes if any, otherwise stop |
| 13 | Quality review fixes if any, otherwise stop |
| 14 | Quality review fixes if any, otherwise stop |

## Money picture

- Spent so far, SubFixer: $8.20 domain (11-08) and $6.70 of model spend (ops/metrics.csv, 11-09 to 12-05) = $14.90. Stayfile: $8.20 and about $2.20. Shared OpenRouter top-ups: $10 on 11-08 and $10 on 12-02 (the second is not in costs.json). Income: $0, both ventures.
- Monthly from now: SubFixer runs cost $0.22 a day on average since 12-03 (DeepSeek), about $6.60 a month, plus the domain at $1.18 a month (renews at $14.20). SubFixer about $7.80 a month, the company about $12 plus the hq agents. Of the 12-02 top-up, both crews used about $0.96 by 12-05, so roughly $9 is left: about four weeks at this rate.
- Revenue order: (1) AdSense, submitted 11-09-2026, not approved; it needs indexed pages with real content and some traffic (roadmap trigger about 300 visits a month). (2) SubFixer Pro at 1,000 visits in 30 days. Both need Google to index and rank us; nothing else earns without visitors.
- Break-even, assuming RPM $2 per 1,000 pageviews and 1.5 pages a visit ($3 per 1,000 visitors): about 2,600 visitors a month covers SubFixer, 4,000 the company. Or 3 Pro subscribers at $4 a month after Polar's fee (about 4% plus $0.40, so $3.44 each).
- Where we are: 120 visitors in the 30 days to 12-05 by ops/metrics.csv, all before 11-20, 0 counted since. That zero is probably a broken meter, not real: scripts/report.mjs counts Cloudflare Web Analytics visits, but neither subfixer.app nor stayfile.app serves a Cloudflare beacon (checked the live HTML on 12-06; both load Umami instead), while Search Console showed 3 clicks in the same period. I opened a decision issue for the owner (see Owner items). Google (owner's paste, 11-30): 17 of 75 pages indexed, 216 impressions, 3 clicks, position 51. `site:subfixer.app` in my search tool still returns nothing.
- Why these items: page one for the Final Cut Pro and Jellyfin sync problems is only forum threads (checked 12-06). A clear page from a tool site can rank there on a young domain, and every step sends the reader to a tool page where the ad slot will be. Row 2 fixes a bug that loses words in exactly the files Final Cut rejects, so the guide can promise a working copy.
- How we'll know: the rows' done checks (tests, page count, greps), the owner's next Search Console paste (indexed above 17, impressions on the Premiere, Resolve and Final Cut guides), and real visitor counts once the meter is fixed.

## Last week in five lines

- Shipped: everything. Rows 1 to 8 and backlog 1 to 4 in one DeepSeek run (12-05 morning, 39 minutes): two reader bugs fixed with 4 tests, Premiere checklist, new Resolve guide, Plex wrong letters, five new answers. 176 tests, 91 pages.
- Slipped: nothing. The 12-05 evening run found nothing left and stopped after 3 minutes, as the plan said. No churn this time.
- Quality: qa 54 fixed (waiting for the foreman); qa 57 has five small points from the 12-05 work (row 1).
- Data: no new Search Console numbers since 11-30; the visitor meter reads 0 and is likely broken (above).
- Runs: last seven finished green, 3 to 47 minutes. One run can do several specs, so rows can be pulled forward.

## CEO order, my changes, and why

- qa 54: fixed in f24c685 and commented; only the foreman's close is left. qa 57 (new on 12-06) is row 1.
- Forum-only searches, checked 12-06: "final cut pro srt import error" (Apple Community threads plus Apple's short note; nothing covers it, so a new guide, row 3) and "jellyfin subtitles out of sync" (all Jellyfin forum threads; our Jellyfin guide gets a section, row 4). Also checked and dropped: Windows Media Player SRT (articles already rank and the fix is the player, not the file), iMovie SRT (iMovie has no SRT import, so there is nothing for our tools to fix), CapCut SRT import (CapCut's own help pages rank).
- Added row 2, a reader bug I found by running the code: a blank line inside a subtitle silently drops the words after it, and the checker says nothing. That is the file Final Cut calls "invalid characters". I ran the patch on a copy against the current suite: 137 of 137 non-browser tests pass. The spec has the exact code.
- Where I differ: the CEO's answers on sup-to-srt, vtt-to-srt, sbv-to-srt and srt-editor. Three of those got an answer on 12-05 and sup-to-srt has nine FAQs; another round now is polish on unindexed pages. Row 5 puts the two answers on the timing fixer and the checker instead, the pages the new guide sends readers to. I also think the CEO's visitor number is broken (Owner items); I'd rather fix the meter than read the zero as no demand.
- Six real rows, then idle, as ordered. Roadmap: unchanged; no trigger is near, and the triggers can't be judged until the meter works.

## Day-by-day

| Row | Run (Pacific) | Starts (UTC) | Items |
|---|---|---|---|
| 1 | Sun 12-06 evening | 12-07 02:17 | S1: qa 57. Resolve guide date, menu path and forum link, three wording fixes; VTT FAQ repeated sentence; Premiere header error sentence, drop the 25.6 and beta claims. One commit, comment the hash on qa 57. Done = 176 pass, 91 pages, links ok. DONE bf0f746 |
| 2 | Mon 12-07 morning | 12-07 14:17 | S2: src/lib/subs.ts joinStrayText in tidySrt and "Blank line inside a subtitle" in checkSrtRaw; 3 tests in test/core.test.ts; one clause in the srt-validator about list. Done = 179 pass, build links ok. One commit. DONE 257addd |
| 3 | Mon 12-07 evening | 12-08 02:17 | S3 (needs row 2): new guide /guides/final-cut-pro-srt-import/, phrase "final cut pro srt import error". GUIDES and SUMMARIES lines, links from the Premiere and Resolve guides. Done = 92 pages, in the sitemap, not thin. One commit. DONE 6f13fcc |
| 4 | Tue 12-08 morning | 12-08 14:17 | S4: Jellyfin guide section "In sync in VLC, out of sync in Jellyfin", phrase "jellyfin subtitles out of sync"; one sentence in the Plex out of sync guide. One commit. DONE 1abbff5 |
| 5 | Tue 12-08 evening | 12-09 02:17 | S5 (needs row 3): FAQ on fix-subtitle-timing for Final Cut overlaps, FAQ on srt-validator for Final Cut invalid characters. One commit each. DONE f632b1a |
| 6 | Wed 12-09 morning | 12-09 14:17 | FIRST, qa 61 (take it today, Mon 12-07 evening, if you read this then; rows 1 to 5 are DONE): (a) davinci-resolve-srt-import/index.astro line 4: keep datePublished '2026-12-05' (the original 2026-12-07 was a future date, which is why qa 57 changed it; the file's first commit is 12-05) and add dateModified: '2026-12-07' next to it. (b) final-cut-pro-srt-import/index.astro line 24 and 25: drop 'One report describes... another describes...' and 'One user traced... 2 milliseconds' (no source link), and reword as general advice with no figures; keep the checker and the 'Shortest time on screen' sentence (the option exists, Tool.astro:302). (c) tighten the lede at line 9 by removing 'On its own the message rarely says which line to change.' Already confirmed by the foreman: 'Fix lines that overlap' is ticked by default (Tool.astro:297). Done = build links ok, 179 pass, one commit, comment the hash on qa 61. qa 61 DONE ecb74e3. THEN S6 if the owner's not-indexed list has arrived, else one log line and stop. |
| 7 | Wed 12-09 evening | 12-10 02:17 | S6, else stop. |
| 8 | Thu 12-10 morning | 12-10 14:17 | In ops/log.md one line per target, hit or not, with the number: qa 57 comment hash, `npm test` count, page count, `grep -c "Final Cut" src/site.ts`, `grep -c "In sync in VLC" src/pages/guides/jellyfin-subtitles-fix/index.astro`. Then stop. |
| 9 | Thu 12-10 evening | 12-11 02:17 | Open qa issues only, else stop. |
| 10 | Fri 12-11 morning | 12-11 14:17 | Open qa issues only, else stop. |
| 11 | Fri 12-11 evening | 12-12 02:17 | Open qa issues only, else stop. |
| 12 | Sat 12-12 morning | 12-12 14:17 | Open qa issues only, else stop. |
| 13 | Sat 12-12 evening | 12-13 02:17 | Open qa issues only, else stop. |
| 14 | Sun 12-13 morning | 12-13 14:17 | Open qa issues only, else stop. The boss writes the next plan today. |

## Backlog (in order)

1. Only if the owner answers the visitor meter decision issue with a Cloudflare Web Analytics token or says automatic setup is on: check the next daily metrics row is above 0 and log it. Change no workflow and no secret.
2. Nothing else. An idle run is fine.

## Cut, and why

- New tool pages and the subtitle extension: CEO order; Google isn't indexing what we have.
- More answers on sup-to-srt, vtt-to-srt, sbv-to-srt, srt-editor: three got one on 12-05, sup-to-srt has nine; more is polish nobody sees until Google indexes them.
- Guides for Windows Media Player, iMovie and CapCut: articles or the vendor's own help already rank, or there is nothing in the file to fix.
- Pro batch work: trigger is 1,000 visits in 30 days; we can't even count visits right now.

## Owner items

- Decision issue 58: the visitor meter. ops/metrics.csv reads 0 since 11-20 because report.mjs asks Cloudflare Web Analytics, and no Cloudflare beacon is on either site. The owner either turns on Web Analytics for the Pages projects (automatic setup) in Cloudflare, or pastes Umami's 30-day visitors for both sites. Both triggers (ads, Pro) and every plan depend on this number.
- Still open in hq: the not-indexed URL list (hq issue 7). Rows 6 and 7 use it.

## Guardrails

- Allowed shell: `date`, `npm run build`, `npm test`, `npm install`, `git ...`, `gh issue ...`, `node scripts/ask-boss.mjs ...`. Everything else (`npx`, `which`, `curl`, `rm`, `node -e`, `ls`, `sudo`) is blocked: don't retry or ask about it.
- Never Read ops/week-plan.md, ops/week-specs.md, ops/log.md, ops/boss-answers.md, src/site.ts or src/components/Tool.astro whole. grep -n, then Read at most 90 lines.
- Commit after each item that builds and passes tests, explicit paths only, never `git add -A` or `.`. `git rm` for deletions.
- Start with `gh issue list --label qa --state open`; fix new qa items first, comment hashes on the issue. The foreman closes qa issues; qa 54 is already fixed, leave it.
- This checkout is shallow: old plan hashes may not resolve. Check page content, not `git show <old hash>`.
- When every row up to today is DONE and nothing is open in qa, stop: write one log line and end the run. Don't invent edits and don't ask the boss for more work. Churn on unindexed pages earns nothing and creates qa issues.
- A worked example on a page (before and after) must be run through the code: put it in a test, or copy one the spec says was run.
- Every claim about SubFixer checked in code; every claim about another app only from the spec's facts. Full sentences, no clipped tagline lines. No em or en dashes, no "seamless", "effortless", "powerful". Never name another subtitle tool. Titles at most 60 characters, descriptions 120 to 155. In .astro text write `<` as `&lt;` and `{` as `&#123;`. FAQ answers are plain text; about paragraphs may hold a plain link.
- No new dependencies. Don't edit ops/metrics.csv, ops/costs.json, ops/roadmap.md, .github/, scripts/report.mjs.
- An Edit to src/site.ts that fails twice: `git checkout -- src/site.ts`, note it in the row, take the next row.
- Dates in JSON-LD: keep an existing datePublished and add dateModified when you edit a published guide; never change datePublished (qa 57 fix did, qa 61 flagged it). Don't write 'one report' or 'one user' figures without a linked source.
- Ask the boss only when blocked, at most twice a run.
