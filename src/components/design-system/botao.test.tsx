import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it, vi } from 'vitest'
import { Botao } from '@/components/design-system'

it('aciona o clique e não envia formulários por padrão', async () => {
  const aoClicar = vi.fn()
  render(<Botao onClick={aoClicar}>Salvar</Botao>)

  await userEvent.click(screen.getByRole('button', { name: 'Salvar' }))

  expect(aoClicar).toHaveBeenCalledOnce()
  expect(screen.getByRole('button')).toHaveAttribute('type', 'button')
})

it('não aciona o clique quando desabilitado', async () => {
  const aoClicar = vi.fn()
  render(<Botao disabled onClick={aoClicar}>Salvar</Botao>)

  await userEvent.click(screen.getByRole('button', { name: 'Salvar' }))

  expect(aoClicar).not.toHaveBeenCalled()
})
