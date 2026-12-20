import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { RotuloUltimoPonto } from './rotulo-ultimo-ponto'

const desenhar = (index: number) => render(<svg><RotuloUltimoPonto x={200} y={80} index={index} total={3} texto="5 un." /></svg>)

describe('RotuloUltimoPonto', () => {
  it('D-41: põe o valor do último período numa pílula presa ao ponto', () => {
    desenhar(2)

    expect(screen.getByText('5 un.')).toBeInTheDocument()
  })

  it('D-41: não desenha nada nos demais pontos', () => {
    const { container } = desenhar(1)

    expect(container.querySelector('text')).toBeNull()
  })
})
