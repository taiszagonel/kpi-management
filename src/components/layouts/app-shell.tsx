import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { IconeIndicadores } from '@/components/icons'
import { NOME_APLICACAO } from '@/config/aplicacao'
import { paths } from '@/config/paths'

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-dvh">
      <header className="bg-card border-b px-6 py-4">
        <Link to={paths.inicio} className="foco-anel text-titulo-cartao inline-flex items-center gap-2">
          <IconeIndicadores aria-hidden className="text-primary size-5" />
          {NOME_APLICACAO}
        </Link>
      </header>
      <main className="mx-auto max-w-6xl px-6 py-8">{children}</main>
    </div>
  )
}
