import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { aplicarRealizadosExemplo } from '@/testing/realizados-exemplo'
import { colecaoKpis } from '../data/colecao-kpis'
import { colecaoLancamentos } from '../data/colecao-lancamentos'
import { RelatorioKpi } from './relatorio-kpi'

const secao = (titulo: string) => screen.getByRole('heading', { name: titulo }).closest('section') as HTMLElement
const linhas = (titulo: string) => within(secao(titulo)).getAllByRole('row').slice(1)
const escolherCompetencia = async (opcao: string) => {
  await userEvent.click(screen.getByRole('combobox', { name: 'Competência' }))
  await userEvent.click(await screen.findByRole('option', { name: opcao }))
}
const registrar = async (sentido: string, valor: string, competencia?: string) => {
  await userEvent.click(screen.getByRole('radio', { name: sentido }))
  if (competencia) await escolherCompetencia(competencia)
  await userEvent.clear(screen.getByRole('textbox', { name: 'Realizado do mês' }))
  await userEvent.type(screen.getByRole('textbox', { name: 'Realizado do mês' }), valor)
  await userEvent.click(screen.getByRole('button', { name: 'Registrar ajuste' }))
}

describe('RelatorioKpi: competência', () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'] })
    vi.setSystemTime(new Date(2026, 11, 20, 10))
    colecaoKpis.reiniciar()
    aplicarRealizadosExemplo()
    colecaoLancamentos.reiniciar()
    render(<MemoryRouter><RelatorioKpi id="kpi-1" /></MemoryRouter>)
  })
  afterEach(() => vi.useRealTimers())

  it('CA-01: o formulário pede só o realizado do mês e a competência', () => {
    const ajuste = secao('Ajustar realizado')

    expect(within(ajuste).getByRole('textbox', { name: 'Realizado do mês' })).toBeVisible()
    expect(within(ajuste).queryByRole('textbox', { name: /Observação/ })).not.toBeInTheDocument()
    expect(within(ajuste).queryByText('Novo realizado')).not.toBeInTheDocument()
  })

  it('CA-02: seleciona o mês atual e oferece os 23 anteriores, sem futuros', async () => {
    expect(screen.getByRole('combobox', { name: 'Competência' })).toHaveTextContent('12/2026')

    await userEvent.click(screen.getByRole('combobox', { name: 'Competência' }))

    expect(await screen.findAllByRole('option')).toHaveLength(24)
    expect(screen.getByRole('option', { name: '01/2025' })).toBeVisible()
    expect(screen.queryByRole('option', { name: '01/2027' })).not.toBeInTheDocument()
  })

  it('CA-05: mostra o card de competência vazio sem ajustes', () => {
    expect(within(secao('Realizado por competência')).getByText('Nenhum ajuste registrado ainda.')).toBeVisible()
  })

  it('CA-04: mostra o realizado por competência acima da evolução', async () => {
    await registrar('Incrementar', '100')
    await registrar('Decrementar', '20')
    await registrar('Incrementar', '10', '11/2026')

    const card = secao('Realizado por competência')
    const rotulos = linhas('Realizado por competência').map((linha) => linha.textContent)
    expect(rotulos).toEqual(['11/2026R$ 10', '12/2026R$ 80'])
    expect(card.compareDocumentPosition(secao('Evolução do realizado')) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
  })

  it('D-15: detalha a competência escolhida, com a mais recente já selecionada', async () => {
    await registrar('Incrementar', '100')
    await registrar('Incrementar', '30', '11/2026')
    const card = within(secao('Realizado por competência'))
    expect(card.getByRole('button', { name: 'dez/26, R$ 100' })).toHaveAttribute('aria-pressed', 'true')
    expect(card.getByText('em relação a nov/26')).toHaveTextContent('+R$ 70 em relação a nov/26')

    await userEvent.click(card.getByRole('button', { name: 'nov/26, R$ 30' }))

    expect(card.getByRole('button', { name: 'nov/26, R$ 30' })).toHaveAttribute('aria-pressed', 'true')
    expect(card.getByText('Primeira competência com ajuste')).toBeVisible()
    expect(card.queryByText('Soma até este mês')).not.toBeInTheDocument()
  })

  it('D-15: mostra a média no gráfico e o total, a média e o maior valor no painel', async () => {
    await registrar('Incrementar', '100')
    await registrar('Decrementar', '20', '11/2026')

    const card = within(secao('Realizado por competência'))
    expect(card.getByText('Média')).toBeInTheDocument()
    expect(card.getByText('Total do período').parentElement).toHaveTextContent('R$ 80')
    expect(card.getByText('Média por competência').parentElement).toHaveTextContent('R$ 40')
    expect(card.getByText('Maior valor, dez/26').parentElement).toHaveTextContent('R$ 100')
  })

  it('CA-06: a evolução mostra as competências em ordem, mesmo com ajuste retroativo', async () => {
    await registrar('Incrementar', '100')
    await registrar('Incrementar', '50', '10/2026')

    const evolucao = linhas('Evolução do realizado')
    expect(evolucao).toHaveLength(3)
    expect(evolucao[0]).toHaveTextContent(/Início.*1\.000\.000.*1\.200\.000/)
    expect(evolucao[1]).toHaveTextContent(/10\/2026.*1\.000\.050/)
    expect(evolucao[2]).toHaveTextContent(/12\/2026.*1\.000\.150/)
  })

  it('CA-07: o histórico mostra a competência ao lado de data e hora', async () => {
    await registrar('Incrementar', '100')
    await registrar('Incrementar', '50', '10/2026')

    const colunas = within(secao('Histórico de ajustes')).getAllByRole('columnheader').map((coluna) => coluna.textContent)
    expect(colunas.slice(0, 2)).toEqual(['Data e hora', 'Competência'])
    expect(linhas('Histórico de ajustes')[0]).toHaveTextContent('10/2026')
    expect(linhas('Histórico de ajustes')[1]).toHaveTextContent('12/2026')
  })
})

