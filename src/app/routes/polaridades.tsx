import { CadastroAuxiliar, cadastroPolaridades } from '@/features/cadastros-auxiliares'
import { TituloPagina } from '@/components/layouts/titulo-pagina'

export function PolaridadesRoute() {
  return (
    <>
      <TituloPagina pagina="Polaridades" />
      <CadastroAuxiliar cadastro={cadastroPolaridades} titulo="Polaridades" descricao="Sentido em que o resultado de cada KPI é considerado melhor." />
    </>
  )
}
