import {
  DICTIONARIES,
  LANGUAGES,
  pathForLang,
  useI18n,
} from "../i18n/index.js";
import "./LanguageSwitcher.css";

// Plain links to each language's prerendered page, so switching works
// without JavaScript and crawlers can follow them.
export function LanguageSwitcher() {
  const { lang, t } = useI18n();

  return (
    <nav className="language-switcher" aria-label={t.languageSwitcher.label}>
      <ul>
        {LANGUAGES.map((code) => (
          <li key={code}>
            <a
              href={pathForLang(code)}
              hrefLang={code}
              lang={code}
              aria-current={code === lang ? "page" : undefined}
            >
              {DICTIONARIES[code].name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
