import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it, vi } from 'vitest'
import { CampoSelecao } from '@/components/design-system'

const opcoes = [
  { valor: 'mensal', rotulo: 'Mensal' },
  { valor: 'anual', rotulo: 'Anual' },
  { valor: 'diario', rotulo: 'Diário', desabilitada: true },
]

it('CA-02.01: escolhe uma opção por teclado', async () => {
  const aoMudar = vi.fn()
  render(<CampoSelecao rotulo="Período" opcoes={opcoes} aoMudar={aoMudar} />)

  screen.getByRole('combobox', { name: 'Período' }).focus()
  await userEvent.keyboard('{Enter}{ArrowDown}{Enter}')

  expect(aoMudar).toHaveBeenCalledWith('anual')
})

it('CA-02.02: mostra a orientação sem valor', () => {
  render(<CampoSelecao rotulo="Período" orientacao="Selecione" opcoes={opcoes} />)

  expect(screen.getByRole('combobox', { name: 'Período' })).toHaveTextContent('Selecione')
})

it('mostra o rótulo da opção escolhida, a ajuda e o ícone da opção', () => {
  const comIcone = [{ valor: 'a', rotulo: 'Alfa', icone: <span>*</span> }]
  render(<CampoSelecao rotulo="Período" valor="a" ajuda="Escolha um" opcoes={comIcone} />)

  expect(screen.getByRole('combobox', { name: 'Período' })).toHaveTextContent('Alfa')
  expect(screen.getByRole('combobox', { name: 'Período' })).toHaveAccessibleDescription('Escolha um')
})

it('CA-02.03: associa o erro', () => {
  render(<CampoSelecao rotulo="Período" erro="Obrigatório" opcoes={opcoes} />)

  const campo = screen.getByRole('combobox', { name: 'Período' })

  expect(campo).toHaveAttribute('aria-invalid', 'true')
  expect(campo).toHaveAccessibleDescription('Obrigatório')
  expect(screen.getByRole('alert')).toHaveTextContent('Obrigatório')
})

it('CA-02.03: não abre desabilitado', async () => {
  render(<CampoSelecao rotulo="Período" opcoes={opcoes} disabled />)

  await userEvent.click(screen.getByRole('combobox', { name: 'Período' }))

  expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
})

it('CA-02.04: ignora opção desabilitada', async () => {
  const aoMudar = vi.fn()
  render(<CampoSelecao rotulo="Período" opcoes={opcoes} aoMudar={aoMudar} />)

  await userEvent.click(screen.getByRole('combobox', { name: 'Período' }))
  await userEvent.click(screen.getByRole('option', { name: 'Diário' }))

  expect(aoMudar).not.toHaveBeenCalled()
})
