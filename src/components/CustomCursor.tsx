import { useEffect, useRef, useState } from 'react'

const INTERACTIVE = 'a, button, [role="button"], input, textarea, select, label'

/**
 * Curseur discret : un anneau qui suit la souris avec un léger retard et grossit sur les éléments cliquables.
 * Le curseur natif reste visible. Désactivé sur écran tactile et si « réduire les animations » est activé.
 */
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false)
  const ring = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setEnabled(fine && !reduce)
  }, [])

  useEffect(() => {
    if (!enabled) return
    const el = ring.current
    if (!el) return
    const target = { x: -100, y: -100 }
    const pos = { x: -100, y: -100 }
    let frame = 0
    let running = false

    const tick = () => {
      pos.x += (target.x - pos.x) * 0.2
      pos.y += (target.y - pos.y) * 0.2
      el.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`
      if (Math.abs(target.x - pos.x) + Math.abs(target.y - pos.y) > 0.2) frame = requestAnimationFrame(tick)
      else running = false
    }
    const onMove = (e: PointerEvent) => {
      target.x = e.clientX
      target.y = e.clientY
      el.dataset.visible = 'true'
      el.dataset.hover = (e.target as Element | null)?.closest?.(INTERACTIVE) ? 'true' : 'false'
      if (!running) {
        running = true
        frame = requestAnimationFrame(tick)
      }
    }
    const onLeave = () => (el.dataset.visible = 'false')
    const onDown = () => (el.dataset.down = 'true')
    const onUp = () => (el.dataset.down = 'false')

    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
    }
  }, [enabled])

  if (!enabled) return null
  return (
    <div ref={ring} className="cursor-ring" aria-hidden="true">
      <span />
    </div>
  )
}
