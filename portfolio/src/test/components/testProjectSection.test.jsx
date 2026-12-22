import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ProjectsSection } from "../../components/ProjectsSection";

const CASE_STUDY_COUNT = 4;
const SIDE_PROJECT_COUNT = 5;

describe("ProjectsSection", () => {
  it("renders the section with case studies first, then side projects", () => {
    render(<ProjectsSection />);

    expect(
      screen.getByRole("heading", { level: 2, name: "Projects" }),
    ).toBeInTheDocument();
    const subtitles = screen
      .getAllByRole("heading", { level: 3 })
      .map((h) => h.textContent);
    expect(subtitles).toEqual(["Case studies", "Side projects"]);
  });

  it("tells each case study as problem, solution and result", () => {
    const { container } = render(<ProjectsSection />);

    const cases = container.querySelectorAll(".case-study");
    expect(cases).toHaveLength(CASE_STUDY_COUNT);
    cases.forEach((article) => {
      const labels = [...article.querySelectorAll("dt")].map(
        (dt) => dt.textContent,
      );
      expect(labels).toEqual(["Problem", "What I built", "Result"]);
    });
    expect(
      screen.getByRole("heading", {
        level: 4,
        name: "Cutting database query times in half",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Query runtimes cut by more than 50%."),
    ).toBeInTheDocument();
  });

  it("labels university projects and links each side project to GitHub", () => {
    const { container } = render(<ProjectsSection />);

    expect(container.querySelectorAll(".side-project")).toHaveLength(
      SIDE_PROJECT_COUNT,
    );
    expect(screen.getAllByText("University project")).toHaveLength(2);
    expect(
      screen.getByRole("link", { name: "AutoGuard source code on GitHub" }),
    ).toHaveAttribute("href", "https://github.com/IagoPorto/autoguard");
    expect(
      screen.getByRole("link", { name: "Firefly Drone source code on GitHub" }),
    ).toHaveAttribute("href", "https://github.com/IagoPorto/Dron-Firefly");
  });

  it("links Git Wrapped to the live site and its code, with a screenshot", () => {
    render(<ProjectsSection />);

    expect(screen.getByRole("link", { name: "Git Wrapped" })).toHaveAttribute(
      "href",
      "https://wrapped.iagoporto.com/",
    );
    expect(
      screen.getByRole("link", { name: "Try it: Git Wrapped" }),
    ).toHaveAttribute("href", "https://wrapped.iagoporto.com/");
    expect(
      screen.getByRole("link", { name: "Git Wrapped source code on GitHub" }),
    ).toHaveAttribute("href", "https://github.com/IagoPorto/git-wrapped-3d");
    expect(
      screen.getByRole("img", { name: /^Git Wrapped home page/ }),
    ).toHaveAttribute("src", "/projects/git-wrapped.webp");
  });

  it("links Anaquel to the live site and its code, with a screenshot", () => {
    render(<ProjectsSection />);

    expect(
      screen.getByRole("link", { name: "Try it: Anaquel" }),
    ).toHaveAttribute("href", "https://anaquel.iagoporto.com/");
    expect(
      screen.getByRole("link", { name: "Anaquel source code on GitHub" }),
    ).toHaveAttribute("href", "https://github.com/IagoPorto/anaquel");
    expect(
      screen.getByRole("img", { name: /^Anaquel with Moby-Dick open/ }),
    ).toHaveAttribute("src", "/projects/anaquel.webp");
  });

  it("links 128 to the live site only: its code is not public", () => {
    render(<ProjectsSection />);

    expect(screen.getByRole("link", { name: "128" })).toHaveAttribute(
      "href",
      "https://128.iagoporto.com/",
    );
    expect(screen.getByRole("link", { name: "Try it: 128" })).toHaveAttribute(
      "href",
      "https://128.iagoporto.com/",
    );
    expect(
      screen.queryByRole("link", { name: "128 source code on GitHub" }),
    ).not.toBeInTheDocument();
    expect(screen.getByRole("img", { name: /^The 128 logo/ })).toHaveAttribute(
      "src",
      "/projects/128.webp",
    );
  });

  it("does not show a 'Coming soon' placeholder", () => {
    render(<ProjectsSection />);
    expect(screen.queryByText(/coming soon/i)).not.toBeInTheDocument();
  });
});
