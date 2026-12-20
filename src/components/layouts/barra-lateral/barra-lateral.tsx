import { cn } from '@/lib/utils'
import { BotaoSair } from './botao-sair'
import { GrupoNavegacao } from './grupo-navegacao'
import { ItemNavegacao } from './item-navegacao'
import { TopoBarra } from './topo-barra'
import type { ItemNavegacao as Item } from './tipos'

type PropsBarra = { itens: Item[]; recolhida: boolean; nome?: string; aoAlternar?: () => void; aoNavegar?: () => void; aoSair?: () => void }

export function BarraLateral({ itens, recolhida, nome = 'Principal', aoAlternar, aoNavegar, aoSair }: PropsBarra) {
  return (
    <nav
      aria-label={nome}
      className={cn(
        'bg-sidebar text-sidebar-foreground flex h-full flex-col gap-6 p-4 [--ring:var(--primary)]',
        'transition-[width] duration-(--duracao-media) ease-padrao',
        recolhida ? 'w-18 items-center px-2' : 'w-64',
      )}
    >
      <TopoBarra recolhida={recolhida} aoAlternar={aoAlternar} />
      <ul className="flex w-full flex-col gap-1">
        {itens.map((item) => (
          <li key={item.id}>
            {item.subitens ? (
              <GrupoNavegacao item={item} recolhida={recolhida} aoNavegar={aoNavegar} />
            ) : (
              <ItemNavegacao item={item} recolhida={recolhida} aoNavegar={aoNavegar} />
            )}
          </li>
        ))}
      </ul>
      {aoSair && <div className="mt-auto w-full"><BotaoSair recolhida={recolhida} aoSair={aoSair} /></div>}
    </nav>
  )
}
