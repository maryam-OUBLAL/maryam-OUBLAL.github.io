/** Texte bilingue : chaque texte affiché existe en français et en anglais. */
export type Localized = { fr: string; en: string }

export type Lang = 'fr' | 'en'

/** Icône du visuel de la carte projet (voir le mapping dans components/ProjectCard.tsx). */
export type ProjectIcon = 'ambulance' | 'car' | 'boxes' | 'dumbbell' | 'wheat' | 'database'

export type Project = {
  /** Identifiant unique (sert de clé React). */
  id: string
  title: Localized
  icon: ProjectIcon
  /** Contexte court : module, équipe, stage… */
  context?: Localized
  description: Localized
  /** Rôle personnel (encadré « Mon rôle »). */
  role?: Localized
  tech: string[]
  /** Lien vers le dépôt GitHub. Si absent : pas de bouton « Code ». */
  repoUrl?: string
  /** Lien vers une démo en ligne (optionnel). */
  demoUrl?: string
  /** Image dans /public (ex. 'projects/samu-link.jpg'). Si absente : visuel de remplacement. */
  image?: string
  /** Mention complémentaire (ex. encadrant). */
  note?: Localized
}

export type SkillGroup = {
  id: string
  /** Nom d'icône (voir le mapping dans components/Skills.tsx). */
  icon: 'code' | 'layout' | 'server' | 'database' | 'cloud' | 'brain' | 'link' | 'shapes' | 'shield' | 'pen' | 'wrench' | 'users'
  title: Localized
  /** Les éléments sont soit communs aux deux langues (string), soit traduits. */
  items: (string | Localized)[]
  /** true = compétence technique (comptée dans le chiffre « technologies »). */
  technical: boolean
}

export type TimelineItem = {
  id: string
  kind: 'education' | 'experience'
  period: Localized
  title: Localized
  organization: Localized
  description?: Localized
  tags?: string[]
}
