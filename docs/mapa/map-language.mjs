const countryTextColor = '#86d8e6';

const localNames = {
  'at-vienna': 'Wien', 'fr-paris': 'Paris', 'it-rome': 'Roma',
  'gb-muswell-hill': 'London (Muswell Hill)', 'hu-budapest-cinkota': 'Budapest (Cinkota)',
  'jp-amagasaki': '尼崎市', 'jp-ichikawa': '市川市', 'jp-kitakyushu': '北九州市',
  'jp-tokyo': '東京', 'jp-tokyo-adachi': '東京都足立区', 'jp-kobe': '神戸市', 'jp-zama': '座間市',
  'ru-angarsk': 'Ангарск', 'ru-nizhny-novgorod': 'Нижний Новгород', 'ru-rostov': 'Ростов-на-Дону',
  'pk-lahore': 'لاہور', 'th-koh-tao': 'เกาะเต่า', 'us-new-york': 'New York',
  'us-queens': 'New York (Queens)', 'us-new-orleans': 'New Orleans', 'us-philadelphia': 'Philadelphia',
};

const chineseNames = {
  'pl-borowce': '博罗夫采', 'pl-bytom': '比托姆', 'pl-cieszyn': '切申', 'pl-fabianow': '法比亚努夫',
  'pl-gorsk': '古尔斯克', 'pl-magdalenka': '马格达伦卡', 'pl-nadarzyn': '纳达任',
  'pl-piotrkow-trybunalski': '皮奥特库夫-特雷布纳尔斯基', 'pl-prusice': '普鲁西采',
  'pl-przedborz': '普热德布日', 'pl-rakowiska': '拉科维斯卡', 'pl-sieradz': '谢拉兹',
  'pl-slupsk': '斯武普斯克', 'pl-sosnowiec': '索斯诺维茨', 'pl-stobnica': '斯托布尼察',
  'pl-swierczynek': '希维尔奇内克', 'pl-szczucin': '什丘钦', 'pl-tarnobrzeg': '塔尔诺布热格',
  'pl-tarnow': '塔尔努夫', 'pl-wlodowo': '沃多沃', 'pl-wola-galecka': '沃拉加文茨卡',
  'pl-wolow': '沃武夫', 'pl-augustow': '奥古斯图夫', 'pl-elblag': '埃尔布隆格',
  'pl-gasiorowo': '贡肖罗沃', 'pl-gorzow-wielkopolski': '大波兰地区戈茹夫',
  'pl-hornostaje': '霍尔诺斯塔耶', 'pl-jelenia-gora': '耶莱尼亚古拉', 'pl-karlino': '卡尔利诺',
  'pl-koszalin': '科沙林', 'pl-krepna': '克伦普纳', 'pl-lowicz': '沃维奇',
  'pl-lubon': '卢邦', 'pl-michalczew': '米哈尔切夫', 'pl-mikuszewo': '米库舍沃',
  'pl-mlawa': '姆瓦瓦', 'pl-mrowiny': '姆罗维内', 'pl-nowy-targ': '新塔尔格',
  'pl-piaseczno': '皮亚塞奇诺', 'pl-pieruszyce': '皮耶鲁希采', 'pl-pieszyce': '皮耶希采',
  'pl-podkowa-lesna': '波德科瓦莱希纳', 'pl-rybnik': '雷布尼克', 'pl-simoradz': '西莫拉兹',
  'pl-skierniewice': '斯凯尔涅维采', 'pl-slawecin': '斯瓦文钦', 'pl-stara-wies': '斯塔拉维希',
  'pl-starachowice': '斯塔拉霍维采', 'pl-stefankowice': '斯泰凡科维采', 'pl-swarzedz': '斯瓦任兹',
  'pl-szczyrk': '什奇尔克', 'pl-walim': '瓦利姆', 'pl-wolomin': '沃沃明', 'pl-zabrze': '扎布热',
  'pl-zakopane': '扎科帕内', 'pl-zalno': '扎尔诺', 'pl-zary': '扎雷', 'pl-zyrardow': '日拉尔杜夫',
  'pl-bilgoraj': '比乌戈拉伊', 'pl-chorzow': '霍茹夫', 'pl-gostynin': '戈斯蒂宁',
  'pl-ziebice': '津比采', 'pl-polaniec': '波瓦涅茨',
  'at-amstetten': '阿姆施泰滕', 'at-strasshof': '北铁道施特拉斯霍夫', 'au-aberdeen-nsw': '阿伯丁',
  'au-belanglo': '贝兰格洛', 'au-somerton-park': '萨默顿公园', 'be-marcinelle': '马尔西内勒',
  'ca-st-catharines': '圣凯瑟琳斯', 'ch-seewen': '泽文', 'co-villavicencio': '比亚维森西奥',
  'gb-gloucester': '格洛斯特', 'gb-stoke-on-trent': '特伦特河畔斯托克', 'mx-matamoros': '马塔莫罗斯',
  'ph-cagayan-de-oro': '卡加延德奥罗', 'pt-praia-da-luz': '卢什海滩', 'se-blomberg': '布隆贝里',
  'us-berkeley': '伯克利', 'us-cheshire-ct': '柴郡', 'us-clemmons': '克莱蒙斯',
  'us-clifton-park': '克利夫顿帕克', 'us-clinton-in': '克林顿', 'us-decatur-ga': '迪凯特',
  'us-elephant-butte': '埃勒芬特比尤特', 'us-fort-wayne': '韦恩堡', 'us-hamilton-nj': '汉密尔顿镇',
  'us-indianapolis': '印第安纳波利斯', 'us-kansas-city-mo': '堪萨斯城', 'us-kent-wa': '肯特',
  'us-merced': '默塞德', 'us-new-boston-tx': '新波士顿', 'us-north-bend-wa': '北本德',
  'us-plainfield-wi': '普莱恩菲尔德', 'us-red-bluff': '雷德布拉夫', 'us-savona': '萨沃纳',
  'us-slaughter': '斯劳特', 'us-springfield-or': '斯普林菲尔德', 'us-tampa': '坦帕',
  'us-townsend': '汤森', 'us-westfield-nj': '韦斯特菲尔德', 'ca-squamish': '斯阔米什',
  'cz-kurim': '库日姆', 'de-rotenburg-fulda': '富尔达河畔罗滕堡', 've-tariba': '塔里瓦',
  'fr-guermantes': '盖尔芒特', 'it-correggio': '科雷焦', 'us-covina': '科维纳',
  'pl-warszawa': '华沙', 'pl-krakow': '克拉科夫', 'pl-wroclaw': '弗罗茨瓦夫',
  'pl-gdansk': '格但斯克', 'pl-lodz': '罗兹', 'pl-poznan': '波兹南', 'pl-szczecin': '什切青',
  'pl-katowice': '卡托维兹', 'pl-lublin': '卢布林', 'pl-bialystok': '比亚韦斯托克',
  'pl-gdynia': '格丁尼亚', 'pl-rzeszow': '热舒夫', 'pl-kielce': '凯尔采',
  'pl-czestochowa': '琴斯托霍瓦', 'pl-olsztyn': '奥尔什丁',
  'at-vienna': '维也纳', 'at-graz': '格拉茨', 'fr-paris': '巴黎', 'fr-le-mans': '勒芒',
  'it-rome': '罗马', 'jp-amagasaki': '尼崎市', 'jp-ichikawa': '市川市',
  'jp-kitakyushu': '北九州市', 'jp-tokyo': '东京', 'jp-tokyo-adachi': '东京都足立区',
  'jp-kobe': '神户市', 'jp-zama': '座间市', 'ru-angarsk': '安加尔斯克',
  'ru-nizhny-novgorod': '下诺夫哥罗德', 'ru-rostov': '顿河畔罗斯托夫',
  'pk-lahore': '拉合尔', 'th-koh-tao': '龟岛', 'us-new-york': '纽约', 'us-queens': '纽约（皇后区）',
  'us-philadelphia': '费城', 'us-los-angeles': '洛杉矶', 'us-chicago': '芝加哥',
  'us-new-orleans': '新奥尔良', 'us-anchorage': '安克雷奇', 'us-dallas': '达拉斯',
  'us-salt-lake-city': '盐湖城', 'us-cleveland': '克利夫兰', 'us-portland-or': '波特兰',
  'gb-muswell-hill': '伦敦（马斯韦尔山）', 'gb-gorton': '曼彻斯特（戈顿）',
  'gb-moston': '曼彻斯特（莫斯顿）', 'gb-newcastle': '纽卡斯尔', 'fi-espoo': '埃斯波',
  'hu-budapest-cinkota': '布达佩斯（钦科陶）', 'au-prospect': '悉尼（普罗斯佩克特）',
};

