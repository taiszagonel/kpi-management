import type { Atingimento, ResultadoAtingimento } from '../types/atingimento'
import type { KpiApurado } from '../types/kpi'
import { ehMenorMelhor } from './polaridade'

const META_ATINGIDA = 100
const arredondar = (valor: number) => Math.round(valor * 100) / 100
const distancia = ({ percentual }: Atingimento) => Math.abs(percentual - META_ATINGIDA)

type KpiComRealizado = KpiApurado & { realizado: number }

const temApuracao = (kpi: KpiApurado): kpi is KpiComRealizado => kpi.realizado !== null

/** "Quanto menos, melhor" premia o que fica abaixo da meta: (2 − realizado ÷ meta), com mínimo de 0%. */
export function percentualAtingimento(realizado: number, meta: number, menorMelhor: boolean) {
  const razao = realizado / meta
  return arredondar((menorMelhor ? Math.max(0, 2 - razao) : razao) * 100)
}

const calcularPercentual = ({ realizado, meta, polaridade }: KpiComRealizado) =>
  percentualAtingimento(realizado, meta, ehMenorMelhor(polaridade))

/** Atingimento em %, dos mais próximos de 100% aos mais distantes (empate pelo código); fora ficam a meta zero e o KPI sem apuração no período, devolvido à parte em `semApuracao`. */
export function calcularAtingimentos(kpis: readonly KpiApurado[]): ResultadoAtingimento {
  const comMeta = kpis.filter((kpi) => kpi.meta !== 0)
  const itens = comMeta
    .filter(temApuracao)
    .map((kpi) => ({ kpi, percentual: calcularPercentual(kpi) }))
    .sort((a, b) => distancia(a) - distancia(b) || a.kpi.codigo.localeCompare(b.kpi.codigo))
  return { itens, metaZero: kpis.length - comMeta.length, semApuracao: comMeta.filter((kpi) => !temApuracao(kpi)) }
}
