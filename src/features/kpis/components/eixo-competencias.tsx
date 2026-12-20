import type { Formatador } from '@/components/design-system/graficos/tipos'
import { cn } from '@/lib/utils'
import { type Escala, posicaoNoEixo } from '../utils/resumo-competencia'

const altura = (valor: number, escala: Escala) => ({ bottom: `${posicaoNoEixo(valor, escala)}%` })

/** Fica fora da faixa rolável, para a escala continuar visível. */
export function EixoValores({ escala, formatarValor }: { escala: Escala; formatarValor: Formatador }) {
  return (
    <div aria-hidden="true" className="text-legenda text-muted-foreground relative mt-3 h-72 w-20 shrink-0 tabular-nums">
      {escala.marcas.map((marca) => (
        <span key={marca} style={altura(marca, escala)} className="absolute right-2 translate-y-1/2 whitespace-nowrap">{formatarValor(marca)}</span>
      ))}
    </div>
  )
}

export function LinhasGrade({ escala }: { escala: Escala }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-3 h-72">
      {escala.marcas.map((marca) => (
        <span key={marca} style={altura(marca, escala)} className={cn('absolute inset-x-0 border-b', marca === 0 && 'border-muted-foreground')} />
      ))}
    </div>
  )
}

export function LinhaMedia({ escala, media }: { escala: Escala; media: number }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-3 h-72">
      <span style={altura(media, escala)} className="border-grafico-meta absolute inset-x-0 border-b-2 border-dashed" />
    </div>
  )
}

export function RotuloMedia({ escala, media }: { escala: Escala; media: number }) {
  return (
    <div aria-hidden="true" className="text-legenda relative mt-3 h-72 w-12 shrink-0">
      <span style={altura(media, escala)} className="absolute left-2 translate-y-1/2">Média</span>
    </div>
  )
}
