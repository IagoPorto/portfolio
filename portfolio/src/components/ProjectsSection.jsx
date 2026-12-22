import { CaseStudy } from "./CaseStudy";
import { useI18n } from "../i18n/index.js";
import "./ProjectsSection.css";

// Language-independent data; the text comes from src/i18n/, keyed by id.
const CASE_STUDIES = [
  {
    id: "testingPlatform",
    technologies: [
      "React",
      "TypeScript",
      "Python",
      "FastAPI",
      "Django",
      "Docker",
    ],
  },
  {
    id: "mcpServer",
    technologies: ["Model Context Protocol", "AI assistants"],
  },
  { id: "sqlTuning", technologies: ["Oracle", "PostgreSQL", "Liquibase"] },
  { id: "plateOcr", technologies: ["C++", "OCR", "Java", "Spring"] },
];

// `liveUrl` is the live site and `sourceUrl` the public repository; a project
// has at least one. The name links to the live site when there is one.
const SIDE_PROJECTS = [
  {
    id: "oneTwoEight",
    name: "128",
    liveUrl: "https://128.iagoporto.com/",
    image: { src: "/projects/128.webp", width: 1200, height: 630 },
    technologies: ["React", "TypeScript", "Vite", "Cloudflare"],
  },
  {
    id: "anaquel",
    name: "Anaquel",
    liveUrl: "https://anaquel.iagoporto.com/",
    sourceUrl: "https://github.com/IagoPorto/anaquel",
    image: { src: "/projects/anaquel.webp", width: 1400, height: 875 },
    technologies: ["Astro", "TypeScript", "Docker", "calibre"],
  },
  {
    id: "gitWrapped",
    name: "Git Wrapped",
    liveUrl: "https://wrapped.iagoporto.com/",
    sourceUrl: "https://github.com/IagoPorto/git-wrapped-3d",
    image: { src: "/projects/git-wrapped.webp", width: 1400, height: 875 },
    technologies: ["Astro", "TypeScript", "Three.js", "Cloudflare Workers"],
  },
  {
    id: "autoguard",
    name: "AutoGuard",
    sourceUrl: "https://github.com/IagoPorto/autoguard",
    technologies: ["Android", "Java", "MediaPipe"],
  },
  {
    id: "firefly",
    name: "Firefly Drone",
    sourceUrl: "https://github.com/IagoPorto/Dron-Firefly",
    technologies: ["C++", "Raspberry Pi", "Zenoh"],
  },
];

export function ProjectsSection() {
  const { t } = useI18n();
  const p = t.projects;

  return (
    <section className="projects reveal" id="projects">
      <h2 className="section-title">{p.title}</h2>

      <h3 className="projects-subtitle">{p.caseStudiesTitle}</h3>
      <p className="projects-intro">{p.caseStudiesIntro}</p>
      {CASE_STUDIES.map(({ id, technologies }) => (
        <CaseStudy
          key={id}
          technologies={technologies}
          {...p.caseStudies[id]}
        />
      ))}

      <h3 className="projects-subtitle">{p.sideProjectsTitle}</h3>
      <ul className="side-projects">
        {SIDE_PROJECTS.map(
          ({ id, name, liveUrl, sourceUrl, image, technologies }) => {
            const project = p.sideProjects[id];
            return (
              <li key={id} className="side-project">
                <h4>
                  <a
                    href={liveUrl ?? sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={liveUrl ? undefined : p.sourceCode(name)}
                  >
                    {name}
                  </a>
                </h4>
                <span className="side-project-label">{project.label}</span>
                <p>{project.description}</p>
                <p className="side-project-stack">{technologies.join(" · ")}</p>
                {liveUrl && (
                  <p className="side-project-links">
                    <a
                      className="side-project-try"
                      href={liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={p.tryProject(name)}
                    >
                      {p.tryLink} <span aria-hidden="true">→</span>
                    </a>
                    {sourceUrl && (
                      <a
                        href={sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={p.sourceCode(name)}
                      >
                        {p.sourceLink}
                      </a>
                    )}
                  </p>
                )}
                {image && (
                  <img
                    className="side-project-image"
                    src={image.src}
                    width={image.width}
                    height={image.height}
                    alt={project.imageAlt}
                    loading="lazy"
                    decoding="async"
                  />
                )}
              </li>
            );
          },
        )}
      </ul>
    </section>
  );
}
