import { render, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { criarKpiTeste } from '@/testing/fabrica-kpi'
import { lancarExemplo } from '@/testing/realizados-exemplo'
import { colecaoLancamentos } from '../data/colecao-lancamentos'
import type { Kpi } from '../types/kpi'
import { EvolucaoKpi } from './evolucao-kpi'

const criar = (parcial: Partial<Kpi> = {}) => ({ ...criarKpiTeste({ unidade: 'un.', meta: 4, ...parcial }), id: 'k-evolucao' })
const renderizar = (kpi: Kpi) => render(<EvolucaoKpi kpi={kpi} />)
const destaque = () => screen.getByRole('region', { name: 'Evolução do realizado' })

describe('EvolucaoKpi', () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'] })
    vi.setSystemTime(new Date(2026, 11, 20, 10))
    colecaoLancamentos.reiniciar()
  })
  afterEach(() => vi.useRealTimers())

  it('D-41: destaca o período mais recente, a variação sobre o anterior e a meta', () => {
    lancarExemplo('k-evolucao', 2, 1)
    lancarExemplo('k-evolucao', 5, 0)
    renderizar(criar())
    const card = within(destaque())

    ;['Realizado em 12/2026', '5 un.', 'Na meta', 'Meta 4 un.'].forEach((texto) => expect(card.getAllByText(texto)[0]).toBeVisible())
    expect(card.getByText('+150%')).toBeVisible()
    expect(card.getByText(/em relação a 11\/2026/)).toBeVisible()
  })

  it('D-41: em "Quanto menos, melhor", acima da meta é fora da meta', () => {
    lancarExemplo('k-evolucao', 5, 0)
    renderizar(criar({ polaridade: 'Quanto menos, melhor' }))

    expect(within(destaque()).getByText('Acima da meta')).toBeVisible()
  })

  it('D-41: com um só período, não há variação a mostrar', () => {
    lancarExemplo('k-evolucao', 3, 0)
    renderizar(criar())
    const card = within(destaque())

    expect(card.getByText('Primeiro período com ajuste')).toBeVisible()
    expect(card.getByText('Abaixo da meta')).toBeVisible()
  })

  it('D-41: sem lançamentos, mostra só a mensagem de vazio', () => {
    renderizar(criar())
    const card = within(destaque())

    expect(card.getByText('Nenhum ajuste registrado ainda.')).toBeVisible()
    expect(card.queryByText(/Realizado em/)).not.toBeInTheDocument()
  })

  it('CA-01.04: mostra a evolução sem a meta quando o KPI não tem meta', () => {
    lancarExemplo('k-evolucao', 2, 1)
    renderizar(criar({ meta: undefined }))
    const card = within(destaque())

    expect(card.getAllByText('2 un.')[0]).toBeVisible()
    expect(card.queryByText(/Meta/)).not.toBeInTheDocument()
    expect(card.queryByText('Na meta')).not.toBeInTheDocument()
    expect(card.getAllByRole('row')[0]).toHaveTextContent('PeríodoRealizado')
  })

  it('D-32: a tabela equivalente traz o período, o realizado e a meta', () => {
    lancarExemplo('k-evolucao', 2, 1)
    renderizar(criar())

    const linhas = within(destaque()).getAllByRole('row')
    expect(linhas[0]).toHaveTextContent('PeríodoRealizadoMeta')
    expect(linhas[1]).toHaveTextContent(/11\/2026.*2 un\..*4 un\./)
  })
})
