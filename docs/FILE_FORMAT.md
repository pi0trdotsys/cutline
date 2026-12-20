# `.cutline` project file format

[Polski](FILE_FORMAT.pl.md)

A `.cutline` file is a single binary container holding the project description and, optionally, the media it uses.

```
offset  size   content
0       8      magic: ASCII "CUTLINE1"
8       4      header length N, unsigned 32-bit little-endian
12      N      header: UTF-8 JSON
12+N    …      media payloads, concatenated (may be empty)
```

## Header (JSON)

| Field | Type | Meaning |
|---|---|---|
| `fmt` | string | always `"cutline"` |
| `v` | number | format version, currently `1` |
| `name` | string | project name |
| `clips` | array | timeline clips (see below) |
| `markers` | array | markers |
| `tracks` | object | per-lane mute / solo / volume |
| `pps` | number | timeline zoom (pixels per second) |
| `media` | array | media library entries |

### `media[]`

`id`, `name`, `type` (`video` \| `audio` \| `image` \| `gen`), `kind`, `duration` (s), `w`, `h`, `thumb` (data URL), `peaks` (waveform), and — only when media is embedded — `mime`, `off`, `size`.

The payload of an entry is the byte range `[12 + N + off, 12 + N + off + size)`. Entries without `size` were saved without media; on open they are flagged *missing* and re-linked when you import a file with the same name and type. Generated media (`gen`) has no payload.

### `clips[]`

Fields include: `id`, `mediaId`, `lane` (`0` primary, `1…3` connected video, `-1…-3` audio), `order`, `start`, `in`, `len` (seconds), `speed`, `opacity`, `volume`, `scale`, `x`, `y`, `rot`, color/look properties, `fadeIn`, `fadeOut`, `trans` (`{type, dur}`), `kf` (keyframes: `{property: [{t, v}]}`), `ease`, `ao` (audio-only part of a video) and `par`/`po` (parent link of detached audio).

## Compatibility

- Unknown header fields must be ignored.
- A reader must reject files whose magic or `fmt` does not match.
- Incompatible changes will increment `v` and the magic suffix.
- The format is considered **unstable** until 1.0; field names may change between minor versions.

Reference implementation: `exportProjectFile` and `openProjectFile` in `index.html`.
