import { describe, it, expect } from "vitest";
import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import { About } from "../../components/About";

const PARAGRAPHS = 5;

describe("<About />", () => {
  it("renders the section title", () => {
    render(<About />);
    expect(
      screen.getByRole("heading", { name: /about me/i }),
    ).toBeInTheDocument();
  });

  it("renders all paragraphs", () => {
    const { container } = render(<About />);
    expect(container.querySelectorAll("p")).toHaveLength(PARAGRAPHS);
  });

  it("mentions freelance availability", () => {
    render(<About />);
    expect(screen.getByText(/freelance projects/i)).toBeInTheDocument();
  });

  it("includes content about Technica Engineering", () => {
    render(<About />);
    expect(screen.getByText(/technica engineering/i)).toBeInTheDocument();
  });
});