const countryLocales = {
  AT: 'de', AU: 'en', BE: 'fr', CA: 'en', CH: 'de', CO: 'es', CZ: 'cs', DE: 'de',
  FI: 'fi', FR: 'fr', GB: 'en', HU: 'hu', IT: 'it', JP: 'ja', MX: 'es', PH: 'fil',
  PK: 'ur', PL: 'pl', PT: 'pt', RU: 'ru', SE: 'sv', TH: 'th', US: 'en', VE: 'es',
};
const displayNames = new Map();
export function countryLabel(id, language, fallback) {
  const languageCode = language === 'local' ? countryLocales[id] : language;
  if (!languageCode || languageCode === 'pl' || !Intl.DisplayNames) return fallback;
  if (!displayNames.has(languageCode)) {
    displayNames.set(languageCode, new Intl.DisplayNames(languageCode, { type: 'region' }));
  }
  return displayNames.get(languageCode).of(id) ?? fallback;
}

// Natural Earth names matched by name and location.
const extraLanguages = ['ja','de','fr','es','ru'];
const caseNames = {"pl-bytom": ["ビトム", "Bytom", "Bytom", "Bytom", "Бытом"], "pl-gdansk": ["グダニスク", "Danzig", "Gdańsk", "Gdansk", "Гданьск"], "pl-kielce": ["キェルツェ", "Kielce", "Kielce", "Kielce", "Кельце"], "pl-krakow": ["クラクフ", "Krakau", "Cracovie", "Cracovia", "Краков"], "pl-lodz": ["ウッチ", "Łódź", "Łódź", "Łódź", "Лодзь"], "pl-poznan": ["ポズナン", "Posen", "Poznań", "Poznań", "Познань"], "pl-warszawa": ["ワルシャワ", "Warschau", "Varsovie", "Varsovia", "Варшава"], "pl-bialystok": ["ビャウィストク", "Białystok", "Białystok", "Białystok", "Белосток"], "pl-elblag": ["エルブロンク", "Elbląg", "Elbląg", "Elbląg", "Эльблонг"], "pl-gdynia": ["グディニャ", "Gdynia", "Gdynia", "Gdynia", "Гдыня"], "pl-koszalin": ["コシャリン", "Koszalin", "Koszalin", "Koszalin", "Кошалин"], "pl-lublin": ["ルブリン", "Lublin", "Lublin", "Lublin", "Люблин"], "pl-olsztyn": ["オルシュティン", "Olsztyn", "Olsztyn", "Olsztyn", "Ольштын"], "pl-rzeszow": ["ジェシュフ", "Rzeszów", "Rzeszów", "Resovia", "Жешув"], "pl-szczecin": ["シュチェチン", "Stettin", "Szczecin", "Szczecin", "Щецин"], "at-graz": ["グラーツ", "Graz", "Graz", "Graz", "Грац"], "at-vienna": ["ウィーン", "Wien", "Vienne", "Viena", "Вена"], "co-villavicencio": ["ビリャビセンシオ", "Villavicencio", "Villavicencio", "Villavicencio", "Вильявисенсьо"], "fr-le-mans": ["ル・マン", "Le Mans", "Le Mans", "Le Mans", "Ле-Ман"], "fr-paris": ["パリ", "Paris", "Paris", "París", "Париж"], "gb-gorton": ["マンチェスター", "Manchester", "Manchester", "Mánchester", "Манчестер"], "gb-moston": ["マンチェスター", "Manchester", "Manchester", "Mánchester", "Манчестер"], "gb-muswell-hill": ["ロンドン", "London", "Londres", "Londres", "Лондон"], "gb-newcastle": ["ニューカッスル・アポン・タイン", "Newcastle upon Tyne", "Newcastle upon Tyne", "Newcastle upon Tyne", "Ньюкасл-апон-Тайн"], "gb-stoke-on-trent": ["ストーク・オン・トレント", "Stoke-on-Trent", "Stoke-on-Trent", "Stoke-on-Trent", "Сток-он-Трент"], "hu-budapest-cinkota": ["ブダペスト", "Budapest", "Budapest", "Budapest", "Будапешт"], "it-rome": ["ローマ", "Rom", "Rome", "Roma", "Рим"], "jp-kitakyushu": ["北九州市", "Kitakyūshū", "Kitakyūshū", "Kitakyūshū", "Китакюсю"], "jp-tokyo": ["東京都", "Tokio", "Tokyo", "Tokio", "Токио"], "mx-matamoros": ["マタモロス", "Heroica Matamoros", "Matamoros", "Heroica Matamoros", "Матаморос"], "ph-cagayan-de-oro": ["カガヤン・デ・オロ", "Cagayan de Oro", "Cagayán de Oro", "Cagayán de Oro", "Кагаян-де-Оро"], "pk-lahore": ["ラホール", "Lahore", "Lahore", "Lahore", "Лахор"], "ru-angarsk": ["アンガルスク", "Angarsk", "Angarsk", "Angarsk", "Ангарск"], "ru-nizhny-novgorod": ["ニジニ・ノヴゴロド", "Nischni Nowgorod", "Nijni Novgorod", "Nizhni Nóvgorod", "Нижний Новгород"], "ru-rostov": ["ロストフ・ナ・ドヌ", "Rostow am Don", "Rostov-sur-le-Don", "Rostov del Don", "Ростов-на-Дону"], "us-anchorage": ["アンカレッジ", "Anchorage", "Anchorage", "Anchorage", "Анкоридж"], "us-berkeley": ["バークレー", "Berkeley", "Berkeley", "Berkeley", "Беркли"], "us-chicago": ["シカゴ", "Chicago", "Chicago", "Chicago", "Чикаго"], "us-cleveland": ["クリーヴランド", "Cleveland", "Cleveland", "Cleveland", "Кливленд"], "us-dallas": ["ダラス", "Dallas", "Dallas", "Dallas", "Даллас"], "us-fort-wayne": ["フォートウェイン", "Fort Wayne", "Fort Wayne", "Fort Wayne", "Форт-Уэйн"], "us-indianapolis": ["インディアナポリス", "Indianapolis", "Indianapolis", "Indianápolis", "Индианаполис"], "us-kansas-city-mo": ["カンザスシティ", "Kansas City", "Kansas City", "Kansas City", "Канзас-Сити"], "us-los-angeles": ["ロサンゼルス", "Los Angeles", "Los Angeles", "Los Ángeles", "Лос-Анджелес"], "us-merced": ["マーセド", "Merced", "Merced", "Merced", "Мерсед"], "us-new-orleans": ["ニューオーリンズ", "New Orleans", "La Nouvelle-Orléans", "Nueva Orleans", "Новый Орлеан"], "us-new-york": ["ニューヨーク", "New York City", "New York", "Nueva York", "Нью-Йорк"], "us-philadelphia": ["フィラデルフィア", "Philadelphia", "Philadelphie", "Filadelfia", "Филадельфия"], "us-portland-or": ["ポートランド", "Portland", "Portland", "Portland", "Портленд"], "us-queens": ["ニューヨーク", "New York City", "New York", "Nueva York", "Нью-Йорк"], "us-salt-lake-city": ["ソルトレイクシティ", "Salt Lake City", "Salt Lake City", "Salt Lake City", "Солт-Лейк-Сити"], "us-springfield-or": ["スプリングフィールド", "Springfield", "Springfield", "Springfield", "Спрингфилд"], "us-tampa": ["タンパ", "Tampa", "Tampa", "Tampa", "Тампа"], "jp-tokyo-adachi": ["東京都", "Tokio", "Tokyo", "Tokio", "Токио"], "jp-kobe": ["神戸市", "Kōbe", "Kōbe", "Kōbe", "Кобе"], "pl-wroclaw": ["ヴロツワフ", "Breslau", "Wrocław", "Breslavia", "Вроцлав"], "pl-katowice": ["カトヴィツェ", "Katowice", "Katowice", "Katowice", "Катовице"]};
export function placeName(id, polishName, language) {
  const column = extraLanguages.indexOf(language);
  if (column >= 0) {
    if (language === 'ja' && id.startsWith('jp-')) return localNames[id] || polishName;
    return caseNames[id]?.[column] || placeName(id, polishName, 'en');
  }
  if (language === 'pl') return polishName;
  if (language === 'zh' && chineseNames[id]) return chineseNames[id];
  const base = polishName.split(' (')[0];
  if (language === 'local') return localNames[id] ?? base;
  if (language === 'en') {
    const english = {
      'at-vienna': 'Vienna', 'it-rome': 'Rome', 'pl-warszawa': 'Warsaw',
      'jp-tokyo': 'Tokyo', 'jp-tokyo-adachi': 'Tokyo (Adachi)', 'pk-lahore': 'Lahore',
      'ru-nizhny-novgorod': 'Nizhny Novgorod', 'ru-rostov': 'Rostov-on-Don',
    };
    return english[id] ?? (/^(us|gb|fr|hu)-/.test(id) ? localNames[id] : null) ?? base;
  }
  return base;
}

