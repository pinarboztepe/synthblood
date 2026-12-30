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
- `dist/assets/`: visual, video, audio and font assets.
- `localization/`: translation dictionary and generation script.

## Version

This is the 2D narrative experience recovered from the December 26, 2026 V32 source. It is separate from the 3D project at [synthblood3d.pinarboztepe.com](https://synthblood3d.pinarboztepe.com).

## Asset rights

Third-party audio, fonts, and other assets retain their respective rights and license terms. Font license files are included alongside the fonts. Confirm distribution rights before publishing media assets in a public source repository.

## In development: The Lost 8 Seconds (V37)

A cinematic eight-second recording of Piccadilly Lights in 2091 reveals a leaked medical trial, followed by a forced memory reset. Duman reveals the surviving optical recording. The player replays and inspects the clinical document and sends the reference to Kora. Five original, full-scene illustrations integrate the billboard content, light, rain and reflections into the futuristic square. Static cinematic shots replace the experimental sprite animation to match the rest of the 2D game. See docs/piccadilly-mission.md for timing and the 3D handoff; run node tests/piccadilly-buffer.test.mjs to check the investigation flow.
