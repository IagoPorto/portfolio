import { useI18n } from "../i18n/index.js";
import { EMAIL } from "../contact.js";
import { FaGithub, FaLinkedin, FaEnvelope, FaFileAlt } from "react-icons/fa";

const ContactIcons = () => {
  const { t } = useI18n();
  return (
    <nav className="contact-icons" aria-label={t.contact.label}>
      <a
        href="https://github.com/IagoPorto"
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.contact.github}
      >
        <FaGithub className="icon" />
      </a>
      <a
        href="https://www.linkedin.com/in/iagoportomontes/"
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
        href="/resume.pdf"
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
