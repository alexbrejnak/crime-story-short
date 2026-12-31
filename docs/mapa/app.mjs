import {newsTranslation} from './news-i18n.mjs?v=20261223-news-map';
import {setUILanguage,uiLanguage,localize,observeUI,translate} from './ui-i18n.mjs?v=seo-pilot-20261229';
import { setupMapLanguage, placeName, effectiveLanguage, browserLanguage } from './map-language.mjs?v=world-20261222';
import { catalog } from './data.mjs?v=css-20261231-1500';
import { searchWords, makeSearchIndex, matchesSearch } from './case-search.mjs?v=case-search-20261215';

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
const statusName = value => translate(local(statusLabels[value]));
const recentOnly = document.getElementById('recent-only');
const [changes, seoManifest] = await Promise.all([
  fetch('./changes.json', {cache:'no-cache'}).then(r=>r.json()).catch(()=>null),
  fetch(new URL('seo-cases.json', import.meta.url), {cache:'no-cache'}).then(r=>r.ok?r.json():null).catch(()=>null),
]);
const seoCases = new Set(Array.isArray(seoManifest?.ids) ? seoManifest.ids : []);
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
  .filter(entry => entry.location && Array.isArray(entry.location.center) && entry.copy)
  .sort((a, b) => Math.max(...b.years) - Math.max(...a.years));
