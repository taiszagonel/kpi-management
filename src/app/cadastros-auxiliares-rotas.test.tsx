import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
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

describe('cadastros auxiliares', () => {
  it('CA-07: Unidades de medida lista os exemplos e abre o formulário em gaveta', async () => {
    abrir(paths.unidades)

    expect(await screen.findByRole('cell', { name: 'R$' })).toBeVisible()
    await userEvent.click(screen.getByRole('button', { name: 'Novo cadastro' }))
    expect(await screen.findByRole('dialog', { name: 'Nova unidade de medida' })).toBeVisible()
  })

  it('CA-07: Periodicidades lista os exemplos e abre o formulário em gaveta', async () => {
    abrir(paths.periodicidades)

    expect(await screen.findByRole('cell', { name: 'Trimestral' })).toBeVisible()
    await userEvent.click(screen.getByRole('button', { name: 'Novo cadastro' }))
    expect(await screen.findByRole('dialog', { name: 'Nova periodicidade' })).toBeVisible()
  })

  it('CA-07: Categorias lista os exemplos e abre o formulário em gaveta', async () => {
    abrir(paths.categorias)

    expect(await screen.findByRole('cell', { name: 'Eficiência' })).toBeVisible()
    await userEvent.click(screen.getByRole('button', { name: 'Novo cadastro' }))
    expect(await screen.findByRole('dialog', { name: 'Nova categoria' })).toBeVisible()
  })

  it('CA-07: Polaridades lista os exemplos e abre o formulário em gaveta', async () => {
    abrir(paths.polaridades)

    expect(await screen.findByRole('cell', { name: 'Quanto mais, melhor' })).toBeVisible()
    await userEvent.click(screen.getByRole('button', { name: 'Novo cadastro' }))
    expect(await screen.findByRole('dialog', { name: 'Nova polaridade' })).toBeVisible()
  })

  it('CA-07: Métodos de consolidação lista os exemplos, abre a gaveta e aparece no menu', async () => {
    abrir(paths.metodosConsolidacao)

    expect(await screen.findByRole('heading', { level: 1, name: 'Métodos de consolidação' })).toBeVisible()
    expect(screen.getByText('Como os valores medidos de cada KPI são consolidados no período.')).toBeVisible()
    expect(await screen.findByRole('cell', { name: 'Último valor' })).toBeVisible()
    await userEvent.click(screen.getByRole('button', { name: 'Cadastros' }))
    expect(await screen.findByRole('link', { name: 'Métodos de consolidação' })).toBeVisible()
    await userEvent.click(screen.getByRole('button', { name: 'Novo cadastro' }))
    expect(await screen.findByRole('dialog', { name: 'Novo método de consolidação' })).toBeVisible()
  })
})
