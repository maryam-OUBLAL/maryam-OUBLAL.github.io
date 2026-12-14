import { projects, ui } from '../data/content'
import { useLang } from '../i18n/LanguageContext'
import ProjectCard from './ProjectCard'
import Reveal from './Reveal'
import Section from './Section'

export default function Projects() {
  const { t } = useLang()
  return (
    <Section id="projects" eyebrow={t(ui.projects.eyebrow)} title={t(ui.projects.title)} intro={t(ui.projects.intro)}>
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project, i) => (
          <Reveal key={project.id} delay={(i % 2) * 0.08}>
            <ProjectCard project={project} index={i} />
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
