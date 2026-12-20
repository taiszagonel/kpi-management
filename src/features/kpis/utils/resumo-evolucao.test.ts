import { describe, expect, it } from 'vitest'
import { atingiuMeta, escalaTendencia, formatarVariacao, variacaoRecente } from './resumo-evolucao'

const ponto = (rotulo: string, realizado: number) => ({ rotulo, realizado })

describe('atingiuMeta', () => {
  it('D-41: "Quanto mais, melhor" atinge com realizado igual ou acima da meta', () => {
    expect([atingiuMeta(10, 10, false), atingiuMeta(11, 10, false), atingiuMeta(9, 10, false)]).toEqual([true, true, false])
  })

  it('D-41: "Quanto menos, melhor" atinge com realizado igual ou abaixo da meta', () => {
    expect([atingiuMeta(10, 10, true), atingiuMeta(9, 10, true), atingiuMeta(11, 10, true)]).toEqual([true, true, false])
  })
})

describe('variacaoRecente', () => {
  it('D-41: compara o último período com o anterior, em %', () => {
    expect(variacaoRecente([ponto('11/2026', 2), ponto('12/2026', 5)])).toEqual({ percentual: 150, anterior: '11/2026' })
  })

  it('D-41: sem período anterior ou com anterior zero, não há variação', () => {
    expect(variacaoRecente([ponto('12/2026', 5)])).toBeNull()
    expect(variacaoRecente([ponto('11/2026', 0), ponto('12/2026', 5)])).toBeNull()
  })
})

describe('formatarVariacao', () => {
  it('D-41: mostra o sinal e uma casa decimal, sem sinal no zero', () => {
    expect([formatarVariacao(9.84), formatarVariacao(-12.8), formatarVariacao(0), formatarVariacao(-0.02)]).toEqual(['+9,8%', '−12,8%', '0%', '0%'])
  })
})

describe('escalaTendencia', () => {
  it('D-41: o eixo cobre realizado e meta, com marcas redondas e crescentes', () => {
    const { marcas, dominio } = escalaTendencia([96400, 131500, 105000])

    expect(marcas).toEqual([80000, 100000, 120000, 140000])
    expect(dominio).toEqual([80000, 140000])
  })

  it('D-41: faixas curtas também ganham marcas redondas, sem casas decimais quebradas', () => {
    expect(escalaTendencia([3, 4]).marcas).toEqual([2.5, 3, 3.5, 4, 4.5])
    expect(escalaTendencia([0.1, 0.4]).marcas).toEqual([0, 0.1, 0.2, 0.3, 0.4, 0.5])
  })

  it('D-41: valores positivos nunca levam o eixo abaixo de zero, e os negativos são cobertos', () => {
    expect(escalaTendencia([1, 2, 3]).dominio[0]).toBeGreaterThanOrEqual(0)
    expect(escalaTendencia([-30, 10]).dominio[0]).toBeLessThanOrEqual(-30)
  })

  it('D-41: valores todos iguais ainda formam um eixo', () => {
    const { dominio } = escalaTendencia([4, 4])

    expect(dominio[0]).toBeLessThan(dominio[1])
    expect(escalaTendencia([0, 0]).dominio[0]).toBe(0)
  })
})
