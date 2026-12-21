import { useState } from 'react'
import type { Kpi } from '../types/kpi'
import { PESO_TOTAL, arredondarPeso, lerPeso, lerTextoPeso } from '../utils/pesos'

/** Peso digitado; vazio vale 0 e texto inválido vale `null`. */
const pesoDigitado = (texto: string) => (texto.trim() === '' ? 0 : lerTextoPeso(texto))

/** Textos dos pesos em edição, o peso lido de cada um e o total. */
export function usePesosEditados(kpis: readonly Kpi[]) {
  const [editados, definirEditados] = useState<Record<string, string>>({})
  const textos = kpis.map((kpi) => editados[kpi.id] ?? String(lerPeso(kpi)))
  const pesos = textos.map(pesoDigitado)
  const total = arredondarPeso(pesos.reduce<number>((soma, peso) => soma + (peso ?? 0), 0))
  return {
    textos,
    pesos,
    total,
    valido: total === PESO_TOTAL && pesos.every((peso) => peso !== null),
    editar: (id: string, texto: string) => definirEditados({ ...editados, [id]: texto }),
    descartar: () => definirEditados({}),
  }
}
