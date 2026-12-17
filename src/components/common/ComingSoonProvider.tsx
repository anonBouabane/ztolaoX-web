import { Rocket } from 'lucide-react'
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import { Dialog } from '@/components/common/Dialog'
import { useI18n } from '@/i18n'

type ShowComingSoon = (featureName?: string) => void

const ComingSoonContext = createContext<ShowComingSoon | null>(null)

/** One shared "coming soon" popup for every feature that isn't ready yet. */
export function ComingSoonProvider({ children }: { children: ReactNode }) {
  const { t } = useI18n()
  const [open, setOpen] = useState(false)
  const [name, setName] = useState<string | undefined>()

  const show = useCallback<ShowComingSoon>((featureName) => {
    setName(featureName)
    setOpen(true)
  }, [])
  const close = useCallback(() => setOpen(false), [])
  const value = useMemo(() => show, [show])

  return (
    <ComingSoonContext.Provider value={value}>
      {children}
      <Dialog
        open={open}
        onClose={close}
        title={t('comingSoon.title')}
        description={name ? t('comingSoon.desc', { name }) : t('comingSoon.descGeneric')}
        icon={
          <span className="relative flex size-20 items-center justify-center rounded-3xl bg-linear-to-br from-[#5ab4ff] via-brand-500 to-brand-700 text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.6),0_12px_24px_rgba(21,96,230,0.35)]">
            <span className="absolute inset-x-0 top-0 h-1/2 rounded-t-3xl bg-linear-to-b from-white/35 to-transparent" />
            <Rocket className="relative size-10" />
          </span>
        }
      >
        <button
          type="button"
          onClick={close}
          className="h-12 w-full rounded-full bg-linear-to-r from-brand-500 to-brand-700 text-base font-bold text-white shadow-[0_6px_14px_rgba(21,96,230,0.3)] active:scale-[0.98]"
        >
          {t('comingSoon.ok')}
        </button>
      </Dialog>
    </ComingSoonContext.Provider>
  )
}

export function useComingSoon(): ShowComingSoon {
  const show = useContext(ComingSoonContext)
  if (!show) throw new Error('useComingSoon must be used inside ComingSoonProvider')
  return show
}
