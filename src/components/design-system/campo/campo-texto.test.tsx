import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it } from 'vitest'
import { CampoTexto } from '@/components/design-system'

it('CA-01.01: foca o campo pelo rótulo', async () => {
  render(<CampoTexto rotulo="Valor" />)

  await userEvent.click(screen.getByText('Valor'))

  expect(screen.getByRole('textbox', { name: 'Valor' })).toHaveFocus()
})

it('CA-01.02: associa a mensagem de erro', () => {
  render(<CampoTexto rotulo="Valor" ajuda="Use números" erro="Informe o valor" />)

  const campo = screen.getByRole('textbox', { name: 'Valor' })

  expect(campo).toHaveAttribute('aria-invalid', 'true')
  expect(campo).toHaveAccessibleDescription('Informe o valor')
  expect(screen.getByRole('alert')).toHaveTextContent('Informe o valor')
})

it('mostra a ajuda quando não há erro e o elemento do fim', () => {
  render(<CampoTexto rotulo="Valor" ajuda="Use números" fim={<span>R$</span>} />)

  expect(screen.getByRole('textbox', { name: 'Valor' })).toHaveAccessibleDescription('Use números')
  expect(screen.getByText('R$')).toBeInTheDocument()
})

it('CA-01.04: não aceita digitação desabilitado', async () => {
  render(<CampoTexto rotulo="Valor" defaultValue="10" disabled />)

  await userEvent.type(screen.getByRole('textbox', { name: 'Valor' }), '99')

  expect(screen.getByRole('textbox', { name: 'Valor' })).toHaveValue('10')
})
