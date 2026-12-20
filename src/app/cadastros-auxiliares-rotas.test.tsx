import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { describe, expect, it } from 'vitest'
import { AppProvider } from '@/app/provider'
import { criarRotas } from '@/app/router'
import { paths } from '@/config/paths'
import { iniciarSessao } from '@/features/autenticacao'

function abrir(endereco: string, exibirDesignSystem = true) {
  iniciarSessao()
  const router = createMemoryRouter(criarRotas({ exibirDesignSystem }), { initialEntries: [endereco] })
  render(
    <AppProvider>
      <RouterProvider router={router} />
    </AppProvider>,
  )
}

describe('cadastros auxiliares', () => {
  it('CA-07: Unidades de medida lista os exemplos e abre o formulário em gaveta', async () => {
    abrir(paths.unidades)

    expect(await screen.findByRole('cell', { name: 'R$' })).toBeVisible()
    await userEvent.click(screen.getByRole('button', { name: 'Novo cadastro' }))
    expect(await screen.findByRole('dialog', { name: 'Nova unidade de medida' })).toBeVisible()
  })

  it('CA-07: Categorias lista os exemplos e abre o formulário em gaveta', async () => {
    abrir(paths.categorias)

    expect(await screen.findByRole('cell', { name: 'Eficiência' })).toBeVisible()
    await userEvent.click(screen.getByRole('button', { name: 'Novo cadastro' }))
    expect(await screen.findByRole('dialog', { name: 'Nova categoria' })).toBeVisible()
  })
})
