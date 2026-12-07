// Galician copy. Same shape as en.js.
const gl = {
  name: "Galego",
  meta: {
    title: "Iago Porto · Enxeñeiro de Software e Product Owner",
    description:
      "Iago Porto, enxeñeiro de software e Product Owner en Galicia. Desenvolvo software á medida para empresas industriais e negocios en crecemento, da idea á produción. Aberto a proxectos freelance.",
    socialDescription:
      "Desenvolvo software á medida para empresas industriais e negocios en crecemento, da idea á produción.",
    ogLocale: "gl_ES",
    imageAlt: "Iago Porto, enxeñeiro de software e Product Owner",
  },
  skipLink: "Saltar ao contido",
  presentation: {
    role: "Enxeñeiro de Software e Product Owner",
    taglineBefore: "Desenvolvo ",
    taglineStrong: "software á medida",
    taglineAfter:
      " para empresas industriais e negocios en crecemento, da idea á produción.",
    cta: "Aberto a proxectos freelance",
  },
  menu: {
    label: "Principal",
    toggle: "Abrir ou pechar a navegación",
    items: {
      about: "Sobre min",
      services: "Servizos",
      experience: "Experiencia",
      projects: "Proxectos",
    },
  },
  languageSwitcher: { label: "Idioma" },
  contact: {
    label: "Contacto",
    github: "Perfil de GitHub",
    linkedin: "Perfil de LinkedIn",
    email: "Escribir a iagoportomontes@gmail.com",
    resume: "Currículo (PDF, en inglés)",
  },
  about: {
    title: "Sobre min",
    paragraphs: [
      "Son Iago Porto, enxeñeiro de software e Product Owner. Levo os últimos anos construíndo software para a industria: plataformas de automatización en Imatia, ferramentas de probas de vehículos en Technica Engineering e, agora, monitorización en tempo real para conserveiras en BlueAtlantIQ.",
      "Traballo en todo o produto, non só no código. Séntome con quen o vai usar para decidir que paga a pena construír, e despois constrúoo de principio a fin, da base de datos á interface, con tests e CI/CD para que siga sendo doado de cambiar.",
      "Impórtame o software que compensa: menos pasos manuais, menos custos e ferramentas que a xente quere usar. O meu stack habitual é Python (FastAPI, Django), Java/Spring, TypeScript/React e PostgreSQL, con Android ou C++ cando o proxecto o pide.",
      "Ademais do meu posto en BlueAtlantIQ, acepto proxectos freelance pequenos e medianos. Se tes un en mente, ou simplemente queres falar de software, escríbeme.",
      "Cando non estou programando, seguramente me atopes escalando, nalgún monte ou intentando non confundir un cogomelo.",
    ],
  },
  services: {
    title: "Servizos",
    intro:
      "Fago proxectos freelance para empresas e startups que precisan converter unha idea, ou un proceso que aínda vive en follas de cálculo, en software que funcione en produción.",
    items: {
      webApps: {
        title: "Aplicacións web e APIs",
        description:
          "Ferramentas internas, paneis de control e portais para clientes, da base de datos á interface. Feitas para manterse, non só para amosarse.",
      },
      automation: {
        title: "Automatización e integracións",
        description:
          "Substitúo pasos manuais e fluxos en follas de cálculo por software, conecto os sistemas que xa usas e monto CI/CD para que publicar deixe de ser un risco.",
      },
      ai: {
        title: "Integración de IA",
        description:
          "Pon a IA a traballar cos teus datos e ferramentas: asistentes, servidores MCP e funcións con LLM con acceso seguro e controlado aos teus sistemas.",
      },
      product: {
        title: "Produto e MVP",
        description:
          "Convirto unha idea nun MVP acoutado e nunha folla de ruta realista: que construír primeiro, que deixar fóra e por que.",
      },
    },
    processTitle: "Como traballo",
    steps: [
      {
        title: "Chamada",
        description: "Falamos do problema, non da tecnoloxía.",
      },
      {
        title: "Proposta",
        description: "Alcance, prazos e orzamento claros e por escrito.",
      },
      {
        title: "Desenvolvemento",
        description: "Iteracións curtas cunha demo que podes probar.",
      },
      {
        title: "Entrega",
        description: "Despregado, documentado e nas túas mans.",
      },
    ],
    ctaTitle: "Tes un proxecto en mente?",
    ctaText: "Cóntame que precisas e respóndoche.",
    ctaButton: "Falemos",
    emailSubject: "Proxecto freelance",
  },
  experience: {
    title: "Experiencia",
    at: "en",
    jobs: {
      blueatlantiq: {
        position: "Enxeñeiro de Software",
        start: "Novembro 2026",
        end: "Actualidade",
        details: [
          "Incorporeime a BlueAtlantIQ, a nova empresa de datos e IA do grupo Hermasa (Vigo), que desenvolve solucións dixitais para conserveiras sobre a maquinaria de Hermasa.",
          "Desenvolvo TunaView, a plataforma que monitoriza en tempo real a produtividade e o rendemento das liñas de procesado de atún.",
          "Constrúo o axente Blue Edge, o software que se executa no edge, dentro das conserveiras, xunto ás liñas de produción.",
        ],
      },
      technica: {
        position: "Enxeñeiro de Software e Product Owner",
        start: "Abril 2025",
        end: "Outubro 2026",
        note: "Entrei como enxeñeiro de software e asumín o rol de Product Owner en agosto de 2026.",
        details: [
          "Deseñei e entreguei unha plataforma de probas full-stack que substituíu os fluxos baseados en follas de cálculo: os enxeñeiros lanzan agora as probas de vehículos cun só clic (houbo aplausos, de verdade).",
          "Xestionei o backlog do produto: escribín e refinei historias de usuario, priorizei por valor de negocio e planifiquei sprints que mantiñan o equipo entregando.",
          "Aliñei stakeholders e clientes arredor da visión do produto, convertendo requisitos nunha folla de ruta clara que o equipo podía executar.",
          "Liderei a arquitectura da plataforma e estruturei o backend con Domain-Driven Design, con PostgreSQL para os datos relacionais e SQLite para almacenamento embebido e que funciona sen conexión.",
          "Construín un banco de probas que automatiza a configuración de tests de vehículos, para que os enxeñeiros lancen escenarios sen cableado nin configuración manual.",
          "Creei un servidor MCP (Model Context Protocol) que dá aos asistentes de IA acceso seguro e controlado ás ferramentas internas do equipo.",
          "Montei pipelines de CI/CD en GitLab e tests automáticos (pytest + Vitest) que fixeron as publicacións predicibles en lugar de heroicas.",
          "Fun mentor de desenvolvedores junior e do noso bolseiro, e dinamicei as cerimonias áxiles e as revisións de código do equipo.",
        ],
      },
      imatia: {
        position: "Enxeñeiro de Software",
        start: "Maio 2023",
        end: "Marzo 2025",
        details: [
          "Deseñei e despreguei microservizos e APIs REST en Java/Spring para automatización industrial.",
          "Refactoricei módulos herdados, mellorando o rendemento e facilitando o mantemento.",
          "Optimicei consultas en Oracle e PostgreSQL e xestionei os cambios de esquema con Liquibase.",
          "Automaticei a loxística de camións e integrei ferramentas de administración de telecomunicacións para clientes do sector público.",
          "Desenvolvín paneis de monitorización en tempo real con JavaFX e Android para visualizar o estado dos sistemas.",
          "Desenvolvín un microservizo de OCR en C++ para detectar matrículas, integrado con Spring.",
          "Reducín a menos da metade o tempo de execución de consultas SQL e pulín os fluxos dunha app Android para mellorar a experiencia de usuario.",
        ],
      },
    },
  },
  projects: {
    title: "Proxectos",
    caseStudiesTitle: "Casos reais",
    caseStudiesIntro:
      "Traballo que fixen para empresas, contado sen detalles confidenciais.",
    problemLabel: "Problema",
    solutionLabel: "Que construín",
    resultLabel: "Resultado",
    caseStudies: {
      testingPlatform: {
        context: "Empresa de enxeñaría de automoción · 2025–2026",
        title: "De follas de cálculo a probas de vehículos cun clic",
        problem:
          "Os enxeñeiros preparaban e lanzaban as probas de vehículos con follas de cálculo e pasos manuais: lento, repetitivo e doado de errar.",
        solution:
          "Unha plataforma de probas full-stack: servizos en Python (FastAPI, Django) que dirixen a automatización, unha interface en React, pipelines de CI/CD e tests automáticos.",
        result:
          "As probas lánzanse cun clic, as follas de cálculo desapareceron e os enxeñeiros empezan a probar antes. (Houbo aplausos, de verdade.)",
      },
      mcpServer: {
        context: "Empresa de enxeñaría de automoción · 2026",
        title: "Acceso seguro de asistentes de IA a ferramentas internas",
        problem:
          "O equipo quería que os asistentes de IA o axudasen coas súas ferramentas internas, sen darlles acceso sen control.",
        solution:
          "Un servidor MCP (Model Context Protocol) que ofrece aos asistentes de IA un conxunto definido de ferramentas do equipo.",
        result:
          "Os asistentes poden usar as ferramentas do equipo, pero só coas operacións que o servidor permite.",
      },
      sqlTuning: {
        context: "Empresa de automatización industrial · 2023–2025",
        title: "Consultas á base de datos o dobre de rápidas",
        problem:
          "Consultas SQL lentas en Oracle e PostgreSQL frenaban aplicacións industriais.",
        solution:
          "Optimicei as consultas máis pesadas e puxen os cambios de esquema baixo control de versións con Liquibase.",
        result: "O tempo de execución das consultas baixou máis dun 50 %.",
      },
      plateOcr: {
        context: "Empresa de automatización industrial · 2023–2025",
        title: "Recoñecemento de matrículas como servizo",
        problem:
          "Unha plataforma Java/Spring de automatización industrial precisaba ler matrículas de vehículos automaticamente.",
        solution:
          "Un microservizo de OCR en C++ que detecta e le matrículas, integrado co backend en Spring.",
        result:
          "A lectura de matrículas funciona como un servizo propio ao que o resto da plataforma chama cando o precisa.",
      },
    },
    sideProjectsTitle: "Proxectos persoais",
    sourceCode: (name) => `Código fonte de ${name} en GitHub`,
    sideProjects: {
      autoguard: {
        label: "Proxecto universitario",
        description:
          "App Android que detecta en tempo real a somnolencia e a distracción do condutor con MediaPipe Face Mesh.",
      },
      firefly: {
        label: "Proxecto universitario",
        description:
          "Controlador de voo dun dron en Raspberry Pi + Navio: lazos PID en C++, filtro de Kalman e telemetría con Zenoh.",
      },
    },
  },
  footer: {
    compiledWith: "Compilado con",
    andCaffeine: "e cafeína",
    viewSource: "Ver o código do portfolio en GitHub",
    rights: "Todos os dereitos reservados.",
  },
};

export default gl;
