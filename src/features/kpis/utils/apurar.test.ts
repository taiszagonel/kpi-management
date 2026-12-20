import { describe, expect, it } from 'vitest'
import { criarKpiTeste } from '@/testing/fabrica-kpi'
import type { Lancamento } from '../types/lancamento'
import { apurar } from './apurar'

const lancar = (kpiId: string, competencia: string, variacao: number): Lancamento =>
  ({ id: `${kpiId}-${competencia}-${variacao}`, kpiId, data: '2026-12-01T00:00:00Z', competencia, anterior: 0, variacao, novo: variacao, observacao: '' })

describe('apurar', () => {
  it('CA-02: consolida só as competências do período, pelo método do KPI', () => {
    const base = { periodicidade: 'Trimestral' as const }
    const kpi = criarKpiTeste(base)
    const lancamentos = [lancar(kpi.id, '2026-09', 50), lancar(kpi.id, '2026-10', 2), lancar(kpi.id, '2026-12', 4), lancar(kpi.id, '2026-12', 2)]

    expect(apurar(kpi, lancamentos, '2026-11').realizado).toBe(8)
    expect(apurar({ ...kpi, consolidacao: 'Média' }, lancamentos, '2026-11').realizado).toBe(4)
    expect(apurar({ ...kpi, consolidacao: 'Último valor' }, lancamentos, '2026-11').realizado).toBe(6)
  })

  it('CA-02: ignora os lançamentos de outros KPIs e informa o rótulo do período', () => {
    const kpi = criarKpiTeste()

    const apurado = apurar(kpi, [lancar('outro', '2026-12', 9), lancar(kpi.id, '2026-12', 3)], '2026-12')

    expect(apurado).toMatchObject({ realizado: 3, periodo: '12/2026' })
  })

  it('CA-03: um novo período começa em 0, sem os lançamentos do anterior', () => {
    const kpi = criarKpiTeste({ meta: 4 })
    const lancamentos = [lancar(kpi.id, '2026-12', 3)]

    expect(apurar(kpi, lancamentos, '2026-12').realizado).toBe(3)
    expect(apurar(kpi, lancamentos, '2027-01').realizado).toBe(0)
  })

  it('CA-04: sem lançamento no período, "mais" vale 0 e "menos" fica sem apuração', () => {
    expect(apurar(criarKpiTeste(), [], '2026-12').realizado).toBe(0)
    expect(apurar(criarKpiTeste({ polaridade: 'Quanto menos, melhor' }), [], '2026-12').realizado).toBeNull()
  })
})
