import { beforeEach, describe, expect, it } from 'vitest'
import { colecaoLancamentos } from '../data/colecao-lancamentos'
import type { Lancamento } from '../types/lancamento'
import { excluirLancamento, lancamentosDoKpi, registrarMudanca, removerLancamentos } from './lancamentos'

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

  describe('excluirLancamento', () => {
    const lancar = (id: string, kpiId: string, competencia: string, [anterior, variacao, novo]: number[]) =>
      colecaoLancamentos.adicionar({ id, kpiId, competencia, anterior, variacao, novo, data: '2026-12-20T10:00:00.000Z', observacao: '' } satisfies Lancamento)
    const triplas = (kpiId: string, competencia: string) =>
      lancamentosDoKpi(kpiId).filter((item) => item.competencia === competencia).map(({ id, anterior, variacao, novo }) => [id, anterior, variacao, novo])
    const preparar = (serie: number[][]) => {
      serie.forEach((tripla, indice) => lancar(`l${indice}`, 'a', '2026-12', tripla))
      lancar('o', 'a', '2026-11', [0, 9, 9])
      lancar('b', 'b', '2026-12', [0, 7, 7])
    }

    it.each([
      ['l0', [['l1', 0, 2, 2], ['l2', 2, 3, 5]]],
      ['l1', [['l0', 0, 1, 1], ['l2', 1, 3, 4]]],
      ['l2', [['l0', 0, 1, 1], ['l1', 1, 2, 3]]],
    ])('CA-03.03: refaz os ajustes seguintes em "Quanto mais, melhor" ao excluir %s', (excluido, esperado) => {
      preparar([[0, 1, 1], [1, 2, 3], [3, 3, 6]])

      excluirLancamento({ id: 'a', polaridade: 'Quanto mais, melhor' }, excluido)

      expect(triplas('a', '2026-12')).toEqual(esperado)
      expect(triplas('a', '2026-11')).toEqual([['o', 0, 9, 9]])
      expect(triplas('b', '2026-12')).toEqual([['b', 0, 7, 7]])
    })

    it.each([
      ['l0', [['l1', 0, 4, 4], ['l2', 4, -1, 3]]],
      ['l1', [['l0', 0, 5, 5], ['l2', 5, -2, 3]]],
      ['l2', [['l0', 0, 5, 5], ['l1', 5, -1, 4]]],
    ])('CA-03.03: preserva o novo valor dos seguintes em "Quanto menos, melhor" ao excluir %s', (excluido, esperado) => {
      preparar([[0, 5, 5], [5, -1, 4], [4, -1, 3]])

      excluirLancamento({ id: 'a', polaridade: 'Quanto menos, melhor' }, excluido)

      expect(triplas('a', '2026-12')).toEqual(esperado)
      expect(triplas('a', '2026-11')).toEqual([['o', 0, 9, 9]])
      expect(triplas('b', '2026-12')).toEqual([['b', 0, 7, 7]])
    })

    it.each(['Quanto mais, melhor', 'Quanto menos, melhor'] as const)('CA-03.04: volta ao período sem lançamento em %s', (polaridade) => {
      lancar('unico', 'a', '2026-12', [0, 4, 4])

      excluirLancamento({ id: 'a', polaridade }, 'unico')

      expect(lancamentosDoKpi('a')).toEqual([])
    })
  })
})
