import { describe, expect, it } from 'vitest'
import { criarKpiTeste } from '@/testing/fabrica-kpi'
import type { Kpi } from '../types/kpi'
import { contaNaMetaFinal, lerPeso, pesoDisponivel, somaPesos } from './pesos'

describe('pesos', () => {
  it('CA-02.04: soma só os KPIs ativos, com meta e peso diferente de zero', () => {
    const kpis = [
      criarKpiTeste({ peso: 30 }),
      criarKpiTeste({ peso: 20.5 }),
      criarKpiTeste({ peso: 10, status: 'Inativo' }),
      criarKpiTeste({ peso: 10, status: 'Stand-by' }),
      criarKpiTeste({ peso: 10, meta: undefined }),
      criarKpiTeste({ peso: 0 }),
    ]

    expect(kpis.map(contaNaMetaFinal)).toEqual([true, true, false, false, false, false])
    expect(somaPesos(kpis)).toBe(50.5)
  })

  it('CA-02.03: o peso disponível desconta os outros KPIs que contam', () => {
    const editado = criarKpiTeste({ peso: 40 })
    const kpis = [editado, criarKpiTeste({ peso: 60 }), criarKpiTeste({ peso: 0.1 })]

    expect(pesoDisponivel(kpis, editado.id)).toBe(39.9)
  })

  it('CA-02.06: lê KPI sem peso como peso 0', () => {
    const gravadoAntes = { ...criarKpiTeste(), peso: undefined } as unknown as Kpi

    expect(lerPeso(gravadoAntes)).toBe(0)
    expect(contaNaMetaFinal(gravadoAntes)).toBe(false)
  })
})
