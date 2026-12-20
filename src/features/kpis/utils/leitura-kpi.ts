import type { Kpi } from '../types/kpi'
import { calcularAtingimentos } from './atingimento'
import { formatarPercentual, formatarValorExato } from './formatar-kpi'

/** A régua vai até 125% para a marca da meta não encostar na borda (mesma escala do dashboard). */
const ESCALA = 125

export const posicaoNaEscala = (percentual: number) => (Math.min(Math.max(percentual, 0), ESCALA) / ESCALA) * 100

function descreverDiferenca(kpi: Kpi) {
  const diferenca = kpi.realizado - kpi.meta
  const valor = formatarValorExato(Math.abs(diferenca), kpi.unidade)
  if (diferenca === 0) return { valor, texto: 'na meta' }
  return { valor, texto: diferenca > 0 ? 'acima da meta' : 'abaixo da meta' }
}

/** Textos e medidas do resumo; com meta zero, `percentual` é nulo e o atingimento aparece como "—". */
export function lerKpi(kpi: Kpi) {
  const percentual = calcularAtingimentos([kpi]).itens[0]?.percentual ?? null
  return {
    percentual,
    atingimento: percentual === null ? '—' : formatarPercentual(percentual),
    realizado: formatarValorExato(kpi.realizado, kpi.unidade),
    meta: formatarValorExato(kpi.meta, kpi.unidade),
    diferenca: descreverDiferenca(kpi),
  }
}
