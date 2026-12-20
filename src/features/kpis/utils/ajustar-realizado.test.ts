import { beforeEach, describe, expect, it } from 'vitest'
import { criarKpiTeste } from '@/testing/fabrica-kpi'
import { colecaoLancamentos } from '../data/colecao-lancamentos'
import { ajustarRealizado, calcularAjuste } from './ajustar-realizado'

const lancamentos = () => colecaoLancamentos.listar().map(({ competencia, anterior, variacao, novo }) => [competencia, anterior, variacao, novo])

describe('calcularAjuste', () => {
  it('CA-07: soma ao incrementar e subtrai ao decrementar, com resultado negativo e decimais arredondados', () => {
    expect(calcularAjuste(10, 5, 'incrementar')).toEqual({ variacao: 5, novo: 15 })
    expect(calcularAjuste(10, 4, 'decrementar')).toEqual({ variacao: -4, novo: 6 })
    expect(calcularAjuste(2, 5, 'decrementar').novo).toBe(-3)
    expect(calcularAjuste(0.1, 0.2, 'incrementar').novo).toBe(0.3)
  })
})

describe('ajustarRealizado', () => {
  beforeEach(() => colecaoLancamentos.reiniciar())

  it('CA-07: lança na competência escolhida, com o anterior e o novo da competência', () => {
    const kpi = criarKpiTeste()

    ajustarRealizado(kpi, { quantidade: 3, sentido: 'incrementar', competencia: '2026-12' })
    ajustarRealizado(kpi, { quantidade: 2, sentido: 'incrementar', competencia: '2026-11' })
    ajustarRealizado(kpi, { quantidade: 1, sentido: 'decrementar', competencia: '2026-12' })

    expect(lancamentos()).toEqual([['2026-12', 0, 3, 3], ['2026-11', 0, 2, 2], ['2026-12', 3, -1, 2]])
    expect(colecaoLancamentos.listar()[0]).toMatchObject({ kpiId: kpi.id, observacao: '' })
    expect(Number.isNaN(Date.parse(colecaoLancamentos.listar()[0].data))).toBe(false)
  })

  describe('quanto menos, melhor', () => {
    const kpi = criarKpiTeste({ polaridade: 'Quanto menos, melhor', unidade: 'dias', meta: 5 })

    it('CA-07: substitui o valor da competência e registra o anterior da competência', () => {
      ajustarRealizado(kpi, { quantidade: 4, sentido: 'incrementar', competencia: '2026-12' })
      ajustarRealizado(kpi, { quantidade: 3, sentido: 'incrementar', competencia: '2026-12' })
      ajustarRealizado(kpi, { quantidade: 9, sentido: 'incrementar', competencia: '2026-11' })

      expect(lancamentos()).toEqual([['2026-12', 0, 4, 4], ['2026-12', 4, -1, 3], ['2026-11', 0, 9, 9]])
    })

    it('CA-07: grava o primeiro lançamento zero, mas não repete o mesmo valor', () => {
      ajustarRealizado(kpi, { quantidade: 0, sentido: 'incrementar', competencia: '2026-12' })
      ajustarRealizado(kpi, { quantidade: 0, sentido: 'incrementar', competencia: '2026-12' })

      expect(lancamentos()).toEqual([['2026-12', 0, 0, 0]])
    })
  })
})
