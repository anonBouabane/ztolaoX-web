import { X } from 'lucide-react'
import { useEffect } from 'react'
import { useI18n } from '@/i18n'

interface ImageViewerProps {
  src: string
  alt?: string
  onClose: () => void
}

/** Full-screen photo view: tap anywhere, the X button or Escape to close. */
export function ImageViewer({ src, alt = '', onClose }: ImageViewerProps) {
  const { t } = useI18n()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      onClick={onClose}
      className="animate-[fade-in_0.2s_ease-out] fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 pt-[calc(1rem+max(env(safe-area-inset-top),var(--zto-safe-top,0px)))] pb-[calc(1rem+max(env(safe-area-inset-bottom),var(--zto-safe-bottom,0px)))]"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label={t('common.close')}
        className="absolute top-[calc(0.75rem+max(env(safe-area-inset-top),var(--zto-safe-top,0px)))] right-3 flex size-10 items-center justify-center rounded-full bg-white/15 text-white active:bg-white/25"
      >
        <X className="size-6" />
      </button>
      <img
        src={src}
        alt={alt}
        draggable={false}
        className="animate-[dialog-in_0.22s_ease-out] max-h-full max-w-full rounded-2xl object-contain"
      />
    </div>
  )
}
