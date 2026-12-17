import { useState } from 'react'

interface RemoteImageProps {
  src?: string
  alt?: string
  className?: string
}

/** Image with shimmer while loading; renders nothing (parent gradient shows) on error/missing src. */
export function RemoteImage({ src, alt = '', className = '' }: RemoteImageProps) {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>('loading')

  if (!src || status === 'error') return null

  return (
    <>
      {status === 'loading' && <span className="skeleton absolute inset-0" />}
      <img
        src={src}
        alt={alt}
        draggable={false}
        loading="lazy"
        onLoad={() => setStatus('loaded')}
        onError={() => setStatus('error')}
        className={`absolute inset-0 size-full object-cover transition-opacity duration-500 ${
          status === 'loaded' ? 'opacity-100' : 'opacity-0'
        } ${className}`}
      />
    </>
  )
}
