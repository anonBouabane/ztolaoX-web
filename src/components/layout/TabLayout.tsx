import { MessageCircleMore } from 'lucide-react'
import { Outlet } from 'react-router'
import { useComingSoon } from '@/components/common/ComingSoonProvider'
import { BottomNav } from '@/components/layout/BottomNav'
import { useI18n } from '@/i18n'

export function TabLayout() {
  const { t } = useI18n()
  const showComingSoon = useComingSoon()

  return (
    <>
      <div className="flex min-h-0 flex-1 flex-col">
        <Outlet />
      </div>
      <button
        type="button"
        onClick={() => showComingSoon(t('coming.chat'))}
        aria-label={t('nav.chatAria')}
        className="absolute right-4 bottom-[calc(6.5rem+max(env(safe-area-inset-bottom),var(--zto-safe-bottom,0px)))] z-20 flex size-12.5 items-center justify-center rounded-2xl border border-[rgba(11,79,151,0.12)] bg-white text-zblue shadow-[0_13px_28px_rgba(8,62,136,0.25)] active:scale-95"
      >
        <MessageCircleMore className="size-6" />
        <span className="absolute top-0.5 right-0.5 size-2 rounded-full border-2 border-white bg-[#9be33f]" />
      </button>
      <BottomNav />
    </>
  )
}
