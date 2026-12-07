import { useI18n } from "../i18n/index.js";

export function Presentation() {
  const { t } = useI18n();
  const { role, taglineBefore, taglineStrong, taglineAfter, cta } =
    t.presentation;

  return (
    <section className="presentation">
      <h1>Iago Porto</h1>
      <h2>{role}</h2>
      <p>
        {taglineBefore}
        <strong>{taglineStrong}</strong>
        {taglineAfter}
      </p>
      <a className="availability" href="#services">
        <span className="availability-dot" aria-hidden="true" />
        {cta}
      </a>
    </section>
  );
}
