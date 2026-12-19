const CONSULTA = '(prefers-reduced-motion: reduce)'

export function prefereMovimentoReduzido() {
  return typeof window.matchMedia === 'function' && window.matchMedia(CONSULTA).matches
}
