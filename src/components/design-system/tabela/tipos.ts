import type { ReactNode } from 'react'

export type Direcao = 'crescente' | 'decrescente'

export type ColunaTabela<T> = {
  id: string
  cabecalho: string
  celula: (linha: T) => ReactNode
  valorOrdenacao?: (linha: T) => string | number
  className?: string
}

export type Ordenacao = { colunaId: string; direcao: Direcao }
