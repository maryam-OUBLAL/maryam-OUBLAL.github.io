import { LazyMotion, MotionConfig } from 'framer-motion'
import Aurora from './components/Aurora'
import CustomCursor from './components/CustomCursor'
import Navbar from './components/Navbar'
import ScrollProgress from './components/ScrollProgress'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Timeline from './components/Timeline'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { useLang } from './i18n/LanguageContext'
import { ui } from './data/content'

const loadFeatures = () => import('./motionFeatures').then((mod) => mod.default)

export default function App() {
  const { t } = useLang()
  return (
    // reducedMotion="user" : respecte le réglage « réduire les animations » du système
    // LazyMotion : les fonctionnalités d'animation sont chargées à part, après l'affichage
    <LazyMotion features={loadFeatures} strict>
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-accent-600 focus:px-4 focus:py-2 focus:text-white"
      >
        {t(ui.skipToContent)}
      </a>
      <Aurora />
      <ScrollProgress />
      <CustomCursor />
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Timeline />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
    </LazyMotion>
  )
}
