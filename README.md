# KRPJ — Pradeep Jha's Personal Portfolio

A responsive, multi-page personal portfolio and browser arcade built with **HTML, CSS and vanilla JavaScript**. The interface uses a sci-fi / neon visual language with animated details, dark and light themes, synthesized interface audio, and a collection of small interactive games.

**Live website:** https://krpj.github.io/krpj/  
**GitHub profile:** https://github.com/krpj  
**LinkedIn:** https://linkedin.com/in/krpj

> This project is a static website. It does not require a build tool, package manager, application server, user account or database.

---

## Website pages

| Page       | File              | What it contains                                       |
| ---------- | ----------------- | ------------------------------------------------------ |
| Home       | `index.html`      | Introduction, profile highlights and homepage sections |
| About      | `about.html`      | Biography, education, experience and skills            |
| Projects   | `projects.html`   | Selected projects and practical work                   |
| Services   | `services.html`   | Services and tutoring information                      |
| Personal   | `personal.html`   | Reading and music interests                            |
| Playground | `playground.html` | Five interactive browser games                         |
| Contact    | `contact.html`    | Contact details and social links                       |

## Features

### Portfolio and interface

- Responsive layouts for desktop, tablet and mobile screens.
- Dark and light colour themes.
- Shared navigation, page styling and footer.
- Sci-fi visual details, including grid, glow and motion effects.
- Theme and audio preferences saved in the visitor's browser.
- Original synthesized interface tones and ambient effects made with the Web Audio API; no music or sound-effect recordings are bundled.
- Profile details, project cards, services, books, music, homepage statistics, game labels and theme values are maintained centrally.

### Playground games

| Game           | Current behaviour                                                                                                                                                                      |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Tic-Tac-Toe    | Player versus a computer using minimax decision-making.                                                                                                                                |
| Snake          | Canvas-based snake game controlled with the arrow keys or W/A/S/D.                                                                                                                     |
| Sudoku         | A preconfigured Sudoku grid with cell selection, number entry and clearing.                                                                                                            |
| Chess          | Computer mode when the Stockfish engine is available, plus local two-player mode. Includes move history, undo, board flip, hint, colour and difficulty controls.                       |
| Picture Puzzle | Sliding image puzzle with several grid sizes, move counter, timer, hint and image preview. Images are requested from Wikimedia Commons; a bundled SVG is used as the offline fallback. |

The picture puzzle is shuffled by legal moves from the solved position, so the generated layouts remain solvable.

---

## Project structure

```text
krpj/
├── index.html
├── about.html
├── projects.html
├── services.html
├── personal.html
├── playground.html
├── contact.html
├── README.md
├── LICENSE
├── THIRD-PARTY-NOTICES.md
├── data/
│   └── site-data.js
├── css/
│   ├── style.css
│   └── games.css
├── js/
│   ├── main.js
│   └── games.js
├── assets/
│   ├── favicon.svg
│   └── puzzle-city.svg
└── engine/                         # Add the Stockfish files here for computer chess
    ├── stockfish-19-lite-single.js
    └── stockfish-19-lite-single.wasm
```

The `engine/` directory may need to be added separately. The chess code expects the Stockfish worker at `engine/stockfish-19-lite-single.js` and its matching WebAssembly/resource files from the **same Stockfish.js release**. Do not mix files from different versions. If the engine files are absent or fail to load, the computer opponent will be unavailable; local two-player chess can still be used.

## Editing the website

### Main content and theme settings

For routine content changes, start with **`data/site-data.js`**. It contains the `window.KRPJ_SITE` configuration object, including:

- Profile, role, location and public contact links.
- Homepage introduction and biography text.
- Education, skills and work experience.
- Projects and services.
- Books and music lists.
- Homepage statistics.
- Game titles and short instructions.
- Theme colours, visual intensity, animation and sound defaults.

Edit the existing values and arrays while keeping valid JavaScript syntax. When adding an item to an array, copy the structure of an existing item and separate entries with commas.

### Which file should I edit?

| To change…                                                      | Edit…                     |
| --------------------------------------------------------------- | ------------------------- |
| Personal details, biography, education or skills                | `data/site-data.js`       |
| Project and service cards                                       | `data/site-data.js`       |
| Books, music, homepage statistics or game labels                | `data/site-data.js`       |
| Theme colour values and default visual settings                 | `data/site-data.js`       |
| Page structure or page-specific wording                         | The relevant `.html` file |
| Global layout, navigation, responsive styling or themes         | `css/style.css`           |
| Game board and game layout styling                              | `css/games.css`           |
| Shared site behaviour, menu, theme, content rendering and audio | `js/main.js`              |
| Game rules, controls and game interactions                      | `js/games.js`             |
| Local fallback artwork or favicon                               | `assets/`                 |

