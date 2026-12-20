import { describe, it, expect } from "vitest";
import { render, within } from "@testing-library/react";
import { NotFound, NOT_FOUND_SCRIPT } from "../../notFound/NotFound";

describe("NotFound", () => {
  it("holds the message in every language", () => {
    const { container } = render(<NotFound />);

    const langs = [...container.querySelectorAll(".not-found")].map(
      (section) => section.lang,
    );
    expect(langs).toEqual(["en", "es", "gl"]);
  });

  it("links back to each language's home, projects and email", () => {
    const { container } = render(<NotFound />);
    const spanish = within(container.querySelector('.not-found[lang="es"]'));

    expect(
      spanish.getByRole("heading", { level: 1, name: "Esta página no existe" }),
    ).toBeInTheDocument();
    expect(
      spanish.getByRole("link", { name: "Volver a la página principal" }),
    ).toHaveAttribute("href", "/es/");
    expect(
      spanish.getByRole("link", { name: "Ver mis proyectos" }),
    ).toHaveAttribute("href", "/es/#projects");
    expect(spanish.getByRole("link", { name: "Escríbeme" })).toHaveAttribute(
      "href",
      "mailto:hola@iagoporto.com",
    );
  });

  it("picks the language from the path, English otherwise", () => {
    expect(NOT_FOUND_SCRIPT).toContain('["en","es","gl"]');
    expect(NOT_FOUND_SCRIPT).toContain(': "en";');
  });
});
