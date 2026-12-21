import { describe, expect, it } from 'vitest'
import { criarKpiTeste } from '@/testing/fabrica-kpi'
import type { Kpi } from '../types/kpi'
import type { Lancamento } from '../types/lancamento'
import { calcularMetaFinal } from './meta-final'

const COMPETENCIA = '2026-12'
const lancar = (kpiId: string, novo: number): Lancamento => ({
  id: `l-${kpiId}`, kpiId, data: '2026-12-10T10:00:00.000Z', competencia: COMPETENCIA, anterior: 0, variacao: novo, novo, observacao: '',
})
const anual = (peso: number, extra = {}) => criarKpiTeste({ periodicidade: 'Anual', meta: 100, peso, ...extra })
const calcular = (kpis: Kpi[], lancamentos: Lancamento[]) => calcularMetaFinal(kpis, lancamentos, COMPETENCIA)

describe('calcularMetaFinal', () => {
  it('CA-03.02: pondera o atingimento do ano pelos pesos', () => {
    const [a, b] = [anual(60), anual(40)]
    const resultado = calcular([a, b], [lancar(a.id, 120), lancar(b.id, 50)])

    expect(resultado).toMatchObject({ situacao: 'calculada', resultado: 92, atingiu: true })
    expect(resultado.situacao === 'calculada' && resultado.itens.map(({ atingimento }) => atingimento)).toEqual([120, 50])
  })

  it('CA-03.02: não limita atingimentos acima de 100%', () => {
    const a = anual(100)

    expect(calcular([a], [lancar(a.id, 300)])).toMatchObject({ resultado: 300 })
  })

  it('CA-03.02: considera atingida a partir de 80%', () => {
    const [a, b] = [anual(70), anual(30)]

    expect(calcular([a, b], [lancar(a.id, 80), lancar(b.id, 80)])).toMatchObject({ resultado: 80, atingiu: true })
    expect(calcular([a, b], [lancar(a.id, 70), lancar(b.id, 90)])).toMatchObject({ resultado: 76, atingiu: false })
  })

  it('CA-03.02: usa o acumulado do ano dos KPIs não anuais', () => {
    const mensal = criarKpiTeste({ meta: 10, peso: 100 })

    expect(calcular([mensal], [lancar(mensal.id, 60)])).toMatchObject({ resultado: 50 })
  })

  it('CA-03.03: deixa de fora KPIs que não contam', () => {
    const contam = [anual(50), anual(50)]
    const fora = [anual(10, { status: 'Inativo' }), anual(10, { meta: undefined }), anual(0)]
    const resultado = calcular([...contam, ...fora], [])

    expect(resultado.situacao === 'calculada' && resultado.itens).toHaveLength(2)
  })

  it('CA-03.04: não calcula com pesos abaixo de 100%', () => {
    expect(calcular([anual(70)], [])).toEqual({ situacao: 'pesos-incompletos', soma: 70 })
  })

  it('CA-03.05: conta 0% para Quanto menos, melhor sem lançamento no ano', () => {
    const menos = anual(40, { polaridade: 'Quanto menos, melhor' })
    const mais = anual(60)
    const resultado = calcular([menos, mais], [lancar(mais.id, 100)])

    expect(resultado).toMatchObject({ resultado: 60 })
    expect(resultado.situacao === 'calculada' && resultado.itens[0].atingimento).toBe(0)
  })

  it('CA-03.02: KPI com meta zero entra com 0%', () => {
    const a = anual(100, { meta: 0 })

    expect(calcular([a], [lancar(a.id, 5)])).toMatchObject({ resultado: 0 })
  })
})
