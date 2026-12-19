import { cn } from '@/lib/utils'
import { ContadorNavegacao } from './contador-navegacao'
import { Dica } from '@/components/design-system'
import { LinkNavegacao } from './link-navegacao'
import type { ItemNavegacao as Item } from './tipos'

export const ESTILO_ITEM =
  'foco-anel text-corpo text-sidebar-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-foreground relative flex h-controle-medio w-full items-center gap-3 rounded-controle px-3 transition-colors duration-(--duracao-curta)'

type PropsItem = { item: Item; recolhida: boolean; aoNavegar?: () => void }

export function ItemNavegacao({ item, recolhida, aoNavegar }: PropsItem) {
  const { icone: Icone, rotulo, rota = '/', contador } = item
  const link = (
    <LinkNavegacao to={rota} end={rota === '/'} onClick={aoNavegar} className={cn(ESTILO_ITEM, recolhida && 'mx-auto w-controle-medio justify-center px-0')}>
      <Icone aria-hidden className="size-4 shrink-0" />
      <span className={recolhida ? 'sr-only' : 'flex-1 truncate'}>{rotulo}</span>
      {contador !== undefined && <ContadorNavegacao valor={contador} recolhida={recolhida} />}
    </LinkNavegacao>
  )
  return recolhida ? <Dica rotulo={rotulo} lado="right">{link}</Dica> : link
}
