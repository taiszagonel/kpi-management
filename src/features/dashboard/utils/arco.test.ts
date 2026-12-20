import { expect, it } from 'vitest'
import { caminhosMeiaLua } from './arco'

it('CA-03: um item ocupa a meia-lua inteira, da esquerda para a direita', () => {
  expect(caminhosMeiaLua([1])).toEqual(['M -100 0 A 100 100 0 0 1 100 0 L 64 0 A 64 64 0 0 0 -64 0 Z'])
})

it('CA-03: os arcos dividem a meia-lua na proporção das quantidades e se encontram', () => {
  const [primeiro, segundo] = caminhosMeiaLua([3, 1])

  expect(primeiro).toBe('M -100 0 A 100 100 0 0 1 70.71 -70.71 L 45.25 -45.25 A 64 64 0 0 0 -64 0 Z')
  expect(segundo.startsWith('M 70.71 -70.71 A 100 100 0 0 1 100 0')).toBe(true)
})
