import { Globe, Loader2, Store } from 'lucide-react'
import { useComingSoon } from '@/components/common/ComingSoonProvider'
import { ModeCard } from '@/components/portal/ModeCard'
import { PortalHead } from '@/components/portal/PortalHead'
import { TabScreen } from '@/components/portal/TabScreen'
import { RemoteImage } from '@/components/common/RemoteImage'
import { Skeleton } from '@/components/common/Skeleton'
import { DEEPLINK_IDS } from '@/constants/links'
import { useRemoteList } from '@/hooks/useRemoteList'
import { contentService } from '@/services/content.service'
import { useI18n } from '@/i18n'
import { useExternalLink } from '@/hooks/useExternalLink'

const CTA_CLASS = 'flex min-h-11 w-full items-center justify-center gap-1.5 rounded-[11px] bg-[#e52734] text-sm font-bold text-white'

export function ShoppingPage() {
  const { t } = useI18n()
  const showComingSoon = useComingSoon()
  const { opening, onClick: onExternalClick, open } = useExternalLink()
  const links = useRemoteList(contentService.getDeepLinks, 'deeplinks')
  const pddLink = links.items.find((link) => link.id === DEEPLINK_IDS.PINDUODUO)

  return (
    <TabScreen>
      <PortalHead kicker="ONLINE SHOPPING" title={t('shop.title')} lead={t('shop.lead')} />
      <main className="mx-auto w-full max-w-(--content-max-width) px-4 md:px-8 pt-4.5 pb-7.5">
        <section
          onClick={() => (pddLink?.url ? open(pddLink.url) : showComingSoon('Pinduoduo'))}
          className="relative cursor-pointer aspect-3/4 max-h-[75svh] w-full overflow-hidden rounded-[21px] bg-linear-to-br from-navy via-[#075da7] to-cyan-z shadow-[0_18px_40px_rgba(7,29,58,0.17)]">
          {links.loading && <Skeleton className="absolute inset-0" />}
          <RemoteImage src={pddLink?.iconUrl} alt="Pinduoduo" />
          <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-transparent from-62% to-[rgba(5,22,51,0.58)]" />
          <div className="absolute inset-x-4.5 bottom-4.5 text-white">
            {pddLink?.url ? (
              <a
                href={pddLink.url}
                onClick={(e) => {
                  e.stopPropagation()
                  onExternalClick(e)
                }}
                aria-busy={opening}
                className={`${CTA_CLASS} ${opening ? 'pointer-events-none opacity-80' : ''}`}
              >
                {t('shop.cta')} {opening ? <Loader2 className="size-4 animate-spin" /> : '↗'}
              </a>
            ) : (
              <button type="button" onClick={() => showComingSoon('Pinduoduo')} className={CTA_CLASS}>
                {t('shop.cta')} ↗
              </button>
            )}
          </div>
        </section>
        <div className="mx-px mt-5.5 mb-3 flex items-end justify-between">
          <h2 className="text-lg font-bold">{t('shop.types')}</h2>
          <small className="text-[9px] font-bold text-slate-500">MARKETPLACE</small>
        </div>
        <section className="grid grid-cols-2 gap-3">
          <ModeCard icon={Globe} title={t('shop.foreign')} subtitle={t('shop.foreignSub')} onClick={() => showComingSoon(t('shop.foreign'))} />
          <ModeCard icon={Store} tone="indigo" title={t('shop.local')} subtitle={t('shop.localSub')} onClick={() => showComingSoon(t('shop.local'))} />
        </section>
      </main>
    </TabScreen>
  )
}
