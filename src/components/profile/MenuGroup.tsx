import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router'
import { useI18n } from '@/i18n'
import type { ProfileMenuGroup, ProfileMenuItem, ProfileMenuTone } from '@/types/profile'
import { handleExternalClick, handleLinkClick } from '@/utils/open-link'

interface MenuGroupProps {
  group: ProfileMenuGroup
  onSelect?: (key: string) => void
}

const rowClassName =
  'flex w-full items-center gap-3 px-4 py-3.5 text-left active:bg-brand-50 md:gap-4 md:px-5 md:py-4'

const ICON_TONE_CLASSES: Record<ProfileMenuTone, string> = {
  default: 'bg-brand-50 text-brand-500',
  danger: 'bg-red-50 text-red-500',
  whatsapp: 'bg-[#25d366]/10 text-[#1faa52]',
  facebook: 'bg-[#1877f2]/10 text-[#1877f2]',
}

function Switch({ checked }: { checked: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`relative h-7 w-12 shrink-0 rounded-full transition-colors duration-200 ${
        checked ? 'bg-brand-500' : 'bg-slate-300'
      }`}
    >
      <span
        className={`absolute top-0.5 left-0.5 size-6 rounded-full bg-white shadow transition-transform duration-200 ${
          checked ? 'translate-x-5' : ''
        }`}
      />
    </span>
  )
}

function MenuRowContent({ item }: { item: ProfileMenuItem }) {
  const { t } = useI18n()
  const Icon = item.icon
  const tone = item.tone ?? 'default'

  return (
    <>
      <span
        className={`flex size-10 shrink-0 items-center justify-center rounded-xl md:size-11 ${ICON_TONE_CLASSES[tone]}`}
      >
        <Icon className="size-5 md:size-6" />
      </span>
      <span className="min-w-0 flex-1">
        <span
          className={`block font-semibold md:text-lg ${tone === 'danger' ? 'text-red-500' : 'text-brand-900'}`}
        >
          {item.labelKey ? t(item.labelKey) : item.label}
        </span>
        {item.descriptionKey && (
          <span className="block text-sm text-slate-500 md:text-base">{t(item.descriptionKey)}</span>
        )}
      </span>
      {item.value && <span className="text-sm text-slate-500 md:text-base">{item.value}</span>}
      {item.toggle ? <Switch checked={item.toggle.checked} /> : <ChevronRight className="size-5 shrink-0 text-slate-400" />}
    </>
  )
}

export function MenuGroup({ group, onSelect }: MenuGroupProps) {
  const { t } = useI18n()
  return (
    <section>
      <h2 className="mb-2 px-1 text-sm font-semibold text-slate-500 md:text-base">{t(group.titleKey)}</h2>
      <ul className="divide-y divide-brand-100 overflow-hidden rounded-3xl border border-brand-500/20 bg-white shadow-edge">
        {group.items.map((item) => (
          <li key={item.key}>
            {item.toggle ? (
              <button
                type="button"
                role="switch"
                aria-checked={item.toggle.checked}
                onClick={() => item.toggle?.onChange(!item.toggle.checked)}
                className={rowClassName}
              >
                <MenuRowContent item={item} />
              </button>
            ) : item.href ? (
              <a
                href={item.href}
                {...(item.inApp
                  ? { onClick: handleLinkClick }
                  : item.external
                    ? { onClick: handleExternalClick }
                    : { target: '_blank', rel: 'noopener noreferrer' })}
                className={rowClassName}
              >
                <MenuRowContent item={item} />
              </a>
            ) : item.path ? (
              <Link to={item.path} className={rowClassName}>
                <MenuRowContent item={item} />
              </Link>
            ) : (
              <button type="button" onClick={() => onSelect?.(item.key)} className={rowClassName}>
                <MenuRowContent item={item} />
              </button>
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}
