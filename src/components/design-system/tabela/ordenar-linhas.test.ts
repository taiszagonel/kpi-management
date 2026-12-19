import { expect, it } from 'vitest'
import { ordenarLinhas } from './ordenar-linhas'

const valorNome = (linha: { nome: string }) => linha.nome
const valorGasto = (linha: { gasto: number }) => linha.gasto

it('CA-04.01: ordena números e textos sem alterar a lista', () => {
  const lista = [{ nome: 'Órfão', gasto: 10 }, { nome: 'Zeta', gasto: 2 }, { nome: 'Alfa', gasto: 30 }]

  expect(ordenarLinhas(lista, valorGasto, 'crescente').map((l) => l.gasto)).toEqual([2, 10, 30])
  expect(ordenarLinhas(lista, valorGasto, 'decrescente').map((l) => l.gasto)).toEqual([30, 10, 2])
  expect(ordenarLinhas(lista, valorNome, 'crescente').map((l) => l.nome)).toEqual(['Alfa', 'Órfão', 'Zeta'])
  expect(lista.map((l) => l.gasto)).toEqual([10, 2, 30])
})
