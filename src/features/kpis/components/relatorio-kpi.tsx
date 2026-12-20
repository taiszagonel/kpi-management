import { Botao } from '@/components/design-system'
import { IconeExportar, IconeVoltar } from '@/components/icons'
import { CabecalhoPagina } from '@/components/layouts/cabecalho-pagina'
import { ConteudoPagina } from '@/components/layouts/conteudo-pagina'
import { paths } from '@/config/paths'
import { useKpiAno, useKpiApurado } from '../hooks/use-kpis-apurados'
import { AjusteRealizado } from './ajuste-realizado'
import { EvolucaoKpi } from './evolucao-kpi'
import { FichaKpi } from './ficha-kpi'
import { HistoricoKpi } from './historico-kpi'
import { KpiNaoEncontrado } from './kpi-nao-encontrado'
import { LinkBotao } from './link-botao'
import { RealizadoMensalKpi } from './realizado-mensal-kpi'
import { ResumoKpi } from './resumo-kpi'

const acoes = (
  <div className="flex gap-2 print:hidden">
    <LinkBotao para={paths.kpis} variante="secundario"><IconeVoltar aria-hidden />Voltar</LinkBotao>
    <Botao onClick={() => window.print()}><IconeExportar aria-hidden />Exportar PDF</Botao>
  </div>
)

export function RelatorioKpi({ id }: { id: string }) {
  const kpi = useKpiApurado(id)
  const ano = useKpiAno(id)
  if (!kpi) return <KpiNaoEncontrado />
  return (
    <>
      <CabecalhoPagina secao={`KPI ${kpi.codigo}`} titulo={kpi.nome} descricao={kpi.descricao} acoes={acoes} disposicao="empilhada" />
      <ConteudoPagina sobreposto>
        <div className="space-y-4">
          <ResumoKpi kpi={kpi} ano={ano} />
          <RealizadoMensalKpi kpi={kpi} />
          <EvolucaoKpi kpi={kpi} />
          <AjusteRealizado kpi={kpi} />
          <HistoricoKpi kpi={kpi} />
          <FichaKpi kpi={kpi} />
        </div>
      </ConteudoPagina>
    </>
  )
}
