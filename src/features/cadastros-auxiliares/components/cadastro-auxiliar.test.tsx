import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { cadastroUnidades } from '../cadastros/unidades'
import { CadastroAuxiliar } from './cadastro-auxiliar'

const novo = () => userEvent.click(screen.getByRole('button', { name: 'Novo cadastro' }))
const gaveta = () => screen.findByRole('dialog', { name: 'Nova unidade de medida' })

describe('CadastroAuxiliar (Unidades de medida)', () => {
  beforeEach(() => {
    cadastroUnidades.colecao.reiniciar()
    render(<CadastroAuxiliar cadastro={cadastroUnidades} titulo="Unidades" descricao="Unidades de medida." />)
  })

  it('CA-01: lista os exemplos iniciais na tabela', () => {
    const tabela = screen.getByRole('table', { name: 'Unidades de medida' })

    expect(within(tabela).getByRole('columnheader', { name: /Nome/ })).toBeVisible()
    ;['%', 'R$', 'un.', 'dias'].forEach((texto) => expect(within(tabela).getByText(texto)).toBeVisible())
  })

  it('CA-04: o botão Novo cadastro fica no cabeçalho da tela e o cartão não tem título', () => {
    const cabecalho = screen.getByRole('heading', { level: 1, name: 'Unidades' }).closest('header')!

    expect(within(cabecalho).getByRole('button', { name: 'Novo cadastro' })).toBeVisible()
    expect(screen.queryByRole('heading', { level: 3 })).not.toBeInTheDocument()
    expect(screen.getByRole('table', { name: 'Unidades de medida' })).toBeVisible()
  })

  it('CA-02: abre a gaveta com o campo Nome', async () => {
    await novo()

    expect(within(await gaveta()).getByRole('textbox', { name: 'Nome' })).toBeVisible()
  })

  it('CA-03: com o campo vazio mostra o erro e mantém a gaveta aberta', async () => {
    await novo()
    await userEvent.click(within(await gaveta()).getByRole('button', { name: 'Salvar' }))

    expect(await screen.findByRole('alert')).toHaveTextContent('Nome é obrigatório')
    expect(await gaveta()).toBeVisible()
  })

  it('CA-04: com valor válido fecha a gaveta e inclui a linha', async () => {
    await novo()
    await userEvent.type(within(await gaveta()).getByRole('textbox', { name: 'Nome' }), 'kg')
    await userEvent.click(screen.getByRole('button', { name: 'Salvar' }))

    expect(await screen.findByRole('cell', { name: 'kg' })).toBeVisible()
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('CA-05: cancelar descarta o que foi digitado', async () => {
    await novo()
    await userEvent.type(within(await gaveta()).getByRole('textbox', { name: 'Nome' }), 'kg')
    await userEvent.click(screen.getByRole('button', { name: 'Cancelar' }))
    await novo()

    expect(screen.queryByRole('cell', { name: 'kg' })).not.toBeInTheDocument()
    expect(within(await gaveta()).getByRole('textbox', { name: 'Nome' })).toHaveValue('')
  })
})
