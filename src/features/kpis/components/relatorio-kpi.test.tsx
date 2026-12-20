import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { colecaoKpis } from '../data/colecao-kpis'
import { aplicarRealizadosExemplo } from '@/testing/realizados-exemplo'
import { colecaoLancamentos } from '../data/colecao-lancamentos'
import { RelatorioKpi } from './relatorio-kpi'

const normal = (texto: string | null) => (texto ?? '').replace(/\s/g, ' ')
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

  it('CA-08: mostra resumo com o período, e a ficha', () => {
    renderizar()
    const resumo = secao('Realizado')

    expect(screen.getByRole('heading', { level: 1, name: 'Dúvidas respondidas' })).toBeVisible()
    ;['3 un.', 'de 4 un. de meta em 12/2026', '1 un.', 'abaixo da meta', 'Quanto mais, melhor', 'Ativo'].forEach((texto) => expect(within(resumo).getByText(texto)).toBeVisible())
    expect(within(resumo).getAllByText('75%')[0]).toBeVisible()
    ;['Identificação', 'Medição', 'Gestão', 'Relações'].forEach((bloco) => expect(within(secao('Ficha do KPI')).getByRole('heading', { name: bloco })).toBeVisible())
  })

  it('CA-03: mostra — com meta zero', () => {
    colecaoKpis.atualizar('kpi-1', { meta: 0 })
    renderizar()

    expect(within(secao('Realizado')).getByText('—')).toBeVisible()
  })

  it('CA-06: mostra — sem apuração em quanto menos, melhor', () => {
    aplicarRealizadosExemplo(['kpi-2'])
    renderizar('kpi-2')
    const resumo = within(secao('Realizado'))

    expect(resumo.getByText('sem apuração no período')).toBeVisible()
    expect(resumo.getAllByText('—').length).toBeGreaterThanOrEqual(2)
  })

  it('CA-01: incrementar e decrementar atualizam a tela e o histórico', async () => {
    renderizar()
    await ajustar('Incrementar', '1')
    expect(normal(within(secao('Realizado')).getByText('Realizado').nextSibling?.textContent ?? '')).toBe('4 un.')
    expect(within(secao('Realizado')).getByText('100%')).toBeVisible()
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
    expect(screen.getByRole('link', { name: 'Voltar para KPIs' })).toHaveAttribute('href', '/cadastros/kpis')
  })
})
