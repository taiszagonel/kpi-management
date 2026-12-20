export const STATUS_KPI = ['Ativo', 'Stand-by', 'Inativo'] as const

export type StatusKpi = (typeof STATUS_KPI)[number]

/** Lista fixa: os cálculos do KPI dependem de qual das duas é a polaridade. */
export const POLARIDADES = ['Quanto mais, melhor', 'Quanto menos, melhor'] as const

export type Polaridade = (typeof POLARIDADES)[number]

/** Categoria, unidade, consolidação e periodicidade guardam o texto do cadastro auxiliar. */
export type Kpi = {
  id: string
  codigo: string
  nome: string
  descricao: string
  categoria: string
  objetivo: string
  unidade: string
  polaridade: Polaridade
  consolidacao: string
  periodicidade: string
  meta: number
  realizado: number
  defasagem?: number
  responsavel: string
  vigencia: string
  status: StatusKpi
  versao: string
  relacionados: string[]
}
