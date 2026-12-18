/**
 * ============================================================
 *  CONTENU DU PORTFOLIO — Maryam OUBLAL
 * ============================================================
 *  Tous les textes du site sont ici. Modifie ce fichier sans
 *  toucher aux composants.
 *
 *  - Chaque texte traduit s'écrit { fr: '...', en: '...' }.
 *  - Pour ajouter un projet : ajoute un objet dans `projects`
 *    (voir le type `Project` dans ./types.ts).
 *  - Recherche « TODO » pour trouver les informations à compléter.
 * ============================================================
 */
import type { Localized, Project, SkillGroup, TimelineItem } from './types'

/* ------------------------------------------------------------------ */
/*  Identité & liens                                                   */
/* ------------------------------------------------------------------ */

export const profile = {
  name: 'Maryam OUBLAL',
  nickname: 'Mery',
  initials: 'MO',
  email: 'maryam.oublal.38@edu.uiz.ac.ma',
  phone: '+212 7 67 86 89 87',
  phoneHref: 'tel:+212767868987',
  github: 'https://github.com/maryam-OUBLAL',
  linkedin: 'https://www.linkedin.com/in/maryam-oublal-5a57a1280/',
  // CV téléchargeable : public/CV_Maryam_OUBLAL.pdf
  cvFile: 'CV_Maryam_OUBLAL.pdf',
  // Photo de profil : public/photo.jpg (600×600). Si absente, un avatar à initiales s'affiche.
  photo: 'photo.jpg',
  location: { fr: 'Agadir, Maroc', en: 'Agadir, Morocco' } as Localized,
}

/** true si le lien LinkedIn a été renseigné. */
export const hasLinkedin = !profile.linkedin.startsWith('TODO')

/** Mots-clés tech en orbite autour de l'objet 3D du hero (et du visuel statique). */
export const heroKeywords = ['React', 'Docker', 'Kubernetes', 'Spring Boot', 'Python', 'Spark', 'Node.js', 'Terraform', 'Jenkins', 'PostgreSQL']

/* ------------------------------------------------------------------ */
/*  Textes de l'interface                                              */
/* ------------------------------------------------------------------ */

