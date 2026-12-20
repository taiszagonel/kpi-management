import type { Lancamento } from '../types/lancamento'
import { arredondar } from './lancamentos'

const TOTAL_COMPETENCIAS = 24

export type ValorCompetencia = { competencia: string; valor: number }

const doisDigitos = (numero: number) => String(numero).padStart(2, '0')

/** Competência (`AAAA-MM`) do mês da data informada, pelo calendário local. */
export const competenciaAtual = (agora = new Date()) => `${agora.getFullYear()}-${doisDigitos(agora.getMonth() + 1)}`

/** O mês atual e os 23 anteriores, do mais recente ao mais antigo. */
export const listarCompetencias = (agora = new Date()) =>
  Array.from({ length: TOTAL_COMPETENCIAS }, (_, indice) =>
    competenciaAtual(new Date(agora.getFullYear(), agora.getMonth() - indice, 1)))

export function formatarCompetencia(competencia: string) {
  const [ano, mes] = competencia.split('-')
  return `${mes}/${ano}`
}

/** Saldo dos ajustes de cada competência, em ordem de mês. */
export function saldosPorCompetencia(lancamentos: Lancamento[]): ValorCompetencia[] {
  const saldos = new Map<string, number>()
  lancamentos.forEach(({ competencia, variacao }) => saldos.set(competencia, arredondar((saldos.get(competencia) ?? 0) + variacao)))
  return [...saldos]
    .map(([competencia, valor]) => ({ competencia, valor }))
    .sort((a, b) => a.competencia.localeCompare(b.competencia))
}

/** Realizado ao fim de cada competência, a partir do saldo inicial anterior aos lançamentos. */
export function acumuladoPorCompetencia(inicial: number, lancamentos: Lancamento[]): ValorCompetencia[] {
  return saldosPorCompetencia(lancamentos).reduce<ValorCompetencia[]>((acumulado, { competencia, valor }) => {
    const anterior = acumulado.at(-1)?.valor ?? inicial
    return [...acumulado, { competencia, valor: arredondar(anterior + valor) }]
  }, [])
}

/** Valor da competência com lançamento; 0 quando ela ainda não tem nenhum. */
export const valorDaCompetencia = (lancamentos: Lancamento[], competencia: string) =>
  saldosPorCompetencia(lancamentos).find((saldo) => saldo.competencia === competencia)?.valor ?? 0

/** Valor da competência mais recente com lançamento; sem lançamentos, `padrao`. */
export const valorMaisRecente = (lancamentos: Lancamento[], padrao: number) =>
  saldosPorCompetencia(lancamentos).at(-1)?.valor ?? padrao
