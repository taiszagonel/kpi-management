import type { Kpi } from '../types/kpi'

export const PESO_TOTAL = 100
const CASAS = 1e6

/** Evita resíduo de ponto flutuante, como 0,1 + 0,2. */
export const arredondarPeso = (peso: number) => Math.round(peso * CASAS) / CASAS

/** KPI gravado antes do peso existir não tem o campo: vale 0. */
export const lerPeso = (kpi: Kpi) => (Number.isFinite(kpi.peso) ? kpi.peso : 0)

/** Ativo e com meta: pode receber peso, inclusive em "Distribuir pesos". */
export const aceitaPeso = (kpi: Kpi) => kpi.status === 'Ativo' && kpi.meta !== undefined

export const contaNaMetaFinal = (kpi: Kpi) => aceitaPeso(kpi) && lerPeso(kpi) !== 0

export const somaPesos = (kpis: readonly Kpi[]) =>
  arredondarPeso(kpis.filter(contaNaMetaFinal).reduce((soma, kpi) => soma + lerPeso(kpi), 0))

/** Quanto ainda cabe no total de 100%, sem contar o KPI `idEditado`. */
export const pesoDisponivel = (kpis: readonly Kpi[], idEditado?: string) =>
  arredondarPeso(PESO_TOTAL - somaPesos(kpis.filter((kpi) => kpi.id !== idEditado)))

/** Texto do campo de peso como número de 0 a 100 (vírgula ou ponto); `null` se não for um peso válido. */
export function lerTextoPeso(texto: string) {
  const numero = Number(texto.replace(',', '.'))
  return texto.trim() !== '' && numero >= 0 && numero <= PESO_TOTAL ? numero : null
}

export const formatarPeso = (peso: number) => `${peso.toLocaleString('pt-BR')}%`
