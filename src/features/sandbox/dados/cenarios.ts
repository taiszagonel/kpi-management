import type { Saldo } from '../types/saldo'

const VALORES_2025 = [61200, 58400, 70300, 74800, 69500, 81200, 78600, 85400, 90100, 87300, 98700, 104500]
const VALORES_2026 = [82400, 76900, 95300, 101800, 93600, 112500, 108200, 121700, 117400, 134900, 126300, 148600]
const VALORES_COM_NEGATIVO = [82400, 76900, -24300, 101800, 93600, 112500, -41800, 121700, 117400, 134900, 126300, 98600]

const montar = (ano: number, valores: number[]): Saldo[] =>
  valores.map((valor, indice) => ({ competencia: `${ano}-${String(indice + 1).padStart(2, '0')}`, valor }))

/** Dados fictícios, só para comparar as variantes. */
export const CENARIOS = [
  { id: 'doze', nome: '12 meses', saldos: montar(2026, VALORES_2026) },
  { id: 'tres', nome: '3 meses', saldos: montar(2026, VALORES_2026).slice(-3) },
  { id: 'vinte-e-quatro', nome: '24 meses', saldos: [...montar(2025, VALORES_2025), ...montar(2026, VALORES_2026)] },
  { id: 'negativo', nome: 'Com negativos', saldos: montar(2026, VALORES_COM_NEGATIVO) },
  { id: 'vazio', nome: 'Sem ajustes', saldos: [] },
]
