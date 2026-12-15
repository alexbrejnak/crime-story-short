export const newsPlaces = {
  'pl-czeladz': {country:'PL', region:'PL-24', name:{pl:'Czeladź'}, center:[50.31542,19.07824]},
  'pl-gryfino': {country:'PL', region:'PL-32', name:{pl:'Gryfino'}, center:[53.25,14.49]},
  'pl-szaflary': {country:'PL', region:'PL-12', name:{pl:'Szaflary'}, center:[49.43,20.03]},
  'pl-gorczyca-plaska': {country:'PL', region:'PL-20', name:{pl:'Gorczyca'}, center:[53.91,23.28]},
};

export const newsCases = [
  {
    id:'wroclaw-upadek-lipiec-2026', place:'pl-wroclaw', years:[2026], category:'homicide', status:'ongoing',
    text:{pl:{title:'Śmierć kobiety po upadku z balkonu we Wrocławiu', summary:'W nocy z 24 na 25 lipca 2026 r. we Wrocławiu kobieta zmarła po upadku z balkonu. Według prokuratury mężczyzna uniemożliwił jej wyjście z mieszkania, a następnie wypchnął ją z balkonu. Podejrzany usłyszał zarzut zabójstwa. Nie przyznał się do winy.'}},
    source:['Prokuratura Okręgowa we Wrocławiu','https://www.gov.pl/web/po-wroclaw/zarzuty-zabojstwa-i-gwaltu-ze-szczegolnym-okrucienstwem-w-glosnej-sprawie-z-lipca-2026-r']
  },
  {
    id:'czeladz-zabojstwo-2017', place:'pl-czeladz', years:[2017], category:'homicide', status:'resolved',
    text:{pl:{title:'Zabójstwo osoby w kryzysie bezdomności w Czeladzi', summary:'Na przełomie października i listopada 2017 r. w Czeladzi zabito osobę w kryzysie bezdomności. W marcu 2026 r. Sąd Okręgowy w Sosnowcu skazał sprawcę na dożywocie. 9 grudnia 2026 r. Sąd Apelacyjny w Katowicach utrzymał tę karę. Wyrok jest prawomocny.'}},
    source:['Prokuratura Okręgowa w Sosnowcu','https://www.gov.pl/web/po-sosnowiec/prawomocny-wyrok-w-sprawie-zabojstwa-ze-szczegolnym-okrucienstwem-kara-dozywotniego-pozbawienia-wolnosci-wobec-przemyslawa-k-utrzymana']
  },
  {
    id:'swinoujscie-nieudzielenie-pomocy-2026', place:'pl-swinoujscie', years:[2026], category:'violence', status:'ongoing',
    text:{pl:{title:'Śmierć 19-latka i zarzuty nieudzielenia pomocy w Świnoujściu', summary:'11 grudnia 2026 r. w Świnoujściu znaleziono ciało 19-letniego mężczyzny. Prokuratura przedstawiła trzem osobom zarzuty nieudzielenia pomocy. W chwili ogłoszenia zarzutów przyczyna śmierci pozostawała nieustalona.'}},
    source:['Radio Szczecin','https://radioszczecin.pl/1%2C515156%2Csmierc-19-latka-w-swinoujsciu-trzech-mezczyzn-z-'],
    statusSource:['TVP3 Szczecin','https://szczecin.tvp.pl/97032523/smierc-19-latka-w-swinoujsciu-trzech-mezczyzn-uslyszalo-zarzuty']
  },
  {
    id:'gryfino-atak-2026', place:'pl-gryfino', years:[2026], category:'violence', status:'ongoing',
    text:{pl:{title:'Sprawa ataku na mężczyznę w Gryfinie', summary:'9 kwietnia 2026 r. w Gryfinie mężczyzna został ciężko ranny. Według prokuratury zaatakował go przyrodni brat. Prokuratura skierowała do Sądu Okręgowego w Szczecinie akt oskarżenia o usiłowanie zabójstwa i spowodowanie ciężkiego uszczerbku na zdrowiu.'}},
    source:['Prokuratura Okręgowa w Szczecinie','https://www.gov.pl/web/po-szczecin/akt-oskarzenia-za-usilowanie-zabojstwa']
  },
  {"id": "katowice-dab-smierc-po-pozarze-2026", "place": "pl-katowice", "years": [2026], "category": "homicide", "status": "ongoing", "text": {"pl": {"title": "Śmierć mężczyzny po pożarze w katowickim Dębie", "summary": "Po pożarze mieszkania w katowickim Dębie w sierpniu 2026 r. zmarł mężczyzna. Prokuratura oskarżyła jego brata m.in. o zabójstwo."}}, "source": ["Policja Śląska", "https://slaska.policja.gov.pl/kat/informacje/wiadomosci/455270,Akt-oskarzenia-za-zabojstwo-ze-szczegolnym-okrucienstwem.html"]},
  {
    id:'szaflary-smierc-2026', place:'pl-szaflary', years:[2026], category:'violence', status:'ongoing',
    text:{pl:{title:'Śmierć 62-latka w Szaflarach', summary:'2 grudnia 2026 r. w domu w Szaflarach znaleziono ciało 62-letniego mężczyzny z obrażeniami głowy i twarzy. Policja zatrzymała jego syna, Wojciecha P., wcześniej skazanego za znęcanie się nad ojcem. Według wstępnej opinii obrażenia powstały od wielokrotnych uderzeń. Na etapie komunikatu prokuratury śledczy czekali jeszcze na wyniki badań, które miały pomóc ustalić przyczynę śmierci.'}},
    source:['Prokuratura Okręgowa w Nowym Sączu','https://www.gov.pl/web/po-nowy-sacz/tymczasowe-aresztowanie-podejrzanego-o-spowodowanie-smierci-ojca']
  },
  {
    id:'czestochowa-ataki-2025', place:'pl-czestochowa', years:[2025], category:'violence', status:'resolved',
    text:{pl:{title:'Ataki na cudzoziemców w Częstochowie',summary:'26 lipca 2025 r. dwaj obywatele Zimbabwe zostali zaatakowani po wyjściu z baru w centrum Częstochowy. Patryk R. ugodził jednego z nich nożem, a Paweł T. powstrzymał kolejny cios. Sprawa obejmowała również atak na obywateli Włoch. Sąd wymierzył Patrykowi R. 12 lat więzienia, a Pawłowi T. rok w zawieszeniu i grzywnę. W grudniu 2026 r. sąd apelacyjny utrzymał kary i zwiększył kwoty nawiązek dla pokrzywdzonych Włochów.'}},
    source:['Prokuratura Okręgowa w Częstochowie','https://www.gov.pl/web/po-czestochowa/prawomocny-wyrok-w-sprawie-usilowania-zabojstwa-obywatela-zimbabwe']
  },
  {
    id:'gorczyca-smierc-2026',place:'pl-gorczyca-plaska',years:[2026],category:'homicide',status:'ongoing',
    text:{pl:{title:'Śmierć kobiety w Gorczycy',summary:'Sprawa dotyczy śmierci kobiety 14 lutego 2026 r. w Gorczycy w gminie Płaska. Prokuratura oskarżyła jej partnera o zabójstwo oraz o znęcanie się nad trzema kobietami.'}},
    source:['Prokuratura Okręgowa w Suwałkach','https://www.gov.pl/web/po-suwalki/mieszkaniec-augustowa-oskarzony-o-zabojstwo-partnerki-i-znecanie-sie-nad-innymi-kobietami']
  }
];

