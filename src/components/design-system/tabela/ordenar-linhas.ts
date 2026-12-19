import type { Direcao } from './tipos'

const COMPARADOR_TEXTO = new Intl.Collator('pt-BR', { numeric: true, sensitivity: 'base' })

function comparar(a: string | number, b: string | number) {
  if (typeof a === 'number' && typeof b === 'number') return a - b
  return COMPARADOR_TEXTO.compare(String(a), String(b))
}

export function ordenarLinhas<T>(linhas: T[], valor: (linha: T) => string | number, direcao: Direcao) {
  const sinal = direcao === 'crescente' ? 1 : -1
  return [...linhas].sort((a, b) => sinal * comparar(valor(a), valor(b)))
}
