// Shared editorial translation contract for all new map content.
// Polish is the verified source; never invent a translation when one is missing.
export const CONTENT_LANGUAGES = Object.freeze(['pl','en','fr','de','es','ru','zh','ja']);
export const TRANSLATED_LANGUAGES = Object.freeze(CONTENT_LANGUAGES.filter(lang => lang !== 'pl'));
export function normalizeContentLanguage(language) {
  const code = String(language || 'pl').toLowerCase().split('-')[0];
  return CONTENT_LANGUAGES.includes(code) ? code : 'en';
}
// Each translation is a plain object with the same keys as the source.
// An incomplete translation is not marked as translated.
export function localizeEditorial(source, translations, language, fields) {
  const lang = normalizeContentLanguage(language);
  const base = Object.fromEntries(fields.map(field => [field, source?.[field] ?? '']));
  if (lang === 'pl') return {...source, ...base, translated: true, translationLanguage: 'pl'};
  const candidate = translations?.[lang];
  const valid = candidate && fields.every(field =>
    typeof candidate[field] === 'string' && candidate[field].trim().length > 0
  );
  return {...source, ...base, ...(valid ? Object.fromEntries(fields.map(field => [field, candidate[field]])) : {}),
    translated: Boolean(valid), translationLanguage: valid ? lang : 'pl'};
}
export function missingEditorialLanguages(translations, fields) {
  return TRANSLATED_LANGUAGES.filter(lang => !fields.every(field =>
    typeof translations?.[lang]?.[field] === 'string' && translations[lang][field].trim()
  ));
}
export function validateEditorialEntry(entry, fields = ['title','summary']) {
  if (!entry || !fields.every(field => typeof entry[field] === 'string' && entry[field].trim())) {
    throw new TypeError('Editorial entry must include nonempty Polish source fields: ' + fields.join(', '));
  }
  return {missingLanguages: missingEditorialLanguages(entry.translations, fields)};
}
