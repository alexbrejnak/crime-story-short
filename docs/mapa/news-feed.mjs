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
const selectedPhotos = {
  'okuninka-smierc-po-wychlodzeniu-2026':'winter',
  'wroclaw-upadek-lipiec-2026':'tape',
  'swinoujscie-nieudzielenie-pomocy-2026':'patrol',
  'gryfino-atak-2026':'patrol',
  'katowice-dab-smierc-po-pozarze-2026':'court',
  'smierc-nastolatki-z-mlawy':'court',
  'czeladz-zabojstwo-2017':'court',
  'szaflary-smierc-2026':'police',
  'czestochowa-ataki-2025':'court',
  'gorczyca-smierc-2026':'court',
  'jp-komae-luffy-2023':'court',
  'ca-winnipeg-lyons-2026':'tape',
  'ca-aurora-xuereb-2026':'canada'
};
function reportPhoto(report) {
  // Actual case photos require manually verified provenance and publication rights.
  if (report.photo?.url && report.photo?.source && report.photo?.credit && report.photo?.alt && ['case','illustration'].includes(report.photo.kind)) return report.photo;
  if (selectedPhotos[report.id]) return stock[selectedPhotos[report.id]];
  if (/papieros/i.test(report.title)) return stock.cigarettes;
  if (/Mokotow/i.test(report.title)) return stock.police;
  if (/wyrok|sąd|proces|oskarżenia|przyznanie/i.test(report.stage)) return stock.court;
  return stock.tape;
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

function formatNewsDate(date) {
  return new Date(date+'T12:00:00Z').toLocaleDateString('pl-PL',{day:'numeric',month:'short',year:'numeric',timeZone:'Europe/Warsaw'});
}

export function showNews(catalog,onCase) {
  const list = document.getElementById('news-list') ?? document.getElementById('archive');
  const filter = document.getElementById('news-country');
  const archiveLink = document.querySelector('.archive-link');
  const isMapFeed = list.id === 'news-list';
  const featuredCount = 6;
  const compactCount = 20;
  const cards = [];
  const featured = node('div',null,'news-featured-grid');
  const compact = node('div',null,'news-compact-grid');
  const compactHeading = node('h3','Pozostałe wiadomości','news-section-heading');
  const empty = node('p','Brak wiadomości dla wybranego kraju.','news-empty');
  const countries = new Set();
  const reports = [...catalog.reports].sort((a,b)=>b.date.localeCompare(a.date));
  for (const report of reports) {
    const item = report.id && catalog.cases.find(e=>e.id===report.id);
    const entry = item && {...item, location:catalog.places[item.place]};
    if (report.id && !entry) continue;
    const code = entry?.location.country ?? report.country;
    // Standalone reports can cover countries with no map entry yet.
    const name = catalog.countries[code]?.pl ?? report.place.split(' · ').pop().trim();
    const country = name === 'USA' ? catalog.countries.US.pl : name;
    countries.add(country);
    const place = entry ? entry.location.name.pl + ' · ' + country : report.place;
    const article = node('article');
    const date = node('time',formatNewsDate(report.date));
    date.dateTime = report.date;
    const meta = node('div',null,'news-meta');
    meta.append(date,node('span',report.stage));
    const source = report.source ?? entry.source;
    const sourceLink = newTabLink(isMapFeed ? source[0] : 'Źródło',source[1]);
    sourceLink.title = source[0];
    sourceLink.setAttribute('aria-label','Źródło: '+source[0]+' (nowa karta)');
    const actions = node('div',null,'news-actions');
    if (entry) {
      const action = onCase ? node('button','Pokaż sprawę na mapie') : link('Pokaż sprawę na mapie','./?sprawa='+encodeURIComponent(entry.id));
      if (onCase) {
        action.type='button';
        action.addEventListener('click',()=>onCase(entry));
      }
      actions.append(action);
    }
    actions.append(sourceLink);
    const placeLabel = node('strong',place,'news-place');
    const headline = node('h3',report.title);
    const summary = node('p',report.summary);
    if (isMapFeed) {
      const visual = node('div',null,'news-visual');
      const picture = reportPhoto(report);
      const img = node('img',null,'news-photo');
      img.alt = picture.alt;
      img.loading = 'lazy';
      img.decoding = 'async';
      img.referrerPolicy = 'no-referrer';
      const label = node('span',picture.kind==='case'?'Zdjęcie ze sprawy':'Zdjęcie ilustracyjne','news-photo-label');
      const credit = newTabLink('Fot. '+picture.credit,picture.source,'news-photo-credit');
      credit.title = 'Autor, źródło i warunki wykorzystania fotografii';
      img.addEventListener('error',()=>{
        img.hidden=true;
        label.textContent='Zdjęcie niedostępne';
        credit.hidden=true;
      },{once:true});
      visual.append(img,label);
      img.src = picture.url;
      const body = node('div',null,'news-card-body');
      const detail = node('details',null,'news-detail');
      detail.append(node('summary','Czytaj więcej'),summary.cloneNode(true));
      body.append(placeLabel,meta,headline,summary,detail,credit,actions);
      article.append(visual,body);
    } else {
      article.append(meta,placeLabel,headline,summary,actions);
    }
    article.dataset.country = country;
    cards.push(article);
    if (!isMapFeed) list.append(article);
  }
  for (const country of [...countries].sort((a,b) => a.localeCompare(b, 'pl'))) {
    filter.add(new Option(country, country));
  }
  const selected = new URLSearchParams(location.search).get('kraj');
  filter.value = countries.has(selected) ? selected : '';
  function applyFilter() {
    const matches = cards.filter(card => !filter.value || filter.value === card.dataset.country);
    if (isMapFeed) {
      const top = matches.slice(0,featuredCount);
      const rest = matches.slice(featuredCount,featuredCount+compactCount);
      for (const card of top) card.className = 'news-card news-card-featured';
      for (const card of rest) card.className = 'news-card news-card-compact';
      featured.replaceChildren(...top);
      compact.replaceChildren(...rest);
      compactHeading.hidden = rest.length === 0;
      compact.hidden = rest.length === 0;
      featured.hidden = top.length === 0;
      empty.hidden = matches.length > 0;
      list.replaceChildren(featured,compactHeading,compact,empty);
    } else {
      for (const card of cards) card.hidden = Boolean(filter.value && filter.value !== card.dataset.country);
    }
    const url = new URL(archiveLink?.href ?? location.href);
    if (filter.value) url.searchParams.set('kraj', filter.value);
    else url.searchParams.delete('kraj');
    if (archiveLink) archiveLink.href = url.href;
    else history.replaceState(history.state, '', url.href);
  }
  filter.addEventListener('change', applyFilter);
  applyFilter();
}
