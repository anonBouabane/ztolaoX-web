import { Camera, UserRound } from 'lucide-react'
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { PrimaryButton } from '@/components/auth/PrimaryButton'
import { useI18n, type TranslationKey } from '@/i18n'
import type { ProfileFormValues } from '@/types/domain'

const MAX_AVATAR_BYTES = 5 * 1024 * 1024

// Village / district / province are not stored by the API yet: flip to true once it is.
const SHOW_ADDRESS_FIELDS = false

const ALL_FIELDS = [
  { name: 'firstName', labelKey: 'form.firstName', autoComplete: 'given-name' },
  { name: 'lastName', labelKey: 'form.lastName', autoComplete: 'family-name' },
  { name: 'village', labelKey: 'form.village', autoComplete: 'off' },
  { name: 'district', labelKey: 'form.district', autoComplete: 'off' },
  { name: 'province', labelKey: 'form.province', autoComplete: 'off' },
] as const satisfies readonly { name: string; labelKey: TranslationKey; autoComplete: string }[]

const FIELDS = SHOW_ADDRESS_FIELDS ? ALL_FIELDS : ALL_FIELDS.slice(0, 2)

type FieldName = (typeof ALL_FIELDS)[number]['name']
type FieldValues = Record<FieldName, string>

const EMPTY: FieldValues = { firstName: '', lastName: '', village: '', district: '', province: '' }

interface ProfileFormProps {
  initialValues?: Partial<FieldValues>
  initialAvatarUrl?: string
  /** when set, a secondary "skip" button is shown */
  onSkip?: () => void
  onSubmit: (values: ProfileFormValues) => Promise<void>
}

export function ProfileForm({ initialValues, initialAvatarUrl, onSkip, onSubmit }: ProfileFormProps) {
  const { t } = useI18n()
  const fileRef = useRef<HTMLInputElement>(null)
  const [initial] = useState<FieldValues>({ ...EMPTY, ...initialValues })
  const [values, setValues] = useState<FieldValues>(initial)
  const [avatar, setAvatar] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!avatar) return setPreview(null)
    const url = URL.createObjectURL(avatar)
    setPreview(url)
    return () => URL.revokeObjectURL(url)
  }, [avatar])

  const handleFile = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    if (!file.type.startsWith('image/') || file.size > MAX_AVATAR_BYTES) {
      setError(t('form.imageError'))
      return
    }
    setError(null)
    setAvatar(file)
  }

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    if (loading) return
    setLoading(true)
    setError(null)
    try {
      await onSubmit({ ...values, avatar })
    } catch {
      setError(t('form.saveFail'))
      setLoading(false)
    }
  }

  const changed = avatar !== null || FIELDS.some(({ name }) => values[name] !== initial[name])
  const hasData = avatar !== null || Object.values(values).some((v) => v.trim())
  const shownAvatar = preview ?? initialAvatarUrl

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="flex justify-center">
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          aria-label={t('form.avatarAria')}
          className="relative size-24 rounded-full active:scale-95"
        >
          <span className="flex size-full items-center justify-center overflow-hidden rounded-full bg-brand-100 text-brand-600 ring-4 ring-brand-50">
            {shownAvatar ? (
              <img src={shownAvatar} alt="" className="size-full object-cover" />
            ) : (
              <UserRound className="size-11" />
            )}
          </span>
          <span className="absolute right-0 bottom-0 flex size-8 items-center justify-center rounded-full bg-brand-500 text-white shadow-card ring-2 ring-white">
            <Camera className="size-4" />
          </span>
        </button>
        <input ref={fileRef} type="file" accept="image/*" hidden onChange={handleFile} />
      </div>

      <div className="grid grid-cols-2 gap-3">
        {FIELDS.map(({ name, labelKey, autoComplete }) => (
          <label key={name} className={`flex flex-col gap-1.5 ${name === 'province' ? 'col-span-2' : ''}`}>
            <span className="text-sm font-semibold text-brand-900">{t(labelKey)}</span>
            <input
              type="text"
              name={name}
              autoComplete={autoComplete}
              value={values[name]}
              onChange={(e) => setValues((prev) => ({ ...prev, [name]: e.target.value }))}
              className="h-12 rounded-2xl border border-brand-100 bg-brand-50/50 px-4 text-base text-brand-900 outline-none transition focus:border-brand-500 focus:bg-white focus:ring-4 focus:ring-brand-500/10"
            />
          </label>
        ))}
      </div>

      {error && <p role="alert" className="text-sm text-red-500">{error}</p>}

      <PrimaryButton loading={loading} disabled={onSkip ? !hasData : !changed}>
        {t('form.save')}
      </PrimaryButton>
      {onSkip && (
        <button
          type="button"
          onClick={onSkip}
          disabled={loading}
          className="h-11 rounded-full text-base font-semibold text-brand-600 active:scale-[0.98] disabled:opacity-50"
        >
          {t('form.skip')}
        </button>
      )}
    </form>
  )
}
