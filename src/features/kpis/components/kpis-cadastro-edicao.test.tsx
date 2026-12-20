import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { colecaoKpis } from '../data/colecao-kpis'
import { aplicarRealizadosExemplo } from '@/testing/realizados-exemplo'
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
    aplicarRealizadosExemplo()
    colecaoLancamentos.reiniciar()
    render(<MemoryRouter><KpisCadastro titulo="KPIs" descricao="Indicadores." /></MemoryRouter>)
  })

  it('editar abre o formulário preenchido e salvar atualiza a linha e fecha', async () => {
    await clicar('Editar F-01')
    const gaveta = await screen.findByRole('dialog', { name: 'Editar F-01' })
    const nome = within(gaveta).getByRole('textbox', { name: 'Nome' })
    expect(nome).toHaveValue('Receita líquida')
    await userEvent.clear(nome)
    await userEvent.type(nome, 'Receita total')
    await salvarKpi()

    expect(await screen.findByRole('cell', { name: 'Receita total' })).toBeVisible()
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(colecaoKpis.listar()).toHaveLength(6)
  })

  it('CA-06: mantém o realizado ao editar', async () => {
    await clicar('Editar F-01')
    const realizado = await screen.findByRole('spinbutton', { name: 'Realizado' })
    expect(realizado).toHaveValue(1000000)
    await userEvent.clear(realizado)
    await userEvent.type(realizado, '900000')
    await salvarKpi()

    await screen.findByRole('cell', { name: 'Receita líquida' })
    expect(colecaoKpis.listar().find((kpi) => kpi.codigo === 'F-01')?.realizado).toBe(900000)
  })

  it('CA-08: mudar o realizado gera lançamento na competência atual e não mudar não gera', async () => {
    await clicar('Editar F-01')
    await salvarKpi()
    await screen.findByRole('cell', { name: 'Receita líquida' })
    expect(colecaoLancamentos.listar()).toHaveLength(0)

    await clicar('Editar F-01')
    const realizado = await screen.findByRole('spinbutton', { name: 'Realizado' })
    await userEvent.clear(realizado)
    await userEvent.type(realizado, '900000')
    await salvarKpi()

    await screen.findByRole('cell', { name: 'Receita líquida' })
    expect(colecaoLancamentos.listar()).toMatchObject([{ kpiId: 'kpi-1', competencia: '2026-12', anterior: 1000000, variacao: -100000, novo: 900000 }])
  })

  it('editar aceita manter o próprio código, mas recusa o de outro KPI', async () => {
    await clicar('Editar F-01')
    const codigo = await screen.findByRole('textbox', { name: 'Código' })
    await userEvent.clear(codigo)
    await userEvent.type(codigo, 'F-02')
    await salvarKpi()

    expect(await screen.findByRole('alert')).toHaveTextContent('Código já cadastrado')
    await userEvent.clear(codigo)
    await userEvent.type(codigo, 'F-01')
    await salvarKpi()
    await screen.findByRole('cell', { name: 'Receita líquida' })
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('editar não oferece o próprio KPI em "KPIs relacionados"', async () => {
    await clicar('Editar F-01')
    await userEvent.click(await screen.findByRole('button', { name: 'KPIs relacionados' }))

    expect(await screen.findByRole('checkbox', { name: 'F-02 — Margem bruta' })).toBeVisible()
    expect(screen.queryByRole('checkbox', { name: /F-01 —/ })).not.toBeInTheDocument()
  })

  it('editar e cancelar mantém o KPI original', async () => {
    await clicar('Editar F-01')
    const nome = await screen.findByRole('textbox', { name: 'Nome' })
    await userEvent.clear(nome)
    await userEvent.type(nome, 'Outro')
    await clicar('Cancelar')

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(screen.getByRole('cell', { name: 'Receita líquida' })).toBeVisible()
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