export const ui = {
  skipToContent: { fr: 'Aller au contenu', en: 'Skip to content' },
  nav: {
    about: { fr: 'À propos', en: 'About' },
    skills: { fr: 'Compétences', en: 'Skills' },
    projects: { fr: 'Projets', en: 'Projects' },
    journey: { fr: 'Parcours', en: 'Journey' },
    contact: { fr: 'Contact', en: 'Contact' },
    openMenu: { fr: 'Ouvrir le menu', en: 'Open menu' },
    closeMenu: { fr: 'Fermer le menu', en: 'Close menu' },
    mainNav: { fr: 'Navigation principale', en: 'Main navigation' },
  },
  toggles: {
    toLight: { fr: 'Passer en mode clair', en: 'Switch to light mode' },
    toDark: { fr: 'Passer en mode sombre', en: 'Switch to dark mode' },
    language: { fr: 'Switch to English', en: 'Passer en français' },
  },
  hero: {
    availability: {
      fr: 'Disponible pour un stage PFE — janvier à juin 2027',
      en: 'Available for a final-year internship — January to June 2027',
    },
    greeting: { fr: 'Bonjour, je suis', en: "Hi, I'm" },
    title: {
      fr: "Étudiante en Master d'Excellence en Ingénierie Logicielle",
      en: 'Master of Excellence student in Software Engineering',
    },
    subtitle: {
      fr: 'Software Engineer en devenir — Full-Stack, Cloud & DevOps, Data',
      en: 'Aspiring Software Engineer — Full-Stack, Cloud & DevOps, Data',
    },
    terminal: 'software engineer · full-stack · cloud & devops · data',
    pitch: {
      fr: "Je conçois des applications web full-stack, des architectures orientées services et des pipelines Cloud/DevOps, avec un vrai goût pour la data et l'IA. Je recherche un stage PFE de 4 à 6 mois à partir de janvier 2027, idéalement à Agadir.",
      en: "I build full-stack web applications, service-oriented architectures and Cloud/DevOps pipelines, with a genuine interest in data and AI. I'm looking for a 4–6 month final-year internship starting January 2027, ideally in Agadir.",
    },
    ctaProjects: { fr: 'Voir mes projets', en: 'View my projects' },
    ctaCv: { fr: 'Télécharger mon CV', en: 'Download my CV' },
    ctaContact: { fr: 'Me contacter', en: 'Contact me' },
    photoAlt: { fr: 'Portrait de Maryam OUBLAL', en: 'Portrait of Maryam OUBLAL' },
    school: {
      fr: "FSA Agadir · Université Ibn Zohr",
      en: 'Faculty of Sciences Agadir · Ibn Zohr University',
    },
  },
  about: {
    eyebrow: { fr: 'À propos', en: 'About' },
    title: { fr: 'Polyvalente, rigoureuse, orientée produit', en: 'Versatile, rigorous, product-minded' },
    stats: {
      projects: { fr: 'projets réalisés', en: 'projects delivered' },
      internships: { fr: 'stages en entreprise', en: 'company internships' },
      technologies: { fr: 'technologies pratiquées', en: 'technologies used' },
      level: { fr: 'en cours · DUT → Licence → Master', en: 'in progress · DUT → BSc → MSc' },
    },
    languagesTitle: { fr: 'Langues', en: 'Languages' },
  },
  skills: {
    eyebrow: { fr: 'Compétences', en: 'Skills' },
    title: { fr: 'Une boîte à outils large et concrète', en: 'A broad, hands-on toolbox' },
    intro: {
      fr: 'Technologies utilisées en projets, en travaux pratiques et en stage.',
      en: 'Technologies used in projects, coursework and internships.',
    },
  },
  projects: {
    eyebrow: { fr: 'Projets', en: 'Projects' },
    title: { fr: 'Ce que j’ai construit', en: 'What I have built' },
    intro: {
      fr: 'Des projets concrets, menés seule, en équipe ou en entreprise : BI et data engineering, recommandation Big Data, full-stack temps réel, microservices, application métier en stage et solution web + mobile.',
      en: 'Real-world projects, built solo, in teams or in a company: BI and data engineering, Big Data recommendation, real-time full-stack, microservices, a business application during an internship and a web + mobile solution.',
    },
    role: { fr: 'Mon rôle', en: 'My role' },
    code: { fr: 'Code', en: 'Code' },
    demo: { fr: 'Démo', en: 'Demo' },
    codeLabel: { fr: 'Voir le code de', en: 'View the code of' },
    demoLabel: { fr: 'Voir la démo de', en: 'View the demo of' },
  },
  journey: {
    eyebrow: { fr: 'Parcours', en: 'Journey' },
    title: { fr: 'Formation & expériences', en: 'Education & experience' },
    education: { fr: 'Formation', en: 'Education' },
    experience: { fr: 'Expérience', en: 'Experience' },
  },
  contact: {
    eyebrow: { fr: 'Contact', en: 'Contact' },
    title: { fr: 'Travaillons ensemble', en: "Let's work together" },
    intro: {
      fr: 'Vous recherchez une stagiaire PFE motivée pour janvier 2027 ? Écrivez-moi, je réponds rapidement.',
      en: "Looking for a motivated final-year intern for January 2027? Drop me a line — I reply quickly.",
    },
    email: { fr: 'Email', en: 'Email' },
    phone: { fr: 'Téléphone', en: 'Phone' },
    location: { fr: 'Localisation', en: 'Location' },
    copy: { fr: "Copier l'email", en: 'Copy email' },
    copied: { fr: 'Email copié !', en: 'Email copied!' },
    write: { fr: "M'écrire un email", en: 'Send me an email' },
    mailSubject: { fr: 'Proposition de stage PFE', en: 'Final-year internship opportunity' },
  },
  footer: {
    backToTop: { fr: 'Retour en haut', en: 'Back to top' },
    built: { fr: 'Conçu et développé avec React, TypeScript et Tailwind CSS.', en: 'Designed and built with React, TypeScript and Tailwind CSS.' },
  },
}

