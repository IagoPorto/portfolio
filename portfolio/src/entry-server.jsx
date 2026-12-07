/* eslint-disable react-refresh/only-export-components -- SSR entry, never hot-reloaded */
import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App.jsx";

export { headTags } from "./i18n/head.js";
export { LANGUAGES, DEFAULT_LANG } from "./i18n/index.js";

export function render(lang) {
  return renderToString(
    <StrictMode>
      <App lang={lang} />
    </StrictMode>,
  );
}
