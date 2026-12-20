import { criarColecaoEmMemoria } from '@/lib/colecao-em-memoria'
import type { Lancamento } from '../types/lancamento'

/** Os KPIs de exemplo nascem sem lançamentos; o histórico só cresce com os ajustes. */
export const colecaoLancamentos = criarColecaoEmMemoria<Lancamento>([], 'lancamentos')
