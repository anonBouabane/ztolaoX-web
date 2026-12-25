import { CirclePlay, House, LayoutGrid, UserRound, Wallet, type LucideIcon } from 'lucide-react'
import { NavLink } from 'react-router'
import { useComingSoon } from '@/components/common/ComingSoonProvider'
import { useI18n, type TranslationKey } from '@/i18n'
import { ROUTES } from '@/constants/routes'

interface NavItem {
  labelKey: TranslationKey
  icon: LucideIcon
  path?: string
  comingSoonKey?: TranslationKey
  end?: boolean
}

const NAV_ITEMS: NavItem[] = [
  { labelKey: 'nav.home', path: ROUTES.HOME, icon: House, end: true },
  { labelKey: 'nav.services', path: ROUTES.SERVICES, icon: LayoutGrid },
  { labelKey: 'nav.live', icon: CirclePlay, comingSoonKey: 'coming.live' },
  { labelKey: 'nav.wallet', icon: Wallet, comingSoonKey: 'coming.wallet' },
  { labelKey: 'nav.profile', path: ROUTES.PROFILE, icon: UserRound, end: true },
]

const ITEM_CLASS = 'flex h-full min-w-0 flex-col items-center justify-center gap-1 text-[10px] font-bold leading-tight'

export function BottomNav() {
  const { t } = useI18n()
  const showComingSoon = useComingSoon()

  return (
    <nav
      aria-label={t('nav.mainAria')}
      className="relative z-10 shrink-0 bg-zblue pb-[max(env(safe-area-inset-bottom),var(--zto-safe-bottom,0px))] shadow-[0_-8px_24px_rgba(22,119,255,0.22)]"
    >
      <ul className="mx-auto grid h-19.5 max-w-xl auto-cols-fr grid-flow-col px-1.5">
        {NAV_ITEMS.map(({ labelKey, path, icon: Icon, comingSoonKey, end }) => (
          <li key={labelKey} className="min-w-0">
            {path ? (
              <NavLink
                to={path}
                end={end}
                className={({ isActive }) => `${ITEM_CLASS} ${isActive ? 'text-white' : 'text-white/70'}`}
              >
                <Icon className="size-5.5" />
                <span className="max-w-full truncate">{t(labelKey)}</span>
              </NavLink>
            ) : (
              <button
                type="button"
                onClick={() => showComingSoon(comingSoonKey ? t(comingSoonKey) : undefined)}
                className={`${ITEM_CLASS} w-full text-white/70`}
              >
                <Icon className="size-5.5" />
                <span className="max-w-full truncate">{t(labelKey)}</span>
              </button>
            )}
          </li>
        ))}
      </ul>
    </nav>
  )
}
