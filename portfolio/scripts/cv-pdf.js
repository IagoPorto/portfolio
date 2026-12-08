// Prints the prerendered CV pages (dist/cv/, dist/es/cv/, dist/gl/cv/) to
// PDF with headless Chromium, next to each page, and copies the English one
// to dist/resume.pdf so the old link keeps working. Run after `npm run build`.
// Needs a Chromium for Playwright: `npx playwright install chromium`.
import { copyFile, readdir } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";
import { chromium } from "playwright";
import { printCv } from "./cv-page.js";

const root = fileURLToPath(new URL("..", import.meta.url));
const distDir = `${root}dist/`;
const CV_DIR = "cv/";
const CV_PDF = "Iago-Porto-CV.pdf";
const LEGACY_PDF = "resume.pdf";
// Resume best practice: one page until there are ~10 years to tell.
const MAX_PAGES = 1;

/** Page objects in a PDF written by Chromium (not the /Pages tree nodes). */
const countPages = (pdf) =>
  pdf.toString("latin1").match(/\/Type\s*\/Page(?!s)/g)?.length ?? 0;

// Every folder of dist/ that holds a CV page: "" (English), "es/", "gl/".
const entries = await readdir(distDir, { recursive: true });
const langDirs = entries
  .filter((path) => path.endsWith(`${CV_DIR}index.html`))
  .map((path) => path.slice(0, -`${CV_DIR}index.html`.length))
  .sort();

const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  for (const langDir of langDirs) {
    const dir = `${distDir}${langDir}${CV_DIR}`;
    await page.goto(pathToFileURL(`${dir}index.html`).href, {
      waitUntil: "networkidle",
    });
    const pdf = await printCv(page, `${dir}${CV_PDF}`);
    const pages = countPages(pdf);
    if (pages > MAX_PAGES) {
      throw new Error(
        `${dir.slice(root.length)}${CV_PDF} has ${pages} pages: the CV must fit on ${MAX_PAGES}. ` +
          "Pick fewer bullets (cvDetails in src/jobs.js) or shorten the cv copy.",
      );
    }
    process.stdout.write(`Printed ${dir.slice(root.length)}${CV_PDF}\n`);
  }
} finally {
  await browser.close();
}

await copyFile(`${distDir}${CV_DIR}${CV_PDF}`, `${distDir}${LEGACY_PDF}`);
process.stdout.write(`Copied the English CV to dist/${LEGACY_PDF}\n`);
