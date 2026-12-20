import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { aplicarRealizadosExemplo } from '@/testing/realizados-exemplo'
import { colecaoKpis } from '../data/colecao-kpis'
import { colecaoLancamentos } from '../data/colecao-lancamentos'
import { RelatorioKpi } from './relatorio-kpi'

const secao = (titulo: string) => screen.getByRole('heading', { name: titulo }).closest('section') as HTMLElement
const abrirExclusao = () => userEvent.click(within(secao('Histórico de ajustes')).getByRole('button', { name: 'Excluir ajuste de 12/2026' }))

describe('HistoricoKpi', () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'] })
    vi.setSystemTime(new Date(2026, 11, 20, 10))
    colecaoKpis.reiniciar()
    aplicarRealizadosExemplo()
    render(<MemoryRouter><RelatorioKpi id="kpi-1" /></MemoryRouter>)
  })
  afterEach(() => {
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  it('CA-03.01: pede confirmação e mantém o ajuste ao cancelar', async () => {
    await abrirExclusao()
    const alerta = await screen.findByRole('alertdialog', { name: 'Excluir ajuste de 12/2026?' })

    await userEvent.click(within(alerta).getByRole('button', { name: 'Cancelar' }))

    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument()
    expect(colecaoLancamentos.listar()).toHaveLength(7)
  })

  it('CA-03.02: exclui o ajuste e atualiza o realizado', async () => {
    expect(within(secao('Realizado')).getAllByText('3 un.')[0]).toBeVisible()
    await abrirExclusao()

    await userEvent.click(within(await screen.findByRole('alertdialog')).getByRole('button', { name: 'Excluir' }))

    expect(within(secao('Histórico de ajustes')).queryByRole('button', { name: 'Excluir ajuste de 12/2026' })).not.toBeInTheDocument()
    expect(within(secao('Realizado')).getAllByText('0 un.')[0]).toBeVisible()
  })
})