const regionName = id => id ? (catalog.regions[id] ? local(catalog.regions[id]) : String(id)) : '';
const language = document.getElementById('map-language');
const placeLabel = id => placeName(id, catalog.places[id]?.name ? local(catalog.places[id].name) : String(id), effectiveLanguage(language));
const countryName = id => catalog.countries[id] ? local(catalog.countries[id]) : new Intl.DisplayNames([locale || 'pl'], {type:'region'}).of(id);
let visitorCountry = 'PL';
let visitorBounds;
// The nearby panel may load before or after country detection finishes.
function publishVisitorCountry(code, bounds) {
  const panel = byId('crime-nearby');
  if (!panel) return;
  panel.dataset.country = code;
  if (bounds) panel.dataset.bounds = JSON.stringify(bounds);
  panel.dispatchEvent(new Event('visitor-country'));
}
async function detectVisitorCountry() {
  try {
    const button = byId('poland-view');
    let id;
    for (const [url, read] of [
      ['https://api.country.is/', async r => (await r.json()).country],
      ['https://ipapi.co/country/', async r => await r.text()]
    ]) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 5000);
      try {
        const response = await fetch(url, {cache:'no-store', credentials:'omit', referrerPolicy:'no-referrer', signal:controller.signal});
        if (!response.ok) continue;
        const code = String(await read(response)).trim().toUpperCase();
        if (/^[A-Z]{2}$/.test(code) && !['ZZ','XX'].includes(code)) {
          id = code;
          button.dataset.geoSource = new URL(url).hostname;
          break;
        }
      } catch {} finally { clearTimeout(timer); }
    }
    if (!id) {
      button.title = 'Nie udało się rozpoznać kraju IP – widok domyślny: Polska';
      button.dataset.geoSource = 'fallback';
      publishVisitorCountry('');
      return;
    }
    visitorCountry = id;
    publishVisitorCountry(id);
    detectedCountry = id;
    detectLanguage();
    if (![...country.options].some(o => o.value === id)) country.add(new Option(countryName(id), id));
    if (language.value === 'auto') language.dispatchEvent(new Event('change'));
    else updateMapControls();
    button.setAttribute('aria-pressed', String(country.value === id));
    if (id !== 'PL') {
      try {
        const response = await fetch('https://raw.githubusercontent.com/sandstrom/country-bounding-boxes/master/bounding-boxes.json', {credentials:'omit', referrerPolicy:'no-referrer', signal:AbortSignal.timeout(4500)});
        if (!response.ok) return;
        const data = await response.json();
        const b = data[id]?.[1];
        if (Array.isArray(b) && b.length === 4 && b.every(Number.isFinite)) {
          visitorBounds = [[Math.max(-85,b[1]),b[0]],[Math.min(85,b[3]),b[2]]];
          publishVisitorCountry(id,visitorBounds);
          if (country.value === id && bubble.hidden) showCountryView();
        }
      } catch {}
    }
  } catch {}
}
let detectedCountry;
const countryLanguages = {
  PL:'pl', FR:'fr', MC:'fr', BE:'fr', DE:'de', AT:'de', CH:'de', LI:'de',
  US:'en', GB:'en', IE:'en', CA:'en', AU:'en', NZ:'en', ZA:'en', SG:'en',
  ES:'es', MX:'es', AR:'es', BO:'es', CL:'es', CO:'es', CR:'es', CU:'es', DO:'es', EC:'es', GT:'es', HN:'es', NI:'es', PA:'es', PE:'es', PY:'es', SV:'es', UY:'es', VE:'es',
  JP:'ja', CN:'zh', TW:'zh', RU:'ru', BY:'ru'
};
const controlLabels = {
  pl:['Świat','Widok kraju'], en:['World','Country view'], fr:['Monde','Vue du pays'],
  de:['Welt','Landesansicht'], es:['Mundo','Vista del país'], ru:['Мир','Вид страны'],
  ja:['世界','国の表示'], zh:['世界','国家视图'], tr:['Dünya','Ülke görünümü'],
  it:['Mondo','Vista del paese'], pt:['Mundo','Vista do país'], nl:['Wereld','Landweergave'],
  sv:['Världen','Landsvy'], fi:['Maailma','Maanäkymä'], no:['Verden','Landsvisning'],
  da:['Verden','Landevisning'], cs:['Svět','Zobrazení země'], uk:['Світ','Вигляд країни'],
  ar:['العالم','عرض البلد'], el:['Κόσμος','Προβολή χώρας'], ko:['세계','국가 보기'],
  he:['עולם','תצוגת מדינה'], ro:['Lume','Vizualizare țară'], hu:['Világ','Országnézet'],
  id:['Dunia','Tampilan negara'], hi:['विश्व','देश का दृश्य'], th:['โลก','มุมมองประเทศ'],
  vi:['Thế giới','Chế độ xem quốc gia']
};
const localControlLanguages = {TR:'tr',IT:'it',PT:'pt',BR:'pt',NL:'nl',SE:'sv',FI:'fi',NO:'no',DK:'da',CZ:'cs',UA:'uk',SA:'ar',EG:'ar',AE:'ar',IQ:'ar',JO:'ar',MA:'ar',DZ:'ar',TN:'ar',GR:'el',KR:'ko',IL:'he',RO:'ro',HU:'hu',ID:'id',IN:'hi',TH:'th',VN:'vi'};
function updateMapControls() {
  let lang = effectiveLanguage(language);
  if (lang === 'local') lang = countryLanguages[visitorCountry] || localControlLanguages[visitorCountry] || 'en';
  setUILanguage(lang);
  document.dispatchEvent(new Event('css-ui-language'));
  const [world, overview] = controlLabels[lang] || controlLabels.en;
  const worldButton = byId('world-view');
  const svg = worldButton.querySelector('svg');
  worldButton.replaceChildren(...(svg ? [svg] : []), document.createTextNode(world));
  worldButton.setAttribute('aria-label', world);
  let name = countryName(visitorCountry);
  try { name = new Intl.DisplayNames([lang], {type:'region'}).of(visitorCountry) || name; } catch {}
  const button = byId('poland-view');
  button.textContent = name;
  button.setAttribute('aria-label', overview + ': ' + name);
  button.title = name;
  byId('overview').textContent = overview;
  byId('overview').setAttribute('aria-label', overview);
  for (const option of country.options) if(option.value) { try { option.textContent = new Intl.DisplayNames([uiLanguage()],{type:'region'}).of(option.value); } catch {} }
  localize();
  if (map) render({keepBubble:true});
}
function detectLanguage() {
  const detected = detectedCountry ? (countryLanguages[detectedCountry] || 'local') : browserLanguage(navigator.languages?.length ? navigator.languages : [navigator.language || 'pl']);
  language.dataset.detected = detected;
  const name = language.querySelector('option[value="' + detected + '"]').textContent.split(' (')[0];
  language.querySelector('option[value="auto"]').textContent = 'Auto · ' + name;
}
detectLanguage();
language.value = 'auto';
// A language explicitly requested in the URL takes precedence over saved preferences.
const requestedLanguage = new URLSearchParams(location.search).get('lang');
const supportedLanguages = ['pl', 'en', 'fr', 'de', 'es', 'ru', 'zh', 'ja'];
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
if (supportedLanguages.includes(requestedLanguage)) {
  language.value = requestedLanguage;
  try { localStorage.setItem('css.mapa.map-language', requestedLanguage); } catch {}
}
const categoryName = id => catalog.categories[id] ? local(catalog.categories[id]) : String(id || 'Inne');
const yearLabel = years => years.length === 1 ? years[0] : `${years[0]}–${years.at(-1)}`;
const byId = id => document.getElementById(id);
const query = byId('query');
const country = byId('country');
const region = byId('region');
const category = byId('category');
const year = byId('year');
const status = byId('status');
const episodeOnly = byId('episode-only');
const mapStatus = byId('map-status');
const leaflet = window.L;
// The vector atlas has no tile grid. Use a 2:1 plate carrée world for it,
// including both poles. Street tiles always use their native Web Mercator.
const atlasCRS = leaflet && Object.assign(Object.create(leaflet.CRS.EPSG4326), {
  transformation: new leaflet.Transformation(1/360, .5, -1/360, .5),
});
const atlasBounds = [[-90,-180],[90,180]];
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
  return cases.filter(entry => !country.value || entry.location.country === country.value || entry.relatedCountries?.includes(country.value));
}

