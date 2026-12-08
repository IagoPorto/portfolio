import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { ExperienceSection } from "../../components/ExperienceSection";

const JOB_COUNT = 3;

describe("ExperienceSection", () => {
  it("renders the section with a proper heading", () => {
    render(<ExperienceSection />);
    expect(
      screen.getByRole("heading", { level: 2, name: /experience/i }),
    ).toBeInTheDocument();
  });

  it("renders three jobs, current job first", () => {
    render(<ExperienceSection />);

    const jobHeadings = screen.getAllByRole("heading", { level: 3 });
    expect(jobHeadings).toHaveLength(JOB_COUNT);
    expect(jobHeadings[0]).toHaveTextContent(/BlueAtlantIQ/);
    expect(jobHeadings[1]).toHaveTextContent(/Technica Engineering Spain/);
    expect(jobHeadings[2]).toHaveTextContent(/Imatia Innovation/);
  });

  it("renders the BlueAtlantIQ role", () => {
    render(<ExperienceSection />);

    expect(screen.getByText("BlueAtlantIQ")).toHaveAttribute(
      "href",
      "https://blueatlantiq.com/es/",
    );
    expect(screen.getByText(/Develop TunaView/)).toBeInTheDocument();
    expect(screen.getByText(/Blue Edge agent/)).toBeInTheDocument();
  });

  it("shows Technica as one role with its progression", () => {
    render(<ExperienceSection />);

    expect(screen.getByText("April 2025 - October 2026")).toBeInTheDocument();
    expect(
      screen.getByText(
        "Joined as a Software Engineer and was promoted to Product Owner in August 2026, while staying an active engineer on the team.",
      ),
    ).toBeInTheDocument();
    expect(screen.getByText(/full-stack testing platform/)).toBeInTheDocument();
    expect(
      screen.getByText(/MCP \(Model Context Protocol\)/),
    ).toBeInTheDocument();
  });

  it("does not repeat any bullet point", () => {
    const { container } = render(<ExperienceSection />);
    const bullets = [...container.querySelectorAll("li")].map(
      (li) => li.textContent,
    );
    expect(new Set(bullets).size).toBe(bullets.length);
    expect(
      bullets.filter((text) => text.includes("Stryker mutation testing")),
    ).toHaveLength(1);
  });

  it("renders all details for Imatia Innovation", () => {
    render(<ExperienceSection />);

    const imatiaDetails = [
      "Built Java Spring Boot REST APIs connecting 7,000+ devices to optimize real-time logistics routing.",
      "Cut SQL runtimes by more than 50% by tuning Oracle and PostgreSQL queries in legacy codebases, managing schema changes with Liquibase and steadily reducing technical debt.",
      "Developed a C++ OCR microservice for license-plate recognition, integrated via Spring, reducing reliance on third-party vendors.",
      "Built real-time monitoring panels in JavaFX and Android to visualize system health.",
    ];
    imatiaDetails.forEach((detail) => {
      expect(screen.getByText(detail)).toBeInTheDocument();
    });
  });
});
