import { expect, it } from 'vitest'
import { avisoMetaZero, formatarPercentual, formatarValorKpi, pluralizar } from './formatar'

it('escolhe o singular só para 1', () => {
  expect(pluralizar(1, 'categoria', 'categorias')).toBe('categoria')
  expect(pluralizar(0, 'categoria', 'categorias')).toBe('categorias')
})

const normal = (texto: string) => texto.replace(/\s/g, ' ')

it('compacta valores grandes e acompanha a unidade do KPI', () => {
  expect(normal(formatarValorKpi(1200000, 'R$'))).toBe('R$ 1,2 mi')
  expect(formatarValorKpi(42.5, '%')).toBe('42,5%')
  expect(formatarValorKpi(850, 'un.')).toBe('850 un.')
})

it('arredonda o percentual e flexiona o aviso de meta zero', () => {
  expect(formatarPercentual(83.33)).toBe('83%')
  expect(avisoMetaZero(1)).toBe('1 KPI ativo com meta zero')
  expect(avisoMetaZero(2)).toBe('2 KPIs ativos com meta zero')
})
