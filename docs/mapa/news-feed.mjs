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
  const olderNews = document.getElementById('older-news');
  const batchSize = 6;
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
    const sourceLink = newTabLink('Źródło',source[1]);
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
    article.append(meta,node('strong',place,'news-place'),node('h3',report.title),node('p',report.summary),actions);

    article.dataset.country = country;
    list.append(article);
  }
  for (const country of [...countries].sort((a,b) => a.localeCompare(b, 'pl'))) {
    filter.add(new Option(country, country));
  }
  const selected = new URLSearchParams(location.search).get('kraj');
  filter.value = countries.has(selected) ? selected : '';
  let matches = [];
  let shown = 0;
  function showNextBatch() {
    const batch = olderNews ? matches.slice(shown, shown + batchSize) : matches;
    for (const card of batch) card.hidden = false;
    shown += batch.length;
    if (olderNews) olderNews.hidden = shown === matches.length;
  }
  olderNews?.addEventListener('click', () => {
    const firstNewCard = matches[shown];
    showNextBatch();
    firstNewCard.tabIndex = -1;
    firstNewCard.focus({preventScroll:true});
  });
  function applyFilter() {
    matches = [];
    shown = 0;
    for (const card of list.children) {
      card.hidden = true;
      if (!filter.value || filter.value === card.dataset.country) matches.push(card);
    }
    showNextBatch();
    const url = new URL(archiveLink?.href ?? location.href);
    if (filter.value) url.searchParams.set('kraj', filter.value);
    else url.searchParams.delete('kraj');
    if (archiveLink) archiveLink.href = url.href;
    else history.replaceState(history.state, '', url.href);
  }
  filter.addEventListener('change', applyFilter);
  applyFilter();
}
