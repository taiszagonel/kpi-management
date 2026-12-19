import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it, vi } from 'vitest'
import { DialogoConfirmacao } from './dialogo-confirmacao'

const abrir = () => {
  const aoMudarAberto = vi.fn()
  const aoConfirmar = vi.fn()
  render(
    <DialogoConfirmacao aberto aoMudarAberto={aoMudarAberto} titulo="Excluir Mensal?"
      descricao="Esta ação não pode ser desfeita." rotuloConfirmar="Excluir" aoConfirmar={aoConfirmar} />,
  )
  return { aoMudarAberto, aoConfirmar }
}

it('CA-15: é um alertdialog com título, descrição e foco no cancelar', () => {
  abrir()
  const dialogo = screen.getByRole('alertdialog', { name: 'Excluir Mensal?' })

  expect(dialogo).toHaveAccessibleDescription('Esta ação não pode ser desfeita.')
  expect(screen.getByRole('button', { name: 'Cancelar' })).toHaveFocus()
})

it('CA-15: confirmar chama aoConfirmar e fecha', async () => {
  const { aoConfirmar, aoMudarAberto } = abrir()

  await userEvent.click(screen.getByRole('button', { name: 'Excluir' }))

  expect(aoConfirmar).toHaveBeenCalledTimes(1)
  expect(aoMudarAberto).toHaveBeenCalledWith(false)
})

it('CA-15: cancelar e Esc fecham sem confirmar', async () => {
  const { aoConfirmar, aoMudarAberto } = abrir()

  await userEvent.click(screen.getByRole('button', { name: 'Cancelar' }))
  await userEvent.keyboard('{Escape}')

  expect(aoMudarAberto).toHaveBeenCalledWith(false)
  expect(aoConfirmar).not.toHaveBeenCalled()
})
