import { setupMapLanguage, placeName, effectiveLanguage, browserLanguage } from './map-language.mjs?v=atlas-night-1';
import { catalog } from './data.mjs?v=20261215-linked';

const locale = document.documentElement.lang;
const local = translations => translations[locale] ?? translations[catalog.defaultLocale];
const normalize = text => String(text).toLocaleLowerCase(locale).normalize('NFD')
  .replace(/\p{Diacritic}/gu, '').replaceAll('ł', 'l');
const statusLabels = {
  resolved: { pl: 'Rozwiązane' },
  unresolved: { pl: 'Niewyjaśnione' },
  ongoing: { pl: 'W toku' },
  unconfirmed: { pl: 'Brak potwierdzenia' },
};
const statusName = value => local(statusLabels[value]);
const recentOnly = document.getElementById('recent-only');
const changes = await fetch('./changes.json', {cache:'no-cache'}).then(r=>r.json()).catch(()=>null);
if (!changes) {
  recentOnly.disabled = true;
  document.getElementById('recent-legend').textContent = 'Daty zmian są chwilowo niedostępne.';
}
const week = 7 * 86400;
// Last import of the initial 255 cases. Only the launch news counts as recent.
const baseline = 1796970776;
const launchNews = new Set(['szaflary-smierc-2026','czestochowa-ataki-2025','gorczyca-smierc-2026']);
const eligible = (id, updated) => updated > baseline || launchNews.has(id);
const isRecent = entry => {
  const updated = changes?.[entry.id]?.[1];
  if (!eligible(entry.id, updated)) return false;
  const age = Date.now()/1000 - updated;
  return age >= 0 && age < week;
};
const changeKind = entry => {
  if (!isRecent(entry)) return 0;
  const [added, updated] = changes[entry.id];
  return added === updated ? 1 : 2;
};
const ringClass = ['', ' recent', ' recent updated', ' recent mixed'];
const ringText = ['', ' · nowe', ' · zaktualizowane', ' · nowe i zaktualizowane'];
const cases = catalog.cases.map(entry => ({
  ...entry,
  status: entry.status ?? "unconfirmed",
  location: catalog.places[entry.place],
  copy: local(entry.text),
}))
  .sort((a, b) => Math.max(...b.years) - Math.max(...a.years));
const regionName = id => id ? local(catalog.regions[id]) : '';
const language = document.getElementById('map-language');
const placeLabel = id => placeName(id, local(catalog.places[id].name), effectiveLanguage(language));
const countryName = id => local(catalog.countries[id]);
function detectLanguage() {
  const detected = browserLanguage(navigator.languages?.length ? navigator.languages : [navigator.language || 'pl']);
  language.dataset.detected = detected;
  const name = language.querySelector('option[value="' + detected + '"]').textContent.split(' (')[0];
  language.querySelector('option[value="auto"]').textContent = 'Auto · ' + name;
}
detectLanguage();
language.value = 'auto';
for (const control of [language, document.getElementById('map-style')]) {
  const key = 'css.mapa.' + control.id;
  try {
    const saved = localStorage.getItem(key);
    if ([...control.options].some(o => o.value === saved)) control.value = saved;
  } catch {}
  control.addEventListener('change', () => {
    try { localStorage.setItem(key, control.value); } catch {}
  });
}
const categoryName = id => local(catalog.categories[id]);
const yearLabel = years => years.length === 1 ? years[0] : `${years[0]}–${years.at(-1)}`;
const byId = id => document.getElementById(id);
const query = byId('query');
const country = byId('country');
const region = byId('region');
const category = byId('category');
const year = byId('year');
const status = byId('status');
const episodeOnly = byId('episode-only');
const cards = byId('cards');
const mapStatus = byId('map-status');
const leaflet = window.L;
const polandBounds = [[49.0, 14.1], [54.85, 24.15]];
const worldBounds = [[-85.05112878, -180], [85.05112878, 180]];
const tiles = {
  url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
  options: {
    attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    bounds: worldBounds,
    noWrap: true,
    maxZoom: 19,
    referrerPolicy: 'strict-origin-when-cross-origin',
  },
};
let map;
let markers;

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

function fillOptions(select, values, label) {
  for (const value of new Set(values)) select.add(new Option(label(value), value));
}

