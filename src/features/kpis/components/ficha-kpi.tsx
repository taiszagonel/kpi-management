import { Cartao } from '@/components/design-system'
import type { KpiApurado } from '../types/kpi'
import { type GrupoFicha, grupoGestao, grupoIdentificacao, grupoMedicao, grupoRelacoes } from '../utils/grupos-ficha'

function Coluna({ titulo, Icone, itens }: GrupoFicha) {
  return (
    <section>
      <h3 className="text-titulo-cartao flex items-center gap-3">
        <span aria-hidden className="bg-secondary text-secondary-foreground rounded-controle flex size-8 items-center justify-center"><Icone /></span>
        {titulo}
      </h3>
      <dl className="mt-5 space-y-4">
        {itens.map(([rotulo, valor]) => (
          <div key={rotulo}>
            <dt className="text-nota text-muted-foreground">{rotulo}</dt>
            <dd className="text-corpo mt-0.5 font-semibold break-words">{valor}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

export function FichaKpi({ kpi }: { kpi: KpiApurado }) {
  return (
    <Cartao titulo="Ficha do KPI" nivelTitulo={2}>
      <div className="@container">
        <div className="grid gap-8 border-t pt-6 @lg:grid-cols-2 @3xl:grid-cols-3 @3xl:divide-x">
          <Coluna {...grupoIdentificacao(kpi)} />
          <Coluna {...grupoMedicao(kpi)} />
          <div className="space-y-8"><Coluna {...grupoGestao(kpi)} /><Coluna {...grupoRelacoes(kpi)} /></div>
        </div>
      </div>
    </Cartao>
  )
}
