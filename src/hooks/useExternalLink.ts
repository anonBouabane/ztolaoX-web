import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { openExternal } from '@/utils/open-link'

const LOADING_MS = 2000

export function useExternalLink() {
  const [opening, setOpening] = useState(false)
  const timer = useRef<number>(0)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const open = (url: string) => {
    if (opening) return
    setOpening(true)
    openExternal(url)
    timer.current = window.setTimeout(() => setOpening(false), LOADING_MS)
  }

  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    open(e.currentTarget.href)
  }

  return { opening, onClick, open }
}
