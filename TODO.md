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
- [ ] **Casos reales en lugar de "Coming soon".** Quitar la tarjeta
      `ProjectSkeleton` y añadir 2-3 casos (problema → solución → resultado),
      contando trabajo profesional sin nombrar al cliente si hace falta:
  - [ ] Plataforma de pruebas que sustituyó flujos basados en hojas de cálculo
  - [ ] Servicio de OCR de matrículas en C++
  - [ ] Consultas SQL un 50 % más rápidas
  - [ ] TunaView (si se puede contar)
- [ ] **Dominio propio** (`iagoporto.dev` o `.com`) y correo con ese dominio.
      Ojo: implica cambiar la ruta base `/portfolio/` en Vite, `index.html`,
      `robots.txt`, `sitemap.xml`, `llms.txt` y los enlaces fijos.

## Prioridad media

- [ ] **Reescribir el texto pensando en el cliente**: resultados en vez de
      jerga (DDD, SAFe, "own the backlog").
- [ ] **Frase principal más concreta**, p. ej. "Desarrollo software a medida
      para empresas industriales y pymes: de la idea a producción."
- [ ] **Generar confianza**: foto, 2-3 testimonios o recomendaciones de
      LinkedIn.
- [ ] **Indicar disponibilidad** (p. ej. "disponible para proyectos pequeños o
      medianos").
- [ ] **Revisar si el contrato con BlueAtlantIQ tiene cláusula de
      exclusividad** antes de anunciarme como freelance.

## Arreglos rápidos en Experiencia (`src/components/ExperienceSection.jsx`)

- [ ] Fechas solapadas en Technica (SE abr 2025–sep 2026 / SE & PO ago–oct
      2026): juntarlo como una evolución dentro de la misma empresa.
- [ ] Quitar la frase repetida "Built CI/CD pipelines that removed manual
      deployment steps… hero moments", que aparece en dos puestos.
- [x] El enlace de BlueAtlantIQ lleva a hermasa.com: enlazar a la web de
      BlueAtlantIQ si existe.

## Medir

- [ ] Analítica ligera y respetuosa con la privacidad (Plausible, Umami o
      GoatCounter), comprobando que Lighthouse sigue en 100.
