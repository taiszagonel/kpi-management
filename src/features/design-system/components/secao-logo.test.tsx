import { render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import { SecaoLogo } from './secao-logo'

it('DS-08: mostra as cinco versões e as duas reduzidas, as azuis como em transição', () => {
  render(<SecaoLogo />)

  expect(screen.getAllByRole('img', { name: 'FI Group' })).toHaveLength(7)
  expect(screen.getAllByText('Em transição')).toHaveLength(3)
})
