import { expect, it } from 'vitest'
import { formatarPercentual, formatarValorExato, formatarValorKpi } from './formatar-kpi'

const normal = (texto: string) => texto.replace(/\s/g, ' ')

it('compacta valores grandes e acompanha a unidade do KPI', () => {
  expect(normal(formatarValorKpi(1200000, 'R$'))).toBe('R$ 1,2 mi')
  expect(formatarValorKpi(42.5, '%')).toBe('42,5%')
  expect(formatarValorKpi(850, 'un.')).toBe('850 un.')
})

it('mostra o valor inteiro, sem compactar, com a unidade do KPI', () => {
  expect(normal(formatarValorExato(1234567.5, 'R$'))).toBe('R$ 1.234.567,5')
  expect(formatarValorExato(-3, '%')).toBe('-3%')
  expect(formatarValorExato(850, 'un.')).toBe('850 un.')
})

it('arredonda o percentual', () => {
  expect(formatarPercentual(83.33)).toBe('83%')
})
