# Changelog / Historia zmian

Format: [Keep a Changelog](https://keepachangelog.com/). Versioning: [SemVer](https://semver.org/) (0.x = unstable / niestabilne).

## [0.8.0] — 2026-12-16

### Added / Dodano
- EN: Project format: 1080p / 720p at 30 or 60 fps, vertical 1080x1920 (9:16) and square 1080x1080; stored in the project and `.cutline` file. New projects default to 1080p/30. Export uses the project format, with bitrate scaled to resolution.
- PL: Format projektu: 1080p / 720p przy 30 lub 60 kl./s, pionowy 1080x1920 (9:16) i kwadrat 1080x1080; zapisywany w projekcie i pliku `.cutline`. Nowe projekty domyślnie 1080p/30. Eksport używa formatu projektu, a bitrate skaluje się z rozdzielczością.
- EN/PL: "Fill frame" button in the inspector; export progress shows an estimated time left.

### Fixed / Naprawiono
- EN: Importing several files at once (file picker or drag and drop) imported only the first one.
- PL: Import kilku plików naraz (okno wyboru lub przeciągnięcie) wczytywał tylko pierwszy.

### Known limits / Znane ograniczenia
- EN: Export seeks the source video for every frame; on long-GOP 1080p footage this ran at about 3 fps in a test (10 min of video would take over an hour). Faster sequential decoding is planned.
- PL: Eksport przeskakuje po klatkach źródła; przy długich materiałach 1080p w teście dawało to ok. 3 kl./s (10 min filmu to ponad godzina). Szybsze dekodowanie sekwencyjne jest w planach.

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
