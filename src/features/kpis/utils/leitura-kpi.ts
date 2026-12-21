import type { KpiApurado } from '../types/kpi'
import { calcularAtingimentos } from './atingimento'
import { formatarPercentual, formatarValorExato } from './formatar-kpi'

/** A régua vai até 125% para a marca da meta não encostar na borda (mesma escala do dashboard). */
const ESCALA = 125

export const posicaoNaEscala = (percentual: number) => (Math.min(Math.max(percentual, 0), ESCALA) / ESCALA) * 100

const SEM_APURACAO = '—'

function descreverDiferenca(kpi: KpiApurado & { meta: number }) {
  if (kpi.realizado === null) return { valor: SEM_APURACAO, texto: 'sem apuração no período' }
  const diferenca = kpi.realizado - kpi.meta
  const valor = formatarValorExato(Math.abs(diferenca), kpi.unidade)
  if (diferenca === 0) return { valor, texto: 'na meta' }
  return { valor, texto: diferenca > 0 ? 'acima da meta' : 'abaixo da meta' }
}

/** Textos e medidas do resumo; com meta zero, `percentual` é nulo e o atingimento aparece como "—"; sem meta, `meta` e `diferenca` são nulos. */
export function lerKpi(kpi: KpiApurado) {
  const percentual = calcularAtingimentos([kpi]).itens[0]?.percentual ?? null
  return {
    percentual,
    atingimento: percentual === null ? '—' : formatarPercentual(percentual),
    periodo: kpi.periodo,
    realizado: kpi.realizado === null ? SEM_APURACAO : formatarValorExato(kpi.realizado, kpi.unidade),
    meta: kpi.meta === undefined ? null : formatarValorExato(kpi.meta, kpi.unidade),
    diferenca: kpi.meta === undefined ? null : descreverDiferenca({ ...kpi, meta: kpi.meta }),
  }
}
