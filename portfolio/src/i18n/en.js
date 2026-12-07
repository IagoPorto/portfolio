// English copy. es.js and gl.js mirror this shape key for key; the shape is
// checked by src/test/i18n/testI18n.test.js.
const en = {
  name: "English",
  meta: {
    title: "Iago Porto · Software Engineer & Product Owner",
    description:
      "Iago Porto, Software Engineer & Product Owner. I ship end-to-end features, own the backlog, and build software and products that scale. Available for freelance projects.",
    socialDescription:
      "I ship end-to-end features, own the backlog, and build software and products that scale.",
    ogLocale: "en_US",
    imageAlt: "Iago Porto, Software Engineer & Product Owner",
  },
  skipLink: "Skip to content",
  presentation: {
    role: "Software Engineer & Product Owner",
    taglineBefore: "I bring ",
    taglineStrong: "applications to life",
    taglineAfter: ", turning ideas into profitable projects.",
    cta: "Available for freelance projects",
  },
  menu: {
    label: "Main",
    toggle: "Toggle navigation",
    items: {
      about: "About",
      services: "Services",
      experience: "Experience",
      projects: "Projects",
    },
  },
  languageSwitcher: { label: "Language" },
  contact: {
    label: "Contact",
    github: "GitHub profile",
    linkedin: "LinkedIn profile",
    email: "Email iagoportomontes@gmail.com",
    resume: "Resume (PDF)",
  },
  about: {
    title: "About Me",
    paragraphs: [
      "I'm Iago Porto, a software engineer and product owner who enjoys making complex systems look effortless. I care about building solutions that aren't just technically correct, but profitable: reducing costs, removing friction, and improving the user experience so the product can actually grow.",
      "I don't just ship code, I decide what to build and why. As a Product Owner I own the backlog, prioritize what brings the most value, and align stakeholders around a clear roadmap, while as an engineer I still get my hands dirty with the implementation.",
      "Tech stack? I use whatever helps us win. From Java/Spring and Python/Django to PostgreSQL, React or Android. I adapt to what the project needs and keep an eye on maintainability and best practices, because shipping fast is great, but maintaining what we build should be even faster.",
      "In companies like Technica Engineering and Imatia, I've delivered new features end-to-end, automated pipelines, and connected backend services with desktop and web frontends. I focus on clean architecture and long-term value: every refactor, query optimization or CI step is one step closer to a product that scales.",
      "When I'm not writing code, you can probably find me climbing, somewhere in a mountain, or trying not to misidentify a mushroom.",
    ],
  },
  services: {
    title: "Services",
    intro:
      "I take on freelance projects for companies and startups that need to turn an idea, or a process that still lives in spreadsheets, into software that works in production.",
    items: {
      webApps: {
        title: "Web apps & APIs",
        description:
          "Internal tools, dashboards and client portals, from the database to the interface. Built to be maintained, not just demoed.",
      },
      automation: {
        title: "Automation & integrations",
        description:
          "Replace manual steps and spreadsheet workflows with software, connect the systems you already use, and set up CI/CD so releases stop being risky.",
      },
      ai: {
        title: "AI integration",
        description:
          "Put AI to work on your own data and tools: assistants, MCP servers and LLM features with safe, controlled access to your systems.",
      },
      product: {
        title: "Product & MVP",
        description:
          "Shape an idea into a scoped MVP and a realistic roadmap: what to build first, what to leave out, and why.",
      },
    },
    processTitle: "How I work",
    steps: [
      {
        title: "Call",
        description: "We talk about the problem, not the technology.",
      },
      {
        title: "Proposal",
        description: "Clear scope, timeline and budget, in writing.",
      },
      {
        title: "Build",
        description: "Short iterations with a working demo you can try.",
      },
      {
        title: "Delivery",
        description: "Deployed, documented and handed over to you.",
      },
    ],
    ctaTitle: "Got a project in mind?",
    ctaText: "Tell me what you need and I'll get back to you.",
    ctaButton: "Let's talk",
    emailSubject: "Freelance project",
  },
  experience: {
    title: "Experience",
    at: "at",
    jobs: {
      blueatlantiq: {
        position: "Software Engineer",
        start: "November 2026",
        end: "Present",
        details: [
          "Joined BlueAtlantIQ, the new data and AI company of the Hermasa group (Vigo), which builds digital solutions for canning plants on top of Hermasa's canning machinery.",
          "Develop TunaView, the platform that monitors productivity and yield across tuna processing lines in real time.",
          "Build the Blue Edge agent, the software that runs at the edge, inside the canning plants, right next to the production lines.",
        ],
      },
      technicaPo: {
        position: "Software Engineer & Product Owner",
        start: "August 2026",
        end: "October 2026",
        details: [
          "Owned the product backlog: wrote and refined user stories, prioritized by business value, and planned sprints that kept the team shipping.",
          "Aligned stakeholders and clients around the product vision, turning requirements into a clear roadmap the team can execute.",
          "Facilitated Agile ceremonies, sprint planning, and code reviews, keeping the team aligned and shipping value instead of Jira tickets.",
          "Built a test harness that automates vehicle test setups, so engineers run scenarios without manual wiring or configuration.",
          "Created an MCP (Model Context Protocol) server that gives AI assistants safe, controlled access to the team's internal tooling.",
          "Built GitLab CI/CD pipelines that removed manual deployment steps and made releases predictable instead of hero moments.",
          "Designed the data layer with PostgreSQL for relational workloads and SQLite for embedded, offline-friendly storage.",
          "Led the platform's architecture design and structured the backend around Domain-Driven Design, keeping the domain model close to the business.",
        ],
      },
      technicaSwe: {
        position: "Software Engineer",
        start: "April 2025",
        end: "September 2026",
        details: [
          "Designed and delivered a full-stack testing platform that replaced spreadsheet-driven workflows and reduced time-to-test for engineers.",
          "Connected backend automation with a React UI, letting the team kick off vehicle tests with a single click (actual cheering witnessed).",
          "Built CI/CD pipelines that removed manual deployment steps and made releases predictable instead of hero moments.",
          "Collaborated closely with UX testers and hardware engineers to reduce friction and remove unnecessary complexity from daily workflows.",
          "Mentored junior developers and guided our intern through feature delivery, helping them become more independent and confident contributing to the codebase.",
          "Added automated tests (pytest + Vitest) so we can sleep at night without wondering whether a commit broke something.",
        ],
      },
      imatia: {
        position: "Software Engineer",
        start: "May 2023",
        end: "March 2025",
        details: [
          "Designed and deployed Java/Spring microservices and REST APIs for industrial automation.",
          "Refactored legacy modules, boosting performance and easing future maintenance.",
          "Fine-tuned Oracle & PostgreSQL queries and managed schema changes via Liquibase.",
          "Automated truck logistics and hooked up telecom-admin tools for public-sector clients.",
          "Built real-time monitoring panels in JavaFX and Android to visualize system health.",
          "Developed a C++ OCR microservice for license-plate detection, integrated via Spring.",
          "Cut SQL runtimes by over 50% and polished Android app workflows for better UX.",
        ],
      },
    },
  },
  projects: {
    title: "Personal Projects",
    descriptionLabel: "Description:",
    stackLabel: "Stack:",
    sourceCode: (name) => `${name} source code on GitHub`,
    screenshot: (name, index, total) =>
      `${name} screenshot ${index} of ${total}`,
    comingSoon: "Coming Soon...",
    items: {
      autoguard:
        "Real-time Android app that monitors driver attention and drowsiness with MediaPipe Face Mesh, plotting live metrics on MPAndroidChart.",
      firefly:
        "Embedded flight controller on Raspberry Pi + Navio, featuring modular C++ PID loops and RTIMULib-based Kalman filtering, with Zenoh-powered telemetry.",
    },
  },
  footer: {
    compiledWith: "Compiled with",
    andCaffeine: "and caffeine",
    viewSource: "View portfolio on GitHub",
    rights: "All rights reserved.",
  },
};

export default en;
