# Third-party software, fonts and image notices

KRPJ is a static portfolio website. The project includes or requests the third-party resources listed below. This file is an informational notice; it does not replace the upstream licence text or grant rights beyond those licences.

## Software and libraries

| Component           | Use in KRPJ                                                                                      | Source                                 | Licence / required care                                                                                                                                                                               |
| ------------------- | ------------------------------------------------------------------------------------------------ | -------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| chess.js 0.10.3     | Chess rules and legal move validation; loaded by `playground.html` from cdnjs.                   | https://github.com/jhlywa/chess.js     | BSD-2-Clause. Retain the applicable copyright and licence notice when redistributing the library.                                                                                                     |
| Stockfish.js 19.0.2 | Chess computer opponent; `js/games.js` expects a worker at `engine/stockfish-19-lite-single.js`. | https://github.com/nmrugg/stockfish.js | GPL-3.0. If Stockfish files are included or redistributed, follow the GPL-3.0 terms, including the applicable licence and corresponding-source obligations. Use matching files from the same release. |

The Stockfish engine files are not included in every copy of this project. When they are not present, computer chess will not be available; local two-player chess remains an option.

## Fonts

The HTML pages request these font families from Google Fonts:

- Orbitron
- Rajdhani
- Share Tech Mono
- DM Mono
- DM Sans
- Playfair Display

These font families are distributed under their respective open font licences (commonly the SIL Open Font License). Consult each font's Google Fonts page and repository for the precise licence and notice applicable to the version being served:

- https://fonts.google.com/specimen/Orbitron
- https://fonts.google.com/specimen/Rajdhani
- https://fonts.google.com/specimen/Share+Tech+Mono
- https://fonts.google.com/specimen/DM+Mono
- https://fonts.google.com/specimen/DM+Sans
- https://fonts.google.com/specimen/Playfair+Display

## Images and other media

### Wikimedia Commons

The Picture Puzzle can request photographs and illustrations from Wikimedia Commons using its public API. Each file has its own creator, source page, licence and attribution conditions. KRPJ displays the available licence/creator information and links to the Commons file-description page when metadata is returned. Before reusing a Commons image outside the puzzle, open its file page and check the exact licence and attribution requirements.

Wikimedia Commons: https://commons.wikimedia.org/

### Project-local assets

`assets/favicon.svg` and `assets/puzzle-city.svg` are local assets included with the KRPJ project. They are not external library files. The project's proprietary `LICENSE` applies to original project assets, except where a separate rights holder is identified.

## Browser APIs

The sound interface uses the browser's built-in Web Audio API to synthesize tones. No commercial soundtrack or external audio recording is bundled for this feature.

---
Third-party names and trademarks belong to their respective owners. All third-party components remain subject to their own licences and terms. If a particular file or dependency is updated, verify its current upstream notice before redistribution.
