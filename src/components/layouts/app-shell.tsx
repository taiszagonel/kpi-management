import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { Logo } from '@/components/design-system'
import { NOME_APLICACAO } from '@/config/aplicacao'
import { paths } from '@/config/paths'

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-dvh">
      <header className="bg-card border-b px-6 py-4">
        <Link to={paths.inicio} aria-label={NOME_APLICACAO} className="foco-anel inline-block">
          <Logo versao="azul" className="h-8" />
        </Link>
      </header>
      <main className="mx-auto max-w-6xl px-6 py-8">{children}</main>
    </div>
  )
}
