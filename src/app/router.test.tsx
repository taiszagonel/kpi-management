import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { describe, expect, it } from 'vitest'
import { AppProvider } from '@/app/provider'
import { criarRotas } from '@/app/router'
import { paths } from '@/config/paths'
import { iniciarSessao } from '@/features/autenticacao'

function abrir(endereco: string, exibirDesignSystem = true, comSessao = true) {
  if (comSessao) iniciarSessao()
  const router = createMemoryRouter(criarRotas({ exibirDesignSystem }), { initialEntries: [endereco] })
  render(
    <AppProvider>
      <RouterProvider router={router} />
    </AppProvider>,
  )
}

describe('rotas', () => {
  it.each([
    [paths.inicio, 'Dashboard'],
    [paths.designSystem, 'Design system'],
    [paths.sandboxRealizado, 'Realizado por competência'],
    [paths.kpis, 'KPIs'],
    [paths.unidades, 'Unidades'],
    [paths.categorias, 'Categorias'],
    ['/endereco-inexistente', 'Página não encontrada'],
  ])('mostra em %s o título %s na página e na aba', async (endereco, titulo) => {
    abrir(endereco)

    expect(await screen.findByRole('heading', { level: 1, name: titulo })).toBeVisible()
    await waitFor(() => expect(document.title).toBe(`${titulo} | FI KPI`))
  })

  it.each([
    [paths.inicio, 'Dashboard', 'Distribuição dos KPIs ativos e o realizado em relação à meta.', 'Acompanhamento'],
    [paths.kpis, 'KPIs', 'Indicadores acompanhados pela empresa, com unidade e periodicidade.', 'Acompanhamento'],
    [paths.unidades, 'Unidades', 'Unidades de medida usadas para registrar e exibir os KPIs.'],
    [paths.categorias, 'Categorias', 'Agrupamentos usados para classificar os KPIs.'],
  ])('CA-01: mostra em %s (%s) a descrição e a seção no cabeçalho', async (endereco, titulo, descricao, secao = 'Cadastros') => {
    abrir(endereco)

    const cabecalho = (await screen.findByRole('heading', { level: 1, name: titulo })).closest('header')
    expect(cabecalho).toHaveTextContent(secao)
    expect(cabecalho).toHaveTextContent(descricao)
  })

  it('CA-10: abre o relatório do KPI com "<código> — <nome>" na aba', async () => {
    abrir('/kpis/kpi-1')

    expect(await screen.findByRole('heading', { level: 1, name: 'Dúvidas respondidas' })).toBeVisible()
    await waitFor(() => expect(document.title).toBe('E-01 — Dúvidas respondidas | FI KPI'))
  })

  it('CA-09: título da aba para KPI inexistente', async () => {
    abrir('/kpis/nao-existe')

    expect(await screen.findByRole('heading', { level: 1, name: 'KPI não encontrado' })).toBeVisible()
    await waitFor(() => expect(document.title).toBe('KPI não encontrado | FI KPI'))
  })

  it('CA-01: abre o login com título na página e na aba, sem o menu lateral', async () => {
    abrir(paths.login, true, false)

    expect(await screen.findByRole('heading', { level: 1, name: 'Acesse sua conta' })).toBeVisible()
    await waitFor(() => expect(document.title).toBe('Login | FI KPI'))
    expect(screen.queryByRole('link', { name: 'Dashboard' })).not.toBeInTheDocument()
  })

  it('não expõe o design system em produção', async () => {
    abrir(paths.designSystem, false)

    expect(await screen.findByRole('heading', { name: 'Página não encontrada' })).toBeVisible()
  })

  it('não expõe a sandbox em produção', async () => {
    abrir(paths.sandboxRealizado, false)

    expect(await screen.findByRole('heading', { name: 'Página não encontrada' })).toBeVisible()
  })

  it('CA-03.06: não mostra o design system no menu em produção', async () => {
    abrir(paths.inicio, false)

    expect(await screen.findByRole('link', { name: 'Dashboard' })).toBeVisible()
    expect(screen.queryByRole('link', { name: 'Design system' })).not.toBeInTheDocument()
  })

  it('mostra o design system no menu fora de produção', async () => {
    abrir(paths.inicio)

    expect(await screen.findByRole('link', { name: 'Design system' })).toBeVisible()
  })

  it('CA-03: não oferece a tela de polaridades', async () => {
    abrir(paths.inicio)
    await userEvent.click(await screen.findByRole('button', { name: 'Cadastros' }))
    expect(screen.queryByRole('link', { name: 'Polaridades' })).not.toBeInTheDocument()
  })

  it('CA-11: não oferece periodicidades nem métodos de consolidação, e os endereços abrem a página não encontrada', async () => {
    abrir('/cadastros/periodicidades')

    expect(await screen.findByRole('heading', { level: 1, name: 'Página não encontrada' })).toBeVisible()
    await userEvent.click(screen.getByRole('button', { name: 'Cadastros' }))
    expect(screen.queryByRole('link', { name: 'Periodicidades' })).not.toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Métodos de consolidação' })).not.toBeInTheDocument()
  })

  it('CA-03: o endereço de polaridades abre a página não encontrada', async () => {
    abrir('/cadastros/polaridades')

    expect(await screen.findByRole('heading', { level: 1, name: 'Página não encontrada' })).toBeVisible()
  })

  it('CA-01.01: mostra KPIs no menu, fora do grupo Cadastros', async () => {
    abrir(paths.inicio)

    expect(await screen.findByRole('link', { name: 'KPIs' })).toBeVisible()
    await userEvent.click(screen.getByRole('button', { name: 'Cadastros' }))
    expect(screen.getByRole('link', { name: 'Unidades' })).toBeVisible()
    expect(screen.getByRole('link', { name: 'Categorias' })).toBeVisible()
    expect(within(screen.getByRole('navigation', { name: 'Principal' })).getAllByRole('link', { name: 'KPIs' })).toHaveLength(1)
  })

  it('leva do menu às páginas de KPIs, unidades e categorias', async () => {
    abrir(paths.inicio)

    await userEvent.click(await screen.findByRole('link', { name: 'KPIs' }))
    expect(await screen.findByRole('heading', { level: 1, name: 'KPIs' })).toBeVisible()

    await userEvent.click(screen.getByRole('button', { name: 'Cadastros' }))
    await userEvent.click(screen.getByRole('link', { name: 'Unidades' }))
    expect(await screen.findByRole('heading', { level: 1, name: 'Unidades' })).toBeVisible()

    await userEvent.click(screen.getByRole('link', { name: 'Categorias' }))
    expect(await screen.findByRole('heading', { level: 1, name: 'Categorias' })).toBeVisible()
  })
})
