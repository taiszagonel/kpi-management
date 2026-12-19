import { expect, it } from 'vitest'
import { formatarRazao, razaoContraste } from './contraste'

it('DS-04: calcula a razão de contraste do guia da marca', () => {
  expect(razaoContraste('#ffffff', '#374a66')).toBeCloseTo(9.0, 1)
  expect(razaoContraste('#374a66', '#efac14')).toBeCloseTo(4.53, 2)
  expect(razaoContraste('#efac14', '#ffffff')).toBeCloseTo(1.98, 2)
})

it('DS-04: não depende da ordem das cores e formata em português', () => {
  expect(razaoContraste('#000000', '#ffffff')).toBe(razaoContraste('#ffffff', '#000000'))
  expect(formatarRazao(4.5277)).toBe('4,53:1')
})
