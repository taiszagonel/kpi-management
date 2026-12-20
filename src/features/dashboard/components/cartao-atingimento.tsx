import type { Kpi } from '@/features/kpis'
import { calcularAtingimentos } from '../utils/atingimento'
import { avisoMetaZero } from '../utils/formatar'
import { CartaoGrafico } from './cartao-grafico'
import { MensagemVazia } from './mensagem-vazia'
import { PainelAtingimento } from './painel-atingimento'

const PROXIMIDADE = 10

export function CartaoAtingimento({ kpis }: { kpis: readonly Kpi[] }) {
  const { itens, metaZero } = calcularAtingimentos(kpis)
  const proximos = itens.filter(({ percentual }) => Math.abs(percentual - 100) <= PROXIMIDADE).length
  return (
    <CartaoGrafico titulo="Realizado / meta" descricao="Dos mais próximos da meta aos mais distantes." className="lg:col-span-2"
      numero={`${proximos} de ${itens.length}`} legendaNumero={`a até ${PROXIMIDADE}% da meta`}>
      {itens.length === 0 ? <MensagemVazia /> : <PainelAtingimento itens={itens} />}
      {metaZero > 0 && <p className="text-nota text-muted-foreground mt-4">{avisoMetaZero(metaZero)}</p>}
    </CartaoGrafico>
  )
}
