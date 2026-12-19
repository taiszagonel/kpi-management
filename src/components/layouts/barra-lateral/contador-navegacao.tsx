import { cn } from '@/lib/utils'

const LIMITE = 99

function formatarContador(valor: number) {
  return valor > LIMITE ? `${LIMITE}+` : String(valor)
}

type PropsContador = { valor: number; recolhida: boolean; className?: string }

export function ContadorNavegacao({ valor, recolhida, className }: PropsContador) {
  if (!recolhida) return <span className={cn('text-nota', className)}>{formatarContador(valor)}</span>
  return (
    <>
      <span className="sr-only">{formatarContador(valor)}</span>
      <span aria-hidden className="bg-primary absolute top-1.5 right-1.5 size-2 rounded-full" />
    </>
  )
}
