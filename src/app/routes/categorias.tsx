import { CadastroAuxiliar, cadastroCategorias } from '@/features/cadastros-auxiliares'
import { TituloPagina } from '@/components/layouts/titulo-pagina'

export function CategoriasRoute() {
  return (
    <>
      <TituloPagina pagina="Categorias" />
      <CadastroAuxiliar cadastro={cadastroCategorias} titulo="Categorias" descricao="Agrupamentos usados para classificar os KPIs." />
    </>
  )
}
