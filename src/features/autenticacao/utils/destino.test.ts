import { expect, it } from 'vitest'
import { destinoSeguro } from './destino'

it.each([
  ['/kpis', '/kpis'],
  ['/kpis/kpi-1?aba=historico', '/kpis/kpi-1?aba=historico'],
  [null, '/'],
  ['', '/'],
  ['https://externo.com', '/'],
  ['//externo.com', '/'],
  ['/\\externo.com', '/'],
  ['/login', '/'],
])('CA-02: o destino %s leva a %s', (valor, esperado) => {
  expect(destinoSeguro(valor)).toBe(esperado)
})
