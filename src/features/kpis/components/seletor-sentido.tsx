import { useId } from 'react'
import { IconeDecrementar, IconeIncrementar } from '@/components/icons'
import { cn } from '@/lib/utils'
import type { SentidoAjuste } from '../utils/ajustar-realizado'

const SENTIDOS = [
  { sentido: 'incrementar', rotulo: 'Incrementar', Icone: IconeIncrementar },
  { sentido: 'decrementar', rotulo: 'Decrementar', Icone: IconeDecrementar },
] as const

type Props = { valor: SentidoAjuste; aoMudar: (sentido: SentidoAjuste) => void }

export function SeletorSentido({ valor, aoMudar }: Props) {
  const nome = useId()
  return (
    <fieldset className="bg-foreground/8 rounded-controle flex w-fit p-1">
      <legend className="sr-only">Sentido do ajuste</legend>
      {SENTIDOS.map(({ sentido, rotulo, Icone }) => (
        <label key={sentido} className={cn('text-rotulo rounded-etiqueta has-focus-visible:ring-ring flex cursor-pointer items-center gap-2 px-3 py-1.5 has-focus-visible:ring-2', valor === sentido && 'bg-card shadow-cartao')}>
          <input type="radio" name={nome} className="sr-only" checked={valor === sentido} onChange={() => aoMudar(sentido)} />
          <Icone aria-hidden />{rotulo}
        </label>
      ))}
    </fieldset>
  )
}
