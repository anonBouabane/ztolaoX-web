import { useSyncExternalStore } from 'react'
import { appStatusStore } from '@/services/fcm.service'

export function useAppStatus() {
  return useSyncExternalStore(appStatusStore.subscribe, appStatusStore.getSnapshot)
}
