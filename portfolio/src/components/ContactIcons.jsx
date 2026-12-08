import { useI18n } from "../i18n/index.js";
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from "../contact.js";
import { cvPdfPath } from "../cv/paths.js";
import { FaGithub, FaLinkedin, FaEnvelope, FaFileAlt } from "react-icons/fa";

const ContactIcons = () => {
  const { lang, t } = useI18n();
  return (
    <nav className="contact-icons" aria-label={t.contact.label}>
      <a
        href={GITHUB_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.contact.github}
      >
        <FaGithub className="icon" />
      </a>
      <a
        href={LINKEDIN_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.contact.linkedin}
      >
        <FaLinkedin className="icon" />
      </a>
      <a href={`mailto:${EMAIL}`} aria-label={t.contact.email}>
        <FaEnvelope className="icon" />
      </a>
      <a
        href={cvPdfPath(lang)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.contact.resume}
        title={t.contact.resume}
        type="application/pdf"
      >
        <FaFileAlt className="icon" />
      </a>
    </nav>
  );
};

export default ContactIcons;
