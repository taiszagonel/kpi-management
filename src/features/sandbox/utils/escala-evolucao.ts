import type { PontoEvolucao } from '../types/evolucao'

const FOLGA = 0.12
const DIVISOES = 4

/** Passo "redondo" (1, 2, 2,5 ou 5 vezes uma potência de 10) mais próximo acima do bruto. */
function passoRedondo(bruto: number) {
  const potencia = 10 ** Math.floor(Math.log10(bruto))
  const fator = [1, 2, 2.5, 5, 10].find((candidato) => bruto / potencia <= candidato) ?? 10
  return fator * potencia
}

function escalaRedonda(menor: number, maior: number) {
  const passo = passoRedondo((maior - menor || Math.abs(maior) || 1) / DIVISOES)
  const base = Math.floor(menor / passo) * passo
  const topo = Math.ceil(maior / passo) * passo
  const marcas = Array.from({ length: Math.round((topo - base) / passo) + 1 }, (_, indice) => base + indice * passo)
  return { dominio: [base, topo] as [number, number], marcas }
}

/** Eixo com marcas redondas que mostra realizado e meta com folga; `desdeZero` para colunas. */
export function escalaEvolucao(pontos: PontoEvolucao[], meta: number, desdeZero = false) {
  const valores = [...pontos.map(({ realizado }) => realizado), meta]
  const menor = Math.min(...valores)
  const maior = Math.max(...valores)
  const folga = (maior - menor || Math.abs(maior) || 1) * FOLGA
  const inferior = desdeZero && menor >= 0 ? 0 : Math.max(menor >= 0 ? 0 : -Infinity, menor - folga)
  return escalaRedonda(inferior, maior + folga)
}

/** Faixa simétrica em torno de zero para o desvio, com ao menos ±10 pontos. */
export function escalaDesvio(desvios: number[]) {
  const limite = Math.max(10, ...desvios.map(Math.abs)) * (1 + FOLGA)
  return escalaRedonda(-limite, limite)
}
