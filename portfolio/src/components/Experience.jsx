import PropTypes from "prop-types";
import "./Experience.css";
import { useI18n } from "../i18n/index.js";

export function Experience({
  companyName,
  companyUrl,
  position,
  initDate,
  finalDate,
  details,
  note,
  technologies = [],
}) {
  const { t } = useI18n();
  return (
    <article className="job">
      <h3>
        {position} {t.experience.at}{" "}
        <a href={companyUrl} target="_blank" rel="noopener noreferrer">
          {companyName}
        </a>
      </h3>
      <p className="job-date">
        {initDate} - {finalDate}
      </p>
      {note && <p className="job-note">{note}</p>}
      <ul>
        {details.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      {technologies.length > 0 && (
        <div className="tech-chips">
          {technologies.map((tech, index) => (
            <span key={index} className="chip">
              {tech}
            </span>
          ))}
        </div>
      )}
    </article>
  );
}

Experience.propTypes = {
  companyName: PropTypes.string.isRequired,
  companyUrl: PropTypes.string.isRequired,
  position: PropTypes.string.isRequired,
  initDate: PropTypes.string.isRequired,
  finalDate: PropTypes.string.isRequired,
  details: PropTypes.arrayOf(PropTypes.string).isRequired,
  note: PropTypes.string,
  technologies: PropTypes.arrayOf(PropTypes.string),
};
