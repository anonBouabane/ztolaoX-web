import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { STORAGE_KEYS } from '@/constants/storage'
import { en } from '@/i18n/locales/en'
import { lo, type TranslationKey } from '@/i18n/locales/lo'

export type Language = 'lo' | 'en'

export const LANGUAGES: { code: Language; label: string }[] = [
  { code: 'lo', label: 'ລາວ' },
  { code: 'en', label: 'English' },
]

const DICTIONARIES: Record<Language, Record<TranslationKey, string>> = { lo, en }

type Params = Record<string, string | number>

interface I18nValue {
  language: Language
  setLanguage: (language: Language) => void
  t: (key: TranslationKey, params?: Params) => string
}

const I18nContext = createContext<I18nValue | null>(null)

function readStoredLanguage(): Language {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.LANGUAGE)
    if (stored === 'lo' || stored === 'en') return stored
  } catch {
    /* storage unavailable */
  }
  return 'lo'
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(readStoredLanguage)

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  const setLanguage = useCallback((next: Language) => {
    setLanguageState(next)
    try {
      localStorage.setItem(STORAGE_KEYS.LANGUAGE, next)
    } catch {
      /* storage unavailable */
    }
  }, [])

  const value = useMemo<I18nValue>(() => {
    const dictionary = DICTIONARIES[language]
    return {
      language,
      setLanguage,
      t: (key, params) =>
        params
          ? dictionary[key].replace(/\{(\w+)\}/g, (_, name: string) => String(params[name] ?? ''))
          : dictionary[key],
    }
  }, [language, setLanguage])

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n(): I18nValue {
  const value = useContext(I18nContext)
  if (!value) throw new Error('useI18n must be used inside I18nProvider')
  return value
}

export type { TranslationKey }
