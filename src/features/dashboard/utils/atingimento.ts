import type { Kpi } from '@/features/kpis'
import type { Atingimento, ResultadoAtingimento } from '../types/dashboard'

const META_ATINGIDA = 100
const arredondar = (valor: number) => Math.round(valor * 100) / 100
const distancia = ({ percentual }: Atingimento) => Math.abs(percentual - META_ATINGIDA)

/** Realizado ÷ meta em %, dos mais próximos de 100% aos mais distantes (empate pelo código); meta zero fica fora. */
export function calcularAtingimentos(kpis: readonly Kpi[]): ResultadoAtingimento {
  const comMeta = kpis.filter((kpi) => kpi.meta !== 0)
  const itens = comMeta
    .map((kpi) => ({ kpi, percentual: arredondar((kpi.realizado / kpi.meta) * 100) }))
    .sort((a, b) => distancia(a) - distancia(b) || a.kpi.codigo.localeCompare(b.kpi.codigo))
  return { itens, metaZero: kpis.length - comMeta.length }
}
