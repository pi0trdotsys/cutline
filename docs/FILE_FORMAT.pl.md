# Format pliku projektu `.cutline`

[English](FILE_FORMAT.md)

Plik `.cutline` to pojedynczy kontener binarny z opisem projektu i, opcjonalnie, użytymi mediami.

```
offset  rozmiar  zawartość
0       8        sygnatura: ASCII "CUTLINE1"
8       4        długość nagłówka N, 32-bitowa liczba bez znaku, little-endian
12      N        nagłówek: JSON w UTF-8
12+N    …        dane mediów, jedne po drugich (może być puste)
```

## Nagłówek (JSON)

| Pole | Typ | Znaczenie |
|---|---|---|
| `fmt` | string | zawsze `"cutline"` |
| `v` | number | wersja formatu, obecnie `1` |
| `name` | string | nazwa projektu |
| `clips` | array | klipy na osi czasu (niżej) |
| `markers` | array | markery |
| `tracks` | object | wyciszenie / solo / głośność ścieżek |
| `pps` | number | zoom osi (piksele na sekundę) |
| `media` | array | wpisy biblioteki mediów |

### `media[]`

`id`, `name`, `type` (`video` \| `audio` \| `image` \| `gen`), `kind`, `duration` (s), `w`, `h`, `thumb` (data URL), `peaks` (fala dźwięku) oraz — tylko przy osadzonych mediach — `mime`, `off`, `size`.

Dane wpisu to zakres bajtów `[12 + N + off, 12 + N + off + size)`. Wpisy bez `size` zapisano bez mediów; przy otwarciu są oznaczane jako *brakujące* i łączone ponownie po zaimportowaniu pliku o tej samej nazwie i typie. Media generowane (`gen`) nie mają danych.

### `clips[]`

Pola m.in.: `id`, `mediaId`, `lane` (`0` główna, `1…3` połączone wideo, `-1…-3` audio), `order`, `start`, `in`, `len` (sekundy), `speed`, `opacity`, `volume`, `scale`, `x`, `y`, `rot`, właściwości obrazu, `fadeIn`, `fadeOut`, `trans` (`{type, dur}`), `kf` (klatki kluczowe: `{właściwość: [{t, v}]}`), `ease`, `ao` (sama ścieżka audio wideo) oraz `par`/`po` (powiązanie rozdzielonego dźwięku z klipem nadrzędnym).

## Zgodność

- Nieznane pola nagłówka należy ignorować.
- Czytnik musi odrzucić plik z niezgodną sygnaturą lub `fmt`.
- Zmiany niezgodne wstecz zwiększą `v` i końcówkę sygnatury.
- Do wersji 1.0 format jest **niestabilny**; nazwy pól mogą się zmieniać między wersjami minor.

Implementacja referencyjna: `exportProjectFile` i `openProjectFile` w `index.html`.
