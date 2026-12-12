/* eslint-disable no-magic-numbers -- cvDetails are indexes into each job's details */
// Shared by the Experience section and the CV page (src/cv/Cv.jsx).
// Language-independent data; position, dates and details come from the
// dictionaries in src/i18n/, keyed by id. `cvDetails` picks, by index into
// that job's `details`, the bullets the one-page CV keeps (the site shows all).
export const JOBS = [
  {
    id: "blueatlantiq",
    companyName: "BlueAtlantIQ",
    companyUrl: "https://blueatlantiq.com/es/",
    // TunaView, Blue Edge
    cvDetails: [1, 2],
  },
  {
    id: "technica",
    companyName: "Technica Engineering Spain",
    companyUrl: "https://www.technica-engineering.de/",
    // clients and backlog, testing platform, MCP, database latency, deployments
    cvDetails: [0, 1, 4, 6, 7],
    technologies: [
      "Product Ownership",
      "Scrum",
      "SAFe",
      "DDD",
      "React",
      "TypeScript",
      "Python",
      "FastAPI",
      "Django",
      "PostgreSQL",
      "SQLite",
      "Docker",
      "GitLab CI",
    ],
  },
  {
    id: "imatia",
    companyName: "Imatia Innovation",
    companyUrl: "https://www.imatia.com/",
    // 7,000+ devices, SQL runtimes, OCR
    cvDetails: [0, 1, 2],
    technologies: ["Java", "Spring", "PostgreSQL", "Android", "OracleSQL"],
  },
];
