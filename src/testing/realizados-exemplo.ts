import { colecaoKpis } from '@/features/kpis'

const REALIZADOS = { 'kpi-1': 100, 'kpi-2': 3, 'kpi-3': 85, 'kpi-4': 3, 'kpi-5': 2, 'kpi-6': 5, 'kpi-7': 2 }

/** Os KPIs de exemplo nascem com realizado 0; os testes que precisam de realizado parcial o definem aqui. */
export function aplicarRealizadosExemplo() {
  Object.entries(REALIZADOS).forEach(([id, realizado]) => colecaoKpis.atualizar(id, { realizado }))
}