function refreshCountryOptions() {
  const available = countryCases();
  const regionIds = available.map(entry => entry.location.region).filter(Boolean);
  region.replaceChildren(new Option('Wszystkie', ''));
  fillOptions(region, regionIds.sort((a, b) => regionName(a).localeCompare(regionName(b), locale)), regionName);
  byId('overview').disabled = !map || !country.value;
  byId('overview').hidden = !country.value || country.value === 'PL';
  byId('world-view').setAttribute('aria-pressed', String(!country.value));
  byId('poland-view').setAttribute('aria-pressed', String(country.value === visitorCountry));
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
    map.setView([0,0],map.getMinZoom(),{animate:false});
    return;
  }
  const centers = countryCases().map(entry => entry.location.center);
  const bounds = country.value === 'PL' ? polandBounds : (country.value === visitorCountry && visitorBounds ? visitorBounds : centers);
  if (bounds.length) map.fitBounds(bounds, { padding: [24, 24], maxZoom: 8, animate: false });
}

const bubble = byId('case-bubble');
const content = byId('bubble-content');
const heading = byId('bubble-title');
const back = byId('bubble-back');
const toggleCases = byId('toggle-cases');
const filterPanel = byId('filter-panel');
const toggleFilters = byId('toggle-filters');
const settings = document.querySelector('.settings');
const legend = document.querySelector('.legend');
let anchor;
let opener;

// Keep the popup inside the map even at the world zoom limit. Moving the
// document or panning past the map bounds would hide edge markers.
function positionBubble() {
  if (bubble.hidden || !map) return;
  const {x: width, y: height} = map.getSize();
  const point = anchor && map.latLngToContainerPoint(anchor);
  if (point && (point.x < 0 || point.x > width || point.y < 0 || point.y > height)) {
    closeBubble(false);
    return;
  }
  const jump = bubble.querySelector('.source-jump');
  if (jump) jump.hidden = content.scrollHeight <= content.clientHeight + 1;
  const w = bubble.offsetWidth, h = bubble.offsetHeight;
  const clamp = (n, low, high) => Math.max(low, Math.min(n, high));
  const gap = 30;
  let left = (width-w)/2, top = (height-h)/2, side = '';
  if (point) {
    left = point.x-w/2;
    top = point.y-h/2;
    if (point.y - gap - h >= 10) {
      top = point.y - gap - h;
      side = 'bottom';
    } else if (point.y + gap + h <= height-32) {
      top = point.y + gap;
      side = 'top';
    } else if (point.x + gap + w <= width-10) {
      left = point.x + gap;
      side = 'left';
    } else if (point.x - gap - w >= 10) {
      left = point.x - gap - w;
      side = 'right';
    }
  }
  left = clamp(left,10,width-w-10);
  top = clamp(top,10,height-h-32);
  bubble.style.left = Math.round(left) + 'px';
  bubble.style.top = Math.round(top) + 'px';
  bubble.dataset.side = side;
  if (side) {
    bubble.style.setProperty('--tip-x', clamp(point.x-left,18,w-18)+'px');
    bubble.style.setProperty('--tip-y', clamp(point.y-top,18,h-18)+'px');
  }
}

