# Portfolio — Maryam OUBLAL

Portfolio personnel (une page, bilingue FR/EN, mode clair/sombre) construit avec
**React + Vite + TypeScript**, **Tailwind CSS v4**, **Framer Motion**, **lucide-react**
et **three.js / React Three Fiber / drei** pour la scène 3D du hero.

## Lancer en local

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # build de production dans dist/
npm run preview    # prévisualise le build (http://localhost:4173)
```

Node.js 20 ou plus récent est requis.

## Modifier le contenu

Tous les textes et données sont dans **`src/data/content.ts`** — aucun composant à toucher.

| Pour…                       | Modifier                                   |
| --------------------------- | ------------------------------------------ |
| Identité, email, liens      | `profile`                                  |
| Textes de l'interface       | `ui`                                       |
| Paragraphe « À propos »     | `about`                                    |
| Compétences                 | `skillGroups`                              |
| Projets (4 grandes cartes)  | `projects`                                 |
| Formation & expériences     | `timeline`                                 |

Chaque texte traduit s'écrit `{ fr: '…', en: '…' }`.

**Ajouter un projet** : ajoute un objet au tableau `projects` :

```ts
{
  id: 'mon-projet',
  title: { fr: 'Mon projet', en: 'My project' },
  icon: 'car', // icône du visuel : ambulance | car | boxes | dumbbell (voir ProjectIcon dans types.ts)
  context: { fr: 'Stage · Entreprise', en: 'Internship · Company' }, // optionnel
  description: { fr: '…', en: '…' },
  role: { fr: '…', en: '…' },                             // optionnel (encadré « Mon rôle »)
  tech: ['React', 'Node.js'],
  repoUrl: 'https://github.com/maryam-OUBLAL/mon-projet', // optionnel : sans lui, pas de bouton « Code »
  demoUrl: 'https://…',                                   // optionnel
  image: 'projects/mon-projet.jpg',                       // optionnel (dans public/)
}
```

Les chiffres clés « projets » et « technologies » sont calculés automatiquement ; le nombre de
stages se règle dans `about.internships`.

## Effets 3D et performance

- **Hero 3D** (`src/components/three/HeroScene.tsx`) : orbe « liquide », coque filaire, particules,
  mots-clés tech en orbite (liste `heroKeywords` dans `content.ts`), parallaxe souris et scroll.
- **Chargement** : la page est pré-rendue en HTML ; three.js (~250 Ko gzip) n'est téléchargé qu'à la
  première interaction (souris, scroll, clavier, tactile). D'ici là, un visuel CSS est affiché.
- **Niveaux** (`src/hooks/useSceneMode.ts`) : visuel CSS sur mobile (< 768 px), si « réduire les animations »
  est activé, sur appareil faible ou sans WebGL ; scène allégée sur tablette ; scène complète sur desktop.
  Rendu en pause quand le hero n'est plus visible, `dpr` limité à 1,5.
- **Cartes** : effet tilt 3D + reflet (`src/hooks/useTilt.ts`), désactivé sur écran tactile.
- **Ambiance** : fond aurora, sol en grille en perspective, barre de progression de lecture,
  curseur discret (souris uniquement), apparitions au scroll avec profondeur.

## Fichiers à déposer dans `public/`

- `photo.jpg` — photo de profil carrée (sinon un avatar « MO » s'affiche) ; relancer `npm run build` après l'ajout
- `CV_Maryam_OUBLAL.pdf` — le CV téléchargeable (déjà présent : version « Full-stack »)
- `projects/*.jpg` — captures de projets (optionnel, sinon un visuel généré s'affiche)

`favicon.svg`, `apple-touch-icon.png` et `og-image.jpg` (aperçu de partage 1200×630) sont déjà fournis.

## Déployer sur GitHub Pages

Le workflow `.github/workflows/deploy.yml` build et publie le site à chaque push sur `main`.
Il calcule automatiquement le chemin de base (`base` dans `vite.config.ts`) :

- dépôt `maryam-OUBLAL.github.io` → site sur `https://maryam-oublal.github.io/`
- tout autre nom, ex. `portfolio` → site sur `https://maryam-oublal.github.io/portfolio/`

1. Crée un dépôt public sur GitHub (ex. `portfolio`).
2. Dans ce dossier :
   ```bash
   git init
   git add .
   git commit -m "Portfolio initial"
   git branch -M main
   git remote add origin https://github.com/maryam-OUBLAL/portfolio.git
   git push -u origin main
   ```
3. Sur GitHub : **Settings → Pages → Build and deployment → Source : GitHub Actions**.
4. Onglet **Actions** : attends la fin du workflow « Déploiement GitHub Pages » (≈ 1 min).
5. Mets ensuite l'URL absolue dans la balise `og:image` de `index.html`
   (ex. `https://maryam-oublal.github.io/portfolio/og-image.jpg`).

Pour tester localement le build avec un sous-chemin :
`BASE_PATH=/portfolio/ npm run build && npx vite preview --base /portfolio/`

## Structure

```
src/
  data/          content.ts (contenu) · types.ts
  components/    Navbar, Hero, HeroVisual, About, Skills, Projects,
                 ProjectCard, Timeline, Contact, Footer, Aurora, ScrollProgress,
                 CustomCursor, LanguageToggle, ThemeToggle, …
  components/three/  HeroScene (scène 3D, chargée à la demande)
  hooks/         useTheme, useActiveSection, useTilt, useSceneMode, useIsDark
  i18n/          LanguageContext (FR/EN)
```
