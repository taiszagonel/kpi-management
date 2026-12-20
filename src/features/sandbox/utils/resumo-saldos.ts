import type { Saldo } from '../types/saldo'

const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']

/** `2026-01` vira `jan/26`. */
export function formatarMes(competencia: string) {
  const [ano, mes] = competencia.split('-')
  return `${MESES[Number(mes) - 1]}/${ano.slice(2)}`
}

/** Espera ao menos um saldo: as variantes só a chamam com dados. */
export function resumirSaldos(saldos: Saldo[]) {
  const total = saldos.reduce((soma, { valor }) => soma + valor, 0)
  const melhor = saldos.reduce((maior, saldo) => (saldo.valor > maior.valor ? saldo : maior))
  return { total, media: total / saldos.length, melhor }
}

/** Diferença para a competência anterior com ajuste, que pode não ser o mês imediatamente anterior. */
export function compararComAnterior(saldos: Saldo[], indice: number) {
  if (indice <= 0) return null
  const anterior = saldos[indice - 1]
  return { diferenca: saldos[indice].valor - anterior.valor, anterior: anterior.competencia }
}
