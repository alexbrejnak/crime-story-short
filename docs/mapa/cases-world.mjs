export const internationalPlaces = {
  'au-prospect': { country: 'AU', name: { pl: 'Prospect (Sydney)' }, center: [-33.80, 150.91] },
  'fr-guermantes': { country: 'FR', name: { pl: 'Guermantes' }, center: [48.85, 2.71] },
  'it-correggio': { country: 'IT', name: { pl: 'Correggio' }, center: [44.77, 10.78] },
  'jp-tokyo-adachi': { country: 'JP', name: { pl: 'Tokio (Adachi)' }, center: [35.77, 139.80] },
  'jp-kobe': { country: 'JP', name: { pl: 'Kobe' }, center: [34.69, 135.20] },
  'us-covina': { country: 'US', name: { pl: 'Covina (Kalifornia)' }, center: [34.09, -117.89] },
};

export const internationalCases = [
  {
    id: 'zabojstwo-anity-cobby', place: 'au-prospect', category: 'homicide', years: [1986],
    status: 'resolved',
    episode: { platform: 'YouTube', url: 'https://www.youtube.com/watch?v=BCwMf3XWfHA' },
    text: { pl: {
      title: 'Zabójstwo Anity Cobby',
      summary: 'Pielęgniarkę porwano w zachodniej części Sydney. Jej ciało odnaleziono w pobliskim Prospect. Pięciu mężczyzn skazano na dożywocie.',
    } },
    source: ['ABC News – miejsce odnalezienia i wyroki', 'https://www.abc.net.au/news/2019-02-22/anita-cobby-killer-michael-murphy-dead/10836460'],
  },
  {
    id: 'sprawa-estelle-mouzin', place: 'fr-guermantes', category: 'kidnapping', years: [2003],
    status: 'resolved',
    episode: {
      platform: 'Amazon Music',
      url: 'https://music.amazon.com/es-co/podcasts/ef638b75-7969-4e12-a94a-31fa79f9bdc1/episodes/8978ea83-c5d5-4adb-896f-5261b4ad2780/podcast-kryminalny-a-wydawali-si%C4%99-sympatyczni---michel-fourniret-i-monique-olivier-%F0%9F%8E%A7-podcast-kryminalny',
    },
    text: { pl: {
      title: 'Uprowadzenie Estelle Mouzin',
      summary: 'Estelle Mouzin zaginęła w Guermantes w drodze ze szkoły. W 2023 r. sąd uznał Monique Olivier za winną współudziału w jej uprowadzeniu i przetrzymywaniu. Odcinek opowiada o sprawach Michela Fournireta i Monique Olivier.',
    } },
    source: ['Tribunal judiciaire de Paris – ustalenia w sprawie Estelle Mouzin', 'https://www.seban-associes.avocat.fr/wp-content/uploads/2025/09/Jugement-MOUZIN-Sept-25.pdf'],
  },
  {
    id: 'zabojstwo-virginii-cacioppo', place: 'it-correggio', category: 'homicide', years: [1940],
    status: 'resolved',
    episode: {
      platform: 'Amazon Music',
      url: 'https://music.amazon.in/podcasts/ef638b75-7969-4e12-a94a-31fa79f9bdc1/episodes/0a73a5de-9c08-4489-8aa8-51264af346e7/podcast-kryminalny-mydlarka-z-correggio---leonarda-cianciulli-%F0%9F%8E%A7-podcast-kryminalny',
    },
    text: { pl: {
      title: 'Leonarda Cianciulli – zabójstwo Virginii Cacioppo',
      summary: 'Była śpiewaczka Virginia Cacioppo zginęła w Correggio. Jej zabójstwo było jedną ze spraw rozpatrywanych w procesie Leonardy Cianciulli.',
    } },
    source: ['Atlante del crimine – Uniwersytet w Mediolanie-Bicocca', 'https://atlantedelcrimine.sociologia.unimib.it/s/atlante-del-crimine/item/246'],
  },
  {
    id: 'zabojstwo-junko-furuty', place: 'jp-tokyo-adachi', category: 'homicide', years: [1988, 1989],
    status: 'resolved',
    episode: { platform: 'YouTube', url: 'https://www.youtube.com/watch?v=2SIzO20dN5U' },
    text: { pl: {
      title: 'Zabójstwo Junko Furuty',
      summary: 'Junko Furutę po uprowadzeniu przetrzymywano w dzielnicy Adachi w Tokio, gdzie zginęła. Czterech młodocianych sprawców skazano.',
    } },
    source: ['Sąd Apelacyjny w Tokio – orzeczenie z 1991 r.', 'https://www.courts.go.jp/assets/hanrei/hanrei-pdf-20261.pdf'],
  },
  {
    id: 'zabojstwa-dzieci-w-kobe', place: 'jp-kobe', category: 'series', years: [1997],
    status: 'resolved',
    episode: {
      platform: 'Apple Podcasts',
      url: 'https://podcasts.apple.com/es/podcast/14letni-morderca-seito-sakakibara-podcast-kryminalny/id1787070464?i=1000749813350',
    },
    text: { pl: {
      title: 'Zabójstwa dzieci w Kobe',
      summary: 'W 1997 r. w Kobe zginęło dwoje dzieci. W sprawie ustalono nastoletniego sprawcę, znanego pod pseudonimem Seito Sakakibara.',
    } },
    source: ['The Japan Times – decyzja sądu rodzinnego w Kobe', 'https://www.japantimes.co.jp/news/1997/10/17/national/kobe-boy-ordered-to-medical-institution/'],
  },
  {
    id: 'zabojstwa-w-covina', place: 'us-covina', category: 'homicide', years: [2008],
    status: 'resolved',
    episode: {
      platform: 'Amazon Music',
      url: 'https://music.amazon.com/es-co/podcasts/ef638b75-7969-4e12-a94a-31fa79f9bdc1/episodes/a14eb30f-ff25-4df5-b71d-614c858155b6/podcast-kryminalny-przebrany-za-miko%C5%82aja-zabi%C5%82-9-os%C3%B3b-i-podpali%C5%82-dom-%F0%9F%8E%A7-podcast-kryminalny',
    },
    text: { pl: {
      title: 'Zabójstwa podczas Wigilii w Covina',
      summary: 'W Wigilię 2008 r. w Covina w Kalifornii Bruce Pardo zabił dziewięć osób podczas rodzinnego spotkania. Policja ustaliła jego tożsamość. Zmarł przed postawieniem zarzutów.',
    } },
    source: ['Los Angeles Times – ustalenia Policji w Covina', 'https://www.latimes.com/local/la-me-covina11-2009jan11-story.html'],
  },
];
