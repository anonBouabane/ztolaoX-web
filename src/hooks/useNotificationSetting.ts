import { useCallback, useState } from 'react'
import { useAppStatus } from '@/hooks/useAppStatus'
import { STORAGE_KEYS } from '@/constants/storage'
import { sendNotifCommand } from '@/services/fcm.service'

type Permission = NotificationPermission

const supported = typeof Notification !== 'undefined'

function readBrowserPref(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS_ENABLED) === 'true'
  } catch {
    return false
  }
}

function writeBrowserPref(value: boolean) {
  try {
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS_ENABLED, String(value))
  } catch {
  }
}
 
export function useNotificationSetting() {
  const app = useAppStatus()
  const inApp = typeof window !== 'undefined' && !!window.ZtoNotif

  const [browserPref, setBrowserPref] = useState(readBrowserPref)
  const [permission, setPermission] = useState<Permission>(supported ? Notification.permission : 'default')

  const setEnabled = useCallback(
    async (next: boolean) => {
      if (inApp) {
        sendNotifCommand(next ? 'enable' : 'settings')
        return
      }
      if (!next) {
        setBrowserPref(false)
        writeBrowserPref(false)
        return
      }
      let current: Permission = supported ? Notification.permission : 'granted'
      if (current === 'default') current = await Notification.requestPermission()
      setPermission(current)
      const granted = current === 'granted'
      setBrowserPref(granted)
      writeBrowserPref(granted)
    },
    [inApp],
  )

  if (inApp) return { enabled: app?.notifGranted ?? false, blocked: false, setEnabled }
  const blocked = permission === 'denied'
  return { enabled: browserPref && !blocked, blocked, setEnabled }
}
