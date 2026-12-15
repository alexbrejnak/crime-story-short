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
      visual.setAttribute('aria-hidden','true');
      visual.append(node('span','CSS / NEWS','news-visual-label'),node('span',code || 'WORLD','news-visual-code'));
      const body = node('div',null,'news-card-body');
      const detail = node('details',null,'news-detail');
      detail.append(node('summary','Czytaj więcej'),summary.cloneNode(true));
      body.append(placeLabel,meta,headline,summary,detail,actions);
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
