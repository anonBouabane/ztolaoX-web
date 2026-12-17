import { Pencil, UserRound } from 'lucide-react'
import { useState } from 'react'
import { Skeleton } from '@/components/common/Skeleton'
import { ImageViewer } from '@/components/common/ImageViewer'
import { useI18n } from '@/i18n'
import type { UserProfile } from '@/types/domain'

interface ProfileCardProps {
  profile: UserProfile | null
  onLogin?: () => void
  onEdit?: () => void
  /** profile request in flight: show placeholders instead of stale text */
  loading?: boolean
}

export function ProfileCard({ profile, onLogin, onEdit, loading = false }: ProfileCardProps) {
  const { t } = useI18n()
  const [viewing, setViewing] = useState(false)

  if (loading) {
    return (
      <section className="flex items-center gap-4 rounded-3xl border border-brand-500/25 bg-white p-5 shadow-edge md:gap-5 md:p-7">
        <Skeleton className="size-16 shrink-0 rounded-full md:size-20" />
        <div className="flex-1 space-y-3">
          <Skeleton className="h-6 w-3/5 rounded-md" />
          <Skeleton className="h-4 w-2/5 rounded-md" />
        </div>
        <Skeleton className="size-10 shrink-0 rounded-full" />
      </section>
    )
  }

  return (
    <section className="relative overflow-hidden rounded-3xl border border-brand-500/25 bg-linear-to-r from-white from-40% to-brand-100 p-5 shadow-edge md:p-7">
      <div className="relative flex items-center gap-4 md:gap-5">
        {profile?.avatarUrl ? (
          <button
            type="button"
            onClick={() => setViewing(true)}
            aria-label={profile.name}
            className="size-16 shrink-0 overflow-hidden rounded-full bg-brand-100 ring-4 ring-brand-50 active:scale-95 md:size-20"
          >
            <img src={profile.avatarUrl} alt="" className="size-full object-cover" />
          </button>
        ) : (
          <span className="flex size-16 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-600 ring-4 ring-brand-50 md:size-20">
            <UserRound className="size-8 md:size-10" />
          </span>
        )}

        <div className="min-w-0 flex-1">
          <p className="truncate text-xl font-bold text-brand-900 md:text-2xl">
            {profile ? profile.name : t('profile.welcome')}
          </p>
          {profile ? (
            <>
              {profile.customerCode && (
                <p className="mt-1 inline-flex rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-medium text-brand-700 md:text-sm">
                  {t('profile.customerCode', { code: profile.customerCode })}
                </p>
              )}
              {profile.phone && (
                <p className="mt-1 text-sm text-slate-600 md:text-base">{profile.phone}</p>
              )}
            </>
          ) : (
            <p className="text-sm text-slate-600 md:text-base">
              {t('profile.loginPrompt')}
            </p>
          )}
        </div>

        {profile && (
          <button
            type="button"
            onClick={onEdit}
            aria-label={t('profile.editAria')}
            className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600 active:scale-95"
          >
            <Pencil className="size-5" />
          </button>
        )}
      </div>

      {!profile && (
        <div className="relative mt-5 md:mt-6 md:max-w-xs">
          <button
            type="button"
            onClick={onLogin}
            className="h-11 w-full rounded-full bg-linear-to-r from-brand-500 to-brand-700 font-bold text-white shadow-[0_6px_14px_rgba(21,96,230,0.3)] active:scale-[0.98] md:h-12 md:text-lg"
          >
            {t('profile.login')}
          </button>
        </div>
      )}
      {viewing && profile?.avatarUrl && (
        <ImageViewer src={profile.avatarUrl} alt={profile.name} onClose={() => setViewing(false)} />
      )}
    </section>
  )
}
