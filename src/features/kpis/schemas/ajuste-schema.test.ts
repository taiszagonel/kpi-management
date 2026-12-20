import { describe, expect, it } from 'vitest'
import { ajusteSchema, converterQuantidade, criarAjusteSchema } from './ajuste-schema'

const validar = (quantidade: string, competencia = '2026-12') => ajusteSchema.safeParse({ quantidade, competencia })

describe('ajusteSchema', () => {
  it.each(['', '   ', '0', '-3', 'abc'])('CA-03: rejeita valor inválido (%j)', (quantidade) => {
    expect(validar(quantidade).success).toBe(false)
  })

  it('CA-03: pede o realizado do mês quando vazio', () => {
    expect(validar('').error?.issues[0].message).toBe('Realizado do mês é obrigatório')
  })

  it('CA-03: exige a competência', () => {
    const resultado = validar('5', '')

    expect(resultado.success).toBe(false)
    expect(resultado.error?.issues[0].message).toBe('Competência é obrigatória')
  })

  it('aceita inteiros e decimais com vírgula ou ponto', () => {
    expect(validar('5').success).toBe(true)
    expect(converterQuantidade('2,5')).toBe(2.5)
    expect(converterQuantidade('2.5')).toBe(2.5)
  })

  it('CA-03: aceita zero só em quanto menos, melhor', () => {
    const schema = criarAjusteSchema(true)

    expect(schema.safeParse({ quantidade: '0', competencia: '2026-12' }).success).toBe(true)
    expect(schema.safeParse({ quantidade: '-1', competencia: '2026-12' }).success).toBe(false)
    expect(validar('0').success).toBe(false)
  })
})
