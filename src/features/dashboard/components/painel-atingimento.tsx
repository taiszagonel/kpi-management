import type { ItemAtingimento } from '../types/dashboard'
import { BlocoAtingimento } from './bloco-atingimento'

export function PainelAtingimento({ itens }: { itens: ItemAtingimento[] }) {
  return (
    <>
      <p className="text-legenda text-muted-foreground mb-3 flex items-center gap-2">
        <span aria-hidden="true" className="border-grafico-meta h-4 border-l-2" />
        Meta (100%)
      </p>
      <div className="rounded-cartao overflow-hidden border">
        <ul className="-mr-px -mb-px grid @2xl:grid-cols-3">
          {itens.map((item) => <BlocoAtingimento key={item.kpi.id} {...item} />)}
        </ul>
      </div>
    </>
  )
}
