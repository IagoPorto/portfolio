import { useI18n } from "../i18n/index.js";

export function About() {
  const { t } = useI18n();

  return (
    <section id="about" className="reveal">
      <h2 className="section-title">{t.about.title}</h2>
      {t.about.paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </section>
  );
}
