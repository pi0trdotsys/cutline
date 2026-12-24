# Współtworzenie

[English](CONTRIBUTING.md)

Dziękuję za pomoc. Cutline to jednoplikowa aplikacja webowa bez zależności; zachowanie tego jest celem projektu.

## Uruchomienie

```bash
git clone https://github.com/pi0trdotsys/cutline.git
cd cutline
python -m http.server 8765
```

Otwórz http://localhost:8765/. Service worker rejestruje się tylko na `http(s)`, więc nie testuj PWA z `file://`.

## Zasady

- Trzymaj wszystko w `index.html`, chyba że biblioteka zewnętrzna jest nieunikniona; dołącz ją do repo i wpisz do `THIRD_PARTY_NOTICES.md` (tylko licencje zgodne z MIT/BSD/Apache).
- Bez etapu budowania, frameworków, analityki i zapytań sieciowych w trakcie działania.
- **Zmieniając dowolny plik z cache, zwiększ `CACHE` w `sw.js`** — inaczej zainstalowane aplikacje zostaną na starej wersji.
- Interfejs jest dwujęzyczny. Teksty źródłowe w `index.html` są po polsku; słownik `EN` (polski → angielski, na początku skryptu) jest stosowany w locie, gdy wybrany jest angielski. Dodając lub zmieniając widoczny napis, dopisz lub zaktualizuj jego wpis i sprawdź oba języki (`?lang=en`, `?lang=pl`).
- Ikony to wbudowane symbole SVG (sprite `#i-…` na początku `<body>`); bez emoji i czcionek ikon.
- Nie kopiuj kodu, grafik ani znaków towarowych z Final Cut Pro, OpenShot ani innych edytorów.

## Przed pull requestem

Uruchom `node scripts/test-projects.mjs` (wymaga Node 22+ i Chrome; sprawdza, że projekty nie giną przy dwóch kartach, ukrywaniu, otwieraniu i usuwaniu).

Sprawdź przynajmniej w Chrome:

1. Zaimportuj wideo, obraz i plik audio; potnij, przytnij, przesuń, dodaj przejście i klatkę kluczową.
2. Odśwież stronę — projekt musi wrócić (autozapis).
3. Wyeksportuj MP4; odtwórz wynik i sprawdź obraz oraz dźwięk.
4. Zapisz plik `.cutline` z mediami i bez, otwórz go ponownie.
5. Zwęź okno do szerokości telefonu (≈ 375 px) i sprawdź układ.

Błędy i pomysły zgłaszaj przez szablony zgłoszeń. Jeden pull request — jedna zmiana.

## Licencja

Wnosząc zmiany, zgadzasz się na licencjonowanie ich na warunkach [MIT](LICENSE).
