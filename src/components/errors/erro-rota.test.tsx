import { render, screen } from '@testing-library/react'
import { createMemoryRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { expect, it, vi } from 'vitest'
import { ErroRota } from './erro-rota'

function PaginaQuebrada(): never {
  throw new Error('detalhe interno')
}

it('mostra uma mensagem amigável sem expor o erro', async () => {
  vi.spyOn(console, 'error').mockImplementation(() => undefined)
  const router = createMemoryRouter([{ path: '/', element: <PaginaQuebrada />, errorElement: <ErroRota /> }])

  render(<RouterProvider router={router} />)

  expect(await screen.findByRole('alert')).toHaveTextContent('Algo deu errado')
  expect(screen.queryByText(/detalhe interno/)).not.toBeInTheDocument()
})
