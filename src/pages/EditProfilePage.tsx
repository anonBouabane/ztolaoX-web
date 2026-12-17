import { useEffect, useState } from 'react'
import { Navigate, useNavigate } from 'react-router'
import { Skeleton } from '@/components/common/Skeleton'
import { PageHeader } from '@/components/common/PageHeader'
import { Screen } from '@/components/layout/Screen'
import { ProfileForm } from '@/components/profile/ProfileForm'
import { ROUTES } from '@/constants/routes'
import { useI18n } from '@/i18n'
import { authService } from '@/services/auth.service'
import type { UserProfile } from '@/types/domain'
import { tokenStorage } from '@/utils/token-storage'

export function EditProfilePage() {
  const navigate = useNavigate()
  const { t } = useI18n()
  const loggedIn = tokenStorage.get() !== null
  const [profile, setProfile] = useState<UserProfile | null>(null)

  useEffect(() => {
    if (!loggedIn) return
    let active = true
    authService
      .getProfile()
      .then((p) => active && setProfile(p))
      .catch(() => active && navigate(-1))
    return () => {
      active = false
    }
  }, [loggedIn, navigate])

  if (!loggedIn) return <Navigate to={ROUTES.LOGIN} replace />

  return (
    <Screen header={<PageHeader title={t('form.edit.title')} />}>
      <div className="mx-auto w-full max-w-md rounded-3xl border border-white bg-white/95 p-5 shadow-card md:p-7">
        {profile ? (
          <ProfileForm
            initialValues={profile}
            initialAvatarUrl={profile.avatarUrl}
            onSubmit={async (values) => {
              await authService.updateProfile(values)
              navigate(-1)
            }}
          />
        ) : (
          <div className="flex flex-col items-center gap-4">
            <Skeleton className="size-24 rounded-full" />
            <div className="grid w-full grid-cols-2 gap-3">
              <Skeleton className="h-[4.25rem] rounded-2xl" />
              <Skeleton className="h-[4.25rem] rounded-2xl" />
            </div>
            <Skeleton className="h-12 w-full rounded-full" />
          </div>
        )}
      </div>
    </Screen>
  )
}
