import { TooltipProvider } from '@/components/ui/tooltip'
import { cn } from '@/lib/utils'
import { GrupoNavegacao } from './grupo-navegacao'
import { ItemNavegacao } from './item-navegacao'
import { TopoBarra } from './topo-barra'
import type { ItemNavegacao as Item } from './tipos'

type PropsBarra = { itens: Item[]; recolhida: boolean; nome?: string; aoAlternar?: () => void; aoNavegar?: () => void }

export function BarraLateral({ itens, recolhida, nome = 'Principal', aoAlternar, aoNavegar }: PropsBarra) {
  return (
    <TooltipProvider>
      <nav
        aria-label={nome}
        className={cn(
          'bg-sidebar text-sidebar-foreground border-sidebar-border flex h-full flex-col gap-6 border-r p-4 [--ring:var(--primary)]',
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
      </nav>
    </TooltipProvider>
  )
}
