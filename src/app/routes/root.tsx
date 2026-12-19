import { Outlet } from 'react-router'
import { AppShell } from '@/components/layouts/app-shell'

export function RootRoute({ exibirDesignSystem }: { exibirDesignSystem: boolean }) {
  return (
    <AppShell exibirDesignSystem={exibirDesignSystem}>
      <Outlet />
    </AppShell>
  )
}
