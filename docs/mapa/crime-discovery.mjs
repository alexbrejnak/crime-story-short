import {catalog} from './data.mjs?v=20261217-map0830';
const root=document.getElementById('crime-discovery');
if(root){
const pl=(o)=>o?.pl||Object.values(o||{})[0]||{};
const entries=catalog.cases.map(c=>({id:c.id,place:catalog.places[c.place],title:pl(c.text)?.title||'',summary:pl(c.text)?.summary||'',years:c.years||[]})).filter(c=>c.place?.center&&c.title);
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const link=c=>'./?sprawa='+encodeURIComponent(c.id);
const day=document.getElementById('crime-on-this-day'),near=document.getElementById('crime-nearby-results');
const date=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Warsaw',day:'2-digit',month:'2-digit'}).format(new Date());
const [dd,mm]=date.split('/');
const months=['stycznia','lutego','marca','kwietnia','maja','czerwca','lipca','sierpnia','września','października','listopada','grudnia'];
const pattern=new RegExp('(?:^|[^\\d])'+Number(dd)+'\\s+'+months[Number(mm)-1]+'\\s+(\\d{4})\\s*r?\\.?','i');
const anniversaries=entries.filter(c=>pattern.test(c.summary)).slice(0,8);
day.innerHTML=anniversaries.length?anniversaries.map(c=>'<li><a href="'+link(c)+'">'+escape(c.title)+'</a> <small>('+escape(c.place.name?.pl||'')+')</small></li>').join(''):'<li>W opisach spraw nie znaleziono daty przypadającej na dziś. Nowe rocznice pojawią się wraz z uzupełnianiem danych.</li>';
const rad=x=>x*Math.PI/180;
function distance(a,b){const dlat=rad(b[0]-a[0]),dlon=rad(b[1]-a[1]);const h=Math.sin(dlat/2)**2+Math.cos(rad(a[0]))*Math.cos(rad(b[0]))*Math.sin(dlon/2)**2;return 6371*2*Math.atan2(Math.sqrt(h),Math.sqrt(1-h));}
const form=document.getElementById('crime-nearby-form'),field=document.getElementById('crime-city');
form.addEventListener('submit',async e=>{e.preventDefault();const city=field.value.trim();if(city.length<2)return;near.textContent='Szukam miejscowości…';
let center,locationName=city;
const normalize=s=>s.toLocaleLowerCase('pl').normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').replaceAll('ł','l');
const places=Object.values(catalog.places).filter(p=>p.center&&normalize(p.name?.pl||'')===normalize(city));
if(places.length===1){center=places[0].center;locationName=places[0].name?.pl||city;}
else {try{const response=await fetch('https://nominatim.openstreetmap.org/search?format=json&limit=1&q='+encodeURIComponent(city),{headers:{'Accept-Language':'pl'}});if(!response.ok)throw Error('geocode');const found=(await response.json())[0];if(found){center=[Number(found.lat),Number(found.lon)];locationName=found.display_name.split(',').slice(0,2).join(',');}}catch{}}
if(!center){near.textContent='Nie udało się odnaleźć miejscowości. Podaj także kraj lub region.';return;}
const radius=Number(document.getElementById('crime-radius').value);
const matches=entries.map(c=>({...c,km:distance(center,c.place.center)})).filter(c=>c.km<=radius).sort((a,b)=>a.km-b.km).slice(0,30);
near.innerHTML='<p>Sprawy w promieniu '+radius+' km od '+escape(locationName)+': '+matches.length+(matches.length===30?' (pierwsze 30)':'')+'</p>'+(matches.length?'<ol>'+matches.map(c=>'<li><a href="'+link(c)+'">'+escape(c.title)+'</a> <small>– '+Math.round(c.km)+' km</small></li>').join('')+'</ol>':'<p>Brak spraw w wybranym promieniu. Spróbuj zwiększyć odległość.</p>');
});
}
