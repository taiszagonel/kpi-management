import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { beforeEach, describe, expect, it } from 'vitest'
import { cadastroUnidades } from '@/features/cadastros-auxiliares'
import { colecaoKpis } from '../data/colecao-kpis'
import { KpisCadastro } from './kpis-cadastro'
import { abrirNovoKpi, gavetaKpi, preencherKpi, salvarKpi } from './preencher-kpi'

describe('KpisCadastro', () => {
  beforeEach(() => {
    colecaoKpis.reiniciar()
    cadastroUnidades.colecao.reiniciar()
    render(<MemoryRouter><KpisCadastro titulo="KPIs" descricao="Indicadores." /></MemoryRouter>)
  })

  it('CA-01.03: mostra — na coluna Meta do KPI sem meta', () => {
    cleanup()
    colecaoKpis.atualizar('kpi-1', { meta: undefined })
    render(<MemoryRouter><KpisCadastro titulo="KPIs" descricao="Indicadores." /></MemoryRouter>)
    const linha = within(screen.getByRole('table', { name: 'KPIs' })).getByRole('row', { name: /E-01/ })

    expect(within(linha).getByText('—')).toBeVisible()
  })

  it('CA-04: o botão Novo cadastro fica no cabeçalho, o cartão não tem título e as colunas não ordenam', () => {
    const cabecalho = screen.getByRole('heading', { level: 1, name: 'KPIs' }).closest('header')!

    expect(within(cabecalho).getByRole('button', { name: 'Novo cadastro' })).toBeVisible()
    expect(screen.queryByRole('heading', { level: 3 })).not.toBeInTheDocument()
    expect(within(screen.getByRole('columnheader', { name: 'Código' })).queryByRole('button')).not.toBeInTheDocument()
  })

  it('lista os KPIs de exemplo com código, categoria, periodicidade, meta, responsável e status', () => {
    const linha = within(screen.getByRole('table', { name: 'KPIs' })).getByRole('row', { name: /E-01/ })

    ;['Dúvidas respondidas', 'Resultado', 'Mensal', '4 (mês)', '15%', 'Taís Zagonel', 'Ativo'].forEach((texto) => expect(within(linha).getByText(texto)).toBeVisible())
  })

  it('CA-01: a gaveta mostra os quatro blocos com seus campos', async () => {
    await abrirNovoKpi()
    const gaveta = await gavetaKpi()
    const campos = {
      Identificação: ['Código', 'Nome', 'Descrição', 'Categoria', 'Objetivo estratégico'],
      Medição: ['Unidade de medida', 'Polaridade', 'Método de consolidação', 'Periodicidade', 'Meta', 'Defasagem esperada'],
      Gestão: ['Responsável pela apuração', 'Início da vigência', 'Peso (%)', 'Status', 'Versão'],
      Relações: ['KPIs relacionados'],
    }

    Object.entries(campos).forEach(([bloco, rotulos]) => {
      const grupo = within(gaveta).getByRole('group', { name: bloco })
      rotulos.forEach((rotulo) => expect(within(grupo).getByLabelText(rotulo)).toBeVisible())
    })
  })

  it('CA-02: versão "1" somente leitura, status inicial "Ativo"', async () => {
    await abrirNovoKpi()

    expect(screen.getByRole('textbox', { name: 'Versão' })).toHaveValue('1')
    expect(screen.getByRole('textbox', { name: 'Versão' })).toHaveAttribute('readonly')
    expect(screen.getByRole('combobox', { name: 'Status' })).toHaveTextContent('Ativo')
    await userEvent.click(screen.getByRole('combobox', { name: 'Status' }))
    expect(await screen.findAllByRole('option')).toHaveLength(3)
  })

  it('CA-02: oferece só as duas polaridades', async () => {
    await abrirNovoKpi()
    await userEvent.click(screen.getByRole('combobox', { name: 'Polaridade' }))

    expect((await screen.findAllByRole('option')).map((opcao) => opcao.textContent)).toEqual(['Quanto mais, melhor', 'Quanto menos, melhor'])
  })

  it('CA-06: oferece só as listas fixas de periodicidade e consolidação, sem o campo Realizado', async () => {
    await abrirNovoKpi()
    const opcoes = async (rotulo: string) => {
      await userEvent.click(screen.getByRole('combobox', { name: rotulo }))
      const textos = (await screen.findAllByRole('option')).map((opcao) => opcao.textContent)
      await userEvent.keyboard('{Escape}')
      return textos
    }

    expect(await opcoes('Periodicidade')).toEqual(['Mensal', 'Trimestral', 'Semestral', 'Anual'])
    expect(await opcoes('Método de consolidação')).toEqual(['Soma', 'Média', 'Último valor'])
    expect(screen.queryByLabelText('Realizado')).not.toBeInTheDocument()
  })

  it('CA-04: salvar vazio mostra os erros; válido fecha a gaveta e inclui a linha', async () => {
    await abrirNovoKpi()
    await salvarKpi()

    expect((await screen.findAllByRole('alert')).length).toBeGreaterThanOrEqual(11)
    await preencherKpi('F-10')
    await salvarKpi()

    const linha = await screen.findByRole('row', { name: /F-10/ })
    expect(within(linha).getByText('12,5 (mês)')).toBeVisible()
    expect(within(linha).getByText('Ativo')).toBeVisible()
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('CA-02.02: cadastra o KPI com peso e mostra na lista', async () => {
    colecaoKpis.atualizar('kpi-8', { peso: 5 })
    await abrirNovoKpi()
    await preencherKpi('F-10')
    await userEvent.type(screen.getByRole('spinbutton', { name: 'Peso (%)' }), '10')
    await salvarKpi()

    const linha = await screen.findByRole('row', { name: /F-10/ })
    expect(within(linha).getByText('10%')).toBeVisible()
    expect(colecaoKpis.listar().find((kpi) => kpi.codigo === 'F-10')?.peso).toBe(10)
  })

  it('CA-05: código repetido mostra o erro e não inclui', async () => {
    await abrirNovoKpi()
    await preencherKpi('E-01')
    await salvarKpi()

    expect(await screen.findByRole('alert')).toHaveTextContent('Código já cadastrado')
    expect(colecaoKpis.listar().filter((kpi) => kpi.codigo === 'E-01')).toHaveLength(1)
  })

  it('CA-06: cancelar descarta o que foi digitado', async () => {
    await abrirNovoKpi()
    await userEvent.type(screen.getByRole('textbox', { name: 'Código' }), 'X-99')
    await userEvent.click(screen.getByRole('button', { name: 'Cancelar' }))
    await abrirNovoKpi()

    expect(screen.queryByRole('row', { name: /X-99/ })).not.toBeInTheDocument()
    expect(screen.getByRole('textbox', { name: 'Código' })).toHaveValue('')
  })

  it('CA-07: unidade criada em Unidades de medida aparece como opção', async () => {
    cadastroUnidades.colecao.adicionar({ id: 'novo', texto: 'toneladas' })
    await abrirNovoKpi()
    await userEvent.click(screen.getByRole('combobox', { name: 'Unidade de medida' }))

    expect(await screen.findByRole('option', { name: 'toneladas' })).toBeVisible()
  })

  it('CA-09: KPIs cadastrados são opções de relacionados e a escolha é salva', async () => {
    await abrirNovoKpi()
    await preencherKpi('F-10')
    await userEvent.click(screen.getByRole('button', { name: 'KPIs relacionados' }))
    await userEvent.click(await screen.findByRole('checkbox', { name: 'E-02 — Tempo médio de resolução de dúvidas' }))
    await userEvent.keyboard('{Escape}')
    await salvarKpi()

    await screen.findByRole('row', { name: /F-10/ })
    expect(colecaoKpis.listar().find((kpi) => kpi.codigo === 'F-10')?.relacionados).toEqual(['E-02'])
  })
})
