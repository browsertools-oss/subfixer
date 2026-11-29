import { scanMkv, listTracks } from '/home/runner/work/subfixer/subfixer/src/lib/mkv.ts';
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const require = createRequire(import.meta.url);
const FFMPEG = require('ffmpeg-static');
const FFPROBE = require('ffprobe-static').path;

const SRT_A = '1\n00:00:01,000 --> 00:00:02,000\nHello\n\n2\n00:00:03,000 --> 00:00:04,000\nWorld\n';
const SRT_B = '1\n00:00:01,000 --> 00:00:02,000\nBonjour\n\n2\n00:00:03,000 --> 00:00:04,000\nMonde\n';

const dir = mkdtempSync(join(tmpdir(), 'subfixer-check-'));
writeFileSync(join(dir, 'a.srt'), SRT_A);
writeFileSync(join(dir, 'b.srt'), SRT_B);

const args = [
  '-v', 'error', '-y',
  '-f', 'lavfi', '-i', 'testsrc=duration=5:size=320x240:rate=25',
  '-f', 'lavfi', '-i', 'sine=frequency=440:duration=5',
  '-f', 'lavfi', '-i', 'sine=frequency=660:duration=5',
  '-i', 'a.srt', '-i', 'b.srt',
  '-map', '0', '-map', '1', '-map', '2', '-map', '3', '-map', '4',
  '-c:v', 'libx264', '-pix_fmt', 'yuv420p',
  '-c:a:0', 'aac', '-c:a:1', 'ac3',
  '-c:s', 'srt',
  '-metadata:s:a:0', 'language=eng', '-metadata:s:a:1', 'language=fre',
  '-metadata:s:s:0', 'language=eng', '-metadata:s:s:1', 'language=fre',
  'film.mkv',
];

execFileSync(FFMPEG!, args, { cwd: dir, stdio: 'pipe' });

const mkvPath = join(dir, 'film.mkv');
const bytes = new Uint8Array(readFileSync(mkvPath));

console.log('=== scanMkv ===');
const scan = await scanMkv({ size: bytes.length, read: async (o, l) => bytes.slice(o, o + l) });
console.log('tracks:', Array.from(scan.cues.keys()));
for (const [num, cues] of scan.cues) {
  console.log(`track ${num}: ${cues.length} cues, first: ${String.fromCharCode(...cues[0].data).slice(0, 50)}`);
}

console.log('\n=== listTracks ===');
const tracks = await listTracks({ size: bytes.length, read: async (o, l) => bytes.slice(o, o + l) });
for (const t of tracks) {
  console.log(`track ${t.number}: type=${t.type}, kind=${t.kind}, language=${t.language}, codec=${t.codec}`);
}

const probe = JSON.parse(execFileSync(FFPROBE!, ['-v', 'error', '-show_streams', '-of', 'json', mkvPath], { encoding: 'utf8' }));
console.log('\n=== ffprobe ===');
for (const s of probe.streams) {
  console.log(`stream ${s.index}: type=${s.codec_type}, codec=${s.codec_name}, lang=${s.tags?.language}`);
}

rmSync(dir, { recursive: true, force: true });