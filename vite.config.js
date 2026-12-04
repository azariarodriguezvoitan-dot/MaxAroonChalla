import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Build statique : aucun serveur applicatif, sortie dans dist/ déployable
// directement sur Vercel ou Netlify.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    target: 'es2020',
    sourcemap: false,
    cssCodeSplit: true,
    // Évite de précharger Three.js (1 Mo) dès l'index : la scène est chargée au repos.
    modulePreload: false,
  },
})
