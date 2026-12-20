// Writes one prerendered page per language so crawlers and AI agents get the
// full content without running JavaScript: dist/index.html (English),
// dist/es/index.html and dist/gl/index.html. It also writes each language's
// CV page (dist/cv/, dist/es/cv/, dist/gl/cv/): static HTML with the CSS of
// src/cv/cv.css inlined, which scripts/cv-pdf.js then prints to PDF, and
// dist/404.html, which GitHub Pages serves for every missing path.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { analyticsTag } from "./analytics.js";
import {
  cvDocument,
  fontsUrlFrom,
  readCvCss,
  readNotFoundCss,
} from "./cv-page.js";

const root = fileURLToPath(new URL("..", import.meta.url));
const distDir = `${root}dist`;
const ssrDir = `${root}dist-ssr`;
const PLACEHOLDER = "<!--app-html-->";
const HEAD_BLOCK = /<!--i18n-head-->[\s\S]*?<!--\/i18n-head-->/;
const HTML_LANG = '<html lang="en">';
const BODY_END = "</body>";
const analytics = analyticsTag(process.env.CF_BEACON_TOKEN);

const {
  render,
  renderCv,
  headTags,
  cvHeadTags,
  cvPath,
  LANGUAGES,
  DEFAULT_LANG,
  renderNotFound,
  notFoundHeadTags,
  NOT_FOUND_SCRIPT,
} = await import(`${ssrDir}/entry-server.js`);
const template = await readFile(`${distDir}/index.html`, "utf8");

for (const marker of [PLACEHOLDER, HTML_LANG, BODY_END]) {
  if (!template.includes(marker)) {
    throw new Error(`Missing ${marker} in dist/index.html`);
  }
}
if (!HEAD_BLOCK.test(template)) {
  throw new Error("Missing <!--i18n-head--> block in dist/index.html");
}

for (const lang of LANGUAGES) {
  const html = template
    .replace(HTML_LANG, `<html lang="${lang}">`)
    .replace(HEAD_BLOCK, () => headTags(lang))
    .replace(PLACEHOLDER, () => render(lang))
    .replace(BODY_END, () => `${analytics}${BODY_END}`);
  const dir = lang === DEFAULT_LANG ? distDir : `${distDir}/${lang}`;
  await mkdir(dir, { recursive: true });
  await writeFile(`${dir}/index.html`, html);
  process.stdout.write(`Prerendered ${dir.slice(root.length)}/index.html\n`);
}

// The CV reuses the site's fonts: same Google Fonts stylesheet as index.html.
const fontsUrl = fontsUrlFrom(template);
const css = await readCvCss();

for (const lang of LANGUAGES) {
  const html = cvDocument({
    lang,
    head: cvHeadTags(lang),
    body: renderCv(lang),
    css,
    fontsUrl,
    analytics,
  });
  const dir = `${distDir}${cvPath(lang)}`;
  await mkdir(dir, { recursive: true });
  await writeFile(`${dir}index.html`, html);
  process.stdout.write(`Prerendered ${dir.slice(root.length)}index.html\n`);
}

await writeFile(
  `${distDir}/404.html`,
  cvDocument({
    lang: DEFAULT_LANG,
    head: notFoundHeadTags(NOT_FOUND_SCRIPT),
    body: renderNotFound(),
    css: await readNotFoundCss(),
    fontsUrl,
    analytics,
  }),
);
process.stdout.write("Prerendered dist/404.html\n");

await rm(ssrDir, { recursive: true, force: true });
process.stdout.write(
  analytics
    ? "Added Cloudflare Web Analytics\n"
    : "No CF_BEACON_TOKEN: built without analytics\n",
);
