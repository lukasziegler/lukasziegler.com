# lukasziegler.com

Personal site of Lukas Ziegler — Product Designer & Handpan Facilitator, Salzburg.
This `master` branch is the **live site**: Pug + Stylus sources in `src/`, compiled to static HTML/CSS in `docs/`, served by GitHub Pages (custom domain via `docs/CNAME`).

The goal is to improve this site step by step with Claude and make it more AI-usable (structured content, metadata, machine-readable info), without breaking what is live.

## Roles

- **Lukas** owns content, design decisions, and Git workflows (branches, commits, pushes). Frontend background (2012–2018), fine-tunes CSS himself.
- **Claude** does the engineering: build tooling, refactors, SEO/structured data, accessibility, AI-readiness.
- Ask before committing or pushing unless Lukas says to.

## Commands

- `npm install` — Node ≥ 20 (lockfile is committed)
- `npm run dev` — builds everything, serves `docs/` at http://localhost:3000 with live reload (CSS is injected, Pug changes reload the page; build errors are printed, the server keeps running)
- `npm run build` — one-off build of `src/` → `docs/`

Build code lives in `scripts/build.mjs` (pug, stylus + rupture, html-minifier-terser) and `scripts/dev.mjs` (browser-sync). No Gulp anymore.

## Structure

- `src/*.pug`, `src/**/index.pug` — pages; path is mirrored into `docs/` (`src/handpan/index.pug` → `docs/handpan/index.html` → `/handpan/`)
- `src/templates/` — shared partials (`header.pug` = `<head>`, `footer.pug` = footer + scripts); never built as pages
- `src/styles/styles.styl` — Stylus entry, `@require`s the module files; breakpoints via rupture (`mobile` < 640px, `tablet` < 1024px, `desktop`)
- `docs/` — **deploy root**. Mix of generated and hand-maintained files:
  - generated (never edit by hand): `docs/*.html`, `docs/**/index.html`, `docs/styles.css`, `docs/styles.css.map`
  - hand-maintained (edit directly): `docs/css/foundation.css`, `docs/js/`, `docs/img/`, `docs/favicon/`, `docs/talks/`, `docs/CNAME`

Pages: `/` (about/journey, EN), `/handpan/` (workshops, DE — updated often with dates/locations), `/imprint.html` (Impressum).

## Conventions

- Edit sources in `src/`, then run `npm run build` and commit the regenerated `docs/` output **together** with the source change — GitHub Pages serves the committed `docs/`, there is no CI build.
- In Pug, reference assets root-relative (`/img/…`, `/js/…`, `/css/…`) so they work from sub-folder pages like `/handpan/`. In Stylus, `url(../img/…)` is fine — it resolves against `/styles.css`.
- A page sets its `<title>` with `- var pageTitle = '…'` before `include templates/header.pug`.
- Imprint is legal content: change only on Lukas's explicit request, never rewrite or translate it on your own.
- Keep the look & feel unless asked; this branch is about incremental improvement, not a redesign.

## Verification

- `npm run build` must succeed.
- For refactors that should not change output, `git diff --stat docs/` should show no HTML/CSS changes.
- Check pages in the dev server, including `/handpan/` (a sub-folder page), and make sure no image, script or stylesheet returns 404.

## Known issues (not yet fixed)

- Third-party requests: Google Fonts, Adobe Typekit, Google Analytics (Universal Analytics `UA-…` was shut down in 2023, so it no longer collects anything). Relevant for GDPR and for cleanup.
- jQuery 2.1.4 and Modernizr are only used for smooth scrolling — candidates for removal.

## Related branches

- `astro` — Astro 7 rewrite (bilingual, content collections). Possible future replacement once Lukas likes the theme; has its own CLAUDE.md.
- `hugo` — older Hugo experiment.
