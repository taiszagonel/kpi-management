import type { Kpi } from '@/features/kpis'

export const filtrarAtivos = (kpis: readonly Kpi[]) => kpis.filter((kpi) => kpi.status === 'Ativo')
