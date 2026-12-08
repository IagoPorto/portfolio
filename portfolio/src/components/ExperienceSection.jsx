import "./ExperienceSection.css";
import { Experience } from "./Experience";
import { useI18n } from "../i18n/index.js";
import { JOBS } from "../jobs.js";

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
