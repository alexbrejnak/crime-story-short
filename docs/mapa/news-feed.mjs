import {reports as polishReports} from './news-pl.mjs?v=20261231-am';
import {worldReports as internationalReports} from './news-world.mjs?v=20261231-am';
import {newsTranslation} from './news-i18n.mjs?v=20261223-news-map';
import {translate,localize} from './ui-i18n.mjs?v=heading-accent-20261222';
const uiLanguage = () => document.documentElement.lang || 'pl';
// Editorial fallback photographs: CC0, not photographs of the reported events.
// Each entry links to the original file page for provenance and license.
const photo = (file,thumb,author,alt) => ({
  url:'https://thumb.wikimedia.org/wikipedia/commons/thumb/'+thumb,
  source:'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(file),
  credit:author+' / Wikimedia Commons (CC0)',
  alt, kind:'illustration'
});
const stock = {
  police:photo('Polish_Police_Patrol_Car.webp','d/dc/Polish_Police_Patrol_Car.webp/330px-Polish_Police_Patrol_Car.webp','Cekay','Radiowóz polskiej policji'),
  patrol:photo('Mitsubishi_L200_police_vehicle.jpg','7/78/Mitsubishi_L200_police_vehicle.jpg/960px-Mitsubishi_L200_police_vehicle.jpg','Brandmeister','Samochód polskiej policji'),
  court:photo('Inside_Salisbury,_Engpand_guildhall.jpg','6/66/Inside_Salisbury%2C_Engpand_guildhall.jpg/960px-Inside_Salisbury%2C_Engpand_guildhall.jpg','Hu Nhu','Historyczna sala sądowa w Salisbury'),
  winter:photo('Winter-343512.jpg','c/c4/Winter-343512.jpg/960px-Winter-343512.jpg','cocoparisienne','Zaśnieżone drzewa w parku'),
  cigarettes:photo('Blank_cigarette_packet_with_logo_removed_and_cigarettes_sticking_out.JPG','2/27/Blank_cigarette_packet_with_logo_removed_and_cigarettes_sticking_out.JPG/960px-Blank_cigarette_packet_with_logo_removed_and_cigarettes_sticking_out.JPG','Kiwiev','Paczka papierosów bez oznaczeń'),
  tape:photo('Crime-scene-do-not-cross.jpg','0/09/Crime-scene-do-not-cross.jpg/960px-Crime-scene-do-not-cross.jpg','Kat Wilcox','Taśma zabezpieczająca miejsce zdarzenia'),
  canada:photo('TorontoPoliceCars.JPG','7/76/TorontoPoliceCars.JPG/960px-TorontoPoliceCars.JPG','Raysonho','Radiowozy w Toronto')
};
// Use contextual images only when the place and reuse licence are documented.
const locationPhoto = (file,author,license,alt) => ({
 url:'https://commons.wikimedia.org/wiki/Special:FilePath/'+encodeURIComponent(file.replaceAll(' ','_'))+'?width=960',
 source:'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(file.replaceAll(' ','_')),
 credit:author+' / Wikimedia Commons ('+license+')',alt,kind:'illustration'
});
const locationPhotos = {
 "pl-dzierzgon-usilowanie-zabojstwa-grudzien-2026":{"url":"https://upload.wikimedia.org/wikipedia/commons/a/ae/Dzierzgo%C5%84%2C_widok_na_miasto_od_po%C5%82udnia.jpg","source":"https://commons.wikimedia.org/wiki/File:Dzierzgo%C5%84%2C_widok_na_miasto_od_po%C5%82udnia.jpg","credit":"DanSSokal / Wikimedia Commons (domena publiczna)","alt":"Widok Dzierzgonia od południa, zdjęcie ilustracyjne","kind":"illustration"},
 "pl-wieruszow-podpalenia-aptek-grudzien-2026":{"url":"https://upload.wikimedia.org/wikipedia/commons/8/84/MOs810_WG_2018_8_Zaleczansko_Slaski_(Wieruszow%2C_market_square)_(5).jpg","source":"https://commons.wikimedia.org/wiki/File:MOs810_WG_2018_8_Zaleczansko_Slaski_(Wieruszow%2C_market_square)_(5).jpg","credit":"MOs810 / Wikimedia Commons (CC BY-SA 4.0)","alt":"Rynek w Wieruszowie, zdjęcie ilustracyjne","kind":"illustration"},
 "darlowo-zaginiecie-sierpien-2026":{"url":"https://upload.wikimedia.org/wikipedia/commons/c/cf/Budynek_ratusza_w_Dar%C5%82owie.jpg","source":"https://commons.wikimedia.org/wiki/File:Budynek_ratusza_w_Dar%C5%82owie.jpg","credit":"MuzKozMat / Wikimedia Commons (CC BY 4.0)","alt":"Ratusz w Darłowie, zdjęcie ilustracyjne","kind":"illustration"},
 "poznan-zabojstwo-seniorki-luty-2025":{"url":"https://upload.wikimedia.org/wikipedia/commons/c/c3/Plac_Wolno%C5%9Bci_w_Poznaniu_-_stycze%C5%84_2022.jpg","source":"https://commons.wikimedia.org/wiki/File:Plac_Wolno%C5%9Bci_w_Poznaniu_-_stycze%C5%84_2022.jpg","credit":"Koefbac / Wikimedia Commons (CC BY-SA 4.0)","alt":"Plac Wolności w Poznaniu, zdjęcie ilustracyjne","kind":"illustration"},
 "Dębica · Polska":{"url":"https://upload.wikimedia.org/wikipedia/commons/b/bf/D%C4%99bica_(rynek)_-_pomnik.jpg","source":"https://commons.wikimedia.org/wiki/File:D%C4%99bica_(rynek)_-_pomnik.jpg","credit":"Patryk2710 / Wikimedia Commons (CC BY 4.0)","alt":"Rynek w Dębicy, zdjęcie ilustracyjne","kind":"illustration"},
 'wroclaw-upadek-lipiec-2026':locationPhoto('Wrocław, Rynek.jpg','Aktron','CC BY 3.0','Rynek we Wrocławiu'),
 'okuninka-smierc-po-wychlodzeniu-2026':locationPhoto('Jezioro Białe, Okuninka ~22jashnt.jpg','Grzegorz W. Tężycki','CC BY-SA 4.0','Jezioro Białe w Okunince'),
 'swinoujscie-nieudzielenie-pomocy-2026':locationPhoto('Świnoujście, Polska, Plac Słowiański - panoramio.jpg','Mietek Ł','CC BY-SA 3.0','Plac Słowiański w Świnoujściu'),
 'Warszawa · Polska':locationPhoto('2023 Warszawa Wyjazd, 2.jpg','Cybularny','CC0 1.0','Ulica Wyjazd na osiedlu Marina Mokotów w Warszawie'),
 "ostroleka-rod-bemowo-zabojstwo-2024":locationPhoto("Ratusz miejski ostroleka.jpg","Blamster19","CC0","Ratusz w Ostrołęce"),
 "Londyn · Wielka Brytania":locationPhoto("London - Old Bailey.jpg","Txllxt TxllxT","CC BY-SA 4.0","Old Bailey w Londynie"),
 "czestochowa-ataki-2025":locationPhoto("Częstochowa pl. Biegańskiego, dawny ratusz.jpg","Cytryniasta","CC BY-SA 3.0","Dawny ratusz w Częstochowie"),
 "gorczyca-smierc-2026":locationPhoto("Gorczyca sluzowanie 1.jpg","Ludek","CC BY-SA 2.5","Kanał Augustowski w Gorczycy"),
 "Lawrence · USA":locationPhoto("Lawrence Superior Courthouse - Lawrence, MA - DSC03650.JPG","Daderot","CC0","Budynek sądu w Lawrence"),
 "katowice-dab-smierc-po-pozarze-2026":locationPhoto("Panoramic view of Katowice.jpg","Derbrauni","CC BY 4.0","Panorama Katowic"),
 "ca-winnipeg-lyons-2026":locationPhoto("Winnipeg skyline snowy.jpg","Quintin Soloviev","CC0","Panorama Winnipeg"),
 "Auckland · Nowa Zelandia":locationPhoto("Auckland CBD sunset PA02.jpg","Paora","CC0","Panorama Auckland"),
 "ca-aurora-xuereb-2026":locationPhoto("Aurora ON.JPG","P199","CC BY-SA 3.0","Ratusz w Aurorze"),
 'Tuchola · Polska':locationPhoto('Tuchola Rynek Wolności Square.jpg','Bornholm','CC BY-SA 4.0','Rynek w Tucholi'),
 'gryfino-atak-2026':locationPhoto('Gryfino zza Odry.jpg','Albus z Vengerbergu','CC BY-SA 4.0','Widok Gryfina zza Odry'),
 'smierc-nastolatki-z-mlawy':locationPhoto('Episcopal palace in Płock (now courthouse).jpg','Mens','CC BY-SA 3.0 PL','Budynek Sądu Okręgowego w Płocku'),
 'czeladz-zabojstwo-2017':locationPhoto('Rynek Czeladź.jpg','Michał Sz.','CC BY-SA 4.0','Rynek w Czeladzi'),
 'jp-komae-luffy-2023':locationPhoto('Komae City Hall.jpg','Lover of Romance','CC BY-SA 3.0','Ratusz w Komae')
};
const selectedPhotos = {
 'okuninka-smierc-po-wychlodzeniu-2026':'winter',
 'wroclaw-upadek-lipiec-2026':'tape',
 'swinoujscie-nieudzielenie-pomocy-2026':'patrol',
 'szaflary-smierc-2026':'police',
 'ca-aurora-xuereb-2026':'canada'
};
function reportPhoto(report, countryCode) {
 if (report.photo?.url && report.photo?.source && report.photo?.credit && report.photo?.alt && ['case','illustration'].includes(report.photo.kind)) return report.photo;
 const contextual = locationPhotos[report.id || report.place];
 if (contextual) return contextual;
 const key = selectedPhotos[report.id];
 if (countryCode === 'PL' && !['police','patrol'].includes(key)) return null;
 return stock[key] || null;
}

