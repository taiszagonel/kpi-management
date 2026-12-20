import { describe, expect, it } from 'vitest'
import type { Lancamento } from '../types/lancamento'
import { acumuladoPorCompetencia, competenciaAtual, formatarCompetencia, listarCompetencias, saldosPorCompetencia } from './competencia'

const lancamento = (competencia: string, anterior: number, variacao: number): Lancamento => ({
  id: `${competencia}-${anterior}`, kpiId: 'a', data: '2026-12-20T10:00:00.000Z', competencia,
  anterior, variacao, novo: anterior + variacao, observacao: '',
})

describe('competências', () => {
  it('CA-02: lista o mês atual e os 23 anteriores na virada de ano', () => {
    const lista = listarCompetencias(new Date(2026, 1, 15))

    expect(lista).toHaveLength(24)
    expect(lista[0]).toBe('2026-02')
    expect(lista[1]).toBe('2026-01')
    expect(lista[2]).toBe('2025-12')
    expect(lista[23]).toBe('2024-03')
    expect(competenciaAtual(new Date(2026, 11, 31))).toBe('2026-12')
  })

  it('formata a competência como MM/AAAA', () => {
    expect(formatarCompetencia('2026-03')).toBe('03/2026')
  })

  it('CA-04: soma o saldo de cada mês, em ordem de competência', () => {
    const saldos = saldosPorCompetencia([
      lancamento('2026-12', 0, 100),
      lancamento('2026-11', 100, 0.1),
      lancamento('2026-12', 100.1, -20.3),
      lancamento('2026-11', 79.8, 0.2),
    ])

    expect(saldos).toEqual([{ competencia: '2026-11', valor: 0.3 }, { competencia: '2026-12', valor: 79.7 }])
  })

  it('CA-04: aceita saldo mensal negativo', () => {
    expect(saldosPorCompetencia([lancamento('2026-12', 10, -30)])).toEqual([{ competencia: '2026-12', valor: -30 }])
  })

  it('CA-06: acumula em ordem de competência com ajuste retroativo', () => {
    const acumulado = acumuladoPorCompetencia(50, [
      lancamento('2026-12', 50, 100),
      lancamento('2026-10', 150, 25),
      lancamento('2026-12', 175, -20),
    ])

    expect(acumulado).toEqual([{ competencia: '2026-10', valor: 75 }, { competencia: '2026-12', valor: 155 }])
  })
})
