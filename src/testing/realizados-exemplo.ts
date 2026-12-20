import { colecaoKpis } from '@/features/kpis'

const REALIZADOS = { 'kpi-1': 1000000, 'kpi-2': 40, 'kpi-3': 700, 'kpi-4': 4, 'kpi-5': 30, 'kpi-6': 85 }

/** Os KPIs de exemplo nascem com realizado 0; os testes que precisam de realizado parcial o definem aqui. */
export function aplicarRealizadosExemplo() {
  Object.entries(REALIZADOS).forEach(([id, realizado]) => colecaoKpis.atualizar(id, { realizado }))
}
