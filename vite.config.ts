import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// GitHub Pages serves this project site from https://youssefelkondakly.github.io/ymk/
export default defineConfig({
  base: '/ymk/',
  plugins: [react(), tailwindcss()],
  // Build-time constant so server-rendered and hydrated markup always agree.
  define: {
    __BUILD_YEAR__: JSON.stringify(new Date().getFullYear()),
  },
  build: {
    target: 'es2022',
  },
});
