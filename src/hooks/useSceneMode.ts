import { useEffect, useState } from 'react'

/**
 * Niveau de 3D adapté à l'appareil :
 * - 'static' : rendu serveur, mobile, « réduire les animations » ou appareil faible → visuel CSS ;
 *   (l'absence de WebGL est vérifiée plus tard, au chargement de la scène : voir HeroVisual)
 * - 'lite'   : tablette / appareil moyen → scène allégée (moins de particules, pas d'orbite de mots-clés) ;
 * - 'full'   : desktop → scène complète.
 */
export type SceneMode = 'static' | 'lite' | 'full'

/** Test WebGL : coûteux (création d'un contexte), donc fait seulement au moment de charger la scène. */
export function hasWebGL() {
  try {
    const canvas = document.createElement('canvas')
    const gl = (canvas.getContext('webgl2') || canvas.getContext('webgl')) as WebGLRenderingContext | null
    gl?.getExtension('WEBGL_lose_context')?.loseContext() // libère le contexte de test
    return !!gl
  } catch {
    return false
  }
}

function detect(): SceneMode {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const width = window.innerWidth
  const nav = navigator as Navigator & { deviceMemory?: number }
  const memory = nav.deviceMemory ?? 8
  const cores = nav.hardwareConcurrency ?? 8
  // Tests peu coûteux d'abord : sur mobile, on ne crée jamais de contexte WebGL.
  if (reduce || width < 768 || memory <= 2 || cores <= 2) return 'static'
  if (width < 1024 || memory <= 4 || cores <= 4) return 'lite'
  return 'full'
}

export function useSceneMode() {
  const [mode, setMode] = useState<SceneMode>('static')
  useEffect(() => {
    setMode(detect())
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => setMode(detect())
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return mode
}
