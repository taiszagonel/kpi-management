import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { afterEach, expect, it } from 'vitest'
import { AppShell } from './app-shell'

afterEach(() => localStorage.clear())

function abrir() {
  render(<MemoryRouter><AppShell>conteúdo</AppShell></MemoryRouter>)
}

it('mostra o menu principal e o conteúdo, com o logo levando ao início', () => {
  abrir()

  expect(screen.getByRole('navigation', { name: 'Principal' })).toBeVisible()
  expect(screen.getByRole('link', { name: 'FI Group' })).toHaveAttribute('href', '/')
  expect(screen.getByText('conteúdo')).toBeVisible()
})

it('CA-03.07: troca o logo ao recolher', async () => {
  abrir()
  expect(screen.getByRole('img', { name: 'FI Group' })).toHaveAttribute('viewBox', '118 280 843 590')

  await userEvent.click(screen.getByRole('button', { name: 'Recolher menu' }))

  expect(screen.getByRole('img', { name: 'FI Group' })).toHaveAttribute('viewBox', '0 0 400 592')
  expect(screen.getByRole('button', { name: 'Expandir menu' })).toBeVisible()
})

it('mostra a marca da empresa como fundo decorativo do conteúdo, atrás dele', () => {
  const { container } = render(<MemoryRouter><AppShell>conteúdo</AppShell></MemoryRouter>)

  const marca = container.querySelector('main [data-testid="marca-dagua"]')
  expect(marca).toBeInTheDocument()
  expect(marca).toHaveAttribute('aria-hidden', 'true')
  expect(screen.getAllByRole('img', { name: 'FI Group' })).toHaveLength(1)
})
