import { Outlet, useNavigate } from 'react-router'
import { AppShell } from '@/components/layouts/app-shell'
import { paths } from '@/config/paths'
import { sair } from '@/features/autenticacao'

export function RootRoute({ exibirDesignSystem }: { exibirDesignSystem: boolean }) {
  const navegar = useNavigate()
  const aoSair = () => {
    sair()
    navegar(paths.login, { replace: true })
  }
  return (
    <AppShell exibirDesignSystem={exibirDesignSystem} aoSair={aoSair}>
      <Outlet />
    </AppShell>
  )
}
