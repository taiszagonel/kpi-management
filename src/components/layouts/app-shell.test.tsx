import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { expect, it } from 'vitest'
import { AppShell } from './app-shell'

it('mostra o logo da FI no cabeçalho, com link para o início', () => {
  render(<MemoryRouter><AppShell>conteúdo</AppShell></MemoryRouter>)

  const link = screen.getByRole('link', { name: 'FI KPI' })

  expect(link).toHaveAttribute('href', '/')
  expect(link.querySelector('image')).toHaveAttribute('href', expect.stringContaining('logo-azul'))
})
