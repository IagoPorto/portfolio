import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/portfolio/',
  build: {
    // three.js lives in its own chunk that is only fetched once the page is
    // idle (see src/components/Globe3D.jsx), so its size never blocks paint.
    chunkSizeWarningLimit: 600,
  },
});
