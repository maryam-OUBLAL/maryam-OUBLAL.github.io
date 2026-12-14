import { useEffect, useState } from 'react'

/** Suit la classe `dark` de <html> (posée par le thème), pour les composants qui en ont besoin en JS. */
export function useIsDark() {
  const [dark, setDark] = useState(false)
  useEffect(() => {
    const html = document.documentElement
    const update = () => setDark(html.classList.contains('dark'))
    update()
    const observer = new MutationObserver(update)
    observer.observe(html, { attributes: true, attributeFilter: ['class'] })
    return () => observer.disconnect()
  }, [])
  return dark
}
