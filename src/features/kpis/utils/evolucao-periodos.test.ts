import { describe, expect, it } from 'vitest'
import { criarKpiTeste } from '@/testing/fabrica-kpi'
import type { Lancamento } from '../types/lancamento'
import { evolucaoPorPeriodo } from './evolucao-periodos'

const lancar = (competencia: string, variacao: number): Lancamento =>
  ({ id: competencia + variacao, kpiId: 'k', data: '2026-12-01T00:00:00Z', competencia, anterior: 0, variacao, novo: variacao, observacao: '' })

describe('evolucaoPorPeriodo', () => {
  it('CA-10: um ponto por período, consolidado e sem acumular', () => {
    const kpi = { ...criarKpiTeste({ periodicidade: 'Trimestral' }), id: 'k' }
    const lancamentos = [lancar('2026-11', 2), lancar('2026-05', 1), lancar('2026-06', 3), lancar('2026-12', 1)]

    expect(evolucaoPorPeriodo(kpi, lancamentos)).toEqual([{ rotulo: '2º tri/2026', realizado: 4 }, { rotulo: '4º tri/2026', realizado: 3 }])
  })

  it('CA-10: sem lançamentos, não há pontos', () => {
    expect(evolucaoPorPeriodo(criarKpiTeste(), [])).toEqual([])
  })
})
