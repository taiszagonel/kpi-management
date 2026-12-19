import { CadastroAuxiliar, cadastroPeriodicidades } from '@/features/cadastros-auxiliares'
import { TituloPagina } from '@/components/layouts/titulo-pagina'

export function PeriodicidadesRoute() {
  return (
    <>
      <TituloPagina pagina="Periodicidades" />
      <CadastroAuxiliar cadastro={cadastroPeriodicidades} titulo="Periodicidades" descricao="Frequência com que cada KPI é medido e consolidado." />
    </>
  )
}
