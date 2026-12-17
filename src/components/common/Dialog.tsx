import { X } from 'lucide-react'
import { useEffect, type ReactNode } from 'react'
import { useI18n } from '@/i18n'

interface DialogProps {
  open: boolean
  title: string
  description?: string
  /** shown above the title, which then becomes centered */
  icon?: ReactNode
  onClose: () => void
  children: ReactNode
}

/** Centered alert-style popup: backdrop tap and Escape close it. */
export function Dialog({ open, title, description, icon, onClose, children }: DialogProps) {
  const { t } = useI18n()

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
      <div
        className="animate-[fade-in_0.2s_ease-out] absolute inset-0 bg-brand-900/45 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="animate-[dialog-in_0.22s_ease-out] relative w-full max-w-sm rounded-3xl bg-white p-5 shadow-[0_20px_50px_rgba(15,42,92,0.35)]"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={t('common.close')}
          className="absolute top-3 right-3 flex size-9 items-center justify-center rounded-full text-slate-400 active:bg-brand-50"
        >
          <X className="size-5" />
        </button>
        {icon && <div className="mb-4 flex justify-center pt-2">{icon}</div>}
        <h2 className={`text-xl font-bold text-brand-900 ${icon ? 'text-center' : 'pr-8'}`}>{title}</h2>
        {description && (
          <p className={`mt-1 text-sm text-slate-500 ${icon ? 'text-center' : ''}`}>{description}</p>
        )}
        <div className="mt-4">{children}</div>
      </div>
    </div>
  )
}
