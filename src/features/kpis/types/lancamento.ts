/** Registro de uma mudança do realizado de um KPI. Sem autor: ainda não há usuário autenticado. */
export type Lancamento = {
  id: string
  kpiId: string
  /** Data e hora do lançamento, em ISO 8601. */
  data: string
  /** Mês a que o valor se refere, no formato `AAAA-MM`. */
  competencia: string
  anterior: number
  variacao: number
  novo: number
  observacao: string
}
