import { useColecaoEmMemoria } from '@/lib/use-colecao-em-memoria'
import { colecaoLancamentos } from '../data/colecao-lancamentos'

/** Lançamentos do KPI, do mais antigo ao mais recente. */
export const useLancamentos = (kpiId: string) =>
  useColecaoEmMemoria(colecaoLancamentos).filter((lancamento) => lancamento.kpiId === kpiId)
