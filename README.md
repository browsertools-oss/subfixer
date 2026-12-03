# SubFixer

SubFixer (https://subfixer.app) fixes and converts subtitle files and the subtitle tracks inside MKV and MP4 videos, in the browser. Files are read on the visitor's own computer and are not uploaded.

## Tools

### Timing

- [Shift subtitle timing: delay or advance every line](https://subfixer.app/shift-subtitle-timing/)
- [Convert subtitles from 25 to 23.976 fps](https://subfixer.app/convert-25-fps-to-23976/)
- [Change subtitle frame rate](https://subfixer.app/change-subtitle-frame-rate/)
- [Sync subtitles online by two lines](https://subfixer.app/sync-subtitles/)
- [Shift subtitles from one line onward](https://subfixer.app/shift-subtitles-from-a-line/)
- [Fix overlapping and flickering subtitles](https://subfixer.app/fix-subtitle-timing/)
- [Watch subtitles on your video and fix the sync](https://subfixer.app/preview-subtitles-with-video/)

### Text

- [Fix subtitle encoding: garbled letters back to normal](https://subfixer.app/fix-subtitle-encoding/)
- [Remove hearing-impaired text](https://subfixer.app/remove-hearing-impaired-subtitles/)
- [Edit subtitle lines](https://subfixer.app/srt-editor/)
- [Check a subtitle file for errors](https://subfixer.app/srt-validator/)
- [Clean up subtitles](https://subfixer.app/subtitle-cleaner/)
- [Check subtitle reading speed](https://subfixer.app/subtitle-reading-speed/)
- [Find and replace in subtitle files](https://subfixer.app/find-and-replace-subtitles/)
- [Remove duplicate subtitle lines](https://subfixer.app/remove-duplicate-subtitles/)
- [Renumber an SRT file](https://subfixer.app/renumber-srt/)

### Convert

- [Convert SRT to VTT](https://subfixer.app/srt-to-vtt/)
- [Convert VTT to SRT](https://subfixer.app/vtt-to-srt/)
- [Convert ASS or SSA to SRT](https://subfixer.app/ass-to-srt/)
- [Convert YouTube SBV to SRT](https://subfixer.app/sbv-to-srt/)
- [Convert YouTube SBV to VTT](https://subfixer.app/sbv-to-vtt/)
- [Convert ASS or SSA to VTT](https://subfixer.app/ass-to-vtt/)
- [Convert SSA to ASS](https://subfixer.app/ssa-to-ass/)
- [Convert VTT to ASS](https://subfixer.app/vtt-to-ass/)
- [Convert SRT to plain text](https://subfixer.app/srt-to-txt/)
- [Convert VTT to plain text](https://subfixer.app/vtt-to-txt/)
- [Convert subtitles to Word](https://subfixer.app/srt-to-word/)
- [Convert subtitles to Excel](https://subfixer.app/srt-to-excel/)
- [Convert subtitles to CSV](https://subfixer.app/srt-to-csv/)
- [Fix or convert many subtitle files at once](https://subfixer.app/batch-convert-subtitles/)
- [Convert MicroDVD .sub to SRT](https://subfixer.app/microdvd-sub-to-srt/)
- [Convert SRT to ASS](https://subfixer.app/srt-to-ass/)
- [Convert SRT to SSA](https://subfixer.app/srt-to-ssa/)
- [Convert SRT to DFXP](https://subfixer.app/srt-to-dfxp/)
- [Convert SRT to YouTube SBV](https://subfixer.app/srt-to-sbv/)
- [Convert SRT to TTML](https://subfixer.app/srt-to-ttml/)
- [Convert SAMI .smi to SRT](https://subfixer.app/smi-to-srt/)
- [Convert TTML to SRT](https://subfixer.app/ttml-to-srt/)
- [Convert DFXP to SRT](https://subfixer.app/dfxp-to-srt/)
- [Convert XML subtitles to SRT](https://subfixer.app/xml-to-srt/)
- [Convert LRC to SRT](https://subfixer.app/lrc-to-srt/)
- [Convert STL to SRT](https://subfixer.app/stl-to-srt/)
- [Convert Blu-ray SUP subtitles to SRT](https://subfixer.app/sup-to-srt/)
- [Turn a text transcript into SRT subtitles](https://subfixer.app/txt-to-srt/)
- [Turn a text transcript into VTT captions](https://subfixer.app/txt-to-vtt/)
- [Merge two subtitle files into one](https://subfixer.app/merge-subtitles/)

## Video files

- [Extract subtitles from an MKV file](https://subfixer.app/extract-subtitles-from-mkv/)
- [Extract subtitles from an MP4 file](https://subfixer.app/extract-subtitles-from-mp4/)
- [Add subtitles to an MKV file](https://subfixer.app/add-subtitles-to-mkv/)
- [Remove subtitle tracks from an MKV file](https://subfixer.app/remove-subtitles-from-mkv/)
- [Convert MKV to MP4 without re-encoding](https://subfixer.app/mkv-to-mp4/)

## Guides

[All guides](https://subfixer.app/guides/)

- [Why subtitles go out of sync, and which fix to use](https://subfixer.app/guides/subtitles-out-of-sync/)
- [SRT, VTT and ASS: what is the difference?](https://subfixer.app/guides/srt-vtt-ass/)
- [SRT numbers skipped or out of order? Renumber it](https://subfixer.app/guides/srt-numbers-out-of-order/)
- [PGS subtitles won't show? Convert them to SRT](https://subfixer.app/guides/sup-to-srt-guide/)
- [VLC not showing subtitles? Check these five things](https://subfixer.app/guides/vlc-subtitles-not-showing/)
- [Plex not finding your SRT? Fix the name and the file](https://subfixer.app/guides/plex-subtitles-not-showing/)
- [Plex subtitles out of sync: fix the file for good](https://subfixer.app/guides/plex-subtitles-out-of-sync/)
- [Subtitles show Ã© or boxes instead of letters: the fix](https://subfixer.app/guides/subtitles-weird-characters/)
- [23.976 vs 25 fps: why subtitles drift, and the fix](https://subfixer.app/guides/23976-vs-25-fps-subtitles/)
- [VLC subtitle delay: save the fix into the file](https://subfixer.app/guides/vlc-subtitle-delay/)

## How it is tested

`npm test` runs unit tests on the format readers and writers, browser tests that open the built pages in Chrome with a sample file, and tests that make real MKV and MP4 files with ffmpeg and check the output with ffprobe. The browser tests are in test/browser.test.ts and the real-file tests are in test/ffmpeg.test.ts. Browser and ffmpeg tests skip when Chrome or the binary is missing.

## Build

```
npm install
npm test
npm run build
```

The build writes the site to `dist/`.
