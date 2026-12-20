# Cutline

**English** · [Polski](README.pl.md)

A non-linear video editor that runs entirely in the browser. No upload, no account, no server: your media stays on your device. It installs as a PWA and works offline, on desktop and on phones.

**Live app:** https://pi0trdotsys.github.io/cutline/

![Cutline interface](docs/screenshot.png)

> Cutline is an independent project inspired by the workflow of magnetic-timeline editors (Final Cut Pro) and classic multi-track editors (OpenShot). It contains no code from either and is not affiliated with them. It is a capable small editor, not a replacement for a full desktop suite — see [Limitations](#limitations).

## Features

**Editing**
- Magnetic primary storyline plus three connected video lanes above it
- Three separate audio lanes (A1–A3) with mute, solo and per-track volume
- Tools (tool menu, `A` `T` `B` `R` `Z` `H`): select, trim (edge drag + slip), blade, range, zoom, hand
- Edits: connect, insert, append, **overwrite**, blade (all lanes with `Shift+B`), duplicate, delete, delete a range
- Detach audio from a video clip onto its own audio lane
- Snapping, markers, zoom to fit, undo/redo
- **Skimming**: hover the timeline to preview under the cursor without moving the playhead; hover library thumbnails to scrub clips
- Filmstrip frames inside clips, waveforms, clip-appearance options
- Transitions on the cut: dissolve, dip to black, wipes, slides, zoom

**Library and viewer**
- Library with filmstrip/list view, search, **favorite / reject** ratings (`F` `X` `U`) and filter
- Viewer zoom (Fit / 50% / 100%), safe zones, stereo audio meters
- Inspector with Video / Audio / Info tabs; panels can be hidden from the toolbar

**Clip properties**
- Opacity, scale, position, rotation, speed, volume, fade in/out
- Color and look: brightness, contrast, saturation, hue, blur, grayscale, sepia
- Keyframes on animatable properties, smooth or linear interpolation, one-click Ken Burns
- Titles and generated clips (solid color, gradient, test pattern)

**Projects and export**
- Autosave to the browser (IndexedDB), including media; project list
- Save and open a single `.cutline` file, with or without embedded media ([format](docs/FILE_FORMAT.md)); missing media is re-linked by file name
- **MP4 export (H.264 + AAC)** with a WebCodecs encoder: frame-accurate, faster than real time, does not need the tab in the foreground
- Fallback: MP4/WebM via `MediaRecorder` (real-time) where WebCodecs is unavailable
- Project formats: 1080p / 720p at 30 or 60 fps, vertical 9:16 and square; quality presets scale with resolution (about 8 / 16 / 28 Mb/s at 1080p30)

**Platform**
- Installable PWA, works offline after first load
- Touch-friendly layout for phones and tablets
- Interface in English and Polish (PL/EN switch in the top bar; defaults to your browser language)
- Single HTML file, no build step, no tracking

## Using it

1. Open the live app, or serve this folder over HTTPS/localhost.
2. **Import media** (or drag files in). Press `+` on a tile to append it, or drag it onto the timeline.
3. Edit, then **Export** → choose MP4 and quality.
4. To install: Chrome/Edge — *Install* button; iPhone — Share → Add to Home Screen.

### Keyboard shortcuts

| Key | Action |
|---|---|
| `Space` / `K` | Play / pause |
| `J` / `L` | Step back 1 s / play (press again to speed up) |
| `←` `→` | One frame (with `Shift`: one second) |
| `↑` `↓` | Previous / next edit point |
| `Home` / `End` | Start / end |
| `A` `T` `B` `R` `Z` `H` | Select / trim / blade / range / zoom / hand tool |
| `E` / `W` / `Q` / `D` | Append / insert / connect above / overwrite |
| `Shift+B` | Blade all lanes |
| `S` | Toggle skimming |
| `F` / `X` / `U` | Favorite / reject / clear rating |
| `Shift+Z` | Zoom timeline to fit |
| `?` | Show all shortcuts |
| `Ctrl+B` | Split at playhead |
| `Ctrl+T` | Add transition |
| `Ctrl+D` | Duplicate |
| `Ctrl+Shift+S` | Detach audio |
| `M` | Marker |
| `N` | Toggle snapping |
| `Delete` | Delete selection |
| `Ctrl+Z` / `Ctrl+Shift+Z` | Undo / redo |
| `Ctrl+S` | Save project |
| `+` / `-` | Zoom timeline |

## Browser support

| Feature | Chrome / Edge 94+ | Safari 16.4+ | Firefox |
|---|---|---|---|
| Editing, projects, PWA | yes | yes | yes (PWA install: desktop only via extensions) |
| Fast MP4 export (WebCodecs H.264 + AAC) | yes | partial (depends on version) | no (uses fallback) |
| Fallback real-time export | MP4 / WebM | MP4 | WebM |

Export correctness has been verified in Chrome. Treat other browsers as best effort and please report issues.

## Limitations

- Fixed project format: 1280×720, 30 fps.
- No color wheels or curves, no stabilization, chroma key, masks, audio effects or multicam.
- Audio from video is decoded in memory for waveforms and export; very long or very large sources are limited by device memory.
- The H.264 encoder is the one provided by the browser/OS; availability and quality vary.
- Playback preview is real-time and depends on device speed; export does not.

## Development

There is no build step.

```bash
git clone https://github.com/pi0trdotsys/cutline.git
cd cutline
python -m http.server 8765      # or any static server
# open http://localhost:8765/
```

Files: `index.html` (the whole app), `sw.js` (service worker; bump `CACHE` on every release), `manifest.webmanifest`, icons, `mp4-muxer.js` (vendored, MIT).

See [CONTRIBUTING.md](CONTRIBUTING.md) and the [changelog](CHANGELOG.md).

## Privacy

Everything runs locally. Media and projects are stored only in your browser (IndexedDB) or in files you save yourself. The app makes no network requests other than loading its own files.

## License

[MIT](LICENSE). Third-party components: [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
