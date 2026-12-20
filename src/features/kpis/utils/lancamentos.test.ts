import { beforeEach, describe, expect, it } from 'vitest'
import { colecaoLancamentos } from '../data/colecao-lancamentos'
import { registrarMudanca, removerLancamentos } from './lancamentos'

describe('lançamentos', () => {
  beforeEach(() => colecaoLancamentos.reiniciar())

  it('CA-07: registra a mudança com a variação arredondada', () => {
    registrarMudanca({ kpiId: 'a', anterior: 0.1, novo: 0.3, competencia: '2026-12' }, 'Edição')

    expect(colecaoLancamentos.listar()[0]).toMatchObject({ kpiId: 'a', competencia: '2026-12', variacao: 0.2, novo: 0.3, observacao: 'Edição' })
  })

  it('CA-07: não registra quando o realizado não mudou', () => {
    registrarMudanca({ kpiId: 'a', anterior: 5, novo: 5, competencia: '2026-12' }, 'Edição')

    expect(colecaoLancamentos.listar()).toHaveLength(0)
  })

  it('CA-07: remove só os lançamentos do KPI', () => {
    registrarMudanca({ kpiId: 'a', anterior: 0, novo: 1, competencia: '2026-12' }, '')
    registrarMudanca({ kpiId: 'b', anterior: 0, novo: 1, competencia: '2026-12' }, '')

    removerLancamentos('a')

    expect(colecaoLancamentos.listar().map(({ kpiId }) => kpiId)).toEqual(['b'])
  })
})
