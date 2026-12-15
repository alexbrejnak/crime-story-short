# Zasady aktualizacji Kryminalnej Mapy Świata

Obszar: wyłącznie testowa mapa w `docs/mapa/` na gałęzi `main`. Nie modyfikować Sites ani witryny produkcyjnej.

## Procedura zapisu (GitHub)

1. Odczytaj **konkretne pliki**, np. `docs/mapa/cases-world.mjs`, `docs/mapa/data.mjs`, `docs/mapa/app.mjs`. Funkcja `fetch_file` nie służy do odczytu folderu `docs/mapa` — takie wywołanie może zakończyć się błędem `UNKNOWN: Action failed`.
2. Sprawdź bieżący SHA pliku oraz istniejące identyfikatory, miejsca i źródła. Nie duplikuj spraw. Przygotowuj wyłącznie zweryfikowane sprawy z linkami do wiarygodnych źródeł; nie przedstawiaj zarzutów jako wyroków.
3. Aktualizuj istniejący plik przez `update_file` z jego aktualnym SHA. Po konflikcie odczytaj plik ponownie i scal zmiany; nie nadpisuj równoległych aktualizacji automatyzacji.
4. Zapis jest zakończony **dopiero po otrzymaniu commit SHA**. Następnie odczytaj zmieniony plik ponownie i sprawdź obecność nowych identyfikatorów oraz poprawność odwołań do miejsc.
5. W razie potrzeby zaktualizuj `changes.json` i parametry wersji importów, aby użytkownik zobaczył nowe pinezki. Nie deklaruj wdrożenia bez potwierdzenia.
6. Raportuj liczbę nowych spraw, identyfikatory, commit SHA i adres mapy. Jeżeli zapis się nie powiedzie, jasno podaj status i nie twierdź, że zmiany są widoczne.

## Stan kontrolny (15 grudnia 2026)

W `cases-world.mjs` istnieje 15 spraw z prefiksem `cv-` dotyczących Republiki Zielonego Przylądka. Przed kolejnym dodawaniem spraw z tego kraju sprawdź aktualny stan, ponieważ automatyczne zadania mogą go zmienić.

Wstępnie proponowane dodatkowe sprawy (m.in. Chã de Alecrim, Murdeira, Ribeirinha, Eugénio Lima, Achada de Santo António) **nie są zweryfikowanymi wpisami** i nie wolno dodawać ich bez ponownego potwierdzenia szczegółów i źródeł.
