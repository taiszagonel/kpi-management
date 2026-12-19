import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it, vi } from 'vitest'
import { SeletorTema } from './seletor-tema'

it('DS-05: informa o estado do tema a leitores de tela e aciona a troca', async () => {
  const aoAlternar = vi.fn()
  const { rerender } = render(<SeletorTema tema="claro" aoAlternar={aoAlternar} />)
  const botao = screen.getByRole('button', { name: 'Tema escuro da página' })
  expect(botao).toHaveAttribute('aria-pressed', 'false')

  await userEvent.click(botao)
  rerender(<SeletorTema tema="escuro" aoAlternar={aoAlternar} />)

  expect(aoAlternar).toHaveBeenCalledOnce()
  expect(screen.getByRole('button', { name: 'Tema escuro da página' })).toHaveAttribute('aria-pressed', 'true')
})
