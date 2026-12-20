import { IconeAlta, IconeQueda } from '@/components/icons'
import type { Atingimento } from '../types/dashboard'
import { formatarPercentual, formatarValorKpi } from '../utils/formatar'

const ESCALA = 125
const posicao = (percentual: number) => `${(Math.min(percentual, ESCALA) / ESCALA) * 100}%`

export function BlocoAtingimento({ kpi, percentual }: Atingimento) {
  const Icone = kpi.polaridade === 'Quanto menos, melhor' ? IconeQueda : IconeAlta
  return (
    <li className="border-r border-b p-5">
      <p className="truncate font-semibold" title={kpi.nome}>{kpi.nome}</p>
      <p className="text-legenda text-muted-foreground flex items-center gap-1">
        <Icone aria-hidden className="size-3!" />
        {kpi.polaridade}
      </p>
      <p className="mt-4 flex items-baseline justify-between gap-2">
        <span className="text-indicador">{formatarPercentual(percentual)}</span>
        <span className="text-nota text-muted-foreground text-right">
          {formatarValorKpi(kpi.realizado, kpi.unidade)} de {formatarValorKpi(kpi.meta, kpi.unidade)}
        </span>
      </p>
      <div aria-hidden="true" className="bg-foreground/8 relative mt-3 h-2 rounded-r-sm">
        <div className="bg-grafico-barra h-full rounded-r-sm" style={{ width: posicao(percentual) }} />
        <div className="border-grafico-meta absolute -inset-y-1.5 border-l-2" style={{ left: posicao(100) }} />
      </div>
    </li>
  )
}
