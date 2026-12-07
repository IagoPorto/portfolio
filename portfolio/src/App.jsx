import { useEffect, useMemo } from "react";
import PropTypes from "prop-types";
import { MouseFollower } from "./components/MouseFollower.jsx";
import { Presentation } from "./components/Presentation.jsx";
import { Menu } from "./components/Menu.jsx";
import { About } from "./components/About.jsx";
import { ExperienceSection } from "./components/ExperienceSection.jsx";
import { ProjectsSection } from "./components/ProjectsSection.jsx";
import ContactIcons from "./components/ContactIcons.jsx";
import Footer from "./components/Footer.jsx";
import "./App.css";
import NoiseBackground from "./components/NoiseBackground.jsx";
import Globe3D from "./components/Globe3D.jsx";
import { ServicesSection } from "./components/ServicesSection.jsx";
import { LanguageSwitcher } from "./components/LanguageSwitcher.jsx";
import { DEFAULT_LANG, DICTIONARIES, I18nContext } from "./i18n/index.js";

function App({ lang = DEFAULT_LANG }) {
  const i18n = useMemo(() => ({ lang, t: DICTIONARIES[lang] }), [lang]);

  useEffect(() => {
    const sections = document.querySelectorAll(".right-section .reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <I18nContext.Provider value={i18n}>
      <a className="skip-link" href="#main">
        {i18n.t.skipLink}
      </a>
      <header className="topbar">
        <LanguageSwitcher />
        <Menu />
      </header>
      <div className="layout-container">
        <MouseFollower />
        <NoiseBackground />
        <aside className="left-section">
          <Presentation />
          <Globe3D />
          <ContactIcons />
        </aside>
        <main className="right-section" id="main" tabIndex={-1}>
          <About />
          <ServicesSection />
          <ExperienceSection />
          <ProjectsSection />
          <Footer />
        </main>
      </div>
    </I18nContext.Provider>
  );
}

App.propTypes = {
  lang: PropTypes.oneOf(Object.keys(DICTIONARIES)),
};

export default App;
