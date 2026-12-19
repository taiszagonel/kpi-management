import { CadastroAuxiliar, cadastroUnidades } from '@/features/cadastros-auxiliares'
import { CabecalhoPagina } from '@/components/layouts/cabecalho-pagina'
import { ConteudoPagina } from '@/components/layouts/conteudo-pagina'
import { TituloPagina } from '@/components/layouts/titulo-pagina'

export function UnidadesRoute() {
  return (
    <>
      <TituloPagina pagina="Unidades" />
      <CabecalhoPagina
        secao="Cadastros"
        titulo="Unidades"
        descricao="Unidades de medida usadas para registrar e exibir os KPIs."
      />
      <ConteudoPagina sobreposto>
        <CadastroAuxiliar cadastro={cadastroUnidades} />
      </ConteudoPagina>
    </>
  )
}
