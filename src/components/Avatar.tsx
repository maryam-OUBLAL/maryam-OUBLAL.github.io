import { useEffect, useRef, useState } from 'react'
import { profile } from '../data/content'

/** Photo de profil (public/photo.jpg) ; avatar à initiales si l'image est absente. */
export default function Avatar({ alt }: { alt: string }) {
  const [failed, setFailed] = useState(!__HAS_PHOTO__ || !profile.photo)
  const imgRef = useRef<HTMLImageElement>(null)
  const src = `${import.meta.env.BASE_URL}${profile.photo}`

  // L'image a pu échouer avant que React ne soit chargé (HTML pré-rendu).
  useEffect(() => {
    const img = imgRef.current
    if (img && img.complete && img.naturalWidth === 0) setFailed(true)
  }, [])

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="grid h-full w-full place-items-center bg-gradient-to-br from-accent-500 via-accent-600 to-slate-900 text-white"
      >
        <span className="text-lg font-semibold tracking-tight" aria-hidden="true">
          {profile.initials}
        </span>
      </div>
    )
  }
  return (
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      width={600}
      height={600}
      fetchPriority="high"
      className="h-full w-full object-cover"
      onError={() => setFailed(true)}
    />
  )
}
