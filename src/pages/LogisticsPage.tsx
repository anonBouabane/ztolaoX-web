import { Package, Plane, Search } from 'lucide-react'
import { useComingSoon } from '@/components/common/ComingSoonProvider'
import { ModeCard } from '@/components/portal/ModeCard'
import { PortalHead } from '@/components/portal/PortalHead'
import { TabScreen } from '@/components/portal/TabScreen'
import { useI18n } from '@/i18n'

export function LogisticsPage() {
  const { t } = useI18n()
  const showComingSoon = useComingSoon()

  return (
    <TabScreen>
      <PortalHead kicker="ZTO LOGISTICS" title={t('tr.title')} lead={t('tr.lead')} />
      <main className="mx-auto w-full max-w-(--content-max-width) px-4 md:px-8 pt-4.5 pb-7.5">
        <div className="mx-px mt-1 mb-3 flex items-end justify-between">
          <h2 className="text-lg font-bold">{t('svc.choose')}</h2>
          <small className="text-[9px] font-bold text-slate-500">DELIVERY</small>
        </div>
        <section className="grid grid-cols-2 gap-3">
          <ModeCard icon={Plane} title={t('tr.intl')} subtitle={t('tr.intlSub')} onClick={() => showComingSoon(t('tr.intl'))} />
          <ModeCard icon={Package} tone="indigo" title={t('tr.dom')} subtitle={t('tr.domSub')} onClick={() => showComingSoon(t('tr.dom'))} />
        </section>
        <section className="mt-4 rounded-[18px] bg-linear-to-br from-[#0a2d59] to-[#075da7] p-4 text-white shadow-[0_15px_34px_rgba(7,29,58,0.16)]">
          <h3 className="mb-1 text-base font-bold">{t('tr.trackTitle')}</h3>
          <p className="text-[11px] text-white/66">{t('tr.trackDesc')}</p>
          <div className="mt-3.5 grid grid-cols-[1fr_42px] gap-2">
            <button
              type="button"
              onClick={() => showComingSoon(t('tr.trackTitle'))}
              className="flex min-h-11 items-center rounded-[11px] bg-white px-3 text-left text-xs text-slate-400"
            >
              {t('tr.trackPlaceholder')}
            </button>
            <button
              type="button"
              onClick={() => showComingSoon(t('tr.trackTitle'))}
              aria-label={t('tr.trackTitle')}
              className="flex items-center justify-center rounded-[11px] bg-[#10addf] text-white"
            >
              <Search className="size-4.5" />
            </button>
          </div>
        </section>
      </main>
    </TabScreen>
  )
}
