import { QueryClientProvider } from '@tanstack/react-query'
import { type ReactNode, useState } from 'react'
import { criarQueryClient } from '@/lib/react-query'

export function AppProvider({ children }: { children: ReactNode }) {
  const [queryClient] = useState(criarQueryClient)
  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
}
