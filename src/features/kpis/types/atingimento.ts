import type { Kpi } from './kpi'

export type Atingimento = { kpi: Kpi; percentual: number }

export type ResultadoAtingimento = { itens: Atingimento[]; metaZero: number; semApuracao: number }
