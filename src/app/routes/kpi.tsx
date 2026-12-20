import { useParams } from 'react-router'
import { RelatorioKpi, useKpi } from '@/features/kpis'
import { TituloPagina } from '@/components/layouts/titulo-pagina'

export function KpiRoute() {
  const { id = '' } = useParams()
  const kpi = useKpi(id)
  return (
    <>
      <TituloPagina pagina={kpi ? `${kpi.codigo} — ${kpi.nome}` : 'KPI não encontrado'} />
      <RelatorioKpi id={id} />
    </>
  )
}
