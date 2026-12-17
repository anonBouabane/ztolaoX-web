import { BellOff, CheckCheck, Gift, Package, ShoppingBag, Sparkles, type LucideIcon } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import { Skeleton } from '@/components/common/Skeleton'
import { PageHeader } from '@/components/common/PageHeader'
import { Screen } from '@/components/layout/Screen'
import { ROUTES } from '@/constants/routes'
import { useI18n } from '@/i18n'
import { notificationService } from '@/services/notification.service'
import type { AppNotification, NotificationType } from '@/types/domain'
import { formatRelativeTime } from '@/utils/format-time'
import { tokenStorage } from '@/utils/token-storage'

const TYPE_ICONS: Record<NotificationType, LucideIcon> = {
  order: ShoppingBag,
  shipping: Package,
  promo: Gift,
  system: Sparkles,
}

type Status = 'loading' | 'ready' | 'error'

export function NotificationsPage() {
  const navigate = useNavigate()
  const { t, language } = useI18n()
  const loggedIn = tokenStorage.get() !== null
  const [items, setItems] = useState<AppNotification[]>([])
  const [status, setStatus] = useState<Status>(loggedIn ? 'loading' : 'ready')

  const load = useCallback(() => {
    setStatus('loading')
    notificationService
      .getList()
      .then((list) => {
        setItems(list)
        setStatus('ready')
      })
      .catch(() => setStatus('error'))
  }, [])

  useEffect(() => {
    if (loggedIn) load()
  }, [loggedIn, load])

  const unread = items.filter((n) => !n.read).length

  const markRead = (item: AppNotification) => {
    if (item.read) return
    setItems((prev) => prev.map((n) => (n.id === item.id ? { ...n, read: true } : n)))
    notificationService.markRead(item.id).catch(() =>
      setItems((prev) => prev.map((n) => (n.id === item.id ? { ...n, read: false } : n))),
    )
  }

  const markAll = () => {
    const snapshot = items
    setItems((prev) => prev.map((n) => ({ ...n, read: true })))
    notificationService.markAllRead().catch(() => setItems(snapshot))
  }

  const header = (
    <PageHeader
      title={t('notif.title')}
      action={
        unread > 0 && (
          <button
            type="button"
            onClick={markAll}
            className="flex h-10 items-center gap-1.5 rounded-full bg-white/90 px-3.5 text-sm font-semibold text-brand-600 shadow-card active:scale-95"
          >
            <CheckCheck className="size-4" />
            {t('notif.markAll')}
          </button>
        )
      }
    />
  )

  return (
    <Screen header={header}>
      {!loggedIn ? (
        <EmptyState
          title={t('notif.loginTitle')}
          description={t('notif.loginDesc')}
          action={{ label: t('profile.login'), onClick: () => navigate(ROUTES.LOGIN) }}
        />
      ) : status === 'loading' ? (
        <div className="flex flex-col gap-3">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="flex gap-3 rounded-2xl border border-white bg-white/95 p-4 shadow-card">
              <Skeleton className="size-11 shrink-0 rounded-xl" />
              <div className="flex-1 space-y-2.5">
                <Skeleton className="h-4 w-2/3 rounded-md" />
                <Skeleton className="h-3.5 w-full rounded-md" />
                <Skeleton className="h-3 w-1/4 rounded-md" />
              </div>
            </div>
          ))}
        </div>
      ) : status === 'error' ? (
        <EmptyState title={t('notif.error')} action={{ label: t('common.retry'), onClick: load }} />
      ) : items.length === 0 ? (
        <EmptyState title={t('notif.empty')} description={t('notif.emptyDesc')} />
      ) : (
        <ul className="flex flex-col gap-3">
          {items.map((item) => {
            const Icon = TYPE_ICONS[item.type ?? 'system']
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => markRead(item)}
                  className={`flex w-full items-start gap-3 rounded-2xl border p-4 text-left shadow-card transition-transform active:scale-[0.98] ${
                    item.read ? 'border-white bg-white/95' : 'border-brand-100 bg-brand-50'
                  }`}
                >
                  <span
                    className={`flex size-11 shrink-0 items-center justify-center rounded-xl ${
                      item.read ? 'bg-brand-50 text-brand-500' : 'bg-linear-to-br from-[#5ab4ff] to-brand-600 text-white'
                    }`}
                  >
                    <Icon className="size-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-start justify-between gap-2">
                      <span className={`font-bold text-brand-900 ${item.read ? 'font-semibold' : ''}`}>{item.title}</span>
                      {!item.read && <span className="mt-1.5 size-2.5 shrink-0 rounded-full bg-red-500" />}
                    </span>
                    <span className="mt-0.5 line-clamp-2 block text-sm text-slate-600">{item.body}</span>
                    <span className="mt-1.5 block text-xs text-slate-400">
                      {formatRelativeTime(item.createdAt, language)}
                    </span>
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </Screen>
  )
}

interface EmptyStateProps {
  title: string
  description?: string
  action?: { label: string; onClick: () => void }
}

function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-3 px-6 pt-16 text-center">
      <span className="flex size-20 items-center justify-center rounded-full bg-brand-100 text-brand-500">
        <BellOff className="size-9" />
      </span>
      <p className="text-lg font-bold text-brand-900">{title}</p>
      {description && <p className="text-sm text-slate-500">{description}</p>}
      {action && (
        <button
          type="button"
          onClick={action.onClick}
          className="mt-2 h-11 rounded-full bg-linear-to-r from-brand-500 to-brand-700 px-8 font-bold text-white shadow-[0_6px_14px_rgba(21,96,230,0.3)] active:scale-[0.98]"
        >
          {action.label}
        </button>
      )}
    </div>
  )
}
