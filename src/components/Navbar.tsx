import { useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import * as m from 'framer-motion/m'
import { Menu, X } from 'lucide-react'
import { profile, ui } from '../data/content'
import { useLang } from '../i18n/LanguageContext'
import { useActiveSection } from '../hooks/useActiveSection'
import LanguageToggle from './LanguageToggle'
import ThemeToggle from './ThemeToggle'

const links = [
  { id: 'about', label: ui.nav.about },
  { id: 'skills', label: ui.nav.skills },
  { id: 'projects', label: ui.nav.projects },
  { id: 'journey', label: ui.nav.journey },
  { id: 'contact', label: ui.nav.contact },
] as const

const sectionIds = links.map((l) => l.id)

export default function Navbar() {
  const { t } = useLang()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useActiveSection(sectionIds)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const isActive = (id: string) => active === id

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300 ${
        scrolled || open
          ? 'border-b border-white/50 bg-paper/60 shadow-sm shadow-slate-900/[0.03] backdrop-blur-xl backdrop-saturate-150 dark:border-white/[0.06] dark:bg-ink/55'
          : 'border-b border-transparent'
      }`}
    >
      <nav aria-label={t(ui.nav.mainNav)} className="container-page flex h-16 items-center justify-between">
        <a href="#top" className="group flex items-center gap-2.5 font-semibold text-slate-900 dark:text-white">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-accent-600 font-mono text-xs font-medium text-white dark:bg-accent-500">
            {profile.initials}
          </span>
          <span className="hidden tracking-tight sm:inline">{profile.name}</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                aria-current={isActive(link.id) ? 'true' : undefined}
                className={`rounded-lg px-3 py-2 text-sm transition-colors ${
                  isActive(link.id)
                    ? 'text-slate-900 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                {t(link.label)}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1">
          <LanguageToggle />
          <ThemeToggle />
          <button
            type="button"
            className="icon-btn md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={t(open ? ui.nav.closeMenu : ui.nav.openMenu)}
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden md:hidden"
          >
            <ul className="container-page flex flex-col gap-1 pb-4">
              {links.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-3 py-2.5 text-base text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    {t(link.label)}
                  </a>
                </li>
              ))}
            </ul>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  )
}
