import type { ReactNode } from 'react'
import type { Kpi } from '../types/kpi'

function Bloco({ titulo, itens }: { titulo: string; itens: [string, ReactNode][] }) {
  return (
    <fieldset className="space-y-3">
      <legend className="text-titulo-cartao mb-3">{titulo}</legend>
      <dl className="grid gap-4 sm:grid-cols-2">
        {itens.map(([rotulo, valor]) => (
          <div key={rotulo}>
            <dt className="text-rotulo text-muted-foreground">{rotulo}</dt>
            <dd className="text-corpo mt-1">{valor || '—'}</dd>
          </div>
        ))}
      </dl>
    </fieldset>
  )
}

export function DetalheKpi({ kpi }: { kpi: Kpi }) {
  return (
    <div className="space-y-6">
      <Bloco titulo="Identificação" itens={[['Código', kpi.codigo], ['Nome', kpi.nome], ['Descrição', kpi.descricao], ['Categoria', kpi.categoria], ['Objetivo estratégico', kpi.objetivo]]} />
      <Bloco titulo="Medição" itens={[['Unidade de medida', kpi.unidade], ['Polaridade', kpi.polaridade], ['Método de consolidação', kpi.consolidacao], ['Periodicidade', kpi.periodicidade], ['Meta', kpi.meta.toLocaleString('pt-BR')], ['Realizado', kpi.realizado.toLocaleString('pt-BR')], ['Defasagem esperada', kpi.defasagem?.toString()]]} />
      <Bloco titulo="Gestão" itens={[['Responsável pela apuração', kpi.responsavel], ['Início da vigência', kpi.vigencia], ['Status', kpi.status], ['Versão', kpi.versao]]} />
      <Bloco titulo="Relações" itens={[['KPIs relacionados', kpi.relacionados.join(', ')]]} />
    </div>
  )
}
