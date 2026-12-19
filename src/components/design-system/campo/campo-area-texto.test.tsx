import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it } from 'vitest'
import { CampoAreaTexto } from '@/components/design-system'

it('CA-08: foca a área de texto pelo rótulo e aceita várias linhas', async () => {
  render(<CampoAreaTexto rotulo="Descrição" />)

  await userEvent.click(screen.getByText('Descrição'))
  await userEvent.keyboard('linha 1{Enter}linha 2')

  expect(screen.getByRole('textbox', { name: 'Descrição' })).toHaveValue('linha 1\nlinha 2')
})

it('CA-08: associa o erro e a ajuda ao campo', () => {
  const { rerender } = render(<CampoAreaTexto rotulo="Descrição" ajuda="Opcional" />)

  expect(screen.getByRole('textbox', { name: 'Descrição' })).toHaveAccessibleDescription('Opcional')

  rerender(<CampoAreaTexto rotulo="Descrição" ajuda="Opcional" erro="Informe a descrição" />)

  expect(screen.getByRole('textbox', { name: 'Descrição' })).toHaveAttribute('aria-invalid', 'true')
  expect(screen.getByRole('alert')).toHaveTextContent('Informe a descrição')
})
