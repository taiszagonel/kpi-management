import { IconeAlta, IconeQueda } from '@/components/icons'
import { Link } from 'react-router'
import { caminhoKpi } from '@/config/paths'
import type { ItemAtingimento } from '../types/dashboard'
import { ehMenorMelhor, formatarPercentual, formatarValorKpi } from '@/features/kpis'

const ESCALA = 125
const posicao = (percentual: number) => `${(Math.min(percentual, ESCALA) / ESCALA) * 100}%`

export function BlocoAtingimento({ kpi, percentual }: ItemAtingimento) {
  const Icone = ehMenorMelhor(kpi.polaridade) ? IconeQueda : IconeAlta
  return (
    <li className="border-r border-b">
      <Link to={caminhoKpi(kpi.id)} className="foco-anel hover:bg-accent/50 block p-5 transition-colors">
        <p className="truncate font-semibold" title={kpi.nome}>{kpi.nome}</p>
        <p className="text-legenda text-muted-foreground flex items-center gap-1">
          <Icone aria-hidden className="size-3!" />
          {kpi.polaridade} · {kpi.periodo}
        </p>
        <p className="mt-4 flex items-baseline justify-between gap-2">
          <span className="text-indicador">{percentual === null ? '—' : formatarPercentual(percentual)}</span>
          <span className="text-nota text-muted-foreground text-right">
            {kpi.realizado === null ? '—' : formatarValorKpi(kpi.realizado, kpi.unidade)} de {formatarValorKpi(kpi.meta ?? 0, kpi.unidade)}
          </span>
        </p>
        <div aria-hidden="true" className="bg-foreground/8 relative mt-3 h-2 rounded-r-sm">
          <div className="bg-grafico-barra h-full rounded-r-sm" style={{ width: posicao(percentual ?? 0) }} />
          <div className="border-grafico-meta absolute -inset-y-1.5 border-l-2" style={{ left: posicao(100) }} />
        </div>
      </Link>
    </li>
  )
}
