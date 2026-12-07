import { useI18n } from "../i18n/index.js";
import "./ServicesSection.css";

const EMAIL = "iagoportomontes@gmail.com";
const SERVICE_IDS = ["webApps", "automation", "ai", "product"];

export function ServicesSection() {
  const { t } = useI18n();
  const s = t.services;
  const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(s.emailSubject)}`;

  return (
    <section className="services reveal" id="services">
      <h2 className="section-title">{s.title}</h2>
      <p className="services-intro">{s.intro}</p>

      <ul className="service-list">
        {SERVICE_IDS.map((id) => (
          <li key={id} className="service">
            <h3>{s.items[id].title}</h3>
            <p>{s.items[id].description}</p>
          </li>
        ))}
      </ul>

      <h3 className="process-title">{s.processTitle}</h3>
      <ol className="process">
        {s.steps.map((step) => (
          <li key={step.title}>
            <strong>{step.title}</strong>
            <span>{step.description}</span>
          </li>
        ))}
      </ol>

      <div className="services-cta">
        <div>
          <p className="services-cta-title">{s.ctaTitle}</p>
          <p className="services-cta-text">{s.ctaText}</p>
        </div>
        <a className="cta-button" href={mailto}>
          {s.ctaButton}
        </a>
      </div>
    </section>
  );
}
