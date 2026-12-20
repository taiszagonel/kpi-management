import type { ComponentType } from 'react'

type Props = { cor: string; tinta: string; Icone: ComponentType }

/** Junta cor e ícone da categoria num só sinal; o nome vem sempre escrito ao lado. */
export function SeloCategoria({ cor, tinta, Icone }: Props) {
  return (
    <span aria-hidden="true" className="rounded-controle flex size-7 shrink-0 items-center justify-center" style={{ background: cor, color: tinta }}>
      <Icone />
    </span>
  )
}