// Publication dates of the sources, independent of the year of each case.
export const reports = [
  {date:'2026-12-14', id:'wroclaw-upadek-lipiec-2026', stage:'Zarzuty', title:'Zarzut zabójstwa po śmierci kobiety we Wrocławiu', summary:'Śledczy uzupełnili zarzuty w sprawie lipcowego upadku z balkonu. Podejrzany nie przyznał się do winy.', source:['Prokuratura Okręgowa we Wrocławiu','https://www.gov.pl/web/po-wroclaw/zarzuty-zabojstwa-i-gwaltu-ze-szczegolnym-okrucienstwem-w-glosnej-sprawie-z-lipca-2026-r']},
  {date:'2026-12-14', id:'swinoujscie-nieudzielenie-pomocy-2026', stage:'Zarzuty', title:'Zarzuty nieudzielenia pomocy po śmierci 19-latka', summary:'Prokuratura przedstawiła zarzuty trzem osobom. Przyczyna śmierci pozostawała nieustalona.', source:['Radio Szczecin','https://radioszczecin.pl/1%2C515156%2Csmierc-19-latka-w-swinoujsciu-trzech-mezczyzn-z-']},
  {date:'2026-12-11', id:'gryfino-atak-2026', stage:'Akt oskarżenia', title:'Akt oskarżenia w sprawie ataku w Gryfinie', summary:'Prokuratura poinformowała o skierowaniu do sądu sprawy dotyczącej usiłowania zabójstwa po ataku z 9 kwietnia.', source:['Prokuratura Okręgowa w Szczecinie','https://www.gov.pl/web/po-szczecin/akt-oskarzenia-za-usilowanie-zabojstwa']},
  {"date": "2026-12-11", "id": "katowice-dab-smierc-po-pozarze-2026", "stage": "Akt oskarżenia", "title": "Sprawa śmierci mężczyzny w katowickim Dębie trafiła do sądu", "summary": "Policja poinformowała, że po zakończeniu śledztwa prokuratura skierowała do sądu akt oskarżenia w sprawie śmierci mężczyzny po pożarze mieszkania.", "source": ["Policja Śląska", "https://slaska.policja.gov.pl/kat/informacje/wiadomosci/455270,Akt-oskarzenia-za-zabojstwo-ze-szczegolnym-okrucienstwem.html"]},
  {"date": "2026-12-11", "id": "smierc-nastolatki-z-mlawy", "stage": "Proces", "title": "Kolejna rozprawa w sprawie śmierci nastolatki z Mławy", "summary": "Sąd Okręgowy w Płocku 11 grudnia 2026 r. przesłuchał świadka w procesie dotyczącym śmierci nastolatki z Mławy. Proces trwa.", "source": ["Radio dla Ciebie", "https://web.rdc.pl/aktualnosci/plock/proces-ws-zabojstwa-16-letniej-mai-rodzice-oskarzonego-chca-badan-psychiatrycznych-dla-syna_gMV2zvMSJ8WXAEPUSC1T"]},
  {date:'2026-12-11', id:'czeladz-zabojstwo-2017', stage:'Prawomocny wyrok', title:'Prawomocne dożywocie za zabójstwo w Czeladzi', summary:'9 grudnia Sąd Apelacyjny w Katowicach utrzymał karę dożywocia w sprawie zabójstwa z 2017 roku.', source:['Prokuratura Okręgowa w Sosnowcu','https://www.gov.pl/web/po-sosnowiec/prawomocny-wyrok-w-sprawie-zabojstwa-ze-szczegolnym-okrucienstwem-kara-dozywotniego-pozbawienia-wolnosci-wobec-przemyslawa-k-utrzymana']},
  {date:'2026-12-08',id:'szaflary-smierc-2026',stage:'Śledztwo',title:'Areszt po śmierci 62-latka',summary:'Sąd w Nowym Targu zdecydował o trzymiesięcznym areszcie dla syna zmarłego. Śledztwo trwa.'},
  {date:'2026-12-03',id:'czestochowa-ataki-2025',stage:'Prawomocny wyrok',title:'12 lat więzienia za ataki na cudzoziemców',summary:'Sąd Apelacyjny w Katowicach utrzymał kary dla obu skazanych. Podwyższył też nawiązki dla poszkodowanych Włochów.'},
  {date:'2026-12-01',id:'gorczyca-smierc-2026',stage:'Akt oskarżenia',title:'Śmierć kobiety w Gorczycy. Sprawa trafiła do sądu',summary:'Prokuratura w Augustowie skierowała do sądu akt oskarżenia przeciwko partnerowi kobiety. Zarzuty obejmują m.in. zabójstwo.'}
];
