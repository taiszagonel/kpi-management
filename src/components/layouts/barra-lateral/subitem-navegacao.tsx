import { cn } from '@/lib/utils'
import { ContadorNavegacao } from './contador-navegacao'
import { LinkNavegacao } from './link-navegacao'
import type { CorSubitem, SubitemNavegacao as Subitem } from './tipos'

const COR_PONTO: Record<CorSubitem, string> = {
  informacao: 'bg-informacao',
  alerta: 'bg-alerta',
  destructive: 'bg-destructive',
  sucesso: 'bg-sucesso',
}

const ESTILO_SUBITEM =
  'foco-anel text-corpo text-sidebar-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-foreground flex h-controle-pequeno items-center gap-3 rounded-controle px-3 transition-colors duration-(--duracao-curta)'

type PropsSubitem = { subitem: Subitem; aoNavegar?: () => void }

export function SubitemNavegacao({ subitem, aoNavegar }: PropsSubitem) {
  const { rotulo, rota, cor, icone: Icone, contador } = subitem
  return (
    <LinkNavegacao to={rota} onClick={aoNavegar} className={ESTILO_SUBITEM}>
      {Icone ? (
        <Icone aria-hidden className="size-4 shrink-0" />
      ) : (
        cor && <span aria-hidden className={cn('size-2.5 shrink-0 rounded-full', COR_PONTO[cor])} />
      )}
      <span className="flex-1 truncate">{rotulo}</span>
      {contador !== undefined && <ContadorNavegacao valor={contador} recolhida={false} />}
    </LinkNavegacao>
  )
}
