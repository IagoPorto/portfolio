import { createContext, useContext } from "react";
import en from "./en.js";
import es from "./es.js";
import gl from "./gl.js";

export const DEFAULT_LANG = "en";
export const DICTIONARIES = { en, es, gl };
export const LANGUAGES = Object.keys(DICTIONARIES);
export const SITE_URL = "https://iagoporto.github.io";

const BASE = import.meta.env.BASE_URL;

/** Path of a language's page: English lives at the base, the rest under /<lang>/. */
export function pathForLang(lang) {
  return lang === DEFAULT_LANG ? BASE : `${BASE}${lang}/`;
}

/** Language of the page at `pathname`, falling back to English. */
export function langFromPath(pathname) {
  const [first] = pathname.slice(BASE.length).split("/");
  return LANGUAGES.includes(first) ? first : DEFAULT_LANG;
}

export const I18nContext = createContext({
  lang: DEFAULT_LANG,
  t: DICTIONARIES[DEFAULT_LANG],
});

/** @returns {{ lang: string, t: typeof en }} */
export function useI18n() {
  return useContext(I18nContext);
}
