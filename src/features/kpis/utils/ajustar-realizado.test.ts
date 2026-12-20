import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { criarKpiTeste } from '@/testing/fabrica-kpi'
import { colecaoKpis } from '../data/colecao-kpis'
import { colecaoLancamentos } from '../data/colecao-lancamentos'
import { ajustarRealizado, calcularAjuste } from './ajustar-realizado'

describe('calcularAjuste', () => {
  it('CA-04: soma ao incrementar', () => {
    expect(calcularAjuste(10, 5, 'incrementar')).toEqual({ variacao: 5, novo: 15 })
  })

  it('CA-04: subtrai ao decrementar', () => {
    expect(calcularAjuste(10, 4, 'decrementar')).toEqual({ variacao: -4, novo: 6 })
  })

  it('CA-04: arredonda os decimais', () => {
    expect(calcularAjuste(0.1, 0.2, 'incrementar').novo).toBe(0.3)
  })

  it('CA-04: aceita resultado negativo', () => {
    expect(calcularAjuste(2, 5, 'decrementar').novo).toBe(-3)
  })
})

describe('ajustarRealizado', () => {
  beforeEach(() => colecaoLancamentos.reiniciar())

  it('CA-01: atualiza o realizado do KPI e grava o lançamento com a competência', () => {
    const kpi = colecaoKpis.listar()[0]

    ajustarRealizado(kpi, { quantidade: 100, sentido: 'incrementar', competencia: '2026-10' })

    const [lancamento] = colecaoLancamentos.listar()
    expect(colecaoKpis.listar()[0].realizado).toBe(kpi.realizado + 100)
    expect(lancamento).toMatchObject({ kpiId: kpi.id, anterior: kpi.realizado, variacao: 100, novo: kpi.realizado + 100, competencia: '2026-10', observacao: '' })
    expect(Number.isNaN(Date.parse(lancamento.data))).toBe(false)
    colecaoKpis.reiniciar()
  })

  it('CA-04: aplica o ajuste em qualquer status', () => {
    const kpi = criarKpiTeste({ status: 'Inativo', realizado: 1 })
    colecaoKpis.adicionar(kpi)

    ajustarRealizado(kpi, { quantidade: 3, sentido: 'decrementar', competencia: '2026-12' })

    expect(colecaoKpis.listar().find(({ id }) => id === kpi.id)?.realizado).toBe(-2)
    colecaoKpis.reiniciar()
  })

  describe('quanto menos, melhor', () => {
    const kpi = criarKpiTeste({ polaridade: 'Quanto menos, melhor', unidade: 'dias', meta: 5, realizado: 0 })
    const lancar = (quantidade: number, competencia: string) => {
      const atual = colecaoKpis.listar().find(({ id }) => id === kpi.id) ?? kpi
      ajustarRealizado(atual, { quantidade, sentido: 'incrementar', competencia })
    }
    const realizado = () => colecaoKpis.listar().find(({ id }) => id === kpi.id)?.realizado
    beforeEach(() => colecaoKpis.adicionar(kpi))
    afterEach(() => colecaoKpis.reiniciar())

    it('CA-02: usa a competência mais recente, sem somar os meses', () => {
      lancar(6, '2026-11')
      lancar(4, '2026-12')
      expect(realizado()).toBe(4)

      lancar(9, '2026-10')

      expect(realizado()).toBe(4)
    })

    it('CA-03: substitui o valor do mês e registra o anterior do mês', () => {
      lancar(4, '2026-12')
      lancar(3, '2026-12')

      expect(realizado()).toBe(3)
      expect(colecaoLancamentos.listar().map(({ anterior, variacao, novo }) => [anterior, variacao, novo])).toEqual([[0, 4, 4], [4, -1, 3]])
    })

    it('CA-03: grava o primeiro lançamento zero, mas não repete o mesmo valor', () => {
      lancar(0, '2026-12')
      lancar(0, '2026-12')

      expect(colecaoLancamentos.listar()).toHaveLength(1)
      expect(colecaoLancamentos.listar()[0]).toMatchObject({ anterior: 0, novo: 0, variacao: 0 })
    })
  })
})
