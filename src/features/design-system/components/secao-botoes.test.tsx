import { render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import { SecaoBotoes } from './secao-botoes'

it('DS-07: mostra todas as variantes, tamanhos e estados', () => {
  render(<SecaoBotoes />)

  for (const variante of ['Primário', 'Secundário', 'Destrutivo']) {
    for (const tamanho of ['pequeno', 'médio', 'grande']) {
      expect(screen.getByRole('button', { name: `${variante} ${tamanho}` })).toBeEnabled()
    }
    expect(screen.getByRole('button', { name: `${variante} desabilitado` })).toBeDisabled()
  }
  expect(screen.getByRole('button', { name: 'Primário com foco' })).toBeInTheDocument()
})
