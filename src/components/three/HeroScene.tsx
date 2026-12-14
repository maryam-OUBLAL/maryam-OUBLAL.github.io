/**
 * Scène 3D du hero (chargée à la demande, jamais rendue côté serveur).
 * Orbe « liquide » aux couleurs d'accent, coque filaire, champ de particules,
 * mots-clés tech en orbite ; parallaxe souris + réaction au scroll.
 */
import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float, MeshDistortMaterial, PointMaterial, Points } from '@react-three/drei'
import { inSphere } from 'maath/random'
import { CanvasTexture, PMREMGenerator, SRGBColorSpace, type Group, type Mesh } from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

export type HeroSceneProps = {
  dark: boolean
  lite: boolean
  /** false = rendu en pause (hero hors écran). */
  active: boolean
  keywords: string[]
  onReady?: () => void
}

const palette = {
  dark: { orb: '#5b57f2', emissive: '#1e1b4b', wire: '#818cf8', particles: '#a5b4fc', text: '#c7d2fe', rim: '#a855f7', env: 0.4 },
  light: { orb: '#6366f1', emissive: '#1e1b4b', wire: '#6366f1', particles: '#6366f1', text: '#4338ca', rim: '#c084fc', env: 0.6 },
}

/** Position de la souris sur toute la fenêtre, normalisée entre -1 et 1. */
function usePointer() {
  const pointer = useRef({ x: 0, y: 0 })
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])
  return pointer
}

function Orb({ colors }: { colors: (typeof palette)['dark'] }) {
  const shell = useRef<Mesh>(null)
  useFrame((_, delta) => {
    if (!shell.current) return
    shell.current.rotation.y += delta * 0.12
    shell.current.rotation.x += delta * 0.05
  })
  return (
    <group>
      <Float speed={1.4} rotationIntensity={0.4} floatIntensity={0.6}>
        <mesh>
          <icosahedronGeometry args={[1.15, 12]} />
          <MeshDistortMaterial
            color={colors.orb}
            emissive={colors.emissive}
            emissiveIntensity={0.25}
            roughness={0.12}
            metalness={0.15}
            clearcoat={1}
            clearcoatRoughness={0.15}
            envMapIntensity={colors.env}
            distort={0.36}
            speed={1.6}
          />
        </mesh>
      </Float>
      <mesh ref={shell}>
        <icosahedronGeometry args={[1.75, 1]} />
        <meshBasicMaterial color={colors.wire} wireframe transparent opacity={0.22} />
      </mesh>
    </group>
  )
}

function Particles({ count, color }: { count: number; color: string }) {
  const ref = useRef<Group>(null)
  const positions = useMemo(() => inSphere(new Float32Array(count * 3), { radius: 7 }) as Float32Array, [count])
  useFrame((_, delta) => {
    if (!ref.current) return
    ref.current.rotation.y -= delta * 0.015
    ref.current.rotation.x -= delta * 0.008
  })
  return (
    <group ref={ref}>
      <Points positions={positions} stride={3} frustumCulled={false}>
        <PointMaterial transparent color={color} size={0.03} sizeAttenuation depthWrite={false} opacity={0.75} />
      </Points>
    </group>
  )
}

/** Étiquette texte : sprite (toujours face caméra) dessiné sur un canvas — léger, sans police à charger. */
function Label({ word, color, position }: { word: string; color: string; position: [number, number, number] }) {
  const { texture, aspect } = useMemo(() => {
    const scale = 4
    const fontSize = 26 * scale
    const font = `500 ${fontSize}px "JetBrains Mono", ui-monospace, Consolas, monospace`
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')!
    ctx.font = font
    const width = Math.ceil(ctx.measureText(word).width) + 24 * scale
    const height = fontSize * 1.6
    canvas.width = width
    canvas.height = height
    ctx.font = font
    ctx.fillStyle = color
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(word, width / 2, height / 2)
    const tex = new CanvasTexture(canvas)
    tex.colorSpace = SRGBColorSpace
    tex.anisotropy = 4
    return { texture: tex, aspect: width / height }
  }, [word, color])
  useEffect(() => () => texture.dispose(), [texture])
  const h = 0.2
  return (
    <sprite position={position} scale={[h * aspect, h, 1]}>
      <spriteMaterial map={texture} transparent depthWrite={false} opacity={0.85} />
    </sprite>
  )
}

function KeywordOrbit({ keywords, color }: { keywords: string[]; color: string }) {
  const ref = useRef<Group>(null)
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.18
  })
  return (
    <group ref={ref} rotation={[0.25, 0, -0.12]}>
      {keywords.map((word, i) => {
        const angle = (i / keywords.length) * Math.PI * 2
        const radius = 2.15
        const y = Math.sin(i * 1.7) * 0.45
        return (
          <Float key={word} speed={2} rotationIntensity={0} floatIntensity={0.5}>
            <Label word={word} color={color} position={[Math.cos(angle) * radius, y, Math.sin(angle) * radius]} />
          </Float>
        )
      })}
    </group>
  )
}

/** Environnement de réflexion généré localement (aucun fichier HDR à télécharger). */
function LocalEnvironment() {
  const { gl, scene } = useThree()
  useEffect(() => {
    const pmrem = new PMREMGenerator(gl)
    const room = new RoomEnvironment()
    const env = pmrem.fromScene(room, 0.04).texture
    scene.environment = env
    return () => {
      scene.environment = null
      env.dispose()
      pmrem.dispose()
    }
  }, [gl, scene])
  return null
}

/** Parallaxe souris + scroll appliqués à toute la scène. */
function Rig({ children }: { children: React.ReactNode }) {
  const ref = useRef<Group>(null)
  const pointer = usePointer()
  useFrame((_, delta) => {
    const g = ref.current
    if (!g) return
    const scroll = Math.min(window.scrollY / window.innerHeight, 1.5)
    const k = 1 - Math.exp(-delta * 3) // amortissement indépendant du framerate
    g.rotation.y += (pointer.current.x * 0.45 - g.rotation.y) * k
    g.rotation.x += (-pointer.current.y * 0.25 + scroll * 0.35 - g.rotation.x) * k
    g.position.y += (scroll * 1.2 - g.position.y) * k
    const s = 1 - scroll * 0.12
    g.scale.setScalar(g.scale.x + (s - g.scale.x) * k)
  })
  return <group ref={ref}>{children}</group>
}

export default function HeroScene({ dark, lite, active, keywords, onReady }: HeroSceneProps) {
  const colors = dark ? palette.dark : palette.light
  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={active ? 'always' : 'never'}
      camera={{ position: [0, 0, 7.4], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      onCreated={() => onReady?.()}
      aria-hidden="true"
    >
      <LocalEnvironment />
      <ambientLight intensity={dark ? 0.35 : 0.6} />
      <directionalLight position={[3, 4, 5]} intensity={dark ? 1.6 : 1.2} />
      <pointLight position={[-3.5, -2, 2.5]} intensity={18} color={colors.rim} />
      <pointLight position={[3, -1, -2]} intensity={10} color="#38bdf8" />
      <Rig>
        <Orb colors={colors} />
        {!lite && <KeywordOrbit keywords={keywords} color={colors.text} />}
      </Rig>
      <Particles count={lite ? 500 : 1600} color={colors.particles} />
    </Canvas>
  )
}