const polishExonyms = {
  London: 'Londyn', Paris: 'Paryż', Berlin: 'Berlin', Prague: 'Praga', Vienna: 'Wiedeń',
  Rome: 'Rzym', Munich: 'Monachium', Moscow: 'Moskwa', Kyiv: 'Kijów', Kiev: 'Kijów',
  Vilnius: 'Wilno', Lviv: 'Lwów', Minsk: 'Mińsk', Copenhagen: 'Kopenhaga',
  Madrid: 'Madryt', Lisbon: 'Lizbona', Stockholm: 'Sztokholm', Brussels: 'Bruksela',
  Warsaw: 'Warszawa', Krakow: 'Kraków', Budapest: 'Budapeszt', Bratislava: 'Bratysława',
  Beijing: 'Pekin', Tokyo: 'Tokio', Seoul: 'Seul', Shanghai: 'Szanghaj', Cairo: 'Kair',
  'New York': 'Nowy Jork', 'New York City': 'Nowy Jork', 'New Orleans': 'Nowy Orlean',
  'Saint Petersburg': 'Petersburg', 'Nizhny Novgorod': 'Niżny Nowogród',
  'Rostov-on-Don': 'Rostów nad Donem', Philadelphia: 'Filadelfia', Athens: 'Ateny',
};

