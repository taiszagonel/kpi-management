import { Cartao } from '@/components/design-system'
import { GraficoArea } from '@/components/design-system/graficos'
import { useLancamentos } from '../hooks/use-lancamentos'
import type { Kpi } from '../types/kpi'
import type { Lancamento } from '../types/lancamento'
import { acumuladoPorCompetencia, formatarCompetencia, saldosPorCompetencia } from '../utils/competencia'
import { formatarValorExato } from '../utils/formatar-kpi'
import { ehMenorMelhor } from '../utils/polaridade'

function montarPontosPorCompetencia(lancamentos: Lancamento[]) {
  const saldos = saldosPorCompetencia(lancamentos)
  return { categorias: saldos.map(({ competencia }) => formatarCompetencia(competencia)), realizados: saldos.map(({ valor }) => valor) }
}

function montarPontos(kpi: Kpi, lancamentos: Lancamento[]) {
  if (lancamentos.length > 0 && ehMenorMelhor(kpi.polaridade)) return montarPontosPorCompetencia(lancamentos)
  if (lancamentos.length > 0) {
    const inicial = lancamentos[0].anterior
    const acumulado = acumuladoPorCompetencia(inicial, lancamentos)
    return {
      categorias: ['Início', ...acumulado.map(({ competencia }) => formatarCompetencia(competencia))],
      realizados: [inicial, ...acumulado.map(({ valor }) => valor)],
    }
  }
  if (kpi.realizado > 0) return { categorias: ['Início', 'Atual'], realizados: [kpi.realizado, kpi.realizado] }
  return { categorias: [] as string[], realizados: [] as number[] }
}

/** Com ajustes, o gráfico parte do valor anterior ao primeiro e avança por competência; sem ajustes, mostra o realizado atual (se > 0) como linha estável. */
export function EvolucaoKpi({ kpi }: { kpi: Kpi }) {
  const lancamentos = useLancamentos(kpi.id)
  const { categorias, realizados } = montarPontos(kpi, lancamentos)
  const series = [
    { id: 'realizado', nome: 'Realizado', valores: realizados },
    { id: 'meta', nome: 'Meta', valores: realizados.map(() => kpi.meta) },
  ]
  return (
    <Cartao titulo="Evolução do realizado" nivelTitulo={2} className="break-inside-avoid">
      <GraficoArea titulo="Evolução do realizado" categorias={categorias} series={series}
        formatarValor={(valor) => formatarValorExato(valor, kpi.unidade)} mensagemVazia="Nenhum ajuste registrado ainda." />
    </Cartao>
  )
}
