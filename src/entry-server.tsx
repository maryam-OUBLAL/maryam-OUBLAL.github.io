// Point d'entrée du pré-rendu (build) : génère le HTML statique de la page.
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'
import { LanguageProvider } from './i18n/LanguageContext'

export function render() {
  return renderToString(
    <StrictMode>
      <LanguageProvider>
        <App />
      </LanguageProvider>
    </StrictMode>,
  )
}
