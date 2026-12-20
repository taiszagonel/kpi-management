type PropsRotulo = { x?: number | string; y?: number | string; index?: number; total: number; texto: string }

const LARGURA_CARACTERE = 7
const FOLGA = 18
const ALTURA = 24

/** Pílula com o valor do período mais recente, presa ao último ponto da linha. */
export function RotuloUltimoPonto({ x = 0, y = 0, index = 0, total, texto }: PropsRotulo) {
  if (index !== total - 1) return null
  const largura = texto.length * LARGURA_CARACTERE + FOLGA
  const esquerda = Number(x) - largura + 10
  const topo = Number(y) - ALTURA - 12
  return (
    <g>
      <rect x={esquerda} y={topo} width={largura} height={ALTURA} rx={ALTURA / 2} className="fill-foreground" />
      <text x={esquerda + largura / 2} y={topo + ALTURA / 2} textAnchor="middle" dominantBaseline="central" className="fill-background text-nota font-medium">
        {texto}
      </text>
    </g>
  )
}
