import type { Kpi } from '../types/kpi'
import type { Lancamento } from '../types/lancamento'
import { percentualAtingimento } from './atingimento'
import { apurar, apurarAno } from './apurar'
import { ehMenorMelhor } from './polaridade'
import { PESO_TOTAL, contaNaMetaFinal, lerPeso, somaPesos } from './pesos'

export const META_FINAL_MINIMA = 80
export const USUARIO_POC = 'Taís Zagonel'

export type ItemMetaFinal = { kpi: Kpi; peso: number; atingimento: number }

export type MetaFinal =
  | { situacao: 'pesos-incompletos'; soma: number }
  | { situacao: 'calculada'; resultado: number; atingiu: boolean; itens: ItemMetaFinal[] }

/** Atingimento no ano vigente; sem apuração ou com meta zero, o peso já está reservado e conta 0% (D-52). */
function atingimentoDoAno(kpi: Kpi, lancamentos: readonly Lancamento[], competencia: string) {
  const apurado = apurarAno(kpi, lancamentos, competencia) ?? apurar(kpi, lancamentos, competencia)
  if (!apurado.meta || apurado.realizado === null) return 0
  return percentualAtingimento(apurado.realizado, apurado.meta, ehMenorMelhor(kpi.polaridade))
}

const arredondar = (valor: number) => Math.round(valor * 100) / 100

/** Meta final do usuário: Σ (atingimento do ano × peso) ÷ 100, só com os pesos somando 100%. */
export function calcularMetaFinal(kpis: readonly Kpi[], lancamentos: readonly Lancamento[], competencia: string): MetaFinal {
  const soma = somaPesos(kpis)
  if (soma !== PESO_TOTAL) return { situacao: 'pesos-incompletos', soma }
  const itens = kpis.filter(contaNaMetaFinal).map((kpi) => ({ kpi, peso: lerPeso(kpi), atingimento: atingimentoDoAno(kpi, lancamentos, competencia) }))
  const resultado = arredondar(itens.reduce((total, { atingimento, peso }) => total + (atingimento * peso) / PESO_TOTAL, 0))
  return { situacao: 'calculada', resultado, atingiu: resultado >= META_FINAL_MINIMA, itens }
}
