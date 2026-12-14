import { useEffect, useState } from 'react'
import { Check, Copy, Mail, MapPin, Phone, Send } from 'lucide-react'
import { hasLinkedin, profile, ui } from '../data/content'
import { useLang } from '../i18n/LanguageContext'
import { GithubIcon, LinkedinIcon } from './BrandIcons'
import Reveal from './Reveal'
import Section from './Section'

export default function Contact() {
  const { t } = useLang()
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const id = window.setTimeout(() => setCopied(false), 2000)
    return () => window.clearTimeout(id)
  }, [copied])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
    } catch {
      // Repli pour les navigateurs sans API presse-papiers
      const input = document.createElement('textarea')
      input.value = profile.email
      document.body.appendChild(input)
      input.select()
      document.execCommand('copy')
      input.remove()
    }
    setCopied(true)
  }

  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(t(ui.contact.mailSubject))}`

  const rows = [
    { icon: Mail, label: t(ui.contact.email), value: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: t(ui.contact.phone), value: profile.phone, href: profile.phoneHref },
    { icon: MapPin, label: t(ui.contact.location), value: t(profile.location) },
  ]

  return (
    <Section id="contact" eyebrow={t(ui.contact.eyebrow)} title={t(ui.contact.title)} intro={t(ui.contact.intro)}>
      <Reveal>
        <div className="card grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.3fr_1fr] lg:gap-12">
          <ul className="space-y-5">
            {rows.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="flex items-start gap-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent-50 text-accent-700 dark:bg-accent-500/10 dark:text-accent-300">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[0.7rem] uppercase tracking-wider text-slate-600 dark:text-slate-400">{label}</p>
                  {href ? (
                    <a
                      href={href}
                      className="break-all text-base font-medium text-slate-900 underline-offset-4 hover:text-accent-700 hover:underline dark:text-white dark:hover:text-accent-300"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="text-base font-medium text-slate-900 dark:text-white">{value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>

          <div className="flex flex-col justify-between gap-6 border-t border-slate-200 pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10 dark:border-slate-800">
            <div className="flex flex-col gap-3">
              <a href={mailto} className="btn-primary">
                <Send size={16} aria-hidden="true" />
                {t(ui.contact.write)}
              </a>
              <button type="button" onClick={copyEmail} className="btn-secondary">
                {copied ? <Check size={16} aria-hidden="true" className="text-emerald-600" /> : <Copy size={16} aria-hidden="true" />}
                {t(copied ? ui.contact.copied : ui.contact.copy)}
              </button>
              <span className="sr-only" aria-live="polite">
                {copied ? t(ui.contact.copied) : ''}
              </span>
            </div>
            <div className="flex gap-2">
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn-ghost flex-1 border border-slate-200 dark:border-slate-800">
                <GithubIcon size={16} />
                GitHub
              </a>
              {hasLinkedin && (
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn-ghost flex-1 border border-slate-200 dark:border-slate-800">
                  <LinkedinIcon size={16} />
                  LinkedIn
                </a>
              )}
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
