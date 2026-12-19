import type { ReactNode } from 'react'
import { BarraLateral } from './barra-lateral/barra-lateral'
import { GavetaNavegacao } from './barra-lateral/gaveta-navegacao'
import { useBarraRecolhida } from './barra-lateral/use-barra-recolhida'
import { criarItensMenu } from './nav-config'

type PropsAppShell = { children: ReactNode; exibirDesignSystem?: boolean }

export function AppShell({ children, exibirDesignSystem = false }: PropsAppShell) {
  const [recolhida, alternar] = useBarraRecolhida()
  const itens = criarItensMenu({ exibirDesignSystem })
  return (
    <div className="min-h-dvh md:flex">
      <aside className="sticky top-0 hidden h-dvh shrink-0 md:block">
        <BarraLateral itens={itens} recolhida={recolhida} aoAlternar={alternar} />
      </aside>
      <div className="min-w-0 flex-1">
        <header className="bg-card border-b px-2 py-1 md:hidden">
          <GavetaNavegacao itens={itens} />
        </header>
        <main className="mx-auto max-w-6xl px-6 py-8">{children}</main>
      </div>
    </div>
  )
}
