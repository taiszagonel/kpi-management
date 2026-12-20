import { render, screen } from '@testing-library/react'
import { createMemoryRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { expect, it } from 'vitest'
import { AppProvider } from '@/app/provider'
import { criarRotas } from '@/app/router'
import { paths } from '@/config/paths'

it('/cadastros/kpis mostra o cabeçalho e a listagem de KPIs', async () => {
  const router = createMemoryRouter(criarRotas({ exibirDesignSystem: false }), { initialEntries: [paths.kpis] })
  render(
    <AppProvider>
      <RouterProvider router={router} />
    </AppProvider>,
  )

  expect(await screen.findByRole('heading', { level: 1, name: 'KPIs' })).toBeVisible()
  expect(await screen.findByRole('cell', { name: 'Dúvidas respondidas' })).toBeVisible()
  expect(screen.getByRole('button', { name: 'Novo cadastro' })).toBeVisible()
})
