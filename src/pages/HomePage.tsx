import { ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useComingSoon } from '@/components/common/ComingSoonProvider'
import { ImageModal } from '@/components/common/ImageModal'
import { HeroBanner } from '@/components/home/HeroBanner'
import { Skeleton } from '@/components/common/Skeleton'
import { BrandHeader } from '@/components/portal/BrandHeader'
import { TabScreen } from '@/components/portal/TabScreen'
import { APP_INFO } from '@/constants/app'
import { ASSETS } from '@/constants/assets'
import { DEEPLINK_IDS } from '@/constants/links'
import { ROUTES } from '@/constants/routes'
import { useI18n, type TranslationKey } from '@/i18n'
import { useRemoteList } from '@/hooks/useRemoteList'
import { useUnreadNotifications } from '@/hooks/useUnreadNotifications'
import { contentService } from '@/services/content.service'
import { handleLinkClick } from '@/utils/open-link'

const TRANSPORT_CARD_CLASS =
  'grid w-full grid-cols-[52px_1fr_auto] items-center gap-3 rounded-[17px] border border-line bg-white p-3.75 text-left shadow-[0_10px_28px_rgba(7,29,58,0.07)] active:scale-[0.99]'

const NEWS: { titleKey: TranslationKey; subKey: TranslationKey }[] = [
  { titleKey: 'home.news1Title', subKey: 'home.news1Sub' },
  { titleKey: 'home.news2Title', subKey: 'home.news2Sub' },
]

type Selected = { title: string; image?: string; description?: string } | null

export function HomePage() {
  const navigate = useNavigate()
  const { t } = useI18n()
  const showComingSoon = useComingSoon()
  const [selected, setSelected] = useState<Selected>(null)
  const unreadCount = useUnreadNotifications()
  const promotions = useRemoteList(contentService.getPromotions, 'promotions')
  const links = useRemoteList(contentService.getDeepLinks, 'deeplinks')
  const pddLink = links.items.find((link) => link.id === DEEPLINK_IDS.PINDUODUO)
  const ztoLink = links.items.find((link) => link.id === DEEPLINK_IDS.ZTO)

  const transportCardBody = (
    <>
      <span className="size-13 overflow-hidden rounded-[14px] border border-line bg-white">
        <img src={ztoLink?.iconUrl ?? ASSETS.LOGISTICS_ICON} alt={APP_INFO.NAME} className="size-full object-cover" />
      </span>
      <span>
        <strong className="block text-[15px] leading-snug">{t('home.transportTitle')}</strong>
        <small className="mt-0.5 block text-xs text-slate-500">{t('home.transportSub')}</small>
      </span>
      <span className="flex size-10 items-center justify-center rounded-xl bg-zblue text-white">
        <ArrowRight className="size-4.5" />
      </span>
    </>
  )

  return (
    <>
      <BrandHeader notificationCount={unreadCount} onNotificationClick={() => navigate(ROUTES.NOTIFICATIONS)} />
      <TabScreen>
        <div className="mx-auto w-full max-w-(--content-max-width) px-4 md:px-8 pt-3.5 pb-7">
          <HeroBanner imageUrl={pddLink?.iconUrl} href={pddLink?.url} loading={links.loading} />

          <section className="mt-6">
            {ztoLink?.url ? (
              <a href={ztoLink.url} onClick={handleLinkClick} className={TRANSPORT_CARD_CLASS}>
                {transportCardBody}
              </a>
            ) : (
              <button type="button" onClick={() => navigate(ROUTES.TRANSPORT)} className={TRANSPORT_CARD_CLASS}>
                {transportCardBody}
              </button>
            )}
          </section>

          <section className="mt-6">
            <div className="mx-0.5 mb-3 flex items-end justify-between">
              <h2 className="text-xl font-bold">{t('home.latestPromo')}</h2>
              <button type="button" onClick={() => showComingSoon(t('home.latestPromo'))} className="text-[13px] font-bold text-zblue">
                {t('home.viewAll')}
              </button>
            </div>
            <div className="no-scrollbar grid auto-cols-[78%] md:auto-cols-[40%] grid-flow-col snap-x snap-mandatory gap-3 overflow-x-auto px-0.5 pb-2.5">
              {promotions.loading &&
                [0, 1].map((i) => <Skeleton key={i} className="aspect-4/5 rounded-[18px]" />)}
              {!promotions.loading &&
                promotions.items.length === 0 &&
                ([1, 2, 3] as const).map((n) => (
                  <div
                    key={n}
                    className="relative flex aspect-4/5 snap-start flex-col justify-end overflow-hidden rounded-[18px] bg-linear-to-br from-brand-600 to-brand-900 p-4 text-white shadow-[0_18px_45px_rgba(7,29,58,0.11)]"
                  >
                    <span className="absolute -right-6 -bottom-8 size-32 rounded-full bg-white/10" />
                    <span className="relative text-base font-bold">{t(`home.promo${n}.title`)}</span>
                    <span className="relative text-xs text-white/80">{t(`home.promo${n}.desc`)}</span>
                  </div>
                ))}
              {promotions.items.map((promo) => (
                <button
                  key={promo.id}
                  type="button"
                  onClick={() => setSelected({ title: promo.title ?? t('home.latestPromo'), image: promo.imageUrl, description: promo.description })}
                  className="aspect-4/5 snap-start overflow-hidden rounded-[18px] border border-line bg-white shadow-[0_18px_45px_rgba(7,29,58,0.11)]"
                >
                  <img src={promo.imageUrl} alt={promo.title ?? t('home.latestPromo')} className="size-full object-cover" />
                </button>
              ))}
            </div>
          </section>

          <section className="mt-6">
            <h2 className="mx-0.5 mb-3 text-xl font-bold">{t('home.newsTitle')}</h2>
            <div className="border-t border-line">
              {NEWS.map(({ titleKey, subKey }, index) => (
                <button
                  key={titleKey}
                  type="button"
                  onClick={() => setSelected({ title: t(titleKey) })}
                  className="grid w-full grid-cols-[44px_1fr_auto] items-center gap-3 border-b border-line px-0.5 py-3.75 text-left"
                >
                  <span className="text-xs text-slate-500 tabular-nums">{String(index + 1).padStart(2, '0')}</span>
                  <span>
                    <strong className="block text-sm">{t(titleKey)}</strong>
                    <small className="mt-1 block text-xs text-slate-500">{t(subKey)}</small>
                  </span>
                  <ArrowRight className="size-4.5 text-zblue" />
                </button>
              ))}
            </div>
          </section>
        </div>
      </TabScreen>

      {selected && (
        <ImageModal
          title={selected.title}
          image={selected.image}
          description={selected.image ? selected.description : t('home.newsDetail')}
          confirmLabel={selected.image ? undefined : t('home.newsView')}
          closeLabel={t('common.close')}
          onConfirm={() => {
            setSelected(null)
            showComingSoon(selected.title)
          }}
          onClose={() => setSelected(null)}
        />
      )}
    </>
  )
}
