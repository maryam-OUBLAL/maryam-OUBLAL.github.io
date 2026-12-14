import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource-variable/inter'
import '@fontsource/jetbrains-mono/400.css'
import '@fontsource/jetbrains-mono/500.css'
import './index.css'
import App from './App'
import { LanguageProvider } from './i18n/LanguageContext'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <LanguageProvider>
      <App />
    </LanguageProvider>
  </StrictMode>
)

// En production le HTML est pré-rendu : on « hydrate ». En développement : rendu classique.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
