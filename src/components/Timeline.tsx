import { Briefcase, GraduationCap } from 'lucide-react'
import { timeline, ui } from '../data/content'
import { useLang } from '../i18n/LanguageContext'
import Reveal from './Reveal'
import Section from './Section'

export default function Timeline() {
  const { t } = useLang()
  return (
    <Section id="journey" eyebrow={t(ui.journey.eyebrow)} title={t(ui.journey.title)}>
      <ol className="relative mx-auto max-w-3xl">
        {/* ligne verticale */}
        <span
          className="absolute top-2 bottom-2 left-[1.15rem] w-px bg-gradient-to-b from-accent-400 via-slate-200 to-transparent dark:via-slate-800"
          aria-hidden="true"
        />
        {timeline.map((item, i) => {
          const isEdu = item.kind === 'education'
          const Icon = isEdu ? GraduationCap : Briefcase
          return (
            <li key={item.id} className="relative pb-10 pl-14 last:pb-0">
              <span
                className={`absolute top-0.5 left-0 grid h-[2.3rem] w-[2.3rem] place-items-center rounded-full border bg-paper dark:bg-ink ${
                  isEdu
                    ? 'border-accent-300 text-accent-700 dark:border-accent-500/50 dark:text-accent-300'
                    : 'border-emerald-300 text-emerald-700 dark:border-emerald-500/40 dark:text-emerald-300'
                }`}
                aria-hidden="true"
              >
                <Icon size={16} />
              </span>
              <Reveal delay={Math.min(i * 0.03, 0.12)}>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="font-mono text-xs font-medium text-slate-600 dark:text-slate-400">{t(item.period)}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[0.68rem] font-medium uppercase tracking-wider ${
                      isEdu
                        ? 'bg-accent-50 text-accent-700 dark:bg-accent-500/10 dark:text-accent-300'
                        : 'bg-emerald-50 text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-300'
                    }`}
                  >
                    {t(isEdu ? ui.journey.education : ui.journey.experience)}
                  </span>
                </div>
                <h3 className="mt-2 text-lg font-semibold tracking-tight text-slate-900 dark:text-white">{t(item.title)}</h3>
                <p className="text-sm font-medium text-slate-600 dark:text-slate-400">{t(item.organization)}</p>
                {item.description && (
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{t(item.description)}</p>
                )}
                {item.tags && (
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <li key={tag} className="badge">
                        {tag}
                      </li>
                    ))}
                  </ul>
                )}
              </Reveal>
            </li>
          )
        })}
      </ol>
    </Section>
  )
}
