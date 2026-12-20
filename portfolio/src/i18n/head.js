// Builds the language-specific <head> tags. scripts/prerender.js swaps them in
// between the <!--i18n-head--> markers of index.html, once per language.
import {
  DEFAULT_LANG,
  DICTIONARIES,
  LANGUAGES,
  SITE_URL,
  pathForLang,
} from "./index.js";
import { cvPath } from "../cv/paths.js";

const ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" };
const escape = (text) => text.replace(/[&<>"]/g, (c) => ESCAPES[c]);

export function headTags(lang) {
  const { meta } = DICTIONARIES[lang];
  const url = `${SITE_URL}${pathForLang(lang)}`;
  const alternates = LANGUAGES.map(
    (code) =>
      `<link rel="alternate" hreflang="${code}" href="${SITE_URL}${pathForLang(code)}" />`,
  );
  const otherLocales = LANGUAGES.filter((code) => code !== lang).map(
    (code) =>
      `<meta property="og:locale:alternate" content="${DICTIONARIES[code].meta.ogLocale}" />`,
  );

  return [
    `<title>${escape(meta.title)}</title>`,
    `<meta name="description" content="${escape(meta.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    ...alternates,
    `<link rel="alternate" hreflang="x-default" href="${SITE_URL}${pathForLang(DEFAULT_LANG)}" />`,
    `<meta property="og:locale" content="${meta.ogLocale}" />`,
    ...otherLocales,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${escape(meta.title)}" />`,
    `<meta property="og:description" content="${escape(meta.socialDescription)}" />`,
    `<meta property="og:image:alt" content="${escape(meta.imageAlt)}" />`,
    `<meta name="twitter:title" content="${escape(meta.title)}" />`,
    `<meta name="twitter:description" content="${escape(meta.socialDescription)}" />`,
    `<meta name="twitter:image:alt" content="${escape(meta.imageAlt)}" />`,
  ].join("\n    ");
}

/** <head> tags of a language's CV page (/cv/, /es/cv/, /gl/cv/). */
export function cvHeadTags(lang) {
  const { cv } = DICTIONARIES[lang];
  const alternates = LANGUAGES.map(
    (code) =>
      `<link rel="alternate" hreflang="${code}" href="${SITE_URL}${cvPath(code)}" />`,
  );
  return [
    `<title>${escape(cv.title)}</title>`,
    `<meta name="description" content="${escape(cv.description)}" />`,
    `<link rel="canonical" href="${SITE_URL}${cvPath(lang)}" />`,
    ...alternates,
  ].join("\n    ");
}

/** <head> of the 404 page: English until NOT_FOUND_SCRIPT picks the language. */
export function notFoundHeadTags(script) {
  const { notFound } = DICTIONARIES[DEFAULT_LANG];
  return [
    `<title>${escape(notFound.title)}</title>`,
    `<meta name="robots" content="noindex" />`,
    `<script>${script}</script>`,
  ].join("\n    ");
}
