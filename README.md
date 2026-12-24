<div align="center">

<img src="icon-192.png" width="96" alt="">

# Cutline

**A video editor in your browser: no account, no uploading, and your films stay on your device.**

🇬🇧 English · [🇵🇱 Polski](README.pl.md)

[![CI](https://github.com/pi0trdotsys/cutline/actions/workflows/ci.yml/badge.svg)](https://github.com/pi0trdotsys/cutline/actions/workflows/ci.yml)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
[![License](https://img.shields.io/github/license/pi0trdotsys/cutline)](LICENSE)

[**Open Cutline**](https://pi0trdotsys.github.io/cutline/) · [All features](docs/FEATURES.md) · [Changelog](CHANGELOG.md) · [Report a problem](https://github.com/pi0trdotsys/cutline/issues)

</div>

You open a page, drag in your clips and cut the film on a timeline that closes gaps by itself. There is nothing to download and no server: everything happens in the browser. Cutline can also be installed as an app and works offline, on a computer and on a phone.

It is a capable small editor, not a replacement for a full desktop program. What it cannot do is listed in [Project status](#project-status).

## Screenshots

![Cutline editor: captions panel, preview with a title and a burned-in caption, inspector with keyframes, and a timeline with video, voice-over and music](docs/screenshot.png)

*A sample project: captions on the left, preview in the middle, clip settings on the right, timeline below.*

## Features

- **Magnetic timeline.** The primary storyline closes gaps by itself. It has three connected video lanes above it and three audio lanes below.
- **Precise cutting.** Blade, trimming, range, overwrite, snapping, markers and undo.
- **Motion and colour.** Transitions, keyframes, a one-click Ken Burns effect and colour correction.
- **Captions.** Add them at the playhead, paste text or import an `.srt` file. They can be burned into the picture.
- **Quick work with speech.** Cutline cuts out silence, speeds up long scenes and lowers the music when someone is talking.
- **Music and sound effects.** 7 tracks and 8 effects are generated in the app, so they contain no third-party recordings.
- **Film plan.** Sections with target times, a shot checklist and ready text for YouTube chapters.
- **MP4 export up to 4K.** H.264 and AAC at 30 or 60 fps, also vertical and square, with loudness set for YouTube or TV.
- **Projects that stay with you.** Autosave in the browser and a single `.cutline` file, with or without the media.
- **Phone and two languages.** A layout made for touch, and an interface in English and Polish.

The complete list, with keyboard shortcuts, is in [docs/FEATURES.md](docs/FEATURES.md). In the app press `?` to see the shortcuts.

## Getting started

1. Open [Cutline](https://pi0trdotsys.github.io/cutline/).
2. Choose **Import media** or drag files into the window. Press `+` on a tile to add the clip at the end of the film, or drag it onto the timeline.
3. Edit, then choose **Export** and pick the quality.

### Install

- **Chrome and Edge:** the **Install** button in the top bar.
- **iPhone and iPad:** Share → Add to Home Screen.

After the first loading the app works without internet.

### Run your own copy

There is no build step. Any static server is enough:

```bash
git clone https://github.com/pi0trdotsys/cutline.git
cd cutline
python -m http.server 8765
```

Then open <http://localhost:8765/>. Installation and offline mode work only on `localhost` or over HTTPS.

## Browser support

| Feature | Chrome / Edge 94+ | Safari 16.4+ | Firefox |
|---|---|---|---|
| Editing, projects, PWA | yes | yes | yes (PWA installation on desktop only through extensions) |
| Fast MP4 export (WebCodecs, H.264 and AAC) | yes | partly, depends on the version | no, uses the slower export |
| Slower export in real time | MP4 / WebM | MP4 | WebM |

The exported files were checked in Chrome. Treat other browsers as best effort and please report problems.

## Privacy

Everything runs locally. Media and projects are stored only in your browser (IndexedDB) or in files that you save yourself. The app makes no network requests other than loading its own files, and it does not track you.

## Tech stack

- HTML, CSS and JavaScript in one `index.html`, without frameworks and without a build step
- WebCodecs and MediaRecorder for export, Web Audio for sound, IndexedDB for projects
- Service worker and web manifest (PWA)
- [mp4-muxer](https://github.com/Vanilagy/mp4-muxer) and mp4box.js, kept in the repository

## Development

| Path | What is inside |
|---|---|
| `index.html` | the whole app |
| `sw.js` | service worker; increase `CACHE` in it with every release |
| `manifest.webmanifest`, `icon*` | installation data and icons |
| `mp4-muxer.js`, `mp4box.js` | third-party libraries |
| `scripts/` | tests |
| `docs/` | list of features and the [project file format](docs/FILE_FORMAT.md) |

```bash
node scripts/check-pwa.mjs        # manifest, service worker and index.html
node scripts/test-projects.mjs    # saving projects, in a real browser
```

The second test needs Node.js 22 or newer and Chrome. Before you send a change, read [CONTRIBUTING.md](CONTRIBUTING.md). Security reports: [SECURITY.md](SECURITY.md).

## Project status

Active. Known limits:

- No colour wheels or curves, stabilisation, chroma key, masks, audio filters or multicam.
- The sound of every source file in use is decoded in memory, so very long recordings are limited by the memory of the device.
- The H.264 encoder comes from the browser or the system. Its availability and quality vary, and 4K needs an encoder that supports it.
- Preview depends on the speed of the device. The exported film does not.

## License

[MIT](LICENSE). Third-party components, mp4-muxer (MIT) and mp4box.js (BSD-3-Clause), are described in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

Cutline is an independent project inspired by editors with a magnetic timeline (Final Cut Pro) and classic multi-track editors (OpenShot). It contains no code from either of them and is not affiliated with them.
