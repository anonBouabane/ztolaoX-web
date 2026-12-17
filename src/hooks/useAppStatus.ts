import { useSyncExternalStore } from 'react'
import { appStatusStore } from '@/services/fcm.service'

/** Version / notification permission reported by the Flutter app (null in a normal browser). */
export function useAppStatus() {
  return useSyncExternalStore(appStatusStore.subscribe, appStatusStore.getSnapshot)
}