describe('RelatorioKpi: quanto menos, melhor', () => {
  const lancar = async (valor: string, competencia?: string) => {
    if (competencia) await escolherCompetencia(competencia)
    await userEvent.clear(screen.getByRole('textbox', { name: 'Realizado do mês' }))
    await userEvent.type(screen.getByRole('textbox', { name: 'Realizado do mês' }), valor)
    await userEvent.click(screen.getByRole('button', { name: 'Registrar ajuste' }))
  }
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'] })
    vi.setSystemTime(new Date(2026, 11, 20, 10))
    colecaoKpis.reiniciar()
    colecaoKpis.atualizar('kpi-5', { meta: 5 })
    colecaoLancamentos.reiniciar()
    render(<MemoryRouter><RelatorioKpi id="kpi-5" /></MemoryRouter>)
  })
  afterEach(() => {
    vi.useRealTimers()
    colecaoKpis.reiniciar()
  })

  it('CA-02: não soma os meses e mostra 120%', async () => {
    await lancar('6', '11/2026')
    await lancar('4', '12/2026')
    await lancar('9', '10/2026')

    expect(within(secao('Realizado')).getByText('120%')).toBeVisible()
    expect(colecaoKpis.listar().find(({ id }) => id === 'kpi-5')?.realizado).toBe(4)
  })

  it('CA-03: não mostra o sentido do ajuste e aceita zero', async () => {
    expect(screen.queryByRole('radio', { name: 'Incrementar' })).not.toBeInTheDocument()

    await lancar('0')

    expect(within(secao('Realizado')).getByText('200%')).toBeVisible()
  })

  it('CA-04: a evolução mostra o valor de cada mês, sem Início', async () => {
    await lancar('6', '11/2026')
    await lancar('4', '12/2026')

    const evolucao = linhas('Evolução do realizado')
    expect(evolucao).toHaveLength(2)
    expect(evolucao[0]).toHaveTextContent(/11\/2026.*6.*5/)
    expect(evolucao[1]).toHaveTextContent(/12\/2026.*4.*5/)
    expect(secao('Evolução do realizado')).not.toHaveTextContent('Início')
  })

  it('CA-07: o painel não soma os meses e mostra o menor valor', async () => {
    await lancar('6', '11/2026')
    await lancar('4', '12/2026')

    const card = within(secao('Realizado por competência'))
    expect(card.queryByText('Total do período')).not.toBeInTheDocument()
    expect(card.queryByText(/Maior valor/)).not.toBeInTheDocument()
    expect(card.getByText('Média por competência').parentElement).toHaveTextContent('5')
    expect(card.getByText('Menor valor, dez/26').parentElement).toHaveTextContent('4')
  })
})
