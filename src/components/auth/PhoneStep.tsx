import { useState, type FormEvent } from 'react'
import { useI18n } from '@/i18n'
import { PrimaryButton } from '@/components/auth/PrimaryButton'

const MIN_DIGITS = 8
const MAX_DIGITS = 10

interface PhoneStepProps {
  initialPhone: string
  loading: boolean
  error: string | null
  onSubmit: (phone: string) => void
}

export function PhoneStep({ initialPhone, loading, error, onSubmit }: PhoneStepProps) {
  const { t } = useI18n()
  const [digits, setDigits] = useState(initialPhone)
  const valid = digits.length >= MIN_DIGITS

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (valid && !loading) onSubmit(digits)
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <label htmlFor="phone" className="text-sm font-semibold text-brand-900">
        {t('auth.phone')}
      </label>
      <div className="flex h-14 items-center gap-3 rounded-2xl border border-brand-100 bg-brand-50/50 px-4 transition focus-within:border-brand-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-brand-500/10">
        <span className="shrink-0 border-r border-brand-100 pr-3 text-base font-bold text-brand-900">
          🇱🇦 +856
        </span>
        <input
          id="phone"
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          autoFocus
          placeholder="20 5555 5555"
          value={digits}
          onChange={(e) => setDigits(e.target.value.replace(/\D/g, '').replace(/^0+/, '').slice(0, MAX_DIGITS))}
          className="min-w-0 flex-1 bg-transparent text-lg font-semibold tracking-wide text-brand-900 outline-none placeholder:font-normal placeholder:text-slate-300"
        />
      </div>

      {error && <p role="alert" className="text-sm text-red-500">{error}</p>}

      <PrimaryButton loading={loading} disabled={!valid}>
        {t('auth.getOtp')}
      </PrimaryButton>

      <p className="text-center text-xs text-slate-500">
        {t('auth.otpNote')}
      </p>
    </form>
  )
}
