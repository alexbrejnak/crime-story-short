// Curated, documented search aliases. Additional cases may declare keywords or aliases in their own records.
const aliases = {
  "mariusz-trynkiewicz": [
    "Szatan z Piotrkowa",
    "Wampir z Piotrkowa",
    "Piotrków Trybunalski",
    "zabójstwa chłopców"
  ],
  "zdzislaw-marchwicki": [
    "Wampir z Zagłębia",
    "Zdzisław Marchwicki"
  ],
  "int-CjLsTfuOGIA": [
    "Dziewczyna z pudełka",
    "Dziewczyna w pudełku",
    "Girl in the Box",
    "Colleen Stan Cameron Hooker"
  ],
  "int-d6OJ1Ag3luk": [
    "Josef Fritzl",
    "Elisabeth Fritzl",
    "więziona córka w piwnicy",
    "uwięzienie w piwnicy",
    "Amstetten"
  ],
  "int-utgRfAuigEg": [
    "Night Stalker",
    "Nightstalker",
    "Richard Ramirez"
  ],
  "dk-copenhagen-kim-wall-2017": [
    "łódź podwodna",
    "łodzi podwodnej",
    "dziennikarka w łodzi podwodnej",
    "Peter Madsen"
  ],
  "sprawa-zodiaka": [
    "Zodiac",
    "Zodiak",
    "Zodiac Killer"
  ],
  "sprawa-btk-wichita": [
    "BTK",
    "Dennis Rader"
  ],
  "sprawa-golden-state-killera": [
    "Golden State Killer",
    "Joseph James DeAngelo"
  ],
  "sprawa-armina-meiwesa": [
    "Kanibal z Rotenburga",
    "Armin Meiwes"
  ],
  "sprawa-jeffreya-dahmera": [
    "Jeffrey Dahmer",
    "Milwaukee"
  ],
  "de-hinterkaifeck": [
    "Hinterkaifeck",
    "gospodarstwo Hinterkaifeck"
  ]
};
const ignored = new Set(['z','ze','w','we','na','do','od','o','i','a','the','of','in','on','and']);
export function searchNormalize(value) {
  return String(value ?? '').toLocaleLowerCase('pl').normalize('NFD')
    .replace(/\p{Diacritic}/gu,'').replaceAll('ł','l')
    .replace(/[^\p{L}\p{N}]+/gu,' ').trim();
}
export function searchWords(value) {
  return [...new Set(searchNormalize(value).split(/\s+/).filter(w=>w && !ignored.has(w)))];
}
export function makeSearchIndex(entry, extra = []) {
  const values = [entry.copy?.title,entry.copy?.summary,entry.id,
    ...Object.values(entry.text ?? {}).flatMap(t=>[t?.title,t?.summary]),
    ...Object.values(entry.location?.name ?? {}),
    entry.keywords,entry.aliases,entry.copy?.keywords,entry.copy?.aliases,
    aliases[entry.id],...extra];
  const normalized = searchNormalize(values.flat(Infinity).filter(v=>typeof v==='string'||typeof v==='number').join(' '));
  return new Set(normalized.split(/\s+/));
}
export function matchesSearch(index, words) {
  return words.every(word => index.has(word) || (word.length >= 3 && !/^\d+$/.test(word) &&
    [...index].some(token => token.startsWith(word))));
}
