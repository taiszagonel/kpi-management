import { IconeOrdemCrescente, IconeOrdenar, IconeSeta } from '@/components/icons'
import type { Direcao } from './tipos'

const ARIA_SORT = { crescente: 'ascending', decrescente: 'descending' } as const

type Props = { cabecalho: string; direcao?: Direcao; aoOrdenar: () => void; className?: string }

function Seta({ direcao }: { direcao?: Direcao }) {
  if (direcao === 'crescente') return <IconeOrdemCrescente aria-hidden className="size-3.5" />
  if (direcao === 'decrescente') return <IconeSeta aria-hidden className="size-3.5" />
  return <IconeOrdenar aria-hidden className="size-3.5" />
}

export function CabecalhoOrdenavel({ cabecalho, direcao, aoOrdenar, className }: Props) {
  return (
    <th scope="col" aria-sort={direcao ? ARIA_SORT[direcao] : 'none'} className={className}>
      <button type="button" onClick={aoOrdenar}
        className="foco-anel text-rotulo text-muted-foreground hover:text-foreground rounded-etiqueta inline-flex items-center gap-1">
        {cabecalho}
        <Seta direcao={direcao} />
      </button>
    </th>
  )
}
