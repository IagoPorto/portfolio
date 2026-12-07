import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import App from "../../App";
import {
  DICTIONARIES,
  LANGUAGES,
  langFromPath,
  pathForLang,
} from "../../i18n/index.js";
import { headTags } from "../../i18n/head.js";

const BASE = import.meta.env.BASE_URL;

/** Every key path in a dictionary, plus array lengths, so shapes can be compared. */
function shape(value, prefix = "") {
  if (Array.isArray(value)) {
    return [
      `${prefix}[${value.length}]`,
      ...value.flatMap((item, i) => shape(item, `${prefix}[${i}]`)),
    ];
  }
  if (value && typeof value === "object") {
    return Object.keys(value).flatMap((key) =>
      shape(value[key], prefix ? `${prefix}.${key}` : key),
    );
  }
  return [`${prefix}:${typeof value}`];
}

describe("i18n dictionaries", () => {
  it.each(LANGUAGES.filter((lang) => lang !== "en"))(
    "%s has exactly the same keys as English",
    (lang) => {
      expect(shape(DICTIONARIES[lang])).toEqual(shape(DICTIONARIES.en));
    },
  );
});

describe("language paths", () => {
  it("puts English at the base and the rest under /<lang>/", () => {
    expect(pathForLang("en")).toBe(BASE);
    expect(pathForLang("es")).toBe(`${BASE}es/`);
    expect(pathForLang("gl")).toBe(`${BASE}gl/`);
  });

  it("reads the language back from the path", () => {
    LANGUAGES.forEach((lang) => {
      expect(langFromPath(pathForLang(lang))).toBe(lang);
    });
    expect(langFromPath(`${BASE}unknown/`)).toBe("en");
  });
});

describe("headTags", () => {
  it("localizes the title and links every language", () => {
    const tags = headTags("gl");
    expect(tags).toContain(
      "<title>Iago Porto · Enxeñeiro de Software e Product Owner</title>",
    );
    expect(tags).toContain('<meta property="og:locale" content="gl_ES" />');
    LANGUAGES.forEach((lang) => {
      expect(tags).toContain(`hreflang="${lang}"`);
    });
    expect(tags).toContain('hreflang="x-default"');
  });

  it("escapes ampersands in attributes", () => {
    expect(headTags("en")).toContain(
      'content="Iago Porto · Software Engineer &amp; Product Owner"',
    );
  });
});

describe("App in Spanish", () => {
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  );

  it("renders the translated content", () => {
    render(<App lang="es" />);
    expect(
      screen.getByRole("heading", { level: 2, name: "Servicios" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Saltar al contenido" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Noviembre 2026 - Actualidad")).toBeInTheDocument();
  });
});
