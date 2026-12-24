# Changelog / Historia zmian

Format: [Keep a Changelog](https://keepachangelog.com/). Versioning: [SemVer](https://semver.org/) (0.x = unstable / niestabilne).

## [0.17.0] — 2026-12-24

### Added / Dodano
- EN: **Animated start screen**: the clapperboard claps, the clips land on the timeline and the playhead runs over them, with the NullPointer Studio logo below. It takes 0.9 s, appears once per tab, closes on a click or any key and is skipped when the system asks for reduced motion. The editor starts underneath it, so nothing waits for the animation. The studio logo is also at the bottom of the Projects window.
- PL: **Animowany ekran startowy**: klaps się zamyka, klipy układają się na osi, a głowica po nich przejeżdża; pod spodem jest logo NullPointer Studio. Trwa 0,9 s, pokazuje się raz na kartę, znika po kliknięciu lub naciśnięciu klawisza i nie pojawia się, gdy system prosi o ograniczenie ruchu. Edytor uruchamia się pod nim, więc nic nie czeka na animację. Logo studia jest też na dole okna Projekty.

### Fixed / Naprawiono
- EN: The number of media items no longer covers the Plan and Edit tabs of the library. It is now next to the search box and shows matches while you search, for example 3/11.
- PL: Liczba elementów w bibliotece nie zasłania już zakładek Plan i Montaż. Jest teraz obok wyszukiwarki, a podczas szukania pokazuje liczbę trafień, na przykład 3/11.

## [0.16.3] — 2026-12-24

### Fixed / Naprawiono
- EN: **The same project open in two tabs no longer loses work.** Hiding or closing an older tab used to overwrite the newer version saved in the other one. Now a tab without changes of its own saves nothing and loads the newer version when you return to it. If both tabs have changes, the second one goes to a copy with all its files.
- PL: **Ten sam projekt otwarty w dwóch kartach nie traci już pracy.** Ukrycie lub zamknięcie starszej karty nadpisywało nowszą wersję zapisaną w drugiej. Teraz karta bez własnych zmian niczego nie zapisuje, a po powrocie do niej wczytuje nowszą wersję. Jeśli zmiany są w obu kartach, druga trafia do kopii z kompletem plików.
- EN: Opening another project or a `.cutline` file no longer empties the previous one when the tab is hidden while it loads. The open project stays on screen until the new one is ready, and a damaged file leaves it untouched.
- PL: Otwieranie innego projektu lub pliku `.cutline` nie opróżnia już poprzedniego, gdy w trakcie wczytywania ukryjesz kartę. Otwarty projekt zostaje na ekranie, dopóki nowy nie jest gotowy, a uszkodzony plik go nie narusza.
- EN: Deleting the open project no longer brings it back without its files.
- PL: Usunięcie otwartego projektu nie przywraca go już bez plików.
- EN: When a save fails (for example no space left), Cutline asks before closing the project instead of dropping the changes, and `Ctrl+S` no longer reports success.
- PL: Gdy zapis się nie uda (np. zabraknie miejsca), Cutline pyta przed zamknięciem projektu, zamiast porzucić zmiany, a `Ctrl+S` nie zgłasza już powodzenia.

## [0.16.2] — 2026-12-24

### Fixed / Naprawiono
- EN: Offline mode no longer disappears after opening Phonk Drift Studio, which shares the pi0trdotsys.github.io address, and Cutline no longer deletes that app's offline files. Each app now cleans up only its own old caches.
- PL: Tryb offline nie znika już po otwarciu Phonk Drift Studio, które działa pod tym samym adresem pi0trdotsys.github.io, a Cutline nie usuwa plików offline tamtej aplikacji. Każda aplikacja sprząta teraz tylko własne stare pamięci podręczne.

## [0.16.1] — 2026-12-20

### Changed / Zmieniono
- EN: Plan template: the promo section now follows the real COBBO "Video review" rules (cashback paid after verification, not instantly; purchase in the organiser's shop; sponsorship disclosure), plus a new **requirements checklist** section (title, length, horizontal, required description text, public until 31.12.2026, submission e-mail). Sections with 0 s target are skipped by "Markers from plan".
- PL: Szablon planu: sekcja o akcji zgodna z prawdziwym regulaminem COBBO „Wideo opinia” (cashback po weryfikacji, a nie od ręki; zakup w sklepie organizatora; informacja o współpracy), plus nowa sekcja **lista kontrolna wymogów** (tytuł, długość, orientacja pozioma, wymagany tekst w opisie, publiczny do 31.12.2026, adres zgłoszenia). Sekcje z czasem 0 s są pomijane przez „Znaczniki wg planu”.

## [0.16.0] — 2026-12-20

### Added / Dodano
- EN: **Background music library** in the Edit tab: 7 original tracks (lofi, rainy lofi, sarcastic jazz, sunny pop, ambient, funk, 8-bit) **generated inside the app** - no audio files, no copyright claims. Preview, insert on an audio lane, seamless loop to the end of the film, level slider, automatic fades.
- PL: **Biblioteka muzyki w tle** w zakładce Montaż: 7 autorskich kawałków (lofi, deszczowe lofi, sarkastyczny jazz, pogodny pop, ambient, funk, 8-bit) **generowanych w programie** - bez plików audio i bez roszczeń z tytułu praw autorskich. Odsłuch, wstawianie na ścieżkę audio, bezszwowa pętla do końca filmu, regulacja głośności, automatyczne wejście/wyjście.
- EN: **Auto-duck under speech**: detects speech in the clips (not music or effects) and writes volume keyframes on music clips: dip while talking, return in pauses. Adjustable music level, reduction (dB), sensitivity, release and gap bridging; live count of detected segments. Works with your own music (select the audio clip). Undoable; re-run after editing.
- PL: **Auto-ściszanie pod mową**: wykrywa mowę w klipach (poza muzyką i efektami) i zapisuje klatki kluczowe głośności klipów muzyki: ściszenie podczas mówienia, powrót w pauzach. Regulowany poziom muzyki, ściszenie (dB), czułość, powrót i łączenie krótkich przerw; na żywo liczba wykrytych fragmentów. Działa z własną muzyką (zaznacz klip audio). Z cofaniem; po zmianach montażu uruchom ponownie.

### Known limits / Znane ograniczenia
- EN: generated tracks are synthetic (lofi-style, not studio recordings); the first insert of a track takes ~5-20 s to render. Splitting a music clip drops the ducking keyframes of the second part - re-run auto-duck.
- PL: generowane kawałki są syntetyczne (w stylu lofi, nie nagrania studyjne); pierwsze wstawienie kawałka trwa ok. 5-20 s (renderowanie). Podział klipu muzyki usuwa klatki ściszania drugiej części - uruchom auto-ściszanie ponownie.

## [0.15.0] — 2026-12-20

### Added / Dodano
- EN: **Edit tab** with quick-editing tools. **Remove silence**: analyses the audio of the selected clips, shows the number of pauses and time saved for adjustable level / minimum pause / padding, cuts the pauses (with linked audio kept in sync) and closes the gaps. **Speed ramp**: smooth speed-up of a clip or range (2-8x, adjustable ramp, optional audio mute) built from stepped segments. **Sound effects**: 8 effects synthesised in the app (whoosh, ding, drum roll, impact, pop, buzzer, sad trombone, fanfare) with preview, insert at the playhead and `Alt+1..8` shortcuts. All undoable.
- PL: Zakładka **Montaż** z narzędziami szybkiego montażu. **Usuń ciszę**: analizuje dźwięk zaznaczonych klipów, pokazuje liczbę pauz i zaoszczędzony czas dla regulowanego progu / minimalnej pauzy / marginesu, wycina pauzy (powiązany dźwięk pozostaje zsynchronizowany) i zamyka luki. **Rampa tempa**: płynne przyspieszenie klipu lub zakresu (2-8x, regulowana rampa, opcjonalne wyciszenie) złożone z kroków. **Efekty dźwiękowe**: 8 efektów syntezowanych w programie (whoosh, ding, werbel, uderzenie, pop, buzzer, smutna tuba, fanfara) z odsłuchem, wstawianiem w miejscu głowicy i skrótami `Alt+1..8`. Wszystko z cofaniem.

### Known limits / Znane ograniczenia
- EN: silence removal works on the audio of the clip's own media (decoded in memory, files over 400 MB are refused); the speed ramp is stepped (6 steps per ramp), not a true continuous time remap.
- PL: usuwanie ciszy działa na dźwięku mediów klipu (dekodowanym w pamięci, pliki powyżej 400 MB są odrzucane); rampa tempa jest schodkowa (6 kroków na rampę), a nie ciągłym przemapowaniem czasu.

## [0.14.0] — 2026-12-20

### Added / Dodano
- EN: **Punch-in** on a clip with one key: `P` zooms to 115% over 0.12 s from the playhead (keyframed), `Shift+P` returns to 100%. Undoable.
- PL: **Najazd** na klipie jednym klawiszem: `P` powiększa do 115% w 0,12 s od głowicy (klatki kluczowe), `Shift+P` wraca do 100%. Działa z cofaniem.
- EN: Plan tab: each section has a **gag / effect / editing** field; the 5-minute review template includes sarcastic/absurd suggestions to adapt.
- PL: Zakładka Plan: każda sekcja ma pole **gag / efekt / montaż**; szablon 5-minutowej recenzji zawiera sarkastyczne/absurdalne propozycje do dopasowania.

## [0.13.0] — 2026-12-20

### Added / Dodano
- EN: **Plan tab**: a film plan with sections (target length, script text) and a shot checklist, saved in the project and `.cutline` files. Built-in template for a 5-minute product review. **Named chapter markers** shown on the ruler, "Markers from plan", and **YouTube chapters** text (with checks for the 3-chapter / 10 s rules).
- PL: Zakładka **Plan**: plan filmu z sekcjami (czas docelowy, tekst do mówienia) i listą ujęć do odhaczenia; zapisuje się w projekcie i plikach `.cutline`. Wbudowany szablon 5-minutowej recenzji produktu. **Nazwane znaczniki rozdziałów** na linijce, „Znaczniki wg planu” oraz tekst **rozdziałów YouTube** (z kontrolą reguły 3 rozdziałów / 10 s).

## [0.12.0] — 2026-12-17

### Changed / Zmieniono
- EN: **Streaming MP4 export.** In browsers with the File System Access API (Chrome/Edge desktop) the export asks for a file and writes the MP4 straight to disk, so the file size is no longer limited by memory. Audio is now mixed, normalized and encoded in 30 s chunks interleaved with the video (two passes when loudness normalization is on), so audio memory no longer grows with project length. Other browsers and sandboxed pages fall back to the in-memory export (same chunked audio, bit-identical output audio in tests).
- PL: **Eksport MP4 strumieniowy.** W przeglądarkach z File System Access API (Chrome/Edge na komputerze) eksport pyta o plik i zapisuje MP4 prosto na dysk, więc rozmiar pliku nie jest ograniczony pamięcią. Dźwięk jest miksowany, normalizowany i kodowany kawałkami po 30 s, przeplatanymi z obrazem (dwa przebiegi przy normalizacji głośności), więc pamięć na dźwięk nie rośnie z długością projektu. Pozostałe przeglądarki i strony w piaskownicy używają eksportu w pamięci (ten sam dźwięk kawałkami, w testach identyczny co do bitu).

### Known limits / Znane ograniczenia
- EN: each source file's audio is still decoded whole while it is in use (a very long single source recording needs memory for its decoded audio).
- PL: dźwięk każdego pliku źródłowego jest nadal dekodowany w całości na czas jego użycia (bardzo długie pojedyncze nagranie wymaga pamięci na swój zdekodowany dźwięk).

## [0.11.0] — 2026-12-16

### Added / Dodano
- EN: **4K export**: new project formats 4K UHD at 30 and 60 fps and 1440p at 30 fps (pick in the viewer header); H.264 level chosen automatically. Tested: 3840x2160 at 30 and 60 fps exports with correct size and frame count. Needs a browser whose hardware or software H.264 encoder supports 4K; otherwise the export falls back to the slower WebM path.
- PL: **Eksport 4K**: nowe formaty projektu 4K UHD w 30 i 60 kl./s oraz 1440p w 30 kl./s (wybór w nagłówku podglądu); poziom H.264 dobierany automatycznie. Przetestowano: 3840x2160 w 30 i 60 kl./s eksportuje się z poprawnym rozmiarem i liczbą klatek. Wymaga przeglądarki, której enkoder H.264 obsługuje 4K; w przeciwnym razie eksport przechodzi na wolniejszą ścieżkę WebM.

## [0.10.0] — 2026-12-16

### Added / Dodano
- EN: **Captions** tab in the left panel: add at the playhead, paste text (timing spread by line length), import/export `.srt`, edit timing, size/position/background. Captions are burned into the picture on export (optional), saved in the project and `.cutline` files, and undoable.
- PL: Zakładka **Napisy**: dodawanie w miejscu głowicy, wklejanie tekstu (czas rozłożony wg długości linii), import/eksport `.srt`, edycja czasów, rozmiar/pozycja/tło. Napisy są wypalane w obrazie przy eksporcie (opcjonalnie), zapisują się w projekcie i plikach `.cutline` oraz działają z cofaniem.
- EN: **Loudness normalization** on MP4 export (ITU-R BS.1770 / EBU R128): YouTube −14 LUFS, −16 LUFS, TV −23 LUFS, with a true measuring button and a peak limiter. Verified externally with ffmpeg (−16.0 LUFS target gave −16.0 LUFS). Gain is limited to +18 dB.
- PL: **Normalizacja głośności** przy eksporcie MP4 (ITU-R BS.1770 / EBU R128): YouTube −14 LUFS, −16 LUFS, TV −23 LUFS, z przyciskiem pomiaru i limiterem szczytów. Sprawdzone zewnętrznie ffmpegiem (cel −16 LUFS dał −16,0 LUFS). Wzmocnienie ograniczone do +18 dB.

## [0.9.0] — 2026-12-16

### Changed / Zmieniono
- EN: MP4 export decodes the source video sequentially (mp4box.js + WebCodecs `VideoDecoder`) instead of seeking for every frame. In a test, 200 s of 1080p footage exported in 113 s (previously over an hour). Other formats (WebM, unsupported codecs) fall back to the slower seek path automatically. Rotated phone footage is handled.
- PL: Eksport MP4 dekoduje film źródłowy po kolei (mp4box.js + WebCodecs `VideoDecoder`) zamiast przeskakiwać po każdej klatce. W teście 200 s materiału 1080p wyeksportowało się w 113 s (wcześniej ponad godzina). Inne formaty (WebM, nieobsługiwane kodeki) przełączają się same na wolniejszą ścieżkę. Obsługiwane są obrócone nagrania z telefonów.

### Fixed / Naprawiono
- EN: Export no longer repeats the wrong source frame on every third output frame (both the fast and the fallback path are now frame-exact in tests).
- PL: Eksport nie powtarza już błędnej klatki źródła co trzecią klatkę wyjściową (obie ścieżki są w testach dokładne co do klatki).

## [0.8.0] — 2026-12-16

### Added / Dodano
- EN: Project format: 1080p / 720p at 30 or 60 fps, vertical 1080x1920 (9:16) and square 1080x1080; stored in the project and `.cutline` file. New projects default to 1080p/30. Export uses the project format, with bitrate scaled to resolution.
- PL: Format projektu: 1080p / 720p przy 30 lub 60 kl./s, pionowy 1080x1920 (9:16) i kwadrat 1080x1080; zapisywany w projekcie i pliku `.cutline`. Nowe projekty domyślnie 1080p/30. Eksport używa formatu projektu, a bitrate skaluje się z rozdzielczością.
- EN/PL: "Fill frame" button in the inspector; export progress shows an estimated time left.

### Fixed / Naprawiono
- EN: Importing several files at once (file picker or drag and drop) imported only the first one.
- PL: Import kilku plików naraz (okno wyboru lub przeciągnięcie) wczytywał tylko pierwszy.

## [0.7.0] — 2026-12-12

### Added / Dodano
- EN: Tool menu with trim (edge trim and slip), blade, range (delete a section), zoom and hand tools; **overwrite** edit (`D`); blade-all (`Shift+B`); zoom to fit (`Shift+Z`).
- PL: Menu narzędzi: przycinanie (krawędzie i slip), ostrze, zakres (usuwanie fragmentu), lupa i rączka; edycja **nadpisz** (`D`); ostrze na wszystkich ścieżkach (`Shift+B`); dopasowanie zoomu (`Shift+Z`).
- EN: Real skimming on the timeline and over library thumbnails; filmstrip frames inside clips; clip-appearance menu.
- PL: Prawdziwy skimming na osi i na miniaturach biblioteki; klatki podglądu wewnątrz klipów; menu wyglądu klipów.
- EN: Library search, list view, favorite/reject ratings and filter (ratings are saved with the project).
- PL: Wyszukiwarka w bibliotece, widok listy, oceny ulubione/odrzucone i filtr (oceny zapisują się w projekcie).
- EN: Viewer zoom, safe zones, stereo audio meters; inspector tabs (Video / Audio / Info); panel toggles; keyboard-shortcut sheet (`?`).
- PL: Powiększenie podglądu, strefy bezpieczne, stereofoniczne mierniki dźwięku; zakładki inspektora (Wideo / Dźwięk / Info); przełączniki paneli; ściągawka skrótów (`?`).

### Changed / Zmieniono
- EN: Interface restyled toward a professional NLE look: neutral grey chrome, icon toolbars, white playhead, colour-coded clips (video blue, titles/generators purple, audio green).
- PL: Interfejs przebudowany w kierunku profesjonalnego NLE: neutralna szarość, paski ikon, biała głowica, kolory klipów (wideo niebieskie, tytuły/generatory fioletowe, audio zielone).
- EN: New app icon.
- PL: Nowa ikona aplikacji.

## [0.6.0] — 2026-12-11

### Added / Dodano
- EN: Interface language switch (PL / EN) in the top bar; defaults to the browser language, remembered between visits; `?lang=en|pl` overrides it.
- PL: Przełącznik języka interfejsu (PL / EN) na górnym pasku; domyślnie wg języka przeglądarki, zapamiętywany; `?lang=en|pl` wymusza język.

## [0.5.0] — 2026-12-11

### Added / Dodano
- EN: MP4 export (H.264 + AAC) via WebCodecs and mp4-muxer: frame-accurate, faster than real time, quality presets 6/12/20 Mb/s. Falls back to `MediaRecorder` (MP4/WebM) when unavailable.
- PL: Eksport MP4 (H.264 + AAC) przez WebCodecs i mp4-muxer: dokładny co do klatki, szybszy niż czas rzeczywisty, jakość 6/12/20 Mb/s. Zapas: `MediaRecorder` (MP4/WebM), gdy WebCodecs niedostępny.
- EN: Save and open projects as a single `.cutline` file, with or without embedded media; missing media re-linked by name.
- PL: Zapis i otwieranie projektu jako pojedynczy plik `.cutline`, z mediami lub bez; brakujące media łączone po nazwie.
- EN/PL: Bilingual documentation, file-format spec, contribution guide, issue and PR templates.

### Changed / Zmieniono
- EN: Redesigned interface — neutral graphite palette, flat controls, SVG icons instead of emoji, quieter clip colours, thinner sliders, clearer panel hierarchy.
- PL: Przeprojektowany interfejs — neutralna grafitowa paleta, płaskie kontrolki, ikony SVG zamiast emoji, spokojniejsze kolory klipów, cieńsze suwaki, czytelniejsza hierarchia paneli.

### Fixed / Naprawiono
- EN: Real-time fallback export produced empty files when no audio samples flowed.
- PL: Zapasowy eksport w czasie rzeczywistym tworzył puste pliki, gdy nie płynęły próbki dźwięku.

## [0.4.0]
- EN: Keyframes and three separate audio lanes (A1–A3), detach audio.
- PL: Klatki kluczowe i trzy osobne ścieżki audio (A1–A3), rozdzielanie dźwięku.

## [0.3.0]
- EN: Transitions, local projects (IndexedDB), effects, markers, waveforms, mobile layout.
- PL: Przejścia, projekty lokalne (IndexedDB), efekty, markery, fale dźwięku, układ mobilny.

## [0.2.0]
- EN: Installable offline PWA (manifest, service worker, icons).
- PL: Instalowalna PWA offline (manifest, service worker, ikony).

## [0.1.0]
- EN: Initial magnetic-timeline editor.
- PL: Pierwsza wersja edytora z magnetyczną osią czasu.
