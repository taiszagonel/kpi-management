import { cn } from '@/lib/utils'

const LARGURA_BARRA = 3
const FOLGA = 1.5
const ALTURA = 24

type PropsMiniBarras = { valores: number[]; avaliacao: 'favoravel' | 'desfavoravel'; descricao: string }

const COR = { favoravel: 'text-sucesso', desfavoravel: 'text-destructive' }

export function MiniBarras({ valores, avaliacao, descricao }: PropsMiniBarras) {
  const maximo = Math.max(...valores, 1)
  const passo = LARGURA_BARRA + FOLGA
  return (
    <svg role="img" aria-label={descricao} viewBox={`0 0 ${valores.length * passo} ${ALTURA}`}
      className={cn('h-6 w-24', COR[avaliacao])}>
      {valores.map((valor, indice) => {
        const altura = Math.max((valor / maximo) * ALTURA, 1)
        return <rect key={indice} x={indice * passo} y={ALTURA - altura} width={LARGURA_BARRA} height={altura} fill="currentColor" />
      })}
    </svg>
  )
}
