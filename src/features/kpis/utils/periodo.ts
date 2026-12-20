import type { Periodicidade } from '../types/kpi'
import { formatarCompetencia } from './competencia'

export type Periodo = { inicio: string; fim: string; rotulo: string }

const MESES_POR_PERIODICIDADE: Record<Periodicidade, number> = { Mensal: 1, Trimestral: 3, Semestral: 6, Anual: 12 }
/** Nome do período, para "Meta para cada mês" e "4 (mês)". */
export const NOME_PERIODO: Record<Periodicidade, string> = { Mensal: 'mês', Trimestral: 'trimestre', Semestral: 'semestre', Anual: 'ano' }
const SUFIXO: Record<Periodicidade, string> = { Mensal: '', Trimestral: 'tri', Semestral: 'sem', Anual: '' }

const MESES_NO_ANO = 12

/** Quantos períodos da periodicidade cabem no ano (12, 4, 2 ou 1). */
export const periodosPorAno = (periodicidade: Periodicidade) => MESES_NO_ANO / MESES_POR_PERIODICIDADE[periodicidade]

const doisDigitos = (numero: number) => String(numero).padStart(2, '0')

function montarRotulo(periodicidade: Periodicidade, competencia: string, indice: number) {
  const ano = competencia.slice(0, 4)
  if (periodicidade === 'Mensal') return formatarCompetencia(competencia)
  if (periodicidade === 'Anual') return ano
  return `${indice + 1}º ${SUFIXO[periodicidade]}/${ano}`
}

/** Período de calendário (mês, trimestre, semestre ou ano) que contém a competência `AAAA-MM`. */
export function periodoDe(periodicidade: Periodicidade, competencia: string): Periodo {
  const [ano, mes] = competencia.split('-').map(Number)
  const tamanho = MESES_POR_PERIODICIDADE[periodicidade]
  const indice = Math.floor((mes - 1) / tamanho)
  const primeiro = indice * tamanho + 1
  return {
    inicio: `${ano}-${doisDigitos(primeiro)}`,
    fim: `${ano}-${doisDigitos(primeiro + tamanho - 1)}`,
    rotulo: montarRotulo(periodicidade, competencia, indice),
  }
}

export const dentroDoPeriodo = ({ inicio, fim }: Periodo, competencia: string) => competencia >= inicio && competencia <= fim
