# lukasziegler.com

Personal site of Lukas Ziegler — Product Designer & Handpan Facilitator, Salzburg.
This `master` branch is the **live site**: Pug + Stylus sources in `src/`, compiled to static HTML/CSS in `docs/`, served by GitHub Pages (custom domain via `docs/CNAME`).

The goal is to improve this site step by step with Claude and make it more AI-usable (structured content, metadata, machine-readable info), without breaking what is live.

## Roles

- **Lukas** owns content and design decisions. Frontend background (2012–2018), fine-tunes CSS himself.
- **Claude** does the engineering: build tooling, refactors, SEO/structured data, accessibility, AI-readiness.

## Workflow

One developer (Lukas), working mainly with Claude Code. Every push to `master` goes live immediately (GitHub Pages serves the committed `docs/`).

- **Small updates** (a specific, explicitly requested single change: a workshop date or location on `/handpan/`, a typo, a link, swapping an image, small code fixes): after a successful `npm run build`, commit source + regenerated `docs/` and push straight to `master` — no extra confirmation needed. This approval is standing for small updates.
  - Exception: if the touched file already holds other uncommitted, unfinished work, don't commit/push separately — leave it local, say so, and let it ride along with the next commit of that work.
- **New or rewritten pages and sections** (even if it's "just content"), and anything where Claude writes or drafts text itself: show it locally in the dev server first, push only after Lukas explicitly approves.
- **Larger changes** (new features, layout/structure changes): once Lukas has looked at the result locally (dev server) and approved it, commit and push straight to `master` — no PR needed.
- **Pull requests only** when Claude works agentically without Lukas' approval (background, parallel or scheduled sessions, changes he hasn't seen locally) or for **critical changes** (build tooling, dependency upgrades, anything affecting URLs, SEO, `docs/CNAME`, the `docs/` deploy structure, analytics or third-party scripts). Then: own branch and PR, merge only after Lukas' feedback.
- **Worktrees**: background or parallel sessions work in their own git worktree on their own branch and always end in a PR — never push to `master` from a worktree. Use one too when a separate task comes in while uncommitted work is open in the main checkout.
- The imprint is never covered by the small-update approval — change it only on Lukas' explicit request.
- At the end of every round, state clearly: **"local, not pushed"**, **"PR open"** or **"live on master"**.
- When in doubt, ask whether a change needs a PR.

## Commands

- `npm install` — Node ≥ 24 (lockfile is committed; `glob` under `stylus` is pinned to a patched version via `overrides` in package.json, since stylus itself is no longer released)
- `npm run dev` — builds everything, serves `docs/` at http://localhost:3000 with live reload (CSS is injected, Pug changes reload the page; build errors are printed, the server keeps running)
- `npm run build` — one-off build of `src/` → `docs/`

Build code lives in `scripts/build.mjs` (pug, stylus + rupture, html-minifier-terser) and `scripts/dev.mjs` (browser-sync). No Gulp anymore.

## Structure

- `src/*.pug`, `src/**/index.pug` — pages; path is mirrored into `docs/` (`src/handpan/index.pug` → `docs/handpan/index.html` → `/handpan/`)
- `src/templates/` — shared partials (`header.pug` = `<head>`, `footer.pug` = footer + scripts); never built as pages
- `src/styles/styles.styl` — Stylus entry, `@require`s the module files; breakpoints via rupture (`mobile` < 640px, `tablet` < 1024px, `desktop`)
- `docs/` — **deploy root**. Mix of generated and hand-maintained files:
  - generated (never edit by hand): `docs/*.html`, `docs/**/index.html`, `docs/styles.css`, `docs/styles.css.map`
  - hand-maintained (edit directly): `docs/css/foundation.css`, `docs/js/`, `docs/img/`, `docs/favicon/`, `docs/talks/`, `docs/CNAME`, `docs/gutschein/` (redirect to the Ticket Tailor voucher store; kept out of `src/` so it stays out of the sitemap)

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

- Third-party requests: Google Fonts (sends visitor IPs to Google). Relevant for GDPR — candidate for self-hosting. Google Analytics and Adobe Typekit have been removed; the site has no analytics.
- jQuery 2.1.4 and Modernizr are only used for smooth scrolling — candidates for removal.

## Related branches

- `astro` — Astro 7 rewrite (bilingual, content collections). Possible future replacement once Lukas likes the theme; has its own CLAUDE.md.
- `hugo` — older Hugo experiment.
