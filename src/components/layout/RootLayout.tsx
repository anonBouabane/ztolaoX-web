import { Outlet } from 'react-router'

export function RootLayout() {
  return (
    <div className="relative flex h-dvh flex-col overflow-hidden">
      <div className="header-glow" aria-hidden="true" />
      <div className="header-streaks" aria-hidden="true" />
      <Outlet />
    </div>
  )
}
