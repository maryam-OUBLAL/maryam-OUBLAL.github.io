import { ArrowRight, Download, Mail, MapPin } from 'lucide-react'
import { hasLinkedin, profile, ui } from '../data/content'
import { useLang } from '../i18n/LanguageContext'
import Avatar from './Avatar'
import HeroVisual from './HeroVisual'
import { GithubIcon, LinkedinIcon } from './BrandIcons'

/**
 * Apparition en CSS : visible dès le HTML pré-rendu, sans attendre le JavaScript.
 * Le titre et les paragraphes du hero ne sont pas animés : ils s'affichent immédiatement (meilleur LCP).
 */
const fade = (delay: number) => ({ style: { animationDelay: `${delay}s` } })

export default function Hero() {
  const { t } = useLang()
  const cvHref = `${import.meta.env.BASE_URL}${profile.cvFile}`

  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28">
      {/* Grille en perspective (sol) */}
      <div className="hero-floor pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[55%]" aria-hidden="true">
        <div className="hero-floor__grid" />
      </div>

      <div className="container-page grid items-center gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-10">
        <div className="min-w-0">
          <p
            {...fade(0)}
            className="fade-up inline-flex items-center gap-2 rounded-full border border-emerald-600/25 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-800 dark:border-emerald-400/25 dark:bg-emerald-400/10 dark:text-emerald-300"
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {t(ui.hero.availability)}
          </p>

          <h1
            id="hero-title"
            className="mt-6 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white"
          >
            <span className="block text-lg font-normal text-slate-600 sm:text-xl dark:text-slate-400">{t(ui.hero.greeting)}</span>
            {profile.name}
          </h1>

          <p className="mt-4 text-lg font-medium text-slate-800 sm:text-xl dark:text-slate-200">
            {t(ui.hero.title)}
            <span className="block text-base font-normal text-slate-600 sm:text-lg dark:text-slate-400">{t(ui.hero.subtitle)}</span>
          </p>

          <p
            {...fade(0.15)}
            className="fade-up mt-6 inline-flex max-w-full items-center rounded-lg border border-slate-200 bg-white/80 px-3 py-2 font-mono text-[0.78rem] text-slate-700 sm:text-sm dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300"
          >
            <span className="mr-2 text-accent-600 dark:text-accent-400" aria-hidden="true">&gt;</span>
            <span className="truncate">{ui.hero.terminal}</span>
            <span className="caret ml-1 inline-block h-4 w-[7px] translate-y-px bg-accent-500" aria-hidden="true" />
          </p>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-400">
            {t(ui.hero.pitch)}
          </p>

          <div {...fade(0.25)} className="fade-up mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn-primary">
              {t(ui.hero.ctaProjects)}
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a href={cvHref} download className="btn-secondary">
              <Download size={16} aria-hidden="true" />
              {t(ui.hero.ctaCv)}
            </a>
            <a href="#contact" className="btn-ghost">
              <Mail size={16} aria-hidden="true" />
              {t(ui.hero.ctaContact)}
            </a>
          </div>

          <ul {...fade(0.3)} className="fade-up mt-8 flex items-center gap-1" aria-label={t({ fr: "Liens", en: "Links" })}>
            <li>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="GitHub">
                <GithubIcon />
              </a>
            </li>
            {hasLinkedin && (
              <li>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="LinkedIn">
                  <LinkedinIcon />
                </a>
              </li>
            )}
            <li>
              <a href={`mailto:${profile.email}`} className="icon-btn" aria-label={`Email : ${profile.email}`}>
                <Mail size={18} aria-hidden="true" />
              </a>
            </li>
            <li className="ml-3 flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-400">
              <MapPin size={15} aria-hidden="true" />
              {t(profile.location)}
            </li>
          </ul>
        </div>

        <div {...fade(0.15)} className="fade-up relative mx-auto w-full max-w-[22rem] sm:max-w-md lg:max-w-none">
          <HeroVisual />
          {/* Carte de profil en verre dépoli */}
          <div className="glass absolute bottom-0 left-1/2 flex w-[min(100%,24rem)] -translate-x-1/2 items-center gap-3 rounded-2xl p-2.5 pr-3 lg:bottom-2">
            <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl">
              <Avatar alt={t(ui.hero.photoAlt)} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-slate-900 dark:text-white">
                {profile.name} <span className="font-normal text-slate-600 dark:text-slate-400">· {profile.nickname}</span>
              </p>
              <p className="truncate text-xs text-slate-600 dark:text-slate-400">{t(ui.hero.school)}</p>
            </div>
            <span className="badge shrink-0">PFE 2027</span>
          </div>
        </div>
      </div>
    </section>
  )
}
