# CLAUDE.md

Personal portfolio of Iago Porto: a single-page React 19 + Vite site served from
GitHub Pages at https://iagoporto.com/ (custom domain, DNS on Cloudflare).

## Layout

The app lives in `portfolio/`, not the repo root. Run every npm command from there.

```
portfolio/
  index.html               SEO/OG meta, JSON-LD, font loading, <!--app-html--> placeholder
  src/main.jsx             hydrates prerendered HTML (createRoot fallback in dev)
  src/entry-server.jsx     SSR entry used only by the prerender step
  src/App.jsx              layout: <aside> (intro, menu, globe, contacts) + <main>
  src/i18n/                copy in en.js / es.js / gl.js, useI18n(), head.js (per-language <head>)
  src/components/          one component per file, CSS next to it
  src/components/globeScene.js  three.js scene, dynamically imported by Globe3D
  src/cv/                  the CV page (Cv.jsx, cv.css), built from the same dictionaries
  src/notFound/            the 404 page: every language in one file, picked from the path
  src/jobs.js              job list shared by the Experience section and the CV
  src/test/components/     Vitest + Testing Library tests (test<Name>.test.jsx)
  scripts/prerender.js     writes dist/index.html (en), dist/es/, dist/gl/, each one's cv/ and 404.html
  scripts/cv-pdf.js        prints each cv/ page to cv/Iago-Porto-CV.pdf (+ dist/resume.pdf)
  scripts/cv-page.js       CV document + PDF printing, shared by the build and the dev server
  scripts/vite-cv-dev.js   dev-server plugin: serves /cv/ pages and prints their PDFs on request
  scripts/analytics.js     Cloudflare Web Analytics tag, only when CF_BEACON_TOKEN is set
  scripts/make-duck.js     generates the rubber duck mesh, public/3D/duck.bin
  scripts/make-card.js     renders public/twitter-card.png (scripts/card/card.html + the real duck)
  scripts/obj-to-bin.js    converts any OBJ model into the same binary format
  scripts/mesh-bin.js      shared writer for that format
  public/                  copied as-is: llms.txt, robots.txt, sitemap.xml, 3D/
```

## Commands (in `portfolio/`)

- `npm run dev`: dev server (client-only rendering, no prerender; the CV pages
  and PDFs are rendered on request)
- `npm run build`: client build, SSR build, then prerender into `dist/index.html`
- `npm run cv:pdf`: after a build, print the CV PDFs (needs `npx playwright install chromium` once)
- `npm run card`: re-render the social card after changing the hero copy or the duck
- `npm run preview`: serve `dist/` at http://localhost:4173/
- `npm test`: Vitest (jsdom)
- `npm run lint:check` / `npm run format:check`: oxlint and oxfmt
  (`.oxlintrc.json`, `.oxfmtrc.json`)

Before committing, run `npm test`, `npm run lint:check` and `npm run format:check`.
CI (`.github/workflows/main.yml`) runs the same checks on every PR and push to
`master`; a push to `master` that passes them builds and deploys `portfolio/dist`
to the `gh-pages` branch, which GitHub Pages serves.

## Rules that are easy to break

- **The site is served from the root of `iagoporto.com`.** `public/CNAME`
  must stay: the deploy rewrites the `gh-pages` branch, and without that file
  GitHub Pages drops the custom domain. Use `import.meta.env.BASE_URL` (now
  `/`) or root paths like `/favicon.svg` for public assets.
- **Markup must render identically on server and client.** The page is
  prerendered and hydrated: no `window`, `document`, `Date.now()` or random
  values during render. Put browser-only work in `useEffect`.
- **All visible text lives in `src/i18n/`.** English is at `/`,
  Spanish at `/es/`, Galician at `/gl/`; each is its own
  prerendered page. Add or change copy in `en.js`, `es.js` and `gl.js`
  together (a test fails if their keys differ) and read it with `useI18n()`.
  Language-specific `<head>` tags come from `src/i18n/head.js`, swapped in
  between the `<!--i18n-head-->` markers of `index.html`.
- **Keep the 3D globe off the critical path.** `Globe3D` renders an empty,
  fixed-size container and imports `globeScene.js` (and three.js) only after
  `load` + `requestIdleCallback`. Do not import `three` anywhere else.
- **The hero text is the LCP element.** Do not fade `.presentation` in from
  `opacity: 0`; it only slides.
- **Content must stay visible without JS.** Scroll-reveal hiding is scoped to
  `.js .reveal`; the `js` class is set by an inline script in `index.html`.
- **The duck must never touch the canvas edge.** `fitCamera()` in
  `globeScene.js` places the camera from the mesh's spin envelope; don't
  zoom the camera or move it closer by hand, or the duck gets clipped as it
  turns. Make it bigger by giving `.globe` more room instead (on desktop its
  canvas already bleeds into the sidebar gaps and side padding).
  Dragging sideways spins it (pointer events in `globeScene.js`, horizontal
  only); `.globe` keeps `touch-action: pan-y` so vertical swipes still scroll.
  The 80s look (outrun floor, scanlines, flicker, glitch, terminal HUD) all
  stops under `prefers-reduced-motion`. Keep the floor grid ending in front
  of the camera (`GRID_NEAR` under one radius): software renderers drop lines
  that cross the camera plane.
- **The 3D model is pre-baked.** The duck is procedural: edit the shape or line
  density in `scripts/make-duck.js`, then run `node scripts/make-duck.js`. Keep
  `duck.bin` under ~200 KB gzipped. To use an OBJ instead:
  `node scripts/obj-to-bin.js <model.obj> public/3D/duck.bin [scale]`.
- **The CV is generated, never edited by hand.** `/cv/`, `/es/cv/` and
  `/gl/cv/` are static pages rendered from the dictionaries (experience
  comes from `experience.jobs`, the rest from `cv`), and the deploy prints
  them to PDF with Playwright. Change the copy, not a PDF. The CV must fit
  on one A4 page (`cv:pdf` fails otherwise): each job's `cvDetails` in
  `src/jobs.js` picks which bullets it keeps. Never commit a
  source CV document (`*.odt`, `*.docx`): it holds the phone number, which
  stays off the public CV.
- **Keep agent/SEO files in sync with content.** When experience, projects or
  contact details change, update `public/llms.txt`, the JSON-LD in
  `index.html`, and `lastmod` in `public/sitemap.xml`.
- **Never hard-code the analytics token.** Cloudflare Web Analytics is added
  at prerender time only when `CF_BEACON_TOKEN` is set: in CI it comes from
  the `CF_BEACON_TOKEN` repository *variable* (it is public by design, so not
  a secret). Local builds and forks build without it.
- oxlint enforces `no-magic-numbers` (warn): use named constants. Silence a
  rule with `oxlint-disable`, and say why.
- oxlint has no `prop-types` rule: declare `propTypes` by hand when a
  component takes props.

## Quality bar

Lighthouse (mobile and desktop) scores 100 in Performance, Accessibility, Best
Practices, SEO and Agentic Browsing. Check against a production build:

```bash
npm run build && npm run preview
npx lighthouse http://localhost:4173/ --view
```

Project-specific skills for accessibility, SEO and frontend design are in
`.agents/skills/`.
