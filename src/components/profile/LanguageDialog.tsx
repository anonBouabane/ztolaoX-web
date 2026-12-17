import { Check } from 'lucide-react'
import { Dialog } from '@/components/common/Dialog'
import { LANGUAGES, useI18n } from '@/i18n'

interface LanguageDialogProps {
  open: boolean
  onClose: () => void
}

export function LanguageDialog({ open, onClose }: LanguageDialogProps) {
  const { t, language, setLanguage } = useI18n()

  return (
    <Dialog open={open} title={t('language.title')} description={t('language.hint')} onClose={onClose}>
      <ul className="flex flex-col gap-2">
        {LANGUAGES.map(({ code, label }) => {
          const selected = code === language
          return (
            <li key={code}>
              <button
                type="button"
                aria-pressed={selected}
                onClick={() => {
                  setLanguage(code)
                  onClose()
                }}
                className={`flex h-14 w-full items-center justify-between rounded-2xl border px-4 text-lg font-semibold transition active:scale-[0.98] ${
                  selected
                    ? 'border-brand-500 bg-brand-50 text-brand-600'
                    : 'border-brand-100 text-brand-900'
                }`}
              >
                {label}
                <span
                  className={`flex size-6 items-center justify-center rounded-full ${
                    selected ? 'bg-brand-500 text-white' : 'border border-slate-300'
                  }`}
                >
                  {selected && <Check className="size-4" strokeWidth={3} />}
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </Dialog>
  )
}
