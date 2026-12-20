import type { Kpi } from '../types/kpi'
import type { Lancamento } from '../types/lancamento'
import { apurar } from './apurar'
import { saldosPorCompetencia } from './competencia'
import { periodoDe } from './periodo'

export type PontoPeriodo = { rotulo: string; realizado: number }

/** Um ponto por período com lançamento, em ordem, com o realizado consolidado do período (sem acumular). */
export function evolucaoPorPeriodo(kpi: Kpi, lancamentos: readonly Lancamento[]): PontoPeriodo[] {
  const inicios = new Set(saldosPorCompetencia([...lancamentos]).map(({ competencia }) => periodoDe(kpi.periodicidade, competencia).inicio))
  return [...inicios].sort().flatMap((inicio) => {
    const { realizado, periodo } = apurar(kpi, lancamentos, inicio)
    return realizado === null ? [] : [{ rotulo: periodo, realizado }]
  })
}
