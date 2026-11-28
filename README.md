# lukasziegler.com

Personal website of Lukas Ziegler. Pug + Stylus sources in `src/`, built to static files in `docs/`, served by GitHub Pages.

## Local development

Requires Node 20 or newer.

```
npm install
npm run dev
```

Opens a live-reloading preview at http://localhost:3000.

## Build

```
npm run build
```

Writes the HTML pages and `styles.css` into `docs/`. Commit the regenerated files in `docs/` together with your source changes — GitHub Pages serves `docs/` as committed.
