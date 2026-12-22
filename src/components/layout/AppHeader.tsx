import type { ReactNode } from 'react'

interface AppHeaderProps {
  children: ReactNode
}

export function AppHeader({ children }: AppHeaderProps) {
  return (
    <header className="relative z-10 shrink-0 pt-[max(env(safe-area-inset-top),var(--zto-safe-top,0px))]">
      <div className="mx-auto w-full max-w-(--content-max-width) px-4 md:px-8">{children}</div>
    </header>
  )
}
