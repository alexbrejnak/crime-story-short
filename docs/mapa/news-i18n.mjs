import {translations as pl} from './news-translations-pl.mjs?v=20261223-news-map';
import {translations as world} from './news-translations-world.mjs?v=20261223-news-map';
const rows={
'Apelacja':['Appeal','Appel','Berufung','Apelación','Апелляция','上诉','控訴'],
'Tymczasowy areszt':['Pretrial detention','Détention provisoire','Untersuchungshaft','Prisión provisional','Предварительное заключение','审前羁押','勾留'],
'Akt oskarżenia':['Indictment','Acte d’accusation','Anklage','Acusación formal','Обвинительное заключение','起诉书','起訴'],
'Zarzut':['Charge','Accusation','Beschuldigung','Cargo','Обвинение','指控','容疑'],
'Zarzuty':['Charges','Accusations','Beschuldigungen','Cargos','Обвинения','指控','容疑'],
'Proces':['Trial','Procès','Prozess','Juicio','Судебный процесс','审判','公判'],
'Prawomocny wyrok':['Final judgment','Jugement définitif','Rechtskräftiges Urteil','Sentencia firme','Вступивший в силу приговор','生效判决','確定判決'],
'Śledztwo':['Investigation','Enquête','Ermittlungen','Investigación','Расследование','调查','捜査'],
'Wyrok I instancji':['First-instance judgment','Jugement de première instance','Erstinstanzliches Urteil','Sentencia de primera instancia','Приговор первой инстанции','一审判决','一審判決'],
'Wyrok':['Judgment','Jugement','Urteil','Sentencia','Приговор','判决','判決'],
'Przyznanie się do winy':['Guilty plea','Plaidoyer de culpabilité','Schuldeingeständnis','Declaración de culpabilidad','Признание вины','认罪','有罪答弁']
};
const langs=['en','fr','de','es','ru','zh','ja'];
import {localizeEditorial,normalizeContentLanguage} from './content-i18n.mjs?v=20261223';
export function newsTranslation(report,lang){
 const normalized = normalizeContentLanguage(lang);
 const index=langs.indexOf(normalized);
 const entry=pl[report.id||report.place]||world[report.id||report.place];
 // Existing entries use [title, summary]; new entries may use named fields.
 const translations=Object.fromEntries(langs.map(code=>{
   const value=entry?.[code] ?? report.translations?.[code];
   return [code,Array.isArray(value)?{title:value[0],summary:value[1]}:value];
 }));
 const localized=localizeEditorial(report,translations,normalized,['title','summary']);
 return {...localized,stage:rows[report.stage]?.[index]??report.stage};
}
