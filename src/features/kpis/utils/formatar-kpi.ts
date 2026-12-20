const COMPACTO = new Intl.NumberFormat('pt-BR', { notation: 'compact', maximumFractionDigits: 2 })
const COMPLETO = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 6 })

const comUnidade = (numero: string, unidade: string) => {
  if (unidade === 'R$') return `R$ ${numero}`
  return unidade === '%' ? `${numero}%` : `${numero} ${unidade}`
}

export const formatarPercentual = (percentual: number) => `${Math.round(percentual)}%`

/** Valor compacto (1,2 mi), para espaços curtos como os cartões do dashboard. */
export const formatarValorKpi = (valor: number, unidade: string) => comUnidade(COMPACTO.format(valor), unidade)

/** Valor inteiro, para a leitura e conferência no relatório do KPI. */
export const formatarValorExato = (valor: number, unidade: string) => comUnidade(COMPLETO.format(valor), unidade)

const DATA_HORA = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short' })

export const formatarDataHora = (iso: string) => DATA_HORA.format(new Date(iso))
