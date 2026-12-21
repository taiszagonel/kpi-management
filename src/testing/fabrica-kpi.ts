import type { Kpi, KpiApurado } from '@/features/kpis'

let sequencia = 0

/** KPI ativo e válido para testes; `parcial` sobrescreve qualquer campo. */
export function criarKpiTeste(parcial: Partial<Kpi> = {}): Kpi {
  sequencia += 1
  return {
    id: `teste-${sequencia}`, codigo: `T-${sequencia}`, nome: `KPI ${sequencia}`, descricao: 'Descrição',
    categoria: 'Resultado', objetivo: 'Objetivo', unidade: '%', polaridade: 'Quanto mais, melhor',
    consolidacao: 'Soma', periodicidade: 'Mensal', meta: 100, peso: 0, responsavel: 'Ana',
    vigencia: '2026-01-01', status: 'Ativo', versao: '1', relacionados: [], ...parcial,
  }
}

/** KPI de teste já apurado: realizado 100 no período "12/2026", salvo o que `parcial` sobrescrever. */
export const criarKpiApuradoTeste = (parcial: Partial<KpiApurado> = {}): KpiApurado =>
  ({ ...criarKpiTeste(parcial), realizado: 100, periodo: '12/2026', ...parcial })
