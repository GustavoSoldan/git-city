import { Outlet } from 'react-router-dom'

export function AppLayout() {
  return (
    <main className="relative flex min-h-dvh flex-col overflow-hidden">
      <Outlet />
    </main>
  )
}
