import { Navigate, useNavigate } from 'react-router'
import { AuthShell } from '@/components/auth/AuthShell'
import { ProfileForm } from '@/components/profile/ProfileForm'
import { ASSETS } from '@/constants/assets'
import { ROUTES } from '@/constants/routes'
import { useI18n } from '@/i18n'
import { authService } from '@/services/auth.service'
import { tokenStorage } from '@/utils/token-storage'

export function RegisterProfilePage() {
  const navigate = useNavigate()
  const { t } = useI18n()

  // this page only makes sense right after OTP verification
  if (!tokenStorage.get()) return <Navigate to={ROUTES.LOGIN} replace />

  const goHome = () => navigate(ROUTES.HOME, { replace: true })

  return (
    <AuthShell title={t('form.title')} subtitle={t('form.subtitle')} image={{ src: ASSETS.AUTH_INFO }}>
      <ProfileForm
        onSkip={goHome}
        onSubmit={async (values) => {
          await authService.updateProfile(values)
          goHome()
        }}
      />
    </AuthShell>
  )
}
