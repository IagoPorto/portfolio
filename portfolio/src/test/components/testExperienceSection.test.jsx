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
        "Joined as a Software Engineer and took on the Product Owner role in August 2026.",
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
      bullets.filter((text) => text.includes("hero moments")),
    ).toHaveLength(1);
  });

  it("renders all details for Imatia Innovation", () => {
    render(<ExperienceSection />);

    const imatiaDetails = [
      "Designed and deployed Java/Spring microservices and REST APIs for industrial automation.",
      "Fine-tuned Oracle & PostgreSQL queries and managed schema changes via Liquibase.",
      "Developed a C++ OCR microservice for license-plate detection, integrated via Spring.",
      "Cut SQL runtimes by over 50% and polished Android app workflows for better UX.",
    ];
    imatiaDetails.forEach((detail) => {
      expect(screen.getByText(detail)).toBeInTheDocument();
    });
  });
});
