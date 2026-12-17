import { notificationService } from '@/services/notification.service'
import { tokenStorage } from '@/utils/token-storage'

/**
 * Bridge to the Flutter app that hosts this site in a WebView.
 * Flutter exposes the `ZtoFcm` channel; we ask it for the FCM token and it
 * answers by calling `window.onZtoFcmToken({ noti_token, platform })`.
 * In a normal browser the channel does not exist, so everything is a no-op.
 */
interface FcmPayload {
  noti_token: string
  platform: string
}

/** What the app tells us about itself (real version, OS notification permission). */
export interface AppStatus {
  version: string
  notifGranted: boolean
}

declare global {
  interface Window {
    ZtoFcm?: { postMessage: (message: string) => void }
    ZtoNotif?: { postMessage: (message: 'status' | 'enable' | 'settings') => void }
    onZtoFcmToken?: (payload: FcmPayload) => void
    onZtoAppStatus?: (status: AppStatus) => void
  }
}

let appStatus: AppStatus | null = null
const listeners = new Set<() => void>()

export const appStatusStore = {
  subscribe(listener: () => void) {
    listeners.add(listener)
    return () => void listeners.delete(listener)
  },
  getSnapshot: () => appStatus,
}

/** 'enable' asks for the OS permission (or opens Settings); 'settings' opens the app's notification settings. */
export function sendNotifCommand(command: 'status' | 'enable' | 'settings') {
  window.ZtoNotif?.postMessage(command)
}

let lastSent: string | null = null

async function handleToken({ noti_token, platform }: FcmPayload) {
  console.log('[FCM] token received from app', platform)
  if (!noti_token || !tokenStorage.get()) {
    console.warn('[FCM] skipped: empty token or not logged in')
    return
  }
  const key = `${platform}:${noti_token}`
  if (key === lastSent) return
  try {
    await notificationService.saveToken(noti_token, platform)
    lastSent = key
    console.log('[FCM] token saved to API')
  } catch (e) {
    // will retry on the next login / app start / token refresh
    console.error('[FCM] save token failed', e instanceof Error ? e.message : e)
  }
}

/** Call once at startup: receives tokens pushed from Flutter (also on refresh). */
export function initFcmBridge() {
  window.onZtoFcmToken = (payload) => void handleToken(payload)
  window.onZtoAppStatus = (status) => {
    appStatus = status
    listeners.forEach((l) => l())
  }
  sendNotifCommand('status')
}

/** Ask Flutter for the token. Call after login, and at startup if already logged in. */
export function requestFcmToken() {
  if (!tokenStorage.get()) return
  if (!window.ZtoFcm) {
    console.warn('[FCM] ZtoFcm channel not found (not running inside the app?)')
    return
  }
  console.log('[FCM] asking app for token')
  window.ZtoFcm.postMessage('getToken')
}
