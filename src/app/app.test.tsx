import { render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import { App } from '@/app/app'
import { iniciarSessao } from '@/features/autenticacao'

it('abre a página inicial', async () => {
  iniciarSessao()
  render(<App />)

  expect(await screen.findByRole('heading', { level: 1, name: 'Dashboard' })).toBeVisible()
})
