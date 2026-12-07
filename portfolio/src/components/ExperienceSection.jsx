import "./ExperienceSection.css";
import { Experience } from "./Experience";
import { useI18n } from "../i18n/index.js";

// Language-independent data; position, dates and details come from the
// dictionaries in src/i18n/, keyed by id.
const JOBS = [
  {
    id: "blueatlantiq",
    companyName: "BlueAtlantIQ",
    companyUrl: "https://blueatlantiq.com/es/",
  },
  {
    id: "technica",
    companyName: "Technica Engineering Spain",
    companyUrl: "https://www.technica-engineering.de/",
    technologies: [
      "Product Ownership",
      "Scrum",
      "SAFe",
      "DDD",
      "React",
      "TypeScript",
      "Python",
      "FastAPI",
      "Django",
      "PostgreSQL",
      "SQLite",
      "Docker",
      "GitLab CI",
    ],
  },
  {
    id: "imatia",
    companyName: "Imatia Innovation",
    companyUrl: "https://www.imatia.com/",
    technologies: ["Java", "Spring", "PostgreSQL", "Android", "OracleSQL"],
  },
];

export function ExperienceSection() {
  const { t } = useI18n();

  return (
    <section className="experience reveal" id="experience">
      <h2 className="section-title">{t.experience.title}</h2>

      {JOBS.map(({ id, companyName, companyUrl, technologies }) => {
        const job = t.experience.jobs[id];
        return (
          <Experience
            key={id}
            position={job.position}
            companyName={companyName}
            companyUrl={companyUrl}
            initDate={job.start}
            finalDate={job.end}
            note={job.note}
            details={job.details}
            technologies={technologies}
          />
        );
      })}
    </section>
  );
}
