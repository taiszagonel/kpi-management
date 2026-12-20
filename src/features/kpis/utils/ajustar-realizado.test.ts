import { beforeEach, describe, expect, it } from 'vitest'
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

  it('CA-04: atualiza o realizado do KPI e grava o lançamento com a observação', () => {
    const kpi = colecaoKpis.listar()[0]

    ajustarRealizado(kpi, 100, 'incrementar', 'Fechamento')

    const [lancamento] = colecaoLancamentos.listar()
    expect(colecaoKpis.listar()[0].realizado).toBe(kpi.realizado + 100)
    expect(lancamento).toMatchObject({ kpiId: kpi.id, anterior: kpi.realizado, variacao: 100, novo: kpi.realizado + 100, observacao: 'Fechamento' })
    expect(Number.isNaN(Date.parse(lancamento.data))).toBe(false)
    colecaoKpis.reiniciar()
  })

  it('CA-04: aplica o ajuste em qualquer status', () => {
    const kpi = criarKpiTeste({ status: 'Inativo', realizado: 1 })
    colecaoKpis.adicionar(kpi)

    ajustarRealizado(kpi, 3, 'decrementar', '')

    expect(colecaoKpis.listar().find(({ id }) => id === kpi.id)?.realizado).toBe(-2)
    colecaoKpis.reiniciar()
  })
})
