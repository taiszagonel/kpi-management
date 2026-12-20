import type { Kpi } from '../types/kpi'
import { valorDaCompetencia } from './competencia'
import { arredondar, lancamentosDoKpi, registrarMudanca } from './lancamentos'
import { ehMenorMelhor } from './polaridade'

export type SentidoAjuste = 'incrementar' | 'decrementar'

export function calcularAjuste(anterior: number, quantidade: number, sentido: SentidoAjuste) {
  const variacao = sentido === 'incrementar' ? quantidade : -quantidade
  return { variacao, novo: arredondar(anterior + variacao) }
}

type Ajuste = { quantidade: number; sentido: SentidoAjuste; competencia: string }

/** Lança na competência: soma ou subtrai `quantidade` do valor dela; em "Quanto menos, melhor", substitui o valor do mês. */
export function ajustarRealizado(kpi: Kpi, { quantidade, sentido, competencia }: Ajuste) {
  const existentes = lancamentosDoKpi(kpi.id)
  const anterior = valorDaCompetencia(existentes, competencia)
  const menorMelhor = ehMenorMelhor(kpi.polaridade)
  const novo = menorMelhor ? quantidade : calcularAjuste(anterior, quantidade, sentido).novo
  const jaLancada = existentes.some((lancamento) => lancamento.competencia === competencia)
  registrarMudanca({ kpiId: kpi.id, anterior, novo, competencia, gravarSemMudanca: menorMelhor && !jaLancada }, '')
}
