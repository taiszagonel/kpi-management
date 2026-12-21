import { useColecaoEmMemoria } from '@/lib/use-colecao-em-memoria'
import { colecaoLancamentos } from '../data/colecao-lancamentos'
import { competenciaAtual } from '../utils/competencia'
import { calcularMetaFinal } from '../utils/meta-final'
import { useKpis } from './use-kpis'

/** Meta final do usuário no ano vigente, com todos os KPIs; atualiza a cada mudança de KPI ou lançamento. */
export function useMetaFinal() {
  const kpis = useKpis()
  const lancamentos = useColecaoEmMemoria(colecaoLancamentos)
  return calcularMetaFinal(kpis, lancamentos, competenciaAtual())
}
