import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { cvDevServer } from './scripts/vite-cv-dev.js';

export default defineConfig({
  // cvDevServer: /cv/ pages and their PDFs under `npm run dev`.
  plugins: [react(), cvDevServer()],
  // Served from the root of https://iagoporto.com (see public/CNAME).
  base: '/',
  build: {
    // three.js lives in its own chunk that is only fetched once the page is
    // idle (see src/components/Globe3D.jsx), so its size never blocks paint.
    chunkSizeWarningLimit: 600,
  },
});
