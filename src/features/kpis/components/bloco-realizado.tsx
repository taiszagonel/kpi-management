import type { KpiApurado } from '../types/kpi'
import { cn } from '@/lib/utils'
import { lerKpi } from '../utils/leitura-kpi'
import { ReguaAtingimento } from './regua-atingimento'

type Props = { kpi: KpiApurado; rotulo?: string; largo?: boolean; className?: string }

/** Realizado, meta, atingimento e régua de um período; `largo` põe o atingimento ao lado do valor em telas largas. */
export function BlocoRealizado({ kpi, rotulo, largo = false, className }: Props) {
  const { realizado, meta, periodo, atingimento, percentual, diferenca } = lerKpi(kpi)
  return (
    <div className={className}>
      {rotulo && <p className="text-rotulo text-muted-foreground mb-2">{rotulo}</p>}
      <div className={cn('flex flex-col gap-4', largo && 'gap-6 @2xl:flex-row @2xl:items-end @2xl:justify-between')}>
        <div className="min-w-0">
          <p className={cn('text-titulo-pagina font-light tracking-tight break-words tabular-nums', largo && '@lg:text-titulo-destaque')}>{realizado}</p>
          <p className="text-corpo text-muted-foreground mt-2">{meta === null ? `em ${periodo}` : `de ${meta} de meta em ${periodo}`}</p>
        </div>
        {diferenca && (
          <div className={cn(largo && '@2xl:text-right')}>
            <p className="text-indicador leading-none">{atingimento}</p>
            <p className="text-corpo mt-2"><strong className="font-semibold">{diferenca.valor}</strong> {diferenca.texto}</p>
          </div>
        )}
      </div>
      {percentual !== null && <ReguaAtingimento percentual={percentual} />}
    </div>
  )
}
