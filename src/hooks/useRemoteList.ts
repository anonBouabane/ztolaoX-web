import { useEffect, useState } from 'react'
import { isSame, readCache, writeCache } from '@/utils/swr-cache'

interface RemoteListState<T> {
  items: T[]
  loading: boolean
  failed: boolean
}

/**
 * Loads a list. With a `cacheKey` the last result is shown immediately (no skeleton) and the
 * list is re-fetched in the background; the screen only updates if the data actually changed.
 */
export function useRemoteList<T>(fetcher: () => Promise<T[]>, cacheKey?: string): RemoteListState<T> {
  const [state, setState] = useState<RemoteListState<T>>(() => {
    const cached = cacheKey ? readCache<T[]>(cacheKey) : undefined
    return cached ? { items: cached, loading: false, failed: false } : { items: [], loading: true, failed: false }
  })

  useEffect(() => {
    let active = true
    fetcher()
      .then((result) => {
        if (!active) return
        const items = Array.isArray(result) ? result : []
        if (cacheKey) writeCache(cacheKey, items)
        setState((prev) => (!prev.loading && !prev.failed && isSame(prev.items, items) ? prev : { items, loading: false, failed: false }))
      })
      .catch(() => active && setState((prev) => (prev.items.length ? prev : { items: [], loading: false, failed: true })))
    return () => {
      active = false
    }
    // fetcher is a stable module-level function
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return state
}
