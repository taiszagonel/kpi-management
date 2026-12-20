import type { ReactNode } from 'react'
import { Logo } from '@/components/design-system'
import { BarraLateral } from './barra-lateral/barra-lateral'
import { GavetaNavegacao } from './barra-lateral/gaveta-navegacao'
import { useBarraRecolhida } from './barra-lateral/use-barra-recolhida'
import { criarItensMenu } from './nav-config'

type PropsAppShell = { children: ReactNode; exibirDesignSystem?: boolean; aoSair?: () => void }

export function AppShell({ children, exibirDesignSystem = false, aoSair }: PropsAppShell) {
  const [recolhida, alternar] = useBarraRecolhida()
  const itens = criarItensMenu({ exibirDesignSystem })
  return (
    <div className="min-h-dvh md:flex">
      <aside className="sticky top-0 hidden h-dvh shrink-0 md:block print:hidden">
        <BarraLateral itens={itens} recolhida={recolhida} aoAlternar={alternar} aoSair={aoSair} />
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="bg-card border-b px-2 py-1 md:hidden print:hidden">
          <GavetaNavegacao itens={itens} aoSair={aoSair} />
        </header>
        <main className="@container relative isolate flex-1 overflow-clip">
          <Logo
            data-testid="marca-dagua"
            aria-hidden="true"
            versao="colorido"
            className="pointer-events-none absolute print:hidden right-4 bottom-0 -z-10 w-96 translate-y-1/4 opacity-10 select-none"
          />
          {children}
        </main>
      </div>
    </div>
  )
}
