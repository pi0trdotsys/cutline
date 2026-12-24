# Contributing

[Polski](CONTRIBUTING.pl.md)

Thanks for helping. Cutline is a single-file, dependency-free web app; keeping it that way is a goal.

## Setup

```bash
git clone https://github.com/pi0trdotsys/cutline.git
cd cutline
python -m http.server 8765
```

Open http://localhost:8765/. Service workers only register on `http(s)`, so do not test PWA behaviour from `file://`.

## Guidelines

- Keep everything in `index.html` unless a third-party library is unavoidable; vendor it and list it in `THIRD_PARTY_NOTICES.md` (MIT/BSD/Apache-compatible licences only).
- No build step, no frameworks, no analytics, no network calls at runtime.
- **When you change any cached file, bump `CACHE` in `sw.js`**, otherwise installed apps keep the old version.
- The UI is bilingual. Source strings in `index.html` are Polish; the `EN` dictionary (Polish → English, near the top of the script) is applied at runtime when the language is English. When you add or change a visible string, add or update its entry there and check both languages (`?lang=en`, `?lang=pl`).
- Icons are inline SVG symbols (`#i-…` sprite at the top of `<body>`); do not use emoji or icon fonts.
- Do not copy code, assets or branding from Final Cut Pro, OpenShot or other editors.

## Before opening a pull request

Run `node scripts/test-projects.mjs` (needs Node 22+ and Chrome; it checks that projects are not lost with two tabs, on hiding, opening and deleting).

Check, in Chrome at minimum:

1. Import a video, an image and an audio file; cut, trim, move, add a transition and a keyframe.
2. Reload the page — the project must come back (autosave).
3. Export MP4; play the result and confirm picture and sound.
4. Save a `.cutline` file with and without media, open it again.
5. Narrow the window to phone width (≈ 375 px) and confirm the layout still works.

Use the issue templates for bugs and ideas. Keep pull requests focused on one change.

## License

By contributing you agree that your contribution is licensed under the [MIT License](LICENSE).
