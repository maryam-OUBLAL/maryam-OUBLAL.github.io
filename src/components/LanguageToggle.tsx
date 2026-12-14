import { useLang } from '../i18n/LanguageContext'
import { ui } from '../data/content'

export default function LanguageToggle() {
  const { lang, toggleLang, t } = useLang()
  const label = t(ui.toggles.language)
  return (
    <button
      type="button"
      onClick={toggleLang}
      className="icon-btn w-auto px-2.5 font-mono text-xs font-medium"
      title={label}
    >
      <span className="sr-only">{label}</span>
      <span aria-hidden="true" className={lang === 'fr' ? 'text-accent-700 dark:text-accent-300' : 'text-slate-600 dark:text-slate-400'}>FR</span>
      <span className="mx-1 text-slate-300 dark:text-slate-600" aria-hidden="true">/</span>
      <span aria-hidden="true" className={lang === 'en' ? 'text-accent-700 dark:text-accent-300' : 'text-slate-600 dark:text-slate-400'}>EN</span>
    </button>
  )
}
