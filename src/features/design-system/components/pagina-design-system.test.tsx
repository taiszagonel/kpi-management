import { render as renderizar, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { PaginaDesignSystem } from './pagina-design-system'

const render = (elemento: React.ReactElement) => renderizar(<MemoryRouter>{elemento}</MemoryRouter>)

beforeEach(() => {
  const contexto = { fillStyle: '', fillRect: vi.fn(), getImageData: () => ({ data: [250, 250, 250, 255] }) }
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(contexto as never)
})
afterEach(() => vi.restoreAllMocks())

it('DS-05: troca o tema só da área da página', async () => {
  render(<PaginaDesignSystem />)
  const area = screen.getByTestId('area-tema')
  expect(area).not.toHaveClass('dark')

  await userEvent.click(screen.getByRole('button', { name: 'Tema escuro da página' }))

  expect(area).toHaveClass('dark')
  expect(document.documentElement).not.toHaveClass('dark')
})

it('DS-06: oferece um link para cada seção da página', () => {
  render(<PaginaDesignSystem />)
  const links = within(screen.getByRole('navigation', { name: 'Seções da página' })).getAllByRole('link')

  expect(links).toHaveLength(12)
  links.forEach((link) => {
    const id = link.getAttribute('href')?.slice(1) ?? ''
    expect(document.getElementById(id)).toBeInTheDocument()
  })
})
