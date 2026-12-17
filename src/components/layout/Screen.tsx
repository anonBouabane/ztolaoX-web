import type { ReactNode } from 'react'

interface ScreenProps {
  header: ReactNode
  children?: ReactNode
}

export function Screen({ header, children }: ScreenProps) {
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      {header}
      <main className="min-h-0 flex-1 overflow-y-auto overscroll-y-contain">
        <div className="mx-auto w-full max-w-(--content-max-width) px-4 pt-5 pb-6 md:px-8 md:pt-7 md:pb-10">
          {children}
        </div>
      </main>
    </div>
  )
}
