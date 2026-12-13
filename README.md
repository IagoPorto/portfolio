# Portfolio Website

[![React](https://img.shields.io/badge/React-blue?style=flat&logo=react&logoColor=white)](https://reactjs.org)
[![JavaScript](https://img.shields.io/badge/JavaScript-yellow?style=flat&logo=javascript&logoColor=black)](https://developer.mozilla.org/docs/Web/JavaScript)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow?style=flat)](https://opensource.org/licenses/MIT)

A personal portfolio website built using **React**, deployed at
**[iagoporto.com](https://iagoporto.com/)**.

## Overview

This repository hosts my portfolio website, showcasing my work as a
**Software Engineer & Product Owner**: projects, experience, and skills with a
clean, editorial dark design.

![The portfolio home page: intro, the wireframe rubber duck and the About section](img/portfolio.webp)

## Features

- **Responsive Design:** Adapts seamlessly to various screen sizes, with a
  hamburger navigation on mobile.
- **Design system:** CSS custom properties for colors and typography
  (Fraunces, Instrument Sans, Spline Sans Mono), consistent across components.
- **3D signature piece:** A rubber duck (every programmer needs one) drawn as a
  glowing pink 80s wireframe in Three.js, loaded only once
  the page is idle so it never delays first paint. Drag it sideways (mouse or
  finger) to spin it.
- **Prerendered:** The page ships as static HTML and is hydrated by React, so
  search engines and AI agents can read it without running JavaScript.
- **Three languages:** English, Spanish and Galician, each prerendered at its
  own URL (`/`, `/es/`, `/gl/`).
- **CV built from the site:** `/cv/` pages in each language, printed to a
  one-page PDF on every deploy, so the resume never drifts from the site.
- **Agent-friendly:** `llms.txt`, schema.org JSON-LD, semantic landmarks.
- **Motion that respects users:** staggered load-in, scroll reveals, and a
  subtle cursor glow - all disabled under `prefers-reduced-motion`.
- **Component-Based Architecture:** Built with reusable React components.
- **Optimized Build:** Fast development and production builds.
- **Lighthouse 100s:** Performance, Accessibility, Best Practices, SEO and
  Agentic Browsing on both mobile and desktop.

## Installation

1. **Clone the Repository:**

   ```bash
   git clone https://github.com/IagoPorto/portfolio.git
   cd portfolio/portfolio
   ```

2. **Install Dependencies**:

   ```bash
   npm install
   ```

3. **Run the Development Server**:

   ```bash
   npm run dev
   ```

## Scripts
The following commands are available:

| Command	| Description|
|-----------|------------|
| npm run dev	| Start the development server|
| npm run build	| Production build with prerendered HTML in `dist/`|
| npm run preview	| Serve the production build locally|
| npm test	| Run the test suite|
| npm run format:check	| Check code formatting with oxfmt|
| npm run format:fix	| Automatically fix code formatting|
| npm run lint:check	| Check code for linting errors with oxlint|
| npm run lint:fix	| Automatically fix linting issues|
| npm run test:coverage	| Run tests and display code coverage report|

## Continuous Integration and Deployment

GitHub Actions run on every pull request and push to `master`:

- format:check
- lint:check
- test:coverage

When all three pass on a push to `master`, the site is built (with
prerendered HTML) and deployed to the `gh-pages` branch, which GitHub Pages
serves at https://iagoporto.com/.

## Disclaimer
This code is provided as-is, without any warranties or guarantees. Use it at your own risk.

If you use any part of this code in your projects, please mention me and provide a link to this repository.

Also, ensure you comply with the terms of the MIT License and give appropriate credit.

## Contributions

Contributions are welcome! If you have ideas for improvements or bug fixes, please open an issue or submit a pull request following standard best practices.

## License

This project is licensed under the MIT License. See the LICENSE file for details.
