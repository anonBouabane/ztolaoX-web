import { useState } from 'react'
import { useNavigate } from 'react-router'
import { AuthShell } from '@/components/auth/AuthShell'
import { OtpStep } from '@/components/auth/OtpStep'
import { PhoneStep } from '@/components/auth/PhoneStep'
import { ASSETS } from '@/constants/assets'
import { ROUTES } from '@/constants/routes'
import { useI18n } from '@/i18n'
import { authService } from '@/services/auth.service'
import { ApiError } from '@/services/http/api-error'
import { requestFcmToken } from '@/services/fcm.service'
import { tokenStorage } from '@/utils/token-storage'

type Step = 'phone' | 'otp'

/** One flow for both login and registration: the server tells us if the phone is new. */
export function LoginPage() {
  const navigate = useNavigate()
  const { t } = useI18n()
  const [step, setStep] = useState<Step>('phone')
  const [phone, setPhone] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const requestOtp = async (value: string) => {
    await authService.requestOtp(value)
    setPhone(value)
  }

  const handlePhone = async (value: string) => {
    setLoading(true)
    setError(null)
    try {
      await requestOtp(value)
      setStep('otp')
    } catch (e) {
      setError(
        e instanceof ApiError && e.status === 404 && e.fromApi ? t('auth.userNotFound') : t('auth.sendFail'),
      )
    } finally {
      setLoading(false)
    }
  }

  const handleOtp = async (otp: string) => {
    setLoading(true)
    setError(null)
    try {
      const { token, isNewUser } = await authService.verifyOtp(phone, otp)
      tokenStorage.set(token)
      requestFcmToken()
      navigate(isNewUser ? ROUTES.REGISTER_PROFILE : ROUTES.HOME, { replace: true })
    } catch (e) {
      const status = e instanceof ApiError ? e.status : null
      setError(
        status === 404 && (e as ApiError).fromApi
          ? t('auth.userNotFound')
          : status === 403
            ? // e.g. account disabled: the server explains why
              (e as ApiError).message || t('auth.otp.error')
            : status === 400 || status === 401
              ? t('auth.otp.invalid')
              : t('auth.otp.error'),
      )
      setLoading(false)
    }
  }

  const backToPhone = () => {
    setError(null)
    setStep('phone')
  }

  return step === 'phone' ? (
    <AuthShell
      title={t('auth.login.title')}
      subtitle={t('auth.login.subtitle')}
      image={{ src: ASSETS.AUTH_PHONE }}
    >
      <PhoneStep initialPhone={phone} loading={loading} error={error} onSubmit={handlePhone} />
    </AuthShell>
  ) : (
    <AuthShell
      title={t('auth.otp.title')}
      subtitle={t('auth.otp.subtitle')}
      image={{ src: ASSETS.AUTH_OTP }}
      onBack={backToPhone}
    >
      <OtpStep
        phone={phone}
        loading={loading}
        error={error}
        onSubmit={handleOtp}
        onResend={() => requestOtp(phone)}
        onChangeNumber={backToPhone}
      />
    </AuthShell>
  )
}
