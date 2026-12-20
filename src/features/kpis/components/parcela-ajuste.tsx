import { cn } from '@/lib/utils'

type Props = { rotulo: string; valor: string; nota: string; destaque?: boolean }

export function ParcelaAjuste({ rotulo, valor, nota, destaque }: Props) {
  return (
    <div className="min-w-0">
      <p className="text-nota text-muted-foreground font-semibold">{rotulo}</p>
      <p className={cn('text-titulo-pagina py-1 break-words tabular-nums', destaque ? 'font-semibold' : 'font-light')}>{valor}</p>
      <p className="text-nota text-muted-foreground">{nota}</p>
    </div>
  )
}
