import { render, screen } from '@testing-library/react'
import { createMemoryRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { expect, it } from 'vitest'
import { AppProvider } from '@/app/provider'
import { criarRotas } from '@/app/router'
import { paths } from '@/config/paths'
import { iniciarSessao } from '@/features/autenticacao'

function abrir(endereco: string) {
  iniciarSessao()
  const router = createMemoryRouter(criarRotas({ exibirDesignSystem: false }), { initialEntries: [endereco] })
  render(
    <AppProvider>
      <RouterProvider router={router} />
    </AppProvider>,
  )
  return router
}

it('CA-01.02: /kpis mostra o cabeçalho e a listagem de KPIs', async () => {
  abrir(paths.kpis)

  expect(await screen.findByRole('heading', { level: 1, name: 'KPIs' })).toBeVisible()
  expect(await screen.findByRole('cell', { name: 'Dúvidas respondidas' })).toBeVisible()
  expect(screen.getByRole('button', { name: 'Novo cadastro' })).toBeVisible()
})

it('CA-01.02: o endereço antigo leva a /kpis', async () => {
  const router = abrir('/cadastros/kpis')

  expect(await screen.findByRole('heading', { level: 1, name: 'KPIs' })).toBeVisible()
  expect(router.state.location.pathname).toBe('/kpis')
})
