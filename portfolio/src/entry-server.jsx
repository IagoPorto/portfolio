/* eslint-disable react-refresh/only-export-components -- SSR entry, never hot-reloaded */
import { StrictMode } from "react";
import { renderToStaticMarkup, renderToString } from "react-dom/server";
import App from "./App.jsx";
import { Cv } from "./cv/Cv.jsx";

export { headTags, cvHeadTags } from "./i18n/head.js";
export { cvPath, CV_PDF } from "./cv/paths.js";
export { LANGUAGES, DEFAULT_LANG } from "./i18n/index.js";

export function render(lang) {
  return renderToString(
    <StrictMode>
      <App lang={lang} />
    </StrictMode>,
  );
}

/** Static HTML of the CV: no hydration, it ships without JavaScript. */
export function renderCv(lang) {
  return renderToStaticMarkup(<Cv lang={lang} />);
}
