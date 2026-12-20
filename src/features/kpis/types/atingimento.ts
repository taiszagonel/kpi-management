import type { KpiApurado } from './kpi'

export type Atingimento = { kpi: KpiApurado; percentual: number }

export type ResultadoAtingimento = { itens: Atingimento[]; metaZero: number; semApuracao: KpiApurado[] }
