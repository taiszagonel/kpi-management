import type { Kpi } from '@/features/kpis'
import { agruparPor } from '../utils/agrupar-kpis'
import { CartaoGrafico } from './cartao-grafico'
import { ColunasPeriodicidades } from './colunas-periodicidades'
import { MensagemVazia } from './mensagem-vazia'

type Props = { kpis: readonly Kpi[]; periodicidades: readonly string[] }

export function CartaoPeriodicidades({ kpis, periodicidades }: Props) {
  const grupos = agruparPor(kpis, 'periodicidade', periodicidades)
  return (
    <CartaoGrafico titulo="KPIs por periodicidade" descricao="De quanto em quanto tempo são medidos." numero={String(kpis.length)}
      legendaNumero="KPIs ativos">
      {grupos.length === 0 ? <MensagemVazia /> : <ColunasPeriodicidades grupos={grupos} />}
    </CartaoGrafico>
  )
}
