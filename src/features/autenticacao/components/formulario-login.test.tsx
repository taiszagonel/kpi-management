import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it, vi } from 'vitest'
import { FormularioLogin } from './formulario-login'

it('CA-02: tem usuário e senha com preenchimento automático e deixa exibir a senha', async () => {
  render(<FormularioLogin aoEntrar={() => true} />)
  const senha = screen.getByLabelText('Senha')

  expect(screen.getByLabelText('Usuário')).toHaveAttribute('autocomplete', 'username')
  expect(senha).toHaveAttribute('type', 'password')
  expect(senha).toHaveAttribute('autocomplete', 'current-password')

  await userEvent.click(screen.getByRole('button', { name: 'Mostrar senha' }))
  expect(senha).toHaveAttribute('type', 'text')
  await userEvent.click(screen.getByRole('button', { name: 'Ocultar senha' }))
  expect(senha).toHaveAttribute('type', 'password')
})

it('CA-02: envia o usuário e a senha digitados', async () => {
  const aoEntrar = vi.fn(() => true)
  render(<FormularioLogin aoEntrar={aoEntrar} />)

  await userEvent.type(screen.getByLabelText('Usuário'), ' maria ')
  await userEvent.type(screen.getByLabelText('Senha'), 'segredo')
  await userEvent.click(screen.getByRole('button', { name: 'Entrar' }))

  expect(aoEntrar).toHaveBeenCalledWith('maria', 'segredo')
  expect(screen.queryByRole('alert')).not.toBeInTheDocument()
})

it('CA-03: aponta os campos vazios e não envia', async () => {
  const aoEntrar = vi.fn(() => true)
  render(<FormularioLogin aoEntrar={aoEntrar} />)

  await userEvent.click(screen.getByRole('button', { name: 'Entrar' }))

  expect(await screen.findByText('O campo Usuário é obrigatório')).toBeVisible()
  expect(screen.getByText('O campo Senha é obrigatório')).toBeVisible()
  expect(aoEntrar).not.toHaveBeenCalled()
})

it('CA-03: mostra "Usuário ou senha inválidos." quando as credenciais são recusadas', async () => {
  render(<FormularioLogin aoEntrar={() => false} />)

  await userEvent.type(screen.getByLabelText('Usuário'), 'maria')
  await userEvent.type(screen.getByLabelText('Senha'), 'errada')
  await userEvent.click(screen.getByRole('button', { name: 'Entrar' }))

  expect(await screen.findByRole('alert')).toHaveTextContent('Usuário ou senha inválidos.')
})
