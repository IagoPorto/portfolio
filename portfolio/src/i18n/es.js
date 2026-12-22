// Spanish copy. Same shape as en.js.
const es = {
  name: "Español",
  meta: {
    title: "Iago Porto · Ingeniero de Software y Product Owner",
    description:
      "Iago Porto, ingeniero de software y Product Owner en Galicia. Trabajo mano a mano con el cliente y desarrollo software a medida para empresas industriales y negocios en crecimiento, de la idea a producción. Abierto a proyectos freelance.",
    socialDescription:
      "Trabajo mano a mano con el cliente para convertir sus problemas en software que funciona en producción.",
    ogLocale: "es_ES",
    imageAlt: "Iago Porto, ingeniero de software y Product Owner",
  },
  skipLink: "Saltar al contenido",
  presentation: {
    role: "Ingeniero de Software y Product Owner",
    taglineBefore: "Trabajo ",
    taglineStrong: "mano a mano con el cliente",
    taglineAfter:
      " para convertir sus problemas en software que funciona en producción.",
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
  globe: {
    title: "patito_de_goma.exe",
    rotation: "rot",
    hint: "arrastra para girar",
  },
  languageSwitcher: { label: "Idioma" },
  contact: {
    label: "Contacto",
    github: "Perfil de GitHub",
    linkedin: "Perfil de LinkedIn",
    email: "Escribir a hola@iagoporto.com",
    resume: "Currículum (PDF)",
  },
  about: {
    title: "Sobre mí",
    paragraphs: [
      "Soy Iago Porto, ingeniero de software y Product Owner. Llevo los últimos años construyendo software para la industria: plataformas de automatización en Imatia, herramientas de pruebas de vehículos en Technica Engineering y, ahora, monitorización en tiempo real para conserveras en BlueAtlantIQ.",
      "Trato directamente con clientes y usuarios, además de programar. Me siento con ellos para entender el problema y decidir qué merece la pena construir. Luego lo construyo de principio a fin, de la base de datos a la interfaz, con tests y CI/CD para que siga siendo fácil de cambiar.",
      "Me importa el software que compensa: menos pasos manuales, menos costes y herramientas que la gente quiere usar. Mi stack habitual es Python (FastAPI, Django), Java/Spring, TypeScript/React y PostgreSQL, con Android o C++ cuando el proyecto lo pide.",
      "Además de mi puesto en BlueAtlantIQ, acepto proyectos freelance pequeños y medianos. Si tienes uno en mente, o simplemente quieres hablar de software, escríbeme.",
      "Cuando no estoy programando, seguramente me encuentres escalando, en algún monte o intentando no confundir una seta.",
    ],
  },
  services: {
    title: "Servicios",
    intro:
      "Hago proyectos freelance para empresas y startups que necesitan convertir una idea, o un proceso que todavía se hace a mano, en software que funcione en producción.",
    items: {
      webApps: {
        title: "Aplicaciones web y APIs",
        description:
          "Herramientas internas, paneles de control y portales para clientes, de la base de datos a la interfaz. Hechas para mantenerse, no solo para enseñarse.",
      },
      automation: {
        title: "Automatización e integraciones",
        description:
          "Sustituyo pasos manuales y repetitivos por software, conecto los sistemas que ya usas y monto CI/CD para que publicar deje de ser un riesgo.",
      },
      ai: {
        title: "Integración de IA",
        description:
          "Vemos juntos dónde te ahorra trabajo la IA y la conecto a tus datos y herramientas: asistentes, servidores MCP y funciones con LLM, con acceso seguro y controlado a tus sistemas.",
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
          "Próximamente trabajaré también directamente con las conserveras, para que lo que construimos encaje con el día a día de la planta.",
        ],
      },
      technica: {
        position: "Ingeniero de Software y Product Owner",
        start: "Abril 2025",
        end: "Octubre 2026",
        note: "Entré como ingeniero de software y me ascendieron a Product Owner en agosto de 2026, sin dejar de programar en el equipo.",
        details: [
          "Trabajé con clientes y stakeholders para alinear la visión del producto, y la convertí en backlog, hoja de ruta e historias de usuario priorizadas por valor de negocio.",
          "Diseñé y entregué una plataforma de pruebas full-stack que sustituyó las pruebas de vehículos lanzadas a mano por SSH: un calendario con reservas evitó que los ingenieros se pisaran las ejecuciones unos a otros, y las pruebas se lanzan ahora con un solo clic (hubo aplausos, de verdad).",
          "Construí su interfaz de gestión en TypeScript y React, integrada directamente con los servicios backend, reduciendo un 30 % la latencia entre la interfaz y la API.",
          "Diseñé una plataforma distribuida de orquestación en Python, estructurada con Domain-Driven Design, que sustituyó un monolito de Jenkins por servicios edge desacoplados que ejecutan pruebas en paralelo.",
          "Creé un servidor MCP (Model Context Protocol) que da a los asistentes de IA acceso seguro y controlado a herramientas internas, aumentando un 15 % su adopción entre usuarios técnicos.",
          "Diseñé un entorno de desarrollo multiagente sobre OpenCode, con agentes especializados en frontend, backend, orquestación, QA y CI/CD.",
          "Refactoricé las capas de persistencia SQL, reduciendo un 40 % la latencia de la base de datos en los servicios en producción.",
          "Rediseñé los despliegues con binarios de Python compilados con Nuitka en paquetes Debian, reduciendo un 70 % el tiempo de despliegue en equipos con pocos recursos.",
          "Mantuve una cobertura de tests superior al 85 % en todo el stack con TDD, tests de mutación con Stryker y tests end-to-end con Stagehand AI, ejecutados en GitLab CI/CD.",
          "Fui mentor de desarrolladores junior y de nuestro becario, y dinamicé las ceremonias ágiles y las revisiones de código del equipo.",
        ],
      },
      imatia: {
        position: "Ingeniero de Software",
        start: "Mayo 2023",
        end: "Marzo 2025",
        note: "A jornada completa, compaginado con el último curso de Ingeniería de Telecomunicación.",
        details: [
          "Desarrollé APIs REST en Java Spring Boot que conectan más de 7.000 dispositivos para optimizar en tiempo real las rutas logísticas.",
          "Reduje a menos de la mitad el tiempo de ejecución de consultas SQL optimizando Oracle y PostgreSQL en código heredado, gestionando los cambios de esquema con Liquibase y reduciendo deuda técnica de forma continua.",
          "Desarrollé un microservicio de OCR en C++ para reconocer matrículas, integrado con Spring, reduciendo la dependencia de proveedores externos.",
          "Desarrollé paneles de monitorización en tiempo real con JavaFX y Android para visualizar el estado de los sistemas.",
          "Integré herramientas de administración de telecomunicaciones para clientes del sector público.",
          "Resolví errores críticos en producción dentro de un equipo Agile Scrum, manteniendo la operativa diaria.",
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
        title: "De SSH a mano a pruebas de vehículos reservadas y con un clic",
        problem:
          "Los ingenieros lanzaban las pruebas de vehículos a mano, conectándose por SSH a las máquinas de pruebas. Cuando varios se conectaban a la vez a la misma máquina, se invalidaban las ejecuciones unos a otros.",
        solution:
          "Una plataforma de pruebas full-stack: servicios en Python (FastAPI, Django) que dirigen la automatización, una interfaz en React con un calendario para reservar las máquinas de pruebas, pipelines de CI/CD y tests automáticos.",
        result:
          "Cada máquina tiene una sola reserva a la vez, así que las ejecuciones ya no chocan, y las pruebas se lanzan con un clic. (Hubo aplausos, de verdad.)",
      },
      mcpServer: {
        context: "Empresa de ingeniería de automoción · 2026",
        title: "Acceso seguro de asistentes de IA a herramientas internas",
        problem:
          "El equipo quería que los asistentes de IA le ayudaran con sus herramientas internas, sin darles acceso sin control.",
        solution:
          "Un servidor MCP (Model Context Protocol) que ofrece a los asistentes de IA un conjunto definido de herramientas del equipo.",
        result:
          "Los asistentes solo pueden usar las herramientas del equipo con las operaciones que el servidor permite, y su adopción entre usuarios técnicos subió un 15 %.",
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
    sourceLink: "Código fuente",
    tryLink: "Pruébalo",
    tryProject: (name) => `Pruébalo: ${name}`,
    sideProjects: {
      oneTwoEight: {
        label: "Proyecto personal",
        description:
          "Una pregunta tech al día, la misma para todo el mundo. Escribes la respuesta: tienes 8 intentos, y cada fallo te quita la mitad de los 128 puntos, pero te da una pista.",
        imageAlt:
          "El logo de 128 sobre un registro de 8 bits con el bit de 128 encendido y el texto «One tech question a day»",
      },
      anaquel: {
        label: "Proyecto personal",
        description:
          "Tus epubs en una estantería de verdad: una biblioteca de ebooks autoalojada en la que cada libro recibe un lomo y una portada inventados. Ábrelo para descargarlo, convertirlo con calibre o enviarlo a tu Kindle.",
        imageAlt:
          "Anaquel con Moby-Dick abierto delante de una estantería verde: los datos en la página izquierda; descargar, enviar al Kindle y otros formatos en la derecha",
      },
      gitWrapped: {
        label: "Proyecto personal",
        description:
          "Escribe un usuario de GitHub y ve su año de contribuciones públicas como una carta estelar y un globo 3D que puedes girar. Cada día es una estrella.",
        imageAlt:
          "Portada de Git Wrapped: el título «Your year in code, charted like the night sky» junto a una carta estelar redonda",
      },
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
  notFound: {
    title: "Página no encontrada · Iago Porto",
    code: "error 404: no encontrada",
    heading: "Esta página no existe",
    text: "Ni el patito de goma ha sido capaz de encontrarla. Puede que el enlace esté roto o que la página se haya movido; el resto de la web sigue donde la dejaste.",
    home: "Volver a la página principal",
    projects: "Ver mis proyectos",
    contact: "Escríbeme",
  },
  cv: {
    title: "Iago Porto · CV",
    description:
      "CV de Iago Porto, ingeniero de software full-stack en BlueAtlantIQ (Vigo), con experiencia como Product Owner.",
    headline: "Ingeniero de Software Full-Stack en BlueAtlantIQ",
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
      "Ingeniero de software full-stack en BlueAtlantIQ (grupo Hermasa), donde desarrollo software en tiempo real para plantas conserveras. Más de 3 años llevando software a producción, de interfaces en React y TypeScript a backends en Python y Java sobre PostgreSQL, además de gestión de producto y trato directo con clientes en Technica Engineering. Evoluciono plataformas existentes, resuelvo problemas complejos en producción y uso herramientas de IA para mejorar la calidad y la velocidad.",
    education: [
      {
        school: "Universidad de Vigo",
        degree: "Ingeniería de Telecomunicación (Telemática)",
        start: "Septiembre 2020",
        end: "Mayo 2024",
      },
    ],
    skills: [
      {
        label: "Lenguajes y frameworks",
        items:
          "Python (FastAPI, Django), TypeScript, JavaScript, Node.js/Express, Java (Spring Boot), React, Astro, SQL",
      },
      {
        label: "Arquitectura y datos",
        items:
          "Sistemas distribuidos, microservicios, Domain-Driven Design, arquitectura hexagonal, RabbitMQ, PostgreSQL, SQLite, Oracle",
      },
      {
        label: "DevOps y testing",
        items:
          "Docker, GitLab CI/CD, GitHub Actions, Jenkins, Nginx, TDD, Stryker, Prometheus, Grafana, Loki",
      },
      {
        label: "Herramientas de IA",
        items:
          "Model Context Protocol (MCP), flujos de trabajo con IA, entornos multiagente, Stagehand AI",
      },
      {
        label: "Producto",
        items:
          "Product ownership, trato con clientes, priorización del backlog, alineación con stakeholders, Agile/Scrum",
      },
    ],
    languages: "Español (nativo), gallego (nativo), inglés (nivel profesional)",
  },
  footer: {
    compiledWith: "Compilado con",
    andCaffeine: "y cafeína",
    viewSource: "Ver el código del portfolio en GitHub",
    rights: "Todos los derechos reservados.",
  },
};

export default es;
