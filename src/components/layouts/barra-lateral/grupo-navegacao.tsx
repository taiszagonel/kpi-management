import { useState } from 'react'
import { Dica } from '@/components/design-system'
import { IconeSeta } from '@/components/icons'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { cn } from '@/lib/utils'
import { ESTILO_ITEM } from './item-navegacao'
import { SubitemNavegacao } from './subitem-navegacao'
import type { ItemNavegacao } from './tipos'

type PropsGrupo = { item: ItemNavegacao; recolhida: boolean; aoNavegar?: () => void }

function ListaSubitens({ item, aoNavegar }: Pick<PropsGrupo, 'item' | 'aoNavegar'>) {
  return (
    <ul className="flex flex-col gap-1">
      {item.subitens?.map((subitem) => (
        <li key={subitem.id}>
          <SubitemNavegacao subitem={subitem} aoNavegar={aoNavegar} />
        </li>
      ))}
    </ul>
  )
}

function GrupoExpandido({ item, aoNavegar }: Pick<PropsGrupo, 'item' | 'aoNavegar'>) {
  const { icone: Icone, rotulo } = item
  return (
    <Collapsible className="group/grupo">
      <CollapsibleTrigger className={ESTILO_ITEM}>
        <Icone aria-hidden className="size-4 shrink-0" />
        <span className="flex-1 truncate text-left">{rotulo}</span>
        <IconeSeta aria-hidden className="transition-transform group-data-[state=open]/grupo:rotate-180" />
      </CollapsibleTrigger>
      <CollapsibleContent className="border-sidebar-border mt-1 ml-5 border-l pl-2">
        <ListaSubitens item={item} aoNavegar={aoNavegar} />
      </CollapsibleContent>
    </Collapsible>
  )
}

function GrupoRecolhido({ item, aoNavegar }: Pick<PropsGrupo, 'item' | 'aoNavegar'>) {
  const [aberto, definirAberto] = useState(false)
  const { icone: Icone, rotulo } = item
  const navegar = () => {
    definirAberto(false)
    aoNavegar?.()
  }
  return (
    <Popover open={aberto} onOpenChange={definirAberto}>
      <Dica rotulo={rotulo} lado="right" desativada={aberto}>
        <PopoverTrigger className={cn(ESTILO_ITEM, 'mx-auto w-controle-medio justify-center px-0')}>
          <Icone aria-hidden className="size-4 shrink-0" />
          <span className="sr-only">{rotulo}</span>
        </PopoverTrigger>
      </Dica>
      <PopoverContent side="right" align="start" sideOffset={8} className="bg-sidebar text-sidebar-foreground border-sidebar-border w-56 p-2">
        <p className="text-rotulo px-3 py-2">{rotulo}</p>
        <ListaSubitens item={item} aoNavegar={navegar} />
      </PopoverContent>
    </Popover>
  )
}

export function GrupoNavegacao({ item, recolhida, aoNavegar }: PropsGrupo) {
  return recolhida ? <GrupoRecolhido item={item} aoNavegar={aoNavegar} /> : <GrupoExpandido item={item} aoNavegar={aoNavegar} />
}
