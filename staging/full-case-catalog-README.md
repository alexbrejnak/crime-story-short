# Kryminalna Mapa Świata — pełny katalog roboczy

Stan bazy: commit `061a87febede63b7cfc90fc15c7da3bf260de67a` (29.12.2026).

- 2177 indywidualnych podstron spraw; brak zduplikowanych identyfikatorów.
- 202 strony państw i terytoriów oraz jeden katalog główny.
- 630 opisów przeniesionych z istniejącej bazy jako kandydaci do weryfikacji przed publikacją.
- 1547 stron roboczych z neutralnymi danymi katalogowymi, źródłem i oznaczeniem kontroli redakcyjnej.
- 833 URL-e w roboczej sitemapie (630 stron spraw + 202 strony krajów + katalog główny).
- 12 wpisów z kodem TW: wykorzystano etykietę terytorium Tajwan bez zmiany bazy.
- Identyfikatory z dużymi literami / podkreślnikami mają stabilne, sprawdzone pod kątem kolizji adresy; link do pinezki nadal zachowuje oryginalny identyfikator.

`scripts/map-case-pages-full.mjs` generuje pliki wyłącznie w `staging/full-case-catalog`:

```sh
MAP_SOURCE_COMMIT="$(git rev-parse HEAD)" node scripts/map-case-pages-full.mjs
```

Archiwum `full-case-catalog-draft.tar.gz` zawiera komplet roboczych HTML i manifesty, w tym `seo-review.json`. Nie jest przeznaczone do bezpośredniego rozpakowania do produkcyjnego docs. Nie wolno scalać całego katalogu roboczego z main ani zgłaszać roboczej sitemapy. Zatwierdzone opisy należy opublikować partiami, zachowując istniejący pilotaż. Wszystkie linki i źródła należy zweryfikować redakcyjnie; nie wykonywano ponownego zewnętrznego fact-checkingu.

Kontrola techniczna: 2177 plików spraw, 202 stron krajów, jeden katalog, unikalne URL-e, kanoniczne adresy produkcyjne, działające względne odnośniki katalogowe, zachowane oryginalne odnośniki do pinezek, sitemap wskazująca istniejące pliki; robocze wpisy oznaczone noindex.
