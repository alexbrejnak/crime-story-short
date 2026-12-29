// Offline full-catalog staging only; the live map and pilot remain unchanged.
import { catalog } from '../docs/mapa/data.mjs';
import { readFileSync, writeFileSync, mkdirSync, existsSync, rmSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const WORKDIR=fileURLToPath(new URL('../',import.meta.url));
const BASE='https://crimestoryshort.us.ci';
const ROOT='docs/mapa';
// Stage outside docs; do not copy this output to the live site without editorial approval.
const OUTPUT=resolve(WORKDIR,'staging/full-case-catalog');
const SOURCE_COMMIT=process.env.MAP_SOURCE_COMMIT||'unspecified';
const COUNTRY_FALLBACK={TW:'Tajwan'};
const slugFor=id=>id.toLowerCase().replace(/_/g,'-');
const reviewPattern=/masakr|masow|rzeź|pogrom|rozstrzel|egzekuc|eksploz|zamord|morderstw|śmier[ćc]|śmiertel|rodzin|wielu|wiele|kilku|kilkanaś|kilkudzies|kilkuset|zamach|strzelanin|strzał|zastrzel|ostrzel|atak|napastnik|terror|bomb|wybuch|materiałów wybuch|karabin|pistolet|amunicj|broń|bronią|granat|nożem|noża|maczet|siekier|dźgn|wtargn|zaatak|podpali|wjecha|zakładnik|ofiar|zgin[ąę]|zabity|zabici|zabił|zabiła|zabito|zabójstw[ao]\s+(?:rodzin|dzieci|osób)|rann|ranion|[0-9]+\s*(?:osób|ludzi|uczniów|dzieci|ofiar|rannych|zabitych)|\b(?:godz\.|godzinie|o\s+\d{1,2}:\d{2})/iu;
const alwaysReview=new Set(['terrorism','serial-killer','series']);
function needsReview(c){const t=c.text?.pl;return alwaysReview.has(c.category)||reviewPattern.test([t?.title,t?.summary,c.statusNote?.pl,c.source?.[0],c.statusSource?.[0]].filter(Boolean).join(' '));}

const MARKER='seo-generated-files.json';
const esc=s=>String(s??'').replace(/[&<>"']/g,v=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[v]));
const json=s=>JSON.stringify(s).replace(/</g,'\\u003c');
const validId=s=>typeof s==='string'&&/^[a-zA-Z0-9][a-zA-Z0-9_-]*$/.test(s);
const sourcePair=s=>{if(!Array.isArray(s)||!s[1])return null;try{const u=new URL(s[1]);return ['http:','https:'].includes(u.protocol)?{label:String(s[0]||u.hostname),url:u.href,domain:u.hostname}:null}catch{return null}};
const statusLabels={resolved:'Rozwiązana',unresolved:'Niewyjaśniona',ongoing:'W toku',unconfirmed:'Brak potwierdzenia'};
const caseUrl=id=>'/mapa/sprawa-'+id+'.html';
const countryUrl=code=>'/mapa/sprawy-kraj-'+code.toLowerCase()+'.html';
const date=()=>new Date().toISOString().slice(0,10);
const text=v=>typeof v==='string'?v.trim():'';
function metaDescription(value){const s=text(value).replace(/\s+/g,' ');if(s.length<=160)return s;const cut=s.slice(0,157);return cut.slice(0,cut.lastIndexOf(' '))+'…'}
const css=':root{color-scheme:dark;--bg:#11171d;--surface:#1a222b;--border:#35404b;--red:#ff817a;--white:#e9edf0;--muted:#b9c0c8}*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--white);font:16px/1.65 "DM Sans",system-ui,sans-serif}a{color:var(--red);text-underline-offset:3px}a:hover{text-decoration:none}header,main,footer{max-width:980px;margin:auto;padding:20px 24px}header{border-bottom:1px solid var(--border);display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap}.brand{font-weight:850;font-size:1.15rem;color:var(--white);text-decoration:none}.brand:before{display:inline-block;content:"";width:13px;height:13px;border-radius:50%;background:#df302e;margin-right:8px}nav{display:flex;flex-wrap:wrap;gap:18px}nav a{font-size:.92rem}main{padding-top:32px;padding-bottom:54px}.crumb{font-size:.9rem;color:var(--muted);margin:0 0 22px}h1{font-size:clamp(2rem,4.5vw,3.3rem);line-height:1.14;letter-spacing:-.03em;margin:12px 0 24px}h2{font-size:1.3rem;margin:32px 0 10px}p{color:#d3d9df}dl{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:16px;background:var(--surface);padding:20px;border:1px solid var(--border);border-radius:8px;margin:0 0 24px}dt{font-size:.78rem;text-transform:uppercase;letter-spacing:.06em;color:var(--muted)}dd{margin:3px 0 0;font-weight:650}.summary{font-size:1.12rem;max-width:75ch}.button{display:inline-block;padding:10px 18px;background:#a8282b;color:#fff;text-decoration:none;border-radius:6px;font-weight:750;margin:10px 0}ul{padding-left:22px}.countries{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px;list-style:none;padding:0}.countries li{border:1px solid var(--border);border-radius:6px;background:var(--surface)}.countries a{display:flex;justify-content:space-between;gap:10px;padding:12px 15px;text-decoration:none;color:var(--white)}.countries small{color:var(--muted)}.case-list{list-style:none;padding:0}.case-list li{padding:14px 0;border-bottom:1px solid var(--border)}.case-list span{display:block;color:var(--muted);font-size:.88rem}.note{font-size:.88rem;color:var(--muted)}footer{border-top:1px solid var(--border);font-size:.88rem}';
const nav='<header><a class="brand" href="/">Crime Story Short</a><nav aria-label="Nawigacja"><a href="/#atlas">Mapa</a><a href="/mapa/sprawy.html">Katalog spraw</a><a href="/#wiadomosci">Wiadomości</a></nav></header>';
const footer='<footer><nav><a href="/mapa/regulamin.html">Regulamin</a><a href="/mapa/polityka-prywatnosci.html">Polityka prywatności</a><a href="/mapa/zasady-redakcyjne.html">Zasady redakcyjne</a></nav><p>Kontakt: crimestoryshort@gmail.com · Crime Story Short</p></footer>';
function html({title,description,route,body,schema}){return '<!doctype html>\n<html lang="pl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="index,follow"><title>'+esc(title)+' | Crime Story Short</title><meta name="description" content="'+esc(metaDescription(description))+'"><link rel="canonical" href="'+BASE+route+'"><link rel="icon" href="/mapa/favicon-css.png"><meta property="og:title" content="'+esc(title)+'"><meta property="og:description" content="'+esc(metaDescription(description))+'"><meta property="og:url" content="'+BASE+route+'"><meta property="og:type" content="'+(schema?'article':'website')+'"><style>'+css+'</style>'+(schema?'<script type="application/ld+json">'+json(schema)+'</script>':'')+'<script defer src="/mapa/analytics-consent-localized.js?v=1"></script></head><body>'+nav+'<main>'+body+'</main>'+footer+'</body></html>\n'}
function list(entries){return '<ul class="case-list">'+entries.map(c=>'<li><a href="'+caseUrl(c.id)+'">'+esc(c.title)+'</a><span>'+esc([c.place,c.years,c.category].filter(Boolean).join(' · '))+'</span></li>').join('')+'</ul>'}
function build(){
  const cfg={ids:catalog.cases.map(c=>c.id)};
  if(!cfg.ids.length||new Set(cfg.ids).size!==cfg.ids.length||cfg.ids.some(id=>!validId(id)))throw Error('Invalid complete selection');
  if(new Set(cfg.ids.map(slugFor)).size!==cfg.ids.length)throw Error('URL slug collision');
  const byId=new Map(catalog.cases.map(c=>[c.id,c]));
  if(byId.size!==catalog.cases.length)throw Error('Duplicate case IDs');
  const selected=[];
  for(const id of cfg.ids){
    const c=byId.get(id);
    if(!c) {console.warn('Removed case skipped:',id);continue}
    const loc=catalog.places[c.place], pl=c.text?.pl, source=sourcePair(c.source);
    if(!loc||!text(loc.name?.pl)||!text(pl?.title)||!text(pl?.summary)||!source||!(catalog.countries[loc.country]||COUNTRY_FALLBACK[loc.country])||!/^[A-Z0-9]{2,3}$/.test(loc.country))throw Error('Incomplete selected case: '+id);
    const review=needsReview(c);
    const category=catalog.categories[c.category]?.pl||'Sprawa kryminalna';
    const place=text(loc.name.pl);
    const country=catalog.countries[loc.country]?.pl||COUNTRY_FALLBACK[loc.country]||loc.country;
    const years=(c.years||[]).filter(y=>Number.isInteger(y)).join(', ');
    // Review entries deliberately contain only neutral catalog facts, not unreviewed event details.
    const title=review?category:text(pl.title);
    const safeSource={...source,label:source.domain};
    const statusSource=sourcePair(c.statusSource);
    selected.push({id:slugFor(id),mapId:id,review,title,summary:review?'Wpis katalogowy dotyczący sprawy powiązanej z tym miejscem. Szczegółowy opis oczekuje na kontrolę redakcyjną.':text(pl.summary),place,code:loc.country,country,years,category,status:statusLabels[c.status]||'Brak potwierdzenia',source:review?safeSource:source,statusSource:review?null:statusSource,statusNote:review?'':text(c.statusNote?.pl)});
  }
  selected.sort((a,b)=>a.title.localeCompare(b.title,'pl')||a.id.localeCompare(b.id));
  const groups=new Map();
  for(const c of selected){if(!groups.has(c.code))groups.set(c.code,[]);groups.get(c.code).push(c)}
  const files=new Map(), urls=[];
  const add=(route,content,include=true)=>{const file='docs'+route;if(files.has(file))throw Error('Duplicate generated route '+route);files.set(file,content);if(include)urls.push(BASE+route)};
  const rootRoute='/mapa/sprawy.html';
  const countryRows=[...groups].sort((a,b)=>a[1][0].country.localeCompare(b[1][0].country,'pl'));
  add(rootRoute,html({title:'Katalog spraw kryminalnych',description:'Udokumentowane sprawy kryminalne według krajów. Przeglądaj źródła, lokalizacje i statusy spraw na Kryminalnej Mapie Świata.',route:rootRoute,body:'<h1>Katalog spraw kryminalnych</h1><p>Przeglądaj sprawy według krajów. Katalog roboczy obejmuje wszystkie sprawy z mapy ('+selected.length+').</p><a class="button" href="/#atlas">Przejdź do mapy</a><h2>Kraje i terytoria</h2><ul class="countries">'+countryRows.map(([code,items])=>'<li><a href="'+countryUrl(code)+'"><span>'+esc(items[0].country)+'</span><small>'+items.length+'</small></a></li>').join('')+'</ul>'}));
  for(const [code,items] of countryRows){
    const country=items[0].country,route=countryUrl(code);
    add(route,html({title:'Sprawy kryminalne – '+country,description:'Sprawy kryminalne: '+country+'. Opisy, statusy, miejsca i źródła spraw w katalogu Kryminalnej Mapy Świata.',route,body:'<p class="crumb"><a href="/mapa/sprawy.html">Katalog spraw</a> / '+esc(country)+'</p><h1>Sprawy kryminalne – '+esc(country)+'</h1><p>Wybrane sprawy w katalogu: '+items.length+'.</p>'+list(items)}));
  }
  for(const c of selected){
    const route=caseUrl(c.id), mapUrl='/?sprawa='+encodeURIComponent(c.mapId)+'#atlas';
    const title=[c.title,c.place,c.years].filter(Boolean).join(' – ');
    const related=[...(groups.get(c.code)||[]).filter(x=>x.id!==c.id),...selected.filter(x=>x.code!==c.code&&x.category===c.category)].slice(0,5);
    const refs=[c.source,...(c.statusSource&&c.statusSource.url!==c.source.url?[c.statusSource]:[])];
    const schema={'@context':'https://schema.org','@type':'Article',headline:title,description:c.summary,inLanguage:'pl',mainEntityOfPage:BASE+route,author:{'@type':'Organization',name:'Crime Story Short'},publisher:{'@type':'Organization',name:'Crime Story Short'},citation:refs.map(r=>r.url)};
    if(cfg.datePublished&&/^\d{4}-\d\d-\d\d$/.test(cfg.datePublished))schema.datePublished=cfg.datePublished;
    const metadata=[['Miejsce powiązane ze sprawą',c.place],['Kraj / terytorium',c.country],['Rok',c.years||'Nie podano'],['Kategoria',c.category],['Status sprawy',c.status]];
    const body='<p class="crumb"><a href="/mapa/sprawy.html">Katalog spraw</a> / <a href="'+countryUrl(c.code)+'">'+esc(c.country)+'</a></p><article><h1>'+esc(title)+'</h1><dl>'+metadata.map(([k,v])=>'<div><dt>'+esc(k)+'</dt><dd>'+esc(v)+'</dd></div>').join('')+'</dl><p class="summary">'+esc(c.summary)+'</p>'+(c.statusNote?'<h2>Informacja o statusie</h2><p>'+esc(c.statusNote)+'</p>':'')+'<a class="button" href="'+esc(mapUrl)+'">Zobacz na mapie →</a><p class="note">Pinezka wskazuje miejsce powiązane ze sprawą; może być orientacyjna.</p><h2>Źródła</h2><ul>'+refs.map(r=>'<li><a href="'+esc(r.url)+'" rel="noopener noreferrer">'+esc(r.label)+'</a> <span class="note">('+esc(r.domain)+')</span></li>').join('')+'</ul>'+(related.length?'<h2>Powiązane sprawy</h2>'+list(related):'')+'</article>';
    add(route,html({title,description:c.summary,route,body,schema}).replace('content="index,follow"',c.review?'content="noindex,follow"':'content="index,follow"'),!c.review);
  }
  files.set(ROOT+'/'+MARKER,JSON.stringify([...files.keys()],null,2)+'\n');
  files.set('docs/mapa/seo-cases.json',JSON.stringify({count:selected.length,ids:selected.map(c=>c.mapId).sort()},null,2)+'\n');
  files.set('docs/mapa/sitemap-sprawy.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(u=>'  <url><loc>'+esc(u)+'</loc></url>').join('\n')+'\n</urlset>\n');
  files.set('docs/mapa/sitemap-sprawy.txt',urls.join('\n')+'\n');
  for(const [name,value] of files){if(!name.startsWith('docs/')||!value||name.includes('..'))throw Error('Invalid output '+name)}
  files.set('docs/mapa/seo-review.json',JSON.stringify({sourceCommit:SOURCE_COMMIT,total:selected.length,candidateCases:selected.filter(c=>!c.review).length,reviewCases:selected.filter(c=>c.review).length,reviewIds:selected.filter(c=>c.review).map(c=>c.mapId),urlMappings:selected.filter(c=>c.id!==c.mapId).map(c=>({id:c.mapId,slug:c.id})),countryFallback:COUNTRY_FALLBACK},null,2)+'\n');
  const ownerFile=join(OUTPUT,ROOT,MARKER);
  const previous=existsSync(ownerFile)?JSON.parse(readFileSync(ownerFile,'utf8')):[];
  const owned=p=>typeof p==='string'&&/^docs\/mapa\/(sprawa-[a-z0-9-]+|sprawy|sprawy-kraj-[a-z0-9]+)\.html$/.test(p);
  if(!Array.isArray(previous)||previous.some(p=>!owned(p)))throw Error('Invalid generated page ownership manifest');
  for(const name of files.keys())if(owned(name)&&existsSync(join(OUTPUT,name))&&!previous.includes(name))throw Error('Refusing to overwrite existing page: '+name);
  for(const name of previous)if(!files.has(name)&&existsSync(join(OUTPUT,name)))rmSync(join(OUTPUT,name));
  for(const [name,value] of files){mkdirSync(dirname(join(OUTPUT,name)),{recursive:true});writeFileSync(join(OUTPUT,name),value,'utf8')}
  console.log(JSON.stringify({cases:selected.length,countries:groups.size,sitemapUrls:urls.length,files:files.size,reviewCases:selected.filter(c=>c.review).length,candidateCases:selected.filter(c=>!c.review).length,stagingDirectory:OUTPUT}));
}
build();
