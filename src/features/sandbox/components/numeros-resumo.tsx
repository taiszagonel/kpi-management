import type { ReactNode } from 'react'

export type NumeroResumo = { rotulo: string; valor: string; detalhe?: ReactNode }

/** Linha de números-chave acima do gráfico. */
export function NumerosResumo({ numeros }: { numeros: NumeroResumo[] }) {
  return (
    <dl className="mb-6 grid gap-x-6 gap-y-4 sm:grid-cols-3">
      {numeros.map(({ rotulo, valor, detalhe }) => (
        <div key={rotulo} className="min-w-0">
          <dt className="text-nota text-muted-foreground">{rotulo}</dt>
          <dd className="text-titulo-secao tabular-nums">{valor}</dd>
          {detalhe && <dd className="mt-0.5">{detalhe}</dd>}
        </div>
      ))}
    </dl>
  )
}
