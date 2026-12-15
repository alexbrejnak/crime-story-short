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
  const archive = document.getElementById('archive');
  const reports = [...catalog.reports].sort((a,b)=>b.date.localeCompare(a.date));
  for (const report of reports) {
    const item = report.id && catalog.cases.find(e=>e.id===report.id);
    const entry = item && {...item, location:catalog.places[item.place]};
    if (report.id && !entry) continue;
    const country = entry?.location.country ?? report.country;
    const scope = country === 'PL' ? 'pl' : 'world';
    const place = entry
      ? entry.location.name.pl + ' · ' + catalog.countries[country].pl
      : report.place;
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

    article.dataset.scope = scope;
    (archive || document.getElementById(scope==='pl'?'news-list':'world-list')).append(article);
  }
  if (archive) {
    const filter = document.getElementById('scope');
    const apply = () => {
      for (const card of archive.children) card.hidden = !!filter.value && filter.value!==card.dataset.scope;
    };
    filter.addEventListener('change',apply);
    apply();
  }
}
