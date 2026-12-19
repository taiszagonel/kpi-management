import { CadastroAuxiliar, cadastroMetodosConsolidacao } from '@/features/cadastros-auxiliares'
import { TituloPagina } from '@/components/layouts/titulo-pagina'

export function MetodosConsolidacaoRoute() {
  return (
    <>
      <TituloPagina pagina="Métodos de consolidação" />
      <CadastroAuxiliar cadastro={cadastroMetodosConsolidacao} titulo="Métodos de consolidação" descricao="Como os valores medidos de cada KPI são consolidados no período." />
    </>
  )
}
