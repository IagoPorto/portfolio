import { render, screen, fireEvent } from "@testing-library/react";
import { Menu } from "../../components/Menu";
import { describe, it, vi, expect, beforeEach, afterEach } from "vitest";

const MENU_ITEMS = ["about", "services", "experience", "projects"];
const LABELS = ["About", "Services", "Experience", "Projects"];

describe("Menu", () => {
  let scrollIntoViewMock;

  beforeEach(() => {
    scrollIntoViewMock = vi.fn();
    MENU_ITEMS.forEach((id) => {
      const section = document.createElement("section");
      section.id = id;
      section.scrollIntoView = scrollIntoViewMock;
      section.getBoundingClientRect = vi.fn(() => ({
        top: 100,
        bottom: 300,
      }));
      document.body.appendChild(section);
    });
  });

  afterEach(() => {
    MENU_ITEMS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.remove();
    });
    vi.restoreAllMocks();
  });

  it("renders all menu items", () => {
    render(<Menu />);
    LABELS.forEach((label) => {
      expect(screen.getByRole("link", { name: label })).toBeInTheDocument();
    });
  });

  it("calls scrollIntoView when clicking a menu item", () => {
    render(<Menu />);
    const link = screen.getByRole("link", { name: "About" });
    fireEvent.click(link);
    expect(scrollIntoViewMock).toHaveBeenCalledWith({
      behavior: "smooth",
      block: "start",
    });
  });
});
