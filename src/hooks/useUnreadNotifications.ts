import { useEffect, useState } from 'react'
import { notificationService } from '@/services/notification.service'
import { tokenStorage } from '@/utils/token-storage'

/** Number of unread notifications for the logged-in user (0 when logged out or on error). */
export function useUnreadNotifications(): number {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!tokenStorage.get()) return
    let active = true
    notificationService
      .getUnreadCount()
      .then((n) => active && setCount(n))
      .catch(() => {})
    return () => {
      active = false
    }
  }, [])

  return count
}
