# AGENTS.md

Guidance for coding agents working in this repository.

## Overview

Five WebGL 1 course assignments as static pages. There is no package manager, bundler or test suite.

The default branch is `main`, and GitHub Pages serves it. Merging a change publishes it.

## Commands

```sh
python3 -m http.server                             # then open http://localhost:8000
for f in */*.js; do node --check "$f"; done        # the check CI runs
```

Check visual changes in a browser; the syntax check can't catch shader or rendering errors.

## Layout

- `index.html` links to the assignments.
- `assignmentN/index.html` has the page, its controls and the GLSL shaders, in `<script type="x-shader/...">` tags. The `.js` file next to it has the logic.
- `assignmentN/preview.png` is the 800x500 image for its tile on the main page.
- `common/style.css` and `common/theme.js` match the look and saved theme of the main site, `eschwabe/eschwabe.github.io`. Keep the two in step.
- `common/` is shared by every assignment, so test all five after changing it. `MV.js`, `initShaders.js` and `webgl-utils.js` came with the course; avoid editing them.

## Conventions

- Scripts are plain browser scripts that share globals, loaded in order by each page. Don't use modules or `import`.
- Keep paths relative, because the site is served from a subfolder.

Changes to `main` go through a pull request.
