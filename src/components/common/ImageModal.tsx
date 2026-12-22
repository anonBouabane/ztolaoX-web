import { useEffect } from 'react'

interface ImageModalProps {
  title: string
  image?: string
  description?: string
  confirmLabel?: string
  closeLabel: string
  onConfirm?: () => void
  onClose: () => void
}

export function ImageModal({ title, image, description, confirmLabel, closeLabel, onConfirm, onClose }: ImageModalProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(4,18,40,0.55)] p-3.5 pt-[max(0.875rem,max(env(safe-area-inset-top),var(--zto-safe-top,0px)))] pb-[max(0.875rem,max(env(safe-area-inset-bottom),var(--zto-safe-bottom,0px)))] backdrop-blur-[5px]"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="max-h-full w-full max-w-md animate-[sheet-in_0.22s_ease-out] overflow-y-auto rounded-[22px] bg-white p-3.5 shadow-[0_30px_70px_rgba(4,18,40,0.36)]"
      >
        {image && <img src={image} alt={title} className="max-h-[60vh] w-full rounded-2xl bg-[#edf3f8] object-contain" />}
        <h2 className="mx-1 mt-2.5 mb-3 text-[17px] font-bold">{title}</h2>
        {description && <p className="mx-1 mb-4 text-sm leading-relaxed text-slate-500">{description}</p>}
        <div className={confirmLabel ? 'grid grid-cols-[1fr_1.35fr] gap-2' : ''}>
          {confirmLabel && (
            <button type="button" onClick={onClose} className="min-h-12 rounded-xl border border-line bg-white font-extrabold">
              {closeLabel}
            </button>
          )}
          <button
            type="button"
            onClick={confirmLabel ? onConfirm : onClose}
            className="min-h-12 w-full rounded-xl bg-linear-to-br from-cyan-z to-[#0467c8] text-sm font-extrabold text-white active:scale-[0.985]"
          >
            {confirmLabel ?? closeLabel}
          </button>
        </div>
      </section>
    </div>
  )
}
