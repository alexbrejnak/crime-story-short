// News feed runs independently of the interactive map, so a map error cannot hide news.
import {catalog} from './data.mjs?v=css-20261231-1500';
import {showNews} from './news-feed.mjs?v=20261231-am';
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
