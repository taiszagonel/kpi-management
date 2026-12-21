import { Cartao } from '@/components/design-system'
import { GraficoVazio } from '@/components/design-system/graficos/grafico-vazio'
import { TabelaEquivalente } from '@/components/design-system/graficos/tabela-equivalente'
import { useLancamentos } from '../hooks/use-lancamentos'
import type { Kpi } from '../types/kpi'
import type { PropsTendencia } from '../types/tendencia'
import { evolucaoPorPeriodo } from '../utils/evolucao-periodos'
import { formatarValorExato, formatarValorKpi } from '../utils/formatar-kpi'
import { nomeArquivoGrafico } from '../utils/nome-arquivo-grafico'
import { ehMenorMelhor } from '../utils/polaridade'
import { BotaoExportarGrafico } from './botao-exportar-grafico'
import { DestaqueEvolucao } from './destaque-evolucao'
import { GraficoTendencia } from './grafico-tendencia'

const TITULO = 'Evolução do realizado'

function ConteudoEvolucao(props: PropsTendencia) {
  const { pontos, meta, formatarExato } = props
  const linhas = pontos.map(({ rotulo, realizado }) => ({ rotulo, valores: meta === undefined ? [formatarExato(realizado)] : [formatarExato(realizado), formatarExato(meta)] }))
  return (
    <figure aria-label={TITULO}>
      <DestaqueEvolucao {...props} />
      <GraficoTendencia {...props} />
      <TabelaEquivalente titulo={TITULO} colunas={meta === undefined ? ['Período', 'Realizado'] : ['Período', 'Realizado', 'Meta']} linhas={linhas} />
    </figure>
  )
}

/** Um ponto por período da periodicidade com lançamento, com o realizado do período contra a meta (D-41). */
export function EvolucaoKpi({ kpi }: { kpi: Kpi }) {
  const pontos = evolucaoPorPeriodo(kpi, useLancamentos(kpi.id))
  return (
    <Cartao titulo={TITULO} nivelTitulo={2} className="break-inside-avoid"
      acoes={<BotaoExportarGrafico titulo={TITULO} nomeArquivo={nomeArquivoGrafico(kpi.codigo, TITULO)} desativado={pontos.length === 0} />}>
      {pontos.length === 0 ? <GraficoVazio mensagem="Nenhum ajuste registrado ainda." /> : (
        <ConteudoEvolucao pontos={pontos} meta={kpi.meta} menorMelhor={ehMenorMelhor(kpi.polaridade)}
          formatarValor={(valor) => formatarValorKpi(valor, kpi.unidade)} formatarExato={(valor) => formatarValorExato(valor, kpi.unidade)} />
      )}
    </Cartao>
  )
}
