import { Cartao } from '@/components/design-system'
import { CabecalhoPagina } from '@/components/layouts/cabecalho-pagina'
import { ConteudoPagina } from '@/components/layouts/conteudo-pagina'
import { paths } from '@/config/paths'
import { LinkBotao } from './link-botao'

export function KpiNaoEncontrado() {
  return (
    <>
      <CabecalhoPagina secao="KPIs" titulo="KPI não encontrado" descricao="O KPI pedido não existe ou foi excluído." />
      <ConteudoPagina sobreposto>
        <Cartao>
          <LinkBotao para={paths.kpis} variante="secundario">Voltar para KPIs</LinkBotao>
        </Cartao>
      </ConteudoPagina>
    </>
  )
}
