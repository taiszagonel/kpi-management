import { colecaoLancamentos, listarCompetencias } from '@/features/kpis'

const REALIZADOS = { 'kpi-1': 3, 'kpi-2': 3, 'kpi-3': 85, 'kpi-4': 3, 'kpi-5': 2, 'kpi-6': 5, 'kpi-7': 2 }

/** Lança `valor` no KPI, na competência de `mesesAtras` meses antes do mês atual. */
export function lancarExemplo(kpiId: string, valor: number, mesesAtras = 0) {
  colecaoLancamentos.adicionar({
    id: `exemplo-${kpiId}-${mesesAtras}`, kpiId, data: new Date().toISOString(), competencia: listarCompetencias()[mesesAtras],
    anterior: 0, variacao: valor, novo: valor, observacao: '',
  })
}

/** Os KPIs de exemplo nascem sem lançamentos; os testes que precisam de realizado parcial o lançam aqui, no mês atual. */
export function aplicarRealizadosExemplo(semRealizado: string[] = []) {
  colecaoLancamentos.reiniciar()
  Object.entries(REALIZADOS).filter(([kpiId]) => !semRealizado.includes(kpiId)).forEach(([kpiId, valor]) => lancarExemplo(kpiId, valor))
}
