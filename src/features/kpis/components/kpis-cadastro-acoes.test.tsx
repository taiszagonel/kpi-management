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
    expect(screen.getByRole('link', { name: 'Visualizar E-01' })).toBeVisible()
    ;['Editar', 'Excluir'].forEach((acao) => expect(screen.getByRole('button', { name: `${acao} E-01` })).toBeVisible())
    expect(screen.getByRole('columnheader', { name: 'Ações' })).toBeVisible()
  })

  it('CA-01: visualizar abre o relatório do KPI', () => {
    expect(screen.getByRole('link', { name: 'Visualizar E-02' })).toHaveAttribute('href', '/kpis/kpi-2')
  })

  it('excluir abre a confirmação e confirmar remove a linha', async () => {
    await clicar('Excluir F-03')
    const alerta = await screen.findByRole('alertdialog')
    expect(alerta).toHaveTextContent('F-03')
    await userEvent.click(within(alerta).getByRole('button', { name: 'Excluir' }))

    expect(screen.queryByRole('row', { name: /F-03/ })).not.toBeInTheDocument()
    expect(codigos()).not.toContain('F-03')
  })

  it('excluir e cancelar mantém a linha', async () => {
    await clicar('Excluir F-03')
    await userEvent.click(within(await screen.findByRole('alertdialog')).getByRole('button', { name: 'Cancelar' }))

    expect(screen.getByRole('row', { name: /F-03/ })).toBeVisible()
    expect(codigos()).toContain('F-03')
  })

  it('CA-07: excluir remove os lançamentos do KPI', async () => {
    registrarMudanca({ kpiId: 'kpi-6', anterior: 0, novo: 1, competencia: '2026-12' }, '')
    registrarMudanca({ kpiId: 'kpi-4', anterior: 0, novo: 1, competencia: '2026-12' }, '')
    await clicar('Excluir F-03')
    await userEvent.click(within(await screen.findByRole('alertdialog')).getByRole('button', { name: 'Excluir' }))

    expect(colecaoLancamentos.listar().map(({ kpiId }) => kpiId)).toEqual(['kpi-4'])
  })
})
