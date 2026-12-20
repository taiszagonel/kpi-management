import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { colecaoKpis } from '../data/colecao-kpis'
import { KpisCadastro } from './kpis-cadastro'

const clicar = (nome: string) => userEvent.click(screen.getByRole('button', { name: nome }))
const codigos = () => colecaoKpis.listar().map((kpi) => kpi.codigo)

describe('KpisCadastro: ações de linha (CA-16)', () => {
  beforeEach(() => {
    colecaoKpis.reiniciar()
    render(<KpisCadastro titulo="KPIs" descricao="Indicadores." />)
  })

  it('cada linha tem Visualizar, Editar e Excluir com o código do KPI', () => {
    ;['Visualizar', 'Editar', 'Excluir'].forEach((acao) => expect(screen.getByRole('button', { name: `${acao} F-01` })).toBeVisible())
    expect(screen.getByRole('columnheader', { name: 'Ações' })).toBeVisible()
  })

  it('visualizar abre a gaveta somente leitura com os quatro blocos e só Fechar', async () => {
    await clicar('Visualizar F-02')
    const gaveta = await screen.findByRole('dialog', { name: 'Visualizar F-02' })

    ;['Identificação', 'Medição', 'Gestão', 'Relações'].forEach((bloco) => expect(within(gaveta).getByRole('group', { name: bloco })).toBeVisible())
    ;['Margem bruta', 'Trimestral', 'Ana Souza', 'F-01'].forEach((texto) => expect(within(gaveta).getByText(texto)).toBeVisible())
    expect(within(gaveta).getByText('Realizado')).toBeVisible()
    expect(within(gaveta).queryByRole('button', { name: 'Salvar' })).not.toBeInTheDocument()
    expect(within(gaveta).queryByRole('textbox')).not.toBeInTheDocument()
    await userEvent.click(within(gaveta).getAllByRole('button', { name: 'Fechar' })[1])
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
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
})
