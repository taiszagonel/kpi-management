type PropsRotulo = {
  x?: number | string
  y?: number | string
  width?: number | string
  height?: number | string
  value?: unknown
  formatarValor: (valor: number) => string
}

const FOLGA_ACIMA = 8
const FOLGA_ABAIXO = 16

/** Valor em uma linha só, na ponta da coluna: acima se positivo, abaixo se negativo. */
export function RotuloColuna({ x = 0, y = 0, width = 0, height = 0, value, formatarValor }: PropsRotulo) {
  if (typeof value !== 'number') return null
  const extremos = [Number(y), Number(y) + Number(height)]
  const posicao = value < 0 ? Math.max(...extremos) + FOLGA_ABAIXO : Math.min(...extremos) - FOLGA_ACIMA
  return (
    <text x={Number(x) + Number(width) / 2} y={posicao} textAnchor="middle" className="fill-foreground tabular-nums">
      {formatarValor(value)}
    </text>
  )
}
