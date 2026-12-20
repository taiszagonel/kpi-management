export const STATUS_KPI = ['Ativo', 'Stand-by', 'Inativo'] as const

export type StatusKpi = (typeof STATUS_KPI)[number]

/** Categoria, unidade, polaridade, consolidação e periodicidade guardam o texto do cadastro auxiliar. */
export type Kpi = {
  id: string
  codigo: string
  nome: string
  descricao: string
  categoria: string
  objetivo: string
  unidade: string
  polaridade: string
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
