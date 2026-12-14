import { Brain, Cloud, Code2, Database, LayoutTemplate, Link2, PenTool, Server, Shapes, ShieldCheck, Users, Wrench, type LucideIcon } from 'lucide-react'
import { skillGroups, ui } from '../data/content'
import type { SkillGroup } from '../data/types'
import { useLang } from '../i18n/LanguageContext'
import Reveal from './Reveal'
import Section from './Section'
import { useTilt } from '../hooks/useTilt'

const icons: Record<SkillGroup['icon'], LucideIcon> = {
  code: Code2,
  layout: LayoutTemplate,
  server: Server,
  database: Database,
  cloud: Cloud,
  brain: Brain,
  link: Link2,
  shapes: Shapes,
  shield: ShieldCheck,
  pen: PenTool,
  wrench: Wrench,
  users: Users,
}

function SkillCard({ children }: { children: React.ReactNode }) {
  const ref = useTilt<HTMLDivElement>(6)
  return (
    <div ref={ref} className="tilt card h-full p-5 hover:border-accent-300 hover:shadow-xl hover:shadow-accent-500/10 dark:hover:border-accent-500/40">
      {children}
    </div>
  )
}

export default function Skills() {
  const { t } = useLang()
  return (
    <Section id="skills" eyebrow={t(ui.skills.eyebrow)} title={t(ui.skills.title)} intro={t(ui.skills.intro)}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => {
          const Icon = icons[group.icon]
          return (
            <Reveal key={group.id} delay={(i % 3) * 0.05}>
              <SkillCard>
                <h3 className="mb-4 flex items-center gap-2.5 text-sm font-semibold text-slate-900 dark:text-white">
                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-accent-50 text-accent-700 dark:bg-accent-500/10 dark:text-accent-300">
                    <Icon size={16} aria-hidden="true" />
                  </span>
                  {t(group.title)}
                </h3>
                <ul className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <li key={typeof item === 'string' ? item : item.fr} className="badge">
                      {t(item)}
                    </li>
                  ))}
                </ul>
              </SkillCard>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
