import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { pathToFileURL } from 'node:url';

const queuePath = 'scripts/map-case-queue.json';
const inboxPath = 'docs/mapa/cases-inbox.mjs';
const dataPath = 'docs/mapa/data.mjs';
const norm = v => String(v ?? '').normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/ł/g,'l').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const link = v => { try { const u = new URL(v); if (!['https:','http:'].includes(u.protocol)) return ''; u.hash=''; for (const k of [...u.searchParams.keys()]) if (/^utm_|^(fbclid|gclid)$/i.test(k)) u.searchParams.delete(k); return u.href.replace(/\/$/,''); } catch { return ''; } };
const idOk = v => typeof v === 'string' && /^[a-z0-9][a-z0-9-]*$/.test(v);
const langs = ['pl','en','de','es','it','ja','ru','uk'];
const links = c => [...(Array.isArray(c.source)?c.source:[]), ...(Array.isArray(c.statusSource)?c.statusSource:[])].map(link).filter(Boolean);
const textOk = v => typeof v === 'string' && v.trim().length > 0;
export function plan(queue, catalog, limit=5) {
  if (!Array.isArray(queue) || !Number.isInteger(limit) || limit < 1 || limit > 10) throw Error('Invalid queue or batch size');
  const ids = new Set(catalog.cases.map(c=>c.id)), places = new Set(Object.keys(catalog.places));
  const titles = new Set(catalog.cases.map(c=>catalog.places[c.place]?.country+':'+norm(c.text?.pl?.title)));
  const seenLinks = new Set(catalog.cases.flatMap(links));
  const categories = new Set(catalog.cases.map(c=>c.category)), statuses = new Set(catalog.cases.map(c=>c.status));
  const batch=[], pending=[];
  for (const entry of queue) {
    if (entry?.approved !== true || batch.length >= limit) { pending.push(entry); continue; }
    const c=entry.case, p=entry.place, evidence=entry.evidence;
    const require = (valid, msg) => { if (!valid) throw Error((c?.id ?? 'Queue entry') + ': '+msg); };
    require(idOk(c?.id) && idOk(c.place) && !ids.has(c.id) && !places.has(c.place),'duplicate or invalid case/place ID');
    require(p && /^[A-Z0-9]{2,3}$/.test(p.country) && textOk(p.name?.pl) && textOk(p.name?.en) && Array.isArray(p.center) && p.center.length===2 && p.center.every(Number.isFinite) && Math.abs(p.center[0])<=90 && Math.abs(p.center[1])<=180,'invalid place');
    require(categories.has(c.category) && statuses.has(c.status) && Array.isArray(c.years) && c.years.length && c.years.every(Number.isInteger),'invalid category, status or years');
    require(langs.every(l=>textOk(c.text?.[l]?.title) && textOk(c.text?.[l]?.summary)),'missing translation');
    require(textOk(entry.reviewedBy) && /^\d{4}-\d{2}-\d{2}$/.test(entry.verifiedOn ?? ''),'missing editorial review');
    require(Array.isArray(evidence) && evidence.length>=2 && evidence.every(e=>textOk(e.label)&&link(e.url)) && new Set(evidence.map(e=>new URL(e.url).hostname.replace(/^www\./,''))).size>=2,'two independent source domains required');
    require(Array.isArray(c.source) && textOk(c.source[0]) && evidence.some(e=>link(e.url)===link(c.source[1])),'primary source must be in evidence');
    const key=p.country+':'+norm(c.text.pl.title);
    require(!titles.has(key),'possible duplicated title');
    require(!evidence.some(e=>seenLinks.has(link(e.url))),'source already used: review required');
    ids.add(c.id); places.add(c.place); titles.add(key); evidence.forEach(e=>seenLinks.add(link(e.url))); links(c).forEach(u=>seenLinks.add(u));
    batch.push(entry);
  }
  return {batch,pending};
}
async function main(){
  const {catalog}=await import('../docs/mapa/data.mjs');
  const queue=JSON.parse(readFileSync(queuePath,'utf8'));
  const {batch,pending}=plan(queue,catalog,Number(process.argv[2]??5));
  console.log(JSON.stringify({ready:batch.map(x=>x.case.id),remaining:pending.length,apply:process.argv.includes('--apply')}));
  if (!batch.length || !process.argv.includes('--apply')) return;
  const newPlaces=Object.fromEntries(batch.map(e=>[e.case.place,e.place]));
  const newCases=batch.map(e=>e.case);
  const oldInbox=readFileSync(inboxPath,'utf8');
  const next=oldInbox+'\n// Editorially approved queue batch\nObject.assign(inboxPlaces, '+JSON.stringify(newPlaces,null,2)+');\ninboxCases.push(...'+JSON.stringify(newCases,null,2)+');\n';
  const version=createHash('sha256').update(next).digest('hex').slice(0,12);
  const data=readFileSync(dataPath,'utf8');
  const pattern=/(['"])\.\/cases-inbox\.mjs(?:\?[^'"]*)?\1/;
  if (!pattern.test(data)) throw Error('Inbox import not found; no files changed');
  writeFileSync(inboxPath,next);
  writeFileSync(dataPath,data.replace(pattern, (_,q)=>q+'./cases-inbox.mjs?v='+version+q));
  writeFileSync(queuePath,JSON.stringify(pending,null,2)+'\n');
}
if (process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) await main();
