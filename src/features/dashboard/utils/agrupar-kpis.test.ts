import { describe, expect, it } from 'vitest'
import { criarKpiTeste } from '@/testing/fabrica-kpi'
import { agruparPor, parCategoria } from './agrupar-kpis'

const CATEGORIAS = ['Resultado', 'Eficiência', 'Qualidade']

describe('agruparPor', () => {
  it('CA-03: agrupa por categoria, com quantidade e percentual, na ordem do cadastro', () => {
    const kpis = [
      criarKpiTeste({ categoria: 'Qualidade' }),
      criarKpiTeste({ categoria: 'Resultado' }),
      criarKpiTeste({ categoria: 'Resultado' }),
      criarKpiTeste({ categoria: 'Resultado' }),
    ]

    expect(agruparPor(kpis, 'categoria', CATEGORIAS)).toEqual([
      { nome: 'Resultado', indice: 0, quantidade: 3, percentual: 75 },
      { nome: 'Qualidade', indice: 2, quantidade: 1, percentual: 25 },
    ])
  })

  it('CA-04: agrupa por periodicidade na ordem da lista e põe valores fora da lista no fim', () => {
    const kpis = [
      criarKpiTeste({ periodicidade: 'Anual' }),
      criarKpiTeste({ periodicidade: 'Semanal' as never }),
      criarKpiTeste({ periodicidade: 'Mensal' }),
    ]

    const grupos = agruparPor(kpis, 'periodicidade', ['Mensal', 'Trimestral', 'Anual'])

    expect(grupos.map(({ nome, indice }) => [nome, indice])).toEqual([['Mensal', 0], ['Anual', 2], ['Semanal', 3]])
  })

  it('devolve lista vazia sem KPIs', () => {
    expect(agruparPor([], 'categoria', CATEGORIAS)).toEqual([])
  })
})

describe('parCategoria', () => {
  it('CA-03: cada categoria tem cor e ícone próprios; acima de 8 a cor repete com outro ícone', () => {
    const pares = Array.from({ length: 24 }, (_, indice) => parCategoria(indice))
    const chaves = pares.map(({ cor, icone }) => `${cor}|${icone.displayName ?? icone.name}`)

    expect(new Set(chaves).size).toBe(24)
    expect(pares[0].tinta).toBe('var(--categoria-1-foreground)')
    expect(pares[8].tinta).toBe('var(--categoria-1-foreground)')
    expect(pares[8].cor).toBe(pares[0].cor)
    expect(pares[8].icone).not.toBe(pares[0].icone)
  })
})
