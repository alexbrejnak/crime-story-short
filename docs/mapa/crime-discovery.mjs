import {catalog} from './data.mjs?v=20261221-news-map';
const root=document.getElementById('crime-discovery');
if(root){
const pl=o=>o?.pl||Object.values(o||{})[0]||{};
const safe=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const entries=catalog.cases.map(c=>({id:c.id,place:catalog.places[c.place],title:pl(c.text)?.title||'',summary:pl(c.text)?.summary||'',years:c.years||[],source:c.source})).filter(c=>c.place?.center&&c.title);
const link=c=>'./?sprawa='+encodeURIComponent(c.id);
const places=Object.entries(catalog.places).filter(([,p])=>Array.isArray(p.center)&&p.name?.pl);
const normalize=s=>String(s).toLocaleLowerCase('pl').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ł','l');
const citySelect=document.getElementById('crime-city-select');
const unique=new Map();
for(const [id,p] of places){const key=normalize(p.name.pl)+'|'+p.country;if(!unique.has(key))unique.set(key,{id,...p});}
const cities=[...unique.values()].sort((a,b)=>a.name.pl.localeCompare(b.name.pl,'pl'));
for(const p of cities){const opt=document.createElement('option');opt.value=p.id;opt.textContent=p.name.pl+(p.country==='PL'?'':' · '+p.country);citySelect.append(opt);}
const selected=cities.find(p=>normalize(p.name.pl)==='nowa sol')||cities.find(p=>normalize(p.name.pl)==='warszawa')||cities[0];
if(selected)citySelect.value=selected.id;
const rad=n=>n*Math.PI/180;
const distance=(a,b)=>{const dl=rad(b[0]-a[0]),dn=rad(b[1]-a[1]);const h=Math.sin(dl/2)**2+Math.cos(rad(a[0]))*Math.cos(rad(b[0]))*Math.sin(dn/2)**2;return 12742*Math.atan2(Math.sqrt(h),Math.sqrt(1-h));};
let radius=50,map,circle,layer,nearby=[];
const counter=document.getElementById('crime-near-count'),results=document.getElementById('crime-nearby-results');
function renderNear(){
const p=cities.find(x=>x.id===citySelect.value);if(!p)return;
nearby=entries.map(c=>({...c,km:distance(p.center,c.place.center)})).filter(c=>c.km<=radius).sort((a,b)=>a.km-b.km);
const grouped=new Map();
for(const c of nearby){const key=c.place.center.join(',');if(!grouped.has(key))grouped.set(key,[]);grouped.get(key).push(c);}
counter.textContent=nearby.length+' spraw · '+grouped.size+' miejscowości';
results.innerHTML='<ol>'+nearby.map(c=>'<li><a href="'+link(c)+'">'+safe(c.title)+'</a> <small> · '+Math.round(c.km)+' km · '+safe(c.place.name?.pl||'')+'</small></li>').join('')+'</ol>';
if(!nearby.length)results.textContent='Brak spraw w wybranym promieniu. Zwiększ odległość.';
if(!window.L){document.getElementById('crime-near-map').textContent='Podgląd mapy jest chwilowo niedostępny.';return;}
if(!map){map=L.map('crime-near-map',{scrollWheelZoom:false,zoomControl:true,attributionControl:true});map.setView(p.center,Math.max(4,Math.min(12,Math.round(11-Math.log2(radius/10)))));L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© OpenStreetMap contributors'}).addTo(map);layer=L.layerGroup().addTo(map);}
layer.clearLayers();if(circle)circle.remove();
circle=L.circle(p.center,{radius:radius*1000,color:'#9bb8d7',weight:1.6,dashArray:'5 5',fillColor:'#6984a1',fillOpacity:.05}).addTo(map);
const marker=(center,n,isCenter=false)=>L.marker(center,{icon:L.divIcon({className:'',html:'<div class="crime-pin'+(isCenter?' center':'')+'" style="width:29px;height:29px">'+n+'</div>',iconSize:[33,33],iconAnchor:[16,16]})}).addTo(layer);
marker(p.center,grouped.get(p.center.join(','))?.length||0,true).bindPopup(safe(p.name.pl));
for(const [key,cases] of grouped){if(key===p.center.join(','))continue;marker(cases[0].place.center,cases.length).bindPopup('<strong>'+safe(cases[0].place.name?.pl||'')+'</strong><p>'+cases.length+' spraw</p><a href="'+link(cases[0])+'">Zobacz sprawę</a>');}
map.fitBounds(circle.getBounds(),{padding:[15,15],animate:false});setTimeout(()=>map.invalidateSize(),150);
}
citySelect.addEventListener('change',renderNear);
document.querySelectorAll('#crime-discovery [data-radius]').forEach(button=>button.addEventListener('click',()=>{radius=Number(button.dataset.radius);document.querySelectorAll('#crime-discovery [data-radius]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));renderNear();}));
document.getElementById('crime-show-results').addEventListener('click',()=>{const show=results.hidden;results.hidden=!show;document.getElementById('crime-show-results').textContent=show?'Ukryj sprawy ↑':'Pokaż sprawy ↓';});
const months=['stycznia','lutego','marca','kwietnia','maja','czerwca','lipca','sierpnia','września','października','listopada','grudnia'];
const monthNum={};months.forEach((m,i)=>monthNum[m]=i);
const dayCard=document.getElementById('crime-day-card'),dayLabel=document.getElementById('crime-day-label');
const dateParts=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Warsaw',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date()).split('/');
let chosen=new Date(Date.UTC(Number(dateParts[2]),Number(dateParts[1])-1,Number(dateParts[0]),12));
const events=[];
for(const c of entries){const text=c.summary+' '+c.title;const re=/\b(\d{1,2})\s+(stycznia|lutego|marca|kwietnia|maja|czerwca|lipca|sierpnia|września|października|listopada|grudnia)\s+(\d{4})\s*(?:r\.)?/gi;let m;while((m=re.exec(text))!==null){const d=Number(m[1]),mon=monthNum[m[2].toLowerCase()],year=Number(m[3]);if(d>=1&&d<=31&&new Date(Date.UTC(year,mon,d)).getUTCDate()===d)events.push({...c,day:d,month:mon,eventYear:year});}}
const story=dayCard.querySelector('.day-copy');
const empty=dayCard.querySelector('.day-empty');
const nextEntry=empty.querySelector('button');
const more=story.querySelector('[aria-controls="past-extra"]');
const extra=story.querySelector('#past-extra');
const plurals=new Intl.PluralRules('pl');
function expand(on) {
  extra.hidden=!on;
  more.setAttribute('aria-expanded',String(on));
  more.textContent=on?'Zwiń ↑':'Czytaj więcej ↓';
}
more.addEventListener('click',()=>expand(extra.hidden));
nextEntry.addEventListener('click',()=>{
  chosen.setUTCDate(chosen.getUTCDate()+Number(nextEntry.dataset.offset));
  renderDay();
  more.focus({preventScroll:true});
});

function renderDay() {
  const d=chosen.getUTCDate(),m=chosen.getUTCMonth();
  dayLabel.textContent=d+' '+months[m];
  dayLabel.dateTime=chosen.toISOString().slice(0,10);
  const found=events.filter(e=>e.day===d&&e.month===m).sort((a,b)=>a.eventYear-b.eventYear);
  const [c,...others]=found.filter((e,i)=>found.findIndex(x=>x.id===e.id)===i);
  dayCard.querySelector('.day-loading').hidden=true;
  dayCard.querySelector('.story').hidden=false;
  expand(false);
  story.hidden=!c;
  empty.hidden=!!c;
  dayCard.querySelector('#past-year').textContent=c?.eventYear ?? d;
  const stamp=dayCard.querySelector('#past-stamp');
  stamp.textContent=(c?dayLabel.textContent:months[m]).toLocaleUpperCase('pl');
  stamp.setAttribute('font-size',stamp.textContent.length>11?'16':'21');
  if(!c) {
    empty.querySelector('h3').textContent=dayLabel.textContent;
    nextEntry.hidden=true;
    const next=new Date(chosen);
    for(let offset=1; offset<=366; offset++) {
      next.setUTCDate(next.getUTCDate()+1);
      if(events.some(e=>e.day===next.getUTCDate() && e.month===next.getUTCMonth())) {
        nextEntry.dataset.offset=offset;
        nextEntry.textContent='Następny wpis · '+next.getUTCDate()+' '+months[next.getUTCMonth()]+' →';
        nextEntry.hidden=false;
        break;
      }
    }
    return;
  }
  const years=Number(dateParts[2])-c.eventYear;
  const unit={one:'rok',few:'lata',many:'lat'}[plurals.select(years)];
  const country=catalog.countries[c.place.country]?.pl || c.place.country;
  const place=c.place.name?.pl;
  story.querySelector('.day-meta').textContent=[
    place, country!==place && country, years>0?years+' '+unit+' temu':c.eventYear
  ].filter(Boolean).join(' · ');
  story.querySelector('h3').textContent=c.title;

  // Dziel opis między zdaniami. Nie urywaj dat, inicjałów ani słów.
  const text=c.summary.trim();
  const cut=text.search(/(?<=\p{Ll}{2}[.!?])\s+(?=[\p{Lu}\d„])/u);
  story.querySelector('.day-intro').textContent=cut>0?text.slice(0,cut):text;
  extra.querySelector('p').textContent=cut>0?text.slice(cut).trim():'';
  extra.querySelector('.day-map').href=link(c);
  const related=extra.querySelector('.day-others');
  related.replaceChildren();
  if(others.length) {
    related.textContent='Inne sprawy z tego dnia';
    for(const entry of others) {
      const a=document.createElement('a');
      a.href=link(entry);
      a.textContent=entry.eventYear+' · '+entry.title+' →';
      related.append(a);
    }
  }
  const source=story.querySelector('.day-source');
  const [name,url]=Array.isArray(c.source)?c.source:[];
  source.textContent='Źródło: ';
  if(name && /^https?:\/\//i.test(url)) {
    const a=document.createElement('a');
    a.href=url;
    a.target='_blank';
    a.rel='noopener noreferrer';
    a.textContent=name+' ↗';
    source.append(a);
  } else source.append(name||'materiały ze sprawy');
}
document.querySelectorAll('[data-day-shift]').forEach(button=>button.addEventListener('click',()=>{
  chosen.setUTCDate(chosen.getUTCDate()+Number(button.dataset.dayShift));
  renderDay();
}));
renderDay();
const start=()=>{if(!window.L){setTimeout(start,350);return;}try{renderNear();}catch(error){console.error('Nearby map:',error);document.getElementById('crime-near-map').textContent='Nie udało się uruchomić podglądu. Odśwież stronę.';}};window.addEventListener('load',()=>setTimeout(start,1200),{once:true});if(document.readyState==='complete')setTimeout(start,1200);
}
