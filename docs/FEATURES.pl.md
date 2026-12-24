# Wszystkie funkcje Cutline

[🇬🇧 English](FEATURES.md) · 🇵🇱 Polski

Część projektu [Cutline](../README.pl.md).

## Montaż

- Magnetyczna ścieżka główna i trzy połączone ścieżki wideo nad nią
- Trzy ścieżki audio (A1–A3) z wyciszaniem, solo i głośnością każdej z nich
- Narzędzia: wybór, przycinanie (krawędzie i slip), ostrze, zakres, lupa, rączka
- Edycje: połącz, wstaw, dołącz, nadpisz, podziel (wszystkie ścieżki: `Shift+B`), duplikuj, usuń, usuń zakres
- Rozdzielanie dźwięku klipu wideo na osobną ścieżkę audio
- Przyciąganie, markery, dopasowanie widoku, cofanie i ponawianie
- Skimming: najedź na oś, żeby zobaczyć obraz w tym miejscu bez ruszania głowicy; najedź na miniatury w bibliotece, żeby przejrzeć klipy
- Klatki podglądu wewnątrz klipów, fale dźwięku i opcje wyglądu klipów
- Przejścia na cięciu: przenikanie, zanik przez czerń, wycieranie, przesunięcie, powiększenie

## Biblioteka i podgląd

- Biblioteka jako siatka lub lista, z wyszukiwarką, ocenami „ulubione” i „odrzucone” oraz filtrem
- Powiększenie podglądu (Dopasuj, 50%, 100%), strefy bezpieczne i stereofoniczne mierniki dźwięku
- Inspektor z zakładkami Wideo, Dźwięk i Info; panele można ukryć z paska narzędzi

## Właściwości klipu

- Krycie, skala, pozycja, obrót, prędkość, głośność, narastanie i wygaszanie oraz przycisk, który wypełnia kadr
- Obraz: jasność, kontrast, nasycenie, odcień, rozmycie, czerń i biel, sepia
- Klatki kluczowe z płynną lub liniową interpolacją, Ken Burns jednym kliknięciem
- Najazd na klipie: `P` powiększa do 115% od głowicy, `Shift+P` wraca do 100%
- Tytuły i klipy generowane: jednolity kolor, gradient, wzorzec testowy

## Napisy

- Dodawanie w miejscu głowicy albo wklejanie tekstu, który rozkłada się w czasie według długości linii
- Import i eksport plików `.srt`
- Edycja czasów, rozmiaru, pozycji i tła
- Wypalanie w obrazie przy eksporcie (opcjonalne)

Napisy nie przesuwają się razem z klipami.

## Plan

- Plan filmu z sekcjami: docelowy czas, tekst do powiedzenia i notatka na gag, efekt lub montaż
- Lista ujęć do odhaczania i wbudowany szablon 5-minutowej recenzji produktu
- Nazwane znaczniki rozdziałów na linijce, także tworzone z planu
- Tekst rozdziałów na YouTube ze sprawdzeniem jego zasad (co najmniej 3 rozdziały, każdy co najmniej 10 s)

## Zakładka Montaż

- **Usuń ciszę.** Pokazuje, ile znalazło pauz i ile czasu zyskasz, wycina je razem z powiązanym dźwiękiem i zamyka luki. Ustawiasz próg, najkrótszą pauzę i margines.
- **Rampa tempa.** Przyspiesza klip lub zakres od 2 do 8 razy, z łagodnym początkiem i końcem, i może wyciszyć dźwięk.
- **Efekty dźwiękowe.** 8 efektów tworzonych w programie: whoosh, ding, werbel, uderzenie, pop, buzzer, smutna tuba, fanfara.
- **Muzyka w tle.** 7 utworów generowanych w programie: lofi, deszczowe lofi, jazz, pop, ambient, funk i 8-bit. Utwór zapętla się bez szwu do końca filmu, z regulowaną głośnością i automatycznym wejściem oraz wyjściem.
- **Auto-ściszanie.** Znajduje mowę w klipach i ścisza pod nią muzykę. Działa też z Twoją muzyką. Po zmianach w montażu uruchom je ponownie.

