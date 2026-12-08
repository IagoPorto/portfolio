import { pathForLang } from "../i18n/index.js";

// The CV lives next to each language's page: /cv/, /es/cv/, /gl/cv/.
// scripts/cv-pdf.js prints each one to CV_PDF inside the same folder.
export const CV_DIR = "cv/";
export const CV_PDF = "Iago-Porto-CV.pdf";

export const cvPath = (lang) => `${pathForLang(lang)}${CV_DIR}`;
export const cvPdfPath = (lang) => `${cvPath(lang)}${CV_PDF}`;
