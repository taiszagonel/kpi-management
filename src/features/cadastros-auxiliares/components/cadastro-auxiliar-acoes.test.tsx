import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { cadastroUnidades } from '../cadastros/unidades'
import { CadastroAuxiliar } from './cadastro-auxiliar'

describe('CadastroAuxiliar: ações de linha (Unidades de medida)', () => {
  beforeEach(() => {
    cadastroUnidades.colecao.reiniciar()
    render(<CadastroAuxiliar cadastro={cadastroUnidades} titulo="Unidades" descricao="Unidades de medida." />)
  })

  it('CA-08: cada linha tem as ações Visualizar, Editar e Excluir com o nome do item', () => {
    ;['Visualizar', 'Editar', 'Excluir'].forEach((acao) =>
      expect(screen.getByRole('button', { name: `${acao} R$` })).toBeVisible())
    expect(screen.getByRole('columnheader', { name: 'Ações' })).toBeVisible()
  })

  it('CA-03: mostra a dica com o nome da ação ao apontar para o botão', async () => {
    await userEvent.hover(screen.getByRole('button', { name: 'Editar R$' }))

    expect(await screen.findByRole('tooltip')).toHaveTextContent('Editar')
  })

  it('CA-09: visualizar abre a gaveta somente leitura, sem Salvar', async () => {
    await userEvent.click(screen.getByRole('button', { name: 'Visualizar R$' }))
    const dialogo = await screen.findByRole('dialog', { name: 'Visualizar unidade de medida' })

    expect(within(dialogo).getByText('R$')).toBeVisible()
    expect(within(dialogo).queryByRole('button', { name: 'Salvar' })).not.toBeInTheDocument()
    await userEvent.click(within(dialogo).getAllByRole('button', { name: 'Fechar' })[1])
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('CA-10: editar abre a gaveta preenchida e salvar atualiza a linha', async () => {
    await userEvent.click(screen.getByRole('button', { name: 'Editar R$' }))
    const campo = within(await screen.findByRole('dialog', { name: 'Editar unidade de medida' })).getByRole('textbox', { name: 'Nome' })
    expect(campo).toHaveValue('R$')
    await userEvent.clear(campo)
    await userEvent.type(campo, 'US$')
    await userEvent.click(screen.getByRole('button', { name: 'Salvar' }))

    expect(await screen.findByRole('cell', { name: 'US$' })).toBeVisible()
    expect(screen.queryByRole('cell', { name: 'R$' })).not.toBeInTheDocument()
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('CA-11: editar e cancelar mantém o item original', async () => {
    await userEvent.click(screen.getByRole('button', { name: 'Editar R$' }))
    const campo = within(await screen.findByRole('dialog', { name: 'Editar unidade de medida' })).getByRole('textbox', { name: 'Nome' })
    await userEvent.type(campo, 'x')
    await userEvent.click(screen.getByRole('button', { name: 'Cancelar' }))

    expect(screen.getByRole('cell', { name: 'R$' })).toBeVisible()
    expect(screen.queryByRole('cell', { name: 'R$x' })).not.toBeInTheDocument()
  })

  it('CA-12: excluir pede confirmação e confirmar remove a linha', async () => {
    await userEvent.click(screen.getByRole('button', { name: 'Excluir R$' }))
    const dialogo = await screen.findByRole('alertdialog', { name: 'Excluir R$?' })
    await userEvent.click(within(dialogo).getByRole('button', { name: 'Excluir' }))

    expect(screen.queryByRole('cell', { name: 'R$' })).not.toBeInTheDocument()
    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument()
  })

  it('CA-13: excluir e cancelar mantém a linha', async () => {
    await userEvent.click(screen.getByRole('button', { name: 'Excluir R$' }))
    await userEvent.click(within(await screen.findByRole('alertdialog')).getByRole('button', { name: 'Cancelar' }))

    expect(screen.getByRole('cell', { name: 'R$' })).toBeVisible()
    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument()
  })
})
