// Writes one prerendered page per language so crawlers and AI agents get the
// full content without running JavaScript: dist/index.html (English),
// dist/es/index.html and dist/gl/index.html.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { analyticsTag } from "./analytics.js";

const root = fileURLToPath(new URL("..", import.meta.url));
const distDir = `${root}dist`;
const ssrDir = `${root}dist-ssr`;
const PLACEHOLDER = "<!--app-html-->";
const HEAD_BLOCK = /<!--i18n-head-->[\s\S]*?<!--\/i18n-head-->/;
const HTML_LANG = '<html lang="en">';
const BODY_END = "</body>";
const analytics = analyticsTag(process.env.CF_BEACON_TOKEN);

const { render, headTags, LANGUAGES, DEFAULT_LANG } = await import(
  `${ssrDir}/entry-server.js`
);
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

await rm(ssrDir, { recursive: true, force: true });
process.stdout.write(
  analytics
    ? "Added Cloudflare Web Analytics\n"
    : "No CF_BEACON_TOKEN: built without analytics\n",
);
