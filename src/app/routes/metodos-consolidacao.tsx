import { CadastroAuxiliar, cadastroMetodosConsolidacao } from '@/features/cadastros-auxiliares'
import { CabecalhoPagina } from '@/components/layouts/cabecalho-pagina'
import { ConteudoPagina } from '@/components/layouts/conteudo-pagina'
import { TituloPagina } from '@/components/layouts/titulo-pagina'

export function MetodosConsolidacaoRoute() {
  return (
    <>
      <TituloPagina pagina="Métodos de consolidação" />
      <CabecalhoPagina
        secao="Cadastros"
        titulo="Métodos de consolidação"
        descricao="Como os valores medidos de cada KPI são consolidados no período."
      />
      <ConteudoPagina sobreposto>
        <CadastroAuxiliar cadastro={cadastroMetodosConsolidacao} />
      </ConteudoPagina>
    </>
  )
}
