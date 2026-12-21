import type { ComponentType } from 'react'
import type { TranslationKey } from '@/i18n/locales/lo'

export type ProfileMenuTone = 'default' | 'danger' | 'whatsapp' | 'facebook'

export interface ProfileMenuItem {
  key: string
  /** translated label; brand names use the plain `label` instead */
  labelKey?: TranslationKey
  label?: string
  descriptionKey?: TranslationKey
  icon: ComponentType<{ className?: string }>
  tone?: ProfileMenuTone
  value?: string
  requiresAuth?: boolean
  /** renders an on/off switch instead of a chevron */
  toggle?: { checked: boolean; onChange: (checked: boolean) => void }
  path?: string
  href?: string
  /** open `href` inside the app (same as the ZTO web card) instead of a new tab */
  inApp?: boolean
  /** hand `href` to the phone (Facebook app, browser...) instead of opening it in the WebView */
  external?: boolean
}

export interface ProfileMenuGroup {
  key: string
  titleKey: TranslationKey
  items: ProfileMenuItem[]
  requiresAuth?: boolean
}
