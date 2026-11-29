import { listRemux } from '/home/runner/work/subfixer/subfixer/src/lib/mkvmp4.ts';
import { avMkv } from '/home/runner/work/subfixer/subfixer/test/mkv-fixture.ts';

function sourceOf(bytes: Uint8Array) {
  return { size: bytes.length, read: async (o, l) => bytes.slice(o, o + l) };
}

const bytes = avMkv();
const tracks = await listRemux(sourceOf(bytes));
for (const t of tracks) {
  console.log(`track ${t.number}: type=${t.type}, codec=${t.codec}, label=${t.label}, ok=${t.ok}, reason=${t.reason}`);
}