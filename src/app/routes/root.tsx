import { Outlet } from 'react-router'
import { AppShell } from '@/components/layouts/app-shell'

export function RootRoute() {
  return (
    <AppShell>
      <Outlet />
    </AppShell>
  )
}
