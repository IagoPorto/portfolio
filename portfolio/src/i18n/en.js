// English copy. es.js and gl.js mirror this shape key for key; the shape is
// checked by src/test/i18n/testI18n.test.js.
const en = {
  name: "English",
  meta: {
    title: "Iago Porto · Software Engineer & Product Owner",
    description:
      "Iago Porto, Software Engineer & Product Owner. I work side by side with clients and build custom software for industrial companies and growing businesses, from the idea to production. Open to freelance projects.",
    socialDescription:
      "I work side by side with clients to turn their problems into software that runs in production.",
    ogLocale: "en_US",
    imageAlt: "Iago Porto, Software Engineer & Product Owner",
  },
  skipLink: "Skip to content",
  presentation: {
    role: "Software Engineer & Product Owner",
    taglineBefore: "I work ",
    taglineStrong: "side by side with clients",
    taglineAfter:
      " to turn their problems into software that runs in production.",
    cta: "Open to freelance projects",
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
  globe: {
    title: "rubber_duck.exe",
    rotation: "rot",
    hint: "drag to spin",
  },
  languageSwitcher: { label: "Language" },
  contact: {
    label: "Contact",
    github: "GitHub profile",
    linkedin: "LinkedIn profile",
    email: "Email hola@iagoporto.com",
    resume: "Resume (PDF)",
  },
  about: {
    title: "About Me",
    paragraphs: [
      "I'm Iago Porto, a software engineer and product owner. I've spent the last few years building software for industry: automation platforms at Imatia, vehicle testing tools at Technica Engineering, and now real-time monitoring for canning plants at BlueAtlantIQ.",
      "I work directly with clients and users, as well as writing the code. I sit down with them to understand the problem and work out what is worth building. Then I build it end to end, from the database to the interface, with tests and CI/CD so it stays easy to change.",
      "I care about software that pays off: fewer manual steps, lower costs and tools people actually want to use. My usual stack is Python (FastAPI, Django), Java/Spring, TypeScript/React and PostgreSQL, with Android or C++ when the project needs them.",
      "Alongside my role at BlueAtlantIQ, I take on small and medium freelance projects. If you have one in mind, or just want to talk about software, write to me.",
      "When I'm not writing code, you can probably find me climbing, somewhere in a mountain, or trying not to misidentify a mushroom.",
    ],
  },
  services: {
    title: "Services",
    intro:
      "I take on freelance projects for companies and startups that need to turn an idea, or a process that is still done by hand, into software that works in production.",
    items: {
      webApps: {
        title: "Web apps & APIs",
        description:
          "Internal tools, dashboards and client portals, from the database to the interface. Built to be maintained, not just demoed.",
      },
      automation: {
        title: "Automation & integrations",
        description:
          "Replace manual, repetitive steps with software, connect the systems you already use, and set up CI/CD so releases stop being risky.",
      },
      ai: {
        title: "AI integration",
        description:
          "We work out together where AI saves you time, and I connect it to your data and tools: assistants, MCP servers and LLM features, with safe, controlled access to your systems.",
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
          "Coming up: working directly with the canning plants too, so that what we build fits day-to-day work on the factory floor.",
        ],
      },
      technica: {
        position: "Software Engineer & Product Owner",
        start: "April 2025",
        end: "October 2026",
        note: "Joined as a Software Engineer and was promoted to Product Owner in August 2026, while staying an active engineer on the team.",
        details: [
          "Worked with clients and stakeholders to align the product vision, and turned it into a backlog, a roadmap and user stories prioritized by business value.",
          "Designed and delivered a full-stack testing platform that replaced running vehicle tests by hand over SSH: a shared calendar with bookings stopped engineers from overwriting each other's runs, and tests now launch with a single click (actual cheering witnessed).",
          "Built its management UI in TypeScript and React, integrated directly with the backend services, cutting UI-to-API latency by 30%.",
          "Designed a distributed Python orchestration platform, structured with Domain-Driven Design, that replaced a Jenkins monolith with decoupled edge services running tests concurrently.",
          "Created an MCP (Model Context Protocol) server that gives AI assistants safe, controlled access to internal tooling, raising adoption among technical users by 15%.",
          "Designed a multi-agent development harness on OpenCode, with specialized agents for frontend, backend, orchestration, QA and CI/CD.",
          "Refactored the SQL persistence layers, cutting database latency by 40% across production services.",
          "Re-engineered deployments with Nuitka-compiled Python binaries in Debian packages, cutting deployment time by 70% on low-resource machines.",
          "Kept test coverage above 85% across the stack with TDD, Stryker mutation testing and Stagehand AI end-to-end tests, running in GitLab CI/CD.",
          "Mentored junior developers and our intern, and facilitated the team's Agile ceremonies and code reviews.",
        ],
      },
      imatia: {
        position: "Software Engineer",
        start: "May 2023",
        end: "March 2025",
        note: "Full-time role alongside the final year of my Telecommunications Engineering degree.",
        details: [
          "Built Java Spring Boot REST APIs connecting 7,000+ devices to optimize real-time logistics routing.",
          "Cut SQL runtimes by more than 50% by tuning Oracle and PostgreSQL queries in legacy codebases, managing schema changes with Liquibase and steadily reducing technical debt.",
          "Developed a C++ OCR microservice for license-plate recognition, integrated via Spring, reducing reliance on third-party vendors.",
          "Built real-time monitoring panels in JavaFX and Android to visualize system health.",
          "Integrated telecom administration tools for public-sector clients.",
          "Fixed critical production bugs in an Agile Scrum team, keeping daily operations running.",
        ],
      },
    },
  },
  projects: {
    title: "Projects",
    caseStudiesTitle: "Case studies",
    caseStudiesIntro:
      "Work I did for companies, told without confidential details.",
    problemLabel: "Problem",
    solutionLabel: "What I built",
    resultLabel: "Result",
    caseStudies: {
      testingPlatform: {
        context: "Automotive engineering company · 2025–2026",
        title: "From SSH by hand to booked, one-click vehicle tests",
        problem:
          "Engineers ran vehicle tests by hand, connecting to the test machines over SSH. When several connected to the same machine at once, they invalidated each other's runs.",
        solution:
          "A full-stack testing platform: Python services (FastAPI, Django) that drive the test automation, a React interface with a calendar to book the test machines, CI/CD pipelines and automated tests.",
        result:
          "Each machine has one booking at a time, so runs no longer clash, and tests start with a single click. (Actual cheering witnessed.)",
      },
      mcpServer: {
        context: "Automotive engineering company · 2026",
        title: "Giving AI assistants safe access to internal tools",
        problem:
          "The team wanted AI assistants to help with its internal tooling, without handing them uncontrolled access.",
        solution:
          "An MCP (Model Context Protocol) server that exposes a defined set of the team's tools to AI assistants.",
        result:
          "Assistants can use the team's tools only through the operations the server allows, and adoption among technical users rose by 15%.",
      },
      sqlTuning: {
        context: "Industrial automation company · 2023–2025",
        title: "Cutting database query times in half",
        problem:
          "Slow SQL queries on Oracle and PostgreSQL were holding back industrial applications.",
        solution:
          "Tuned the heaviest queries and put schema changes under version control with Liquibase.",
        result: "Query runtimes cut by more than 50%.",
      },
      plateOcr: {
        context: "Industrial automation company · 2023–2025",
        title: "License-plate recognition as a service",
        problem:
          "A Java/Spring platform for industrial automation needed to read vehicle license plates automatically.",
        solution:
          "A C++ OCR microservice that detects and reads license plates, integrated with the Spring backend.",
        result:
          "Plate reading runs as its own service, which the rest of the platform calls when it needs it.",
      },
    },
    sideProjectsTitle: "Side projects",
    sourceCode: (name) => `${name} source code on GitHub`,
    sourceLink: "Source code",
    tryLink: "Try it",
    tryProject: (name) => `Try it: ${name}`,
    sideProjects: {
      oneTwoEight: {
        label: "Side project",
        description:
          "One tech question a day, the same for everyone. You type the answer: you have 8 attempts, and each miss halves the 128 points but gives you a clue.",
        imageAlt:
          "The 128 logo above an 8-bit register with the 128 bit switched on, and the text “One tech question a day”",
      },
      anaquel: {
        label: "Side project",
        description:
          "Your epubs on a real bookcase: a self-hosted ebook library where every book gets an invented spine and cover. Open one to download it, convert it with calibre or send it to your Kindle.",
        imageAlt:
          "Anaquel with Moby-Dick open in front of a green bookcase: the details on the left page; download, send to Kindle and other formats on the right",
      },
      gitWrapped: {
        label: "Side project",
        description:
          "Type a GitHub username and see that year of public contributions as a star chart and a 3D globe you can rotate. Every day is a star.",
        imageAlt:
          "Git Wrapped home page: the title “Your year in code, charted like the night sky” next to a round star chart",
      },
      autoguard: {
        label: "University project",
        description:
          "Android app that detects driver drowsiness and distraction in real time with MediaPipe Face Mesh.",
      },
      firefly: {
        label: "University project",
        description:
          "Drone flight controller on Raspberry Pi + Navio: C++ PID loops, Kalman filtering and Zenoh telemetry.",
      },
    },
  },
  notFound: {
    title: "Page not found · Iago Porto",
    code: "error 404: not found",
    heading: "This page doesn't exist",
    text: "Not even the rubber duck could find it. The link may be broken, or the page may have moved; the rest of the site is where you left it.",
    home: "Back to the home page",
    projects: "See my projects",
    contact: "Write to me",
  },
  cv: {
    title: "Iago Porto · CV",
    description:
      "CV of Iago Porto, full-stack software engineer at BlueAtlantIQ in Vigo, Spain, with Product Owner experience.",
    headline: "Full-Stack Software Engineer at BlueAtlantIQ",
    location: "Vigo, Spain",
    back: "iagoporto.com",
    download: "Download PDF",
    sections: {
      profile: "Profile",
      experience: "Experience",
      education: "Education",
      skills: "Skills",
      languages: "Languages",
    },
    profile:
      "Full-stack software engineer at BlueAtlantIQ (Hermasa group), building real-time software for canning plants. 3+ years shipping production software, from React and TypeScript interfaces to Python and Java backends on PostgreSQL, plus product ownership and direct client work at Technica Engineering. I evolve existing platforms, solve hard production issues and use AI-assisted tooling to raise quality and speed.",
    education: [
      {
        school: "University of Vigo",
        degree: "Telecommunications Engineering (Telematics)",
        start: "September 2020",
        end: "May 2024",
      },
    ],
    skills: [
      {
        label: "Languages & frameworks",
        items:
          "Python (FastAPI, Django), TypeScript, JavaScript, Node.js/Express, Java (Spring Boot), React, Astro, SQL",
      },
      {
        label: "Architecture & data",
        items:
          "Distributed systems, microservices, Domain-Driven Design, hexagonal architecture, RabbitMQ, PostgreSQL, SQLite, Oracle",
      },
      {
        label: "DevOps & testing",
        items:
          "Docker, GitLab CI/CD, GitHub Actions, Jenkins, Nginx, TDD, Stryker, Prometheus, Grafana, Loki",
      },
      {
        label: "AI tooling",
        items:
          "Model Context Protocol (MCP), AI-driven workflows, multi-agent harnesses, Stagehand AI",
      },
      {
        label: "Product",
        items:
          "Product ownership, client-facing work, backlog prioritization, stakeholder alignment, Agile/Scrum",
      },
    ],
    languages:
      "Spanish (native), Galician (native), English (professional working proficiency)",
  },
  footer: {
    compiledWith: "Compiled with",
    andCaffeine: "and caffeine",
    viewSource: "View portfolio on GitHub",
    rights: "All rights reserved.",
  },
};

export default en;
