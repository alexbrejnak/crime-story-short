export const internationalPlaces = {
  'ca-squamish': { country: 'CA', name: { pl: 'Squamish' }, center: [49.70, -123.15] },
  'cz-kurim': { country: 'CZ', name: { pl: 'Kuřim' }, center: [49.30, 16.53] },
  'de-rotenburg-fulda': { country: 'DE', name: { pl: 'Rotenburg an der Fulda' }, center: [50.99, 9.73] },
  've-tariba': { country: 'VE', name: { pl: 'Táriba' }, center: [7.82, -72.23] },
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
  {
    id: 'sprawa-kurim', place: 'cz-kurim', category: 'series', years: [2006, 2007],
    status: 'resolved',
    episode: { platform: 'YouTube', url: 'https://www.youtube.com/watch?v=pkgOblgLJao' },
    text: { pl: {
      title: 'Sprawa Kuřimia',
      summary: 'W 2007 r. wyszło na jaw znęcanie się nad dwoma chłopcami. Sprawa dotyczyła m.in. zdarzeń w Kuřimiu pod Brnem. Czeski Sąd Najwyższy utrzymał w mocy zaskarżone wyroki.',
    } },
    source: ['ČT24 – miejsca zdarzeń i decyzja Sądu Najwyższego', 'https://ct24.ceskatelevize.cz/clanek/domaci/odsouzeni-v-kurimske-kauze-u-nejvyssiho-soudu-neuspeli-tresty-plati-194130'],
  },
  {
    id: 'sprawa-armina-meiwesa', place: 'de-rotenburg-fulda', category: 'homicide', years: [2001],
    status: 'resolved',
    episode: { platform: 'YouTube', url: 'https://www.youtube.com/watch?v=k8qCGPxd1ZU' },
    text: { pl: {
      title: 'Sprawa Armina Meiwesa',
      summary: 'W 2001 r. w Rotenburgu nad Fuldą Armin Meiwes zabił mężczyznę, którego poznał przez internet. Po ponownym procesie został skazany na dożywocie.',
    } },
    source: ['Hessenschau – miejsce zdarzenia i przebieg procesów', 'https://www.hessenschau.de/panorama/armin-meiwes-der-kannibale-von-rotenburg-chronologie-eines-verbrechens-v1,chronologie-kannibale-von-rotenburg-100.html'],
  },
  {
    id: 'zabojstwo-barbary-waite', place: 'ca-squamish', category: 'homicide', years: [2020],
    status: 'resolved',
    episode: { platform: 'YouTube', url: 'https://www.youtube.com/watch?v=C3UC9CuWAUc' },
    text: { pl: {
      title: 'Zabójstwo Barbary Waite',
      summary: 'Barbara Waite zginęła w Squamish w Kolumbii Brytyjskiej. Jej syn, aktor Ryan Grantham, przyznał się do zabójstwa i został skazany na dożywocie.',
    } },
    source: ['Squamish Chief / Castanet – lokalizacja i wyrok', 'https://www.castanetkamloops.net/news/BC/386365/Former-B.C.-child-actor-sentenced-to-life-in-prison-for-killing-mother'],
  },
  {
    id: 'sprawa-dorancela-vargasa', place: 've-tariba', category: 'series', years: [1999],
    episode: { platform: 'Apple Podcasts', url: 'https://podcasts.apple.com/fr/podcast/zjad%C5%82-ponad-10-os%C3%B3b-el-comegente-dor%C3%A1ngel-vargas/id1787070464?i=1000735988687' },
    text: { pl: {
      title: 'Sprawa Dorancela Vargasa',
      summary: 'W 1999 r. po odnalezieniu ludzkich szczątków w okolicach Táriby zatrzymano Dorancela Vargasa, nazywanego w mediach Dorángelem. Wynik postępowania pozostaje niepotwierdzony.',
    } },
    source: ['Diario La Nación – lokalizacja i okoliczności zatrzymania', 'https://lanacionweb.com/reportajes-y-especiales/17-anos-despues-la-vida-del-comegente-dorancel-vargas/'],
  },
];