/* ------------------------------------------------------------------ */
/*  À propos                                                           */
/* ------------------------------------------------------------------ */

export const about = {
  paragraphs: [
    {
      fr: "Étudiante en 2e année du Master d'Excellence en Ingénierie Logicielle à la Faculté des Sciences d'Agadir, je conçois des applications web full-stack et des architectures orientées services — REST, SOAP, GraphQL, gRPC — que j'industrialise avec des pipelines Cloud/DevOps (Docker, Kubernetes, Jenkins, Terraform).",
      en: "A second-year student in the Master of Excellence in Software Engineering at the Faculty of Sciences of Agadir, I design full-stack web applications and service-oriented architectures — REST, SOAP, GraphQL, gRPC — and ship them with Cloud/DevOps pipelines (Docker, Kubernetes, Jenkins, Terraform).",
    },
    {
      fr: "Curieuse et polyvalente, j'ai aussi travaillé sur le Big Data, le Machine Learning, la Blockchain et l'ingénierie dirigée par les modèles. J'aime le travail en équipe, les spécifications claires et le code livré proprement.",
      en: 'Curious and versatile, I have also worked on Big Data, Machine Learning, Blockchain and model-driven engineering. I enjoy teamwork, clear specifications and cleanly delivered code.',
    },
  ] as Localized[],
  /** Niveau d'études affiché dans les chiffres clés. */
  level: 'Bac+5',
  /** Nombre de stages en entreprise (Groupe HSB, UNIVERS Phyto Company) — voir `timeline`. */
  internships: 2,
  languages: [
    { name: { fr: 'Arabe', en: 'Arabic' }, level: { fr: 'Langue maternelle', en: 'Native' } },
    { name: { fr: 'Français', en: 'French' }, level: { fr: 'Courant', en: 'Fluent' } },
    { name: { fr: 'Anglais', en: 'English' }, level: { fr: 'Lu et écrit', en: 'Reading & writing' } },
  ] as { name: Localized; level: Localized }[],
}

/* ------------------------------------------------------------------ */
/*  Compétences                                                        */
/* ------------------------------------------------------------------ */

