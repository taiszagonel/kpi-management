import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it, vi } from 'vitest'
import { Botao, Cartao } from '@/components/design-system'
import { IconeExpandir, IconeInsight } from '@/components/icons'

it('CA-01.01: nomeia a região pelo título e aciona as ações por teclado', async () => {
  const aoExpandir = vi.fn()
  const aoInsight = vi.fn()
  const acoes = (
    <>
      <Botao variante="fantasma" tamanho="icone" aria-label="Ver insight" onClick={aoInsight}><IconeInsight aria-hidden /></Botao>
      <Botao variante="fantasma" tamanho="icone" aria-label="Expandir" onClick={aoExpandir}><IconeExpandir aria-hidden /></Botao>
    </>
  )
  render(<Cartao titulo="Tendência de acessos" acoes={acoes}>Conteúdo</Cartao>)

  expect(screen.getByRole('region', { name: 'Tendência de acessos' })).toHaveTextContent('Conteúdo')
  expect(screen.getByRole('heading', { level: 3, name: 'Tendência de acessos' })).toBeInTheDocument()
  await userEvent.tab()
  await userEvent.keyboard('{Enter}')
  await userEvent.tab()
  await userEvent.keyboard('{Enter}')

  expect(aoInsight).toHaveBeenCalledOnce()
  expect(aoExpandir).toHaveBeenCalledOnce()
})

it('CA-01.02: não mostra cabeçalho sem título nem ações', () => {
  render(<Cartao>Só conteúdo</Cartao>)

  expect(screen.queryByRole('heading')).not.toBeInTheDocument()
  expect(screen.queryByRole('region')).not.toBeInTheDocument()
  expect(screen.getByText('Só conteúdo')).toBeInTheDocument()
})
