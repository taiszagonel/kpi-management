import { CadastroAuxiliar, cadastroUnidades } from '@/features/cadastros-auxiliares'
import { TituloPagina } from '@/components/layouts/titulo-pagina'

export function UnidadesRoute() {
  return (
    <>
      <TituloPagina pagina="Unidades" />
      <CadastroAuxiliar cadastro={cadastroUnidades} titulo="Unidades" descricao="Unidades de medida usadas para registrar e exibir os KPIs." />
    </>
  )
}
