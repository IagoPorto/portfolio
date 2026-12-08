# TODO: orientar el portfolio a clientes freelance

Ordenado de más a menos impacto. Al cambiar contenido, recuerda actualizar
`public/llms.txt`, el JSON-LD de `index.html` y `lastmod` en `public/sitemap.xml`.

## Prioridad alta

- [x] **Sección de servicios.** Decir que trabajo como freelance y qué ofrezco:
      webs y aplicaciones a medida, automatizar procesos que hoy van con Excel,
      integraciones con IA, backend y APIs. Incluir cómo trabajo (pasos) y,
      opcionalmente, un precio orientativo ("desde…").
- [x] **Botón de contacto claro.** Tipo "¿Tienes un proyecto? Hablemos", con
      correo o enlace para reservar una llamada (p. ej. Cal.com). Visible en la
      cabecera y al final de la página, no solo en los iconos laterales.
- [x] **Versión en español**, con palabras clave locales ("desarrollador
      freelance Vigo / Galicia"). Hecho también en gallego (`/es/` y `/gl/`).
      Falta: el CV en PDF sigue solo en inglés.
- [x] **Casos reales en lugar de "Coming soon".** Quitar la tarjeta
      `ProjectSkeleton` y añadir 2-3 casos (problema → solución → resultado),
      contando trabajo profesional sin nombrar al cliente si hace falta:
  - [x] Plataforma de pruebas que sustituyó flujos basados en hojas de cálculo
  - [x] Servicio de OCR de matrículas en C++
  - [x] Consultas SQL un 50 % más rápidas
  - [x] Servidor MCP para herramientas internas
  - [ ] TunaView (si se puede contar)
- [ ] **Revisar los casos reales**: confirmar que el NDA permite contarlos así y
      añadir cifras concretas donde las haya (p. ej. cuánto bajó el tiempo de
      prueba en la plataforma).
- [ ] **Un proyecto propio orientado a clientes**: p. ej. demo de panel
      industrial con datos simulados, un servidor MCP open source, o
      "de hoja de cálculo a app".
- [ ] **Un primer cliente real**, aunque sea con descuento, para tener un
      testimonio y un resultado de verdad.
- [x] **Dominio propio**: `iagoporto.com`, comprado en Cloudflare, con HTTPS
      en GitHub Pages y la web servida desde la raíz. Iconos cuadrados para
      que el logo salga en los buscadores.

## Prioridad media

- [x] **Reescribir el texto pensando en el cliente**: resultados en vez de
      jerga (DDD, SAFe, "own the backlog"). Hecho en "Sobre mí"; la sección de
      Experiencia mantiene el detalle técnico para reclutadores.
- [x] **Frase principal más concreta**, p. ej. "Desarrollo software a medida
      para empresas industriales y pymes: de la idea a producción."
- [ ] **Generar confianza**: foto, 2-3 testimonios o recomendaciones de
      LinkedIn.
- [x] **Indicar disponibilidad** (p. ej. "disponible para proyectos pequeños o
      medianos").
- [ ] **Revisar si el contrato con BlueAtlantIQ tiene cláusula de
      exclusividad** antes de anunciarme como freelance.

## Arreglos rápidos en Experiencia (`src/components/ExperienceSection.jsx`)

- [x] Fechas solapadas en Technica (SE abr 2025–sep 2026 / SE & PO ago–oct
      2026): juntarlo como una evolución dentro de la misma empresa.
- [x] Quitar la frase repetida "Built CI/CD pipelines that removed manual
      deployment steps… hero moments", que aparece en dos puestos.
- [x] El enlace de BlueAtlantIQ lleva a hermasa.com: enlazar a la web de
      BlueAtlantIQ si existe.

## Dominio y visibilidad (lo hago yo, ~10 min cada uno)

- [ ] **Google Search Console**: añadir `iagoporto.com` como propiedad de tipo
      *dominio*, verificarla con un TXT en Cloudflare, enviar
      `https://iagoporto.com/sitemap.xml` y pedir la indexación de la portada.
- [ ] **Bing Webmaster Tools**: importar la configuración desde Search Console
      (Bing también alimenta a DuckDuckGo).
- [ ] **Enlazar `iagoporto.com` desde mis perfiles**: LinkedIn (contacto y
      extracto), GitHub (campo *Website* y descripción del repo), X. Cambiar
      cualquier enlace antiguo a `iagoporto.github.io/portfolio`.
- [ ] **Correo con mi dominio** (`hola@iagoporto.com`): activar Cloudflare
      Email Routing hacia Gmail. Luego, cambiar el correo en la web (icono de
      contacto, botón "Hablemos"), `llms.txt` y el JSON-LD.
- [ ] Mantener los registros de GitHub Pages en Cloudflare en **DNS only**
      (nube gris) y no borrar nunca el TXT `_github-pages-challenge-…`.

## Medir

- [ ] **Cloudflare Web Analytics** (gratis, sin cookies, sin banner): en la
      cuenta de Cloudflare, *Web Analytics → Add a site* → `iagoporto.com` →
      instalación manual con JavaScript. Pasar el token para añadir el script
      a la web y comprobar que Lighthouse sigue en 100.
- [ ] Revisar cada mes en Search Console por qué búsquedas aparezco y en qué
      posición, y ajustar textos con las palabras de abajo.

## Contenido pendiente

- [ ] **CV en español** (y quizá en gallego), enlazado según el idioma de la
      página.
- [ ] **Foto** en la web.
- [ ] **2-3 recomendaciones en LinkedIn** de antiguos compañeros o jefes, para
      añadirlas como testimonios.

## Otros sitios

- [ ] **Portfolio de mi novia**: su propio dominio (`sunombre.com`), registrado
      a su nombre, en GitHub Pages o Cloudflare Pages.
- [ ] **Web de la marca de mi padre**: dominio a su nombre (`.es` si vende
      sobre todo en España; quizá también el `.com` para proteger la marca),
      alojada en **Cloudflare Pages** (GitHub Pages no permite e-commerce).
- [ ] **Tienda de mi padre**: empezar con la web estática + **Stripe** (Payment
      Links o Checkout): sin cuota mensual, solo comisión por venta. Pasar a
      Shopify si el catálogo crece. Cuenta de Stripe y cobros a su nombre.
      Antes de vender: aviso legal, privacidad, cookies, condiciones de venta,
      derecho de desistimiento de 14 días, y alta para facturar (consultar con
      su gestor).

## Palabras clave para posicionar

Para usar de forma natural en títulos, encabezados, descripción de la página,
casos de estudio y, si algún día hay, artículos. Mejor pocas y bien colocadas
que repetirlas en todas partes. Las búsquedas largas y concretas ("long tail")
son mucho más fáciles de ganar que las genéricas. **Confirmar la ciudad antes
de usarla** (Vigo, Pontevedra…).

**Marca personal** (lo primero: salir el 1º con mi nombre)
- Iago Porto
- Iago Porto Montes
- Iago Porto ingeniero de software / software engineer
- Iago Porto freelance

**Freelance local (español)**
- desarrollador freelance Vigo / Galicia
- programador freelance Galicia
- ingeniero de software freelance Galicia
- desarrollo de software a medida Vigo / Galicia
- aplicaciones web a medida para empresas
- desarrollo de software para pymes Galicia

**Freelance local (gallego)**
- desenvolvedor freelance Galicia / Vigo
- programador freelance Galicia
- software á medida Galicia

**Servicios concretos (donde hay menos competencia)**
- automatización de procesos con software / sustituir Excel por una aplicación
- integración de IA en empresas / asistentes de IA con datos de la empresa
- servidor MCP (Model Context Protocol) a medida
- software industrial / monitorización en tiempo real de líneas de producción
- desarrollo de MVP para startups
- Product Owner freelance

**Inglés (clientes y reclutadores fuera de España)**
- freelance software engineer Spain
- freelance Python / FastAPI developer
- MCP server developer
- industrial software engineer
- software engineer and product owner

**Ideas para posicionar sin tocar mucho la web**
- [ ] **Perfil de empresa en Google (Google Business Profile)** como negocio
      de servicios sin dirección pública: ayuda mucho en búsquedas locales
      tipo "programador freelance Vigo".
- [ ] Mencionar la zona (Galicia / Vigo) en la descripción de la página y en
      la sección de servicios, una vez confirmada.
- [ ] Un artículo corto por caso de estudio (p. ej. "Cómo sustituimos hojas de
      cálculo por una plataforma de pruebas"): cada uno es una página más que
      puede salir en Google.
