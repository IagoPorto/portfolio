import PropTypes from "prop-types";
import { useI18n } from "../i18n/index.js";

export function CaseStudy({
  context,
  title,
  problem,
  solution,
  result,
  technologies,
}) {
  const { t } = useI18n();
  const steps = [
    [t.projects.problemLabel, problem],
    [t.projects.solutionLabel, solution],
    [t.projects.resultLabel, result],
  ];

  return (
    <article className="case-study">
      <p className="case-context">{context}</p>
      <h4>{title}</h4>
      <dl className="case-steps">
        {steps.map(([label, text]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>
      <div className="tech-chips">
        {technologies.map((tech) => (
          <span key={tech} className="chip">
            {tech}
          </span>
        ))}
      </div>
    </article>
  );
}

CaseStudy.propTypes = {
  context: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  problem: PropTypes.string.isRequired,
  solution: PropTypes.string.isRequired,
  result: PropTypes.string.isRequired,
  technologies: PropTypes.arrayOf(PropTypes.string).isRequired,
};
