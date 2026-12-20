// Dev-server plugin: `npm run dev` has no prerender step, so without this
// /cv/ and its PDF would fall through to the single-page app. It renders the
// CV pages on each request and prints the PDF on demand with Playwright. It
// also serves /404.html, which only the build writes otherwise.
import { readFile } from "node:fs/promises";
import {
  cvDocument,
  fontsUrlFrom,
  printCv,
  readCvCss,
  readNotFoundCss,
} from "./cv-page.js";

const ENTRY = "/src/entry-server.jsx";
const SERVER_ERROR = 500;

export function cvDevServer() {
  return {
    name: "cv-dev-server",
    apply: "serve",
    configureServer(server) {
      const indexPath = `${server.config.root}/index.html`;

      async function renderPage(lang) {
        const { renderCv, cvHeadTags } = await server.ssrLoadModule(ENTRY);
        return cvDocument({
          lang,
          head: cvHeadTags(lang),
          body: renderCv(lang),
          css: await readCvCss(),
          fontsUrl: fontsUrlFrom(await readFile(indexPath, "utf8")),
        });
      }

      async function printPage(html) {
        const { chromium } = await import("playwright");
        const browser = await chromium.launch();
        try {
          const page = await browser.newPage();
          await page.setContent(html, { waitUntil: "networkidle" });
          return await printCv(page);
        } finally {
          await browser.close();
        }
      }

      server.middlewares.use(async (req, res, next) => {
        try {
          const { LANGUAGES, DEFAULT_LANG, cvPath, CV_PDF } =
            await server.ssrLoadModule(ENTRY);
          const pathname = new URL(req.url, "http://localhost").pathname;
          const lang = LANGUAGES.find((code) =>
            [cvPath(code), `${cvPath(code)}index.html`].includes(pathname),
          );
          const pdfLang =
            pathname === "/resume.pdf"
              ? DEFAULT_LANG
              : LANGUAGES.find(
                  (code) => pathname === `${cvPath(code)}${CV_PDF}`,
                );

          if (pathname === "/404.html") {
            const { renderNotFound, notFoundHeadTags, NOT_FOUND_SCRIPT } =
              await server.ssrLoadModule(ENTRY);
            res.setHeader("Content-Type", "text/html; charset=utf-8");
            res.end(
              cvDocument({
                lang: DEFAULT_LANG,
                head: notFoundHeadTags(NOT_FOUND_SCRIPT),
                body: renderNotFound(),
                css: await readNotFoundCss(),
                fontsUrl: fontsUrlFrom(await readFile(indexPath, "utf8")),
              }),
            );
          } else if (lang) {
            res.setHeader("Content-Type", "text/html; charset=utf-8");
            res.end(await renderPage(lang));
          } else if (pdfLang) {
            const pdf = await printPage(await renderPage(pdfLang));
            res.setHeader("Content-Type", "application/pdf");
            res.end(pdf);
          } else {
            next();
          }
        } catch (error) {
          server.config.logger.error(`[cv] ${error.message}`);
          res.writeHead(SERVER_ERROR, {
            "Content-Type": "text/plain; charset=utf-8",
          });
          res.end(
            `Could not build the CV: ${error.message}\n\n` +
              "For the PDF, install Playwright's Chromium once: npx playwright install chromium\n",
          );
        }
      });
    },
  };
}
