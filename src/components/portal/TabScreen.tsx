import type { ReactNode } from 'react'

export function TabScreen({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-0 flex-1 overflow-y-auto overscroll-y-contain bg-paper">
      <div className="min-h-full animate-[view-in_0.24s_ease_both]">{children}</div>
    </div>
  )
}
