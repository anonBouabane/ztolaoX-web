import { Settings } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import { PageHeader } from '@/components/common/PageHeader'
import { Screen } from '@/components/layout/Screen'
import { MenuGroup } from '@/components/profile/MenuGroup'
import { ProfileCard } from '@/components/profile/ProfileCard'
import { APP_INFO } from '@/constants/app'
import { PROFILE_ACTIONS, PROFILE_MENU_GROUPS } from '@/constants/profile'
import { ROUTES } from '@/constants/routes'
import { LanguageDialog } from '@/components/profile/LanguageDialog'
import { CONTACT_ITEM_KEYS } from '@/constants/links'
import { useAppStatus } from '@/hooks/useAppStatus'
import { useRemoteList } from '@/hooks/useRemoteList'
import { contentService } from '@/services/content.service'
import { useNotificationSetting } from '@/hooks/useNotificationSetting'
import { LANGUAGES, useI18n } from '@/i18n'
import { authService } from '@/services/auth.service'
import { tokenStorage } from '@/utils/token-storage'
import type { UserProfile } from '@/types/domain'

export function ProfilePage() {
  const navigate = useNavigate()
  const { t, language } = useI18n()
  const [languageOpen, setLanguageOpen] = useState(false)
  const notification = useNotificationSetting()
  const appStatus = useAppStatus()
  const contacts = useRemoteList(contentService.getContacts, 'contacts')
  const [cachedProfile] = useState(() => (tokenStorage.get() ? authService.getCachedProfile() : undefined))
  const [profile, setProfile] = useState<UserProfile | null>(() =>
    tokenStorage.get() ? (cachedProfile ?? authService.getStoredProfile()) : null,
  )

  // with a cached profile there is nothing to wait for: it refreshes quietly in the background
  const [profileLoading, setProfileLoading] = useState(() => tokenStorage.get() !== null && !cachedProfile)

  useEffect(() => {
    if (!tokenStorage.get()) return
    let active = true
    authService
      .getProfile()
      .then((p) => active && setProfile((prev) => (JSON.stringify(prev) === JSON.stringify(p) ? prev : p)))
      .catch(() => undefined)
      .finally(() => active && setProfileLoading(false))
    return () => {
      active = false
    }
  }, [])

  const handleSelect = async (key: string) => {
    if (key === PROFILE_ACTIONS.LANGUAGE) return setLanguageOpen(true)
    if (key === PROFILE_ACTIONS.LOGOUT) {
      await authService.logout().catch(() => undefined)
      tokenStorage.clear()
      setProfile(null)
    }
  }

  const isLoggedIn = profile !== null
  const isContactKey = (key: string) => (CONTACT_ITEM_KEYS as readonly string[]).includes(key)
  const contactUrl = (key: string) => contacts.items.find((c) => c.name === key)?.url
  const languageLabel = LANGUAGES.find((l) => l.code === language)?.label
  const groups = PROFILE_MENU_GROUPS.filter((group) => !group.requiresAuth || isLoggedIn).map((group) => ({
    ...group,
    items: group.items
      .filter((item) => !item.requiresAuth || isLoggedIn)
      // contact rows only show when the API has a link for them
      .filter((item) => !isContactKey(item.key) || contactUrl(item.key))
      .map((item) => {
        if (item.key === PROFILE_ACTIONS.LANGUAGE) return { ...item, value: languageLabel }
        if (item.key === PROFILE_ACTIONS.NOTIFICATIONS) {
          return {
            ...item,
            descriptionKey: notification.blocked
              ? ('profile.notifications.blocked' as const)
              : ('profile.notifications.desc' as const),
            toggle: { checked: notification.enabled, onChange: notification.setEnabled },
          }
        }
        if (isContactKey(item.key)) return { ...item, href: contactUrl(item.key) }
        return item
      }),
  })).filter((group) => group.items.length > 0)

  const header = (
    <PageHeader
      title={t('profile.title')}
      showBack={false}
      action={
        <button
          type="button"
          onClick={() => setLanguageOpen(true)}
          aria-label={t('profile.settings')}
          className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/90 text-brand-900 shadow-card active:scale-95 md:size-12"
        >
          <Settings className="size-5 md:size-6" />
        </button>
      }
    />
  )

  return (
    <Screen header={header}>
      <div className="flex flex-col gap-5 md:gap-6">
        <ProfileCard
          profile={profile}
          loading={profileLoading}
          onLogin={() => navigate(ROUTES.LOGIN)}
          onEdit={() => navigate(ROUTES.EDIT_PROFILE)}
        />

        <div className="grid gap-5 md:grid-cols-2 md:gap-6">
          {groups.map((group) => (
            <MenuGroup key={group.key} group={group} onSelect={handleSelect} />
          ))}
        </div>

        <p className="text-center text-xs text-slate-400 md:text-sm">
          {t('profile.version', { name: APP_INFO.NAME, version: appStatus?.version ?? APP_INFO.VERSION })}
        </p>
      </div>
      <LanguageDialog open={languageOpen} onClose={() => setLanguageOpen(false)} />
    </Screen>
  )
}