fillOptions(status, Object.keys(statusLabels), statusName);
country.options[0].textContent = countryName('PL');
fillOptions(country, Object.keys(catalog.countries)
  .filter(id => id !== 'PL').sort((a, b) => countryName(a).localeCompare(countryName(b), locale)), countryName);

function countryCases() {
  return cases.filter(entry => !country.value || entry.location.country === country.value);
}

function refreshCountryOptions() {
  const available = countryCases();
  const regionIds = available.map(entry => entry.location.region).filter(Boolean);
  region.replaceChildren(new Option('Wszystkie', ''));
  fillOptions(region, regionIds.sort((a, b) => regionName(a).localeCompare(regionName(b), locale)), regionName);
  byId('overview').disabled = !map || !country.value;
  byId('overview').hidden = !country.value || country.value === 'PL';
  byId('world-view').setAttribute('aria-pressed', String(!country.value));
  byId('poland-view').setAttribute('aria-pressed', String(country.value === 'PL'));
  region.disabled = regionIds.length === 0;
  byId('region-filter').hidden = region.disabled;
  byId('region-label').textContent = country.value === 'PL' ? 'Województwo' : 'Region';
  const options = [
    [category, available.map(entry => entry.category)
      .sort((a, b) => categoryName(a).localeCompare(categoryName(b), locale)), categoryName],
    [year, available.flatMap(entry => entry.years).sort((a, b) => b - a), String],
  ];
  for (const [select, values, label] of options) {
    const previous = select.value;
    select.replaceChildren(new Option('Wszystkie', ''));
    fillOptions(select, values, label);
    if (values.includes(select === year ? Number(previous) : previous)) select.value = previous;
  }
}

function showCountryView() {
  if (!map) return;
  if (!country.value) {
    map.setView([25, 0], map.getMinZoom(), { animate: false });
    return;
  }
  const centers = countryCases().map(entry => entry.location.center);
  const bounds = country.value === 'PL' ? polandBounds : centers;
  if (bounds.length) map.fitBounds(bounds, { padding: [24, 24], maxZoom: 8, animate: false });
}

const resultsPanel = byId('results');
const toggleCases = byId('toggle-cases');
const moreCases = byId('more-cases');
const filterPanel = byId('filter-panel');
const toggleFilters = byId('toggle-filters');
const settings = document.querySelector('.settings');
const legend = document.querySelector('.legend');
const pageSize = 9;
let cardOrder = [];

function nextCards() {
  const offset = cards.childElementCount;
  const batch = cardOrder.slice(offset, offset + pageSize);
  cards.append(...batch.map(cardFor));
  moreCases.hidden = cards.childElementCount >= cardOrder.length;
}

function displayCards(selected) {
  cardOrder = selected ? [selected,...displayedCases.filter(c => c !== selected)] : displayedCases;
  cards.replaceChildren();
  nextCards();
  if (!cardOrder.length) cards.append(node('p','Brak spraw pasujących do filtrów.','empty'));
}

function setList(open) {
  resultsPanel.hidden = !open;
  toggleCases.setAttribute('aria-expanded', String(open));
  toggleCases.querySelector('b').textContent = open ? 'Zwiń listę ↑' : 'Lista spraw ↓';
  if (open && !cards.childElementCount) displayCards();
}

toggleCases.onclick = () => setList(resultsPanel.hidden);
byId('hide-cases').onclick = () => { setList(false); toggleCases.focus(); };
moreCases.onclick = () => {
  const index = cards.childElementCount;
  nextCards();
  cards.children[index]?.focus({ preventScroll:true });
};
toggleFilters.onclick = () => {
  filterPanel.hidden = !filterPanel.hidden;
  toggleFilters.setAttribute('aria-expanded', String(!filterPanel.hidden));
};
document.addEventListener('click', event => {
  for (const menu of [settings, legend]) if (!menu.contains(event.target)) menu.open = false;
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  for (const menu of [settings, legend]) if (menu.open) {
    menu.open = false;
    menu.querySelector('summary').focus();
    return;
  }
  if (!filterPanel.hidden) { toggleFilters.click(); toggleFilters.focus(); }
});

function selectCase(entry) {
  displayCards(entry);
  setList(true);
  const card = byId(entry.id);
  cards.querySelector('.selected')?.classList.remove('selected');
  card.classList.add('selected');
  card.focus({ preventScroll: true });
  card.scrollIntoView({ block: 'nearest' });
}

