// Report: pages with under 250 words of their own text. Own = words in a run of 5 that at most one other page also has.
// Nav, footer, scripts and styles are not counted. Usage: node scripts/thin-pages.mjs dist. Always exits 0.
import fs from 'node:fs';
import path from 'node:path';
const root = path.resolve(process.argv[2] || 'dist');
const files = [];
(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name === 'index.html') files.push(p);
  }
})(root);
const pages = files.map((p) => {
  const h = fs.readFileSync(p, 'utf8');
  let b = (h.match(/<main[^>]*>([\s\S]*)<\/main>/) || [null, h])[1];
  b = b.replace(/<(script|style|nav)[^>]*>[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/g, ' ');
  const w = b.toLowerCase().split(/\s+/).filter((x) => /[a-z0-9]/.test(x));
  const sh = [];
  for (let i = 0; i + 5 <= w.length; i++) sh.push(w.slice(i, i + 5).join(' '));
  const rel = path.relative(root, path.dirname(p)).split(path.sep).join('/');
  return { url: rel ? `/${rel}/` : '/', w, sh };
});
const freq = new Map();
for (const pg of pages) for (const s of new Set(pg.sh)) freq.set(s, (freq.get(s) || 0) + 1);
const thin = [];
for (const pg of pages) {
  const own = new Array(pg.w.length).fill(false);
  pg.sh.forEach((s, i) => { if (freq.get(s) <= 2) for (let k = i; k < i + 5; k++) own[k] = true; });
  const n = own.filter(Boolean).length;
  if (n < 250) thin.push([n, pg.url]);
}
thin.sort((a, b) => a[0] - b[0]);
for (const [n, url] of thin) console.log(`${String(n).padStart(4)}  ${url}`);
console.log(`Thin pages: ${thin.length} of ${pages.length} (under 250 words of their own)`);
