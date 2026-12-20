import type { Kpi } from '@/features/kpis'

export type GrupoKpis = { nome: string; indice: number; quantidade: number; percentual: number }

/** Bloco de "Realizado / meta"; sem apuração, o percentual é nulo e aparece como "—". */
export type ItemAtingimento = { kpi: Kpi; percentual: number | null }
