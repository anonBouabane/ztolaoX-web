import { useState } from 'react'

interface RemoteImageProps {
  src?: string
  alt?: string
  className?: string
}

/** Images already shown once in this session: they skip the shimmer/fade when a screen is re-opened. */
const loadedSources = new Set<string>()

/** Image with shimmer while loading; renders nothing (parent gradient shows) on error/missing src. */
export function RemoteImage({ src, alt = '', className = '' }: RemoteImageProps) {
  const [, rerender] = useState(0)
  const [failedSrc, setFailedSrc] = useState<string>()

  if (!src || failedSrc === src) return null
  const loaded = loadedSources.has(src)

  return (
    <>
      {!loaded && <span className="skeleton absolute inset-0" />}
      <img
        src={src}
        alt={alt}
        draggable={false}
        onLoad={() => {
          loadedSources.add(src)
          rerender((n) => n + 1)
        }}
        onError={() => setFailedSrc(src)}
        className={`absolute inset-0 size-full object-cover transition-opacity duration-500 ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${className}`}
      />
    </>
  )
}
