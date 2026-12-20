import { colecaoKpis } from '../data/colecao-kpis'
import type { Kpi } from '../types/kpi'
import { arredondar, registrarMudanca } from './lancamentos'

export type SentidoAjuste = 'incrementar' | 'decrementar'

export function calcularAjuste(anterior: number, quantidade: number, sentido: SentidoAjuste) {
  const variacao = sentido === 'incrementar' ? quantidade : -quantidade
  return { variacao, novo: arredondar(anterior + variacao) }
}

/** Soma ou subtrai `quantidade` do realizado do KPI e registra o lançamento no histórico. */
export function ajustarRealizado(kpi: Kpi, quantidade: number, sentido: SentidoAjuste, observacao: string) {
  const { novo } = calcularAjuste(kpi.realizado, quantidade, sentido)
  colecaoKpis.atualizar(kpi.id, { realizado: novo })
  registrarMudanca({ kpiId: kpi.id, anterior: kpi.realizado, novo }, observacao)
}