export const skillGroups: SkillGroup[] = [
  {
    id: 'languages',
    icon: 'code',
    title: { fr: 'Langages', en: 'Languages' },
    technical: true,
    items: ['Java', 'Python', 'JavaScript', 'TypeScript', 'PHP', 'SQL', 'Solidity', 'HTML/CSS'],
  },
  {
    id: 'frontend',
    icon: 'layout',
    title: { fr: 'Front-end', en: 'Front-end' },
    technical: true,
    items: ['React', 'HTML5', 'CSS3', 'Bootstrap', 'Thymeleaf', 'Leaflet', { fr: 'Figma (maquettes UI)', en: 'Figma (UI mockups)' }],
  },
  {
    id: 'backend',
    icon: 'server',
    title: { fr: 'Back-end & Web Services', en: 'Back-end & Web Services' },
    technical: true,
    items: [
      'Node.js / Express',
      'Spring Boot',
      'Spring-WS (SOAP)',
      'Spring GraphQL',
      'gRPC',
      'Webhooks',
      { fr: 'API REST en Python', en: 'REST APIs in Python' },
      'PHP',
      'Socket.io',
    ],
  },
  {
    id: 'databases',
    icon: 'database',
    title: { fr: 'Bases de données', en: 'Databases' },
    technical: true,
    items: ['MySQL', 'PostgreSQL', 'H2'],
  },
  {
    id: 'cloud',
    icon: 'cloud',
    title: { fr: 'Cloud & DevOps', en: 'Cloud & DevOps' },
    technical: true,
    items: [
      'Docker',
      'Docker Compose',
      'Kubernetes (kind)',
      'Jenkins',
      'CI/CD',
      'Terraform',
      'Ansible',
      'Prometheus',
      'Grafana',
      'Git / GitHub',
      'Maven',
      'Ngrok',
    ],
  },
  {
    id: 'data',
    icon: 'brain',
    title: { fr: 'Data & IA', en: 'Data & AI' },
    technical: true,
    items: [
      'Hadoop',
      'Apache Spark / PySpark',
      'Spark MLlib',
      'Jupyter',
      'pandas',
      'Metabase',
      'scikit-learn',
      { fr: 'KNN, SVM, Naïve Bayes', en: 'KNN, SVM, Naïve Bayes' },
      { fr: 'Arbres de décision, K-Means', en: 'Decision trees, K-Means' },
      { fr: 'Régressions', en: 'Regressions' },
      'TensorFlow / Keras (CNN)',
      'Word2Vec',
    ],
  },
  {
    id: 'blockchain',
    icon: 'link',
    title: { fr: 'Blockchain', en: 'Blockchain' },
    technical: true,
    items: [
      'Solidity',
      'Remix',
      'MetaMask',
      { fr: 'Testnet Sepolia', en: 'Sepolia testnet' },
      { fr: 'Blockchain en Python (minage, transactions)', en: 'Python blockchain (mining, transactions)' },
    ],
  },
  {
    id: 'mde',
    icon: 'shapes',
    title: { fr: 'Ingénierie des modèles', en: 'Model-Driven Engineering' },
    technical: true,
    items: ['Eclipse EMF', 'Ecore', 'OCL', 'Xtext (DSL)', { fr: 'Xtend (génération de code)', en: 'Xtend (code generation)' }],
  },
  {
    id: 'security',
    icon: 'shield',
    title: { fr: 'Sécurité', en: 'Security' },
    technical: true,
    items: [
      'Kali Linux',
      { fr: "Énumération d'hôtes et de services", en: 'Host & service enumeration' },
      { fr: 'Scripts Bash', en: 'Bash scripting' },
    ],
  },
  {
    id: 'design',
    icon: 'pen',
    title: { fr: 'Conception & méthodes', en: 'Design & methods' },
    technical: false,
    items: [
      'UML',
      'Merise (MCD/MLD)',
      { fr: 'Spécifications fonctionnelles', en: 'Functional specifications' },
      'Design Thinking',
      { fr: "Travail en équipe avec Git (branches)", en: 'Team workflow with Git (branches)' },
    ],
  },
  {
    id: 'tools',
    icon: 'wrench',
    title: { fr: 'Outils', en: 'Tools' },
    technical: true,
    items: ['VS Code', 'Eclipse', 'Postman', 'VirtualBox', 'Ubuntu', 'Windows / PowerShell', 'Google Colab'],
  },
  {
    id: 'soft',
    icon: 'users',
    title: { fr: 'Soft skills', en: 'Soft skills' },
    technical: false,
    items: [
      { fr: 'Travail en équipe', en: 'Teamwork' },
      { fr: 'Autonomie', en: 'Autonomy' },
      { fr: 'Rigueur', en: 'Rigour' },
      { fr: 'Adaptabilité', en: 'Adaptability' },
      {
        fr: 'Esprit entrepreneurial (go-to-market, proposition de valeur, marketing digital)',
        en: 'Entrepreneurial mindset (go-to-market, value proposition, digital marketing)',
      },
    ],
  },
]

/* ------------------------------------------------------------------ */
/*  Projets (grandes cartes, grille 2×2)                               */
/*  Le bouton « Code » ne s'affiche que si repoUrl est renseigné ;     */
/*  le bouton « Démo » que si demoUrl l'est.                           */
/* ------------------------------------------------------------------ */

