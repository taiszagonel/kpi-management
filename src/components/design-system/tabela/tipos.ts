import type { ReactNode } from 'react'

export type ColunaTabela<T> = {
  id: string
  cabecalho: string
  celula: (linha: T) => ReactNode
  className?: string
}
