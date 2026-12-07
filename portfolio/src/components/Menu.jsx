import { useState, useEffect } from "react";
import { useI18n } from "../i18n/index.js";

const MENU_ITEMS = ["about", "services", "projects", "experience"];
// A section is active when it crosses the line a third of the way down.
const ACTIVE_LINE_DIVISOR = 3;

export function Menu() {
  const [activeSection, setActiveSection] = useState("");
  const [open, setOpen] = useState(false);
  const { t } = useI18n();

  useEffect(() => {
    const handleScroll = () => {
      let currentSection = "";
      MENU_ITEMS.forEach((id) => {
        const section = document.getElementById(id);
        if (section) {
          const rect = section.getBoundingClientRect();
          const line = window.innerHeight / ACTIVE_LINE_DIVISOR;
          if (rect.top <= line && rect.bottom >= line) {
            currentSection = id;
          }
        }
      });
      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = (id, event) => {
    event.preventDefault();
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setOpen(false);
  };

  return (
    <nav className={`menu ${open ? "open" : ""}`} aria-label={t.menu.label}>
      <button
        type="button"
        className="hamburger"
        aria-label={t.menu.toggle}
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span />
        <span />
        <span />
      </button>
      <ul className={open ? "open" : ""}>
        {MENU_ITEMS.map((id) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className={`menu-item ${activeSection === id ? "active" : ""}`}
              aria-current={activeSection === id ? "location" : undefined}
              onClick={(e) => handleClick(id, e)}
            >
              {t.menu.items[id]}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
