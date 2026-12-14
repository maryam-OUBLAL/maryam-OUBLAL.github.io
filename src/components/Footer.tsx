import { ArrowUp, Mail } from 'lucide-react'
import { hasLinkedin, profile, ui } from '../data/content'
import { useLang } from '../i18n/LanguageContext'
import { GithubIcon, LinkedinIcon } from './BrandIcons'

export default function Footer() {
  const { t } = useLang()
  return (
    <footer className="border-t border-slate-200 py-10 dark:border-slate-800">
      <div className="container-page flex flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="text-sm text-slate-700 dark:text-slate-300">© 2026 {profile.name}</p>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{t(ui.footer.built)}</p>
        </div>
        <div className="flex items-center gap-1">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="GitHub">
            <GithubIcon />
          </a>
          {hasLinkedin && (
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="LinkedIn">
              <LinkedinIcon />
            </a>
          )}
          <a href={`mailto:${profile.email}`} className="icon-btn" aria-label={`Email : ${profile.email}`}>
            <Mail size={18} aria-hidden="true" />
          </a>
          <a href="#top" className="btn-ghost ml-2 px-3 py-2 text-xs">
            <ArrowUp size={14} aria-hidden="true" />
            {t(ui.footer.backToTop)}
          </a>
        </div>
      </div>
    </footer>
  )
}
