import { ArrowLeft, X } from 'lucide-react'
import type { ReactNode } from 'react'
import { useNavigate } from 'react-router'
import { AppHeader } from '@/components/layout/AppHeader'
import { Screen } from '@/components/layout/Screen'
import { useI18n } from '@/i18n'
import { ROUTES } from '@/constants/routes'

interface AuthShellProps {
  title: string
  subtitle: ReactNode
  /** small gradient icon badge (used when no hero image is given) */
  icon?: ReactNode
  /** wide transparent illustration shown on top */
  image?: { src: string }
  /** Back to the previous step; when omitted the corner button closes to the home page */
  onBack?: () => void
  children: ReactNode
}

export function AuthShell({ title, subtitle, icon, image, onBack, children }: AuthShellProps) {
  const navigate = useNavigate()
  const { t } = useI18n()
  const Icon = onBack ? ArrowLeft : X

  const header = (
    <AppHeader>
      <div className="flex h-16 items-center md:h-20">
        <button
          type="button"
          onClick={onBack ?? (() => navigate(ROUTES.HOME, { replace: true }))}
          aria-label={onBack ? t('common.back') : t('common.backHome')}
          className="flex size-10 items-center justify-center rounded-full bg-white/90 text-brand-900 shadow-card active:scale-95 md:size-12"
        >
          <Icon className="size-5 md:size-6" />
        </button>
      </div>
    </AppHeader>
  )

  return (
    <Screen header={header}>
      <div className="mx-auto flex max-w-md flex-col items-center gap-6 pt-2 md:pt-8">
        {image ? (
          <img
            src={image.src}
            alt=""
            draggable={false}
            className="w-full drop-shadow-[0_8px_16px_rgba(21,96,230,0.15)]"
          />
        ) : (
          <span className="relative flex size-24 items-center justify-center rounded-4xl bg-linear-to-br from-[#5ab4ff] via-brand-500 to-brand-700 text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.6),0_14px_28px_rgba(21,96,230,0.35)]">
            <span className="absolute inset-x-0 top-0 h-1/2 rounded-t-4xl bg-linear-to-b from-white/35 to-transparent" />
            <span className="relative">{icon}</span>
          </span>
        )}

        <div className="text-center">
          <h1 className="text-2xl font-bold text-brand-900">{title}</h1>
          <p className="mt-1.5 text-sm text-slate-600 md:text-base">{subtitle}</p>
        </div>

        <div className="w-full rounded-3xl border border-white bg-white/95 p-5 shadow-card md:p-7">
          {children}
        </div>
      </div>
    </Screen>
  )
}
