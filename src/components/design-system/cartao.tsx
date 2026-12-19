import { type ReactNode, useId } from 'react'
import { cn } from '@/lib/utils'

type NivelTitulo = 2 | 3 | 4 | 5 | 6

type PropsCartao = {
  titulo?: string
  acoes?: ReactNode
  nivelTitulo?: NivelTitulo
  className?: string
  children: ReactNode
}

export function Cartao({ titulo, acoes, nivelTitulo = 3, className, children }: PropsCartao) {
  const idTitulo = useId()
  const Titulo = `h${nivelTitulo}` as const
  const temCabecalho = Boolean(titulo) || Boolean(acoes)
  return (
    <section
      aria-labelledby={titulo ? idTitulo : undefined}
      className={cn('bg-card text-card-foreground rounded-painel shadow-cartao border p-4 sm:p-6', className)}
    >
      {temCabecalho && (
        <header className="mb-4 flex items-start justify-between gap-3">
          {titulo ? <Titulo id={idTitulo} className="text-titulo-cartao min-w-0 break-words">{titulo}</Titulo> : <span />}
          {acoes && <div className="flex shrink-0 items-center gap-1">{acoes}</div>}
        </header>
      )}
      {children}
    </section>
  )
}
