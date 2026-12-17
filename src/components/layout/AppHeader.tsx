import type { ReactNode } from 'react'

interface AppHeaderProps {
  children: ReactNode
}

export function AppHeader({ children }: AppHeaderProps) {
  return (
    <header className="relative z-10 shrink-0 pt-[env(safe-area-inset-top)]">
      <div className="mx-auto w-full max-w-(--content-max-width) px-4 md:px-8">{children}</div>
    </header>
  )
}
