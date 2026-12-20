import { expect, it } from 'vitest'
import { avisoMetaZero, pluralizar } from './formatar'

it('escolhe o singular só para 1', () => {
  expect(pluralizar(1, 'categoria', 'categorias')).toBe('categoria')
  expect(pluralizar(0, 'categoria', 'categorias')).toBe('categorias')
})

it('flexiona o aviso de meta zero', () => {
  expect(avisoMetaZero(1)).toBe('1 KPI ativo com meta zero')
  expect(avisoMetaZero(2)).toBe('2 KPIs ativos com meta zero')
})
