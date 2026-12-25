import { ArrowRight, ArrowUpRight } from 'lucide-react' // + ShoppingBag when the shop card is re-enabled
// import { useNavigate } from 'react-router' // needed again when the cards navigate
import { useComingSoon } from '@/components/common/ComingSoonProvider'
import { PortalHead } from '@/components/portal/PortalHead'
import { TabScreen } from '@/components/portal/TabScreen'
// import { ROUTES } from '@/constants/routes'
import { useI18n, type TranslationKey } from '@/i18n'

interface HubCardProps {
  icon: typeof ArrowUpRight
  title: string
  desc: string
  pills: string[]
  className: string
  onClick: () => void
}

function HubCard({ icon: Icon, title, desc, pills, className, onClick }: HubCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative min-h-44 overflow-hidden rounded-[20px] p-5 text-left text-white shadow-[0_15px_34px_rgba(7,29,58,0.16)] active:scale-[0.99] ${className}`}
    >
      <span className="flex size-11 items-center justify-center rounded-[13px] bg-white/13">
        <Icon className="size-5" />
      </span>
      <strong className="mt-4 block text-[19px]">{title}</strong>
      <p className="mt-1.5 mr-11 text-[11px] leading-relaxed text-white/70">{desc}</p>
      <span className="mt-3 flex gap-1.5">
        {pills.map((pill) => (
          <span key={pill} className="rounded-full border border-white/18 bg-white/8 px-2 py-1 text-[9px]">
            {pill}
          </span>
        ))}
      </span>
      <span className="absolute right-4.5 bottom-4 flex size-9 items-center justify-center rounded-[11px] border border-white/25">
        <ArrowRight className="size-4.5" />
      </span>
    </button>
  )
}

export function ServicesPage() {
  // const navigate = useNavigate()
  const showComingSoon = useComingSoon()
  const { t } = useI18n()
  const pill = (key: TranslationKey) => t(key)

  return (
    <TabScreen>
      <PortalHead kicker="ALL SERVICES" title={t('svc.title')} lead={t('svc.lead')} />
      <main className="mx-auto w-full max-w-(--content-max-width) px-4 md:px-8 pt-4.5 pb-7.5">
        <div className="mx-px mt-1 mb-3 flex items-end justify-between">
          <h2 className="text-lg font-bold">{t('svc.choose')}</h2>
          <small className="text-[9px] font-bold text-slate-500">SERVICE HUB</small>
        </div>
        <section className="grid gap-3">
          <HubCard
            icon={ArrowUpRight}
            title={t('svc.transport')}
            desc={t('svc.transportDesc')}
            pills={[pill('svc.pillIntl'), pill('svc.pillDomestic')]}
            className="bg-linear-to-br from-navy to-[#075da7]"
            onClick={() => showComingSoon(t('svc.transport'))}
          />
          {/* <HubCard
            icon={ShoppingBag}
            title={t('svc.shop')}
            desc={t('svc.shopDesc')}
            pills={['Pinduoduo', pill('svc.pillLao')]}
            className="bg-linear-to-br from-[#b51521] to-[#eb3945]"
            onClick={() => navigate(ROUTES.SHOP)}
          /> */}
        </section>
      </main>
    </TabScreen>
  )
}
