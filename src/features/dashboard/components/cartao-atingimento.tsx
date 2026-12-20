import type { Kpi } from '@/features/kpis'
import { calcularAtingimentos } from '../utils/atingimento'
import { avisoMetaZero } from '../utils/formatar'
import { CartaoGrafico } from './cartao-grafico'
import { MensagemVazia } from './mensagem-vazia'
import { PainelAtingimento } from './painel-atingimento'

const META_ATINGIDA = 100

export function CartaoAtingimento({ kpis }: { kpis: readonly Kpi[] }) {
  const { itens, metaZero } = calcularAtingimentos(kpis)
  const atingidos = itens.filter(({ percentual }) => percentual >= META_ATINGIDA).length
  return (
    <CartaoGrafico titulo="Realizado / meta" descricao="Dos mais próximos da meta aos mais distantes." className="lg:col-span-2"
      numero={`${atingidos} de ${itens.length}`} legendaNumero="atingiram a meta">
      {itens.length === 0 ? <MensagemVazia /> : <PainelAtingimento itens={itens} />}
      {metaZero > 0 && <p className="text-nota text-muted-foreground mt-4">{avisoMetaZero(metaZero)}</p>}
    </CartaoGrafico>
  )
}
