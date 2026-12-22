// Galician copy. Same shape as en.js.
const gl = {
  name: "Galego",
  meta: {
    title: "Iago Porto · Enxeñeiro de Software e Product Owner",
    description:
      "Iago Porto, enxeñeiro de software e Product Owner en Galicia. Traballo man a man co cliente e desenvolvo software á medida para empresas industriais e negocios en crecemento, da idea á produción. Aberto a proxectos freelance.",
    socialDescription:
      "Traballo man a man co cliente para converter os seus problemas en software que funciona en produción.",
    ogLocale: "gl_ES",
    imageAlt: "Iago Porto, enxeñeiro de software e Product Owner",
  },
  skipLink: "Saltar ao contido",
  presentation: {
    role: "Enxeñeiro de Software e Product Owner",
    taglineBefore: "Traballo ",
    taglineStrong: "man a man co cliente",
    taglineAfter:
      " para converter os seus problemas en software que funciona en produción.",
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
  globe: {
    title: "pato_de_goma.exe",
    rotation: "rot",
    hint: "arrastra para xirar",
  },
  languageSwitcher: { label: "Idioma" },
  contact: {
    label: "Contacto",
    github: "Perfil de GitHub",
    linkedin: "Perfil de LinkedIn",
    email: "Escribir a hola@iagoporto.com",
    resume: "Currículo (PDF)",
  },
  about: {
    title: "Sobre min",
    paragraphs: [
      "Son Iago Porto, enxeñeiro de software e Product Owner. Levo os últimos anos construíndo software para a industria: plataformas de automatización en Imatia, ferramentas de probas de vehículos en Technica Engineering e, agora, monitorización en tempo real para conserveiras en BlueAtlantIQ.",
      "Trato directamente con clientes e usuarios, ademais de programar. Séntome con eles para entender o problema e decidir que paga a pena construír. Despois constrúoo de principio a fin, da base de datos á interface, con tests e CI/CD para que siga sendo doado de cambiar.",
      "Impórtame o software que compensa: menos pasos manuais, menos custos e ferramentas que a xente quere usar. O meu stack habitual é Python (FastAPI, Django), Java/Spring, TypeScript/React e PostgreSQL, con Android ou C++ cando o proxecto o pide.",
      "Ademais do meu posto en BlueAtlantIQ, acepto proxectos freelance pequenos e medianos. Se tes un en mente, ou simplemente queres falar de software, escríbeme.",
      "Cando non estou programando, seguramente me atopes escalando, nalgún monte ou intentando non confundir un cogomelo.",
    ],
  },
  services: {
    title: "Servizos",
    intro:
      "Fago proxectos freelance para empresas e startups que precisan converter unha idea, ou un proceso que aínda se fai a man, en software que funcione en produción.",
    items: {
      webApps: {
        title: "Aplicacións web e APIs",
        description:
          "Ferramentas internas, paneis de control e portais para clientes, da base de datos á interface. Feitas para manterse, non só para amosarse.",
      },
      automation: {
        title: "Automatización e integracións",
        description:
          "Substitúo pasos manuais e repetitivos por software, conecto os sistemas que xa usas e monto CI/CD para que publicar deixe de ser un risco.",
      },
      ai: {
        title: "Integración de IA",
        description:
          "Vemos xuntos onde che aforra traballo a IA e conéctoa aos teus datos e ferramentas: asistentes, servidores MCP e funcións con LLM, con acceso seguro e controlado aos teus sistemas.",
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
          "Proximamente traballarei tamén directamente coas conserveiras, para que o que construímos encaixe co día a día da planta.",
        ],
      },
      technica: {
        position: "Enxeñeiro de Software e Product Owner",
        start: "Abril 2025",
        end: "Outubro 2026",
        note: "Entrei como enxeñeiro de software e ascendéronme a Product Owner en agosto de 2026, sen deixar de programar no equipo.",
        details: [
          "Traballei con clientes e stakeholders para aliñar a visión do produto, e convertina en backlog, folla de ruta e historias de usuario priorizadas por valor de negocio.",
          "Deseñei e entreguei unha plataforma de probas full-stack que substituíu as probas de vehículos lanzadas a man por SSH: un calendario con reservas evitou que os enxeñeiros se pisasen as execucións uns a outros, e as probas lánzanse agora cun só clic (houbo aplausos, de verdade).",
          "Construín a súa interface de xestión en TypeScript e React, integrada directamente cos servizos backend, reducindo un 30 % a latencia entre a interface e a API.",
          "Deseñei unha plataforma distribuída de orquestración en Python, estruturada con Domain-Driven Design, que substituíu un monolito de Jenkins por servizos edge desacoplados que executan probas en paralelo.",
          "Creei un servidor MCP (Model Context Protocol) que dá aos asistentes de IA acceso seguro e controlado a ferramentas internas, aumentando un 15 % a súa adopción entre usuarios técnicos.",
          "Deseñei unha contorna de desenvolvemento multiaxente sobre OpenCode, con axentes especializados en frontend, backend, orquestración, QA e CI/CD.",
          "Refactoricei as capas de persistencia SQL, reducindo un 40 % a latencia da base de datos nos servizos en produción.",
          "Redeseñei os despregamentos con binarios de Python compilados con Nuitka en paquetes Debian, reducindo un 70 % o tempo de despregamento en equipos con poucos recursos.",
          "Mantiven unha cobertura de tests superior ao 85 % en todo o stack con TDD, tests de mutación con Stryker e tests end-to-end con Stagehand AI, executados en GitLab CI/CD.",
          "Fun mentor de desenvolvedores junior e do noso bolseiro, e dinamicei as cerimonias áxiles e as revisións de código do equipo.",
        ],
      },
      imatia: {
        position: "Enxeñeiro de Software",
        start: "Maio 2023",
        end: "Marzo 2025",
        note: "A xornada completa, compaxinado co último curso de Enxeñaría de Telecomunicación.",
        details: [
          "Desenvolvín APIs REST en Java Spring Boot que conectan máis de 7.000 dispositivos para optimizar en tempo real as rutas loxísticas.",
          "Reducín a menos da metade o tempo de execución de consultas SQL optimizando Oracle e PostgreSQL en código herdado, xestionando os cambios de esquema con Liquibase e reducindo débeda técnica de forma continua.",
          "Desenvolvín un microservizo de OCR en C++ para recoñecer matrículas, integrado con Spring, reducindo a dependencia de provedores externos.",
          "Desenvolvín paneis de monitorización en tempo real con JavaFX e Android para visualizar o estado dos sistemas.",
          "Integrei ferramentas de administración de telecomunicacións para clientes do sector público.",
          "Resolvín erros críticos en produción dentro dun equipo Agile Scrum, mantendo a operativa diaria.",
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
        title: "De SSH a man a probas de vehículos reservadas e cun clic",
        problem:
          "Os enxeñeiros lanzaban as probas de vehículos a man, conectándose por SSH ás máquinas de probas. Cando varios se conectaban á vez á mesma máquina, invalidábanse as execucións uns a outros.",
        solution:
          "Unha plataforma de probas full-stack: servizos en Python (FastAPI, Django) que dirixen a automatización, unha interface en React cun calendario para reservar as máquinas de probas, pipelines de CI/CD e tests automáticos.",
        result:
          "Cada máquina ten unha soa reserva á vez, así que as execucións xa non chocan, e as probas lánzanse cun clic. (Houbo aplausos, de verdade.)",
      },
      mcpServer: {
        context: "Empresa de enxeñaría de automoción · 2026",
        title: "Acceso seguro de asistentes de IA a ferramentas internas",
        problem:
          "O equipo quería que os asistentes de IA o axudasen coas súas ferramentas internas, sen darlles acceso sen control.",
        solution:
          "Un servidor MCP (Model Context Protocol) que ofrece aos asistentes de IA un conxunto definido de ferramentas do equipo.",
        result:
          "Os asistentes só poden usar as ferramentas do equipo coas operacións que o servidor permite, e a súa adopción entre usuarios técnicos subiu un 15 %.",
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
    sourceLink: "Código fonte",
    tryLink: "Próbao",
    tryProject: (name) => `Próbao: ${name}`,
    sideProjects: {
      oneTwoEight: {
        label: "Proxecto persoal",
        description:
          "Unha pregunta tech ao día, a mesma para todo o mundo. Escribes a resposta: tes 8 intentos, e cada fallo quítache a metade dos 128 puntos, pero dáche unha pista.",
        imageAlt:
          "O logo de 128 sobre un rexistro de 8 bits co bit de 128 aceso e o texto «One tech question a day»",
      },
      anaquel: {
        label: "Proxecto persoal",
        description:
          "Os teus epubs nun andel de verdade: unha biblioteca de ebooks autoaloxada na que cada libro recibe un lombo e unha portada inventados. Ábreo para descargalo, convertelo con calibre ou envialo ao teu Kindle.",
        imageAlt:
          "Anaquel con Moby-Dick aberto diante dun andel verde: os datos na páxina esquerda; descargar, enviar ao Kindle e outros formatos na dereita",
      },
      gitWrapped: {
        label: "Proxecto persoal",
        description:
          "Escribe un usuario de GitHub e ve o seu ano de contribucións públicas como unha carta estelar e un globo 3D que podes xirar. Cada día é unha estrela.",
        imageAlt:
          "Portada de Git Wrapped: o título «Your year in code, charted like the night sky» xunto a unha carta estelar redonda",
      },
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
  notFound: {
    title: "Páxina non atopada · Iago Porto",
    code: "erro 404: non atopada",
    heading: "Esta páxina non existe",
    text: "Nin o pato de goma foi quen de atopala. Pode que a ligazón estea rota ou que a páxina se movese; o resto da web segue onde a deixaches.",
    home: "Volver á páxina principal",
    projects: "Ver os meus proxectos",
    contact: "Escríbeme",
  },
  cv: {
    title: "Iago Porto · CV",
    description:
      "CV de Iago Porto, enxeñeiro de software full-stack en BlueAtlantIQ (Vigo), con experiencia como Product Owner.",
    headline: "Enxeñeiro de Software Full-Stack en BlueAtlantIQ",
    location: "Vigo, España",
    back: "iagoporto.com",
    download: "Descargar PDF",
    sections: {
      profile: "Perfil",
      experience: "Experiencia",
      education: "Formación",
      skills: "Habilidades",
      languages: "Idiomas",
    },
    profile:
      "Enxeñeiro de software full-stack en BlueAtlantIQ (grupo Hermasa), onde desenvolvo software en tempo real para plantas conserveiras. Máis de 3 anos levando software a produción, de interfaces en React e TypeScript a backends en Python e Java sobre PostgreSQL, ademais de xestión de produto e trato directo con clientes en Technica Engineering. Evoluciono plataformas existentes, resolvo problemas complexos en produción e uso ferramentas de IA para mellorar a calidade e a velocidade.",
    education: [
      {
        school: "Universidade de Vigo",
        degree: "Enxeñaría de Telecomunicación (Telemática)",
        start: "Setembro 2020",
        end: "Maio 2024",
      },
    ],
    skills: [
      {
        label: "Linguaxes e frameworks",
        items:
          "Python (FastAPI, Django), TypeScript, JavaScript, Node.js/Express, Java (Spring Boot), React, Astro, SQL",
      },
      {
        label: "Arquitectura e datos",
        items:
          "Sistemas distribuídos, microservizos, Domain-Driven Design, arquitectura hexagonal, RabbitMQ, PostgreSQL, SQLite, Oracle",
      },
      {
        label: "DevOps e testing",
        items:
          "Docker, GitLab CI/CD, GitHub Actions, Jenkins, Nginx, TDD, Stryker, Prometheus, Grafana, Loki",
      },
      {
        label: "Ferramentas de IA",
        items:
          "Model Context Protocol (MCP), fluxos de traballo con IA, contornas multiaxente, Stagehand AI",
      },
      {
        label: "Produto",
        items:
          "Product ownership, trato con clientes, priorización do backlog, aliñamento con stakeholders, Agile/Scrum",
      },
    ],
    languages: "Español (nativo), galego (nativo), inglés (nivel profesional)",
  },
  footer: {
    compiledWith: "Compilado con",
    andCaffeine: "e cafeína",
    viewSource: "Ver o código do portfolio en GitHub",
    rights: "Todos os dereitos reservados.",
  },
};

export default gl;