export const projects: Project[] = [
  {
    id: 'souss-massa-agri-insights',
    icon: 'wheat',
    title: { fr: 'Souss-Massa Agri Insights — BI & data engineering', en: 'Souss-Massa Agri Insights — BI & data engineering' },
    context: { fr: 'Projet personnel · BI & data', en: 'Personal project · BI & data' },
    description: {
      fr: "Tableau de bord décisionnel sur l'agriculture du Souss-Massa : comment la pluie influence-t-elle la production ? Ingestion de la météo Open-Meteo et des données FAOSTAT, entrepôt PostgreSQL en 3 couches (raw, staging, marts) et tableaux de bord Metabase. Résultat clé : la production d'agrumes est corrélée à +0,54 avec la pluie de l'année précédente.",
      en: 'Decision dashboard on agriculture in the Souss-Massa region: how does rainfall affect production? Ingestion of Open-Meteo weather and FAOSTAT data, a 3-layer PostgreSQL warehouse (raw, staging, marts) and Metabase dashboards. Key finding: citrus production correlates at +0.54 with the previous year’s rainfall.',
    },
    role: {
      fr: 'Conception et réalisation complètes : scripts d’ingestion Python, modélisation de l’entrepôt, vues SQL (agrégations, pivot, fonctions de fenêtre LAG, CORR), tableaux de bord avec KPI et filtres interactifs.',
      en: 'End-to-end design and build: Python ingestion scripts, warehouse modelling, SQL views (aggregations, pivots, LAG and CORR window functions), dashboards with KPIs and interactive filters.',
    },
    tech: ['Python', 'pandas', 'PostgreSQL', 'SQL', 'Docker', 'Metabase'],
    repoUrl: 'https://github.com/maryam-OUBLAL/souss-massa-agri-insights',
  },
  {
    id: 'reco-ecommerce',
    icon: 'database',
    title: { fr: 'Recommandation de produits e-commerce — Big Data', en: 'E-commerce product recommendation — Big Data' },
    context: { fr: 'Master · module Big Data · équipe de 4', en: 'MSc · Big Data course · team of 4' },
    description: {
      fr: "Plateforme Big Data qui exploite l'historique de navigation et d'achat d'un site marchand pour produire des recommandations par client et des règles « souvent achetés ensemble ». Ingestion Kafka, data lake MinIO, lakehouse Apache Hudi (zones Bronze, Silver, Gold), Spark MLlib (ALS, FPGrowth), orchestration Airflow et tableau de bord Streamlit, le tout dans un seul docker-compose.",
      en: 'Big Data platform that uses an online shop’s browsing and purchase history to produce per-customer recommendations and “frequently bought together” rules. Kafka ingestion, MinIO data lake, Apache Hudi lakehouse (Bronze, Silver, Gold zones), Spark MLlib (ALS, FPGrowth), Airflow orchestration and a Streamlit dashboard, all in a single docker-compose.',
    },
    role: {
      fr: 'Responsable du Data Lake et du Lakehouse : jobs Spark Structured Streaming Kafka → Bronze, nettoyage, quarantaine et upsert Hudi vers Silver, tables Gold d’entrée du ML, démonstration des fonctions Hudi (timeline, lecture incrémentale, time travel) et tests unitaires.',
      en: 'Owner of the Data Lake and Lakehouse: Spark Structured Streaming jobs Kafka → Bronze, cleaning, quarantine and Hudi upserts into Silver, Gold tables feeding the ML, demo of Hudi features (timeline, incremental reads, time travel) and unit tests.',
    },
    tech: ['Apache Spark', 'Kafka', 'Apache Hudi', 'MinIO', 'Spark MLlib', 'Airflow', 'Streamlit', 'Docker'],
    repoUrl: 'https://github.com/MohamedLouhabi/il08-reco-ecommerce',
  },
  {
    id: 'samu-link',
    icon: 'ambulance',
    title: { fr: 'SAMU_Link — Système d’ambulance connectée', en: 'SAMU_Link — Connected ambulance system' },
    context: { fr: "Projet de fin d'études · équipe de 3", en: 'Capstone project · team of 3' },
    description: {
      fr: 'Système d’ambulance connectée : transmission des données par satellite, analyse des signes vitaux par IA et tableau de bord hospitalier en temps réel.',
      en: 'Connected ambulance system: satellite data transmission, AI-based vital-sign analysis and a real-time hospital dashboard.',
    },
    role: {
      fr: 'Responsable de la partie Ingénierie Logicielle : conception et développement de l’application full-stack.',
      en: 'Software engineering lead: design and development of the full-stack application.',
    },
    tech: ['Node.js', 'Express', 'React', 'PostgreSQL', 'Socket.io', 'Leaflet'],
    note: { fr: 'Encadrant : Pr. Mohammed El Alaoui', en: 'Supervisor: Prof. Mohammed El Alaoui' },
    repoUrl: undefined, // TODO lien du dépôt
  },
  {
    id: 'parc-auto',
    icon: 'car',
    title: { fr: 'PARC AUTO — Location de voitures en microservices', en: 'PARC AUTO — Car rental microservices platform' },
    context: { fr: 'Web Services · équipe de 4', en: 'Web Services · team of 4' },
    description: {
      fr: 'Application de location de voitures découpée en 4 services indépendants (Véhicules, Réservations, Contrats, Retours) communiquant par API REST et partageant une base MySQL. Site public de réservation + espace administrateur.',
      en: 'Car rental application split into 4 independent services (Vehicles, Bookings, Contracts, Returns) communicating through REST APIs over a shared MySQL database. Public booking site + admin area.',
    },
    role: {
      fr: 'Responsable du service Réservations : spécifications fonctionnelles, maquettes Figma, API REST en Python, intégration inter-services par clé API, conteneurisation Docker, collaboration GitHub par branches.',
      en: 'Owner of the Bookings service: functional specs, Figma mockups, Python REST API, API-key based integration with other services, Docker containerisation, branch-based GitHub collaboration.',
    },
    tech: ['Python', 'REST API', 'React', 'MySQL', 'Docker', 'Git/GitHub', 'Figma'],
    repoUrl: 'https://github.com/HasnaHamdani1/Projet_Web_Service_Location_Voiture/tree/branch_maryam',
  },
  {
    id: 'stock-hsb',
    icon: 'boxes',
    title: { fr: 'Application de gestion de stock', en: 'Inventory management application' },
    context: { fr: 'Stage · Groupe HSB · 2 mois', en: 'Internship · Groupe HSB · 2 months' },
    description: {
      fr: 'Application web de gestion de stock développée pendant un stage de 2 mois chez Groupe HSB : gestion des produits, enregistrement des entrées et sorties, suivi des quantités en stock.',
      en: 'Inventory management web application developed during a 2-month internship at Groupe HSB: product management, recording of stock entries and exits, tracking of stock quantities.',
    },
    tech: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    // Pas de repoUrl : code propriété de l'entreprise.
  },
  {
    id: 'sport-tracker',
    icon: 'dumbbell',
    title: { fr: 'Système de suivi sportif et alimentaire', en: 'Sport & nutrition tracking system' },
    context: { fr: 'PFE DUT · équipe', en: 'DUT capstone project · team' },
    description: {
      fr: 'Solution en deux volets : une boutique web de produits sportifs et une application mobile Android de suivi sportif et alimentaire développée en Java.',
      en: 'A two-part solution: a web shop for sports products and an Android mobile app for sport and nutrition tracking, built in Java.',
    },
    tech: ['HTML', 'CSS', 'JavaScript', 'PHP', 'Java', 'Android'],
    repoUrl: undefined, // TODO lien du dépôt (si public)
  },
]

