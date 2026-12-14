import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../hooks/useTheme'
import { useLang } from '../i18n/LanguageContext'
import { ui } from '../data/content'

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const { t } = useLang()
  const label = t(theme === 'dark' ? ui.toggles.toLight : ui.toggles.toDark)
  return (
    <button type="button" onClick={toggleTheme} className="icon-btn" aria-label={label} title={label}>
      {theme === 'dark' ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
    </button>
  )
}
