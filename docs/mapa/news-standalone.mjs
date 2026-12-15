// News feed runs independently of the interactive map, so a map error cannot hide news.
import {catalog} from './data.mjs?v=philippines-20261215-1';
import {showNews} from './news-feed.mjs?v=16';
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
