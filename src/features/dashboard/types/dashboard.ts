import type { Kpi } from '@/features/kpis'

export type GrupoKpis = { nome: string; indice: number; quantidade: number; percentual: number }

export type Atingimento = { kpi: Kpi; percentual: number }

export type ResultadoAtingimento = { itens: Atingimento[]; metaZero: number }
