import { about, projects, skillGroups, ui } from '../data/content'
import { useLang } from '../i18n/LanguageContext'
import Reveal from './Reveal'
import Section from './Section'

// Les chiffres clés sont calculés à partir des données : ils restent à jour automatiquement.
const projectCount = projects.length
const techCount = new Set(
  skillGroups
    .filter((g) => g.technical)
    .flatMap((g) => g.items.map((i) => (typeof i === 'string' ? i : i.fr).toLowerCase())),
).size
const roundDown = (n: number) => `${Math.floor(n / 5) * 5}+`

export default function About() {
  const { t } = useLang()

  const stats = [
    { value: String(projectCount), label: ui.about.stats.projects },
    { value: String(about.internships), label: ui.about.stats.internships },
    { value: roundDown(techCount), label: ui.about.stats.technologies },
    { value: about.level, label: ui.about.stats.level },
  ]

  return (
    <Section id="about" eyebrow={t(ui.about.eyebrow)} title={t(ui.about.title)}>
      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        <Reveal className="space-y-5 text-base leading-relaxed text-slate-600 sm:text-[1.05rem] dark:text-slate-400">
          {about.paragraphs.map((p, i) => (
            <p key={i}>{t(p)}</p>
          ))}
          <div className="pt-2">
            <h3 className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-slate-600 dark:text-slate-400">
              {t(ui.about.languagesTitle)}
            </h3>
            <ul className="flex flex-wrap gap-2">
              {about.languages.map((l) => (
                <li key={l.name.fr} className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm dark:border-slate-800">
                  <span className="font-medium text-slate-900 dark:text-white">{t(l.name)}</span>
                  <span className="text-slate-600 dark:text-slate-400"> · {t(l.level)}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <dl className="grid grid-cols-2 gap-3">
            {stats.map((s) => (
              <div key={s.label.fr} className="card flex flex-col-reverse p-5">
                <dt className="mt-1 text-sm leading-snug text-slate-600 dark:text-slate-400">{t(s.label)}</dt>
                <dd className="text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">{s.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  )
}