## Projekty i eksport

- Autozapis w przeglądarce (IndexedDB) razem z mediami oraz lista projektów
- Projekt otwarty w dwóch kartach nie traci pracy: jeśli zmiany są w obu, druga trafia do kopii
- Zapis i otwieranie jednego pliku `.cutline`, z mediami lub bez ([format pliku](FILE_FORMAT.pl.md)); brakujące media są dopasowywane po nazwie pliku
- Eksport MP4 (H.264 i AAC) koderem WebCodecs: dokładny co do klatki, a karta nie musi być na wierzchu. W teście w Chrome 200 s materiału 1080p zajęło 113 s
- W Chrome i Edge na komputerze film zapisuje się prosto na dysk, więc jego rozmiaru nie ogranicza pamięć
- Wolniejszy eksport MP4 lub WebM przez `MediaRecorder` (w czasie rzeczywistym) tam, gdzie nie ma WebCodecs
- Normalizacja głośności: −14 LUFS (YouTube), −16 LUFS albo −23 LUFS (telewizja), z pomiarem i limiterem szczytów
- Formaty projektu: 4K (30 i 60 kl./s), 1440p (30 kl./s), 1080p i 720p (30 i 60 kl./s), pionowy 1080×1920 i kwadrat 1080×1080 (30 kl./s)
- Trzy poziomy jakości, które skalują się z rozdzielczością, ok. 10, 20 i 33 Mb/s dla 1080p w 30 kl./s

## Ograniczenia pojedynczych funkcji

- Usuwanie ciszy nie przyjmuje plików powyżej 400 MB.
- Rampa tempa składa się z kroków, po 6 na każde przejście. Nie jest to ciągła zmiana prędkości.
- Generowana muzyka jest syntetyczna. Pierwsze wstawienie utworu trwa ok. 5–20 s.
- Podział klipu muzyki usuwa klatki kluczowe auto-ściszania w jego drugiej części.
- Normalizacja podnosi głośność najwyżej o 18 dB.

## Skróty klawiszowe

Na Macu zamiast `Ctrl` naciśnij `Cmd`.

| Klawisz | Działanie |
|---|---|
| `Spacja` / `K` | Odtwarzaj / pauza |
| `J` / `L` | Cofnij o 1 s / odtwarzaj (kolejne naciśnięcie przyspiesza) |
| `←` `→` | Jedna klatka (z `Shift`: jedna sekunda) |
| `↑` `↓` | Poprzedni / następny punkt cięcia |
| `Home` / `End` | Początek / koniec |
| `A` `T` `B` `R` `Z` `H` | Narzędzie: wybór / przycinanie / ostrze / zakres / lupa / rączka |
| `E` / `W` / `Q` / `D` | Dołącz / wstaw / połącz nad / nadpisz |
| `Ctrl+B` | Podziel w miejscu głowicy |
| `Shift+B` | Podziel wszystkie ścieżki |
| `Ctrl+T` | Dodaj przejście |
| `Ctrl+D` | Duplikuj |
| `Ctrl+A` | Zaznacz wszystkie klipy |
| `Ctrl+Shift+S` | Rozdziel dźwięk |
| `P` / `Shift+P` | Najazd do 115% / powrót do 100% |
| `Alt+1` … `Alt+8` | Wstaw efekt dźwiękowy |
| `Delete` | Usuń zaznaczenie |
| `Ctrl+Z` / `Ctrl+Shift+Z` | Cofnij / ponów |
| `M` | Marker |
| `N` | Przyciąganie wł./wył. |
| `S` | Skimming wł./wył. |
| `F` / `X` / `U` | Ulubione / odrzuć / usuń ocenę |
| `+` / `-` | Zoom osi czasu |
| `Shift+Z` | Dopasuj oś do okna |
| `Ctrl+S` | Zapisz projekt |
| `?` | Pokaż wszystkie skróty |