function languageField(language, layer) {
  const values = keys => keys.map(key => ['get', key]);
  const latin = values(['name:latin', 'name_latin', 'name:en', 'name_en', 'int_name']);
  const english = ['coalesce', ...values(['name:en', 'name_en']), ...latin, ''];
  const fallback = ['zh','ja','ru'].includes(language) ? ['coalesce', ['get', 'name'], ...latin, ''] : ['coalesce', ...latin, ''];
  const fields = values(['name:' + language, 'name_' + language]);
  if (language === 'zh') fields.unshift(...values(['name:zh-Hans', 'name:zh-Hans-CN', 'name_zh_hans']));
  if (language === 'pl' && layer['source-layer'] === 'place') {
    fields.push(['match', english, ...Object.entries(polishExonyms).flat(), fallback]);
  }
  return ['coalesce', ...fields, fallback];
}

export function browserLanguage(preferences) {
  for (const tag of preferences) {
    const code = tag.toLowerCase().split(/[-_]/)[0];
    if (['pl','en','zh',...extraLanguages].includes(code)) return code;
  }
  return 'pl';
}

export function effectiveLanguage(select) {
  return select.value === 'auto' ? select.dataset.detected : select.value;
}

export function setupMapLanguage(map, raster, select, message, getMarkers, useProjection) {
  const L = window.L;
  let vector;
  let originalStyle;
  let ready = false;
  let revision = 0;
  let timer;
  const credit = '<a href="https://openfreemap.org/">OpenFreeMap</a> · © <a href="https://openmaptiles.org/">OpenMapTiles</a> · © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';
  const pane = map.createPane('localized');
  pane.style.zIndex = '210';
  pane.style.pointerEvents = 'none';

  function status(text = '') {
    message.textContent = text;
    message.hidden = !text;
  }

  function discardVector() {
    const old = vector;
    vector = null;
    ready = false;
    if (old) {
      try { map.removeLayer(old); }
      catch (error) { console.warn('Niepełna inicjalizacja mapy', error); }
    }
    pane.replaceChildren();
    map.attributionControl.removeAttribution(credit);
  }

  function restoreLocal(notice) {
    clearTimeout(timer);
    status(notice);
    useProjection(false);
    if (!map.hasLayer(raster)) raster.addTo(map);
    discardVector();
  }

  let graphics;
  function supportsGraphics() {
    if (graphics === undefined) {
      try {
        const context = document.createElement('canvas').getContext('webgl2');
        graphics = !!context;
        context?.getExtension('WEBGL_lose_context')?.loseContext();
      } catch { graphics = false; }
    }
    return graphics;
  }

  // Natural Earth 1:10m populated places and 1:50m countries (public domain).
  let atlas, outlines, labels, pending;
  const mode = document.getElementById('map-style');
  let frame;
  function refresh() {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(drawNames);
  }
  new MutationObserver(refresh).observe(map.getPane('markerPane'), {childList:true});
  map.on('zoomend moveend resize casesupdated',refresh);
  // GeoNames PL and cities500, CC BY 4.0. Only fetch visible degree cells' bundles.
  const chunks = new Map(), pendingChunks = new Set();
  function load(name) {
    if (chunks.has(name)) return chunks.get(name);
    if (!pendingChunks.has(name)) {
      pendingChunks.add(name);
      fetch('./' + name + '.json?v=1').then(response => {
        if (!response.ok) throw Error(response.status);
        return response.json();
      }).then(data => {
        chunks.set(name,data);
        refresh();
      }).catch(() => console.warn('Nie udało się pobrać nazw:',name))
        .finally(() => pendingChunks.delete(name));
    }
  }
  function nearby(bounds,z) {
    if (z < 8) return [];
    const pl = bounds.intersects([[48.9,14],[55,24.3]]) && load('towns-pl');
    const index = load('world-towns-index');
    const rows = [];
    for (let y=Math.floor(bounds.getSouth()); y<=bounds.getNorth(); y++) {
      for (let x=Math.floor(bounds.getWest()); x<=bounds.getEast(); x++) {
        const key = y+','+x;
        const id = index?.[key];
        const world = id === undefined ? null : load('world-towns-'+id);
        for (const cell of [pl?.[key],world?.[key]]) {
          if (!cell) continue;
          for (const [rank,lat,lon,name,native] of cell) {
            if (rank<=z && bounds.contains([lat,lon])) rows.push([lat,lon,name,name,name,0,rank,native || name,false,true]);
          }
        }
      }
    }
    return rows.sort((a,b)=>a[6]-b[6]);
  }
  const atlasPane = map.createPane('atlas');
  atlasPane.style.cssText = 'z-index:215;pointer-events:none';
  function drawNames() {
    if (!labels) return;
    const z = map.getZoom(), bounds = map.getBounds(), occupied = [];
    const field = {pl:2,en:3,zh:4,local:7}[effectiveLanguage(select)] ?? (10 + extraLanguages.indexOf(effectiveLanguage(select)));
    const root = map.getContainer().getBoundingClientRect();
    for (const pin of map.getPane('markerPane').querySelectorAll('.leaflet-marker-icon')) {
      const r = pin.getBoundingClientRect();
      const p = map.containerPointToLayerPoint([r.left-root.left+r.width/2,r.top-root.top+r.height/2]);
      occupied.push([p.x,p.y,r.width+10,r.height/2+13]);
    }
    const size = map.getSize();
    const canvas = document.createElement('canvas').getContext('2d');
    labels.replaceChildren();
    const priority = [];
    if (z >= 7) for (const marker of getMarkers()) {
      const {lat,lng} = marker.getLatLng();
      if (!bounds.contains([lat,lng])) continue;
      const name = marker.options.title;
      priority.push([lat,lng,name,name,name,0,0,name,true]);
    }
    const seen = new Map(), known = [];
    for (const row of priority.concat(atlas[1],nearby(bounds,z))) {
      const [lat,lon,,,,country,rank] = row;
      if (z < 3 && (!country || rank > 2)) continue;
      if (country ? z > 7 || rank > z+1 : rank > z+1 || z < 3) continue;
      if (!bounds.contains([lat,lon])) continue;
      const pt = map.latLngToLayerPoint([lat,lon]);
      const name = row[field] || row[3];
      const important = row[8];
      if (row[9] && known.some(([a,b]) => Math.abs(a-lat)<.012 && Math.abs(b-lon)<.018)) continue;
      if (!row[9] && !country) known.push([lat,lon]);
      const key = row[2].toLowerCase().split(' (')[0];
      if (seen.get(key)?.some(([a,b])=>Math.abs(a-lat)<.045 && Math.abs(b-lon)<.07)) continue;
      canvas.font = country ? '600 13px system-ui' : important ? 'bold 13px system-ui' : '12px system-ui';
      const width = canvas.measureText(name).width + 10;
      const base = map.layerPointToContainerPoint(pt);
      const side = width/2+24;
      const offsets = important ? [[0,30],[0,-30],[side,0],[-side,0],[0,43],[0,-43]]
        : country ? [[0,0],[0,20],[0,-20]] : z < 8 ? [[0,0],[0,30],[0,-30],[0,42],[0,-42]] : [[0,0],[0,17],[0,-17]];
      const offset = offsets.find(([dx,dy]) => base.x+dx >= width/2 && base.x+dx <= size.x-width/2 &&
        base.y+dy > 10 && base.y+dy < size.y-20 &&
        !occupied.some(([a,b,w,h])=>Math.abs(pt.y+dy-b)<h && Math.abs(pt.x+dx-a)<(width+w)/2));
      if (!offset) continue;
      const x = pt.x+offset[0], y = pt.y+offset[1];
      if (!seen.has(key)) seen.set(key,[]);
      seen.get(key).push([lat,lon]);
      occupied.push([x,y,width,19]);
      const el = document.createElement('span');
      el.textContent = name;
      el.style.cssText = `position:absolute;left:${x}px;top:${y}px;transform:translate(-50%,-50%);white-space:nowrap;font:${country?'600 13px':'12px'} system-ui;color:${country?countryTextColor:'#eee'};text-shadow:0 1px 3px #0f1822`;
      if (row[9]) el.className = 'nearby-town';
      if (important) {
        el.className = 'case-town';
        el.style.font = 'bold 13px system-ui';
        el.style.color = '#fff';
      }
      labels.append(el);
    }
  }
  function stopAtlas() {
    map.off('moveend zoomend resize',drawNames);
    labels?.remove();
    labels = null;
    outlines?.remove();
  }
  async function showAtlas(request) {
    clearTimeout(timer);
    discardVector();
    map.removeLayer(raster);
    useProjection(true);
    try {
      pending ??= fetch('./atlas.json?v=10').then(r=>r.json());
      atlas = await pending;
      if (request !== revision) return;
      outlines ??= L.geoJSON(atlas[0],{pane:'atlas',interactive:false,
        attribution:'<a href="https://www.naturalearthdata.com/">Natural Earth</a> · <a href="https://www.geonames.org/">GeoNames</a> (<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>)',
        style:{color:'#587083',weight:0.85,opacity:1,fillColor:'#304355',fillOpacity:1}});
      outlines.addTo(map);
      labels = L.DomUtil.create('div','leaflet-zoom-hide',atlasPane);
      labels.style.cssText = 'position:absolute;z-index:300;left:0;top:0';
      map.on('moveend zoomend resize',drawNames);
      drawNames();
      map.removeLayer(raster);
      status();
    } catch (error) {
      if (request !== revision) return;
      stopAtlas();
      pending = null;
      mode.value = 'detail';
      select.value = 'local';
      restoreLocal('Nie udało się pobrać atlasu. Wyświetlam nazwy lokalne.');
      select.dispatchEvent(new Event('input'));
    }
  }
  async function change() {
    const request = ++revision;
    const language = effectiveLanguage(select);
    clearTimeout(timer);
    if (mode.value === 'simple') {
      if (labels) return drawNames();
      return showAtlas(request);
    }
    stopAtlas();
    useProjection(false);
    if (language === 'local') {
      stopAtlas();
      restoreLocal('');
      return;
    }
    function fail() {
      if (request !== revision) return;
      mode.value = 'simple';
      return showAtlas(++revision);
    }

    if (!supportsGraphics()) return fail();
    status('Wczytywanie nazw…');
    timer = setTimeout(fail, 18000);
    try {
      if (ready && vector) {
        const gl = vector.getMaplibreMap();
        for (const layer of originalStyle.layers) {
          if (JSON.stringify(layer.layout?.['text-field'] ?? '').includes('name')) {
            gl.setLayoutProperty(layer.id, 'text-field', languageField(language, layer));
          }
        }
        clearTimeout(timer);
        const finish = () => {
          if (request !== revision) return;
          clearTimeout(timer);
          status();
        };
        timer = setTimeout(finish, 4000);
        gl.once('idle', finish);
        gl.triggerRepaint();
        return;
      }
      if (document.readyState !== 'complete' && (!L.maplibreGL || !window.maplibregl)) {
        await new Promise(resolve => window.addEventListener('load', resolve, {once:true}));
        if (request !== revision) return;
      }
      if (!L.maplibreGL || !window.maplibregl) throw new Error('MapLibre unavailable');
      if (!originalStyle) {
        const response = await fetch('https://tiles.openfreemap.org/styles/dark');
        if (!response.ok) throw new Error('Map style unavailable');
        originalStyle = await response.json();
      }
      if (request !== revision) return;
      const style = structuredClone(originalStyle);
      for (const layer of style.layers) {
        const field = layer.layout?.['text-field'];
        if (field && JSON.stringify(field).includes('name')) {
          layer.layout['text-field'] = languageField(language, layer);
          if (layer['source-layer'] === 'place') {
            layer.paint = { ...layer.paint, 'text-color': ['match', ['get', 'class'], 'country', countryTextColor, '#dedee5'],
              'text-halo-color': '#15151b', 'text-halo-width': 1.3 };
          }
        }
      }
      if (vector) discardVector();
      vector = L.maplibreGL({
        pane: 'localized', style, attributionControl: false,
        renderWorldCopies: false, interactive: false, minZoom: -2, padding: 0,
        localIdeographFontFamily: 'PingFang SC, Microsoft YaHei, Noto Sans CJK SC, sans-serif',
      });
      map.attributionControl.removeAttribution(credit);
      map.attributionControl.addAttribution(credit);
      vector.addTo(map);
      const gl = vector.getMaplibreMap();
      gl.once('load', () => {
        if (request !== revision) return;
        clearTimeout(timer);
        ready = true;
        if (map.hasLayer(raster)) map.removeLayer(raster);
        status();
      });
      gl.once('webglcontextlost', () => {
        if (vector?.getMaplibreMap() === gl) {
          mode.value = 'simple';
          showAtlas(++revision);
        }
      });
    } catch {
      fail();
    }
  }

  mode.addEventListener('change', change);
  select.addEventListener('change', change);
  change();
}
