import { Ambulance, ArrowUpRight, Boxes, Car, Database, Dumbbell, Wheat, type LucideIcon } from 'lucide-react'
import { ui } from '../data/content'
import type { Project, ProjectIcon } from '../data/types'
import { useLang } from '../i18n/LanguageContext'
import { GithubIcon } from './BrandIcons'
import { useTilt } from '../hooks/useTilt'

const projectIcons: Record<ProjectIcon, LucideIcon> = {
  ambulance: Ambulance,
  car: Car,
  boxes: Boxes,
  dumbbell: Dumbbell,
  wheat: Wheat,
  database: Database,
}

function Links({ project }: { project: Project }) {
  const { t } = useLang()
  const title = t(project.title)
  if (!project.repoUrl && !project.demoUrl) return null
  return (
    <div className="mt-6 flex flex-wrap gap-2">
      {project.repoUrl && (
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary px-3 py-1.5 text-xs"
          aria-label={`${t(ui.projects.codeLabel)} ${title}`}
        >
          <GithubIcon size={14} />
          {t(ui.projects.code)}
        </a>
      )}
      {project.demoUrl && (
        <a
          href={project.demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary px-3 py-1.5 text-xs"
          aria-label={`${t(ui.projects.demoLabel)} ${title}`}
        >
          {t(ui.projects.demo)}
          <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      )}
    </div>
  )
}

function TechList({ tech }: { tech: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
      {tech.map((tag) => (
        <li key={tag} className="badge">
          {tag}
        </li>
      ))}
    </ul>
  )
}

/** Visuel du projet : image de /public si fournie, sinon motif élégant généré. */
function ProjectVisual({ project, index }: { project: Project; index: number }) {
  const Icon = projectIcons[project.icon]
  if (project.image) {
    return (
      <img
        src={`${import.meta.env.BASE_URL}${project.image}`}
        alt=""
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
      />
    )
  }
  return (
    <div className="relative grid h-full w-full place-items-center overflow-hidden bg-gradient-to-br from-accent-50 via-white to-slate-100 dark:from-accent-500/15 dark:via-slate-900 dark:to-slate-950">
      <div className="bg-grid absolute inset-0 [mask-image:none]" aria-hidden="true" />
      <span className="absolute top-3 left-4 font-mono text-xs text-slate-400 dark:text-slate-500" aria-hidden="true">
        {String(index + 1).padStart(2, '0')}
      </span>
      <span className="relative grid h-14 w-14 place-items-center rounded-2xl border border-accent-200 bg-white text-accent-600 shadow-sm transition-transform duration-300 group-hover:-translate-y-0.5 dark:border-accent-500/30 dark:bg-slate-900 dark:text-accent-300">
        <Icon size={26} aria-hidden="true" />
      </span>
    </div>
  )
}

/** Carte projet : visuel, contexte, description, rôle, technologies et liens. */
export default function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  const { t } = useLang()
  const tiltRef = useTilt<HTMLElement>(5)

  return (
    <article
      ref={tiltRef}
      className="tilt card glass-lg group flex h-full flex-col overflow-hidden hover:border-accent-300 hover:shadow-2xl hover:shadow-accent-500/10 dark:hover:border-accent-500/40"
    >
      <div className="aspect-[16/7] border-b border-slate-200/80 dark:border-slate-800">
        <ProjectVisual project={project} index={index} />
      </div>
      <div className="flex flex-1 flex-col p-6">
        {project.context && (
          <p className="mb-3 font-mono text-[0.7rem] font-medium uppercase tracking-wider text-accent-700 dark:text-accent-300">
            {t(project.context)}
          </p>
        )}
        <h3 className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white">{t(project.title)}</h3>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{t(project.description)}</p>
        {project.role && (
          <div className="mt-4 rounded-xl border-l-2 border-accent-500 bg-accent-50/60 px-4 py-3 dark:bg-accent-500/5">
            <p className="font-mono text-[0.7rem] font-medium uppercase tracking-wider text-accent-700 dark:text-accent-300">
              {t(ui.projects.role)}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-300">{t(project.role)}</p>
          </div>
        )}
        {project.note && <p className="mt-3 text-xs text-slate-600 dark:text-slate-400">{t(project.note)}</p>}
        <div className="mt-5 flex-1">
          <TechList tech={project.tech} />
        </div>
        <Links project={project} />
      </div>
    </article>
  )
}
