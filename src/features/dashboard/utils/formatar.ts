export const pluralizar = (quantidade: number, singular: string, plural: string) => (quantidade === 1 ? singular : plural)

export const avisoMetaZero = (quantidade: number) =>
  `${quantidade} ${pluralizar(quantidade, 'KPI ativo', 'KPIs ativos')} com meta zero`

export const avisoSemApuracao = (quantidade: number) =>
  `${quantidade} ${pluralizar(quantidade, 'KPI ativo', 'KPIs ativos')} sem apuração`
