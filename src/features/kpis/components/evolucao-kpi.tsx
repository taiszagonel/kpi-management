import { Cartao } from '@/components/design-system'
import { GraficoArea } from '@/components/design-system/graficos'
import { BotaoExportarGrafico } from './botao-exportar-grafico'
import { useLancamentos } from '../hooks/use-lancamentos'
import type { Kpi } from '../types/kpi'
import { evolucaoPorPeriodo } from '../utils/evolucao-periodos'
import { nomeArquivoGrafico } from '../utils/nome-arquivo-grafico'
import { formatarValorExato } from '../utils/formatar-kpi'

/** Um ponto por período da periodicidade com lançamento, com o realizado do período contra a meta. */
export function EvolucaoKpi({ kpi }: { kpi: Kpi }) {
  const pontos = evolucaoPorPeriodo(kpi, useLancamentos(kpi.id))
  const series = [
    { id: 'realizado', nome: 'Realizado', valores: pontos.map(({ realizado }) => realizado) },
    { id: 'meta', nome: 'Meta', valores: pontos.map(() => kpi.meta) },
  ]
  return (
    <Cartao titulo="Evolução do realizado" nivelTitulo={2} className="break-inside-avoid"
      acoes={<BotaoExportarGrafico titulo="Evolução do realizado" nomeArquivo={nomeArquivoGrafico(kpi.codigo, 'Evolução do realizado')} desativado={pontos.length === 0} />}>
      <GraficoArea titulo="Evolução do realizado" categorias={pontos.map(({ rotulo }) => rotulo)} series={series}
        formatarValor={(valor) => formatarValorExato(valor, kpi.unidade)} mensagemVazia="Nenhum ajuste registrado ainda." />
    </Cartao>
  )
}
