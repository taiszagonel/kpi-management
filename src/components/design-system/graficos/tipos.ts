import type { ReactNode } from 'react'

export type SerieGrafico = {
  id: string
  nome: string
  valores: number[]
}

export type ItemBarra = {
  id: string
  nome: string
  valor: number
  icone?: ReactNode
  destaque?: boolean
  rotuloDestaque?: string
}

export type Formatador = (valor: number) => string
