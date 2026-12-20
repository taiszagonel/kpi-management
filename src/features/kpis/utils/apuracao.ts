import { colecaoLancamentos } from '../data/colecao-lancamentos'
import type { Kpi } from '../types/kpi'
import { ehMenorMelhor } from './polaridade'

/** "Quanto menos, melhor" com realizado 0 e sem lançamento ainda não foi apurado: o 0 seria o melhor resultado. */
export const temApuracao = (kpi: Kpi) =>
  !ehMenorMelhor(kpi.polaridade) || kpi.realizado !== 0 || colecaoLancamentos.listar().some(({ kpiId }) => kpiId === kpi.id)
