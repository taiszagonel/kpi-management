import { type ComponentProps, useId } from 'react'
import { VERSOES_LOGO } from '@/components/design-system'
import { cn } from '@/lib/utils'
import { AREA_MARCA } from './tracados-marca'

const { x, y, largura, altura } = AREA_MARCA
const LADO_ARQUIVO = 1080
const INICIO_TEXTO = 590

export function MolduraMarca({ className, children, ...props }: ComponentProps<'svg'>) {
  return (
    <svg
      role="img"
      aria-label="FI Group"
      viewBox={`${x} ${y} ${largura} ${altura}`}
      className={cn('pointer-events-none relative w-56 overflow-visible lg:w-3/5 lg:max-w-lg', className)}
      {...props}
    >
      {children}
    </svg>
  )
}

// "group by EPSA": recorte do arquivo da logo, à direita das letras "fi".
export function TextoMarca({ className }: { className?: string }) {
  const idRecorte = useId()
  return (
    <g className={className}>
      <clipPath id={idRecorte}>
        <rect x={INICIO_TEXTO} y={y} width={x + largura - INICIO_TEXTO} height={altura} />
      </clipPath>
      <image href={VERSOES_LOGO.branco} width={LADO_ARQUIVO} height={LADO_ARQUIVO} clipPath={`url(#${idRecorte})`} />
    </g>
  )
}
