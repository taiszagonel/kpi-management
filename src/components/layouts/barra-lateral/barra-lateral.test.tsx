import { act, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { expect, it } from 'vitest'
import { IconeDashboard, IconeMensagem } from '@/components/icons'
import { BarraLateral } from './barra-lateral'
import type { ItemNavegacao } from './tipos'

const ITENS: ItemNavegacao[] = [
  { id: 'dashboard', rotulo: 'Dashboard', rota: '/', icone: IconeDashboard },
  { id: 'chat', rotulo: 'Chat', rota: '/chat', icone: IconeMensagem, contador: 120 },
]

function abrir(recolhida: boolean, rota = '/') {
  return render(
    <MemoryRouter initialEntries={[rota]}>
      <BarraLateral itens={ITENS} recolhida={recolhida} aoAlternar={() => undefined} />
    </MemoryRouter>,
  )
}

it('CA-03.01: marca o item da rota atual', () => {
  abrir(false, '/chat')

  expect(screen.getByRole('link', { name: /Chat/ })).toHaveAttribute('aria-current', 'page')
  expect(screen.getByRole('link', { name: /Dashboard/ })).not.toHaveAttribute('aria-current')
})

it('CA-03.02: mantém os nomes ao recolher', async () => {
  abrir(true)

  expect(screen.getByRole('link', { name: 'Dashboard' })).toHaveClass('justify-center')
  expect(screen.getByRole('link', { name: /Chat.*99\+/ })).toBeVisible()
  act(() => screen.getByRole('link', { name: 'Dashboard' }).focus())
  expect(await screen.findByRole('tooltip')).toHaveTextContent('Dashboard')
})

it('mostra o contador limitado a 99+ quando expandida', () => {
  abrir(false)

  expect(screen.getByText('99+')).toBeVisible()
})
