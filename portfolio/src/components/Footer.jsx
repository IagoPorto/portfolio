import "./Footer.css";
import { FaHeart } from "react-icons/fa";
import { useI18n } from "../i18n/index.js";

export default function Footer() {
  const { t } = useI18n();
  return (
    <footer className="footer">
      <p className="footer-text">
        {t.footer.compiledWith}{" "}
        <a
          href="https://github.com/IagoPorto/portfolio"
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.footer.viewSource}
        >
          <FaHeart className="icon" />
        </a>{" "}
        {t.footer.andCaffeine}
      </p>
      <p className="footer-copy">&copy; 2026 Iago Porto. {t.footer.rights}</p>
    </footer>
  );
}
