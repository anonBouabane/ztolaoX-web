import { ASSETS } from '@/constants/assets'
import { APP_INFO } from '@/constants/app'

interface PortalHeadProps {
  kicker: string
  title: string
  lead: string
}

export function PortalHead({ kicker, title, lead }: PortalHeadProps) {
  return (
    <header className="relative overflow-hidden bg-linear-to-br from-navy via-[#075da7] to-cyan-z pt-[max(env(safe-area-inset-top),var(--zto-safe-top,0px))] text-white">
      <div className="pointer-events-none absolute -top-26 -right-28 size-55 rounded-full border-38 border-white/5" />
      <div className="relative mx-auto w-full max-w-(--content-max-width) px-4.5 pt-6 pb-6.5 md:px-8">
        <img src={ASSETS.LOGO_WHITE_SRC} alt={APP_INFO.NAME} className="h-14 w-auto object-contain object-left" />
        <span className="mt-5 inline-flex rounded-full border border-white/17 bg-white/8 px-2.5 py-1.5 text-[10px] font-extrabold text-[#b9edff]">
          {kicker}
        </span>
        <h1 className="mt-3 mb-1.5 text-[27px] leading-tight font-bold">{title}</h1>
        <p className="max-w-80 text-xs leading-relaxed text-white/70">{lead}</p>
      </div>
    </header>
  )
}
