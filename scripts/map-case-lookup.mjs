import { readFileSync, writeFileSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';

const root = 'docs/mapa';
const dir = join(root, 'case-lookup');
const index = JSON.parse(readFileSync(join(root, 'case-index.json'), 'utf8'));
if (!Array.isArray(index.entries) || index.entries.length !== index.count ||
    !Array.isArray(index.duplicates) || !Array.isArray(index.missing) ||
    index.duplicates.length || index.missing.length)
  throw new Error('Invalid map index; refusing to generate lookup.');
const normalize = s => String(s ?? '').normalize('NFKD').replace(/\p{M}/gu, '')
  .toLowerCase().replace(/ł/g, 'l').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const urls = s => (Array.isArray(s) ? s : []).filter(v => typeof v === 'string' && /^https?:\/\//i.test(v));
const canonical = s => {
  try { const u = new URL(s); u.hash = ''; for (const k of [...u.searchParams.keys()]) if (/^utm_|^(fbclid|gclid)$/i.test(k)) u.searchParams.delete(k); return u.href.replace(/\/$/, ''); }
  catch { return ''; }
};
const validCountry = c => typeof c === 'string' && /^[A-Z0-9]{2,3}$/.test(c);
const ids = new Set();
const groups = new Map();
for (const e of index.entries) {
  if (!e.id || ids.has(e.id) || !validCountry(e.country)) throw new Error('Invalid or repeated ID / country: ' + e.id);
  ids.add(e.id);
  if (!groups.has(e.country)) groups.set(e.country, []);
  groups.get(e.country).push({ id: e.id, title: e.title ?? '', years: e.years ?? [], source: urls(e.source) });
}
if (process.argv[2] === '--check') {
  const candidates = JSON.parse(readFileSync(process.argv[3], 'utf8'));
  if (!Array.isArray(candidates)) throw new Error('Expected array of candidates');
  const results = [];
  const allEntries = [...index.entries];
  for (const c of candidates) {
    if (!c.id || !validCountry(c.country) || !normalize(c.title) || !urls(c.source).length)
      throw new Error('Candidate requires id, country, title and source URL');
    const exact = ids.has(c.id) || (groups.get(c.country) ?? []).some(e => normalize(e.title) === normalize(c.title));
    const links = new Set(urls(c.source).map(canonical).filter(Boolean));
    const review = allEntries.filter(e => urls(e.source).some(u => links.has(canonical(u)))).map(e => e.id);
    results.push({ id: c.id, status: exact ? 'duplicate' : review.length ? 'review-source' : 'no-exact-match', review });
    ids.add(c.id);
    if (!groups.has(c.country)) groups.set(c.country, []);
    groups.get(c.country).push(c);
    allEntries.push(c);
  }
  console.log(JSON.stringify(results, null, 2));
  if (results.some(r => r.status !== 'no-exact-match')) process.exitCode = 1;
} else {
  mkdirSync(dir, { recursive: true });
  const countries = {};
  for (const [country, entries] of [...groups].sort(([a],[b]) => a.localeCompare(b))) {
    countries[country] = entries.length;
    writeFileSync(join(dir, country + '.json'), JSON.stringify({country, count: entries.length, entries}) + '\n');
  }
  for (const file of readdirSync(dir)) {
    if (/^[A-Z0-9]{2,3}\.json$/.test(file) && !groups.has(file.slice(0, -5))) rmSync(join(dir, file));
  }
  writeFileSync(join(dir, 'manifest.json'), JSON.stringify({count:index.count, countries}, null, 2) + '\n');
  console.log(JSON.stringify({count:index.count, countries:groups.size}));
}
