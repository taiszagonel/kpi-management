import type { Kpi } from '@/features/kpis'
import { agruparPor } from '../utils/agrupar-kpis'
import { pluralizar } from '../utils/formatar'
import { CartaoGrafico } from './cartao-grafico'
import { MeiaLuaCategorias } from './meia-lua-categorias'
import { MensagemVazia } from './mensagem-vazia'

type Props = { kpis: readonly Kpi[]; categorias: readonly string[] }

export function CartaoCategorias({ kpis, categorias }: Props) {
  const grupos = agruparPor(kpis, 'categoria', categorias)
  return (
    <CartaoGrafico titulo="KPIs por categoria" descricao="Como os KPIs ativos se dividem." numero={String(grupos.length)}
      legendaNumero={pluralizar(grupos.length, 'categoria', 'categorias')}>
      {grupos.length === 0 ? <MensagemVazia /> : <MeiaLuaCategorias grupos={grupos} total={kpis.length} />}
    </CartaoGrafico>
  )
}
