import { PainelKpis } from '@/features/dashboard'
import { TituloPagina } from '@/components/layouts/titulo-pagina'

export function InicioRoute() {
  return (
    <>
      <TituloPagina pagina="Dashboard" />
      <PainelKpis titulo="Dashboard" descricao="Distribuição dos KPIs ativos e o realizado em relação à meta." />
    </>
  )
}
