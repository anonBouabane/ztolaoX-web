import type { MouseEvent } from 'react'

/**
 * Open an external link so it stays inside the Flutter app.
 * - If Flutter exposes the optional `ZtoOpenUrl` channel, hand the URL over
 *   (lets the app push its own in-app WebView page).
 * - Otherwise navigate the current WebView (target="_blank" is blocked/leaves the app).
 * - In a normal browser, keep the default new-tab behaviour.
 */
declare global {
  interface Window {
    ZtoOpenUrl?: { postMessage: (message: string) => void }
    /** Flutter channel: opens the URL in the phone's real browser / app */
    ZtoApp?: { postMessage: (message: string) => void }
  }
}

const inApp = () => typeof window !== 'undefined' && !!(window.ZtoFcm || window.ZtoOpenUrl)

export function openLink(url: string) {
  if (window.ZtoOpenUrl) window.ZtoOpenUrl.postMessage(url)
  else if (inApp()) window.location.assign(url)
  else window.open(url, '_blank', 'noopener,noreferrer')
}

export function handleLinkClick(e: MouseEvent<HTMLAnchorElement>) {
  e.preventDefault()
  openLink(e.currentTarget.href)
}

export function handleExternalClick(e: MouseEvent<HTMLAnchorElement>) {
  e.preventDefault()
  openExternal(e.currentTarget.href)
}

/** Open a link outside the app (system browser / the target's own app). */
export function openExternal(url: string) {
  if (window.ZtoApp) window.ZtoApp.postMessage(url)
  else window.open(url, '_blank', 'noopener,noreferrer')
}
