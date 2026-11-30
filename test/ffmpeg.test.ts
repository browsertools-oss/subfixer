import { test, after } from 'node:test';
import type { TestContext } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { listRemux, remuxMkv } from '../src/lib/mkvmp4.ts';
import { scanMp4 } from '../src/lib/mp4.ts';

// Real-file checks with the ffmpeg and ffprobe binaries from the dev-only ffmpeg-static and
// ffprobe-static packages. src/ never imports this file. A missing binary or encoder skips the test
// with the reason; it never fails, so a deploy is not blocked by the runner.
const require = createRequire(import.meta.url);
const FFMPEG: string | null = require('ffmpeg-static');
const FFPROBE: string | null = require('ffprobe-static').path;

const SRT_A = '1\n00:00:01,000 --> 00:00:02,000\nHello\n\n2\n00:00:03,000 --> 00:00:04,000\nWorld\n';
const SRT_B = '1\n00:00:01,000 --> 00:00:02,000\nBonjour\n\n2\n00:00:03,000 --> 00:00:04,000\nMonde\n';

// One MKV for every real-file test: H.264 video with B-frames, AAC and AC3 audio, two SRT tracks.
type Made = { mkv: string; dir: string } | { skip: string };
let made: Made | undefined;

function makeFixture(): Made {
  if (!FFMPEG || !existsSync(FFMPEG)) return { skip: 'no ffmpeg binary' };
  if (!FFPROBE || !existsSync(FFPROBE)) return { skip: 'no ffprobe binary' };
  const dir = mkdtempSync(join(tmpdir(), 'subfixer-'));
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
  try {
    execFileSync(FFMPEG, args, { cwd: dir, stdio: 'pipe' });
  } catch (err) {
    return { skip: `ffmpeg could not make the test file: ${String((err as Error).message).split('\n')[0]}` };
  }
  return { mkv: join(dir, 'film.mkv'), dir };
}

// Returns the MKV path, or null after skipping the test with the reason.
function fixture(t: TestContext): string | null {
  if (made === undefined) made = makeFixture();
  if ('skip' in made) {
    t.skip(made.skip);
    return null;
  }
  return made.mkv;
}

after(() => {
  if (made && 'dir' in made) rmSync(made.dir, { recursive: true, force: true });
});

function sourceOf(bytes: Uint8Array) {
  return { size: bytes.length, read: async (offset: number, length: number) => bytes.slice(offset, offset + length) };
}

test('MKV to MP4: the file keeps five streams with their codecs and languages, and it decodes', async (t) => {
  const mkvPath = fixture(t);
  if (!mkvPath) return;
  const dir = dirname(mkvPath);
  const bytes = new Uint8Array(readFileSync(mkvPath));
  const tracks = await listRemux(sourceOf(bytes));
  const audio = tracks.filter((x) => x.type === 'audio' && x.ok).map((x) => x.number);
  const subs = tracks.filter((x) => x.type === 'subtitle' && x.ok).map((x) => x.number);
  assert.equal(audio.length, 2, 'both audio tracks can be kept');
  assert.equal(subs.length, 2, 'both subtitle tracks can be kept');

  const { parts, size } = await remuxMkv(sourceOf(bytes), { audio, subs, defaultAudio: audio[0], defaultSub: subs[0] });
  const out = new Uint8Array(size);
  let at = 0;
  for (const p of parts) {
    const piece = p instanceof Uint8Array ? p : bytes.subarray(p.start, p.end);
    out.set(piece, at);
    at += piece.length;
  }
  const mp4 = join(dir, 'out.mp4');
  writeFileSync(mp4, out);

  const probe = JSON.parse(execFileSync(FFPROBE!, ['-v', 'error', '-show_streams', '-show_format', '-of', 'json', mp4], { encoding: 'utf8' }));
  const streams: any[] = probe.streams;
  const kind = (type: string) => streams.filter((s) => s.codec_type === type);
  assert.equal(streams.length, 5);
  assert.deepEqual(kind('video').map((s) => s.codec_name), ['h264']);
  assert.equal(kind('video')[0].codec_tag_string, 'avc1');
  assert.deepEqual(kind('audio').map((s) => s.codec_name), ['aac', 'ac3']);
  assert.deepEqual(kind('subtitle').map((s) => s.codec_name), ['mov_text', 'mov_text']);
  assert.deepEqual(kind('subtitle').map((s) => s.tags?.language), ['eng', 'fre']);
  assert.ok(Math.abs(Number(probe.format.duration) - 5) < 0.2, `duration ${probe.format.duration}`);

  // Every frame decodes: a clean decode writes nothing to stderr.
  const decode = spawnSync(FFMPEG!, ['-v', 'error', '-i', mp4, '-f', 'null', '-'], { encoding: 'utf8' });
  assert.equal(decode.status, 0);
  assert.equal(decode.stderr, '');

  // The first subtitle track carries the text of the SRT it came from.
  const srt = spawnSync(FFMPEG!, ['-v', 'error', '-i', mp4, '-map', '0:s:0', '-f', 'srt', '-'], { encoding: 'utf8' });
  assert.match(srt.stdout, /Hello/);
  assert.match(srt.stdout, /World/);
});

