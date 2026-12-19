import { render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import { App } from '@/app/app'

it('abre a página inicial', async () => {
  render(<App />)

  expect(await screen.findByRole('heading', { level: 1, name: 'Dashboard' })).toBeVisible()
})
