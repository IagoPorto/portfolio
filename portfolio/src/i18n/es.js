// Spanish copy. Same shape as en.js.
const es = {
  name: "Español",
  meta: {
    title: "Iago Porto · Ingeniero de Software y Product Owner",
    description:
      "Iago Porto, ingeniero de software y Product Owner en Galicia. Desarrollo software a medida para empresas industriales y negocios en crecimiento, de la idea a producción. Abierto a proyectos freelance.",
    socialDescription:
      "Desarrollo software a medida para empresas industriales y negocios en crecimiento, de la idea a producción.",
    ogLocale: "es_ES",
    imageAlt: "Iago Porto, ingeniero de software y Product Owner",
  },
  skipLink: "Saltar al contenido",
  presentation: {
    role: "Ingeniero de Software y Product Owner",
    taglineBefore: "Desarrollo ",
    taglineStrong: "software a medida",
    taglineAfter:
      " para empresas industriales y negocios en crecimiento, de la idea a producción.",
    cta: "Abierto a proyectos freelance",
  },
  menu: {
    label: "Principal",
    toggle: "Abrir o cerrar la navegación",
    items: {
      about: "Sobre mí",
      services: "Servicios",
      experience: "Experiencia",
      projects: "Proyectos",
    },
  },
  languageSwitcher: { label: "Idioma" },
  contact: {
    label: "Contacto",
    github: "Perfil de GitHub",
    linkedin: "Perfil de LinkedIn",
    email: "Escribir a iagoportomontes@gmail.com",
    resume: "Currículum (PDF, en inglés)",
  },
  about: {
    title: "Sobre mí",
    paragraphs: [
      "Soy Iago Porto, ingeniero de software y Product Owner. Llevo los últimos años construyendo software para la industria: plataformas de automatización en Imatia, herramientas de pruebas de vehículos en Technica Engineering y, ahora, monitorización en tiempo real para conserveras en BlueAtlantIQ.",
      "Trabajo en todo el producto, no solo en el código. Me siento con quienes lo van a usar para decidir qué merece la pena construir, y luego lo construyo de principio a fin, de la base de datos a la interfaz, con tests y CI/CD para que siga siendo fácil de cambiar.",
      "Me importa el software que compensa: menos pasos manuales, menos costes y herramientas que la gente quiere usar. Mi stack habitual es Python (FastAPI, Django), Java/Spring, TypeScript/React y PostgreSQL, con Android o C++ cuando el proyecto lo pide.",
      "Además de mi puesto en BlueAtlantIQ, acepto proyectos freelance pequeños y medianos. Si tienes uno en mente, o simplemente quieres hablar de software, escríbeme.",
      "Cuando no estoy programando, seguramente me encuentres escalando, en algún monte o intentando no confundir una seta.",
    ],
  },
  services: {
    title: "Servicios",
    intro:
      "Hago proyectos freelance para empresas y startups que necesitan convertir una idea, o un proceso que todavía vive en hojas de cálculo, en software que funcione en producción.",
    items: {
      webApps: {
        title: "Aplicaciones web y APIs",
        description:
          "Herramientas internas, paneles de control y portales para clientes, de la base de datos a la interfaz. Hechas para mantenerse, no solo para enseñarse.",
      },
      automation: {
        title: "Automatización e integraciones",
        description:
          "Sustituyo pasos manuales y flujos en hojas de cálculo por software, conecto los sistemas que ya usas y monto CI/CD para que publicar deje de ser un riesgo.",
      },
      ai: {
        title: "Integración de IA",
        description:
          "Pon la IA a trabajar con tus datos y herramientas: asistentes, servidores MCP y funciones con LLM con acceso seguro y controlado a tus sistemas.",
      },
      product: {
        title: "Producto y MVP",
        description:
          "Convierto una idea en un MVP acotado y una hoja de ruta realista: qué construir primero, qué dejar fuera y por qué.",
      },
    },
    processTitle: "Cómo trabajo",
    steps: [
      {
        title: "Llamada",
        description: "Hablamos del problema, no de la tecnología.",
      },
      {
        title: "Propuesta",
        description: "Alcance, plazos y presupuesto claros y por escrito.",
      },
      {
        title: "Desarrollo",
        description: "Iteraciones cortas con una demo que puedes probar.",
      },
      {
        title: "Entrega",
        description: "Desplegado, documentado y en tus manos.",
      },
    ],
    ctaTitle: "¿Tienes un proyecto en mente?",
    ctaText: "Cuéntame qué necesitas y te respondo.",
    ctaButton: "Hablemos",
    emailSubject: "Proyecto freelance",
  },
  experience: {
    title: "Experiencia",
    at: "en",
    jobs: {
      blueatlantiq: {
        position: "Ingeniero de Software",
        start: "Noviembre 2026",
        end: "Actualidad",
        details: [
          "Me incorporé a BlueAtlantIQ, la nueva empresa de datos e IA del grupo Hermasa (Vigo), que desarrolla soluciones digitales para plantas conserveras sobre la maquinaria de Hermasa.",
          "Desarrollo TunaView, la plataforma que monitoriza en tiempo real la productividad y el rendimiento de las líneas de procesado de atún.",
          "Construyo el agente Blue Edge, el software que se ejecuta en el edge, dentro de las conserveras, junto a las líneas de producción.",
        ],
      },
      technica: {
        position: "Ingeniero de Software y Product Owner",
        start: "Abril 2025",
        end: "Octubre 2026",
        note: "Entré como ingeniero de software y asumí el rol de Product Owner en agosto de 2026.",
        details: [
          "Diseñé y entregué una plataforma de pruebas full-stack que sustituyó los flujos basados en hojas de cálculo: los ingenieros lanzan ahora las pruebas de vehículos con un solo clic (hubo aplausos, de verdad).",
          "Gestioné el backlog del producto: escribí y refiné historias de usuario, prioricé por valor de negocio y planifiqué sprints que mantenían al equipo entregando.",
          "Alineé a stakeholders y clientes en torno a la visión del producto, convirtiendo requisitos en una hoja de ruta clara que el equipo podía ejecutar.",
          "Lideré la arquitectura de la plataforma y estructuré el backend con Domain-Driven Design, con PostgreSQL para los datos relacionales y SQLite para almacenamiento embebido y que funciona sin conexión.",
          "Construí un banco de pruebas que automatiza la configuración de tests de vehículos, para que los ingenieros lancen escenarios sin cableado ni configuración manual.",
          "Creé un servidor MCP (Model Context Protocol) que da a los asistentes de IA acceso seguro y controlado a las herramientas internas del equipo.",
          "Monté pipelines de CI/CD en GitLab y tests automáticos (pytest + Vitest) que hicieron las publicaciones predecibles en lugar de heroicas.",
          "Fui mentor de desarrolladores junior y de nuestro becario, y dinamicé las ceremonias ágiles y las revisiones de código del equipo.",
        ],
      },
      imatia: {
        position: "Ingeniero de Software",
        start: "Mayo 2023",
        end: "Marzo 2025",
        details: [
          "Diseñé y desplegué microservicios y APIs REST en Java/Spring para automatización industrial.",
          "Refactoricé módulos heredados, mejorando el rendimiento y facilitando el mantenimiento.",
          "Optimicé consultas en Oracle y PostgreSQL y gestioné los cambios de esquema con Liquibase.",
          "Automaticé la logística de camiones e integré herramientas de administración de telecomunicaciones para clientes del sector público.",
          "Desarrollé paneles de monitorización en tiempo real con JavaFX y Android para visualizar el estado de los sistemas.",
          "Desarrollé un microservicio de OCR en C++ para detectar matrículas, integrado con Spring.",
          "Reduje a menos de la mitad el tiempo de ejecución de consultas SQL y pulí los flujos de una app Android para mejorar la experiencia de usuario.",
        ],
      },
    },
  },
  projects: {
    title: "Proyectos",
    caseStudiesTitle: "Casos reales",
    caseStudiesIntro:
      "Trabajo que hice para empresas, contado sin detalles confidenciales.",
    problemLabel: "Problema",
    solutionLabel: "Qué construí",
    resultLabel: "Resultado",
    caseStudies: {
      testingPlatform: {
        context: "Empresa de ingeniería de automoción · 2025–2026",
        title: "De hojas de cálculo a pruebas de vehículos con un clic",
        problem:
          "Los ingenieros preparaban y lanzaban las pruebas de vehículos con hojas de cálculo y pasos manuales: lento, repetitivo y fácil de equivocarse.",
        solution:
          "Una plataforma de pruebas full-stack: servicios en Python (FastAPI, Django) que dirigen la automatización, una interfaz en React, pipelines de CI/CD y tests automáticos.",
        result:
          "Las pruebas se lanzan con un clic, las hojas de cálculo desaparecieron y los ingenieros empiezan a probar antes. (Hubo aplausos, de verdad.)",
      },
      mcpServer: {
        context: "Empresa de ingeniería de automoción · 2026",
        title: "Acceso seguro de asistentes de IA a herramientas internas",
        problem:
          "El equipo quería que los asistentes de IA le ayudaran con sus herramientas internas, sin darles acceso sin control.",
        solution:
          "Un servidor MCP (Model Context Protocol) que ofrece a los asistentes de IA un conjunto definido de herramientas del equipo.",
        result:
          "Los asistentes pueden usar las herramientas del equipo, pero solo con las operaciones que el servidor permite.",
      },
      sqlTuning: {
        context: "Empresa de automatización industrial · 2023–2025",
        title: "Consultas a base de datos el doble de rápidas",
        problem:
          "Consultas SQL lentas en Oracle y PostgreSQL frenaban aplicaciones industriales.",
        solution:
          "Optimicé las consultas más pesadas y puse los cambios de esquema bajo control de versiones con Liquibase.",
        result: "El tiempo de ejecución de las consultas bajó más de un 50 %.",
      },
      plateOcr: {
        context: "Empresa de automatización industrial · 2023–2025",
        title: "Reconocimiento de matrículas como servicio",
        problem:
          "Una plataforma Java/Spring de automatización industrial necesitaba leer matrículas de vehículos automáticamente.",
        solution:
          "Un microservicio de OCR en C++ que detecta y lee matrículas, integrado con el backend en Spring.",
        result:
          "La lectura de matrículas funciona como un servicio propio al que el resto de la plataforma llama cuando lo necesita.",
      },
    },
    sideProjectsTitle: "Proyectos personales",
    sourceCode: (name) => `Código fuente de ${name} en GitHub`,
    sideProjects: {
      autoguard: {
        label: "Proyecto universitario",
        description:
          "App Android que detecta en tiempo real la somnolencia y la distracción del conductor con MediaPipe Face Mesh.",
      },
      firefly: {
        label: "Proyecto universitario",
        description:
          "Controlador de vuelo de un dron en Raspberry Pi + Navio: lazos PID en C++, filtro de Kalman y telemetría con Zenoh.",
      },
    },
  },
  footer: {
    compiledWith: "Compilado con",
    andCaffeine: "y cafeína",
    viewSource: "Ver el código del portfolio en GitHub",
    rights: "Todos los derechos reservados.",
  },
};

export default es;