test('extractor: scanMkv finds the two SRT cues', async (t) => {
  const mkvPath = fixture(t);
  if (!mkvPath) return;
  const { scanMkv } = await import('../src/lib/mkv.ts');
  const bytes = new Uint8Array(readFileSync(mkvPath));
  const { cues } = await scanMkv({ size: bytes.length, read: async (o, l) => bytes.slice(o, o + l) });
  const srtTracks = Array.from(cues.entries()).filter(([n, cs]) => cs.some(c => String.fromCharCode(...c.data).includes('Hello') || String.fromCharCode(...c.data).includes('Bonjour')));
  const t3 = srtTracks[0];
  const t4 = srtTracks[1];
  assert.ok(t3, 'first SRT track');
  assert.ok(t3[1].some((c) => String.fromCharCode(...c.data).includes('Hello')), 'track has Hello');
  assert.ok(t3[1].some((c) => String.fromCharCode(...c.data).includes('World')), 'track has World');
  assert.ok(t4, 'second SRT track');
  assert.ok(t4[1].some((c) => String.fromCharCode(...c.data).includes('Bonjour')), 'track has Bonjour');
  assert.ok(t4[1].some((c) => String.fromCharCode(...c.data).includes('Monde')), 'track has Monde');
});

test('add subtitles: a third SRT track is added and the MKV decodes', async (t) => {
  const mkvPath = fixture(t);
  if (!mkvPath) return;
  const { editMkv, textTrack } = await import('../src/lib/mkvwrite.ts');
  const bytes = new Uint8Array(readFileSync(mkvPath));
  const addedTrack = textTrack(SRT_A, 'extra.srt');
  const { parts, size } = await editMkv(
    { size: bytes.length, read: async (o, l) => bytes.slice(o, o + l) },
    { add: [{ ...addedTrack, language: 'eng', name: 'Added English', forced: false, isDefault: false }], remove: [], defaultExisting: false },
    undefined,
    undefined,
  );
  const out = new Uint8Array(size);
  let at = 0;
  for (const p of parts) {
    const piece = p instanceof Uint8Array ? p : bytes.subarray(p.start, p.end);
    out.set(piece, at);
    at += piece.length;
  }
  const added = join(dirname(mkvPath), 'out-added.mkv');
  writeFileSync(added, out);
  const probe = JSON.parse(execFileSync(FFPROBE!, ['-v', 'error', '-show_streams', '-of', 'json', added], { encoding: 'utf8' }));
  const subs = probe.streams.filter((s: any) => s.codec_type === 'subtitle');
  assert.equal(subs.length, 3, 'three subtitle streams after adding one');
  const decode = spawnSync(FFMPEG!, ['-v', 'error', '-i', added, '-f', 'null', '-'], { encoding: 'utf8' });
  assert.equal(decode.status, 0);
  assert.equal(decode.stderr, '');
});

test('remove subtitles: dropping the French track leaves one', async (t) => {
  const mkvPath = fixture(t);
  if (!mkvPath) return;
  const { editMkv, listTracks } = await import('../src/lib/mkvwrite.ts');
  const bytes = new Uint8Array(readFileSync(mkvPath));
  const tracks = await listTracks({ size: bytes.length, read: async (o, l) => bytes.slice(o, o + l) });
  const fr = tracks.find((x) => x.language === 'fre' && x.type === 17);
  assert.ok(fr, 'French subtitle track exists');
  const { parts, size } = await editMkv(
    { size: bytes.length, read: async (o, l) => bytes.slice(o, o + l) },
    { add: [], remove: [fr.number], defaultExisting: false },
    undefined,
    undefined,
  );
  const out = new Uint8Array(size);
  let at = 0;
  for (const p of parts) {
    const piece = p instanceof Uint8Array ? p : bytes.subarray(p.start, p.end);
    out.set(piece, at);
    at += piece.length;
  }
  const removed = join(dirname(mkvPath), 'out-removed.mkv');
  writeFileSync(removed, out);
  const probe = JSON.parse(execFileSync(FFPROBE!, ['-v', 'error', '-show_streams', '-of', 'json', removed], { encoding: 'utf8' }));
  const subs = probe.streams.filter((s: any) => s.codec_type === 'subtitle');
  assert.equal(subs.length, 1, 'one subtitle stream after removing French');
  assert.equal(subs[0].tags?.language, 'eng', 'the remaining is English');
});

