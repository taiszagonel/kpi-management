import { CadastroAuxiliar, cadastroPolaridades } from '@/features/cadastros-auxiliares'
import { CabecalhoPagina } from '@/components/layouts/cabecalho-pagina'
import { ConteudoPagina } from '@/components/layouts/conteudo-pagina'
import { TituloPagina } from '@/components/layouts/titulo-pagina'

export function PolaridadesRoute() {
  return (
    <>
      <TituloPagina pagina="Polaridades" />
      <CabecalhoPagina
        secao="Cadastros"
        titulo="Polaridades"
        descricao="Sentido em que o resultado de cada KPI é considerado melhor."
      />
      <ConteudoPagina sobreposto>
        <CadastroAuxiliar cadastro={cadastroPolaridades} />
      </ConteudoPagina>
    </>
  )
}
