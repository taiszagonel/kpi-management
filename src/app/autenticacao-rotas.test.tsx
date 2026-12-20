import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { expect, it } from 'vitest'
import { AppProvider } from '@/app/provider'
import { criarRotas } from '@/app/router'
import { paths } from '@/config/paths'
import { iniciarSessao } from '@/features/autenticacao'
import { SENHA_TESTE, USUARIO_TESTE } from '@/testing/credenciais-teste'

function abrir(endereco: string) {
  const router = createMemoryRouter(criarRotas({ exibirDesignSystem: false }), { initialEntries: [endereco] })
  render(
    <AppProvider>
      <RouterProvider router={router} />
    </AppProvider>,
  )
  return router
}

async function preencherEEntrar(usuario = USUARIO_TESTE, senha = SENHA_TESTE) {
  await userEvent.type(await screen.findByLabelText('Usuário'), usuario)
  await userEvent.type(screen.getByLabelText('Senha'), senha)
  await userEvent.click(screen.getByRole('button', { name: 'Entrar' }))
}

it.each([paths.inicio, paths.kpis, '/kpis/kpi-1', paths.unidades, '/endereco-inexistente'])(
  'CA-01: sem sessão, %s leva ao login',
  async (endereco) => {
    const router = abrir(endereco)

    expect(await screen.findByRole('heading', { level: 1, name: 'Acesse sua conta' })).toBeVisible()
    expect(router.state.location.pathname).toBe(paths.login)
    expect(screen.queryByRole('navigation', { name: 'Principal' })).not.toBeInTheDocument()
  },
)

it('CA-02: depois de entrar, abre o endereço pedido antes do login', async () => {
  const router = abrir(paths.kpis)

  await preencherEEntrar()

  expect(await screen.findByRole('heading', { level: 1, name: 'KPIs' })).toBeVisible()
  expect(router.state.location.pathname).toBe(paths.kpis)
})

it('CA-02: sem endereço pedido, entra no Dashboard', async () => {
  abrir(paths.login)

  await preencherEEntrar()

  expect(await screen.findByRole('heading', { level: 1, name: 'Dashboard' })).toBeVisible()
})

it('CA-03: credenciais erradas ficam no login com a mensagem de erro', async () => {
  const router = abrir(paths.inicio)

  await preencherEEntrar(USUARIO_TESTE, 'errada')

  expect(await screen.findByRole('alert')).toHaveTextContent('Usuário ou senha inválidos.')
  expect(router.state.location.pathname).toBe(paths.login)
})

it('CA-04: com sessão, o login leva ao Dashboard', async () => {
  iniciarSessao()
  const router = abrir(paths.login)

  expect(await screen.findByRole('heading', { level: 1, name: 'Dashboard' })).toBeVisible()
  expect(router.state.location.pathname).toBe(paths.inicio)
})

it('CA-05: "Sair" encerra a sessão e volta ao login', async () => {
  iniciarSessao()
  const router = abrir(paths.kpis)

  await userEvent.click(await screen.findByRole('button', { name: 'Sair' }))

  expect(await screen.findByRole('heading', { level: 1, name: 'Acesse sua conta' })).toBeVisible()
  expect(router.state.location.pathname).toBe(paths.login)
  await router.navigate(paths.kpis)
  expect(await screen.findByRole('heading', { level: 1, name: 'Acesse sua conta' })).toBeVisible()
})
