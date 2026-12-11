# Changelog / Historia zmian

Format: [Keep a Changelog](https://keepachangelog.com/). Versioning: [SemVer](https://semver.org/) (0.x = unstable / niestabilne).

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
