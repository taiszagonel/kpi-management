import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type PropsMolduraCampo = {
  id: string
  rotulo: string
  fim?: ReactNode
  invalido: boolean
  desabilitado?: boolean
  children: ReactNode
}

export function MolduraCampo({ id, rotulo, fim, invalido, desabilitado, children }: PropsMolduraCampo) {
  const borda = invalido ? 'border-destructive focus-within:ring-destructive' : 'focus-within:border-ring focus-within:ring-ring'
  return (
    <div
      className={cn(
        'bg-card rounded-painel min-h-controle-campo flex items-center gap-3 border px-4 py-2 focus-within:ring-1',
        borda,
        desabilitado && 'opacity-50',
      )}
    >
      <div className="min-w-0 flex-1">
        <label htmlFor={id} className="text-nota text-muted-foreground block font-semibold">{rotulo}</label>
        {children}
      </div>
      {fim && <div className="flex shrink-0 items-center">{fim}</div>}
    </div>
  )
}