function markerBadge(caseCount, hasEpisode) {
  const badge = node('span', String(caseCount));
  if (hasEpisode) {
    const play = node('span', '▶ ', 'pin-play');
    play.setAttribute('aria-hidden', 'true');
    badge.prepend(play);
  }
  return badge;
}

function groupIcon(cluster) {
  const children = cluster.getAllChildMarkers();
  const caseCount = children.reduce((total, marker) => total + marker.options.caseCount, 0);
  const hasEpisode = children.some(marker => marker.options.hasEpisode);
  const recent = children.reduce((mask, marker) => mask | marker.options.recent, 0);
  const size = caseCount >= 100 ? 50 : caseCount >= 10 ? 42 : 36;
  const badge = markerBadge(caseCount, hasEpisode);
  const label = hasEpisode ? ' · grupa spraw z odcinkiem CSS' : ' · grupa spraw';
  badge.append(node('span', label + ringText[recent] + ' · przybliż mapę', 'group-label'));
  return leaflet.divIcon({
    className: 'place-group' + (hasEpisode ? ' has-episode' : '') + ringClass[recent],
    html: badge, iconSize: [size, size], iconAnchor: [size / 2, size / 2],
  });
}

function cardFor(entry) {
  const card = node('article', null, 'card');
  card.id = entry.id;
  card.tabIndex = -1;
  const title = node('h3', entry.copy.title);
  const locationDetails = [local(entry.location.name), regionName(entry.location.region), countryName(entry.location.country)];
  const metadata = node('p', [...locationDetails, yearLabel(entry.years), categoryName(entry.category)].filter(Boolean).join(' · '), 'metadata');
  const caseStatus = node('p', `Status: ${statusName(entry.status)}`, 'case-status');
  const actions = node('div', null, 'actions');
  if (entry.episode) {
    const episode = typeof entry.episode === 'string'
      ? { platform: 'YouTube', url: `https://www.youtube.com/watch?v=${entry.episode}` }
      : entry.episode;
    actions.append(newTabLink(`Otwórz odcinek na ${episode.platform}`, episode.url, 'episode'));
  }
  if (map) {
    const button = node('button', 'Pokaż na mapie');
    button.type = 'button';
    button.addEventListener('click', () => {
      map.setView(entry.location.center, 9);
      byId('map').scrollIntoView({ block: 'nearest' });
      const marker = markers.getLayers().find(layer => layer.options.place === entry.place);
      if (!marker) return;
      if (markers.zoomToShowLayer) {
        markers.zoomToShowLayer(marker, () => marker.openPopup());
      } else {
        marker.openPopup();
      }
    });
    actions.append(button);
  }
  const sources = node('details');
  const reference = node('p');
  reference.append(newTabLink(...entry.source));
  sources.append(node('summary', 'Źródła'), reference);
  for (const report of catalog.reports.filter(r => r.id === entry.id)) {
    const update = node('p', formatNewsDate(report.date) + ' · ' + report.summary + ' ');
    if (report.source && report.source[1] !== entry.source[1]) update.append(newTabLink(...report.source));
    sources.append(update);
  }
  if (entry.statusNote) sources.append(node('p', local(entry.statusNote)));
  if (entry.statusSource) {
    const statusReference = node('p');
    statusReference.append(newTabLink(...entry.statusSource));
    sources.append(statusReference);
  }
  if (typeof entry.episode === 'string') {
    sources.append(newTabLink('Karta odcinka Crime Story Short', `https://crimestoryshort.us.ci/odcinki/${entry.episode}/`));
  }
  if (isRecent(entry)) {
    const [added,updated] = changes[entry.id];
    const time = node('time', (added===updated ? 'Nowa' : 'Aktualizacja') + ' · ' + new Date(updated*1000).toLocaleDateString('pl-PL',{day:'numeric', month:'short',timeZone:'Europe/Warsaw'}),'change-date' + (changeKind(entry) === 2 ? ' updated' : ''));
    time.dateTime = new Date(updated*1000).toISOString();
    time.title = 'Dodano na mapę: ' + new Date(added*1000).toLocaleString('pl-PL') + ' · Ostatnia zmiana: ' + new Date(updated*1000).toLocaleString('pl-PL');
    card.append(time);
  }
  card.append(metadata, title, caseStatus, node('p', entry.copy.summary), actions, sources);
  return card;
}

