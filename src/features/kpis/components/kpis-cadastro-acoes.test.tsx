import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { beforeEach, describe, expect, it } from 'vitest'
import { colecaoKpis } from '../data/colecao-kpis'
import { colecaoLancamentos } from '../data/colecao-lancamentos'
import { registrarMudanca } from '../utils/lancamentos'
import { KpisCadastro } from './kpis-cadastro'

const clicar = (nome: string) => userEvent.click(screen.getByRole('button', { name: nome }))
const codigos = () => colecaoKpis.listar().map((kpi) => kpi.codigo)

describe('KpisCadastro: ações de linha (CA-16)', () => {
  beforeEach(() => {
    colecaoKpis.reiniciar()
    colecaoLancamentos.reiniciar()
    render(<MemoryRouter><KpisCadastro titulo="KPIs" descricao="Indicadores." /></MemoryRouter>)
  })

  it('cada linha tem Visualizar, Editar e Excluir com o código do KPI', () => {
    expect(screen.getByRole('link', { name: 'Visualizar F-01' })).toBeVisible()
    ;['Editar', 'Excluir'].forEach((acao) => expect(screen.getByRole('button', { name: `${acao} F-01` })).toBeVisible())
    expect(screen.getByRole('columnheader', { name: 'Ações' })).toBeVisible()
  })

  it('CA-01: visualizar abre o relatório do KPI', () => {
    expect(screen.getByRole('link', { name: 'Visualizar F-02' })).toHaveAttribute('href', '/kpis/kpi-2')
  })

  it('excluir abre a confirmação e confirmar remove a linha', async () => {
    await clicar('Excluir E-01')
    const alerta = await screen.findByRole('alertdialog')
    expect(alerta).toHaveTextContent('E-01')
    await userEvent.click(within(alerta).getByRole('button', { name: 'Excluir' }))

    expect(screen.queryByRole('row', { name: /E-01/ })).not.toBeInTheDocument()
    expect(codigos()).not.toContain('E-01')
  })

  it('excluir e cancelar mantém a linha', async () => {
    await clicar('Excluir E-01')
    await userEvent.click(within(await screen.findByRole('alertdialog')).getByRole('button', { name: 'Cancelar' }))

    expect(screen.getByRole('row', { name: /E-01/ })).toBeVisible()
    expect(codigos()).toContain('E-01')
  })

  it('CA-07: excluir remove os lançamentos do KPI', async () => {
    registrarMudanca({ kpiId: 'kpi-3', anterior: 0, novo: 1, competencia: '2026-12' }, '')
    registrarMudanca({ kpiId: 'kpi-1', anterior: 0, novo: 1, competencia: '2026-12' }, '')
    await clicar('Excluir E-01')
    await userEvent.click(within(await screen.findByRole('alertdialog')).getByRole('button', { name: 'Excluir' }))

    expect(colecaoLancamentos.listar().map(({ kpiId }) => kpiId)).toEqual(['kpi-1'])
  })
})
