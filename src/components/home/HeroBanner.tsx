import { ArrowUpRight, Loader2 } from 'lucide-react'
import { RemoteImage } from '@/components/common/RemoteImage'
import { Skeleton } from '@/components/common/Skeleton'
import { useComingSoon } from '@/components/common/ComingSoonProvider'
import { useI18n } from '@/i18n'
import { useExternalLink } from '@/hooks/useExternalLink'

interface HeroBannerProps {
  imageUrl?: string
  href?: string | null
  loading: boolean
}

const CTA_CLASS =
  'flex min-h-14.5 w-full items-center justify-center gap-3 rounded-[14px] bg-linear-to-br from-[#ef3945] to-[#c81524] px-5 text-[17px] font-semibold text-white shadow-[0_12px_30px_rgba(200,21,36,0.38)] active:scale-[0.985]'

export function HeroBanner({ imageUrl, href, loading }: HeroBannerProps) {
  const { t } = useI18n()
  const showComingSoon = useComingSoon()
  const { opening, onClick, open } = useExternalLink()

  return (
    <article
      onClick={() => (href ? open(href) : showComingSoon('Pinduoduo'))}
      className="cursor-pointer relative aspect-3/4 max-h-[75svh] w-full overflow-hidden rounded-3xl bg-linear-to-br from-navy via-[#075da7] to-cyan-z shadow-[0_24px_52px_rgba(6,36,75,0.27)]">
      {loading && <Skeleton className="absolute inset-0" />}
      <RemoteImage src={imageUrl} alt="Pinduoduo" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-b from-transparent to-[rgba(5,22,51,0.58)]" />
      <div className="absolute inset-x-6 bottom-6 z-3">
        {href ? (
          <a
            href={href}
            onClick={(e) => {
              e.stopPropagation()
              onClick(e)
            }}
            aria-label={t('home.heroAria')}
            aria-busy={opening}
            className={`${CTA_CLASS} ${opening ? 'pointer-events-none opacity-80' : ''}`}
          >
            {t('home.heroCta')}
            {opening ? <Loader2 className="size-5.5 animate-spin" /> : <ArrowUpRight className="size-5.5" />}
          </a>
        ) : (
          <button type="button" onClick={(e) => { e.stopPropagation(); showComingSoon('Pinduoduo') }} className={CTA_CLASS}>
            {t('home.heroCta')}
            <ArrowUpRight className="size-5.5" />
          </button>
        )}
      </div>
    </article>
  )
}
