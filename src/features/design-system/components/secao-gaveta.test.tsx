import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it } from 'vitest'
import { SecaoGaveta } from './secao-gaveta'

it('CA-06: abre e fecha os dois exemplos de gaveta', async () => {
  render(<SecaoGaveta />)

  await userEvent.click(screen.getByRole('button', { name: 'Abrir detalhes do KPI' }))
  expect(screen.getByRole('dialog', { name: 'Taxa de conversão' })).toHaveTextContent('Histórico de 2026')
  await userEvent.click(screen.getAllByRole('button', { name: 'Fechar' })[1])
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument()

  await userEvent.click(screen.getByRole('button', { name: 'Abrir formulário' }))
  expect(screen.getByRole('dialog', { name: 'Novo KPI' })).toBeInTheDocument()
  await userEvent.click(screen.getByRole('button', { name: 'Cancelar' }))
  await userEvent.click(screen.getByRole('button', { name: 'Abrir formulário' }))
  await userEvent.click(screen.getByRole('button', { name: 'Salvar' }))
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
})