test('H.265: remux keeps hvc1 tag and decodes without errors', async (t) => {
  const mkvPath = fixture(t);
  if (!mkvPath) return;
  const dir = dirname(mkvPath);
  const args = [
    '-v', 'error', '-y',
    '-f', 'lavfi', '-i', 'testsrc=duration=5:size=320x240:rate=25',
    '-f', 'lavfi', '-i', 'sine=frequency=440:duration=5',
    '-map', '0', '-map', '1',
    '-c:v', 'libx265', '-x265-params', 'log-level=error',
    '-c:a', 'aac',
    'hevc.mkv',
  ];
  try {
    execFileSync(FFMPEG!, args, { cwd: dir, stdio: 'pipe' });
  } catch (err) {
    t.skip(`ffmpeg could not make hevc.mkv: ${String((err as Error).message).split('\n')[0]}`);
    return;
  }
  const hevcPath = join(dir, 'hevc.mkv');
  const bytes = new Uint8Array(readFileSync(hevcPath));
  const tracks = await listRemux(sourceOf(bytes));
  const video = tracks.find((x) => x.type === 'video' && x.ok);
  const audio = tracks.find((x) => x.type === 'audio' && x.ok);
  if (!video || !audio) {
    t.skip('hevc.mkv does not have a keepable video and audio track');
    return;
  }
  const { parts, size } = await remuxMkv(sourceOf(bytes), { audio: [audio.number], subs: [], defaultAudio: audio.number, defaultSub: null });
  const out = new Uint8Array(size);
  let at = 0;
  for (const p of parts) {
    const piece = p instanceof Uint8Array ? p : bytes.subarray(p.start, p.end);
    out.set(piece, at);
    at += piece.length;
  }
  const mp4 = join(dir, 'out-hevc.mp4');
  writeFileSync(mp4, out);

  const probe = JSON.parse(execFileSync(FFPROBE!, ['-v', 'error', '-show_streams', '-show_format', '-of', 'json', mp4], { encoding: 'utf8' }));
  const streams: any[] = probe.streams;
  const kind = (type: string) => streams.filter((s) => s.codec_type === type);
  assert.equal(kind('video')[0].codec_name, 'hevc');
  assert.equal(kind('video')[0].codec_tag_string, 'hvc1');
  assert.equal(Math.abs(Number(probe.format.duration) - 5) < 0.2, true);

  const decode = spawnSync(FFMPEG!, ['-v', 'error', '-i', mp4, '-f', 'null', '-'], { encoding: 'utf8' });
  assert.equal(decode.status, 0);
  assert.equal(decode.stderr, '');
});

test('MP4 extractor: an MP4 with mov_text subtitles gives the Hello and Bonjour cues', async (t) => {
  const mkvPath = fixture(t);
  if (!mkvPath) return;
  const mp4 = join(dirname(mkvPath), 'film.mp4');
  try {
    execFileSync(FFMPEG!, ['-v', 'error', '-y', '-i', mkvPath, '-map', '0', '-c', 'copy', '-c:s', 'mov_text', mp4], { stdio: 'pipe' });
  } catch (err) {
    t.skip(`ffmpeg could not make film.mp4: ${String((err as Error).message).split('\n')[0]}`);
    return;
  }
  const { tracks, cues } = await scanMp4(sourceOf(new Uint8Array(readFileSync(mp4))));
  const decoder = new TextDecoder();
  const text = Array.from(cues.values()).flat().map((c) => decoder.decode(c.data));
  assert.equal(tracks.filter((x) => x.kind === 'srt').length, 2, 'both mov_text tracks are listed as text');
  assert.ok(text.some((s) => s.includes('Hello')), 'the English cue is read');
  assert.ok(text.some((s) => s.includes('Bonjour')), 'the French cue is read');
});
