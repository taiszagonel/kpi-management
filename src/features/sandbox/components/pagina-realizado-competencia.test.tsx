import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { PaginaRealizadoCompetencia } from './pagina-realizado-competencia'

const variante = (letra: string) => screen.getByRole('region', { name: new RegExp(`^Variante ${letra}`) })

describe('sandbox do realizado por competência', () => {
  beforeEach(() => { render(<PaginaRealizadoCompetencia />) })

  it('mostra as três variantes com os mesmos dados em tabela', () => {
    for (const letra of ['A', 'B', 'C']) {
      expect(within(variante(letra)).getAllByRole('row')).toHaveLength(13)
    }
  })

  it('troca os dados das três variantes pelo cenário', async () => {
    await userEvent.click(screen.getByRole('button', { name: '3 meses' }))
    expect(within(variante('A')).getAllByRole('row')).toHaveLength(4)

    await userEvent.click(screen.getByRole('button', { name: 'Sem ajustes' }))
    expect(screen.getAllByText('Nenhum ajuste registrado ainda.')).toHaveLength(3)
  })

  it('a variante C abre no mês mais recente e detalha o mês escolhido', async () => {
    const card = variante('C')
    expect(within(card).getByRole('button', { name: /^dez\/26/ })).toHaveAttribute('aria-pressed', 'true')

    await userEvent.click(within(card).getByRole('button', { name: /^jan\/26/ }))

    expect(within(card).getByRole('button', { name: /^jan\/26/ })).toHaveAttribute('aria-pressed', 'true')
    expect(within(card).getByText('Primeira competência com ajuste')).toBeVisible()
  })

  it('alterna o tema da área de comparação', async () => {
    await userEvent.click(screen.getByRole('button', { name: 'Ver no tema escuro' }))

    expect(screen.getByTestId('area-sandbox')).toHaveClass('dark')
  })
})
