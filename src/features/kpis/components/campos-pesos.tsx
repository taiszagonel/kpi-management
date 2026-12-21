import { CampoTexto } from '@/components/design-system'
import type { Kpi } from '../types/kpi'
import { PESO_TOTAL } from '../utils/pesos'

type Props = { kpis: readonly Kpi[]; textos: string[]; pesos: (number | null)[]; aoEditar: (id: string, texto: string) => void }

export function CamposPesos({ kpis, textos, pesos, aoEditar }: Props) {
  return kpis.map((kpi, indice) => (
    <CampoTexto
      key={kpi.id}
      rotulo={`Peso de ${kpi.codigo}`}
      type="number" step="any" min={0} max={PESO_TOTAL}
      ajuda={kpi.nome}
      erro={pesos[indice] === null ? 'Peso deve estar entre 0 e 100' : undefined}
      value={textos[indice]}
      onChange={(evento) => aoEditar(kpi.id, evento.target.value)}
    />
  ))
}
