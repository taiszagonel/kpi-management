import { type ComponentProps, useId } from 'react'

type Props = Omit<ComponentProps<'input'>, 'id'> & { rotulo: string; erro?: string }

/** Campo numérico com o número em destaque, só com a linha de baixo. */
export function CampoGrande({ rotulo, erro, ...props }: Props) {
  const id = useId()
  return (
    <div className="min-w-0 flex-1">
      <label htmlFor={id} className="text-nota text-muted-foreground block font-semibold">{rotulo}</label>
      <input {...props} id={id} inputMode="decimal" placeholder="0" autoComplete="off"
        aria-invalid={erro ? true : undefined} aria-describedby={erro ? `${id}-erro` : undefined}
        className={`text-titulo-pagina focus:border-primary placeholder:text-muted-foreground/60 w-full border-b-2 bg-transparent py-1 font-light tabular-nums outline-none ${erro ? 'border-destructive' : 'border-input'}`} />
      {erro && <p id={`${id}-erro`} role="alert" className="text-nota text-destructive mt-1">{erro}</p>}
    </div>
  )
}
