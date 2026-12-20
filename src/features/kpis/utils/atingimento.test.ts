import { describe, expect, it } from 'vitest'
import { criarKpiTeste } from '@/testing/fabrica-kpi'
import { calcularAtingimentos } from './atingimento'

const codigos = (kpis: Parameters<typeof calcularAtingimentos>[0]) => calcularAtingimentos(kpis).itens.map(({ kpi }) => kpi.codigo)

describe('calcularAtingimentos', () => {
  it('CA-05: ordena pela distância até 100%, para cima ou para baixo', () => {
    const kpis = [
      criarKpiTeste({ codigo: 'A', meta: 100, realizado: 50 }),
      criarKpiTeste({ codigo: 'B', meta: 100, realizado: 98 }),
      criarKpiTeste({ codigo: 'C', meta: 100, realizado: 103 }),
      criarKpiTeste({ codigo: 'D', meta: 100, realizado: 150 }),
    ]

    expect(codigos(kpis)).toEqual(['B', 'C', 'A', 'D'])
    expect(calcularAtingimentos(kpis).itens[0].percentual).toBe(98)
  })

  it('CA-05: desempata pelo código', () => {
    const kpis = [
      criarKpiTeste({ codigo: 'Z', meta: 10, realizado: 9 }),
      criarKpiTeste({ codigo: 'M', meta: 10, realizado: 11 }),
      criarKpiTeste({ codigo: 'B', meta: 10, realizado: 9 }),
    ]

    expect(codigos(kpis)).toEqual(['B', 'M', 'Z'])
  })

  it('CA-05: trata realizado zero como 0%', () => {
    const { itens } = calcularAtingimentos([criarKpiTeste({ meta: 80, realizado: 0 })])

    expect(itens.map(({ percentual }) => percentual)).toEqual([0])
  })

  it('CA-05: exclui meta zero e conta quantos ficaram de fora', () => {
    const resultado = calcularAtingimentos([criarKpiTeste({ meta: 0, realizado: 5 }), criarKpiTeste({ codigo: 'OK' })])

    expect(resultado.metaZero).toBe(1)
    expect(resultado.itens.map(({ kpi }) => kpi.codigo)).toEqual(['OK'])
  })

  it.each([[4, 120], [5, 100], [6, 80], [12, 0]])('CA-01: quanto menos, melhor com meta 5 e realizado %d dá %d%%', (realizado, esperado) => {
    const kpi = criarKpiTeste({ polaridade: 'Quanto menos, melhor', unidade: 'dias', meta: 5, realizado })

    expect(calcularAtingimentos([kpi]).itens[0].percentual).toBe(esperado)
  })

  it('CA-01: quanto mais, melhor segue realizado ÷ meta', () => {
    expect(calcularAtingimentos([criarKpiTeste({ meta: 5, realizado: 4 })]).itens[0].percentual).toBe(80)
  })

  it('CA-06: deixa de fora o quanto menos, melhor sem lançamento e com realizado 0', () => {
    const kpi = criarKpiTeste({ polaridade: 'Quanto menos, melhor', meta: 5, realizado: 0 })
    const resultado = calcularAtingimentos([kpi])

    expect(resultado).toMatchObject({ itens: [], semApuracao: 1 })
  })
})