function closeBubble(restoreFocus=true) {
  if (bubble.hidden) return;
  bubble.hidden = true;
  anchor = null;
  toggleCases.setAttribute('aria-expanded','false');
  if (restoreFocus) (opener?.isConnected && !opener.hidden ? opener : toggleCases.hidden ? toggleFilters : toggleCases).focus({preventScroll:true});
  opener = null;
}

function showBubble(title, body, center, onBack, trigger) {
  if (trigger || bubble.hidden) opener = trigger || document.activeElement;
  settings.open = legend.open = false;
  anchor = center;
  heading.textContent = title;
  back.hidden = !onBack;
  back.onclick = onBack || null;
  content.replaceChildren(body);
  bubble.hidden = false;
  content.scrollTop = 0;
  toggleCases.setAttribute('aria-expanded', String(opener === toggleCases));
  positionBubble();
  heading.focus({preventScroll:true});
}

function showCase(entry, onBack, trigger) {
  showBubble(placeLabel(entry.place), cardFor(entry), entry.location.center, onBack, trigger);
}

function showChoices(entries, place, trigger) {
  const title = place ? placeLabel(place) : 'Spis spraw';
  const center = place ? entries[0].location.center : null;
  const list = node('div',null,'case-choices');
  if (!entries.length) list.append(node('p','Brak spraw pasujących do filtrów.'));
  for (const entry of entries) {
    const button = node('button');
    button.type = 'button';
    const meta = [place ? '' : local(entry.location.name), yearLabel(entry.years),
      entry.episode ? '▶ Odcinek CSS' : ''].filter(Boolean).join(' · ');
    button.append(node('small',meta),node('span',entry.copy.title));
    button.onclick = () => {
      const offset = content.scrollTop;
      if (!place && map) map.setView(entry.location.center, 10, {animate:false});
      showCase(entry, () => {
        showBubble(title, list, center);
        content.scrollTop = offset;
        button.focus({preventScroll:true});
      }, place ? opener : toggleCases);
    };
    list.append(button);
  }
  showBubble(title, list, center, null, trigger);
}

function openPin(entries, trigger) {
  if (entries.length === 1) showCase(entries[0], null, trigger);
  else showChoices(entries, entries[0].place, trigger);
}

toggleCases.onclick = () => {
  if (!bubble.hidden && opener === toggleCases) closeBubble();
  else showChoices(displayedCases, null, toggleCases);
};
byId('bubble-close').onclick = () => closeBubble();
new ResizeObserver(positionBubble).observe(bubble);
toggleFilters.onclick = () => {
  filterPanel.hidden = !filterPanel.hidden;
  toggleFilters.setAttribute('aria-expanded', String(!filterPanel.hidden));
};
document.addEventListener('click', event => {
  for (const menu of [settings, legend]) if (!menu.contains(event.target)) menu.open = false;
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  if (!bubble.hidden) { closeBubble(); return; }
  for (const menu of [settings, legend]) if (menu.open) {
    menu.open = false;
    menu.querySelector('summary').focus();
    return;
  }
  if (!filterPanel.hidden) { toggleFilters.click(); toggleFilters.focus(); }
});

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
  const size = (caseCount >= 100 ? 50 : caseCount >= 10 ? 42 : 36) - (map.getSize().x < 430 ? 6 : 0);
  const badge = markerBadge(caseCount, hasEpisode);
  const label = hasEpisode ? ' · grupa spraw z odcinkiem CSS' : ' · grupa spraw';
  badge.append(node('span', label + ringText[recent] + ' · przybliż mapę', 'group-label'));
  return leaflet.divIcon({
    className: 'place-group' + (hasEpisode ? ' has-episode' : '') + ringClass[recent],
    html: badge, iconSize: [size, size], iconAnchor: [size / 2, size / 2],
  });
}

