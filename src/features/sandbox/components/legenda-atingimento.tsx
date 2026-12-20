const AMOSTRA = 'size-3 rounded-etiqueta'
const HACHURA = { backgroundImage: 'repeating-linear-gradient(45deg, var(--grafico-barra) 0 2px, color-mix(in oklch, var(--grafico-barra) 35%, transparent) 2px 4px)' }

/** Legenda das colunas: a textura diferencia os períodos fora da meta, além do tom. */
export function LegendaAtingimento({ menorMelhor }: { menorMelhor: boolean }) {
  return (
    <ul className="text-nota text-muted-foreground mb-3 flex flex-wrap items-center gap-x-5 gap-y-2">
      <li className="flex items-center gap-2"><span aria-hidden className={`${AMOSTRA} bg-grafico-barra`} />Na meta</li>
      <li className="flex items-center gap-2"><span aria-hidden className={AMOSTRA} style={HACHURA} />{menorMelhor ? 'Acima da meta' : 'Abaixo da meta'}</li>
      <li className="flex items-center gap-2"><span aria-hidden className="border-grafico-meta w-4 border-t-2 border-dashed" />Meta</li>
    </ul>
  )
}
