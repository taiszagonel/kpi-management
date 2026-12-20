const COMPACTO = new Intl.NumberFormat('pt-BR', { notation: 'compact', maximumFractionDigits: 2 })

export const pluralizar = (quantidade: number, singular: string, plural: string) => (quantidade === 1 ? singular : plural)

export const formatarPercentual = (percentual: number) => `${Math.round(percentual)}%`

export function formatarValorKpi(valor: number, unidade: string) {
  const numero = COMPACTO.format(valor)
  if (unidade === 'R$') return `R$ ${numero}`
  return unidade === '%' ? `${numero}%` : `${numero} ${unidade}`
}

export const avisoMetaZero = (quantidade: number) =>
  `${quantidade} ${pluralizar(quantidade, 'KPI ativo', 'KPIs ativos')} com meta zero`
