import type { ReactNode } from 'react'

type PropsEtiqueta = { icone?: ReactNode; children: ReactNode }

export function Etiqueta({ icone, children }: PropsEtiqueta) {
  return (
    <span className="text-rotulo bg-card border-border rounded-controle inline-flex items-center gap-1.5 border px-2 py-0.5">
      {icone && <span aria-hidden className="text-muted-foreground inline-flex">{icone}</span>}
      {children}
    </span>
  )
}
