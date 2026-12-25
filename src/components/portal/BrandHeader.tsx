import { Bell } from 'lucide-react'
import { ASSETS } from '@/constants/assets'
import { APP_INFO } from '@/constants/app'
import { useI18n } from '@/i18n'

interface BrandHeaderProps {
  notificationCount?: number
  onNotificationClick?: () => void
}

export function BrandHeader({ notificationCount = 0, onNotificationClick }: BrandHeaderProps) {
  const { t } = useI18n()

  return (
    <header className="relative z-3 bg-zblue pt-[max(env(safe-area-inset-top),var(--zto-safe-top,0px))] shadow-[0_9px_24px_rgba(22,119,255,0.22)]">
      <div className="mx-auto flex min-h-20 w-full max-w-(--content-max-width) items-center justify-between px-4.5 py-3.5 md:px-8">
        <img src={ASSETS.LOGO_WHITE_SRC} alt={APP_INFO.NAME} className="h-14 w-auto object-contain object-left" />
        <button
          type="button"
          onClick={onNotificationClick}
          aria-label={t('home.notificationsAria')}
          className="relative flex size-10.5 items-center justify-center rounded-[13px] border border-white/45 text-white active:scale-95"
        >
          <Bell className="size-5.5" />
          {notificationCount > 0 ? (
            <span className="absolute -top-1.5 -right-1.5 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] leading-none font-bold text-white ring-2 ring-zblue">
              {notificationCount > 99 ? '99+' : notificationCount}
            </span>
          ) : (
            <span className="absolute top-1.5 right-1.5 size-2 rounded-full border-2 border-zblue bg-[#9be33f]" />
          )}
        </button>
      </div>
    </header>
  )
}
