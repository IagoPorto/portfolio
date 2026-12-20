import {
  DEFAULT_LANG,
  DICTIONARIES,
  LANGUAGES,
  pathForLang,
} from "../i18n/index.js";
import { EMAIL } from "../contact.js";

/**
 * The 404 page. GitHub Pages serves one /404.html for every missing path, in
 * any language, so it holds the message in all of them: the script in its
 * <head> (NOT_FOUND_SCRIPT) sets <html lang> from the path, and CSS shows the
 * matching one. Without JavaScript the English one shows.
 */
export function NotFound() {
  return (
    <main className="not-found-page">
      {LANGUAGES.map((lang) => {
        const t = DICTIONARIES[lang].notFound;
        const home = pathForLang(lang);
        return (
          <section
            key={lang}
            lang={lang}
            className="not-found"
            data-title={t.title}
          >
            <p className="nf-terminal" aria-hidden="true">
              <span className="nf-prompt">&gt; GET </span>
              <span className="nf-path" />
              <br />
              <span className="nf-error">{t.code}</span>
              <span className="nf-cursor">_</span>
            </p>
            <h1>{t.heading}</h1>
            <p className="nf-text">{t.text}</p>
            <ul className="nf-links">
              <li>
                <a className="nf-primary" href={home}>
                  {t.home}
                </a>
              </li>
              <li>
                <a href={`${home}#projects`}>{t.projects}</a>
              </li>
              <li>
                <a href={`mailto:${EMAIL}`}>{t.contact}</a>
              </li>
            </ul>
          </section>
        );
      })}
    </main>
  );
}

/**
 * Runs in <head> before the page paints: picks the language from the path
 * (/es/…, /gl/…, English otherwise), then fills in the requested path and the
 * title once the body is there.
 */
export const NOT_FOUND_SCRIPT = `(function () {
  var langs = ${JSON.stringify(LANGUAGES)};
  var first = location.pathname.split("/")[1];
  var lang = langs.indexOf(first) >= 0 ? first : "${DEFAULT_LANG}";
  document.documentElement.lang = lang;
  document.addEventListener("DOMContentLoaded", function () {
    var section = document.querySelector('.not-found[lang="' + lang + '"]');
    if (section) document.title = section.getAttribute("data-title");
    document.querySelectorAll(".nf-path").forEach(function (el) {
      var path = location.pathname;
      try {
        path = decodeURI(path);
      } catch (error) {}
      el.textContent = path;
    });
  });
})();`;
