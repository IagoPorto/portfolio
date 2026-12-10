// Renders the social preview card (public/twitter-card.png, 1200×630) from
// the site itself: the English hero copy, the site's fonts and the real 3D
// duck from src/components/globeScene.js. Run it after changing any of them:
//   node scripts/make-card.js
// Needs Playwright's Chromium once: npx playwright install chromium
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import en from "../src/i18n/en.js";
import { fontsUrlFrom } from "./cv-page.js";

const root = fileURLToPath(new URL("..", import.meta.url));
const output = `${root}public/twitter-card.png`;
const ORIGIN = "http://card.local";
const SIZE = { width: 1200, height: 630 };
const READY_TIMEOUT_MS = 30000;
// Lets the outrun floor scroll a little so the frame isn't the first one.
const SETTLE_MS = 600;

const ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" };
const escape = (text) => text.replace(/[&<>"]/g, (c) => ESCAPES[c]);

// Files the card page loads, served from the repository.
const FILES = {
  "/three.module.js": [
    "node_modules/three/build/three.module.js",
    "text/javascript",
  ],
  "/three.core.js": [
    "node_modules/three/build/three.core.js",
    "text/javascript",
  ],
  "/globeScene.js": ["src/components/globeScene.js", "text/javascript"],
  "/3D/duck.bin": ["public/3D/duck.bin", "application/octet-stream"],
};

const { role, taglineBefore, taglineStrong, taglineAfter, cta } =
  en.presentation;
const indexHtml = await readFile(`${root}index.html`, "utf8");
const html = (await readFile(`${root}scripts/card/card.html`, "utf8"))
  .replace("__FONTS_URL__", fontsUrlFrom(indexHtml))
  .replace("__ROLE__", escape(role))
  .replace(
    "__TAGLINE__",
    `${escape(taglineBefore)}<strong>${escape(taglineStrong)}</strong>${escape(taglineAfter)}`,
  )
  .replace("__CTA__", escape(cta));

const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: SIZE });
  await page.route(`${ORIGIN}/**`, async (route) => {
    const { pathname } = new URL(route.request().url());
    if (pathname === "/") {
      return route.fulfill({ body: html, contentType: "text/html" });
    }
    const file = FILES[pathname];
    if (!file) return route.fulfill({ status: 404 });
    return route.fulfill({
      body: await readFile(`${root}${file[0]}`),
      contentType: file[1],
    });
  });
  page.on("pageerror", (error) =>
    process.stderr.write(`Card page: ${error}\n`),
  );
  page.on("console", (message) => {
    if (message.type() === "error" || message.type() === "warning") {
      process.stderr.write(`Card page: ${message.text()}\n`);
    }
  });
  await page.goto(`${ORIGIN}/`, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(() => window.cardReady, null, {
    timeout: READY_TIMEOUT_MS,
  });
  await page.waitForTimeout(SETTLE_MS);
  await page.screenshot({ path: output });
  process.stdout.write(`Wrote ${output.slice(root.length)}\n`);
} finally {
  await browser.close();
}
