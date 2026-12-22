// News feed runs independently of the interactive map, so a map error cannot hide news.
import {catalog} from './data.mjs?v=20261222-news-map';
import {showNews} from './news-feed.mjs?v=heading-accent-20261222';
try {
  showNews(catalog, null);
} catch (error) {
  console.error('Independent news feed failed', error);
  const list = document.getElementById('news-list');
  if (list) {
    list.textContent = 'Wiadomości są chwilowo niedostępne: ' + (error?.message || 'błąd danych');
    list.setAttribute('role','alert');
  }
}