function node(tag, label, className) {
  const element = document.createElement(tag);
  if (label) element.textContent = label;
  if (className) element.className = className;
  return element;
}

function link(label, url, className) {
  const element = node('a', label, className);
  element.href = url;
  return element;
}

function newTabLink(label, url, className) {
  const element = link(`${label} ↗`, url, className);
  element.target = '_blank';
  element.rel = 'noopener';
  return element;
}

function formatNewsDate(date,month='short') {
  return new Date(date+'T12:00:00Z').toLocaleDateString(uiLanguage(),{day:'numeric',month,year:'numeric',timeZone:'Europe/Warsaw'});
}

export function showNews(catalog,onCase) {
  const list = document.getElementById('news-list') ?? document.getElementById('archive');
  const filter = document.getElementById('news-country');
  const archiveLink = document.querySelector('.archive-link');
  const isArchive = list.hasAttribute('data-news-archive');
  const count = document.getElementById('archive-count');
  const query = document.getElementById('archive-query');
  const year = document.getElementById('archive-year');
  const month = document.getElementById('archive-month');
  const category = document.getElementById('archive-category');
  const order = document.getElementById('archive-order');
  const pagination = document.getElementById('archive-pagination');
  const years = new Set();
  const categories = new Map();
  const normalize = s => String(s ?? '').toLocaleLowerCase('pl').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ł/g,'l');
  let page = 1;
  const featuredCount = 6;
  const compactCount = 20;
  const lead = document.getElementById('news-top');
  const more = document.getElementById('older-news');
  const batch = 6;
  let shown = compactCount;
  const cards = [];
  const usedPhotos = new Set();
  const countryCodes = new Map();
  const regionNames = () => new Intl.DisplayNames([uiLanguage()],{type:'region'});
  const standaloneCodes = {'Polska':'PL','Wielka Brytania':'GB','USA':'US','Nowa Zelandia':'NZ'};
  const pageSize = featuredCount + compactCount;
  const featured = node('div',null,'news-featured-grid');
  const compact = node('div',null,'news-journal');
  const empty = node('p','Brak wiadomości dla wybranego kraju.','news-empty');
  const countries = new Set();
  // A cached catalog can still reference yesterday's news modules.
  const currentReports = polishReports.length + internationalReports.length > catalog.reports.length
    ? [...polishReports.map(r => r.id ? r : {...r, country:'PL'}), ...internationalReports]
    : catalog.reports;
  const reports = [...currentReports].sort((a,b)=>b.date.localeCompare(a.date));
  for (const report of reports) {
    const item = report.id && catalog.cases.find(e=>e.id===report.id);
    const entry = item && {...item, location:catalog.places[item.place]};
    const code = entry?.location?.country ?? report.country;
    // Standalone reports can cover countries with no map entry yet.
    const name = catalog.countries[code]?.pl ?? report.place?.split(' · ').pop().trim() ?? 'Nieustalony kraj';
    const country = name === 'USA' ? catalog.countries.US.pl : name;
    countries.add(country);
    const regionCode = code || standaloneCodes[report.place?.split(' · ').pop().trim()];
    if(regionCode) countryCodes.set(country,regionCode);
    const place = entry?.location ? entry.location.name.pl + ' · ' + country : (report.place ?? country);
    const article = node('article');
    const date = node('time',formatNewsDate(report.date));
    date.dateTime = report.date;
    const meta = node('div',null,'news-meta');
    const stage = node('span',report.stage);
    meta.append(date,stage);
    const source = report.source ?? entry?.source;
    const sourceLink = source ? newTabLink(source[0],source[1]) : null;
    if (sourceLink) {
      sourceLink.title = source[0];
      sourceLink.setAttribute('aria-label','Źródło: '+source[0]+' (nowa karta)');
    }
    const actions = node('div',null,'news-actions');
    if (entry?.location) {
      const action = onCase ? node('button','Pokaż sprawę na mapie') : link('Pokaż sprawę na mapie','./?sprawa='+encodeURIComponent(entry.id));
      if (onCase) {
        action.type='button';
        action.addEventListener('click',()=>onCase(entry));
      }
      actions.append(action);
    }
    if (sourceLink) actions.append(sourceLink);
    const placeLabel = node('strong',place,'news-place');
    const headline = node('h3');
    const title = document.createTextNode(report.title);
    const summary = node('p',report.summary);
    const localized = () => {
      const copy = newsTranslation(report,uiLanguage());
      title.data = copy.title;
      summary.textContent = copy.summary;
      stage.textContent = copy.stage;
      date.textContent = formatNewsDate(report.date);
      article.lang = copy.translated ? uiLanguage() : 'pl';
      const displayCountry = regionCode ? regionNames().of(regionCode) : country;
      placeLabel.textContent = place.includes(' · ') ? place.slice(0,place.lastIndexOf(' · '))+' · '+displayCountry : displayCountry;
      return normalize([report.title,report.summary,copy.title,copy.summary,place,placeLabel.textContent,copy.stage,report.stage,source?.[0]].join(' '));
    };
    const visual = node('div',null,'news-visual');
    const candidate = reportPhoto(report, regionCode);
    const photoKey = candidate && (candidate.source || candidate.url);
    const picture = candidate && !usedPhotos.has(photoKey) ? candidate : null;
    if(picture) usedPhotos.add(photoKey);
    let credit;
    if(picture) {
      const img = node('img',null,'news-photo');
      img.alt = picture.alt;
      img.loading = 'lazy';
      img.decoding = 'async';
      img.referrerPolicy = 'no-referrer';
      // Keep attribution available both on the thumbnail and in the expanded story.
      const label = picture.kind==='case' ? node('span','Zdjęcie ze sprawy','news-photo-label') : null;
      credit = newTabLink((picture.kind==='case'?'':picture.alt+' · ')+'Fot. '+picture.credit,picture.source,'news-photo-credit');
      credit.title = 'Autor, źródło i warunki wykorzystania fotografii';
      img.addEventListener('error',()=>{
        visual.hidden=true;
        credit.hidden=true;
      },{once:true});
      visual.append(img);
      if(label) visual.append(label);
      const info = credit.cloneNode(true);
      info.className = 'news-photo-info';
      info.title = credit.textContent;
      visual.append(info);
      img.src = picture.url;
    }
    const body = node('div',null,'news-card-body');
    const detail = node('div',null,'news-detail');
    detail.id = 'news-detail-'+cards.length;
    const toggle = node('button',null,'news-toggle');
    toggle.type = 'button';
    toggle.setAttribute('aria-controls',detail.id);
    const expand = open => {
      detail.hidden = !open;
      toggle.setAttribute('aria-expanded',String(open));
    };
    toggle.addEventListener('click',()=>expand(detail.hidden));
    if(picture) article.append(visual);
    article.append(body);
    // Filtering can move a story between the lead grid and the daily list.
    const setLayout = (featured,leadStory=false) => {
      const layout = leadStory ? 'news-lead' : featured ? 'news-card-featured' : 'news-card-compact';
      if (article.classList.contains(layout)) return;
      article.className = 'news-card '+layout;
      if (featured) {
        detail.remove();
        headline.replaceChildren(title);
        meta.replaceChildren(date,stage);
        if (sourceLink) actions.append(sourceLink);
        body.replaceChildren(placeLabel,meta,headline,summary);
        if (credit) body.append(credit);
        body.append(actions);
      } else {
        toggle.replaceChildren(title);
        headline.replaceChildren(toggle);
        meta.replaceChildren(stage);
        if (!isArchive) {
          const info = node('div',null,'news-line');
          info.append(placeLabel,date);
          body.replaceChildren(info,headline,meta);
        } else body.replaceChildren(placeLabel,headline,meta);
        if (sourceLink) meta.append(sourceLink);
        detail.replaceChildren(summary);
        if (credit) detail.append(credit);
        if (actions.childElementCount) detail.append(actions);
        expand(false);
        article.append(detail);
      }
    };
    article.dataset.country = country;
    const kind = report.category ?? entry?.category ?? 'uncategorized';
    const kindName = catalog.categories?.[kind]?.pl ?? (kind === 'uncategorized' ? 'Bez kategorii' : kind);
    years.add(report.date.slice(0,4));
    categories.set(kind,kindName);
    cards.push({article,country,date:report.date,kind,localized,setLayout,search:localized()+' '+normalize(kindName)});
  }
  for (const country of [...countries].sort((a,b) => a.localeCompare(b, 'pl'))) {
    filter.add(new Option(countryCodes.has(country)?regionNames().of(countryCodes.get(country)):country, country));
  }
  for (const value of [...years].sort().reverse()) year?.add(new Option(value,value));
  for (const [key,label] of [...categories].sort((a,b)=>a[1].localeCompare(b[1],'pl'))) category?.add(new Option(label,key));
  function readParams() {
    const params = new URLSearchParams(location.search);
    const selected = params.get('kraj');
    filter.value = countries.has(selected) ? selected : '';
    if (!isArchive) return;
    query.value = params.get('q') ?? '';
    const selectParam = (control,key,defaultValue='') => {
      const value = params.get(key);
      control.value = [...control.options].some(option=>option.value===value) ? value : defaultValue;
    };
    selectParam(year,'rok');
    selectParam(month,'miesiac');
    selectParam(category,'kategoria');
    selectParam(order,'sort','new');
    const requested = Number(params.get('strona'));
    page = Number.isSafeInteger(requested) && requested > 0 ? requested : 1;
  }
  function pageUrl(target) {
    const url = new URL(location.href);
    const values = {kraj:filter.value,q:query?.value.trim(),rok:year?.value,miesiac:month?.value,kategoria:category?.value,sort:order?.value==='old'?'old':'',strona:target>1?String(target):''};
    for (const [key,value] of Object.entries(values)) {
      if (value) url.searchParams.set(key,value);
      else url.searchParams.delete(key);
    }
    return url;
  }
  function renderPagination(total) {
    if (!pagination) return;
    pagination.replaceChildren();
    pagination.hidden = total < 2;
    if (total < 2) return;
    function pageLink(label,target,ariaLabel,current=false) {
      const a = link(label,pageUrl(target).href,'archive-page-link');
      a.setAttribute('aria-label',ariaLabel);
      if (current) a.setAttribute('aria-current','page');
      a.addEventListener('click',event=>{
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        page = target;
        applyFilter('push');
        list.scrollIntoView({block:'start'});
        list.tabIndex = -1;
        list.focus({preventScroll:true});
      });
      pagination.append(a);
    }
    if (page>1) pageLink('‹ Poprzednia',page-1,'Poprzednia strona');
    const visible = [...new Set([1,total,...Array.from({length:5},(_,i)=>page+i-2).filter(n=>n>=1&&n<=total)])].sort((a,b)=>a-b);
    visible.forEach((n,i)=>{
      if (i && n-visible[i-1]>1) pagination.append(node('span','…','archive-page-gap'));
      pageLink(String(n),n,'Strona '+n,n===page);
    });
    if (page<total) pageLink('Następna ›',page+1,'Następna strona');
  }
  function applyFilter(historyMode='replace') {
    const words = normalize(query?.value).trim().split(/\s+/).filter(Boolean);
    const matches = cards.filter(card =>
      (!filter.value || filter.value === card.country) &&
      (!year?.value || card.date.startsWith(year.value+'-')) &&
      (!month?.value || card.date.slice(5,7)===month.value) &&
      (!category?.value || card.kind===category.value) &&
      words.every(word=>card.search.includes(word)));
    if (order?.value==='old') matches.sort((a,b)=>a.date.localeCompare(b.date));
    const total = Math.max(1,Math.ceil(matches.length/pageSize));
    page = Math.max(1,Math.min(page,total));
    const offset = isArchive ? (page-1)*pageSize : 0;
    const visible = isArchive ? matches.slice(offset,offset+pageSize) : matches.slice(0,featuredCount+shown);
    if (more) more.hidden = visible.length >= matches.length;
    const top = visible.slice(0,featuredCount);
    const rest = visible.slice(featuredCount);
    const leads = lead ? top.splice(0,2) : [];
    for (const card of leads) card.setLayout(false,true);
    if (lead) lead.replaceChildren(...leads.map(card=>card.article));
    for (const card of top) card.setLayout(true);
    featured.replaceChildren(...top.map(card=>card.article));
    const rows = document.createDocumentFragment();
    let lastDate;
    for (const card of rest) {
      if (!lastDate || (isArchive && card.date !== lastDate)) {
        const heading = node('div',null,'news-section-heading');
        if (!lastDate) {
          const label = node('h3','Pozostałe wiadomości');
          if (!isArchive && uiLanguage()==='pl') {
            label.replaceChildren('Pozostałe ',node('em','wiadomości'));
          }
          heading.append(label);
        }
        const day = node('time',formatNewsDate(card.date,'long'));
        day.dateTime = card.date;
        if (isArchive) heading.append(day);
        rows.append(heading);
        lastDate = card.date;
      }
      card.setLayout(false);
      rows.append(card.article);
    }
    compact.replaceChildren(rows);
    compact.hidden = rest.length === 0;
    featured.hidden = top.length === 0;
    empty.hidden = matches.length > 0;
    empty.textContent = 'Nie znaleziono wiadomości spełniających wybrane kryteria.';
    list.replaceChildren(featured,compact,empty);
    if (count) count.textContent = matches.length ? 'Wiadomości '+(offset+1)+'–'+(offset+visible.length)+' z '+matches.length+' (łącznie w archiwum: '+cards.length+')' : 'Brak wyników (łącznie w archiwum: '+cards.length+')';
    if (isArchive) {
      const url = pageUrl(page);
      if (historyMode==='push') history.pushState(history.state,'',url.href);
      else history.replaceState(history.state,'',url.href);
      renderPagination(total);
    } else if (archiveLink) {
      const url = new URL(archiveLink.href);
      if (filter.value) url.searchParams.set('kraj',filter.value);
      else url.searchParams.delete('kraj');
      url.searchParams.set('lang',uiLanguage());
      archiveLink.href = url.href;
    }
  }
  function resetPage() { page=1; shown=compactCount; applyFilter(); }
  more?.addEventListener('click',()=>{
    const firstNew = shown;
    shown += batch;
    applyFilter();
    compact.querySelectorAll('.news-toggle')[firstNew]?.focus({preventScroll:true});
  });
  document.getElementById('archive-reset')?.addEventListener('click',()=>{
    filter.value = '';
    query.value = '';
    year.value = '';
    month.value = '';
    category.value = '';
    order.value = 'new';
    resetPage();
  });
  for (const control of [filter,year,month,category,order]) control?.addEventListener('change',resetPage);
  query?.addEventListener('input',resetPage);
  if (isArchive) window.addEventListener('popstate',()=>{readParams(); applyFilter();});
  readParams();
  applyFilter();
  function updateLanguage(){
    for(const card of cards) card.search=card.localized()+' '+normalize(categories.get(card.kind));
    for(const option of filter.options) if(countryCodes.has(option.value)) option.textContent=regionNames().of(countryCodes.get(option.value));
    applyFilter();
    if (!isArchive) localize();
  }
  document.addEventListener('css-ui-language',updateLanguage);
  new MutationObserver(updateLanguage).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  updateLanguage();
}
