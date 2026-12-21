import type { Atingimento, ResultadoAtingimento } from '../types/atingimento'
import type { KpiApurado } from '../types/kpi'
import { ehMenorMelhor } from './polaridade'

const META_ATINGIDA = 100
const arredondar = (valor: number) => Math.round(valor * 100) / 100
const distancia = ({ percentual }: Atingimento) => Math.abs(percentual - META_ATINGIDA)

type KpiComMeta = KpiApurado & { meta: number }

type KpiComRealizado = KpiComMeta & { realizado: number }

const temMeta = (kpi: KpiApurado): kpi is KpiComMeta => kpi.meta !== undefined && kpi.meta !== 0

const temApuracao = (kpi: KpiComMeta): kpi is KpiComRealizado => kpi.realizado !== null

/** "Quanto menos, melhor" premia o que fica abaixo da meta: (2 − realizado ÷ meta), com mínimo de 0%. */
export function percentualAtingimento(realizado: number, meta: number, menorMelhor: boolean) {
  const razao = realizado / meta
  return arredondar((menorMelhor ? Math.max(0, 2 - razao) : razao) * 100)
}

const calcularPercentual = ({ realizado, meta, polaridade }: KpiComRealizado) =>
  percentualAtingimento(realizado, meta, ehMenorMelhor(polaridade))

/** Atingimento em %, dos mais próximos de 100% aos mais distantes (empate pelo código); fora ficam o KPI sem meta (omitido, sem aviso), a meta zero e o KPI sem apuração no período, devolvido à parte em `semApuracao`. */
export function calcularAtingimentos(kpis: readonly KpiApurado[]): ResultadoAtingimento {
  const comMeta = kpis.filter(temMeta)
  const semMeta = kpis.filter((kpi) => kpi.meta === undefined).length
  const itens = comMeta
    .filter(temApuracao)
    .map((kpi) => ({ kpi, percentual: calcularPercentual(kpi) }))
    .sort((a, b) => distancia(a) - distancia(b) || a.kpi.codigo.localeCompare(b.kpi.codigo))
  return { itens, metaZero: kpis.length - comMeta.length - semMeta, semApuracao: comMeta.filter((kpi) => !temApuracao(kpi)) }
}
