import { Bell, Languages, LogOut, ShieldCheck, UserRoundPen } from 'lucide-react'
import { FacebookIcon, WhatsAppIcon } from '@/components/icons/BrandIcons'
import { PRIVACY_POLICY_URL } from '@/constants/links'
import { ROUTES } from '@/constants/routes'
import type { ProfileMenuGroup } from '@/types/profile'

export const PROFILE_ACTIONS = {
  EDIT_PROFILE: 'edit-profile',
  LOGOUT: 'logout',
  LANGUAGE: 'language',
  PRIVACY: 'privacy',
  NOTIFICATIONS: 'notifications',
} as const

export const PROFILE_MENU_GROUPS: ProfileMenuGroup[] = [
  {
    key: 'general',
    titleKey: 'profile.group.general',
    items: [
      {
        key: PROFILE_ACTIONS.EDIT_PROFILE,
        labelKey: 'profile.edit.label',
        descriptionKey: 'profile.edit.desc',
        icon: UserRoundPen,
        path: ROUTES.EDIT_PROFILE,
        requiresAuth: true,
      },
      {
        key: PROFILE_ACTIONS.PRIVACY,
        labelKey: 'profile.privacy.label',
        descriptionKey: 'profile.privacy.desc',
        icon: ShieldCheck,
        href: PRIVACY_POLICY_URL,
        inApp: true,
      },
    ],
  },
  {
    key: 'settings',
    titleKey: 'profile.group.settings',
    items: [
      { key: PROFILE_ACTIONS.LANGUAGE, labelKey: 'profile.language.label', icon: Languages },
      { key: PROFILE_ACTIONS.NOTIFICATIONS, labelKey: 'profile.notifications.label', icon: Bell },
    ],
  },
  {
    key: 'contact',
    titleKey: 'profile.group.contact',
    items: [
      {
        key: 'whatsapp',
        label: 'WhatsApp',
        descriptionKey: 'profile.whatsapp.desc',
        icon: WhatsAppIcon,
        tone: 'whatsapp',
        // href comes from the contact API (see ProfilePage)
        external: true,
      },
      {
        key: 'facebook',
        label: 'Facebook',
        descriptionKey: 'profile.facebook.desc',
        icon: FacebookIcon,
        tone: 'facebook',
        // href comes from the contact API (see ProfilePage)
        external: true,
      },
    ],
  },
  {
    key: 'account',
    titleKey: 'profile.group.account',
    requiresAuth: true,
    items: [
      {
        key: PROFILE_ACTIONS.LOGOUT,
        labelKey: 'profile.logout.label',
        descriptionKey: 'profile.logout.desc',
        icon: LogOut,
        tone: 'danger',
      },
    ],
  },
]
