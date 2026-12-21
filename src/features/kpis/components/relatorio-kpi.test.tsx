import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { colecaoKpis } from '../data/colecao-kpis'
import { aplicarRealizadosExemplo } from '@/testing/realizados-exemplo'
import { colecaoLancamentos } from '../data/colecao-lancamentos'
import { RelatorioKpi } from './relatorio-kpi'

const renderizar = (id = 'kpi-1') => render(<MemoryRouter><RelatorioKpi id={id} /></MemoryRouter>)
const secao = (titulo: string) => screen.getByRole('heading', { name: titulo }).closest('section') as HTMLElement
const informar = async (quantidade: string) => {
  const campo = screen.getByRole('textbox', { name: 'Realizado do mês' })
  await userEvent.clear(campo)
  await userEvent.type(campo, quantidade)
}
const ajustar = async (sentido: string, quantidade: string) => {
  await userEvent.click(screen.getByRole('radio', { name: sentido }))
  await informar(quantidade)
  await userEvent.click(screen.getByRole('button', { name: 'Registrar ajuste' }))
}

describe('RelatorioKpi', () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'] })
    vi.setSystemTime(new Date(2026, 11, 20, 10))
    colecaoKpis.reiniciar()
    aplicarRealizadosExemplo()
  })
  afterEach(() => {
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  it('CA-04: mostra o período e o acumulado do ano lado a lado, e a ficha', () => {
    renderizar()
    const resumo = within(secao('Realizado'))

    expect(screen.getByRole('heading', { level: 1, name: 'Dúvidas respondidas' })).toBeVisible()
    ;['No período', 'de 4 un. de meta em 12/2026', 'Acumulado em 2026', 'de 48 un. de meta em 2026', '3 un.', 'abaixo da meta', '6%'].forEach((texto) => expect(resumo.getAllByText(texto)[0]).toBeVisible())
    expect(resumo.getAllByText('75%')[0]).toBeVisible()
    ;['Quanto mais, melhor', 'Ativo'].forEach((texto) => expect(resumo.getByText(texto)).toBeVisible())
    ;['Identificação', 'Medição', 'Gestão', 'Relações'].forEach((bloco) => expect(within(secao('Ficha do KPI')).getByRole('heading', { name: bloco })).toBeVisible())
  })

  it('CA-04: KPI anual mostra um bloco só, sem acumulado', () => {
    colecaoKpis.atualizar('kpi-1', { periodicidade: 'Anual', meta: 40 })
    renderizar()
    const resumo = within(secao('Realizado'))

    expect(resumo.getByText('de 40 un. de meta em 2026')).toBeVisible()
    expect(resumo.queryByText(/Acumulado em/)).not.toBeInTheDocument()
  })

  it('CA-03: mostra — com meta zero', () => {
    colecaoKpis.atualizar('kpi-1', { meta: 0 })
    renderizar()

    expect(within(secao('Realizado')).getAllByText('—')[0]).toBeVisible()
  })

  it('CA-01.03: mostra — na meta da ficha do KPI sem meta', () => {
    colecaoKpis.atualizar('kpi-1', { meta: undefined })
    renderizar()

    expect(within(secao('Medição')).getByText('Meta por período').nextElementSibling).toHaveTextContent('—')
  })

  it('CA-02.02: mostra o peso na ficha', () => {
    renderizar()

    expect(within(secao('Gestão')).getByText('Peso').nextElementSibling).toHaveTextContent('15%')
  })

  it('CA-01.04: resume o KPI sem meta só com o realizado', () => {
    colecaoKpis.atualizar('kpi-1', { meta: undefined })
    renderizar()
    const resumo = within(secao('Realizado'))

    expect(resumo.getAllByText(/^em /)[0]).toBeVisible()
    expect(resumo.queryByText(/de meta/)).not.toBeInTheDocument()
    expect(resumo.queryByText(/da meta$/)).not.toBeInTheDocument()
  })

  it('CA-06: mostra — sem apuração em quanto menos, melhor', () => {
    aplicarRealizadosExemplo(['kpi-2'])
    renderizar('kpi-2')
    const resumo = within(secao('Realizado'))

    expect(resumo.getAllByText('sem apuração no período')).toHaveLength(2)
    expect(resumo.getAllByText('—').length).toBeGreaterThanOrEqual(2)
  })

  it('CA-01: incrementar e decrementar atualizam a tela e o histórico', async () => {
    renderizar()
    await ajustar('Incrementar', '1')
    expect(within(secao('Realizado')).getAllByText('4 un.')).toHaveLength(2)
    expect(within(secao('Realizado')).getByText('100%')).toBeVisible()
    expect(within(secao('Realizado')).getByText('8%')).toBeVisible()
    await ajustar('Decrementar', '0,5')

    const linhas = within(secao('Histórico de ajustes')).getAllByRole('row')
    expect(linhas).toHaveLength(4)
    expect(linhas[1]).toHaveTextContent('4 un.-0,5 un.3,5 un.')
    expect(linhas[2]).toHaveTextContent('12/2026')
    expect(within(secao('Evolução do realizado')).getByRole('table')).toBeInTheDocument()
  })

  it('CA-10: mostra o período atual na evolução', () => {
    renderizar()

    const linhas = within(secao('Evolução do realizado')).getAllByRole('row')
    expect(linhas).toHaveLength(2)
    expect(linhas[1]).toHaveTextContent(/12\/2026.*3.*4/)
  })

  it('CA-10: mantém a evolução vazia sem lançamentos', () => {
    aplicarRealizadosExemplo(['kpi-1'])
    renderizar()

    expect(within(secao('Evolução do realizado')).getByText('Nenhum ajuste registrado ainda.')).toBeVisible()
  })

  it('CA-03: valor inválido mostra o erro e não altera nada', async () => {
    renderizar()
    const antes = colecaoLancamentos.listar().length

    await ajustar('Incrementar', '0')

    expect(await screen.findByText('Realizado do mês deve ser um número maior que zero')).toBeVisible()
    expect(colecaoLancamentos.listar()).toHaveLength(antes)
  })

  it('CA-08: Exportar PDF chama a impressão', async () => {
    const imprimir = vi.spyOn(window, 'print').mockImplementation(() => undefined)
    renderizar()

    await userEvent.click(screen.getByRole('button', { name: 'Exportar PDF' }))

    expect(imprimir).toHaveBeenCalledOnce()
  })

  it('CA-09: mostra KPI não encontrado com link para a lista', () => {
    renderizar('inexistente')

    expect(screen.getByRole('heading', { level: 1, name: 'KPI não encontrado' })).toBeVisible()
    expect(screen.getByRole('link', { name: 'Voltar para KPIs' })).toHaveAttribute('href', '/kpis')
  })

  it('CA-01: cada card de gráfico tem o botão de exportar', () => {
    renderizar()
    expect(within(secao('Realizado por competência')).getByRole('button', { name: 'Exportar gráfico Realizado por competência' })).toBeEnabled()
    expect(within(secao('Evolução do realizado')).getByRole('button', { name: 'Exportar gráfico Evolução do realizado' })).toBeInTheDocument()
  })
})
