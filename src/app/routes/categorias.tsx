import { CadastroAuxiliar, cadastroCategorias } from '@/features/cadastros-auxiliares'
import { CabecalhoPagina } from '@/components/layouts/cabecalho-pagina'
import { ConteudoPagina } from '@/components/layouts/conteudo-pagina'
import { TituloPagina } from '@/components/layouts/titulo-pagina'

export function CategoriasRoute() {
  return (
    <>
      <TituloPagina pagina="Categorias" />
      <CabecalhoPagina
        secao="Cadastros"
        titulo="Categorias"
        descricao="Agrupamentos usados para classificar os KPIs."
      />
      <ConteudoPagina sobreposto>
        <CadastroAuxiliar cadastro={cadastroCategorias} />
      </ConteudoPagina>
    </>
  )
}
