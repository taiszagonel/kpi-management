import type { PontoPeriodo } from './evolucao-periodos'

const FOLGA = 0.12
const DIVISOES = 4
const PASSOS = [1, 2, 2.5, 5, 10]
const PRECISAO = 12
const PERCENTUAL = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 1 })

export const atingiuMeta = (realizado: number, meta: number, menorMelhor: boolean) => (menorMelhor ? realizado <= meta : realizado >= meta)

/** Variação do último período sobre o anterior, em %; sem período anterior ou com anterior zero, não há. */
export function variacaoRecente(pontos: PontoPeriodo[]) {
  if (pontos.length < 2) return null
  const anterior = pontos[pontos.length - 2]
  if (anterior.realizado === 0) return null
  const percentual = ((pontos[pontos.length - 1].realizado - anterior.realizado) / Math.abs(anterior.realizado)) * 100
  return { percentual, anterior: anterior.rotulo }
}

export function formatarVariacao(percentual: number) {
  const texto = PERCENTUAL.format(Math.abs(percentual))
  if (texto === '0') return '0%'
  return `${percentual < 0 ? '−' : '+'}${texto}%`
}

/** Menor passo "redondo" (1, 2, 2,5 ou 5 vezes uma potência de 10) que não fica abaixo do passo bruto. */
function passoRedondo(bruto: number) {
  const potencia = 10 ** Math.floor(Math.log10(bruto))
  return (PASSOS.find((passo) => bruto / potencia <= passo) ?? 10) * potencia
}

/** Marcas redondas do eixo Y, com folga acima e abaixo; valores positivos não descem de zero. */
export function escalaTendencia(valores: number[]) {
  const menor = Math.min(...valores)
  const maior = Math.max(...valores)
  const folga = (maior - menor || Math.abs(maior) || 1) * FOLGA
  const inferior = menor >= 0 ? Math.max(0, menor - folga) : menor - folga
  const passo = passoRedondo((maior + folga - inferior) / DIVISOES)
  const base = Math.floor(inferior / passo) * passo
  const total = Math.round((Math.ceil((maior + folga) / passo) * passo - base) / passo) + 1
  const marcas = Array.from({ length: total }, (_, indice) => Number((base + indice * passo).toPrecision(PRECISAO)))
  return { marcas, dominio: [marcas[0], marcas[marcas.length - 1]] }
}
