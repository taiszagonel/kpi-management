import { describe, expect, it } from 'vitest'
import { compararComAnterior, formatarMes, resumirSaldos } from './resumo-saldos'

const SALDOS = [
  { competencia: '2026-10', valor: 100 },
  { competencia: '2026-11', valor: -40 },
  { competencia: '2026-12', valor: 90 },
]

describe('resumo dos saldos', () => {
  it('calcula total, média e a competência de maior valor', () => {
    expect(resumirSaldos(SALDOS)).toEqual({ total: 150, media: 50, melhor: SALDOS[0] })
  })

  it('compara com a competência anterior e devolve nulo na primeira', () => {
    expect(compararComAnterior(SALDOS, 2)).toEqual({ diferenca: 130, anterior: '2026-11' })
    expect(compararComAnterior(SALDOS, 0)).toBeNull()
  })

  it('abrevia o mês com o ano em dois dígitos', () => {
    expect(formatarMes('2026-01')).toBe('jan/26')
    expect(formatarMes('2025-12')).toBe('dez/25')
  })
})
