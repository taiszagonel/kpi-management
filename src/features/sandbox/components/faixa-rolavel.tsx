import type { ReactNode } from 'react'

type PropsFaixaRolavel = { larguraMinima: number; children: ReactNode }

const mostrarFim = (faixa: HTMLDivElement | null) => { if (faixa) faixa.scrollLeft = faixa.scrollWidth }

/** Em telas estreitas, o gráfico rola na horizontal dentro do card e abre nos meses mais recentes. */
export function FaixaRolavel({ larguraMinima, children }: PropsFaixaRolavel) {
  return (
    <div ref={mostrarFim} className="overflow-x-auto">
      <div style={{ minWidth: larguraMinima }}>{children}</div>
    </div>
  )
}
