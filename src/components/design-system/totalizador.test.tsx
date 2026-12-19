import { render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import { Totalizador } from '@/components/design-system'

it('CA-02.01: informa direção e avaliação em texto', () => {
  render(
    <Totalizador
      rotulo="Custo por aquisição"
      valor="R$ 13,05"
      variacao={{ valor: '5,8%', direcao: 'queda', avaliacao: 'favoravel' }}
      comparacao="vs. período anterior"
    />,
  )

  expect(screen.getByText('Custo por aquisição')).toBeInTheDocument()
  expect(screen.getByText('R$ 13,05')).toBeInTheDocument()
  expect(screen.getByText('em queda 5,8%, favorável')).toHaveClass('sr-only')
  expect(screen.getByText('vs. período anterior')).toBeInTheDocument()
})

it('CA-02.02: omite a etiqueta sem variação', () => {
  render(<Totalizador rotulo="Conversões" valor="9.842" comparacao="vs. período anterior" />)

  expect(screen.getByText('9.842')).toBeInTheDocument()
  expect(screen.queryByText(/favorável|neutra/)).not.toBeInTheDocument()
  expect(screen.queryByText(/em alta|em queda/)).not.toBeInTheDocument()
})
