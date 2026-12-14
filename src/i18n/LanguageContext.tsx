import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Lang, Localized } from '../data/types'

type LanguageContextValue = {
  lang: Lang
  setLang: (lang: Lang) => void
  toggleLang: () => void
  /** Retourne le texte dans la langue courante. */
  t: (text: Localized | string) => string
}

const LanguageContext = createContext<LanguageContextValue | null>(null)


export function LanguageProvider({ children }: { children: ReactNode }) {
  // Français par défaut (c'est aussi la langue du HTML pré-rendu).
  const [lang, setLangState] = useState<Lang>('fr')

  // Au montage : reprend la langue choisie lors d'une visite précédente.
  useEffect(() => {
    try {
      if (localStorage.getItem('lang') === 'en') setLangState('en')
    } catch {
      /* stockage indisponible */
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const setLang = useCallback((next: Lang) => {
    setLangState(next)
    try {
      localStorage.setItem('lang', next)
    } catch {
      /* ignore */
    }
  }, [])

  const toggleLang = useCallback(() => setLang(lang === 'fr' ? 'en' : 'fr'), [lang, setLang])
  const t = useCallback((text: Localized | string) => (typeof text === 'string' ? text : text[lang]), [lang])

  const value = useMemo(() => ({ lang, setLang, toggleLang, t }), [lang, toggleLang, t])
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLang() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLang doit être utilisé dans <LanguageProvider>')
  return ctx
}
