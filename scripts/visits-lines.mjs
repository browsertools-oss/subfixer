// Formats Cloudflare's visit answer for the daily report, so a missing row and a real 0 look different.
// seen: { "YYYY-MM-DD": visits } or null. today: "YYYY-MM-DD" (UTC). Returns one string per finished day, oldest first.
export function visitLines(seen, today, days = 7, note = '') {
  if (!seen) return [`no answer${note ? ' (' + note + ')' : ''}`];
  const out = [];
  for (let i = days; i >= 1; i--) {
    const d = new Date(Date.parse(today + 'T00:00:00Z') - i * 864e5).toISOString().slice(0, 10);
    out.push(`${d}: ${d in seen ? seen[d] : 'no row'}`);
  }
  return out;
}

// groups: Cloudflare rows like { sum: { visits }, dimensions: { requestPath } }. Returns "a 12, b 3" for the top n.
export function topList(groups, key, n = 10) {
  const by = {};
  for (const g of groups ?? []) {
    const k = g?.dimensions?.[key] ?? '(none)';
    by[k] = (by[k] ?? 0) + (g?.sum?.visits ?? 0);
  }
  const top = Object.entries(by).sort((a, b) => b[1] - a[1]).slice(0, n);
  return top.length ? top.map(([k, v]) => `${k} ${v}`).join(', ') : 'none';
}
