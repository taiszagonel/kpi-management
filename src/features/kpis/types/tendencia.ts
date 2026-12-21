import type { Formatador } from '@/components/design-system/graficos/tipos'
import type { PontoPeriodo } from '../utils/evolucao-periodos'

/** Dados do bloco "Evolução do realizado": `formatarValor` é compacto (eixo e rótulo) e `formatarExato` é o valor inteiro. */
export type PropsTendencia = {
  pontos: PontoPeriodo[]
  /** Sem meta, o gráfico mostra só o realizado. */
  meta?: number
  menorMelhor: boolean
  formatarValor: Formatador
  formatarExato: Formatador
}
