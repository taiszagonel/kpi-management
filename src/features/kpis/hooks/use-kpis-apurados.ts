import { useColecaoEmMemoria } from '@/lib/use-colecao-em-memoria'
import { colecaoLancamentos } from '../data/colecao-lancamentos'
import { apurar } from '../utils/apurar'
import { useKpis } from './use-kpis'

/** KPIs com o realizado do período atual; atualiza a cada novo lançamento. */
export function useKpisApurados() {
  const kpis = useKpis()
  const lancamentos = useColecaoEmMemoria(colecaoLancamentos)
  return kpis.map((kpi) => apurar(kpi, lancamentos))
}

export const useKpiApurado = (id: string | undefined) => useKpisApurados().find((kpi) => kpi.id === id)
