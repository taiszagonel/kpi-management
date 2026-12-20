import { render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import { RotuloColuna } from './rotulo-coluna'

const formatar = (valor: number) => `R$ ${valor}`
const desenhar = (altura: number, valor?: number) =>
  render(<svg><RotuloColuna x={10} y={100} width={20} height={altura} value={valor} formatarValor={formatar} /></svg>)

it('escreve o valor positivo acima da coluna, centralizado', () => {
  desenhar(50, 80)
  expect(screen.getByText('R$ 80')).toHaveAttribute('x', '20')
  expect(screen.getByText('R$ 80')).toHaveAttribute('y', '92')
})

it('escreve o valor negativo abaixo da coluna, com altura positiva ou negativa', () => {
  desenhar(50, -80)
  desenhar(-50, -80)
  expect(screen.getAllByText('R$ -80').map((texto) => texto.getAttribute('y'))).toEqual(['166', '116'])
})

it('não desenha nada sem valor', () => {
  const { container } = desenhar(50)
  expect(container.querySelector('text')).toBeNull()
})
