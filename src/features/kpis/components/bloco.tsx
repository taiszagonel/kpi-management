import type { ReactNode } from 'react'

export function Bloco({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <fieldset className="grid gap-4 sm:grid-cols-2">
      <legend className="text-titulo-cartao mb-3">{titulo}</legend>
      {children}
    </fieldset>
  )
}
