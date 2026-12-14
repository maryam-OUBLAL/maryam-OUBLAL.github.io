import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { heroKeywords } from '../data/content'
import { useIsDark } from '../hooks/useIsDark'
import { hasWebGL, useSceneMode } from '../hooks/useSceneMode'

// three.js n'est téléchargé que si la scène 3D est affichée.
const HeroScene = lazy(() => import('./three/HeroScene'))

/** Visuel statique (CSS) : affiché d'abord, sur mobile et si les animations sont réduites. */
function StaticVisual({ hidden }: { hidden: boolean }) {
  const chips = heroKeywords.slice(0, 6)
  const spots = [
    'left-[4%] top-[18%]',
    'right-[2%] top-[12%]',
    'left-[0%] top-[58%]',
    'right-[4%] top-[52%]',
    'left-[10%] bottom-[30%]',
    'right-[10%] bottom-[34%]',
  ]
  return (
    <div
      className={`absolute inset-0 transition-opacity duration-700 ${hidden ? 'opacity-0' : 'opacity-100'}`}
      aria-hidden="true"
    >
      <div className="orbit-ring absolute inset-[8%]" />
      <div className="orbit-ring orbit-ring--2 absolute inset-[18%]" />
      <div className="orb absolute inset-[27%]" />
      {chips.map((word, i) => (
        <span key={word} className={`chip-float badge absolute bg-white/85 shadow-sm dark:bg-slate-900/80 ${spots[i]}`} style={{ animationDelay: `${i * -1.3}s` }}>
          {word}
        </span>
      ))}
    </div>
  )
}

export default function HeroVisual() {
  const mode = useSceneMode()
  const dark = useIsDark()
  const container = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(true)
  const [idle, setIdle] = useState(false)
  const [ready, setReady] = useState(false)
  const show3D = mode !== 'static' && idle

  // three.js (~250 Ko) n'est téléchargé qu'à la première interaction (souris, scroll, clavier, tactile) :
  // le chargement initial reste aussi léger qu'un site statique ; le visuel CSS est affiché d'ici là.
  useEffect(() => {
    if (mode === 'static') return
    const events = ['pointermove', 'pointerdown', 'wheel', 'scroll', 'keydown', 'touchstart'] as const
    const start = () => {
      events.forEach((e) => window.removeEventListener(e, start))
      if (!hasWebGL()) return // pas de WebGL : le visuel CSS reste affiché
      const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }
      if (w.requestIdleCallback) w.requestIdleCallback(() => setIdle(true), { timeout: 600 })
      else window.setTimeout(() => setIdle(true), 50)
    }
    events.forEach((e) => window.addEventListener(e, start, { passive: true, once: true }))
    return () => events.forEach((e) => window.removeEventListener(e, start))
  }, [mode])

  // Met le rendu en pause quand le hero n'est plus visible.
  useEffect(() => {
    const el = container.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: '100px' })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={container} className="relative aspect-square w-full">
      <StaticVisual hidden={show3D && ready} />
      {show3D && (
        <div className={`absolute -inset-[8%] transition-opacity duration-1000 ${ready ? 'opacity-100' : 'opacity-0'}`}>
          <Suspense fallback={null}>
            <HeroScene dark={dark} lite={mode === 'lite'} active={visible} keywords={heroKeywords} onReady={() => setReady(true)} />
          </Suspense>
        </div>
      )}
    </div>
  )
}
