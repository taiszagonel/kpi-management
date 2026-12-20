import { useKpis } from './use-kpis'

export const useKpi = (id: string | undefined) => useKpis().find((kpi) => kpi.id === id)
