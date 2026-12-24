# All Cutline features

🇬🇧 English · [🇵🇱 Polski](FEATURES.pl.md)

Part of [Cutline](../README.md).

## Editing

- Magnetic primary storyline and three connected video lanes above it
- Three audio lanes (A1–A3) with mute, solo and volume for each lane
- Tools: select, trim (edges and slip), blade, range, zoom, hand
- Edits: connect, insert, append, overwrite, blade (all lanes with `Shift+B`), duplicate, delete, delete a range
- Detaching the audio of a video clip onto its own audio lane
- Snapping, markers, zoom to fit, undo and redo
- Skimming: move the pointer over the timeline to see the picture there without moving the playhead; move it over library thumbnails to look through clips
- Filmstrip frames inside clips, waveforms and options for the look of clips
- Transitions on the cut: dissolve, dip to black, wipes, slides, zoom

## Library and viewer

- Library as a grid or a list, with search, favorite and reject ratings and a filter
- Viewer zoom (Fit, 50%, 100%), safe zones and stereo audio meters
- Inspector with the Video, Audio and Info tabs; panels can be hidden from the toolbar

## Clip properties

- Opacity, scale, position, rotation, speed, volume, fade in and out, and a button that fills the frame
- Picture: brightness, contrast, saturation, hue, blur, black and white, sepia
- Keyframes with smooth or linear interpolation, one-click Ken Burns
- Punch-in on a clip: `P` zooms to 115% from the playhead, `Shift+P` goes back to 100%
- Titles and generated clips: solid color, gradient, test pattern

## Captions

- Adding at the playhead, or pasting text that is spread over time by the length of its lines
- Import and export of `.srt`
- Editing of times, size, position and background
- Burning into the picture on export (optional)

Captions do not move together with the clips.

## Plan

- Film plan with sections: target length, text to say and a note for a gag, effect or edit
- Shot checklist and a built-in template of a 5-minute product review
- Named chapter markers on the ruler, also created from the plan
- Text of YouTube chapters, with a check of YouTube's rules (at least 3 chapters, at least 10 s each)

## Edit tab

- **Remove silence.** Shows how many pauses it found and how much time you save, cuts them together with the linked audio and closes the gaps. You set the level, the shortest pause and the padding.
- **Speed ramp.** Speeds up a clip or a range 2 to 8 times with a gradual start and end, and can mute the sound.
- **Sound effects.** 8 effects made in the app: whoosh, ding, drum roll, impact, pop, buzzer, sad trombone, fanfare.
- **Background music.** 7 tracks generated in the app: lofi, rainy lofi, jazz, pop, ambient, funk and 8-bit. A track loops without a seam to the end of the film, with an adjustable level and automatic fades.
- **Auto-duck.** Finds speech in the clips and lowers the music under it. It also works with your own music. Run it again after you change the edit.

## Projects and export

- Autosave in the browser (IndexedDB) together with the media, and a list of projects
- One project open in two tabs does not lose work: if both have changes, the second one goes to a copy
- Saving and opening a single `.cutline` file, with or without media ([file format](FILE_FORMAT.md)); missing media are matched by file name
- MP4 export (H.264 and AAC) with a WebCodecs encoder: exact to the frame, and the tab does not have to stay in front. In a test in Chrome 200 s of 1080p footage took 113 s
- In Chrome and Edge on a computer the film is written straight to disk, so its size is not limited by memory
- Slower MP4 or WebM export through `MediaRecorder` (in real time) where WebCodecs is not available
- Loudness normalization: −14 LUFS (YouTube), −16 LUFS or −23 LUFS (TV), with a measurement and a peak limiter
- Project formats: 4K (30 and 60 fps), 1440p (30 fps), 1080p and 720p (30 and 60 fps), vertical 1080×1920 and square 1080×1080 (30 fps)
- Three quality levels that scale with the resolution, about 10, 20 and 33 Mb/s for 1080p at 30 fps

## Limits of single functions

- Remove silence does not accept files over 400 MB.
- The speed ramp is built from steps, 6 for each ramp. It is not a continuous change of speed.
- The generated music is synthetic. The first insertion of a track takes about 5–20 s.
- Splitting a music clip removes the auto-duck keyframes of its second part.
- Loudness normalization raises the level by at most 18 dB.

## Keyboard shortcuts

On a Mac use `Cmd` instead of `Ctrl`.

| Key | Action |
|---|---|
| `Space` / `K` | Play / pause |
| `J` / `L` | Step back 1 s / play (press again to speed up) |
| `←` `→` | One frame (with `Shift`: one second) |
| `↑` `↓` | Previous / next edit point |
| `Home` / `End` | Start / end |
| `A` `T` `B` `R` `Z` `H` | Select / trim / blade / range / zoom / hand tool |
| `E` / `W` / `Q` / `D` | Append / insert / connect above / overwrite |
| `Ctrl+B` | Split at the playhead |
| `Shift+B` | Split all lanes |
| `Ctrl+T` | Add a transition |
| `Ctrl+D` | Duplicate |
| `Ctrl+A` | Select all clips |
| `Ctrl+Shift+S` | Detach audio |
| `P` / `Shift+P` | Punch-in to 115% / back to 100% |
| `Alt+1` … `Alt+8` | Insert a sound effect |
| `Delete` | Delete the selection |
| `Ctrl+Z` / `Ctrl+Shift+Z` | Undo / redo |
| `M` | Marker |
| `N` | Snapping on / off |
| `S` | Skimming on / off |
| `F` / `X` / `U` | Favorite / reject / clear the rating |
| `+` / `-` | Zoom the timeline |
| `Shift+Z` | Fit the timeline to the window |
| `Ctrl+S` | Save the project |
| `?` | Show all shortcuts |
