import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { expect, it } from 'vitest'
import { IconeCalendario, IconeTarefas } from '@/components/icons'
import { GrupoNavegacao } from './grupo-navegacao'
import type { ItemNavegacao } from './tipos'

const GRUPO: ItemNavegacao = {
  id: 'tarefas',
  rotulo: 'Tarefas',
  icone: IconeTarefas,
  subitens: [
    { id: 'andamento', rotulo: 'Em andamento', rota: '/andamento', cor: 'informacao' },
    { id: 'erros', rotulo: 'Erros', rota: '/erros', cor: 'destructive', contador: 12 },
  ],
}

function abrir(recolhida: boolean) {
  render(
    <MemoryRouter>
      <GrupoNavegacao item={GRUPO} recolhida={recolhida} />
    </MemoryRouter>,
  )
}

it('CA-03.03: abre por teclado e atualiza aria-expanded', async () => {
  abrir(false)
  const botao = screen.getByRole('button', { name: 'Tarefas' })
  expect(botao).toHaveAttribute('aria-expanded', 'false')
  expect(screen.queryByRole('link', { name: /Em andamento/ })).not.toBeInTheDocument()

  await userEvent.tab()
  await userEvent.keyboard('{Enter}')

  expect(botao).toHaveAttribute('aria-expanded', 'true')
  expect(screen.getByRole('link', { name: /Em andamento/ })).toBeVisible()
  expect(screen.getByRole('link', { name: /Erros.*12/ })).toBeVisible()
})

it('CA-03.03: abre o painel quando recolhida', async () => {
  abrir(true)
  const botao = screen.getByRole('button', { name: 'Tarefas' })

  await userEvent.tab()
  await userEvent.keyboard('{Enter}')

  expect(botao).toHaveAttribute('aria-expanded', 'true')
  expect(await screen.findByRole('link', { name: /Em andamento/ })).toBeVisible()
})

it('CA-02: mostra a dica com o nome do grupo quando recolhida', async () => {
  abrir(true)
  await userEvent.hover(screen.getByRole('button', { name: 'Tarefas' }))

  expect(await screen.findByRole('tooltip')).toHaveTextContent('Tarefas')
})

it('mostra o ícone do subitem no lugar do ponto colorido', async () => {
  const grupo: ItemNavegacao = {
    id: 'cadastros',
    rotulo: 'Cadastros',
    icone: IconeTarefas,
    subitens: [{ id: 'unidades', rotulo: 'Unidades', rota: '/unidades', icone: IconeCalendario }],
  }
  render(
    <MemoryRouter>
      <GrupoNavegacao item={grupo} recolhida={false} />
    </MemoryRouter>,
  )

  await userEvent.click(screen.getByRole('button', { name: 'Cadastros' }))

  const link = screen.getByRole('link', { name: 'Unidades' })
  expect(link.querySelector('svg')).toBeInTheDocument()
  expect(link.querySelector('.rounded-full')).not.toBeInTheDocument()
})