function cardFor(entry) {
  const card = node('article', null, 'bubble-case');
  card.dataset.caseId = entry.id;
  const title = node('h3', entry.copy.title);
  const locationDetails = [regionName(entry.location.region), countryName(entry.location.country), ...(entry.relatedCountries ?? []).map(countryName)];
  const metadata = node('p', [...locationDetails, yearLabel(entry.years), categoryName(entry.category)].filter(Boolean).join(' · '), 'metadata');
  const caseStatus = node('p', `Status: ${statusName(entry.status)}`, 'case-status');
  const actions = node('div', null, 'bubble-actions');
  if (entry.episode) {
    const episode = typeof entry.episode === 'string'
      ? { platform: 'YouTube', url: `https://www.youtube.com/watch?v=${entry.episode}` }
      : entry.episode;
    actions.append(newTabLink(`▶ Odcinek na ${episode.platform}`, episode.url, 'episode'));
  }
  const sources = node('section',null,'bubble-sources');
  const reference = node('p');
  reference.append(newTabLink(...entry.source));
  sources.append(node('h4', 'Źródła'), reference);
  for (const report of catalog.reports.filter(r => r.id === entry.id)) {
    const update = node('p', formatNewsDate(report.date) + ' · ' + newsTranslation(report,uiLanguage()).summary + ' ');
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
  card.append(metadata, title, caseStatus, node('p', entry.copy.summary));
  const jump = node('button','Źródła ↓','source-jump');
  jump.type = 'button';
  jump.onclick = () => {
    const offset = sources.getBoundingClientRect().top - content.getBoundingClientRect().top;
    content.scrollTop += offset;
    sources.querySelector('a').focus({preventScroll:true});
  };
  actions.append(jump);
  if (seoCases.has(entry.id)) actions.append(link('Więcej o sprawie', new URL('sprawa-' + encodeURIComponent(entry.id) + '.html', import.meta.url).href, 'case-page-link'));
  card.append(sources, actions);
  return card;
}

function renderMarkers(results, {keepBubble=false}={}) {
  if (!keepBubble) closeBubble(false);
  if (!markers) return;
  markers.clearLayers();
  const byPlace = new Map();
  for (const entry of results) {
    if (!byPlace.has(entry.place)) byPlace.set(entry.place, []);
    byPlace.get(entry.place).push(entry);
  }
  let skippedPlaces = 0;
  for (const entries of byPlace.values()) {
    try {
    const { place, location } = entries[0];
    const name = placeLabel(place);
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
    });
    marker.on('click', () => openPin(entries, marker.getElement()));
    marker.on('add', () => {
      const pin = marker.getElement();
      pin.setAttribute('aria-haspopup','dialog');
      pin.onkeydown = event => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
        event.stopPropagation();
        openPin(entries, pin);
      };
      pin.setAttribute('aria-label', name + ' · ' + entries.length + ' ' + plural(entries.length,'sprawa','sprawy','spraw') + (hasEpisode ? ' · z odcinkiem CSS' : '') + ringText[recent]);
    });
    markers.addLayer(marker);
    } catch (error) {
      skippedPlaces++;
      console.warn('Skipped invalid map place', entries[0]?.place, error);
    }
  }
}

