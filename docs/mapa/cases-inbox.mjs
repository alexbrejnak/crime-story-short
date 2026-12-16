export const inboxPlaces = {
  "nz-riccarton-1933": {
    "country": "NZ",
    "name": {
      "pl": "Christchurch – Riccarton (orientacyjnie)"
    },
    "center": [
      -43.53,
      172.59
    ]
  }
};
export const inboxCases = [
  {
    "id": "nz-donald-fraser-1933",
    "place": "nz-riccarton-1933",
    "years": [
      1933
    ],
    "category": "homicide",
    "status": "unconfirmed",
    "text": {
      "pl": {
        "title": "Niewyjaśnione zabójstwo Donalda Frasera",
        "summary": "17 listopada 1933 r. Donald Fraser został zabity w hotelu Riccarton Racecourse. Pomimo szeroko zakrojonego śledztwa sprawa pozostała niewyjaśniona."
      }
    },
    "source": [
      "Muzeum Policji Nowej Zelandii",
      "https://www.police.govt.nz/index.php/about-us/history-and-museum/museum/exhibitions/curators-casefile/riccarton-hotel-unsolved-murder"
    ]
  }
];

Object.assign(inboxPlaces, {"si-jance":{"country":"SI","name":{"pl":"Janče – okolica (orientacyjnie)"},"center":[46.05,14.7]},"si-maribor":{"country":"SI","name":{"pl":"Maribor"},"center":[46.5547,15.6459]}});
inboxCases.push(...[{"id":"si-ulcar-2006","place":"si-jance","years":[2006],"category":"homicide","status":"resolved","text":{"pl":{"title":"Zabójstwo Ljubicy Ulčar – Silvo Plut","summary":"24 lutego 2006 r. w okolicy Janče zginęła Ljubica Ulčar. Jej mąż przeżył. Silvo Plut został skazany w pierwszej instancji, lecz zmarł przed uprawomocnieniem wyroku."}},"source":["Policja Słowenii","https://www.policija.si/medijsko-sredisce/sporocila-za-javnost/sporocila-za-javnost-gpue/3653-umor-tk-februar-2006"]},{"id":"si-ana-jug-2014","place":"si-maribor","years":[2014],"category":"homicide","status":"resolved","text":{"pl":{"title":"Zabójstwo Any Jug","summary":"W październiku 2014 r. w Mariborze Alen Mihalič zabił swoją partnerkę Anę Jug. Sąd wymierzył mu 28 lat więzienia za zabójstwo i późniejsze usiłowanie zabójstwa innej osoby."}},"source":["24ur","https://www.24ur.com/novice/crna-kronika/kronologija-kazniva-dejanja-za-katere-so-storilci-v-sloveniji-dobili-najdaljse-kazni.html"]}]);

Object.assign(inboxPlaces, {"rs-belgrade-curuvija":{"country":"RS","name":{"pl":"Belgrad (lokalizacja orientacyjna)"},"center":[44.8176,20.4633]},"rs-jagodina-pantic":{"country":"RS","name":{"pl":"Jagodina (lokalizacja orientacyjna)"},"center":[43.977,21.261]}});
inboxCases.push(...[{"id":"rs-curuvija-1999","place":"rs-belgrade-curuvija","years":[1999],"category":"homicide","status":"unconfirmed","text":{"pl":{"title":"Zabójstwo Slavka Ćuruviji","summary":"11 kwietnia 1999 r. w Belgradzie zamordowano dziennikarza i wydawcę Slavka Ćuruviję. W 2024 r. ogłoszono prawomocne uniewinnienie czterech oskarżonych. Sprawa pozostaje niewyjaśniona."}},"source":["Committee to Protect Journalists","https://cpj.org/data/people/slavko-curuvija/"]},{"id":"rs-pantic-2001","place":"rs-jagodina-pantic","years":[2001],"category":"homicide","status":"unconfirmed","text":{"pl":{"title":"Zabójstwo Milana Panticia","summary":"11 czerwca 2001 r. w Jagodinie zamordowano dziennikarza Milana Panticia, korespondenta Večernje Novosti. Według ANEM po 25 latach nadal nie wniesiono zarzutów sprawcom."}},"source":["ANEM","https://anem.org.rs/en/strane/nekaznjivost-napada-na-novinare-u-srbiji-od-111-predmeta-samo-tri-sa-osudujucim-presudama"]}]);
