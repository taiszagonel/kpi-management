import type { Polaridade } from '../types/kpi'

export const POLARIDADE_MENOR_MELHOR: Polaridade = 'Quanto menos, melhor'

export const ehMenorMelhor = (polaridade: Polaridade) => polaridade === POLARIDADE_MENOR_MELHOR
