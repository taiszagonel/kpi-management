import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { expect, it } from 'vitest'
import { SecaoBarraLateral } from './secao-barra-lateral'

it('mostra a barra expandida e a recolhida, e os links de exemplo não navegam', async () => {
  render(<MemoryRouter><SecaoBarraLateral /></MemoryRouter>)

  expect(screen.getByRole('navigation', { name: 'Exemplo expandida' })).toBeVisible()
  expect(screen.getByRole('navigation', { name: 'Exemplo recolhida' })).toBeVisible()
  await userEvent.click(screen.getAllByRole('link', { name: /Agenda/ })[0])

  expect(screen.getAllByRole('link', { name: /Agenda/ })[0]).not.toHaveAttribute('aria-current')
})
