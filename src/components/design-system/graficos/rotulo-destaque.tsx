import type { ItemBarra } from './tipos'

type PropsRotulo = {
  itens: ItemBarra[]
  x?: number | string
  y?: number | string
  width?: number | string
  index?: number
}

const LARGURA_CARACTERE = 7
const FOLGA = 20
const ALTURA = 24

export function RotuloDestaque({ itens, x = 0, y = 0, width = 0, index = 0 }: PropsRotulo) {
  const item = itens[index]
  if (!item.destaque || !item.rotuloDestaque) return null
  const largura = item.rotuloDestaque.length * LARGURA_CARACTERE + FOLGA
  const esquerda = Number(x) + Number(width) - largura
  return (
    <g>
      <rect x={esquerda} y={Number(y) - ALTURA - 4} width={largura} height={ALTURA} rx={ALTURA / 2} className="fill-foreground" />
      <text x={esquerda + largura / 2} y={Number(y) - ALTURA / 2 - 4} textAnchor="middle" dominantBaseline="central"
        className="fill-background text-nota">
        {item.rotuloDestaque}
      </text>
    </g>
  )
}
