import { posicaoNaEscala } from '../utils/leitura-kpi'

const MARCAS = [0, 25, 50, 75, 100]

export function ReguaAtingimento({ percentual }: { percentual: number }) {
  return (
    <div aria-hidden="true" className="mt-8">
      <div className="bg-foreground/8 relative h-4 rounded-r-sm">
        <div className="bg-grafico-barra h-full rounded-r-sm transition-[width] duration-(--duracao-longa)" style={{ width: `${posicaoNaEscala(percentual)}%` }} />
        <div className="border-grafico-meta absolute -inset-y-2 border-l-2" style={{ left: `${posicaoNaEscala(100)}%` }} />
      </div>
      <div className="text-legenda text-muted-foreground relative mt-3 h-4 tabular-nums">
        {MARCAS.map((marca) => (
          <span key={marca} className={marca === 0 ? 'absolute' : 'absolute -translate-x-1/2'} style={{ left: `${posicaoNaEscala(marca)}%` }}>
            {marca === 100 ? <strong className="text-foreground">Meta</strong> : `${marca}%`}
          </span>
        ))}
      </div>
    </div>
  )
}
