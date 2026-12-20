import type { PontoEvolucao } from '../types/evolucao'

type Polaridade = { meta: number; menorMelhor: boolean }

export const atingiuMeta = (realizado: number, { meta, menorMelhor }: Polaridade) =>
  (menorMelhor ? realizado <= meta : realizado >= meta)

/** Percentual de atingimento da meta, invertido em "Quanto menos, melhor". */
export function atingimento(realizado: number, { meta, menorMelhor }: Polaridade) {
  if (menorMelhor) return realizado === 0 ? 100 : (meta / realizado) * 100
  return meta === 0 ? 100 : (realizado / meta) * 100
}

/** Variação percentual do último período sobre o anterior; `null` sem período anterior. */
export function variacaoRecente(pontos: PontoEvolucao[]) {
  if (pontos.length < 2) return null
  const anterior = pontos[pontos.length - 2].realizado
  const ultimo = pontos[pontos.length - 1].realizado
  return anterior === 0 ? null : ((ultimo - anterior) / Math.abs(anterior)) * 100
}

/** Quantos períodos seguidos, do mais recente para trás, atingiram a meta. */
export function sequenciaNaMeta(pontos: PontoEvolucao[], polaridade: Polaridade) {
  const indice = [...pontos].reverse().findIndex(({ realizado }) => !atingiuMeta(realizado, polaridade))
  return indice === -1 ? pontos.length : indice
}

export function resumirEvolucao(pontos: PontoEvolucao[], polaridade: Polaridade) {
  const percentuais = pontos.map(({ realizado }) => atingimento(realizado, polaridade))
  return {
    naMeta: pontos.filter(({ realizado }) => atingiuMeta(realizado, polaridade)).length,
    atingimentoMedio: percentuais.reduce((soma, valor) => soma + valor, 0) / Math.max(percentuais.length, 1),
    sequencia: sequenciaNaMeta(pontos, polaridade),
    variacao: variacaoRecente(pontos),
  }
}

const PERCENTUAL = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 1, signDisplay: 'exceptZero' })

export const formatarVariacao = (valor: number) => `${PERCENTUAL.format(valor)}%`
