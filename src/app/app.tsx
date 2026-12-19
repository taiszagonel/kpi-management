import { useState } from 'react'
import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { AppProvider } from './provider'
import { criarRotas } from './router'

export function App() {
  const [router] = useState(() => createBrowserRouter(criarRotas({ exibirDesignSystem: import.meta.env.DEV })))
  return (
    <AppProvider>
      <RouterProvider router={router} />
    </AppProvider>
  )
}