**Do not place passwords, API keys, private tokens, account numbers or confidential information in this repository.** GitHub Pages serves these files publicly, including JavaScript configuration data.

---

## Run locally

A local HTTP server is recommended because browser workers and remote image requests may not work as expected when a page is opened directly using a `file://` URL.

### Python

1. Download or clone the repository.
2. Open a terminal in the project folder (the folder containing `index.html`).
3. Run:

   ```bash
   python -m http.server 8000
   ```

4. Open http://localhost:8000 in your browser.

On some systems, use `python3 -m http.server 8000` instead.

There is no npm install, compilation or build command.

## Publish with GitHub Pages

The current project website is published at `https://krpj.github.io/krpj/`.

1. Open the GitHub repository used for the KRPJ site.
2. Upload the **contents** of this project folder to the repository's publishing root. Do not upload an extra enclosing `krpj-portfolio/` folder unless that is intentionally how the repository is configured.
3. Keep the relative asset paths used by the HTML, such as `css/style.css`, `js/main.js` and `data/site-data.js`. Do not change them to root paths such as `/css/style.css` for a project site hosted under `/krpj/`.
4. In the repository, open **Settings → Pages**.
5. Select **Deploy from a branch**, choose the publishing branch (usually `main`) and folder (`/ (root)`), then save.
6. After GitHub Pages finishes publishing, open https://krpj.github.io/krpj/ and hard-refresh the browser if an older CSS or JavaScript file is cached.

Check the browser developer console and Network panel if a page, stylesheet, script, image or game engine does not load.

---

## External resources and network requirements

The site itself is static, but some optional features retrieve third-party resources:

- **Google Fonts:** the interface requests the Orbitron, Rajdhani and Share Tech Mono font families. If the font service is unavailable, the browser uses fallback fonts.
- **Chess rules:** `playground.html` loads `chess.js` 0.10.3 from cdnjs.
- **Chess computer opponent:** `js/games.js` starts a local Stockfish worker from `engine/stockfish-19-lite-single.js`. The matching Stockfish WebAssembly and support files must also be present in that directory. Obtain and distribute these files in accordance with the Stockfish.js GPL-3.0 licence and its source-distribution requirements.
- **Picture puzzle images:** the game queries the Wikimedia Commons API. Image availability, category contents, file URLs and attribution metadata depend on Wikimedia Commons and an active internet connection. If the request fails, the game uses `assets/puzzle-city.svg`.

The picture puzzle links to the Commons file description page when image metadata is available. Each Wikimedia file has its own licence and attribution conditions; check the individual file page before reusing an image outside the game.

For further details, see [`THIRD-PARTY-NOTICES.md`](THIRD-PARTY-NOTICES.md).

---

## Privacy and data handling

- The site does not require visitors to create an account or submit personal information to use the portfolio or games.
- The current static project does not include a server-side database or a central visitor-counting backend. Browser-only storage cannot provide a reliable shared count across different visitors and devices.
- `localStorage` is used for preferences such as the selected theme and sound settings. These values remain in the visitor's browser unless the visitor clears that browser storage.
- Requests to Google Fonts, cdnjs and Wikimedia Commons may disclose ordinary connection information to those providers when the related resources are loaded.
- Information placed in `data/site-data.js`, HTML, CSS or JavaScript is public. Never store secrets in the website source.

---

## Browser notes and troubleshooting

- Use a current version of Chrome, Edge, Firefox or Safari for the best experience.
- Allow JavaScript for the games and interactive interface.
- The computer chess opponent requires the correct Stockfish worker and companion files. If the engine cannot load, check the exact file paths, case-sensitive filenames, GitHub Pages deployment and browser console. Local two-player mode does not require Stockfish.
- The picture archive requires an internet connection. The local fallback artwork remains available when the Commons request fails.
- Browsers may block audio until the visitor interacts with the page. Use the on-page audio control to activate or mute the synthesized sound.
- After editing files on GitHub, use a hard refresh (`Ctrl + Shift + R` on most desktop browsers) if the old version remains visible.

---

## Copyright and licence

Copyright © 2026 Pradeep Jha. All rights reserved for the original KRPJ project code, page content, visual design and locally supplied original assets, except where a component is identified as third-party material.

This repository is publicly viewable, but it is **not an open-source project** and does not grant a general licence to copy, modify, redistribute, sublicense or commercially reuse its original materials. See the [`LICENSE`](LICENSE) file for the project-specific terms.

Third-party software, fonts and images are not relicensed by this notice. They remain subject to their respective upstream licences and terms, as described in [`THIRD-PARTY-NOTICES.md`](THIRD-PARTY-NOTICES.md).

---

Built with curiosity, care and a little code.
