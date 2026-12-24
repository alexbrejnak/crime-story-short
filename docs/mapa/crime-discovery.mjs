import {catalog} from './data.mjs?v=css-20261221-7';
const root=document.getElementById('crime-discovery');
if(root){
const pl=o=>o?.pl||Object.values(o||{})[0]||{};
const entries=catalog.cases.map(c=>({id:c.id,place:catalog.places[c.place],title:pl(c.text)?.title||'',summary:pl(c.text)?.summary||'',years:c.years||[],source:c.source})).filter(c=>c.place?.center&&c.title);
const link=c=>'./?sprawa='+encodeURIComponent(c.id);
const months=['stycznia','lutego','marca','kwietnia','maja','czerwca','lipca','sierpnia','września','października','listopada','grudnia'];
const monthNum={};months.forEach((m,i)=>monthNum[m]=i);
const dayCard=document.getElementById('crime-day-card'),dayLabel=document.getElementById('crime-day-label');
const warsawDate=new Intl.DateTimeFormat('pl-PL',{timeZone:'Europe/Warsaw',year:'numeric',month:'2-digit',day:'2-digit'});
const events=[];
for(const c of entries){const text=c.summary+' '+c.title;const re=/\b(\d{1,2})\s+(stycznia|lutego|marca|kwietnia|maja|czerwca|lipca|sierpnia|września|października|listopada|grudnia)\s+(\d{4})\s*(?:r\.)?/gi;let m;while((m=re.exec(text))!==null){const d=Number(m[1]),mon=monthNum[m[2].toLowerCase()],year=Number(m[3]);if(d>=1&&d<=31&&new Date(Date.UTC(year,mon,d)).getUTCDate()===d)events.push({...c,day:d,month:mon,eventYear:year});}}
// Zweryfikowane rocznice redakcyjne, niezależne od opisów spraw na mapie.
const editorialEvents=[{
 id:'editorial-covina-2008',day:24,month:11,eventYear:2008,
 title:'Przebrany za Mikołaja zabił dziewięć osób i podpalił dom',
 summary:'24 grudnia 2008 roku Bruce Pardo, ubrany w strój Świętego Mikołaja, zaatakował uczestników rodzinnego przyjęcia w Covinie w Kalifornii. Zastrzelił dziewięć osób i podpalił dom. Następnie odebrał sobie życie.',
 place:{name:{pl:'Covina'},country:'US'},
 source:['Los Angeles Times','https://www.latimes.com/archives/blogs/the-homicide-report-blog/story/2009-02-21/covina-woman-70-and-husband-among-nine-family-members-slain'],
 podcastSearch:'https://music.amazon.com/es-co/podcasts/ef638b75-7969-4e12-a94a-31fa79f9bdc1/episodes/a14eb30f-ff25-4df5-b71d-614c858155b6/podcast-kryminalny-przebrany-za-miko%C5%82aja-zabi%C5%82-9-os%C3%B3b-i-podpali%C5%82-dom-%F0%9F%8E%A7-podcast-kryminalny'
}];
const story=dayCard.querySelector('.day-copy');
const empty=dayCard.querySelector('.day-empty');
const more=story.querySelector('[aria-controls="past-extra"]');
const extra=story.querySelector('#past-extra');
const plurals=new Intl.PluralRules('pl');
function expand(on) {
  extra.hidden=!on;
  more.setAttribute('aria-expanded',String(on));
  more.textContent=on?'Zwiń ↑':'Czytaj więcej ↓';
}
more.addEventListener('click',()=>expand(extra.hidden));
function renderToday(now) {
  const parts=Object.fromEntries(warsawDate.formatToParts(now).map(p=>[p.type,p.value]));
  const today=[parts.year,parts.month,parts.day].join('-');
  if(dayLabel.dateTime===today) return;
  const year=Number(parts.year),m=Number(parts.month)-1,d=Number(parts.day);
  dayLabel.textContent=d+' '+months[m];
  dayLabel.dateTime=today;
  const found=[...editorialEvents,...events].filter(e=>e.day===d&&e.month===m).sort((a,b)=>Number(!!b.podcastSearch)-Number(!!a.podcastSearch)||a.eventYear-b.eventYear);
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
  if(!c) return;
  const years=year-c.eventYear;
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
  const mapLink=extra.querySelector('.day-map');
  if(c.podcastSearch){
    mapLink.href=c.podcastSearch;
    mapLink.textContent='Posłuchaj podcastu Crime Story Short →';
    mapLink.target='_blank';
    mapLink.rel='noopener noreferrer';
  } else {
    mapLink.href=link(c);
    mapLink.textContent='Zobacz sprawę na mapie →';
    mapLink.removeAttribute('target');
    mapLink.removeAttribute('rel');
  }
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
// W Warszawie północ wypada o pełnej godzinie UTC zarówno zimą, jak i latem.
let dateTimer;
function syncToday() {
  clearTimeout(dateTimer);
  const now=Date.now(),hour=3600000;
  renderToday(now);
  dateTimer=setTimeout(syncToday,hour-now%hour+50);
}
window.addEventListener('pageshow',syncToday);
document.addEventListener('visibilitychange',()=>{if(!document.hidden) syncToday();});
syncToday();
import('./nearby.mjs?v=country-20261222')
  .then(({initNearby})=>initNearby(catalog.places,entries,link))
  .catch(error=>{
    console.error('Mapa okolicy:',error);
    document.getElementById('near-status').textContent='Nie udało się wczytać mapy okolicy. Odśwież stronę.';
  });
}
