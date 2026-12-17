import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { openExternal } from '@/utils/open-link'

const LOADING_MS = 2000

/** Click handler for links that leave the app: shows a short "opening…" state while the other app/browser starts. */
export function useExternalLink() {
  const [opening, setOpening] = useState(false)
  const timer = useRef<number>(0)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    if (opening) return
    setOpening(true)
    openExternal(e.currentTarget.href)
    timer.current = window.setTimeout(() => setOpening(false), LOADING_MS)
  }

  return { opening, onClick }
}
