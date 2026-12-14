import type { ReactNode } from 'react'
import Reveal from './Reveal'

type SectionProps = {
  id: string
  eyebrow: string
  title: string
  intro?: string
  children: ReactNode
  className?: string
}

/** Section standard avec en-tête (sur-titre mono + titre + intro). */
export default function Section({ id, eyebrow, title, intro, children, className = '' }: SectionProps) {
  const headingId = `${id}-title`
  return (
    <section id={id} aria-labelledby={headingId} className={`py-20 sm:py-28 ${className}`}>
      <div className="container-page">
        <Reveal className="mb-12 max-w-2xl">
          <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent-700 dark:text-accent-300">
            <span aria-hidden="true">// </span>
            {eyebrow}
          </p>
          <h2 id={headingId} className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            {title}
          </h2>
          {intro && <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400">{intro}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  )
}
