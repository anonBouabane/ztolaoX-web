import { API_PATHS, MOCK_AUTH } from '@/constants/api'
import { STORAGE_KEYS } from '@/constants/storage'
import { http } from '@/services/http/client'
import type { AppNotification, CountResponse } from '@/types/domain'

const wait = (ms = 500) => new Promise((resolve) => setTimeout(resolve, ms))
const ago = (minutes: number) => new Date(Date.now() - minutes * 60_000).toISOString()

// Dev-only fake backend (VITE_MOCK_AUTH=true), persisted so read-state survives reloads
const mock = {
  load(): AppNotification[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.MOCK_NOTIFICATIONS)
      if (raw) return JSON.parse(raw) as AppNotification[]
    } catch {
      /* fall through to seed */
    }
    return [
      { id: '1', type: 'shipping', title: 'ພັດສະດຸຂອງທ່ານກຳລັງຈັດສົ່ງ', body: 'ເລກຕິດຕາມ ZTO123456 ຈະມາຮອດພາຍໃນມື້ນີ້', createdAt: ago(12), read: false },
      { id: '2', type: 'order', title: 'ຄຳສັ່ງຊື້ສຳເລັດ', body: 'ຂອບໃຈທີ່ຊື້ສິນຄ້າກັບ ZTO ຄຳສັ່ງຊື້ #A1024', createdAt: ago(180), read: false },
      { id: '3', type: 'promo', title: 'ໂປຣໂມຊັນໃໝ່: ຄ່າຂົນສົ່ງຫຼຸດ 20%', body: 'ສຳລັບການສົ່ງຄັ້ງທຳອິດ ມື້ນີ້ເປັນຕົ້ນໄປ', createdAt: ago(60 * 26), read: true },
      { id: '4', type: 'system', title: 'ຍິນດີຕ້ອນຮັບສູ່ ZTOLaoX', body: 'ເລີ່ມຕົ້ນໃຊ້ງານໄດ້ເລີຍ', createdAt: ago(60 * 24 * 9), read: true },
    ]
  },
  save(items: AppNotification[]) {
    try {
      localStorage.setItem(STORAGE_KEYS.MOCK_NOTIFICATIONS, JSON.stringify(items))
    } catch {
      /* storage unavailable */
    }
  },
}

export const notificationService = {
  async getList(): Promise<AppNotification[]> {
    if (MOCK_AUTH) {
      await wait()
      return mock.load()
    }
    return http.post<AppNotification[]>(API_PATHS.NOTIFICATION.LIST)
  },

  async getUnreadCount(): Promise<CountResponse> {
    if (MOCK_AUTH) return { count: mock.load().filter((n) => !n.read).length }
    return http.post<CountResponse>(API_PATHS.NOTIFICATION.UNREAD_COUNT)
  },

  async markRead(id: string): Promise<void> {
    if (MOCK_AUTH) return mock.save(mock.load().map((n) => (n.id === id ? { ...n, read: true } : n)))
    await http.post<void>(API_PATHS.NOTIFICATION.READ(id))
  },

  async markAllRead(): Promise<void> {
    if (MOCK_AUTH) return mock.save(mock.load().map((n) => ({ ...n, read: true })))
    await http.post<void>(API_PATHS.NOTIFICATION.READ_ALL)
  },

  /** Saves the device's FCM token for the logged-in user. */
  async saveToken(notiToken: string, platform: string): Promise<void> {
    if (MOCK_AUTH) return
    await http.put<unknown, { noti_token: string; platform: string }>(API_PATHS.NOTIFICATION.TOKEN, {
      noti_token: notiToken,
      platform,
    })
  },
}
