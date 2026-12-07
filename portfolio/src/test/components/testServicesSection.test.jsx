import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { ServicesSection } from "../../components/ServicesSection";

const SERVICE_COUNT = 4;
const STEP_COUNT = 4;

describe("ServicesSection", () => {
  it("renders the section heading with the services id", () => {
    const { container } = render(<ServicesSection />);
    expect(
      screen.getByRole("heading", { level: 2, name: "Services" }),
    ).toBeInTheDocument();
    expect(container.querySelector("section#services")).toBeInTheDocument();
  });

  it("lists every service and every step of the process", () => {
    render(<ServicesSection />);
    const [services, steps] = screen.getAllByRole("list");
    expect(services.querySelectorAll("li")).toHaveLength(SERVICE_COUNT);
    expect(steps.querySelectorAll("li")).toHaveLength(STEP_COUNT);
    expect(
      screen.getByRole("heading", { level: 3, name: "AI integration" }),
    ).toBeInTheDocument();
  });

  it("links the call to action to an email with a subject", () => {
    render(<ServicesSection />);
    expect(screen.getByRole("link", { name: "Let's talk" })).toHaveAttribute(
      "href",
      "mailto:iagoportomontes@gmail.com?subject=Freelance%20project",
    );
  });
});