/* ------------------------------------------------------------------ */
/*  Parcours (du plus récent au plus ancien)                           */
/* ------------------------------------------------------------------ */

export const timeline: TimelineItem[] = [
  {
    id: 'master',
    kind: 'education',
    period: { fr: '2025 – 2027', en: '2025 – 2027' },
    title: {
      fr: "Master d'Excellence en Ingénierie Logicielle (IL-ADIA-IISE)",
      en: 'Master of Excellence in Software Engineering (IL-ADIA-IISE)',
    },
    organization: { fr: 'FSA Agadir — Université Ibn Zohr', en: 'Faculty of Sciences Agadir — Ibn Zohr University' },
    description: {
      fr: 'Cloud Computing, Ingénierie dirigée par les modèles, Cybersécurité, Big Data, Web Services, Qualité logicielle, Blockchain, DevOps, Machine Learning, Culture entrepreneuriale.',
      en: 'Cloud Computing, Model-Driven Engineering, Cybersecurity, Big Data, Web Services, Software Quality, Blockchain, DevOps, Machine Learning, Entrepreneurship.',
    },
  },
  {
    id: 'licence',
    kind: 'education',
    period: { fr: '2024 – 2025', en: '2024 – 2025' },
    title: { fr: "Licence d'Excellence en Ingénierie Logicielle", en: "Bachelor of Excellence in Software Engineering" },
    organization: { fr: 'FSA Agadir — Université Ibn Zohr', en: 'Faculty of Sciences Agadir — Ibn Zohr University' },
  },
  {
    id: 'hsb',
    kind: 'experience',
    period: { fr: '2024 · 2 mois', en: '2024 · 2 months' },
    title: { fr: 'Stage de fin d’études (DUT)', en: 'DUT final internship' },
    organization: { fr: 'Groupe HSB', en: 'Groupe HSB' },
    description: {
      fr: 'Développement d’une application web de gestion de stock.',
      en: 'Development of an inventory management web application.',
    },
    tags: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
  },
  {
    id: 'pfe-dut',
    kind: 'experience',
    period: { fr: '2024', en: '2024' },
    title: { fr: 'Projet de fin d’études DUT (équipe)', en: 'DUT capstone project (team)' },
    organization: { fr: 'EST Agadir', en: 'EST Agadir' },
    description: {
      fr: 'Système de suivi sportif et alimentaire : application web + application mobile Java.',
      en: 'Sport & nutrition tracking system: web application + Java mobile app.',
    },
    tags: ['PHP', 'JavaScript', 'Java', 'Android'],
  },
  {
    id: 'dut',
    kind: 'education',
    period: { fr: '2022 – 2024', en: '2022 – 2024' },
    title: { fr: 'DUT Génie Informatique', en: 'DUT in Computer Engineering' },
    organization: {
      fr: "École Supérieure de Technologie (EST) d'Agadir",
      en: 'Higher School of Technology (EST) Agadir',
    },
  },
  {
    id: 'phyto',
    kind: 'experience',
    period: { fr: 'Juillet – août 2023', en: 'July – August 2023' },
    title: { fr: 'Stage d’initiation', en: 'Introductory internship' },
    organization: { fr: 'UNIVERS Phyto Company — département informatique', en: 'UNIVERS Phyto Company — IT department' },
    description: {
      fr: 'Réalisation du front-end d’un site web vitrine.',
      en: 'Built the front-end of a company showcase website.',
    },
  },
  {
    id: 'bac',
    kind: 'education',
    period: { fr: '2022', en: '2022' },
    title: {
      fr: 'Baccalauréat Sciences Physiques et Chimiques — mention Très Bien',
      en: 'Baccalaureate in Physical Sciences — with highest honours',
    },
    organization: {
      fr: 'Lycée Al Irfane, El Guerdane (Taroudant) · option française',
      en: 'Al Irfane High School, El Guerdane (Taroudant) · French track',
    },
  },
]
