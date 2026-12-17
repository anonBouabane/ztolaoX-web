import { API_PATHS } from '@/constants/api'
import { STORAGE_KEYS } from '@/constants/storage'
import { http } from '@/services/http/client'
import type { AppNotification, NotificationHistoryResponse } from '@/types/domain'

/** The backend has no read-state, so which notifications were opened is kept on this device. */
const readStore = {
  load(): Set<string> {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.READ_NOTIFICATIONS)
      return new Set(raw ? (JSON.parse(raw) as string[]) : [])
    } catch {
      return new Set()
    }
  },
  save(ids: Set<string>) {
    try {
      localStorage.setItem(STORAGE_KEYS.READ_NOTIFICATIONS, JSON.stringify([...ids]))
    } catch {
      /* storage unavailable */
    }
  },
}

export const notificationService = {
  /** Notification history (newest first) for the logged-in user. */
  async getList(): Promise<AppNotification[]> {
    const res = await http.get<NotificationHistoryResponse>(API_PATHS.NOTIFICATION.HISTORY)
    const read = readStore.load()
    return (res.history ?? [])
      .filter((item) => item.send_status === 1)
      .map((item) => ({
        id: String(item.noti_id),
        title: item.title,
        body: item.body,
        createdAt: item.date_send,
        read: read.has(String(item.noti_id)),
        deeplink: item.deeplink,
      }))
      .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt))
  },

  async getUnreadCount(): Promise<number> {
    return (await notificationService.getList()).filter((n) => !n.read).length
  },

  markRead(id: string) {
    readStore.save(readStore.load().add(id))
  },

  markAllRead(ids: string[]) {
    const read = readStore.load()
    ids.forEach((id) => read.add(id))
    readStore.save(read)
  },

  /** Saves the device's FCM token for the logged-in user. */
  async saveToken(notiToken: string, platform: string): Promise<void> {
    await http.put<unknown, { noti_token: string; platform: string }>(API_PATHS.NOTIFICATION.TOKEN, {
      noti_token: notiToken,
      platform,
    })
  },
}
