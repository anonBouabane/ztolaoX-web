import { useEffect, useRef, useState } from 'react'
import { PrimaryButton } from '@/components/auth/PrimaryButton'
import { useI18n } from '@/i18n'
import { OTP_LENGTH } from '@/services/auth.service'

const RESEND_SECONDS = 60

interface OtpStepProps {
  phone: string
  loading: boolean
  error: string | null
  onSubmit: (otp: string) => void
  onResend: () => Promise<void>
  onChangeNumber: () => void
}

export function OtpStep({ phone, loading, error, onSubmit, onResend, onChangeNumber }: OtpStepProps) {
  const { t } = useI18n()
  const [otp, setOtp] = useState('')
  const [seconds, setSeconds] = useState(RESEND_SECONDS)
  const [resending, setResending] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (seconds <= 0) return
    const timer = setTimeout(() => setSeconds((s) => s - 1), 1000)
    return () => clearTimeout(timer)
  }, [seconds])

  // wrong code → clear the boxes and refocus
  useEffect(() => {
    if (error) {
      setOtp('')
      inputRef.current?.focus()
    }
  }, [error])

  const handleChange = (value: string) => {
    const next = value.replace(/\D/g, '').slice(0, OTP_LENGTH)
    setOtp(next)
    if (next.length === OTP_LENGTH && !loading) onSubmit(next)
  }

  const handleResend = async () => {
    setResending(true)
    try {
      await onResend()
      setOtp('')
      setSeconds(RESEND_SECONDS)
    } finally {
      setResending(false)
    }
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        if (otp.length === OTP_LENGTH && !loading) onSubmit(otp)
      }}
      className="flex flex-col gap-4"
    >
      <p className="text-center text-sm text-slate-600">
        {t('auth.otp.sentTo')} <span className="font-bold text-brand-900">+856 {phone}</span>{' '}
        <button type="button" onClick={onChangeNumber} className="font-semibold text-brand-600">
          {t('auth.otp.changeNumber')}
        </button>
      </p>

      <div className="relative" onClick={() => inputRef.current?.focus()}>
        <input
          ref={inputRef}
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          autoFocus
          maxLength={OTP_LENGTH}
          aria-label={t('auth.otp.aria')}
          value={otp}
          disabled={loading}
          onChange={(e) => handleChange(e.target.value)}
          className="absolute inset-0 z-10 size-full cursor-default opacity-0"
        />
        <div className="grid grid-cols-6 gap-2 md:gap-3" aria-hidden="true">
          {Array.from({ length: OTP_LENGTH }, (_, i) => {
            const active = i === Math.min(otp.length, OTP_LENGTH - 1)
            return (
              <span
                key={i}
                className={`flex h-14 items-center justify-center rounded-2xl border text-2xl font-bold text-brand-900 transition md:h-16 ${
                  error
                    ? 'border-red-300 bg-red-50'
                    : active
                      ? 'border-brand-500 bg-white ring-4 ring-brand-500/10'
                      : otp[i]
                        ? 'border-brand-200 bg-brand-50'
                        : 'border-brand-100 bg-brand-50/50'
                }`}
              >
                {otp[i] ?? ''}
              </span>
            )
          })}
        </div>
      </div>

      {error && <p role="alert" className="text-center text-sm text-red-500">{error}</p>}

      <PrimaryButton loading={loading} disabled={otp.length < OTP_LENGTH}>
        {t('auth.otp.confirm')}
      </PrimaryButton>

      <p className="text-center text-sm text-slate-500">
        {seconds > 0 ? (
          <>{t('auth.otp.resendIn', { n: seconds })}</>
        ) : (
          <button
            type="button"
            onClick={handleResend}
            disabled={resending}
            className="font-semibold text-brand-600 disabled:opacity-50"
          >
            {t('auth.otp.resend')}
          </button>
        )}
      </p>
    </form>
  )
}
