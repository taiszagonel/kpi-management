import { Cartao } from '@/components/design-system'
import type { KpiApurado } from '../types/kpi'
import { BlocoRealizado } from './bloco-realizado'
import { SinaisKpi } from './sinais-kpi'

/** O período em destaque; com `ano`, o acumulado do ano vigente fica ao lado (empilhado em telas estreitas). */
export function ResumoKpi({ kpi, ano }: { kpi: KpiApurado; ano: KpiApurado | null }) {
  return (
    <Cartao titulo="Realizado" nivelTitulo={2} className="break-inside-avoid">
      <div className="@container">
        {ano ? (
          <div className="grid gap-8 @2xl:grid-cols-2 @2xl:gap-0 @2xl:divide-x">
            <BlocoRealizado kpi={kpi} rotulo="No período" className="@2xl:pr-8" />
            <BlocoRealizado kpi={ano} rotulo={`Acumulado em ${ano.periodo}`} className="@2xl:pl-8" />
          </div>
        ) : (
          <BlocoRealizado kpi={kpi} largo />
        )}
        <SinaisKpi kpi={kpi} className="mt-6 border-t pt-4" />
      </div>
    </Cartao>
  )
}
