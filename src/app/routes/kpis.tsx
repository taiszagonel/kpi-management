import { KpisCadastro } from '@/features/kpis'
import { TituloPagina } from '@/components/layouts/titulo-pagina'

export function KpisRoute() {
  return (
    <>
      <TituloPagina pagina="KPIs" />
      <KpisCadastro titulo="KPIs" descricao="Indicadores acompanhados pela empresa, com unidade e periodicidade." />
    </>
  )
}
