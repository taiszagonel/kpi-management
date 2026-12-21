import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { beforeEach, describe, expect, it } from 'vitest'
import { cadastroCategorias } from '@/features/cadastros-auxiliares'
import { colecaoKpis } from '@/features/kpis'
import { aplicarRealizadosExemplo, lancarExemplo } from '@/testing/realizados-exemplo'
import { PainelKpis } from './painel-kpis'

const cartao = (titulo: string) => screen.getByRole('heading', { level: 2, name: titulo }).closest('section') as HTMLElement
const itensDe = (titulo: string) => within(cartao(titulo)).getAllByRole('listitem')
const textosDe = (titulo: string) => itensDe(titulo).map((item) => item.textContent)
const inativarTodos = () => colecaoKpis.listar().forEach((kpi) => colecaoKpis.atualizar(kpi.id, { status: 'Inativo' }))
const painel = <MemoryRouter><PainelKpis titulo="Dashboard" descricao="Resumo." /></MemoryRouter>
const renderizar = () => render(painel)

describe('PainelKpis', () => {
  beforeEach(() => {
    colecaoKpis.reiniciar()
    aplicarRealizadosExemplo()
    cadastroCategorias.colecao.reiniciar()
  })

  it('CA-02: os três gráficos contam só os KPIs ativos', () => {
    renderizar()

    expect(textosDe('KPIs por categoria')).toEqual(['Resultado6 · 75%', 'Eficiência1 · 13%', 'Qualidade1 · 13%'])
    expect(textosDe('KPIs por periodicidade')).toEqual(['Mensal5', 'Trimestral2', 'Semestral1'])
    expect(itensDe('Realizado / meta')).toHaveLength(8)
  })

  it('CA-05: cada bloco mostra o percentual, a polaridade e o realizado frente à meta', () => {
    renderizar()
    const bloco = itensDe('Realizado / meta').find((item) => item.textContent?.includes('Dúvidas respondidas'))

    expect(bloco).toHaveTextContent('75%')
    expect(bloco).toHaveTextContent('Quanto mais, melhor')
    expect(bloco).toHaveTextContent('3 un. de 4 un.')
    expect(itensDe('Realizado / meta')[0]).toHaveTextContent('Volume de treinamentos')
  })

  it('CA-02: o card abre o relatório do KPI', () => {
    renderizar()
    const card = within(cartao('Realizado / meta')).getByRole('link', { name: /Dúvidas respondidas/ })

    expect(card).toHaveAttribute('href', '/kpis/kpi-1')
    card.focus()
    expect(card).toHaveFocus()
  })

  it('CA-03: ao passar o mouse numa categoria, o centro da meia-lua mostra o percentual dela', async () => {
    renderizar()
    const centro = within(cartao('KPIs por categoria'))

    await userEvent.hover(itensDe('KPIs por categoria')[0])
    expect(centro.getByText('75%')).toBeInTheDocument()
    expect(centro.getAllByText('Resultado')).toHaveLength(2)
    await userEvent.unhover(itensDe('KPIs por categoria')[0])
    expect(centro.getByText('KPIs ativos')).toBeInTheDocument()
  })

  it('CA-09: cada título mostra o número principal do gráfico', () => {
    renderizar()
    const cabecalho = (titulo: string) => cartao(titulo).querySelector('header')

    expect(cabecalho('KPIs por categoria')).toHaveTextContent('3categorias')
    expect(cabecalho('KPIs por periodicidade')).toHaveTextContent('8KPIs ativos')
    expect(cabecalho('Realizado / meta')).toHaveTextContent('6 de 8atingiram a meta')
  })

  it('CA-05: avisa os KPIs com meta zero e os tira dos blocos', () => {
    colecaoKpis.atualizar('kpi-1', { meta: 0 })
    const { rerender } = renderizar()

    expect(screen.getByText('1 KPI ativo com meta zero')).toBeVisible()
    expect(itensDe('Realizado / meta')).toHaveLength(7)
    colecaoKpis.atualizar('kpi-2', { meta: 0 })
    rerender(painel)
    expect(screen.getByText('2 KPIs ativos com meta zero')).toBeVisible()
  })

  it('CA-06: mostra o KPI quanto menos, melhor sem apuração com — e fora da contagem de metas atingidas', () => {
    aplicarRealizadosExemplo(['kpi-2'])
    renderizar()

    const bloco = itensDe('Realizado / meta').find((item) => item.textContent?.includes('Tempo médio de resolução de dúvidas'))

    expect(bloco).toHaveTextContent('—')
    expect(itensDe('Realizado / meta')).toHaveLength(8)
    expect(itensDe('Realizado / meta')[7]).toBe(bloco)
    expect(screen.queryByText(/sem apuração/)).not.toBeInTheDocument()
  })

  it('CA-09: "Realizado / meta" usa só o realizado do período atual', () => {
    lancarExemplo('kpi-1', 10, 1)
    lancarExemplo('kpi-7', 10, 3)
    renderizar()
    const blocos = itensDe('Realizado / meta')
    const bloco = (nome: string) => blocos.find((item) => item.textContent?.includes(nome))

    expect(bloco('Dúvidas respondidas')).toHaveTextContent('75%')
    expect(bloco('Dúvidas respondidas')).toHaveTextContent('3 un. de 4 un.')
    expect(bloco('Volume de treinamentos')).toHaveTextContent('100%')
  })

  it('CA-03.01: mostra a meta final de Taís Zagonel', () => {
    renderizar()

    expect(screen.getByRole('heading', { level: 2, name: 'Meta final — Taís Zagonel' })).toBeVisible()
  })

  it('CA-03.06: detalha a meta final por KPI', () => {
    renderizar()
    const meta = within(cartao('Meta final — Taís Zagonel'))
    const linha = meta.getByRole('row', { name: /Dúvidas respondidas/ })

    expect(meta.getByText('Abaixo de 80%')).toBeVisible()
    expect(within(linha).getAllByRole('cell').map((celula) => celula.textContent)).toEqual(['E-01', 'Dúvidas respondidas', '15%', '6,25%', '0,94%', ''])
  })

  it('CA-03.07: a coluna Ações leva ao KPI da linha', () => {
    renderizar()
    const meta = within(cartao('Meta final — Taís Zagonel'))
    const linha = meta.getByRole('row', { name: /Dúvidas respondidas/ })

    expect(meta.getByRole('columnheader', { name: 'Ações' })).toBeVisible()
    expect(within(linha).getByRole('link', { name: 'Visualizar E-01' })).toHaveAttribute('href', '/kpis/kpi-1')
  })

  it('CA-03.08: colore o atingimento por faixa (≥100% verde, >50% amarelo, demais vermelho)', () => {
    renderizar()
    const meta = within(cartao('Meta final — Taís Zagonel'))
    const celulas = meta.getAllByRole('row').slice(1).map((linha) => within(linha).getAllByRole('cell')[3].firstElementChild as HTMLElement)
    const classes = { 'text-sucesso': 0, 'text-alerta': 0, 'text-destructive': 0 }

    celulas.forEach((celula) => {
      const percentual = Number.parseFloat(celula.textContent!.replace(',', '.'))
      const esperada = percentual >= 100 ? 'text-sucesso' : percentual > 50 ? 'text-alerta' : 'text-destructive'
      expect(celula).toHaveClass(esperada)
      classes[esperada] += 1
    })
    expect(meta.getByRole('row', { name: /Dúvidas respondidas/ })).toBeVisible()
    expect(Object.values(classes).reduce((a, b) => a + b)).toBe(celulas.length)
  })

  it('CA-03.04: pede para completar os pesos', () => {
    colecaoKpis.atualizar('kpi-1', { peso: 0 })
    renderizar()
    const meta = within(cartao('Meta final — Taís Zagonel'))

    expect(meta.getByText('Os pesos somam 85%. Complete 100% para calcular a meta final.')).toBeVisible()
    expect(meta.getByRole('link', { name: 'Distribuir pesos' })).toHaveAttribute('href', '/kpis')
    expect(meta.queryByRole('table')).not.toBeInTheDocument()
  })

  it('CA-07: mostra a mensagem vazia sem KPIs ativos', () => {
    inativarTodos()
    renderizar()

    expect(screen.getAllByText('Nenhum KPI ativo para exibir.')).toHaveLength(3)
    expect(screen.queryByText(/com meta zero/)).not.toBeInTheDocument()
    expect(cartao('KPIs por categoria').querySelector('header')).toHaveTextContent('0categorias')
  })
})
