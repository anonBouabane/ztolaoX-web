import { ArrowLeft } from 'lucide-react'
import type { ReactNode } from 'react'
import { useNavigate } from 'react-router'
import { useI18n } from '@/i18n'
import { AppHeader } from '@/components/layout/AppHeader'

interface PageHeaderProps {
  title: string
  showBack?: boolean
  action?: ReactNode
}

export function PageHeader({ title, showBack = true, action }: PageHeaderProps) {
  const navigate = useNavigate()
  const { t } = useI18n()

  return (
    <AppHeader>
      <div className="flex h-18 items-center gap-3 md:h-22">
        {showBack && (
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label={t('common.back')}
            className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/90 text-brand-900 shadow-card active:scale-95 md:size-12"
          >
            <ArrowLeft className="size-5 md:size-6" />
          </button>
        )}
        <h1 className="min-w-0 flex-1 truncate text-xl font-bold text-brand-900 md:text-2xl">{title}</h1>
        {action}
      </div>
    </AppHeader>
  )
}
