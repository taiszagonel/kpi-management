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
const informar = async (quantidade: string, observacao = '') => {
  const campo = screen.getByRole('textbox', { name: 'Quantidade' })
  await userEvent.clear(campo)
  await userEvent.type(campo, quantidade)
  if (observacao) await userEvent.type(screen.getByRole('textbox', { name: 'Observação (opcional)' }), observacao)
}
const ajustar = async (sentido: string, quantidade: string, observacao = '') => {
  await userEvent.click(screen.getByRole('radio', { name: sentido }))
  await informar(quantidade, observacao)
  await userEvent.click(screen.getByRole('button', { name: 'Registrar ajuste' }))
}

describe('RelatorioKpi', () => {
  beforeEach(() => {
    colecaoKpis.reiniciar()
    aplicarRealizadosExemplo()
    colecaoLancamentos.reiniciar()
  })
  afterEach(() => vi.restoreAllMocks())

  it('CA-03: mostra resumo e ficha', () => {
    renderizar()
    const resumo = secao('Realizado')

    expect(screen.getByRole('heading', { level: 1, name: 'Receita líquida' })).toBeVisible()
    ;['R$ 1.000.000', 'de R$ 1.200.000 de meta', '83%', 'R$ 200.000', 'abaixo da meta', 'Quanto mais, melhor', 'Ativo'].forEach((texto) => expect(within(resumo).getByText(texto)).toBeVisible())
    ;['Identificação', 'Medição', 'Gestão', 'Relações'].forEach((bloco) => expect(within(secao('Ficha do KPI')).getByRole('heading', { name: bloco })).toBeVisible())
  })

  it('CA-03: mostra — com meta zero', () => {
    colecaoKpis.atualizar('kpi-1', { meta: 0 })
    renderizar()

    expect(within(secao('Realizado')).getByText('—')).toBeVisible()
  })

  it('CA-04: incrementar e decrementar atualizam a tela e o histórico', async () => {
    renderizar()
    expect(screen.getAllByText('Nenhum ajuste registrado ainda.')).toHaveLength(1)

    await ajustar('Incrementar', '200000,5', 'Fechamento')
    expect(normal(within(secao('Realizado')).getByText('Realizado').nextSibling?.textContent ?? '')).toBe('R$ 1.200.000,5')
    expect(within(secao('Realizado')).getByText('100%')).toBeVisible()
    await ajustar('Decrementar', '0,5')

    const linhas = within(secao('Histórico de ajustes')).getAllByRole('row')
    expect(linhas).toHaveLength(3)
    expect(linhas[1]).toHaveTextContent('R$ 1.200.000,5R$ -0,5R$ 1.200.000')
    expect(linhas[2]).toHaveTextContent('Fechamento')
    expect(within(secao('Evolução do realizado')).getByRole('table')).toBeInTheDocument()
  })

  it('mostra o realizado atual na evolução mesmo sem ajustes', () => {
    renderizar()

    const linhas = within(secao('Evolução do realizado')).getAllByRole('row')
    expect(linhas).toHaveLength(3)
    expect(linhas[1]).toHaveTextContent('Início')
    expect(linhas[2]).toHaveTextContent('Atual')
    expect(linhas[2]).toHaveTextContent(/1\.000\.000/)
  })

  it('mantém a evolução vazia sem ajustes quando o realizado é zero', () => {
    colecaoKpis.atualizar('kpi-1', { realizado: 0 })
    renderizar()

    expect(within(secao('Evolução do realizado')).getByText('Nenhum ajuste registrado ainda.')).toBeVisible()
  })

  it('CA-04: mostra o novo realizado antes de registrar e troca o sinal ao decrementar', async () => {
    renderizar()
    const ajuste = secao('Ajustar realizado')
    expect(within(ajuste).getByText('Informe a quantidade')).toBeVisible()

    await informar('100')
    expect(within(ajuste).getByText('R$ 1.000.100')).toBeVisible()
    await userEvent.click(screen.getByRole('radio', { name: 'Decrementar' }))

    expect(within(ajuste).getByText('R$ 999.900')).toBeVisible()
    expect(colecaoKpis.listar()[0].realizado).toBe(1000000)
  })

  it('CA-05: quantidade inválida mostra o erro e não altera nada', async () => {
    renderizar()

    await ajustar('Incrementar', '0')

    expect(await screen.findByText('Quantidade deve ser um número maior que zero')).toBeVisible()
    expect(colecaoKpis.listar()[0].realizado).toBe(1000000)
    expect(colecaoLancamentos.listar()).toHaveLength(0)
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
