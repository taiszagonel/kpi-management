import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { colecaoKpis } from '../data/colecao-kpis'
import { colecaoLancamentos } from '../data/colecao-lancamentos'
import { KpisCadastro } from './kpis-cadastro'
import { salvarKpi } from './preencher-kpi'

const clicar = (nome: string) => userEvent.click(screen.getByRole('button', { name: nome }))

describe('KpisCadastro: edição e referências (CA-16)', () => {
  afterEach(() => vi.useRealTimers())

  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'] })
    vi.setSystemTime(new Date(2026, 11, 20, 10))
    colecaoKpis.reiniciar()
    colecaoLancamentos.reiniciar()
    render(<MemoryRouter><KpisCadastro titulo="KPIs" descricao="Indicadores." /></MemoryRouter>)
  })

  it('editar abre o formulário preenchido e salvar atualiza a linha e fecha', async () => {
    await clicar('Editar E-01')
    const gaveta = await screen.findByRole('dialog', { name: 'Editar E-01' })
    const nome = within(gaveta).getByRole('textbox', { name: 'Nome' })
    expect(nome).toHaveValue('Dúvidas respondidas')
    await userEvent.clear(nome)
    await userEvent.type(nome, 'Dúvidas total')
    await salvarKpi()

    expect(await screen.findByRole('cell', { name: 'Dúvidas total' })).toBeVisible()
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(colecaoKpis.listar()).toHaveLength(8)
  })

  it('CA-01.02: edita um KPI sem meta mantendo a meta vazia', async () => {
    colecaoKpis.atualizar('kpi-1', { meta: undefined })
    await clicar('Editar E-01')
    const gaveta = await screen.findByRole('dialog', { name: 'Editar E-01' })
    expect(within(gaveta).getByRole('spinbutton', { name: 'Meta' })).toHaveValue(null)
    await salvarKpi()

    await screen.findByRole('cell', { name: 'Dúvidas respondidas' })
    expect(colecaoKpis.listar().find(({ id }) => id === 'kpi-1')?.meta).toBeUndefined()
  })

  it('CA-02.02: edita o peso do KPI', async () => {
    await clicar('Editar E-01')
    const peso = await screen.findByRole('spinbutton', { name: 'Peso (%)' })
    expect(peso).toHaveValue(15)
    await userEvent.clear(peso)
    await userEvent.type(peso, '10')
    await salvarKpi()

    await screen.findByRole('cell', { name: 'Dúvidas respondidas' })
    expect(colecaoKpis.listar().find(({ id }) => id === 'kpi-1')?.peso).toBe(10)
  })

  it('CA-02.03: impede salvar com a soma dos pesos acima de 100%', async () => {
    await clicar('Editar E-01')
    const peso = await screen.findByRole('spinbutton', { name: 'Peso (%)' })
    await userEvent.clear(peso)
    await userEvent.type(peso, '20')
    await salvarKpi()

    expect(await screen.findByRole('alert')).toHaveTextContent('A soma dos pesos passa de 100%. Disponível: 15%')
    expect(colecaoKpis.listar().find(({ id }) => id === 'kpi-1')?.peso).toBe(15)
  })

  it('CA-06: o formulário de edição não tem o campo Realizado e salvar não grava lançamentos', async () => {
    await clicar('Editar E-01')
    const gaveta = await screen.findByRole('dialog', { name: 'Editar E-01' })
    expect(within(gaveta).queryByRole('spinbutton', { name: 'Realizado' })).not.toBeInTheDocument()
    await salvarKpi()

    await screen.findByRole('cell', { name: 'Dúvidas respondidas' })
    expect(colecaoLancamentos.listar()).toHaveLength(0)
  })

  it('editar aceita manter o próprio código, mas recusa o de outro KPI', async () => {
    await clicar('Editar E-01')
    const codigo = await screen.findByRole('textbox', { name: 'Código' })
    await userEvent.clear(codigo)
    await userEvent.type(codigo, 'F-02')
    await salvarKpi()

    expect(await screen.findByRole('alert')).toHaveTextContent('Código já cadastrado')
    await userEvent.clear(codigo)
    await userEvent.type(codigo, 'E-01')
    await salvarKpi()
    await screen.findByRole('cell', { name: 'Dúvidas respondidas' })
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('editar não oferece o próprio KPI em "KPIs relacionados"', async () => {
    await clicar('Editar E-01')
    await userEvent.click(await screen.findByRole('button', { name: 'KPIs relacionados' }))

    expect(await screen.findByRole('checkbox', { name: 'F-02 — Reuniões estratégicas com a equipe de consultoria' })).toBeVisible()
    expect(screen.queryByRole('checkbox', { name: /E-01 —/ })).not.toBeInTheDocument()
  })

  it('editar e cancelar mantém o KPI original', async () => {
    await clicar('Editar E-01')
    const nome = await screen.findByRole('textbox', { name: 'Nome' })
    await userEvent.clear(nome)
    await userEvent.type(nome, 'Outro')
    await clicar('Cancelar')

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(screen.getByRole('cell', { name: 'Dúvidas respondidas' })).toBeVisible()
  })

  it('excluir um KPI referenciado remove a referência dos demais', async () => {
    await clicar('Excluir F-01')
    await userEvent.click(within(await screen.findByRole('alertdialog')).getByRole('button', { name: 'Excluir' }))

    expect(colecaoKpis.listar().find((kpi) => kpi.codigo === 'F-02')?.relacionados).toEqual([])
  })

  it('mudar o código de um KPI referenciado atualiza a referência dos demais', async () => {
    await clicar('Editar F-01')
    const codigo = await screen.findByRole('textbox', { name: 'Código' })
    await userEvent.clear(codigo)
    await userEvent.type(codigo, 'F-09')
    await salvarKpi()

    await screen.findByRole('row', { name: /F-09/ })
    expect(colecaoKpis.listar().find((kpi) => kpi.codigo === 'F-02')?.relacionados).toEqual(['F-09'])
  })
})
