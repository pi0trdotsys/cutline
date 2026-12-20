# Cutline

[English](README.md) · **Polski**

Nieliniowy edytor wideo działający w całości w przeglądarce. Bez wysyłania plików, bez konta i bez serwera: Twoje materiały zostają na Twoim urządzeniu. Instaluje się jako PWA i działa offline, na komputerze i na telefonie.

**Aplikacja online:** https://pi0trdotsys.github.io/cutline/

![Interfejs Cutline](docs/screenshot.png)

> Cutline to niezależny projekt inspirowany workflow edytorów z magnetyczną osią czasu (Final Cut Pro) i klasycznych edytorów wielościeżkowych (OpenShot). Nie zawiera kodu żadnego z nich i nie jest z nimi powiązany. To sprawny, mały edytor, a nie zamiennik pełnego programu desktopowego — zobacz [Ograniczenia](#ograniczenia).

## Funkcje

**Montaż**
- Magnetyczna ścieżka główna oraz trzy ścieżki wideo „połączone” nad nią
- Trzy osobne ścieżki audio (A1–A3) z wyciszaniem, solo i głośnością ścieżki
- Narzędzia (menu narzędzi, `A` `T` `B` `R` `Z` `H`): wybór, przycinanie (krawędź + slip), ostrze, zakres, lupa, rączka
- Edycje: połącz, wstaw, dołącz, **nadpisz**, podziel (wszystkie ścieżki: `Shift+B`), duplikuj, usuń, usuń zakres
- Rozdzielanie dźwięku z klipu wideo na osobną ścieżkę audio
- Przyciąganie, markery, zoom do dopasowania, cofnij/ponów
- **Skimming**: najedź na oś, by zobaczyć podgląd pod kursorem bez ruszania głowicy; najedź na miniatury w bibliotece, by przewijać klipy
- Klatki podglądu wewnątrz klipów, fale dźwiękowe, opcje wyglądu klipów
- Przejścia na cięciu: przenikanie, zanik przez czerń, wycieranie, przesunięcie, powiększenie

**Biblioteka i podgląd**
- Biblioteka z widokiem miniatur/listy, wyszukiwarką, ocenami **ulubione / odrzucone** (`F` `X` `U`) i filtrem
- Powiększenie podglądu (Dopasuj / 50% / 100%), strefy bezpieczne, stereofoniczne mierniki poziomu dźwięku
- Inspektor z zakładkami Wideo / Dźwięk / Info; panele można ukrywać z paska narzędzi

**Właściwości klipu**
- Krycie, skala, pozycja, obrót, prędkość, głośność, wejście/wyjście (fade)
- Obraz: jasność, kontrast, nasycenie, odcień, rozmycie, skala szarości, sepia
- Klatki kluczowe właściwości animowalnych, interpolacja płynna lub liniowa, Ken Burns jednym kliknięciem
- Tytuły i klipy generowane (kolor, gradient, wzorzec testowy)

**Projekty i eksport**
- Autozapis w przeglądarce (IndexedDB) razem z mediami; lista projektów
- Zapis i otwieranie pojedynczego pliku `.cutline`, z mediami lub bez ([format](docs/FILE_FORMAT.pl.md)); brakujące media łączone ponownie po nazwie pliku
- **Eksport MP4 (H.264 + AAC)** koderem WebCodecs: dokładny co do klatki, szybszy niż czas rzeczywisty, nie wymaga aktywnej karty
- Zapas: MP4/WebM przez `MediaRecorder` (w czasie rzeczywistym), gdy WebCodecs jest niedostępne
- Formaty projektu: 1080p / 720p przy 30 lub 60 kl./s, pionowy 9:16 i kwadrat; jakość skaluje się z rozdzielczością (ok. 8 / 16 / 28 Mb/s przy 1080p30)

**Platforma**
- Instalowalna PWA, działa offline po pierwszym wczytaniu
- Układ przyjazny dotykowi dla telefonów i tabletów
- Interfejs po polsku i angielsku (przełącznik PL/EN na górnym pasku; domyślnie wg języka przeglądarki)
- Jeden plik HTML, bez budowania, bez śledzenia

## Jak używać

1. Otwórz aplikację online lub udostępnij ten folder przez HTTPS/localhost.
2. **Importuj media** (lub przeciągnij pliki). Kliknij `+` na kafelku, aby dołączyć klip, albo przeciągnij go na oś.
3. Zmontuj film, następnie **Eksportuj** → wybierz MP4 i jakość.
4. Instalacja: Chrome/Edge — przycisk *Zainstaluj*; iPhone — Udostępnij → Do ekranu początkowego.

### Skróty klawiszowe

| Klawisz | Działanie |
|---|---|
| `Spacja` / `K` | Odtwarzaj / pauza |
| `J` / `L` | Cofnij o 1 s / odtwarzaj (kolejne naciśnięcie przyspiesza) |
| `←` `→` | Jedna klatka (z `Shift`: jedna sekunda) |
| `↑` `↓` | Poprzedni / następny punkt cięcia |
| `Home` / `End` | Początek / koniec |
| `A` `T` `B` `R` `Z` `H` | Narzędzie: wybór / przycinanie / ostrze / zakres / lupa / rączka |
| `E` / `W` / `Q` / `D` | Dołącz / wstaw / połącz nad / nadpisz |
| `Shift+B` | Podziel wszystkie ścieżki |
| `S` | Skimming wł./wył. |
| `F` / `X` / `U` | Ulubione / odrzuć / usuń ocenę |
| `Shift+Z` | Dopasuj oś do okna |
| `?` | Pokaż wszystkie skróty |
| `Ctrl+B` | Podziel w miejscu głowicy |
| `Ctrl+T` | Dodaj przejście |
| `Ctrl+D` | Duplikuj |
| `Ctrl+Shift+S` | Rozdziel dźwięk |
| `M` | Marker |
| `N` | Przyciąganie wł./wył. |
| `Delete` | Usuń zaznaczenie |
| `Ctrl+Z` / `Ctrl+Shift+Z` | Cofnij / ponów |
| `Ctrl+S` | Zapisz projekt |
| `+` / `-` | Zoom osi czasu |

## Obsługa przeglądarek

| Funkcja | Chrome / Edge 94+ | Safari 16.4+ | Firefox |
|---|---|---|---|
| Montaż, projekty, PWA | tak | tak | tak (instalacja PWA na desktopie tylko przez rozszerzenia) |
| Szybki eksport MP4 (WebCodecs H.264 + AAC) | tak | częściowo (zależnie od wersji) | nie (tryb zapasowy) |
| Zapasowy eksport w czasie rzeczywistym | MP4 / WebM | MP4 | WebM |

Poprawność eksportu sprawdzono w Chrome. Pozostałe przeglądarki traktuj jako „najlepsze starania” i zgłaszaj problemy.

## Ograniczenia

- Stały format projektu: 1280×720, 30 kl./s.
- Brak kół i krzywych kolorów, stabilizacji, kluczowania (green screen), masek, efektów audio i multicam.
- Dźwięk z wideo jest dekodowany w pamięci (fale i eksport); bardzo długie lub duże źródła ogranicza pamięć urządzenia.
- Koder H.264 pochodzi z przeglądarki/systemu; dostępność i jakość bywają różne.
- Podgląd odtwarza w czasie rzeczywistym i zależy od szybkości urządzenia; eksport od niej nie zależy.

## Rozwój

Projekt nie ma etapu budowania.

```bash
git clone https://github.com/pi0trdotsys/cutline.git
cd cutline
python -m http.server 8765      # lub dowolny serwer statyczny
# otwórz http://localhost:8765/
```

Pliki: `index.html` (cała aplikacja), `sw.js` (service worker; zwiększaj `CACHE` przy każdym wydaniu), `manifest.webmanifest`, ikony, `mp4-muxer.js` (dołączony, MIT).

Zobacz [CONTRIBUTING.pl.md](CONTRIBUTING.pl.md) oraz [historię zmian](CHANGELOG.md).

## Prywatność

Wszystko działa lokalnie. Media i projekty są zapisywane wyłącznie w Twojej przeglądarce (IndexedDB) lub w plikach, które sam zapiszesz. Aplikacja nie wysyła żadnych zapytań sieciowych poza wczytaniem własnych plików.

## Licencja

[MIT](LICENSE). Komponenty firm trzecich: [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
