export const STATUS_KPI = ['Ativo', 'Stand-by', 'Inativo'] as const

export type StatusKpi = (typeof STATUS_KPI)[number]

/** Lista fixa: os cálculos do KPI dependem de qual das duas é a polaridade. */
export const POLARIDADES = ['Quanto mais, melhor', 'Quanto menos, melhor'] as const

export type Polaridade = (typeof POLARIDADES)[number]

/** Listas fixas: o período e o realizado do KPI são calculados a partir delas. */
export const PERIODICIDADES = ['Mensal', 'Trimestral', 'Semestral', 'Anual'] as const

export type Periodicidade = (typeof PERIODICIDADES)[number]

export const CONSOLIDACOES = ['Soma', 'Média', 'Último valor'] as const

export type Consolidacao = (typeof CONSOLIDACOES)[number]

/** Categoria e unidade guardam o texto do cadastro auxiliar. */
export type Kpi = {
  id: string
  codigo: string
  nome: string
  descricao: string
  categoria: string
  objetivo: string
  unidade: string
  polaridade: Polaridade
  consolidacao: Consolidacao
  periodicidade: Periodicidade
  /** Opcional; vale para o período da periodicidade (mês, trimestre, semestre ou ano). */
  meta?: number
  /** Percentual de 0 a 100 na meta final do usuário; KPIs que contam somam no máximo 100. */
  peso: number
  defasagem?: number
  responsavel: string
  vigencia: string
  status: StatusKpi
  versao: string
  relacionados: string[]
}

/** KPI com o realizado do período atual: `null` só em "Quanto menos, melhor" sem lançamento no período. */
export type KpiApurado = Kpi & { realizado: number | null; periodo: string }
