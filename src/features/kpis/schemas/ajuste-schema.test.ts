import { describe, expect, it } from 'vitest'
import { ajusteSchema, converterQuantidade } from './ajuste-schema'

const validar = (quantidade: string) => ajusteSchema.safeParse({ quantidade, observacao: '' })

describe('ajusteSchema', () => {
  it.each(['', '   ', '0', '-3', 'abc'])('CA-05: rejeita vazio, zero, negativo e texto (%j)', (quantidade) => {
    expect(validar(quantidade).success).toBe(false)
  })

  it('CA-05: pede a quantidade quando vazia', () => {
    expect(validar('').error?.issues[0].message).toBe('Quantidade é obrigatória')
  })

  it('aceita inteiros e decimais com vírgula ou ponto', () => {
    expect(validar('5').success).toBe(true)
    expect(converterQuantidade('2,5')).toBe(2.5)
    expect(converterQuantidade('2.5')).toBe(2.5)
  })
})
