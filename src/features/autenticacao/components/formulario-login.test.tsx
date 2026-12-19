import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it } from 'vitest'
import { FormularioLogin } from './formulario-login'

it('CA-02: tem usuário e senha com preenchimento automático e deixa exibir a senha', async () => {
  render(<FormularioLogin />)
  const senha = screen.getByLabelText('Senha')

  expect(screen.getByLabelText('Usuário')).toHaveAttribute('autocomplete', 'username')
  expect(senha).toHaveAttribute('type', 'password')
  expect(senha).toHaveAttribute('autocomplete', 'current-password')

  await userEvent.click(screen.getByRole('button', { name: 'Mostrar senha' }))
  expect(senha).toHaveAttribute('type', 'text')
  await userEvent.click(screen.getByRole('button', { name: 'Ocultar senha' }))
  expect(senha).toHaveAttribute('type', 'password')
})
