import type { ReactNode } from 'react'
import { Cartao } from '@/components/design-system'

type Props = { titulo: string; descricao: string; numero: string; legendaNumero: string; className?: string; children: ReactNode }

/** Moldura dos gráficos do painel: título com o número principal à direita. O `@container` guia o layout interno. */
export function CartaoGrafico({ titulo, descricao, numero, legendaNumero, className, children }: Props) {
  return (
    <Cartao className={className}>
      <div className="@container">
        <header className="mb-6 flex items-end justify-between gap-4 border-b pb-4">
          <div className="min-w-0">
            <h2 className="text-titulo-cartao">{titulo}</h2>
            <p className="text-nota text-muted-foreground mt-0.5">{descricao}</p>
          </div>
          <p className="shrink-0 text-right">
            <span className="text-indicador block leading-none font-light">{numero}</span>
            <span className="text-legenda text-muted-foreground mt-1 block">{legendaNumero}</span>
          </p>
        </header>
        {children}
      </div>
    </Cartao>
  )
}
