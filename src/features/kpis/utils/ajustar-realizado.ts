import { colecaoKpis } from '../data/colecao-kpis'
import type { Kpi } from '../types/kpi'
import { valorDaCompetencia, valorMaisRecente } from './competencia'
import { arredondar, lancamentosDoKpi, registrarMudanca } from './lancamentos'
import { ehMenorMelhor } from './polaridade'

export type SentidoAjuste = 'incrementar' | 'decrementar'

export function calcularAjuste(anterior: number, quantidade: number, sentido: SentidoAjuste) {
  const variacao = sentido === 'incrementar' ? quantidade : -quantidade
  return { variacao, novo: arredondar(anterior + variacao) }
}

type Ajuste = { quantidade: number; sentido: SentidoAjuste; competencia: string }

/** Substitui o valor da competência; o realizado do KPI passa a ser o da competência mais recente. */
export function lancarValorCompetencia(kpi: Kpi, { quantidade, competencia }: Omit<Ajuste, 'sentido'>, observacao = '') {
  const existentes = lancamentosDoKpi(kpi.id)
  const anterior = valorDaCompetencia(existentes, competencia)
  const jaLancada = existentes.some((lancamento) => lancamento.competencia === competencia)
  registrarMudanca({ kpiId: kpi.id, anterior, novo: quantidade, competencia, gravarSemMudanca: !jaLancada }, observacao)
  colecaoKpis.atualizar(kpi.id, { realizado: valorMaisRecente(lancamentosDoKpi(kpi.id), kpi.realizado) })
}

/** Soma ou subtrai `quantidade` do realizado e registra o lançamento; em "Quanto menos, melhor", substitui o valor do mês. */
export function ajustarRealizado(kpi: Kpi, { quantidade, sentido, competencia }: Ajuste) {
  if (ehMenorMelhor(kpi.polaridade)) return lancarValorCompetencia(kpi, { quantidade, competencia })
  const { novo } = calcularAjuste(kpi.realizado, quantidade, sentido)
  registrarMudanca({ kpiId: kpi.id, anterior: kpi.realizado, novo, competencia }, '')
  colecaoKpis.atualizar(kpi.id, { realizado: novo })
}
