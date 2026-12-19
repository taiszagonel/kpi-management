const TOTAL_CORES = 5

export function corDaSerie(indice: number) {
  return `var(--grafico-${(indice % TOTAL_CORES) + 1})`
}
