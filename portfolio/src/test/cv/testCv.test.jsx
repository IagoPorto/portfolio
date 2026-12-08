import { render, screen, within } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { Cv } from "../../cv/Cv.jsx";
import { cvPath, cvPdfPath } from "../../cv/paths.js";
import { DICTIONARIES, LANGUAGES } from "../../i18n/index.js";
import { EMAIL } from "../../contact.js";
import { JOBS } from "../../jobs.js";

const PHONE = /\+?\d[\d\s]{8,}\d/;
const MAX_TITLE_LENGTH = 30;

describe("Cv", () => {
  it.each(LANGUAGES)("renders every section and job in %s", (lang) => {
    const t = DICTIONARIES[lang];
    render(<Cv lang={lang} />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Iago Porto" }),
    ).toBeInTheDocument();
    const { languages, ...sections } = t.cv.sections;
    Object.values(sections).forEach((title) => {
      expect(
        screen.getByRole("heading", { level: 2, name: title }),
      ).toBeInTheDocument();
    });
    expect(screen.getByText(languages).tagName).toBe("DT");
    JOBS.forEach(({ id, companyName, cvDetails }) => {
      const job = t.experience.jobs[id];
      const heading = screen.getByRole("heading", {
        level: 3,
        name: `${job.position} · ${companyName}`,
      });
      const entry = heading.closest("article");
      const items = within(entry)
        .getAllByRole("listitem")
        .map((li) => li.textContent);
      expect(items).toEqual(cvDetails.map((index) => job.details[index]));
    });
  });

  it("links the email and the PDF next to the page", () => {
    render(<Cv lang="es" />);
    expect(screen.getByRole("link", { name: EMAIL })).toHaveAttribute(
      "href",
      `mailto:${EMAIL}`,
    );
    expect(
      screen.getByRole("link", { name: DICTIONARIES.es.cv.download }),
    ).toHaveAttribute("href", "Iago-Porto-CV.pdf");
  });

  it.each(LANGUAGES)("never shows a phone number in %s", (lang) => {
    const text = renderToStaticMarkup(<Cv lang={lang} />).replace(
      /<[^>]+>/g,
      " ",
    );
    expect(text).not.toMatch(PHONE);
  });
});

describe("CV copy", () => {
  it.each(LANGUAGES)("keeps section titles short in %s", (lang) => {
    Object.values(DICTIONARIES[lang].cv.sections).forEach((title) => {
      expect(title.length).toBeLessThanOrEqual(MAX_TITLE_LENGTH);
    });
  });

  it.each(LANGUAGES)("opens the profile with the current job in %s", (lang) => {
    expect(DICTIONARIES[lang].cv.profile).toMatch(/^[^.]*BlueAtlantIQ/);
  });
});

describe("CV paths", () => {
  it("puts each CV next to its language's page", () => {
    expect(cvPath("en")).toBe("/cv/");
    expect(cvPath("gl")).toBe("/gl/cv/");
    expect(cvPdfPath("es")).toBe("/es/cv/Iago-Porto-CV.pdf");
  });
});
