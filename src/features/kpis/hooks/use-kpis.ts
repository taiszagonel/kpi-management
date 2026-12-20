import { useColecaoEmMemoria } from '@/lib/use-colecao-em-memoria'
import { colecaoKpis } from '../data/colecao-kpis'

export const useKpis = () => useColecaoEmMemoria(colecaoKpis)
