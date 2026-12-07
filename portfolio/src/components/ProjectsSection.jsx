import { Project } from "./Project";
import { ProjectSkeleton } from "./ProjectSkeleton";
import { useI18n } from "../i18n/index.js";
import "./ProjectsSection.css";

// Language-independent data; descriptions come from src/i18n/, keyed by id.
const PROJECTS = [
  {
    id: "autoguard",
    name: "AutoGuard",
    url: "https://github.com/IagoPorto/autoguard",
    photos: [
      "https://raw.githubusercontent.com/IagoPorto/IagoPorto/main/pictures/logo-completo-color.jpg",
      "https://raw.githubusercontent.com/IagoPorto/AutoGuard/main/pictures/pantalla_monitoreo-2.jpg",
    ],
    technologies: ["Android SDK", "Java", "MediaPipe", "MPAndroidChart"],
  },
  {
    id: "firefly",
    name: "Firefly Drone",
    url: "https://github.com/IagoPorto/Dron-Firefly",
    photos: [
      "https://raw.githubusercontent.com/IagoPorto/Dron-Firefly/main/dron2.png",
      "https://raw.githubusercontent.com/IagoPorto/Dron-Firefly/main/dron.jpg",
    ],
    technologies: [
      "C++",
      "Raspberry Pi",
      "Navio",
      "RTIMULib",
      "Zenoh",
      "PID Control",
    ],
  },
];

export function ProjectsSection() {
  const { t } = useI18n();

  return (
    <section className="projects reveal" id="projects">
      <h2 className="section-title">{t.projects.title}</h2>

      {PROJECTS.map(({ id, ...project }) => (
        <Project key={id} description={t.projects.items[id]} {...project} />
      ))}
      <ProjectSkeleton />
    </section>
  );
}
