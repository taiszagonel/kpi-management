import { useColecaoEmMemoria } from '@/lib/use-colecao-em-memoria'
import { colecaoLancamentos } from '../data/colecao-lancamentos'
import { apurar, apurarAno } from '../utils/apurar'
import { useKpi } from './use-kpi'
import { useKpis } from './use-kpis'

/** KPIs com o realizado do período atual; atualiza a cada novo lançamento. */
export function useKpisApurados() {
  const kpis = useKpis()
  const lancamentos = useColecaoEmMemoria(colecaoLancamentos)
  return kpis.map((kpi) => apurar(kpi, lancamentos))
}

export const useKpiApurado = (id: string | undefined) => useKpisApurados().find((kpi) => kpi.id === id)

/** Realizado acumulado no ano vigente do KPI; `null` se o KPI não existe ou já é anual. */
export function useKpiAno(id: string | undefined) {
  const kpi = useKpi(id)
  const lancamentos = useColecaoEmMemoria(colecaoLancamentos)
  return kpi ? apurarAno(kpi, lancamentos) : null
}