function renderMarkers(results) {
  if (!markers) return;
  markers.clearLayers();
  const byPlace = new Map();
  for (const entry of results) {
    if (!byPlace.has(entry.place)) byPlace.set(entry.place, []);
    byPlace.get(entry.place).push(entry);
  }
  for (const entries of byPlace.values()) {
    const { place, location } = entries[0];
    const name = placeLabel(place);
    const popup = node('div');
    popup.append(node('strong', name));
    for (const entry of entries) {
      const row = node('p');
      const anchor = link(entry.episode ? '▶ ' + entry.copy.title : entry.copy.title, `#${entry.id}`);
      anchor.addEventListener('click', event => {
        event.preventDefault();
        selectCase(entry);
      });
      row.append(anchor);
      popup.append(row);
    }
    const hasEpisode = entries.some(entry => entry.episode);
    const recent = entries.reduce((mask, entry) => mask | changeKind(entry), 0);
    const badge = markerBadge(entries.length, hasEpisode);
    const size = hasEpisode ? 34 : 29;
    const icon = leaflet.divIcon({
      className: (hasEpisode ? 'pin has-episode' : 'pin') + ringClass[recent], html: badge,
      iconSize: [size, size], iconAnchor: [size / 2, size / 2],
    });
    const marker = leaflet.marker(location.center, {
      icon, title: name, place, caseCount: entries.length, hasEpisode, recent,
    })
      .bindPopup(popup, { maxHeight: 250 });
    marker.on('add', () => {
      marker.getElement()?.setAttribute('aria-label', name + (hasEpisode ? ' · z odcinkiem CSS' : '') + ringText[recent]);
    });
    markers.addLayer(marker);
  }
}

let displayedCases = [];
function plural(n, one, few, many) {
  if (n === 1) return one;
  return n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? few : many;
}
function render() {
  const words = normalize(query.value).trim().split(/\s+/).filter(Boolean);
  const available = countryCases();
  const results = available.filter(entry => {
    const searchable = normalize([
      entry.copy.title, entry.copy.summary, local(entry.location.name),
      regionName(entry.location.region), countryName(entry.location.country), categoryName(entry.category), ...entry.years,
    ].join(' '));
    return words.every(word => searchable.includes(word))
      && (!region.value || entry.location.region === region.value)
      && (!category.value || entry.category === category.value)
      && (!year.value || entry.years.includes(Number(year.value)))
      && (!status.value || entry.status === status.value)
      && (!recentOnly.checked || isRecent(entry))
      && (!episodeOnly.checked || entry.episode);
  });
  byId('count').textContent = `${results.length} / ${available.length}`;
  displayedCases = results;
  const n = results.length, m = new Set(results.map(e => e.location.country)).size;
  byId('tally').textContent = n + ' ' + plural(n,'sprawa','sprawy','spraw') + ' · ' + m + ' ' + plural(m,'kraj','kraje','krajów');
  const active = [country,region,category,year,status].filter(el=>el.value).length
    + Number(episodeOnly.checked) + Number(recentOnly.checked);
  toggleFilters.querySelector('span').textContent = active ? 'Filtry (' + active + ')' : 'Filtry';
  if (!resultsPanel.hidden) displayCards();
  else cards.replaceChildren();
  renderMarkers(results);
  map?.fire('casesupdated');
}

function fitMinimumZoom() {
  const size = map.getSize();
  const worldSize = map.getPixelWorldBounds(0).getSize().x;
  // Keep the entire world width available, including on narrow screens.
  map.setMinZoom(Math.max(0, Math.log2(size.x / worldSize)));
}

