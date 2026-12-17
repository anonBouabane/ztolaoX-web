import { useEffect } from 'react'
import { RouterProvider } from 'react-router'
import { ComingSoonProvider } from '@/components/common/ComingSoonProvider'
import { I18nProvider } from '@/i18n'
import { router } from '@/router'
import { ASSETS } from '@/constants/assets'
import { initFcmBridge, requestFcmToken } from '@/services/fcm.service'

export default function App() {
  useEffect(() => {
    initFcmBridge()
    requestFcmToken() // already logged in from a previous session

    // warm the cache so the login / OTP illustrations show instantly
    const preload = () => {
      for (const src of [ASSETS.AUTH_PHONE, ASSETS.AUTH_OTP]) new Image().src = src
    }
    const idle = window.requestIdleCallback
    if (idle) idle(preload)
    else window.setTimeout(preload, 800)
  }, [])

  return (
    <I18nProvider>
      <ComingSoonProvider>
        <RouterProvider router={router} />
      </ComingSoonProvider>
    </I18nProvider>
  )
}
