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

const SIDE_PROJECTS = [
  {
    id: "autoguard",
    name: "AutoGuard",
    url: "https://github.com/IagoPorto/autoguard",
    technologies: ["Android", "Java", "MediaPipe"],
  },
  {
    id: "firefly",
    name: "Firefly Drone",
    url: "https://github.com/IagoPorto/Dron-Firefly",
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
        {SIDE_PROJECTS.map(({ id, name, url, technologies }) => {
          const project = p.sideProjects[id];
          return (
            <li key={id} className="side-project">
              <h4>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={p.sourceCode(name)}
                >
                  {name}
                </a>
              </h4>
              <span className="side-project-label">{project.label}</span>
              <p>{project.description}</p>
              <p className="side-project-stack">{technologies.join(" · ")}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
