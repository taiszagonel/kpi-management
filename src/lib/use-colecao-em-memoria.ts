import { useSyncExternalStore } from 'react'
import type { ColecaoEmMemoria } from './colecao-em-memoria'

export function useColecaoEmMemoria<T extends { id: string }>(colecao: ColecaoEmMemoria<T>): readonly T[] {
  return useSyncExternalStore(colecao.assinar, colecao.listar)
}
