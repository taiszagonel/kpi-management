import { describe, expect, it } from 'vitest'
import { calcularEscala, compararComAnterior, formatarMesAbreviado, resumirSaldos } from './resumo-competencia'

const SALDOS = [
  { competencia: '2026-10', valor: 100 },
  { competencia: '2026-11', valor: -40 },
  { competencia: '2026-12', valor: 90 },
]

describe('resumo por competência (D-15)', () => {
  it('calcula total, média e a competência de maior valor', () => {
    expect(resumirSaldos(SALDOS)).toEqual({ total: 150, media: 50, maior: SALDOS[0], menor: SALDOS[1] })
  })

  it('soma decimais sem resíduo de ponto flutuante', () => {
    expect(resumirSaldos([{ competencia: '2026-11', valor: 0.1 }, { competencia: '2026-12', valor: 0.2 }]).total).toBe(0.3)
  })

  it('compara com a competência anterior e devolve nulo na primeira', () => {
    expect(compararComAnterior(SALDOS, 2)).toEqual({ diferenca: 130, anterior: '2026-11' })
    expect(compararComAnterior(SALDOS, 0)).toBeNull()
  })

  it('abrevia o mês com o ano em dois dígitos', () => {
    expect(formatarMesAbreviado('2026-01')).toBe('jan/26')
  })

  it('a escala usa marcas redondas, inclui o zero e cobre os negativos', () => {
    expect(calcularEscala([82400, 148600]).marcas).toEqual([0, 40000, 80000, 120000, 160000])
    const { marcas, minimo, maximo } = calcularEscala([100, -40])
    expect(marcas).toContain(0)
    expect(minimo).toBeLessThanOrEqual(-40)
    expect(maximo).toBeGreaterThanOrEqual(100)
  })

  it('a escala tem altura mesmo quando todos os saldos são zero', () => {
    const { minimo, maximo } = calcularEscala([0, 0])
    expect(maximo).toBeGreaterThan(minimo)
  })
})
