import PropTypes from "prop-types";
import { DICTIONARIES, SITE_URL, pathForLang } from "../i18n/index.js";
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from "../contact.js";
import { JOBS } from "../jobs.js";
import { CV_PDF } from "./paths.js";

const strip = (url) =>
  url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

/**
 * The CV, built from the same dictionaries as the site. scripts/prerender.js
 * renders it to static HTML (no hydration, no JavaScript) at /cv/, /es/cv/
 * and /gl/cv/, and scripts/cv-pdf.js prints each page to a PDF.
 */
export function Cv({ lang }) {
  const t = DICTIONARIES[lang];
  const { cv } = t;
  const siteUrl = `${SITE_URL}${pathForLang(lang)}`;

  return (
    <>
      <nav className="cv-toolbar" aria-label={cv.title}>
        <a href={pathForLang(lang)}>← {cv.back}</a>
        <a href={CV_PDF} download>
          {cv.download}
        </a>
      </nav>

      <main className="cv">
        <header className="cv-header">
          <h1>Iago Porto</h1>
          <p className="cv-headline">{cv.headline}</p>
          <ul className="cv-contact">
            <li>{cv.location}</li>
            <li>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </li>
            <li>
              <a href={siteUrl}>{strip(siteUrl)}</a>
            </li>
            <li>
              <a href={LINKEDIN_URL}>{strip(LINKEDIN_URL)}</a>
            </li>
            <li>
              <a href={GITHUB_URL}>{strip(GITHUB_URL)}</a>
            </li>
          </ul>
        </header>

        <section>
          <h2>{cv.sections.profile}</h2>
          <p>{cv.profile}</p>
        </section>

        <section>
          <h2>{cv.sections.experience}</h2>
          {JOBS.map(({ id, companyName, companyUrl, cvDetails }) => {
            const job = t.experience.jobs[id];
            const details = cvDetails.map((index) => job.details[index]);
            return (
              <article key={id} className="cv-entry">
                <div className="cv-entry-head">
                  <h3>
                    {job.position} · <a href={companyUrl}>{companyName}</a>
                  </h3>
                  <p className="cv-dates">
                    {job.start} – {job.end}
                  </p>
                </div>
                {job.note && <p className="cv-note">{job.note}</p>}
                <ul>
                  {details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </section>

        <section>
          <h2>{cv.sections.education}</h2>
          {cv.education.map((item) => (
            <article key={item.school} className="cv-entry">
              <div className="cv-entry-head">
                <h3>
                  {item.degree} · {item.school}
                </h3>
                <p className="cv-dates">
                  {item.start} – {item.end}
                </p>
              </div>
            </article>
          ))}
        </section>

        <section>
          <h2>{cv.sections.skills}</h2>
          <dl className="cv-skills">
            {cv.skills.map((group) => (
              <div key={group.label}>
                <dt>{group.label}</dt>
                <dd>{group.items}</dd>
              </div>
            ))}
            <div>
              <dt>{cv.sections.languages}</dt>
              <dd>{cv.languages}</dd>
            </div>
          </dl>
        </section>
      </main>
    </>
  );
}

Cv.propTypes = {
  lang: PropTypes.string.isRequired,
};
