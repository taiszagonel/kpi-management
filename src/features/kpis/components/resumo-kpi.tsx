import { Cartao } from '@/components/design-system'
import type { KpiApurado } from '../types/kpi'
import { lerKpi } from '../utils/leitura-kpi'
import { ReguaAtingimento } from './regua-atingimento'
import { SinaisKpi } from './sinais-kpi'

export function ResumoKpi({ kpi }: { kpi: KpiApurado }) {
  const { realizado, meta, periodo, atingimento, percentual, diferenca } = lerKpi(kpi)
  return (
    <Cartao className="break-inside-avoid">
      <div className="@container">
        <div className="flex flex-col gap-6 @2xl:flex-row @2xl:items-end @2xl:justify-between">
          <div className="min-w-0">
            <h2 className="text-rotulo text-muted-foreground">Realizado</h2>
            <p className="text-titulo-pagina @lg:text-titulo-destaque mt-2 font-light tracking-tight break-words tabular-nums">{realizado}</p>
            <p className="text-corpo text-muted-foreground mt-2">de {meta} de meta em {periodo}</p>
          </div>
          <div className="@2xl:text-right">
            <p className="text-indicador leading-none">{atingimento}</p>
            <p className="text-corpo mt-2"><strong className="font-semibold">{diferenca.valor}</strong> {diferenca.texto}</p>
          </div>
        </div>
        {percentual !== null && <ReguaAtingimento percentual={percentual} />}
        <SinaisKpi kpi={kpi} className="mt-6 border-t pt-4" />
      </div>
    </Cartao>
  )
}
