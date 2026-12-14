import { useScroll, useSpring } from 'framer-motion'
import * as m from 'framer-motion/m'

/** Barre de progression de lecture, en haut de la page. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 32, restDelta: 0.001 })
  return (
    <m.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-accent-500 via-violet-500 to-sky-400"
    />
  )
}
