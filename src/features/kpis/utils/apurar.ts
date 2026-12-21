import type { Consolidacao, Kpi, KpiApurado } from '../types/kpi'
import type { Lancamento } from '../types/lancamento'
import { type ValorCompetencia, competenciaAtual, saldosPorCompetencia } from './competencia'
import { arredondar } from './lancamentos'
import { dentroDoPeriodo, periodoDe, periodosPorAno } from './periodo'
import { ehMenorMelhor } from './polaridade'

const CONSOLIDADORES: Record<Consolidacao, (saldos: ValorCompetencia[]) => number> = {
  Soma: (saldos) => saldos.reduce((soma, { valor }) => soma + valor, 0),
  Média: (saldos) => CONSOLIDADORES.Soma(saldos) / saldos.length,
  'Último valor': (saldos) => saldos[saldos.length - 1].valor,
}

/** Sem lançamento no período, "Quanto mais, melhor" vale 0 e "Quanto menos, melhor" fica sem apuração (`null`). */
function consolidar({ consolidacao, polaridade }: Kpi, saldos: ValorCompetencia[]) {
  if (saldos.length === 0) return ehMenorMelhor(polaridade) ? null : 0
  return arredondar(CONSOLIDADORES[consolidacao](saldos))
}

/** Realizado do KPI no período que contém `competencia` (o mês atual, por padrão), pelos lançamentos do próprio KPI. */
export function apurar(kpi: Kpi, lancamentos: readonly Lancamento[], competencia = competenciaAtual()): KpiApurado {
  const periodo = periodoDe(kpi.periodicidade, competencia)
  const doKpi = lancamentos.filter(({ kpiId }) => kpiId === kpi.id)
  const saldos = saldosPorCompetencia(doKpi).filter((saldo) => dentroDoPeriodo(periodo, saldo.competencia))
  return { ...kpi, periodo: periodo.rotulo, realizado: consolidar(kpi, saldos) }
}

/** "Soma" acumula os períodos do ano, então a meta do ano é a do período vezes quantos períodos cabem nele; "Média" e "Último valor" mantêm a meta. */
const metaDoAno = ({ consolidacao, meta, periodicidade }: Kpi) => (consolidacao === 'Soma' && meta !== undefined ? meta * periodosPorAno(periodicidade) : meta)

/** Realizado acumulado no ano de `competencia`, como um KPI de periodicidade anual; `null` quando o KPI já é anual, pois o período já é o ano. */
export function apurarAno(kpi: Kpi, lancamentos: readonly Lancamento[], competencia = competenciaAtual()): KpiApurado | null {
  if (kpi.periodicidade === 'Anual') return null
  return apurar({ ...kpi, periodicidade: 'Anual', meta: metaDoAno(kpi) }, lancamentos, competencia)
}