let displayedCases = [];
function plural(n, one, few, many) {
  if (n === 1) return one;
  return n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? few : many;
}
function render({keepBubble=false}={}) {
  const words = searchWords(query.value);
  const available = countryCases();
  const results = available.filter(entry => {
    const searchable = makeSearchIndex(entry, [
      regionName(entry.location.region), countryName(entry.location.country), ...(entry.relatedCountries ?? []).map(countryName), categoryName(entry.category), ...entry.years,
    ]);
    return matchesSearch(searchable, words)
      && (!region.value || entry.location.region === region.value)
      && (!category.value || entry.category === category.value)
      && (!year.value || entry.years.includes(Number(year.value)))
      && (!status.value || entry.status === status.value)
      && (!recentOnly.checked || isRecent(entry))
      && (!episodeOnly.checked || entry.episode);
  });
  displayedCases = results;
  const n = results.length, m = new Set(results.map(e => e.location.country)).size;
  const counts = {en:['cases','countries and territories'],fr:['affaires','pays et territoires'],de:['Fälle','Länder und Gebiete'],es:['casos','países y territorios'],ru:['дел','стран и территорий'],zh:['起案件','个国家和地区'],ja:['件','の国・地域']};
  const labels = counts[uiLanguage()];
  const units = labels || [plural(n,'sprawa','sprawy','spraw'),plural(m,'państwo lub terytorium','państwa i terytoria','państw i terytoriów')];
  const format = new Intl.NumberFormat(uiLanguage(), {useGrouping: 'always'});
  byId('tally').replaceChildren(...[n,m].map((value,i) => {
    const stat = document.createElement('span');
    const number = document.createElement('strong');
    number.textContent = format.format(value);
    stat.append(number,' '+units[i]);
    return stat;
  }));
  const active = [country,region,category,year,status].filter(el=>el.value).length
    + Number(episodeOnly.checked) + Number(recentOnly.checked);
  toggleFilters.querySelector('span').textContent = active ? 'Filtry (' + active + ')' : 'Filtry';
  try {
    renderMarkers(results,{keepBubble});
  } catch (error) {
    console.error('Map markers failed', error);
    mapStatus.hidden = false;
    mapStatus.textContent = 'Nie udało się wyświetlić części pinezek: ' + (error?.message || 'błąd mapy');
  }
  map?.fire('casesupdated');
}

function worldZoom() {
  const {x:w,y:h} = map.getSize();
  // Compute the projected dimensions of the actual geographic bounds.
  // getPixelWorldBounds() assumes a square projected world and was leaving
  // excessive blank space around the 2:1 vector atlas.
  const bounds = map.options.crs === atlasCRS ? atlasBounds : worldBounds;
  const nw = map.project([bounds[1][0],bounds[0][1]],0);
  const se = map.project([bounds[0][0],bounds[1][1]],0);
  const projectedWidth = Math.abs(se.x - nw.x);
  const projectedHeight = Math.abs(se.y - nw.y);
  // Match the projected world to the full map viewport, without extra inset.
  // The desktop atlas panel is 2:1, so both axes fit without clipping.
  const width = Math.max(1, w);
  const height = Math.max(1, h);
  return Math.max(0,Math.log2(Math.max(.01,Math.min(width/projectedWidth,height/projectedHeight))));
}

function useProjection(simple) {
  const crs = simple ? atlasCRS : leaflet.CRS.EPSG3857;
  if (map.options.crs === crs) return;
  const world = !country.value && Math.abs(map.getZoom()-map.getMinZoom())<.01;
  const center = map.getCenter(), zoom = map.getZoom();
  markers.clearLayers();
  map.setMaxBounds(null);
  map.options.crs = crs;
  map.setMinZoom(worldZoom());
  map.setView(world ? [0,0] : center,world ? map.getMinZoom() : zoom,{reset:true,animate:false});
  map.setMaxBounds(simple ? atlasBounds : worldBounds);
  renderMarkers(displayedCases);
}

