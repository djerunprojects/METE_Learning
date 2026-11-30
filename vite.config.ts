import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Relative asset paths so the build works under any sub-path (e.g. GitHub Pages /METE_Learning/).
  base: './',
  plugins: [react()],
  // The largest file is the question bank (~710 kB, ~230 kB gzipped), loaded after the app appears.
  build: { chunkSizeWarningLimit: 800 },
})
