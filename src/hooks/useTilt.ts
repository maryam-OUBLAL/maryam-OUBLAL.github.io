import { useEffect, useRef } from 'react'

/**
 * Effet « tilt » 3D : la carte s'incline selon la position de la souris et un reflet suit le curseur.
 * Écrit seulement des variables CSS (--rx, --ry, --mx, --my) : le rendu est fait par la classe `.tilt`.
 * Inactif sur écran tactile et si « réduire les animations » est activé.
 */
export function useTilt<T extends HTMLElement>(maxDeg = 7) {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduce) return

    let frame = 0
    let leaveTimer = 0
    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect()
      const px = (e.clientX - rect.left) / rect.width
      const py = (e.clientY - rect.top) / rect.height
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        el.style.setProperty('--rx', `${((0.5 - py) * maxDeg).toFixed(2)}deg`)
        el.style.setProperty('--ry', `${((px - 0.5) * maxDeg).toFixed(2)}deg`)
        el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`)
        el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`)
        window.clearTimeout(leaveTimer)
        delete el.dataset.tiltLeaving
        el.dataset.tilt = 'on'
      })
    }
    const onLeave = () => {
      cancelAnimationFrame(frame)
      el.style.setProperty('--rx', '0deg')
      el.style.setProperty('--ry', '0deg')
      // Garde la transformation le temps du retour à plat, puis la retire (pas de calque 3D permanent).
      el.dataset.tiltLeaving = 'on'
      delete el.dataset.tilt
      window.clearTimeout(leaveTimer)
      leaveTimer = window.setTimeout(() => delete el.dataset.tiltLeaving, 650)
    }
    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(frame)
      window.clearTimeout(leaveTimer)
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
    }
  }, [maxDeg])

  return ref
}
