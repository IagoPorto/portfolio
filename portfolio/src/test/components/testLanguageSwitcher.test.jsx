import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { LanguageSwitcher } from "../../components/LanguageSwitcher";
import { DICTIONARIES, I18nContext } from "../../i18n/index.js";

const BASE = import.meta.env.BASE_URL;

function renderIn(lang) {
  return render(
    <I18nContext.Provider value={{ lang, t: DICTIONARIES[lang] }}>
      <LanguageSwitcher />
    </I18nContext.Provider>,
  );
}

describe("LanguageSwitcher", () => {
  it("links to every language's page", () => {
    renderIn("en");
    expect(screen.getByRole("link", { name: "English" })).toHaveAttribute(
      "href",
      BASE,
    );
    expect(screen.getByRole("link", { name: "Español" })).toHaveAttribute(
      "href",
      `${BASE}es/`,
    );
    expect(screen.getByRole("link", { name: "Galego" })).toHaveAttribute(
      "href",
      `${BASE}gl/`,
    );
  });

  it("marks the current language and labels the nav in it", () => {
    renderIn("gl");
    expect(
      screen.getByRole("navigation", { name: "Idioma" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Galego" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(screen.getByRole("link", { name: "English" })).not.toHaveAttribute(
      "aria-current",
    );
  });
});
