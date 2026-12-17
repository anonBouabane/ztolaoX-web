import { ArrowRight, type LucideIcon } from 'lucide-react'

interface ModeCardProps {
  icon: LucideIcon
  title: string
  subtitle: string
  onClick: () => void
  tone?: 'sky' | 'indigo'
}

export function ModeCard({ icon: Icon, title, subtitle, onClick, tone = 'sky' }: ModeCardProps) {
  const toneClass = tone === 'sky' ? 'bg-[#eaf6fb] text-[#0876bd]' : 'bg-[#edf1fb] text-[#245fb6]'

  return (
    <button
      type="button"
      onClick={onClick}
      className="relative min-h-37 overflow-hidden rounded-[18px] border border-line bg-white p-4 text-left shadow-[0_10px_25px_rgba(7,29,58,0.07)] active:scale-[0.985]"
    >
      <span className={`flex size-11 items-center justify-center rounded-[13px] ${toneClass}`}>
        <Icon className="size-5" />
      </span>
      <strong className="mt-3.5 block text-[13px] leading-snug">{title}</strong>
      <small className="mt-1 block pr-5 text-[10px] leading-snug text-slate-500">{subtitle}</small>
      <ArrowRight className="absolute right-3.5 bottom-3 size-4.5 text-zblue" />
    </button>
  )
}
