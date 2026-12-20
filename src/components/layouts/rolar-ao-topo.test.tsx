import { render } from '@testing-library/react'
import { act } from 'react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { afterEach, expect, it, vi } from 'vitest'
import { RolarAoTopo } from './rolar-ao-topo'

afterEach(() => vi.restoreAllMocks())

it('rola a janela ao topo quando o caminho muda, mas não quando só a busca muda', async () => {
  const rolar = vi.spyOn(window, 'scrollTo').mockImplementation(() => {})
  const router = createMemoryRouter([{ path: '*', element: <RolarAoTopo /> }], { initialEntries: ['/a'] })
  render(<RouterProvider router={router} />)
  rolar.mockClear()

  await act(() => router.navigate('/b'))
  expect(rolar).toHaveBeenCalledWith(0, 0)

  rolar.mockClear()
  await act(() => router.navigate('/b?filtro=1'))
  expect(rolar).not.toHaveBeenCalled()
})
