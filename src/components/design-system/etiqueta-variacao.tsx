import { IconeAlta, IconeQueda } from '@/components/icons'
import { cn } from '@/lib/utils'

export type Variacao = {
  valor: string
  direcao: 'alta' | 'queda'
  avaliacao: 'favoravel' | 'desfavoravel' | 'neutra'
}

const COR_AVALIACAO = {
  favoravel: 'bg-sucesso/10 text-sucesso',
  desfavoravel: 'bg-destructive/10 text-destructive',
  neutra: 'bg-neutro/10 text-neutro',
}

const TEXTO_AVALIACAO = {
  favoravel: 'favorável',
  desfavoravel: 'desfavorável',
  neutra: 'neutra',
}

export function EtiquetaVariacao({ valor, direcao, avaliacao }: Variacao) {
  const Seta = direcao === 'alta' ? IconeAlta : IconeQueda
  const textoDirecao = direcao === 'alta' ? 'em alta' : 'em queda'
  return (
    <span className={cn('text-rotulo rounded-etiqueta inline-flex items-center gap-1 px-2 py-0.5', COR_AVALIACAO[avaliacao])}>
      <Seta aria-hidden className="size-3.5" />
      <span aria-hidden>{valor}</span>
      <span className="sr-only">{`${textoDirecao} ${valor}, ${TEXTO_AVALIACAO[avaliacao]}`}</span>
    </span>
  )
}
