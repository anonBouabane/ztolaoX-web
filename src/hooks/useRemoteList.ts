import { useEffect, useState } from 'react'

interface RemoteListState<T> {
  items: T[]
  loading: boolean
  failed: boolean
}

export function useRemoteList<T>(fetcher: () => Promise<T[]>): RemoteListState<T> {
  const [state, setState] = useState<RemoteListState<T>>({ items: [], loading: true, failed: false })

  useEffect(() => {
    let active = true
    fetcher()
      .then((items) => active && setState({ items: Array.isArray(items) ? items : [], loading: false, failed: false }))
      .catch(() => active && setState({ items: [], loading: false, failed: true }))
    return () => {
      active = false
    }
    // fetcher is a stable module-level function
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return state
}
