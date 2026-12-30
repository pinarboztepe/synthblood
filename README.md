# SYNTHBLOOD

An original interactive cyberpunk narrative set in London in 2091, developed by Pınar Boztepe.

**Live experience:** [synthblood.pinarboztepe.com](https://synthblood.pinarboztepe.com)

SYNTHBLOOD follows NYX, a developer caught in a conspiracy involving Vesper's memory-deletion technology. Players investigate evidence, customize their character, solve interactive challenges, and make choices that affect the ending.

## Features

- Cinematic, scroll-controlled intro with custom playback controls.
- Interactive mission system, terminal, character customization and branching narrative.
- Browser-local progress and appearance persistence.
- Responsive visual interface, audio controls and reduced-motion support.
- English and Turkish versions with a localization generator.

## Technology

HTML, CSS, vanilla JavaScript, Canvas API, browser media APIs, localStorage, and a Python localization script. Hosted on Vercel.

## Run locally

The repository contains the application source and a manifest of the original media files (`media-manifest.json`). Copy the separately retained original media assets into `dist/assets/` before running the complete experience locally. You can also use the live experience linked above.

From the repository root, serve the static site:

```sh
python3 -m http.server 8000 --directory dist
```

Open http://localhost:8000. To regenerate the Turkish version after updating English text and translations:

```sh
python3 localization/generate.py
```

## Project structure

- `dist/index.html`: canonical English application, including CSS and JavaScript.
- `dist/tr.html`: generated Turkish application.
- `dist/assets/`: local font styles and licenses; original media is kept separately.
- `localization/`: translation dictionary and generation script.

## Version

This is the 2D narrative experience recovered from the December 26, 2026 V32 source. It is separate from the 3D project at [synthblood3d.pinarboztepe.com](https://synthblood3d.pinarboztepe.com).

## Asset rights

Third-party audio, fonts, and other assets retain their respective rights and license terms. Font license files are included alongside the fonts. Media files are kept outside this public repository until redistribution rights are confirmed; the original live experience remains available.

## In development: The Lost 8 Seconds (V34)

Mission 06 takes the player to Piccadilly Circus. A polished fictional pharmaceutical commercial is interrupted by leaked patient testimony and a clinical record. After a forced memory wipe, Duman's reaction reveals that NYX's isolated eight-second optical recording survived. The player replays and inspects the leaked document, identifies the trial reference and sends it to Kora. Original finale paths and legacy save format remain intact. The new visual assets and English/Turkish billboard films are listed in the media manifest; obtain the full private media bundle for local playback.

See [the mission and 3D handoff](docs/piccadilly-mission.md). Run `node tests/piccadilly-buffer.test.mjs` to check the episode's story, playback, capture and resume logic.
