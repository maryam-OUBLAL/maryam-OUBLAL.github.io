import * as m from 'framer-motion/m'
import { useRef, type ReactNode } from 'react'

const clearTransform = (el: HTMLDivElement | null) => {
  if (el) el.style.transform = 'none'
}

/** Apparition au scroll avec profondeur : l'élément « remonte » depuis l'arrière-plan (une seule fois). */
export default function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  return (
    <m.div
      className={className}
      style={{ transformPerspective: 1200, transformOrigin: '50% 100%' }}
      initial={{ opacity: 0, y: 36, rotateX: 14, z: -80 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, z: 0 }}
      viewport={{ once: true, margin: '0px 0px -60px 0px' }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay }}
      // Une fois apparu, l'élément redevient « plat » : pas de contexte 3D permanent.
      onAnimationComplete={(def) => {
        if (typeof def === 'object' && def && 'opacity' in def) clearTransform(ref.current)
      }}
      ref={ref}
    >
      {children}
    </m.div>
  )
}
