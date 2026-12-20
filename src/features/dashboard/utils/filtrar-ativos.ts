import type { Kpi } from '@/features/kpis'

export const filtrarAtivos = <T extends Kpi>(kpis: readonly T[]) => kpis.filter((kpi) => kpi.status === 'Ativo')
