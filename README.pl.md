<div align="center">

<img src="icon-192.png" width="96" alt="">

# Cutline

**Edytor wideo w przeglądarce: bez konta, bez wysyłania plików, a Twoje filmy zostają na Twoim urządzeniu.**

[🇬🇧 English](README.md) · 🇵🇱 Polski

[![CI](https://github.com/pi0trdotsys/cutline/actions/workflows/ci.yml/badge.svg)](https://github.com/pi0trdotsys/cutline/actions/workflows/ci.yml)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
[![Licencja](https://img.shields.io/github/license/pi0trdotsys/cutline)](LICENSE)

[**Otwórz Cutline**](https://pi0trdotsys.github.io/cutline/) · [Wszystkie funkcje](docs/FEATURES.pl.md) · [Historia zmian](CHANGELOG.md) · [Zgłoś problem](https://github.com/pi0trdotsys/cutline/issues)

</div>

Otwierasz stronę, przeciągasz nagrania i tniesz film na osi czasu, która sama zamyka luki. Niczego nie pobierasz i nie ma żadnego serwera: wszystko dzieje się w przeglądarce. Cutline można też zainstalować jak aplikację i używać bez internetu, na komputerze i na telefonie.

To sprawny, mały edytor, a nie zamiennik pełnego programu na komputer. Czego nie potrafi, jest w sekcji [Status projektu](#status-projektu).

## Zrzuty ekranu

![Edytor Cutline: panel napisów, podgląd z tytułem i napisem, inspektor z klatkami kluczowymi oraz oś z wideo, lektorem i muzyką](docs/screenshot.pl.png)

*Przykładowy projekt: po lewej napisy, w środku podgląd, po prawej ustawienia klipu, na dole oś czasu.*

## Funkcje

- **Magnetyczna oś czasu.** Główna ścieżka sama zamyka luki. Nad nią są trzy połączone ścieżki wideo, a pod nią trzy ścieżki audio.
- **Dokładne cięcie.** Ostrze, przycinanie, zakres, nadpisywanie, przyciąganie, markery i cofanie.
- **Ruch i kolor.** Przejścia, klatki kluczowe, efekt Ken Burns jednym kliknięciem i korekcja koloru.
- **Napisy.** Dodajesz je w miejscu głowicy, wklejasz tekst albo wczytujesz plik `.srt`. Można je wypalić w obrazie.
- **Szybka praca z mową.** Cutline wycina ciszę, przyspiesza długie sceny i ścisza muzykę, gdy ktoś mówi.
- **Muzyka i efekty dźwiękowe.** 7 utworów i 8 efektów powstaje w samym programie, więc nie ma w nich cudzych nagrań.
- **Plan filmu.** Sekcje z docelowym czasem, lista ujęć do odhaczania i gotowy tekst rozdziałów na YouTube.
- **Eksport MP4 do 4K.** H.264 i AAC w 30 lub 60 kl./s, także w pionie i w kwadracie, z głośnością ustawioną pod YouTube lub telewizję.
- **Projekty zostają z Tobą.** Autozapis w przeglądarce i jeden plik `.cutline`, z mediami lub bez.
- **Telefon i dwa języki.** Układ wygodny w dotyku oraz interfejs po polsku i po angielsku.

Pełna lista ze skrótami klawiszowymi jest w [docs/FEATURES.pl.md](docs/FEATURES.pl.md). W programie skróty pokazuje klawisz `?`.

## Jak zacząć

1. Otwórz [Cutline](https://pi0trdotsys.github.io/cutline/).
2. Wybierz **Importuj media** albo przeciągnij pliki do okna. Naciśnij `+` na kafelku, by dodać klip na końcu filmu, albo przeciągnij go na oś.
3. Zmontuj film, a potem wybierz **Eksportuj** i jakość.

### Instalacja

- **Chrome i Edge:** przycisk **Zainstaluj** na górnym pasku.
- **iPhone i iPad:** Udostępnij → Do ekranu początkowego.

Po pierwszym wczytaniu aplikacja działa bez internetu.

### Własna kopia

Projektu nie trzeba budować. Wystarczy dowolny serwer statyczny:

```bash
git clone https://github.com/pi0trdotsys/cutline.git
cd cutline
python -m http.server 8765
```

Potem otwórz <http://localhost:8765/>. Instalacja i tryb offline działają tylko na `localhost` albo przez HTTPS.

## Obsługa przeglądarek

| Funkcja | Chrome / Edge 94+ | Safari 16.4+ | Firefox |
|---|---|---|---|
| Montaż, projekty, PWA | tak | tak | tak (instalacja PWA na komputerze tylko przez rozszerzenia) |
| Szybki eksport MP4 (WebCodecs, H.264 i AAC) | tak | częściowo, zależnie od wersji | nie, używa wolniejszego eksportu |
| Wolniejszy eksport w czasie rzeczywistym | MP4 / WebM | MP4 | WebM |

Wyeksportowane pliki sprawdzono w Chrome. W innych przeglądarkach może być różnie, więc zgłaszaj problemy.

## Prywatność

Wszystko działa lokalnie. Media i projekty są zapisywane tylko w Twojej przeglądarce (IndexedDB) albo w plikach, które zapiszesz. Aplikacja nie wysyła żadnych zapytań poza wczytaniem własnych plików i nie śledzi.

## Technologie

- HTML, CSS i JavaScript w jednym `index.html`, bez frameworków i bez budowania
- WebCodecs i MediaRecorder do eksportu, Web Audio do dźwięku, IndexedDB do projektów
- Service worker i manifest (PWA)
- [mp4-muxer](https://github.com/Vanilagy/mp4-muxer) i mp4box.js, dołączone do repozytorium

## Dla deweloperów

| Ścieżka | Co tam jest |
|---|---|
| `index.html` | cała aplikacja |
| `sw.js` | service worker; przy każdym wydaniu zwiększ w nim `CACHE` |
| `manifest.webmanifest`, `icon*` | dane instalacji i ikony |
| `mp4-muxer.js`, `mp4box.js` | biblioteki innych autorów |
| `scripts/` | testy |
| `docs/` | lista funkcji i [format pliku projektu](docs/FILE_FORMAT.pl.md) |

```bash
node scripts/check-pwa.mjs        # manifest, service worker i index.html
node scripts/test-projects.mjs    # zapis projektów, w prawdziwej przeglądarce
```

Drugi test wymaga Node.js 22 lub nowszego i Chrome. Zanim wyślesz zmianę, przeczytaj [CONTRIBUTING.pl.md](CONTRIBUTING.pl.md). Zgłaszanie luk bezpieczeństwa: [SECURITY.md](SECURITY.md).

## Status projektu

Projekt aktywny. Znane ograniczenia:

- Nie ma kół ani krzywych kolorów, stabilizacji, kluczowania (green screen), masek, filtrów audio i multicam.
- Dźwięk każdego używanego pliku jest dekodowany w pamięci, więc bardzo długie nagrania ogranicza pamięć urządzenia.
- Koder H.264 pochodzi z przeglądarki lub systemu. Jego dostępność i jakość bywają różne, a 4K wymaga kodera, który je obsługuje.
- Podgląd zależy od szybkości urządzenia. Wyeksportowany film nie.

## Licencja

[MIT](LICENSE). Komponenty innych autorów, mp4-muxer (MIT) i mp4box.js (BSD-3-Clause), opisuje [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

Cutline to niezależny projekt inspirowany edytorami z magnetyczną osią czasu (Final Cut Pro) i klasycznymi edytorami wielościeżkowymi (OpenShot). Nie zawiera kodu żadnego z nich i nie jest z nimi powiązany.
