import { existsSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Chemin de base pour GitHub Pages :
// - dépôt "maryam-OUBLAL.github.io"  -> base = '/'
// - tout autre dépôt (ex. "portfolio") -> base = '/portfolio/'
// Le workflow GitHub Actions fournit BASE_PATH automatiquement.
// En local, on peut aussi forcer : BASE_PATH=/portfolio/ npm run build
export default defineConfig({
  base: process.env.BASE_PATH ?? '/',
  plugins: [react(), tailwindcss()],
  build: {
    // Le chunk de la scène 3D (three.js + react-three-fiber, ~250 Ko gzip) est chargé à la demande,
    // après l'affichage de la page et jamais sur mobile : il ne pèse pas sur le chargement initial.
    chunkSizeWarningLimit: 1000,
  },
  define: {
    // true si public/photo.jpg existe : sinon l'avatar à initiales est affiché directement.
    __HAS_PHOTO__: JSON.stringify(existsSync('public/photo.jpg')),
  },
})
