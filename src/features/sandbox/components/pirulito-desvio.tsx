type PropsPirulito = { x?: number; y?: number; width?: number; height?: number; desvio: number }

const RAIO = 6

/** Haste fina do zero (a meta) até o desvio, com um ponto na ponta: verde na meta, vermelho fora. */
export function PirulitoDesvio({ x = 0, y = 0, width = 0, height = 0, desvio }: PropsPirulito) {
  const centro = x + width / 2
  const extremos = [y, y + height]
  const ponta = desvio >= 0 ? Math.min(...extremos) : Math.max(...extremos)
  const base = desvio >= 0 ? Math.max(...extremos) : Math.min(...extremos)
  const cor = desvio >= 0 ? 'var(--sucesso)' : 'var(--destructive)'
  return (
    <g>
      <line x1={centro} x2={centro} y1={base} y2={ponta} stroke={cor} strokeWidth={2} strokeOpacity={0.45} strokeLinecap="round" />
      <circle cx={centro} cy={ponta} r={RAIO} fill={cor} stroke="var(--card)" strokeWidth={2} />
    </g>
  )
}