if (leaflet) {
  map = leaflet.map('map', {
    zoomControl: false,
    maxZoom: 19,
    scrollWheelZoom: false,
    zoomSnap: 0,
    maxBounds: worldBounds,
    maxBoundsViscosity: 1,
  });
  leaflet.control.zoom({position:'bottomright', zoomInTitle:'Przybliż', zoomOutTitle:'Oddal'}).addTo(map);
  map.attributionControl.setPrefix(false);
  map.attributionControl.setPosition('bottomleft');
  fitMinimumZoom();
  map.on('resize', () => {
    const world = !country.value && Math.abs(map.getZoom() - map.getMinZoom()) < .01;
    fitMinimumZoom();
    if (world) showCountryView();
  });
  showCountryView();
  const tileLayer = leaflet.tileLayer(tiles.url, tiles.options);
  tileLayer.on('tileerror', () => {
    mapStatus.hidden = false;
    mapStatus.textContent = 'Część podkładu mapy może być niedostępna. Lista spraw jest dostępna.';
  });
  tileLayer.on('tileload', () => { mapStatus.hidden = true; });
  markers = (leaflet.markerClusterGroup?.({
    iconCreateFunction: groupIcon,
    maxClusterRadius: zoom => zoom === 0 ? 54 : zoom <= 3 ? 85 : 55,
    showCoverageOnHover: false,
  }) ?? leaflet.layerGroup()).addTo(map);
  language.addEventListener('input', () => renderMarkers(displayedCases));
  setupMapLanguage(map, tileLayer, language, byId('language-message'), () => markers.getLayers());
  window.addEventListener('languagechange', () => {
    const previous = effectiveLanguage(language);
    detectLanguage();
    if (previous !== effectiveLanguage(language)) {
      renderMarkers(displayedCases);
      language.dispatchEvent(new Event('change'));
    }
  });
  byId('group-legend').hidden = !markers.zoomToShowLayer;
  byId('overview').addEventListener('click', showCountryView);
  for (const [buttonId, countryId] of [['world-view', ''], ['poland-view', 'PL']]) {
    const button = byId(buttonId);
    button.disabled = false;
    button.addEventListener('click', () => {
      country.value = countryId;
      updateCountryView();
    });
  }
} else {
  byId('map').hidden = true;
  mapStatus.hidden = false;
  mapStatus.textContent = 'Mapa jest chwilowo niedostępna. Skorzystaj z listy spraw.';
}
const form = byId('filters');
form.addEventListener('submit', event => event.preventDefault());
function updateCountryView() {
  refreshCountryOptions();
  showCountryView();
  render();
}

form.addEventListener('input', event => {
  if (event.target === country) updateCountryView();
  else render();
  if (event.target !== country) {
    setList(!map || !!query.value.trim() || [region,category,year,status].some(el=>el.value)
      || episodeOnly.checked || recentOnly.checked);
  }
});
form.addEventListener('reset', () => setTimeout(() => { setList(!map); updateCountryView(); }, 0));
refreshCountryOptions();
render();
if (!map) setList(true);

function formatNewsDate(date) {
  return new Date(date+'T12:00:00Z').toLocaleDateString('pl-PL',{day:'numeric',month:'short',year:'numeric',timeZone:'Europe/Warsaw'});
}
function openNewsCase(entry) {
  country.value = entry.location.country;
  query.value = '';
  region.value = category.value = year.value = status.value = '';
  episodeOnly.checked = recentOnly.checked = false;
  refreshCountryOptions();
  render();
  selectCase(entry);
  if (!map) return;
  map.closePopup();
  map.setView(entry.location.center, 10, {animate:false});
  const popup = node('div');
  popup.append(node('strong',placeLabel(entry.place)),node('p',entry.copy.title));
  leaflet.popup({autoPan:false}).setLatLng(entry.location.center).setContent(popup).openOn(map);
  byId('map').scrollIntoView({block:'center'});
}
import {showNews} from './news-feed.mjs?v=4';
showNews({ ...catalog, cases }, openNewsCase);
const requestedCase = new URLSearchParams(location.search).get('sprawa');
const selectedNews = cases.find(entry=>entry.id===requestedCase);
if (selectedNews) openNewsCase(selectedNews);

// Re-evaluate only when an item crosses the rolling seven-day boundary.
let expiryTimer;
function scheduleExpiry() {
  clearTimeout(expiryTimer);
  const now = Date.now();
  const next = Object.entries(changes || {}).filter(([id,[,t]])=>eligible(id,t)).flatMap(([, [,t]])=>[t*1000,(t+week)*1000])
    .filter(t=>t>now).sort((a,b)=>a-b)[0];
  if (next) expiryTimer = setTimeout(()=>{ render(); scheduleExpiry(); }, Math.min(next-now+50,2147483647));
}
scheduleExpiry();
