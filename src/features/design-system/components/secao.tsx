import type { ReactNode } from 'react'

type PropsSecao = { id: string; titulo: string; children: ReactNode }

export function Secao({ id, titulo, children }: PropsSecao) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="min-w-0 scroll-mt-20 pt-8 first:pt-0">
      <h2 id={`${id}-titulo`} className="text-titulo-secao mb-4">
        {titulo}
      </h2>
      {children}
    </section>
  )
}
