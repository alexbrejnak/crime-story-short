import {catalog} from './data.mjs?v=20261217-map0830';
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
if(!map){map=L.map('crime-near-map',{scrollWheelZoom:false,zoomControl:true,attributionControl:true});map.setView(p.center,Math.max(4,Math.min(12,Math.round(11-Math.log2(radius/10)))));L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',{maxZoom:19,attribution:'© OpenStreetMap © CARTO'}).addTo(map);layer=L.layerGroup().addTo(map);}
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
function renderDay(){
const d=chosen.getUTCDate(),m=chosen.getUTCMonth();dayLabel.textContent=d+' '+months[m];
const found=events.filter(e=>e.day===d&&e.month===m).sort((a,b)=>a.eventYear-b.eventYear);
if(!found.length){dayCard.innerHTML='<p class="day-empty">Na ten dzień nie mamy jeszcze spraw z potwierdzoną datą w opisach. Wybierz inny dzień strzałkami.</p>';return;}
const c=found[0],years=new Date().getUTCFullYear()-c.eventYear;
dayCard.innerHTML='<div class="day-visual" aria-hidden="true"><div class="day-paper"><span>ARCHIWUM</span><b>'+c.eventYear+'</b><div class="day-stamp">'+d+' '+months[m].toUpperCase()+'</div></div></div><div><div class="day-meta">'+safe(c.place.name?.pl||c.place.country)+' · '+safe(c.place.country)+' · '+(years>0?years+' lat temu':c.eventYear)+'</div><h3>'+safe(c.title)+'</h3><p>'+safe(c.summary.slice(0,320))+(c.summary.length>320?'…':'')+'</p><div class="day-bottom"><a class="text-action" href="'+link(c)+'">Czytaj więcej ↓</a><span>Źródło: '+safe(Array.isArray(c.source)?c.source[0]:'materiały sprawy')+'</span></div></div>';
if(found.length>1){const extra=document.createElement('p');extra.style.marginTop='12px';extra.textContent='Inne sprawy z tego dnia: '+(found.length-1);dayCard.after(extra);extra.className='crime-extra-count';}document.querySelectorAll('.crime-extra-count').forEach((el,i)=>{if(i>0)el.remove();});
}
document.querySelectorAll('[data-day-shift]').forEach(b=>b.addEventListener('click',()=>{chosen.setUTCDate(chosen.getUTCDate()+Number(b.dataset.dayShift));document.querySelectorAll('.crime-extra-count').forEach(x=>x.remove());renderDay();}));
renderDay();
const start=()=>{if(!window.L){setTimeout(start,350);return;}try{renderNear();}catch(error){console.error('Nearby map:',error);document.getElementById('crime-near-map').textContent='Nie udało się uruchomić podglądu. Odśwież stronę.';}};window.addEventListener('load',()=>setTimeout(start,1200),{once:true});if(document.readyState==='complete')setTimeout(start,1200);
}
