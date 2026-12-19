import { CadastroAuxiliar, cadastroPeriodicidades } from '@/features/cadastros-auxiliares'
import { CabecalhoPagina } from '@/components/layouts/cabecalho-pagina'
import { ConteudoPagina } from '@/components/layouts/conteudo-pagina'
import { TituloPagina } from '@/components/layouts/titulo-pagina'

export function PeriodicidadesRoute() {
  return (
    <>
      <TituloPagina pagina="Periodicidades" />
      <CabecalhoPagina
        secao="Cadastros"
        titulo="Periodicidades"
        descricao="Frequência com que cada KPI é medido e consolidado."
      />
      <ConteudoPagina sobreposto>
        <CadastroAuxiliar cadastro={cadastroPeriodicidades} />
      </ConteudoPagina>
    </>
  )
}
