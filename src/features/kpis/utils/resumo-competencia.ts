import { getNiceTickValues } from 'recharts'
import type { ValorCompetencia } from './competencia'
import { arredondar } from './lancamentos'

const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']
const TOTAL_MARCAS = 5

export type Escala = { marcas: number[]; minimo: number; maximo: number }

/** `2026-01` vira `jan/26`. */
export function formatarMesAbreviado(competencia: string) {
  const [ano, mes] = competencia.split('-')
  return `${MESES[Number(mes) - 1]}/${ano.slice(2)}`
}

/** Espera ao menos um saldo. No empate, o maior e o menor valor são os da competência mais antiga. */
export function resumirSaldos(saldos: ValorCompetencia[]) {
  const total = arredondar(saldos.reduce((soma, { valor }) => soma + valor, 0))
  const maior = saldos.reduce((atual, saldo) => (saldo.valor > atual.valor ? saldo : atual))
  const menor = saldos.reduce((atual, saldo) => (saldo.valor < atual.valor ? saldo : atual))
  return { total, media: arredondar(total / saldos.length), maior, menor }
}

/** Diferença para a competência anterior com ajuste, que pode não ser o mês imediatamente anterior. */
export function compararComAnterior(saldos: ValorCompetencia[], indice: number) {
  if (indice <= 0) return null
  const anterior = saldos[indice - 1]
  return { diferenca: arredondar(saldos[indice].valor - anterior.valor), anterior: anterior.competencia }
}

/** Marcas redondas do eixo Y, sempre com o zero. */
export function calcularEscala(valores: number[]): Escala {
  const menor = Math.min(0, ...valores)
  const maior = Math.max(0, ...valores)
  const marcas = getNiceTickValues([menor, menor === maior ? 1 : maior], TOTAL_MARCAS)
  return { marcas, minimo: marcas[0], maximo: marcas[marcas.length - 1] }
}

/** Distância do valor até a base do gráfico, em %. */
export const posicaoNoEixo = (valor: number, { minimo, maximo }: Escala) => ((valor - minimo) / (maximo - minimo)) * 100
