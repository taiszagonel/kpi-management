export const paths = {
  inicio: '/',
  designSystem: '/design-system',
  sandboxRealizado: '/sandbox/realizado-competencia',
  login: '/login',
  kpis: '/cadastros/kpis',
  kpi: '/kpis/:id',
  unidades: '/cadastros/unidades',
  periodicidades: '/cadastros/periodicidades',
  categorias: '/cadastros/categorias',
  polaridades: '/cadastros/polaridades',
  metodosConsolidacao: '/cadastros/metodos-consolidacao',
} as const

export const caminhoKpi = (id: string) => paths.kpi.replace(':id', encodeURIComponent(id))