if (leaflet) {
  const simple = byId('map-style').value === 'simple';
  map = leaflet.map('map', {
    crs: simple ? atlasCRS : leaflet.CRS.EPSG3857,
    zoomControl: false,
    maxZoom: 19,
    scrollWheelZoom: false,
    zoomSnap: 0,
    maxBounds: simple ? atlasBounds : worldBounds,
    maxBoundsViscosity: 1,
  });
  leaflet.control.zoom({position:'bottomright', zoomInTitle:'Przybliż', zoomOutTitle:'Oddal'}).addTo(map);
  map.on('click zoomstart', () => closeBubble(false));
  map.on('move resize', positionBubble);
  map.attributionControl.setPrefix(false);
  map.attributionControl.setPosition('bottomleft');
  map.setMinZoom(worldZoom());
  map.on('resize', () => {
    const world = !country.value && Math.abs(map.getZoom() - map.getMinZoom()) < .01;
    map.setMinZoom(worldZoom());
    if (world) {
      showCountryView();
      // MarkerCluster builds its distance grids down to the initial minimum
      // zoom. Rebuild them when crossing a zoom level on resize.
      if (markers) renderMarkers(displayedCases);
    }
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
    maxClusterRadius: zoom => zoom === 0 ? 45 : zoom === 1 ? 56 : zoom <= 3 ? 85 : 55,
    showCoverageOnHover: false,
  }) ?? leaflet.layerGroup()).addTo(map);
  language.addEventListener('input', () => renderMarkers(displayedCases));
  setupMapLanguage(map, tileLayer, language, byId('language-message'), () => markers.getLayers(),useProjection);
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
      // Quick navigation must never inherit hidden filters from the previous view.
      // Otherwise switching back to World can display an apparently empty map.
      query.value = '';
      region.value = '';
      category.value = '';
      year.value = '';
      status.value = '';
      episodeOnly.checked = false;
      recentOnly.checked = false;
      clearTimeout(searchZoomTimer);
      country.value = buttonId === 'poland-view' ? visitorCountry : countryId;
      updateCountryView();
    });
  }
} else {
  byId('map').hidden = true;
  document.querySelector('.map-stage').classList.add('map-unavailable');
  toggleCases.hidden = false;
  mapStatus.hidden = false;
  mapStatus.textContent = 'Mapa jest chwilowo niedostępna. Skorzystaj z listy spraw.';
}
const form = byId('filters');
let searchZoomTimer;
function focusSearchResults() {
  clearTimeout(searchZoomTimer);
  if (!map || !searchWords(query.value).length || !displayedCases.length) return;
  const centers = [...new Map(displayedCases.map(e=>[e.place,e.location.center])).values()];
  closeBubble(false);
  if (centers.length === 1) map.setView(centers[0], Math.max(10, Math.min(map.getZoom(),13)), {animate:false});
  else map.fitBounds(centers, {padding:[45,45],maxZoom:10,animate:false});
}
form.addEventListener('submit', event => {
  event.preventDefault();
  render();
  focusSearchResults();
});
function updateCountryView() {
  clearCaseLink();
  // Region selections are scoped to a country; clear them when changing view.
  region.value = '';
  refreshCountryOptions();
  showCountryView();
  render();
}

form.addEventListener('input', event => {
  clearTimeout(searchZoomTimer);
  if (event.target === country) updateCountryView();
  else {
    render();
    if (event.target === query && searchWords(query.value).length) searchZoomTimer = setTimeout(focusSearchResults, 350);
  }
});
form.addEventListener('reset', () => { clearTimeout(searchZoomTimer); setTimeout(updateCountryView, 0); });
refreshCountryOptions();
render();
updateMapControls();
observeUI();
language.addEventListener('change', updateMapControls);
detectVisitorCountry();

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
  map?.setView(entry.location.center, 10, {animate:false});
  showCase(entry, null, document.activeElement);
  if (!location.hash) bubble.scrollIntoView({block:'center'});
}
// Explicit links from case cards still open that case. Section links and
// returning to the atlas must not restore a previous country's filter.
function clearCaseLink() {
  const url = new URL(location.href);
  if (!url.searchParams.has('sprawa')) return;
  url.searchParams.delete('sprawa');
  history.replaceState(history.state,'',url);
}
// Case deep links may include #atlas to scroll to the map.
// Other section anchors must not reopen an old case.
if (location.hash && location.hash !== '#atlas') clearCaseLink();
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

// Keep the navigation underline in step with the section being read.
const navLinks = [...document.querySelectorAll('.map-masthead nav a')].filter(link=>['#atlas','#wiadomosci','#crime-nearby'].includes(link.hash));
for (const link of navLinks) {
  const target = new URL(location.href);
  target.searchParams.delete('sprawa');
  target.hash = link.hash;
  link.href = target.href;
  link.addEventListener('click',event=>{
    if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
    clearCaseLink();
    if(link.hash==='#atlas')byId('world-view').click();
  });
}
function markSection() {
  const active = navLinks.filter(link => document.querySelector(link.hash).getBoundingClientRect().top <= innerHeight * .35).at(-1) || navLinks[0];
  for (const link of navLinks) {
    if (link === active) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll',markSection,{passive:true});
markSection();

const compactSearch = matchMedia('(max-width: 470px)');
function updateSearchHint() {
  query.placeholder = translate(compactSearch.matches ? 'Szukaj' : 'Sprawa, miejsce, nazwisko');
}
compactSearch.addEventListener('change', updateSearchHint);
document.addEventListener('css-ui-language',updateSearchHint);
updateSearchHint();
