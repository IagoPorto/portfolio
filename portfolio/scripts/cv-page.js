// Builds the CV's HTML document and prints it to PDF. Shared by the build
// (scripts/prerender.js, scripts/cv-pdf.js) and the dev server
// (scripts/vite-cv-dev.js), so both serve the same page and the same PDF.
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const FONTS_LINK = /href="(https:\/\/fonts\.googleapis\.com\/css2\?[^"]+)"/;

/** The site's Google Fonts stylesheet, read from index.html. */
export function fontsUrlFrom(indexHtml) {
  const url = indexHtml.match(FONTS_LINK)?.[1];
  if (!url) throw new Error("Missing the Google Fonts link in index.html");
  return url;
}

export const readCvCss = () => readFile(`${root}src/cv/cv.css`, "utf8");
export const readNotFoundCss = () =>
  readFile(`${root}src/notFound/notFound.css`, "utf8");

/**
 * A complete static page (the CV, the 404): `head` and `body` come from the
 * SSR entry.
 */
export function cvDocument({
  lang,
  head,
  body,
  css,
  fontsUrl,
  analytics = "",
}) {
  return `<!doctype html>
<html lang="${lang}">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    ${head}
    <meta name="theme-color" content="#101112" />
    <link rel="icon" href="/favicon.ico" sizes="48x48" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link rel="stylesheet" href="${fontsUrl}" />
    <style>
${css}    </style>
  </head>
  <body>
    ${body}
  ${analytics}</body>
</html>
`;
}

/** Prints the page open in a Playwright `page` to an A4 PDF; returns its bytes. */
export async function printCv(page, path) {
  await page.evaluate(() => document.fonts.ready);
  return page.pdf({
    path,
    preferCSSPageSize: true,
    printBackground: true,
    tagged: true,
    outline: true,
  });
}
