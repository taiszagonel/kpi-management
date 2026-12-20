export const paths = {
  inicio: '/',
  designSystem: '/design-system',
  sandboxRealizado: '/sandbox/realizado-competencia',
  sandboxEvolucao: '/sandbox/evolucao-realizado',
  login: '/login',
  kpis: '/kpis',
  kpisAntigo: '/cadastros/kpis',
  kpi: '/kpis/:id',
  unidades: '/cadastros/unidades',
  categorias: '/cadastros/categorias',
} as const

export const caminhoKpi = (id: string) => paths.kpi.replace(':id', encodeURIComponent(id))
