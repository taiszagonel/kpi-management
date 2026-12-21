import { describe, expect, it } from 'vitest'
import { criarKpiApuradoTeste } from '@/testing/fabrica-kpi'
import { calcularAtingimentos, percentualAtingimento } from './atingimento'

const codigos = (kpis: Parameters<typeof calcularAtingimentos>[0]) => calcularAtingimentos(kpis).itens.map(({ kpi }) => kpi.codigo)

describe('calcularAtingimentos', () => {
  it('CA-05: ordena pela distância até 100%, para cima ou para baixo', () => {
    const kpis = [
      criarKpiApuradoTeste({ codigo: 'A', meta: 100, realizado: 50 }),
      criarKpiApuradoTeste({ codigo: 'B', meta: 100, realizado: 98 }),
      criarKpiApuradoTeste({ codigo: 'C', meta: 100, realizado: 103 }),
      criarKpiApuradoTeste({ codigo: 'D', meta: 100, realizado: 150 }),
    ]

    expect(codigos(kpis)).toEqual(['B', 'C', 'A', 'D'])
    expect(calcularAtingimentos(kpis).itens[0].percentual).toBe(98)
  })

  it('CA-05: desempata pelo código', () => {
    const kpis = [
      criarKpiApuradoTeste({ codigo: 'Z', meta: 10, realizado: 9 }),
      criarKpiApuradoTeste({ codigo: 'M', meta: 10, realizado: 11 }),
      criarKpiApuradoTeste({ codigo: 'B', meta: 10, realizado: 9 }),
    ]

    expect(codigos(kpis)).toEqual(['B', 'M', 'Z'])
  })

  it('CA-05: trata realizado zero como 0%', () => {
    const { itens } = calcularAtingimentos([criarKpiApuradoTeste({ meta: 80, realizado: 0 })])

    expect(itens.map(({ percentual }) => percentual)).toEqual([0])
  })

  it('CA-05: exclui meta zero e conta quantos ficaram de fora', () => {
    const resultado = calcularAtingimentos([criarKpiApuradoTeste({ meta: 0, realizado: 5 }), criarKpiApuradoTeste({ codigo: 'OK' })])

    expect(resultado.metaZero).toBe(1)
    expect(resultado.itens.map(({ kpi }) => kpi.codigo)).toEqual(['OK'])
  })

  it('CA-01.05: deixa de fora o KPI sem meta', () => {
    const resultado = calcularAtingimentos([criarKpiApuradoTeste({ codigo: 'SM', meta: undefined, realizado: 5 }), criarKpiApuradoTeste({ codigo: 'OK' })])

    expect(resultado.itens.map(({ kpi }) => kpi.codigo)).toEqual(['OK'])
    expect(resultado.semApuracao).toEqual([])
  })

  it.each([[4, 120], [5, 100], [6, 80], [12, 0]])('CA-05: quanto menos, melhor com meta 5 e realizado %d dá %d%%', (realizado, esperado) => {
    const kpi = criarKpiApuradoTeste({ polaridade: 'Quanto menos, melhor', unidade: 'dias', meta: 5, realizado })

    expect(calcularAtingimentos([kpi]).itens[0].percentual).toBe(esperado)
  })

  it('CA-05: quanto mais, melhor usa o realizado do período ÷ meta', () => {
    expect(calcularAtingimentos([criarKpiApuradoTeste({ meta: 4, realizado: 3 })]).itens[0].percentual).toBe(75)
  })

  it('CA-05: separa o quanto menos, melhor sem apuração no período', () => {
    const kpi = criarKpiApuradoTeste({ polaridade: 'Quanto menos, melhor', meta: 5, realizado: null })

    expect(calcularAtingimentos([kpi])).toMatchObject({ itens: [], semApuracao: [kpi] })
  })
})

describe('percentualAtingimento', () => {
  it('D-41: "Quanto mais, melhor" é realizado ÷ meta', () => {
    expect(percentualAtingimento(125, 100, false)).toBe(125)
  })

  it('D-41: "Quanto menos, melhor" é 2 − realizado ÷ meta, com mínimo de 0%', () => {
    expect(percentualAtingimento(80, 100, true)).toBe(120)
    expect(percentualAtingimento(250, 100, true)).toBe(0)
  })
})
