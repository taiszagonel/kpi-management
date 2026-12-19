import { render, screen, waitFor } from '@testing-library/react'
import { createMemoryRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { describe, expect, it } from 'vitest'
import { AppProvider } from '@/app/provider'
import { criarRotas } from '@/app/router'
import { paths } from '@/config/paths'

function abrir(endereco: string, exibirDesignSystem = true) {
  const router = createMemoryRouter(criarRotas({ exibirDesignSystem }), { initialEntries: [endereco] })
  render(
    <AppProvider>
      <RouterProvider router={router} />
    </AppProvider>,
  )
}

describe('rotas', () => {
  it.each([
    [paths.inicio, 'Início'],
    [paths.designSystem, 'Design system'],
    ['/endereco-inexistente', 'Página não encontrada'],
  ])('mostra em %s o título %s na página e na aba', async (endereco, titulo) => {
    abrir(endereco)

    expect(await screen.findByRole('heading', { level: 1, name: titulo })).toBeVisible()
    await waitFor(() => expect(document.title).toBe(`${titulo} | FI KPI`))
  })

  it('não expõe o design system em produção', async () => {
    abrir(paths.designSystem, false)

    expect(await screen.findByRole('heading', { name: 'Página não encontrada' })).toBeVisible()
  })
})
