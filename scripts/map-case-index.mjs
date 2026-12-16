import { catalog } from '../docs/mapa/data.mjs';
import { writeFileSync } from 'node:fs';
const seen = new Set(), duplicates = [], missing = [];
const entries = catalog.cases.map(c => {
  if (seen.has(c.id)) duplicates.push(c.id);
  seen.add(c.id);
  if (!catalog.places[c.place]) missing.push(c.id);
  return {id:c.id,place:c.place,country:catalog.places[c.place]?.country,years:c.years,title:c.text?.pl?.title,keywords:c.keywords,source:c.source};
});
entries.sort((a,b)=>String(a.id).localeCompare(String(b.id)));
writeFileSync('docs/mapa/case-index.json', JSON.stringify({count:entries.length,duplicates,missing,entries},null,2)+'\n');
console.log(JSON.stringify({count:entries.length,duplicates,missing}));
if (missing.length || duplicates.length) process.exitCode=1;
