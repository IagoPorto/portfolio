import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { langFromPath } from "./i18n/index.js";

// The language comes from the URL (/portfolio/, /portfolio/es/, /portfolio/gl/),
// the same way scripts/prerender.js picked it, so hydration matches.
const lang = langFromPath(window.location.pathname);
document.documentElement.lang = lang;

const container = document.getElementById("root");
const app = (
  <StrictMode>
    <App lang={lang} />
  </StrictMode>
);

// Production builds ship prerendered HTML (see scripts/prerender.js): hydrate it.
if (container.firstElementChild) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
