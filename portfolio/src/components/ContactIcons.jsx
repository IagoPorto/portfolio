import { FaGithub, FaLinkedin, FaEnvelope, FaFileAlt } from "react-icons/fa";

const ContactIcons = () => {
  return (
    <nav className="contact-icons" aria-label="Contact">
      <a
        href="https://github.com/IagoPorto"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub profile"
      >
        <FaGithub className="icon" />
      </a>
      <a
        href="https://www.linkedin.com/in/iagoportomontes/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn profile"
      >
        <FaLinkedin className="icon" />
      </a>
      <a
        href="mailto:iagoportomontes@gmail.com"
        aria-label="Email iagoportomontes@gmail.com"
      >
        <FaEnvelope className="icon" />
      </a>
      <a
        href="/portfolio/resume.pdf"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Resume (PDF)"
        title="Resume (PDF)"
        type="application/pdf"
      >
        <FaFileAlt className="icon" />
      </a>
    </nav>
  );
};

export default ContactIcons;
