import type { CenarioEvolucao, PontoEvolucao } from '../types/evolucao'

const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']
const RECEITA_2025 = [88200, 91400, 97300, 94800, 102500, 99100, 104600, 108900, 101300, 112700, 109800, 118400]
const RECEITA_2026 = [96400, 89700, 104300, 111800, 98600, 115200, 109900, 121400, 117600, 126300, 119800, 131500]
const PRAZO_DIAS = [14.2, 12.8, 13.5, 11.9, 10.4, 11.2, 9.8, 10.6, 9.1, 8.7, 9.4, 8.2]

const mensal = (ano: number, valores: number[]): PontoEvolucao[] =>
  valores.map((realizado, indice) => ({ rotulo: `${MESES[indice]}/${String(ano).slice(2)}`, realizado }))

const TRIMESTRES: PontoEvolucao[] = [
  { rotulo: '1º tri/2025', realizado: 0.71 }, { rotulo: '2º tri/2025', realizado: 0.78 },
  { rotulo: '3º tri/2025', realizado: 0.74 }, { rotulo: '4º tri/2025', realizado: 0.83 },
  { rotulo: '1º tri/2026', realizado: 0.86 }, { rotulo: '2º tri/2026', realizado: 0.81 },
  { rotulo: '3º tri/2026', realizado: 0.88 }, { rotulo: '4º tri/2026', realizado: 0.91 },
].map(({ rotulo, realizado }) => ({ rotulo, realizado: Math.round(realizado * 1000) / 10 }))

/** Dados fictícios, só para comparar as alternativas. */
export const CENARIOS_EVOLUCAO: CenarioEvolucao[] = [
  { id: 'mensal', nome: 'Mensal, 12 meses', unidade: 'R$', meta: 105000, menorMelhor: false, pontos: mensal(2026, RECEITA_2026) },
  { id: 'longo', nome: 'Mensal, 24 meses', unidade: 'R$', meta: 105000, menorMelhor: false,
    pontos: [...mensal(2025, RECEITA_2025), ...mensal(2026, RECEITA_2026)] },
  { id: 'trimestral', nome: 'Trimestral', unidade: '%', meta: 85, menorMelhor: false, pontos: TRIMESTRES },
  { id: 'menor', nome: 'Quanto menos, melhor', unidade: 'dias', meta: 10, menorMelhor: true, pontos: mensal(2026, PRAZO_DIAS) },
  { id: 'poucos', nome: '2 períodos', unidade: 'R$', meta: 105000, menorMelhor: false, pontos: mensal(2026, RECEITA_2026).slice(0, 2) },
  { id: 'vazio', nome: 'Sem ajustes', unidade: 'R$', meta: 105000, menorMelhor: false, pontos: [] },
]
